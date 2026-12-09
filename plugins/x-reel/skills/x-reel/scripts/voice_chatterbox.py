"""FALLBACK narrator since skill 5.1 (the default voice is scripts/voice_f5.py, the cloned channel narrator).
Narration for a science reel with Chatterbox TTS (GPU only), cloned from the Ruth reference. Its script format uses an
exaggeration number in the 2nd field (voice_f5.py uses a mood name there). Master its output with `master_voice.sh ruth`.

Run inside the Chatterbox venv from the project folder:
    <cb-venv>/bin/python voice_chatterbox.py [--ref <skill>/assets/voice_ref_ruth.wav] [--end 57.5]
--ref defaults to assets/voice_ref_ruth.wav (Ruth Golding, LibriVox public domain; approved 1 Dec 2026).
Expressive settings (approved 1 Dec 2026): cfg 0.3, temperature 0.8; up to --takes takes per sentence, stopping after
--clean clean takes, and the clean take with the most pitch movement wins (livelier read, still word-perfect).
Reads script.py (SC list) from the current folder. Writes voice.wav, tl.json, data.js and takes/ (every take + picks).

SC format, one tuple per sentence:
    (text, exaggeration, [key words lowercase], gap_after_seconds[, say_text])
  text         what the captions show (and what the transcript is checked against)
  exaggeration 0.60-0.66 explaining lines; 0.68-0.72 reveals and numbers; 0.75-0.80 hook, twist, callback
  key words    gold caption highlight + small loudness lift
  gap_after    0.12-0.30 s (0.24-0.30 only after the hook and before the payoff)
  say_text     optional: what Chatterbox is asked to say, when punctuation helps delivery
               (e.g. "Try it yourself! A pea, at arm's length, covers ...")
"""
import os, sys, re, json, argparse, subprocess
os.environ.setdefault('PYTORCH_CUDA_ALLOC_CONF', 'expandable_segments:True')
import numpy as np, soundfile as sf, torch, librosa

ap = argparse.ArgumentParser()
ap.add_argument('--ref', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'voice_ref_ruth.wav'),
                help='reference voice wav (10-20 s, clean, expressive narration); default: the channel narrator (Ruth)')
ap.add_argument('--end', type=float, default=57.0, help='target time (s) when speech ends')
ap.add_argument('--takes', type=int, default=5, help='max takes per sentence')
ap.add_argument('--clean', type=int, default=3, help='stop after this many clean takes, then keep the most expressive one')
ap.add_argument('--cfg', type=float, default=.3, help='cfg weight (0.3: expressive pacing; 0.5 was the old calm setting)')
ap.add_argument('--temp', type=float, default=.8, help='sampling temperature')
ap.add_argument('--only', type=str, default='', help='comma list of sentence indexes to regenerate (others reuse takes/pickNN.wav)')
ap.add_argument('--assemble-only', action='store_true')
ap.add_argument('--total', type=float, default=None, help='video length in s; default = speech end + 0.6 (seamless loop reel, no end card)')
ap.add_argument('--no-align', action='store_true', help='keep the estimated word timings (default: replace them with Whisper word timestamps)')
a = ap.parse_args()
sys.path.insert(0, os.getcwd())
from script import SC
os.makedirs('takes', exist_ok=True)
cl = lambda w: re.sub(r"[^a-z'\-]", "", w.lower())
norm = lambda s: re.sub(r"[^a-z ]", "", s.lower().replace('-', ' ')).split()
NUMWORDS = {'zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','twenty',
            'thirty','forty','fifty','hundred','thousand','million','billion','percent','kilometres','kilometers','metres','degrees'}

def timings(toks, s, sr):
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

def trim(w, sr):
    idx = np.where(np.abs(w) > .012*np.abs(w).max()/.9)[0]
    return w[max(0, idx[0]-int(.015*sr)): idx[-1]+int(.05*sr)]

def expressiveness(w, sr):
    """Pitch movement in semitones (std of f0 around its median); higher = livelier delivery."""
    f0, vf, _ = librosa.pyin(w.astype('float32'), fmin=110, fmax=500, sr=sr, frame_length=1024, hop_length=240)
    v = f0[vf & np.isfinite(f0)]
    return float(np.std(12*np.log2(v/np.median(v)))) if len(v) > 20 else 0.0

