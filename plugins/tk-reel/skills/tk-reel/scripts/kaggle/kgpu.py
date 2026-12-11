"""Kaggle GPU runner for the reel plugins: runs the GPU-model steps (voice takes + Whisper check, music) on Kaggle's free 2x T4 and brings
the results back into the project folder. Rendering always stays local (Kaggle's Chromium has no GPU: SwiftShader/llvmpipe, 3.6 s/frame).
Run from anywhere with the render venv (it has the Kaggle CLI):
    <tools>/venv/bin/python <skill>/scripts/kaggle/kgpu.py voice <proj> [--takes 5] [--seed 0] [--only 3,7]
    <tools>/venv/bin/python <skill>/scripts/kaggle/kgpu.py music <proj>            # reads <proj>/music_plan.json
    <tools>/venv/bin/python <skill>/scripts/kaggle/kgpu.py both <proj> [--takes 4]  # reels: voice (GPU 0) + music (GPU 1) in ONE session
    <tools>/venv/bin/python <skill>/scripts/kaggle/kgpu.py status                  # quota + recent jobs
Voice: writes <proj>/takes/sNN_k.wav + .json (with the Whisper transcript), then run voice_f5.py locally with the SAME --takes/--seed:
       it reuses every take and its transcript and only scores (speaker similarity) and assembles (~1-2 min instead of ~25 min).
Music: writes <proj>/audio/score_<name>/score_<name>.wav for each plan entry (x-reel style: copy the one you keep to <proj>/music.wav).
Gotchas built in (all learned 11 Dec 2026, see SKILL.md "Kaggle"):
  * token: ~/.kaggle/access_token (or KAGGLE_API_TOKEN); never printed.
  * datasets: flat files only (`datasets create/version` skip sub-folders by default); new dataset per project, new version per job.
  * jobs: a NEW notebook slug per push (<slug>-<kind>-<time>); only ONE GPU session at a time - a second push sits QUEUED, so this
    refuses to push while another of your jobs is RUNNING/QUEUED. The CLI cannot cancel: stop jobs on kaggle.com (Active Events).
  * env: Kaggle image is Python 3.13; venvs via `uv venv` + `uv pip install --python <venv>/bin/python` (VIRTUAL_ENV is ignored, ensurepip fails).
  * fp16 F5 is fine on T4 (3.3x faster than fp32; the GTX 1650's NaN problem is Turing-16xx only). Whisper gets an in-memory array (no PyAV).
  * runs are appended to ~/reel-tools/kaggle_runs.json; kaggle_snapshot.py turns that + quota into the dashboard snapshot."""
import os, sys, json, time, glob, shutil, subprocess, argparse, datetime, re
HERE = os.path.dirname(os.path.abspath(__file__)); SKILL = os.path.dirname(os.path.dirname(HERE))
TOOLS = os.environ.get('REEL_TOOLS', os.path.expanduser('~/reel-tools')); K = os.path.join(TOOLS, 'venv', 'bin', 'kaggle')
RUNS = os.path.join(TOOLS, 'kaggle_runs.json')
def kg(*a, check=True, timeout=900):
    r = subprocess.run([K, *a], capture_output=True, text=True, timeout=timeout)
    if check and r.returncode: sys.exit(f'kaggle {" ".join(a[:2])} failed: {(r.stdout + r.stderr).strip()[-600:]}')
    return r.stdout
def user():
    u = os.environ.get('KAGGLE_USERNAME')
    if u: return u
    m = re.search(r'username:\s*(\S+)', kg('config', 'view', check=False))
    if not m: sys.exit('no Kaggle username: set KAGGLE_USERNAME or run `kaggle config view` (token at ~/.kaggle/access_token)')
    return m.group(1)
def status(ref):
    s = kg('kernels', 'status', ref, check=False); m = re.search(r'KernelWorkerStatus\.([A-Z_]+)', s); return m.group(1) if m else 'UNKNOWN'
def busy(u):
    rows = json.loads(kg('kernels', 'list', '--mine', '--sort-by', 'dateRun', '--page-size', '5', '--format', 'json', check=False) or '[]')
    return [(r['ref'], st) for r in rows[:5] for st in [status(r['ref'])] if st in ('RUNNING', 'QUEUED')]
