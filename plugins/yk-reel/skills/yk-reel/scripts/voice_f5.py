"""(y-reel copy: long-form total = speech end + 2.5 s.) Narration in the cloned channel narrator's voice (F5-TTS, GPU only). Default voice since skill 5.1.

Run inside the F5 venv from the project folder:
    <tools>/f5/bin/python <skill>/scripts/voice_f5.py --target 57.5 > voice.log 2>&1
Reads script.py (SC list) from the current folder. Writes takes/ (every take + pickNN.wav), voice.wav, tl.json, data.js
(same files and formats as voice_chatterbox.py, so captions, mix.py and finalize.sh work unchanged).

How it gets her voice and emotion (approved 10 Dec 2026):
  * every line is cloned from the clip of her in the same MOOD (assets/voice_clone/refs.json: hype, tense, story, payoff),
    so the delivery comes from her own performance, not from an emotion knob;
  * F5 runs in fp32: its default fp16 gives NaN/silence on Turing GPUs (GTX 16xx); fp32 needs ~1.6 GB VRAM;
  * --takes takes per line, each checked word by word with Whisper; among word-perfect takes the pick is the one closest
    to her: speaker similarity to narrator_full (Chatterbox voice encoder, run in the cb env via voice_score.py)
    minus small penalties for pitch level / pitch movement that differ from the mood clip;
  * no time-stretch: the length comes from the word count (she runs ~3.3-3.5 words/s); --target only warns.

SC format, one tuple per sentence:
    (text, mood, [key words lowercase], gap_after_seconds[, say_text])
  text      what the captions show (and what the transcript is checked against)
  mood      hype | tense | story | payoff  (or any mood added to refs.json)
  key words gold caption highlight + small loudness lift
  gap_after 0.12-0.30 s (0.24-0.30 after the hook and before the payoff); last line 0.0
  say_text  optional: what F5 is asked to say (numbers spelled out, extra commas for a breath)
"""
import os, sys, re, json, argparse, subprocess, glob, contextlib, io, warnings
warnings.filterwarnings('ignore')
os.environ.setdefault('PYTORCH_CUDA_ALLOC_CONF', 'expandable_segments:True')
import numpy as np, soundfile as sf, librosa

SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.environ.get('REEL_TOOLS', os.path.expanduser('~/reel-tools'))
ap = argparse.ArgumentParser()
ap.add_argument('--refs', default=os.path.join(SKILL, 'assets', 'voice_clone', 'refs.json'), help='voice: refs.json with mood clips')
ap.add_argument('--takes', type=int, default=4, help='takes per line (3-5; ~23 s per take in fp32 on a GTX 1650)')
ap.add_argument('--nfe', type=int, default=32, help='F5 sampling steps')
ap.add_argument('--cfg', type=float, default=2.0, help='F5 cfg strength')
ap.add_argument('--speed', type=float, default=1.0, help='F5 speed (keep 1.0: her own pace)')
ap.add_argument('--seed', type=int, default=0, help='seed offset (change it to get a fresh set of takes)')
ap.add_argument('--only', type=str, default='', help='comma list of sentence indexes to regenerate (others reuse takes/pickNN.wav)')
# Resume: every take is saved with a .json of its text/mood/settings/seed; a rerun after a crash or restart reuses matching takes
# (still re-checked by Whisper) and regenerates only missing or changed ones. Run long jobs detached: setsid nohup ... &
ap.add_argument('--assemble-only', action='store_true')
ap.add_argument('--target', type=float, default=None, help='planned speech end (s): warns when the script is too long/short')
ap.add_argument('--total', type=float, default=None, help='video length in s; default = speech end + 2.5 (long-form outro fade)')
ap.add_argument('--no-align', action='store_true', help='keep the estimated word timings instead of Whisper word timestamps')
ap.add_argument('--scorer', default=os.path.join(TOOLS, 'cb', 'bin', 'python'), help='python of the env with chatterbox (similarity)')
a = ap.parse_args()
sys.path.insert(0, os.getcwd())
from script import SC
R = json.load(open(a.refs)); RD = os.path.dirname(os.path.abspath(a.refs)); MOODS = R['moods']
for i, row in enumerate(SC):
    assert row[1] in MOODS, f'line {i}: mood {row[1]!r} not in {list(MOODS)} (the 2nd field is a mood since skill 5.1)'
