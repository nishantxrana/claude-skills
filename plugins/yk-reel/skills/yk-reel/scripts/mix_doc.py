"""Long-form mix: mastered voice + chapter-wise music beds (crossfaded, ducked, levelled) + earshot SFX cues + transition whooshes.
Run in the render venv from the project folder after: voice_m.wav (mastered voice), audio/score_*/ (music), scene_starts.json (from the page).
Background levels follow the user's rule: music peak .097, SFX bus .36, beds .072; voice >= 17 dB over background."""
import json, re, glob, numpy as np, soundfile as sf
from scipy.signal import resample_poly
SR = 48000
def load(p):
    w, sr = sf.read(p, always_2d=True); w = w.mean(1) if w.shape[1] > 1 else w[:, 0]
    if sr != SR: w = resample_poly(w, SR, sr)
    return w.astype(np.float64)
TL = json.load(open('tl.json')); S = TL['sents']; T = TL['total']; N = int(T*SR)+SR
CH = dict((int(k), v) for k, v in json.load(open('chapters.json')))
voice = load('voice_m.wav' if __import__('os').path.exists('voice_m.wav') else 'voice.wav'); voice = np.pad(voice, (0, max(0, N-len(voice))))[:N]
def wt(si, pat, k=0):
    ws = [w for w in S[si]['words'] if re.search(pat, w['w'])]
    return ws[k]['a'] if len(ws) > k else S[si]['t0']
st = lambda si: S[si]['t0']
# ---------- music: one segment per chapter group ----------
PLAN = json.load(open('mix_plan.json'))   # {"music": [[name, first_sentence, end_sentence], ...], "dense": [[a, b], ...], "title_sentence": i}
GROUPS = [(n, a, min(b, len(S))) for n, a, b in PLAN['music']]
def desilence(m, thr_db=-45, min_gap=1.2, xf=0.3):
    # cut silent gaps (> min_gap s below thr_db) out of a generated track, joining with a short crossfade; trims silent ends
    h = int(.1*SR); n = len(m)//h; db = 20*np.log10(np.sqrt(np.mean(m[:n*h].reshape(n, h)**2, 1))+1e-9); quiet = db < thr_db
    keep = []; i = 0
    while i < n:
        j = i
        while j < n and quiet[j] == quiet[i]: j += 1
        if not quiet[i] or (j-i)*.1 < min_gap and 0 < i and j < n: keep.append((i*h, j*h))
        i = j
    segs = []
    for a0, a1 in keep:
        if segs and a0 == segs[-1][1]: segs[-1] = (segs[-1][0], a1)
        else: segs.append((a0, a1))
    out = m[segs[0][0]:segs[0][1]].copy(); k = int(xf*SR); fade = np.linspace(0, 1, k)
    for a0, a1 in segs[1:]:
        x = m[a0:a1]
        if len(x) < 2*k or len(out) < k: out = np.concatenate([out, x]); continue
        out = np.concatenate([out[:-k], out[-k:]*(1-fade) + x[:k]*fade, x[k:]])
    return out
def track(name):
    f = sorted(glob.glob(f'audio/score_{name}/*.wav'))
    if not f: return None
    m = load(f[0]); d = desilence(m); print(f'music {name}: {len(m)/SR:.1f}s -> {len(d)/SR:.1f}s after removing silent gaps'); return d
