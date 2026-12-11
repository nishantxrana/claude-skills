"""Kaggle job (runs ON Kaggle): ACE-Step 1.5 tracks from music_plan.json ([{name, seed, dur, caption}]), DiT in fp32 with no CPU offload
(a 120 s track needs ~14 GB: fits a 15 GB T4; keep each track <= 120 s), tracks split over both T4s. Output: /kaggle/working/score_<name>.wav.
Input dataset (flat files): music_plan.json, ace_setup.sh, score_ace.py. Measured 11 Dec 2026: install + weights 3.3 min, 30 s track ~10 s, 90 s ~22 s."""
import os, glob, json, time, subprocess, shutil
W = '/kaggle/working'; H = '/root/rt'; T0 = time.time(); os.makedirs(H, exist_ok=True)
IN = os.path.dirname(glob.glob('/kaggle/input/**/music_plan.json', recursive=True)[0])
def sh(c, log, env=None):
    r = subprocess.run(c, shell=True, executable='/bin/bash', stdout=open(f'{W}/{log}.log', 'w'), stderr=subprocess.STDOUT, env=env)
    if r.returncode: print(f'--- {log} FAILED rc={r.returncode}\n' + ''.join(open(f'{W}/{log}.log').readlines()[-20:]), flush=True)
    return r.returncode
# ace_setup.sh falls back to `python -m venv` (fails on Kaggle) unless uvenv/bin/uv exists: create it with uv first
if sh(f'pip install -q uv && cd {H} && uv venv -q uvenv --python 3.12 && uv pip install -q --python {H}/uvenv/bin/python uv && bash {IN}/ace_setup.sh {H}', 'inst_ace'):
    raise SystemExit('ACE install failed')
print('ace ready', round(time.time()-T0), 's', flush=True)
sc = open(f'{IN}/score_ace.py').read().replace("(('offload_to_cpu', True), ('quantization', 'int8_weight_only'), ('offload_dit_to_cpu', True))", "()")
open(f'{H}/score.py', 'w').write(sc)
plan = json.load(open(f'{IN}/music_plan.json')); GP = os.environ.get('MUSIC_GPUS', '0,1').split(','); groups = [[] for _ in GP]
for t in sorted(plan, key=lambda t: -t['dur']): min(groups, key=lambda G: sum(x['dur'] for x in G)).append(t)
procs = []
for g, ts in enumerate(groups):
    if not ts: continue
    cmds = ' ; '.join(f'cd {H}/ace/ACE-Step-1.5 && .venv/bin/python {H}/score.py "$PWD" {H}/out_{t["name"]} --seed {t["seed"]} --dur {min(120, t["dur"])} '
                      f'--caption {json.dumps(t["caption"])} > {W}/track_{t["name"]}.log 2>&1' for t in ts)
    env = dict(os.environ, CUDA_VISIBLE_DEVICES=GP[g], ACESTEP_DTYPE='float32', ACESTEP_VAE_DTYPE='float32', PYTORCH_ALLOC_CONF='expandable_segments:True')
    procs.append(subprocess.Popen(cmds, shell=True, executable='/bin/bash', env=env))
[p.wait() for p in procs]
for t in plan:
    w = glob.glob(f'{H}/out_{t["name"]}/*.wav'); lg = open(f'{W}/track_{t["name"]}.log').read().splitlines()
    print(t['name'], 'OK' if w else 'FAILED', [l for l in lg if l.startswith('took')][-1:] or lg[-5:], flush=True)
    if w: shutil.copy(w[0], f'{W}/score_{t["name"]}.wav')
print('DONE', round(time.time()-T0), 's', flush=True)