os.makedirs('takes', exist_ok=True)
cl = lambda w: re.sub(r"[^a-z'\-]", "", w.lower())
UK = {'litre': 'liter', 'litres': 'liters', 'metre': 'meter', 'metres': 'meters', 'kilometres': 'kilometers', 'centre': 'center',
      'colour': 'color', 'licence': 'license', 'licences': 'licenses', 'colours': 'colors', 'grey': 'gray', 'favourite': 'favorite', 'behaviour': 'behavior', 'okay': 'ok'}
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def n2w(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n//10] + ('' if n % 10 == 0 else ' ' + ONES[n % 10])
    if n < 1000: return ONES[n//100] + ' hundred' + ('' if n % 100 == 0 else ' ' + n2w(n % 100))
    if n < 1000000: return n2w(n//1000) + ' thousand' + ('' if n % 1000 == 0 else ' ' + n2w(n % 1000))
    return str(n)
def norm(s):
    s = s.lower().replace('%', ' percent').replace('-', ' ')
    s = re.sub(r'(\d),(\d{3})', r'\1\2', s)
    s = re.sub(r'(\d+)\.(\d+)', lambda m: n2w(int(m.group(1))) + ' point ' + ' '.join(ONES[int(d)] for d in m.group(2)), s)
    s = re.sub(r'\d+', lambda m: ' ' + n2w(int(m.group())) + ' ', s)
    return [UK.get(w, w) for w in re.sub(r"[^a-z' ]", ' ', s).split()]

def trim(w, sr):
    idx = np.where(np.abs(w) > .012*np.abs(w).max()/.9)[0]
    return w[max(0, idx[0]-int(.015*sr)): idx[-1]+int(.05*sr)]

def f0stats(w, sr):
    p = librosa.yin(w.astype('float32'), fmin=70, fmax=500, sr=sr); p = p[(p > 75) & (p < 480)]
    if len(p) < 10: return 0.0, 0.0
    m = float(np.median(p)); return m, float(np.std(12*np.log2(p/m)))

def timings(toks, s, sr):   # estimated word timings (replaced by Whisper timestamps unless --no-align)
    d = len(s)/sr; env = np.convolve(np.abs(s), np.ones(int(.012*sr))/int(.012*sr), 'same')[::int(.01*sr)]
    sil = env < 0.06*env.max(); pz = []; i = 0
    while i < len(sil):
        if sil[i]:
            j = i
            while j < len(sil) and sil[j]: j += 1
            if (j-i) >= 9 and i > 5 and j < len(sil)-5: pz.append((i*.01, j*.01))
            i = j
        else: i += 1
    bounds = [wi for wi, w in enumerate(toks[:-1]) if re.search(r'[.,:;?!]$', w)]
    wts = [max(2, len(cl(w)))+1 for w in toks]; segs = []
    if bounds and len(pz) >= len(bounds):
        sel = sorted(sorted(pz, key=lambda p: -(p[1]-p[0]))[:len(bounds)]); prev = 0; st = 0
        for b, (p0, p1) in zip(bounds, sel): segs.append((st, b, prev, p0)); st = b+1; prev = p1
        segs.append((st, len(toks)-1, prev, d))
    else: segs = [(0, len(toks)-1, 0, d)]
    out = [None]*len(toks)
    for x, b, t0, t1 in segs:
        tw = sum(wts[x:b+1]); acc = 0
        for wi in range(x, b+1): x0 = t0+(t1-t0)*acc/tw; acc += wts[wi]; out[wi] = (x0, t0+(t1-t0)*acc/tw)
    return out

SR = 24000
_M = {}
def TTS():   # loaded only when a take is missing: takes made on Kaggle (scripts/kaggle/kgpu.py voice) need no local GPU model
    if 'tts' not in _M:
        import torch
        assert torch.cuda.is_available(), 'CUDA GPU not available: refusing to run F5-TTS on CPU'
        from f5_tts.api import F5TTS
        print('device cuda', torch.cuda.get_device_name(0), '| voice', a.refs, flush=True)
        _M['tts'] = F5TTS(model='F5TTS_v1_Base', device='cuda'); _M['tts'].ema_model.float()   # fp32: fp16 is NaN/silent on GTX 16xx (Turing)
    return _M['tts']
def ASR():   # loaded only when a take has no stored transcript (Kaggle takes carry one in their .json)
    if 'asr' not in _M:
        from faster_whisper import WhisperModel
        _M['asr'] = WhisperModel('small.en', device='cpu', compute_type='int8')       # CPU keeps the 4 GB GPU free for TTS
    return _M['asr']
if not a.assemble_only:
    REFF0 = {k: f0stats(*librosa.load(os.path.join(RD, v['wav']), sr=SR)) for k, v in MOODS.items()}
    only = {int(x) for x in a.only.split(',') if x.strip()}
    todo = [i for i in range(len(SC)) if not only or i in only]; cand = {}
    for i in todo:
        row = SC[i]; text, mood = row[0], row[1]; say = row[4] if len(row) > 4 else text; ref = MOODS[mood]; cand[i] = []
        sig = {'say': say, 'mood': mood, 'nfe': a.nfe, 'cfg': a.cfg, 'speed': a.speed}
        for f in glob.glob(f'takes/s{i:02d}_*.wav'):   # takes of an earlier version of this line are stale; matching ones are reused (resume)
            j = f[:-4] + '.json'; keep = os.path.exists(j) and {k_: v for k_, v in json.load(open(j)).items() if k_ not in ('seed', 'heard')} == sig
            if not keep: os.remove(f); os.path.exists(j) and os.remove(j)
        for k in range(a.takes):
            f = f'takes/s{i:02d}_{k}.wav'
            if os.path.exists(f) and os.path.exists(f[:-4] + '.json') and json.load(open(f[:-4] + '.json')).get('seed') == 1000*i+k+a.seed:
                w, _ = sf.read(f); w = np.asarray(w, dtype=np.float32); new = False   # resume: reuse a take an interrupted run already made
            else:
              with contextlib.redirect_stdout(io.StringIO()):   # F5 prints ref_text/gen_text for every call
                w, sr, _ = TTS().infer(ref_file=os.path.join(RD, ref['wav']), ref_text=ref['text'], gen_text=say, nfe_step=a.nfe,
                                     cfg_strength=a.cfg, sway_sampling_coef=-1, speed=a.speed, seed=1000*i+k+a.seed,
                                     remove_silence=False, show_info=lambda *x: None, progress=None)
              w = np.asarray(w, dtype=np.float32)
              if sr != SR: w = librosa.resample(w, orig_sr=sr, target_sr=SR)
              if not np.isfinite(w).all() or np.abs(w).max() < 1e-3:
                  print(f'BAD {i} {k} NaN or silent output (is the model in fp32?)', flush=True); continue
              w = trim(w, SR); new = True
            d = len(w)/SR
            jm = json.load(open(f[:-4] + '.json')) if not new and os.path.exists(f[:-4] + '.json') else {}
            if 'heard' in jm: heard = jm['heard']   # transcript made with the take (Kaggle GPU Whisper)
            else:
                segs, _ = ASR().transcribe(librosa.resample(w, orig_sr=SR, target_sr=16000), beam_size=5, language='en')
                heard = ' '.join(s.text.strip() for s in segs)
            miss = [x for x in norm(text) if x not in norm(heard)]; extra = len(norm(heard)) - len(norm(text))
            m, sp = f0stats(w, SR)
            if new: sf.write(f, w, SR); json.dump({**sig, 'seed': 1000*i+k+a.seed}, open(f[:-4] + '.json', 'w'))
            cand[i].append({'f': f, 'k': k, 'miss': miss, 'extra': extra, 'f0': m, 'sp': sp, 'heard': heard})
            print(i, k, f'{d:.2f}s wps {len(text.split())/d:.2f} f0 {m:.0f} miss {miss} extra {extra} | {heard}', flush=True)
    if 'tts' in _M:
        import torch; del _M['tts']; torch.cuda.empty_cache()
    files = [c['f'] for i in cand for c in cand[i]]; sims = {}
    if files and os.path.exists(a.scorer):
        r = subprocess.run([a.scorer, os.path.join(SKILL, 'scripts', 'voice_score.py'), os.path.join(RD, R['target']), 'takes/_sim.json', *files],
                           capture_output=True, text=True)
        if r.returncode == 0: sims = json.load(open('takes/_sim.json'))
        else: print('WARN similarity scorer failed; picking by transcript + pitch only:', r.stderr.strip().splitlines()[-1:], flush=True)
    elif files: print('WARN no scorer env at', a.scorer, '; picking by transcript + pitch only', flush=True)
    for i in todo:
        if not cand[i]: print('WARN sentence', i, 'has no usable take', flush=True); continue
        rm, rsp = REFF0[SC[i][1]]
        for c in cand[i]:
            pit = abs(12*np.log2(c['f0']/rm)) if c['f0'] and rm else 0
            c['sim'] = sims.get(c['f'], 0.0)
            c['score'] = c['sim'] - .02*pit - .01*abs(c['sp']-rsp) - 1.0*len(c['miss']) - .5*max(0, c['extra']-1)
        b = max(cand[i], key=lambda c: c['score'])
        w, _ = sf.read(b['f']); sf.write(f'takes/pick{i:02d}.wav', w, SR)
        print('pick', i, 'take', b['k'], f"sim {b['sim']:.3f} f0 {b['f0']:.0f}/{rm:.0f} score {b['score']:.3f}", flush=True)
        if b['miss'] or b['extra'] > 1: print('WARN sentence', i, 'still differs from script:', b['heard'], flush=True)

# ---- assemble: picks + script gaps, no time-stretch ----
ws = []
for i in range(len(SC)):
    w, SR = sf.read(f'takes/pick{i:02d}.wav'); ws.append(w)
sents = []; aud = []; t = 0.0
for w, row in zip(ws, SC):
    text, keys, gap = row[0], [cl(x) for x in row[2]], row[3]
    toks = text.split(); tw = timings(toks, w, SR); g = np.ones(len(w))
    for tok, (x0, x1) in zip(toks, tw):
        if cl(tok) in keys:
            i0, i1 = int(x0*SR), int(min(x1, len(w)/SR)*SR)
            if i1-i0 > 10: g[i0:i1] += .12*np.hanning(i1-i0)
    y = w*g; d = len(y)/SR
    sents.append({'t0': round(t, 3), 't1': round(t+d, 3), 'text': text,
                  'words': [{'w': x, 'a': round(t+p, 3), 'b': round(t+q, 3), 'key': cl(x) in keys} for x, (p, q) in zip(toks, tw)]})
    aud += [y, np.zeros(int(gap*SR))]; t += d+gap
v = np.concatenate(aud[:-1]); v = v/np.max(np.abs(v))*.9; sf.write('voice.wav', v, SR)
if os.path.exists('voice_raw.wav'): os.remove('voice_raw.wav')   # stale: master_voice.sh would master the OLD take
if not a.no_align:   # Whisper word timestamps (estimates can be off by 1-1.5 s inside long sentences)
    from faster_whisper import WhisperModel
    asr2 = WhisperModel('small.en', device='cpu', compute_type='int8')
    segs, _ = asr2.transcribe(librosa.resample(v.astype('float32'), orig_sr=SR, target_sr=16000), word_timestamps=True, language='en', beam_size=5)
    hw = [(x.word, x.start, x.end) for s_ in segs for x in s_.words]; nk = lambda s_: re.sub(r'[^a-z0-9]', '', s_.lower()); j = 0; hit = 0; nw = 0
    for s_ in sents:
        for w_ in s_['words']:
            nw += 1; k = nk(w_['w'])
            for q in range(j, min(j+6, len(hw))):
                h = nk(hw[q][0]).replace('percent', '')
                if k and h and (h == k or h.startswith(k) or k.startswith(h)):
                    w_['a'], w_['b'] = round(hw[q][1], 3), round(hw[q][2], 3); j = q+1; hit += 1; break
        if s_['words']: s_['t0'] = min(s_['t0'], s_['words'][0]['a'])
    print(f'aligned {hit} of {nw} words to Whisper timestamps', flush=True)
end = sents[-1]['t1']; total = a.total if a.total else round(end+2.5, 2)
tl = {'total': total, 'sents': sents}; json.dump(tl, open('tl.json', 'w'))
open('data.js', 'w').write('window.TL='+json.dumps(tl)+';')
nw = sum(len(r[0].split()) for r in SC); print(f'words {nw} | {nw/end:.2f} words/s incl. gaps')
if a.target and abs(end-a.target) > 2.5:
    print(f'WARN speech ends at {end:.1f}s, target {a.target:.1f}s: {"cut" if end > a.target else "add"} about {abs(end-a.target)*nw/end:.0f} words (no time-stretch)', flush=True)
print('end', round(end, 2), '| total', total)
for i, s in enumerate(sents): print(i, s['t0'], s['t1'], s['text'][:44])