music = np.zeros(N); XF = int(1.6*SR)
title_t = S[PLAN.get('title_sentence', 0)]['t1']   # the title card plays in the gap after this sentence
for gi, (name, a, b) in enumerate(GROUPS):
    t0 = 0.0 if a == 0 else st(a) - 0.8; t1 = (title_t + 3.8) if name == 'open' else (st(b) - 0.8 if b < len(S) else T)
    m = track(name)
    if m is None: print('WARN missing music', name); continue
    need = int((t1-t0)*SR) + XF
    if len(m) < need:   # loop with crossfade
        out = m.copy()
        while len(out) < need:
            k = min(XF, len(m)//4); fade = np.linspace(0, 1, k)
            out = np.concatenate([out[:-k], out[-k:]*(1-fade) + m[:k]*fade, m[k:]])
        m = out
    m = m[:need].copy(); env = np.ones(len(m)); env[:XF] = np.linspace(0, 1, XF) if a else env[:XF]; env[-XF:] = np.linspace(1, 0, XF)
    i0 = int(t0*SR); seg = m*env; music[i0:i0+len(seg)] += seg[:max(0, N-i0)]
# music stop before the title hit, and a breath at each chapter title
def dip(t, d=0.5, depth=0.15, ramp=.12):
    i0, i1 = int(t*SR), int((t+d)*SR); r = int(ramp*SR); g = np.ones(N)
    g[i0-r:i0] = np.linspace(1, depth, r); g[i0:i1] = depth; g[i1:i1+r] = np.linspace(depth, 1, r); return g
music *= dip(title_t + 0.05, 0.35, 0.1)
# learning research (coherence principle): quieter music where the content is dense (code, terminal, state diagrams)
DENSE=[tuple(x) for x in PLAN.get('dense', [])]
dg=np.ones(N)
for a0,b0 in DENSE:
    i0=int((st(a0)+1.5)*SR); i1=int((st(b0)-1.0)*SR) if b0<len(S) else N; r=int(1.5*SR)
    dg[i0:i1]=np.minimum(dg[i0:i1],0.45); dg[i0-r:i0]=np.minimum(dg[i0-r:i0],np.linspace(1,.45,r)); dg[i1:i1+r]=np.minimum(dg[i1:i1+r],np.linspace(.45,1,r))
music_dense_gain=dg
# leveller: pull swells back towards the typical level (smoothed RMS over 2 s)
def movavg(x, w):   # centred moving average via cumulative sum (fast for long windows)
    c = np.concatenate([[0.0], np.cumsum(x)]); n = len(x); i = np.arange(n); a = np.clip(i - w//2, 0, n); b = np.clip(i + (w - w//2), 0, n)
    return (c[b] - c[a]) / np.maximum(1, b - a)
def rms(x, w): return np.sqrt(movavg(x**2, w) + 1e-12)
r = rms(music, 2*SR); typ = np.median(r[r > 1e-4]) if (r > 1e-4).any() else 1
gain = np.minimum(1, (typ*10**(1.5/20))/np.maximum(r, 1e-9)); music *= gain
pk = np.max(np.abs(music)) or 1; music *= 0.097/pk
# duck under speech (~55 %)
env = rms(voice, int(.05*SR)); sp = (env > 0.02).astype(float); sp = movavg(sp, int(.3*SR)); duck = 1 - 0.45*np.clip(sp*1.5, 0, 1)
music *= duck
music *= music_dense_gain
# ---------- SFX ----------
sfx = np.zeros(N); SX = {}
def snd(name):
    if name not in SX:
        fs = sorted(glob.glob(f'audio/sfx/{name}.wav')) or sorted(glob.glob(f'audio/sfx/{name}_*.wav')); SX[name] = [load(f) for f in fs]
    return SX[name]
cnt = {}
def P(name, t, g=1.0, at_peak=True):
    v = snd(name)
    if not v: print('WARN no sfx', name); return
    k = cnt.get(name, 0); cnt[name] = k+1; w = v[k % len(v)]; pk = int(np.argmax(np.abs(w))) if at_peak else 0
    i0 = int(t*SR) - pk
    if i0 < 0: w = w[-i0:]; i0 = 0
    e = min(N, i0+len(w)); sfx[i0:e] += w[:e-i0]*g
def R(name, t_hit, g=1.0):   # riser ending on the hit
    v = snd(name); w = v[0]; P(name, t_hit - len(w)/SR + int(np.argmax(np.abs(w)))/SR, g)
def bed(name, t0, t1, g=1.0):
    w = snd(name)[0]; n = int((t1-t0)*SR); x = np.tile(w, n//len(w)+1)[:n]; f = int(.8*SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    i0 = int(t0*SR); sfx[i0:i0+n] += x[:max(0, N-i0)]*g*(0.072/0.36)
ss = json.load(open('scene_starts.json'))
for t, tr in ss[1:]:
    if tr in ('push', 'whip'): P('whoosh' if tr == 'push' else 'whoosh_fast', t+.15, .8)
    elif tr in ('cross', 'fade'): P('whoosh', t+.2, .35)
exec(open('cues.py').read())
sfx *= 0.36/max(1e-9, np.max(np.abs(sfx)))
bg = music + sfx
vo_db = 20*np.log10(np.sqrt(np.mean(voice[np.abs(voice) > .01]**2))); bg_db = 20*np.log10(np.sqrt(np.mean(bg[np.abs(voice) > .01]**2))+1e-12)
print(f'voice over background {vo_db-bg_db:.1f} dB' + ('  WARN below 17 dB' if vo_db-bg_db < 17 else ''))
mix = voice + bg
fo = int(2.5*SR); mix[-fo:] *= np.linspace(1, 0, fo)
mix = mix[:int(T*SR)]; mix /= max(1, np.max(np.abs(mix))/0.95)
sf.write('mix.wav', np.stack([mix, mix], 1).astype(np.float32), SR); print('mix.wav', round(len(mix)/SR, 2), 's')