SR = 24000
if not a.assemble_only:
    assert torch.cuda.is_available(), 'CUDA GPU not available: refusing to run Chatterbox on CPU'
    from chatterbox.tts import ChatterboxTTS
    from faster_whisper import WhisperModel
    print('device cuda', torch.cuda.get_device_name(0), '| ref', os.path.basename(a.ref), flush=True)
    m = ChatterboxTTS.from_pretrained(device='cuda'); SR = m.sr
    m.prepare_conditionals(a.ref, exaggeration=0.5)
    asr = WhisperModel('small.en', device='cpu', compute_type='int8')   # CPU keeps the 4 GB GPU free for TTS
    only = {int(x) for x in a.only.split(',') if x.strip()}
    for i, row in enumerate(SC):
        if only and i not in only: continue
        text, ex = row[0], row[1]; say = row[4] if len(row) > 4 else text; cands = []
        for k in range(a.takes):
            torch.manual_seed(1000+i*17+k)
            with torch.inference_mode():
                w = m.generate(say, audio_prompt_path=a.ref, exaggeration=ex, cfg_weight=a.cfg, temperature=a.temp).squeeze().cpu().numpy()
            w = trim(w, SR); d = len(w)/SR; wps = len(say.split())/d   # say_text spells numbers out, so its word count matches the speech
            segs, _ = asr.transcribe(librosa.resample(w, orig_sr=SR, target_sr=16000), beam_size=5, language='en')
            heard = ' '.join(s.text.strip() for s in segs)
            miss = [x for x in norm(text) if x not in norm(heard) and x not in NUMWORDS]
            extra = len(norm(heard)) - len(norm(text))
            score = len(miss)*3 + max(0, extra-1)*2 + (0 if 2.0 < wps < 4.0 else 3)
            ev = expressiveness(w, SR)
            sf.write(f'takes/s{i:02d}_{k}.wav', w, SR)
            print(i, k, f'{d:.2f}s wps {wps:.2f} expr {ev:.2f} miss {miss} extra {extra} | {heard}', flush=True)
            cands.append((score, -ev, k, w, heard))
            if sum(1 for c in cands if c[0] == 0) >= a.clean: break
        best = sorted(cands, key=lambda c: (c[0], c[1]))[0]
        best = (best[0], best[3], best[2], best[4], -best[1])
        sf.write(f'takes/pick{i:02d}.wav', best[1], SR)
        print('pick', i, 'take', best[2], 'score', best[0], 'expr %.2f' % best[4], flush=True)
        if best[0] > 0: print('WARN sentence', i, 'still differs from script:', best[3], flush=True)

# ---- assemble: fit speech to the target end with a gentle tempo change (pitch unchanged) ----
ws = []
for i in range(len(SC)):
    w, SR = sf.read(f'takes/pick{i:02d}.wav'); ws.append(w)
gaps = sum(r[3] for r in SC[:-1]); speech = sum(len(w) for w in ws)/SR
fac = speech/(a.end-gaps)
print(f'speech {speech:.2f}s + gaps {gaps:.2f}s; tempo {fac:.3f}', flush=True)
if fac > 1.12 or fac < 0.92:
    print('WARN tempo outside 0.92-1.12: shorten or lengthen the script instead of stretching further', flush=True)
fac = min(1.12, max(0.92, fac))
if abs(fac-1) > 0.005:
    out = []
    for i, w in enumerate(ws):
        sf.write('takes/_a.wav', w, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'takes/_a.wav', '-af', f'atempo={fac:.4f}', 'takes/_b.wav'], check=True)
        out.append(sf.read('takes/_b.wav')[0])
    ws = out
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
# ---- word timings from Whisper (the estimates above can be off by 1-1.5 s inside long sentences) ----
if not a.no_align:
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
total = a.total if a.total else round(sents[-1]['t1']+0.6, 2)
tl = {'total': total, 'sents': sents}; json.dump(tl, open('tl.json', 'w'))
open('data.js', 'w').write('window.TL='+json.dumps(tl)+';')
print('end', round(sents[-1]['t1'], 2), '| total', total)
for i, s in enumerate(sents): print(i, s['t0'], s['t1'], s['text'][:44])