def slugify(s): return re.sub(r'[^a-z0-9-]+', '-', s.lower()).strip('-')[:40] or 'reel'
def dataset(u, slug, files):
    """flat dataset <u>/reel-in-<slug>: create once, then a new version per job; waits until ready"""
    d = os.path.join(PROJ, 'kaggle', 'in'); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    for src, name in files: shutil.copy(src, os.path.join(d, name))
    ref = f'{u}/reel-in-{slug}'[:70]
    json.dump({'title': f'reel-in-{slug}'[:50], 'id': ref, 'licenses': [{'name': 'other'}]}, open(os.path.join(d, 'dataset-metadata.json'), 'w'))
    exists = 'ready' in kg('datasets', 'status', ref, check=False).lower()
    if exists: kg('datasets', 'version', '-p', d, '-m', datetime.datetime.now().strftime('%Y-%m-%d %H:%M'), '-q')
    else: kg('datasets', 'create', '-p', d, '-q')
    for _ in range(60):
        time.sleep(5)
        if 'ready' in kg('datasets', 'status', ref, check=False).lower(): break
    else: sys.exit('dataset not ready after 5 min: ' + ref)
    if exists: time.sleep(20)   # a fresh version can take a few seconds more to be mounted by new sessions
    return ref
def push(u, kind, code, ds, timeout_min):
    b = busy(u)
    if b: sys.exit(f'another Kaggle GPU job is {b[0][1]}: {b[0][0]} - wait for it (or stop it on kaggle.com > Active Events); a second push would only queue')
    name = f'{SLUG}-{kind}-{datetime.datetime.now().strftime("%m%d%H%M")}'[:50]; d = os.path.join(PROJ, 'kaggle', 'job_' + kind); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    shutil.copy(code, os.path.join(d, os.path.basename(code)))
    json.dump({'id': f'{u}/{name}', 'title': name, 'code_file': os.path.basename(code), 'language': 'python', 'kernel_type': 'script', 'is_private': 'true',
               'enable_gpu': 'true', 'enable_internet': 'true', 'machine_shape': 'NvidiaTeslaT4', 'dataset_sources': [ds], 'kernel_sources': [], 'competition_sources': []},
              open(os.path.join(d, 'kernel-metadata.json'), 'w'))
    kg('kernels', 'push', '-p', d, '-t', str(timeout_min*60)); ref = f'{u}/{name}'; t0 = time.time(); last = ''; started = None
    print(f'pushed {ref}', flush=True)
    while True:
        st = status(ref)
        if st != last: print(f'{datetime.datetime.now():%H:%M:%S} {st}', flush=True); last = st
        if st == 'RUNNING' and not started: started = time.time()
        if st in ('COMPLETE', 'ERROR', 'CANCEL_ACKNOWLEDGED', 'CANCEL_REQUESTED'): break
        if time.time() - t0 > timeout_min*60 + 1800: sys.exit('gave up waiting for ' + ref)
        time.sleep(30)
    out = os.path.join(PROJ, 'kaggle', 'out_' + kind); shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
    kg('kernels', 'output', ref, '-p', out, '-q', check=False, timeout=1800)
    mins = round((time.time() - (started or t0)) / 60, 1); log = os.path.join(out, name + '.log'); txt = ''
    if os.path.exists(log):
        try: txt = ''.join(l.get('data', '') for l in json.load(open(log)))
        except Exception: txt = open(log, errors='ignore').read()
    runs = json.load(open(RUNS)) if os.path.exists(RUNS) else []
    runs.append({'job': name, 'version': 1, 'accelerator': 'T4 x2', 'started': datetime.datetime.fromtimestamp(started or t0, datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
                 'minutes': mins, 'result': 'complete' if st == 'COMPLETE' and 'FAILED' not in txt else ('cancelled' if 'CANCEL' in st else 'error'), 'note': f'{kind} for {SLUG}'})
    json.dump(runs, open(RUNS, 'w'), indent=1)
    print('\n'.join(l for l in txt.splitlines() if re.match(r'(install|ace ready|DONE|---|BAD|FAILED|\w+ (OK|FAILED))', l)), flush=True)
    for extra in ('voice_job.log', 'music_job.log'):   # both mode: the sub-job logs
        q = os.path.join(out, extra)
        if os.path.exists(q): print(f'[{extra}]', ''.join(l for l in open(q, errors='ignore').readlines() if re.match(r'(install|ace ready|DONE|---|BAD|FAILED|\w+ (OK|FAILED))', l)), flush=True)
    print(f'job {st} after ~{mins} min of GPU time; output in {out}', flush=True)
    if st != 'COMPLETE': sys.exit(1)
    return out, txt

ap = argparse.ArgumentParser(); ap.add_argument('kind', choices=['voice', 'music', 'both', 'status']); ap.add_argument('proj', nargs='?', default='.')
ap.add_argument('--takes', type=int, default=5); ap.add_argument('--seed', type=int, default=0); ap.add_argument('--only', default='')
ap.add_argument('--nfe', type=int, default=32); ap.add_argument('--cfg', type=float, default=2.0); ap.add_argument('--speed', type=float, default=1.0)
ap.add_argument('--refs', default=os.path.join(SKILL, 'assets', 'voice_clone', 'refs.json')); ap.add_argument('--timeout', type=int, default=60, help='minutes')
a = ap.parse_args()
if a.kind == 'status':
    print(kg('quota')); print(kg('kernels', 'list', '--mine', '--page-size', '5')); sys.exit(0)
PROJ = os.path.abspath(a.proj); SLUG = slugify(os.path.basename(PROJ)); U = user()
def voice_files():
    R = json.load(open(a.refs)); RD = os.path.dirname(os.path.abspath(a.refs))
    fs = [(os.path.join(PROJ, 'script.py'), 'script.py'), (a.refs, 'refs.json')] + [(os.path.join(RD, v['wav']), v['wav']) for v in R['moods'].values()]
    job = {'takes': a.takes, 'seed': a.seed, 'nfe': a.nfe, 'cfg': a.cfg, 'speed': a.speed, 'only': [int(x) for x in a.only.split(',') if x.strip()]}
    json.dump(job, open(os.path.join(PROJ, 'kaggle_job.json'), 'w')); return fs + [(os.path.join(PROJ, 'kaggle_job.json'), 'job.json')]
def music_files():
    plan = os.path.join(PROJ, 'music_plan.json')
    if not os.path.exists(plan): sys.exit('no music_plan.json: [{"name": "bed", "seed": 7, "dur": 62, "caption": "..."}] (each <= 120 s)')
    return [(plan, 'music_plan.json'), (os.path.join(SKILL, 'scripts', 'ace_setup.sh'), 'ace_setup.sh'), (os.path.join(SKILL, 'scripts', 'score_ace.py'), 'score_ace.py')]
def take_voice(out):
    os.makedirs(os.path.join(PROJ, 'takes'), exist_ok=True); n = 0
    for f in glob.glob(os.path.join(out, 'takes', '*')): shutil.copy(f, os.path.join(PROJ, 'takes')); n += f.endswith('.wav')
    print(f'{n} takes -> {PROJ}/takes. Next (local, ~1-2 min): voice_f5.py --takes {a.takes} --seed {a.seed}' + (f' --only {a.only}' if a.only else ''))
def take_music(out):
    for t in json.load(open(os.path.join(PROJ, 'music_plan.json'))):
        f = os.path.join(out, f'score_{t["name"]}.wav')
        if os.path.exists(f):
            d = os.path.join(PROJ, 'audio', f'score_{t["name"]}'); os.makedirs(d, exist_ok=True); shutil.copy(f, d); print('track', t['name'], '->', d)
        else: print('MISSING track', t['name'])
if a.kind == 'voice':
    ds = dataset(U, SLUG, voice_files()); out, txt = push(U, 'voice', os.path.join(HERE, 'voice_job.py'), ds, a.timeout); take_voice(out)
elif a.kind == 'music':
    ds = dataset(U, SLUG, music_files()); out, txt = push(U, 'music', os.path.join(HERE, 'music_job.py'), ds, a.timeout); take_music(out)
else:   # both: one session, voice on GPU 0 + music on GPU 1 (reels; long-form keeps the voice approval gate before music)
    open(os.path.join(PROJ, 'kaggle_both.txt'), 'w').write('voice+music\n')
    fs = voice_files() + music_files() + [(os.path.join(HERE, 'voice_job.py'), 'voice_job.py'), (os.path.join(HERE, 'music_job.py'), 'music_job.py'), (os.path.join(PROJ, 'kaggle_both.txt'), 'both.txt')]
    ds = dataset(U, SLUG, fs); out, txt = push(U, 'both', os.path.join(HERE, 'both_job.py'), ds, a.timeout); take_voice(out); take_music(out)
print('Dashboard: run kaggle_snapshot.py and save the snapshot (see SKILL.md "Kaggle usage dashboard").')
