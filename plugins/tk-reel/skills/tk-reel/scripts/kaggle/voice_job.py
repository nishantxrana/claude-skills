"""Kaggle job (runs ON Kaggle): F5-TTS takes for every script line, fp16 on T4 (fine on Turing T4s; only the GTX 16xx needs fp32),
split over both GPUs, each take transcribed by faster-whisper on the GPU. Output: /kaggle/working/takes/sNN_k.wav + sNN_k.json with
{say, mood, nfe, cfg, speed, seed, heard} - exactly the resume format of voice_f5.py, so the local run reuses them and only scores + assembles.
Input dataset (flat files, Kaggle skips sub-folders): script.py, refs.json, the mood clips, job.json {takes, seed, nfe, cfg, speed, only}."""
import os, sys, json, glob, time, subprocess
W = '/kaggle/working'; H = '/root/rt'; os.makedirs(H, exist_ok=True); T0 = time.time()
IN = os.path.dirname(glob.glob('/kaggle/input/**/script.py', recursive=True)[0]); JOB = json.load(open(IN + '/job.json'))
def sh(c):
    r = subprocess.run(c, shell=True, executable='/bin/bash', capture_output=True, text=True)
    if r.returncode: print(r.stdout[-2000:], r.stderr[-3000:], flush=True); raise SystemExit('FAILED: ' + c[:90])
# Kaggle image = Python 3.13 + uv; `python -m venv` fails (no ensurepip) and VIRTUAL_ENV is ignored: always `uv pip install --python <venv>`
sh(f'pip install -q uv && uv venv -q {H}/f5 --python 3.12 && uv pip install -q --python {H}/f5/bin/python "torch==2.6.0" "torchaudio==2.6.0" '
   f'--index-url https://download.pytorch.org/whl/cu124 && uv pip install -q --python {H}/f5/bin/python f5-tts==1.2.0 faster-whisper==1.2.1 librosa soundfile')
print('install', round(time.time() - T0), 's', flush=True)
GEN = r'''
import os, sys, json, contextlib, io, time, numpy as np, soundfile as sf, librosa
IN, gpu, idx, J = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3].split(',') if x], json.loads(sys.argv[4])
sys.path.insert(0, IN); from script import SC
M = json.load(open(IN + '/refs.json'))['moods']
import torch; from f5_tts.api import F5TTS; from faster_whisper import WhisperModel
tts = F5TTS(model='F5TTS_v1_Base', device='cuda:' + gpu)
asr = WhisperModel('small.en', device='cuda', device_index=int(gpu), compute_type='float16')
SR = 24000; os.makedirs('/kaggle/working/takes', exist_ok=True)
def trim(w):
    i = np.where(np.abs(w) > .012*np.abs(w).max()/.9)[0]; return w[max(0, i[0]-int(.015*SR)): i[-1]+int(.05*SR)]
for i in idx:
    row = SC[i]; say = row[4] if len(row) > 4 else row[0]; mood = row[1]; ref = M[mood]
    sig = {'say': say, 'mood': mood, 'nfe': J['nfe'], 'cfg': J['cfg'], 'speed': J['speed']}
    for k in range(J['takes']):
        t = time.time(); seed = 1000*i + k + J['seed']
        with contextlib.redirect_stdout(io.StringIO()):
            w, sr, _ = tts.infer(ref_file=IN + '/' + ref['wav'], ref_text=ref['text'], gen_text=say, nfe_step=J['nfe'], cfg_strength=J['cfg'],
                                 sway_sampling_coef=-1, speed=J['speed'], seed=seed, remove_silence=False, show_info=lambda *x: None, progress=None)
        w = np.asarray(w, dtype=np.float32)
        if sr != SR: w = librosa.resample(w, orig_sr=sr, target_sr=SR)
        if not np.isfinite(w).all() or np.abs(w).max() < 1e-3: print('BAD', i, k, flush=True); continue
        w = trim(w); f = f'/kaggle/working/takes/s{i:02d}_{k}.wav'; sf.write(f, w, SR)
        segs, _ = asr.transcribe(librosa.resample(w, orig_sr=SR, target_sr=16000), beam_size=5, language='en')   # in-memory array: no PyAV decode
        heard = ' '.join(s.text.strip() for s in segs)
        json.dump({**sig, 'seed': seed, 'heard': heard}, open(f[:-4] + '.json', 'w'))
        print(f'gpu{gpu} line {i} take {k} {len(w)/SR:.2f}s {time.time()-t:.1f}s | {heard}', flush=True)
'''
open(f'{H}/gen.py', 'w').write(GEN)
sys.path.insert(0, IN); from script import SC
only = set(JOB.get('only') or []); lines = [i for i in range(len(SC)) if not only or i in only]
GP = os.environ.get('VOICE_GPUS', '0,1').split(',')   # both_job.py runs the voice on GPU 0 only and the music on GPU 1
BK = {g: [] for g in GP}
for i in sorted(lines, key=lambda i: -len(SC[i][0])): min(BK.values(), key=lambda L: sum(len(SC[j][0]) for j in L)).append(i)
ps = [subprocess.Popen([f'{H}/f5/bin/python', f'{H}/gen.py', IN, g, ','.join(map(str, L)), json.dumps(JOB)], stdout=open(f'{W}/gen{g}.log', 'w'), stderr=subprocess.STDOUT)
      for g, L in BK.items() if L]
rc = [p.wait() for p in ps]
for g, r in zip([g for g, L in BK.items() if L], rc): print(f'--- gpu{g} rc {r}:', ''.join(open(f'{W}/gen{g}.log').readlines()[-3:]), flush=True)
n = len(glob.glob(f'{W}/takes/*.wav')); print('DONE takes', n, 'of', len(lines)*JOB['takes'], 'in', round(time.time()-T0), 's', flush=True)
