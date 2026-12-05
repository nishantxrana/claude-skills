"""Music bed (synthesized) + earshot SFX placed on word timings + voice -> mix.wav (stereo 44.1 kHz, ~-16 LUFS).
Run in the render venv from the project folder after voice (tl.json, voice.wav) and sfx/ (earshot) exist.
Edit only the CHORDS / SCALE lines and the CUE SHEET block for each topic."""
import numpy as np, soundfile as sf, json, re, scipy.signal as ss, os
from scipy.signal import butter, lfilter
import pyloudnorm as pyln
sr = 44100; T = float(json.load(open("tl.json")).get("total", 60.0)); n = int(T*sr); rng = np.random.default_rng(9)
tl = json.load(open('tl.json')); S = tl['sents']; W = [dict(w, si=i) for i, s in enumerate(S) for w in s['words']]
def wt(si, pat, k=0):
    hits = [w['a'] for w in W if w['si'] == si and re.search(pat, w['w'])]
    return hits[k] if len(hits) > k else S[si]['t0']
def load(p):
    y, r = sf.read(p); y = y.mean(1) if y.ndim > 1 else y
    return ss.resample_poly(y, sr, r) if r != sr else y
voice = np.zeros(n); v = load('voice.wav'); voice[:min(n, len(v))] = v[:n]
lp = lambda x, f: lfilter(*butter(2, f/(sr/2), 'low'), x)
def add(buf, t0, y, g=1.0):
    a = int(t0*sr)
    if a < 0: y = y[-a:]; a = 0
    y = y[:max(0, len(buf)-a)]; buf[a:a+len(y)] += y*g
# ---------------- MUSIC ----------------
CHORDS = [(110,164.8,220,261.6),(87.3,130.8,174.6,220),(130.8,196,261.6,329.6),(98,146.8,196,246.9)]  # Am F C G: mysterious. Brighter for tech.
SCALE = [440,523.3,587.3,659.3,784,880,1046.5,1174.7]; BPM = 92
STOPS = [(wt(5, r'^counts')-.45, wt(5, r'^counts'))]
mus = np.zeros(n)
SCORE = os.path.exists('music.wav')
def pad(fr, t0, dur, g):
    L = int(dur*sr); tt = np.arange(L)/sr; y = np.zeros(L)
    for f in fr:
        for dt in (-.004, 0, .004): y += np.sin(2*np.pi*f*(1+dt)*tt)+.3*np.sin(4*np.pi*f*(1+dt)*tt)
    y = lp(y, 1300)*np.minimum(tt/1.5, 1)*np.minimum((dur-tt)/1.6, 1); add(mus, t0, y/(len(fr)*3), g)
t = 0; k = 0
while not SCORE and t < T: pad(CHORDS[k % 4], t, 8.0, .8); t += 7.4; k += 1
def ks(f, dur, amp=1.0, dec=.996):
    N = int(sr/f); L = int(dur*sr); o = np.zeros((L//N+3)*N); o[:N] = rng.uniform(-1, 1, N)
    for i in range(1, L//N+2):
        a = o[(i-1)*N:i*N]; o[i*N:(i+1)*N] = dec*.5*(a+np.roll(a, 1))
    return o[:L]*np.exp(-np.arange(L)/(sr*dur*.5))*amp
instop = lambda x: any(a-.1 < x < b for a, b in STOPS)
pat = [0,2,4,3,5,4,2,1,0,3,5,6,4,3,2,4]; step = 60/BPM/2; tt = 0; i = 0
while not SCORE and tt < T:
    if tt > S[1]['t0'] and (i % 2 == 0 or tt > S[min(5, len(S)-1)]['t0']) and not instop(tt): add(mus, tt, ks(SCALE[pat[i % 16]], 1.3, .9), .12)
    tt += step; i += 1
kt = S[2]['t0']
while not SCORE and kt < S[-1]['t0']:
    if not instop(kt):
        L = int(.3*sr); x = np.arange(L)/sr; add(mus, kt, np.sin(2*np.pi*(50+50*np.exp(-x*22))*x)*np.exp(-x*10), .4)
    kt += 60/BPM
if SCORE:
    y = load('music.wav'); y = y[:n]; mus[:len(y)] = y
    fi = int(.04*sr); mus[:fi] *= np.linspace(0, 1, fi)
    fo = int(2.5*sr); mus[n-fo:] *= np.linspace(1, 0, fo)**1.5
env = np.ones(n)
for a, b in STOPS: env[int(a*sr):int(b*sr)] = .15
mus *= np.convolve(env, np.ones(1500)/1500, 'same')
# ---------------- SFX (earshot files in sfx/, placed so each PEAK lands on its event) ----------------
sfx = np.zeros(n); beds = np.zeros(n)
def P(name, t, g=1.0):
    y = load(f'sfx/{name}.wav'); pk = np.argmax(np.abs(y))/sr; add(sfx, t-pk, y/np.max(np.abs(y)), g)
def R(name, t_hit, g=.45):   # riser: ends on its peak at t_hit
    y = load(f'sfx/{name}.wav'); add(sfx, t_hit-np.argmax(np.abs(y))/sr, y/np.max(np.abs(y)), g)
def bed(name, t0, t1, g):
    y = load(f'sfx/{name}.wav'); y = y/np.max(np.abs(y)); L = int((t1-t0)*sr); y = np.tile(y, L//len(y)+1)[:L]
    f = np.minimum(np.arange(L)/(.6*sr), 1)*np.minimum((L-np.arange(L))/(.6*sr), 1); add(beds, t0, y*f, g)
have = lambda nm: os.path.exists(f'sfx/{nm}.wav')
import re as _re
_m = _re.search(r"TRANS=\[(.*?)\]", open('scenes.js').read()) if os.path.exists('scenes.js') else None
TRANS = [x.strip().strip("'\"") for x in _m.group(1).split(',')] if _m else ['cross']*len(S)
for i in range(1, len(S)):
    nm = f'whoosh_{i % 4 + 1}'
    if have(nm) and TRANS[i] in ('push', 'whip'): P(nm, S[i]['t0']+.2, .5)
    elif have(nm) and TRANS[i] == 'cross': P(nm, S[i]['t0']+.2, .25)
if have('hit'): P('hit', .36, .7)
# ===== CUE SHEET: why time speeds up =====
tThis=wt(0,r'^this'); bed('crickets',0,tThis,.6); P('riffle',.4,.35)
P('whoosh_fast_1',tThis,.6)
for k in range(6): P('flick_%d'%(k%4+1),tThis+.15+k*.28,.3)
P('pop',wt(0,r'^week'),.6)
P('tick_1',wt(1,r'^eight'),.4); P('pop',wt(1,r'^slice')+.2,.5)
P('tick_2',wt(2,r'^researchers'),.35); P('tick_3',wt(2,r'^weeks'),.35); P('thump_1',wt(2,r'^same'),.5)
tE=wt(3,r'^stealing'); tk=S[3]['t0']+.1; dt=.55
for i in range(12):
    if tk>S[4]['t0']: break
    P('tear' if i<5 else 'flick_%d'%(i%4+1),tk+.08,.32 if i<5 else .25); tk+=dt; dt*=(.45 if tk>tE-.2 else .9)
bed('crickets',S[4]['t0'],S[5]['t0'],.45)
tF=wt(4,r'^flies')
for k in range(7): P('flick_%d'%(k%4+1),tF-.1+k*.17,.28)
R('riser',wt(4,r'^huge'),.3); P('thump_2',wt(4,r'^huge'),.5)
P('tick_1',wt(5,r'^clock'),.45); tM=wt(5,r'^memories')
for k in range(8): P('tick_%d'%(k%3+1),tM-.5+k*.33+.6,.3)
bed('crickets',S[6]['t0'],S[7]['t0'],.5); P('riffle',S[6]['t0']+.1,.35); P('shutter',wt(6,r'^first'),.5); P('shutter',wt(6,r'^mark'),.45)
bed('room',S[7]['t0'],S[9]['t0'],.6); tC=wt(7,r'^Copy'); tP=wt(7,r'^paste')
P('key_1',tC-.08,.6); P('key_2',tC+.02,.6); P('key_3',tP-.08,.6); P('key_1',tP+.02,.6); P('thump_3',tP+.4,.5)
P('riffle',wt(8,r'^folds'),.35); P('thump_1',wt(8,r'^week'),.6)
for w in ('route','place','skill'): P('flick_2',wt(9,r'^'+w)-.1,.4)
bed('crickets',S[9]['t0']+1,60,.5); P('riffle',S[10]['t0']+.2,.3)
# =====================================================================================================
if have('logo'): P('logo', S[-1]['t0']+.4, .9)
# ---------------- MIX ----------------
vv = voice/np.max(np.abs(voice))*.92
e = np.convolve(np.abs(vv), np.ones(int(.2*sr))/int(.2*sr), 'same'); duck = 1-.55*np.clip(e/.05, 0, 1)
# Background levels (user preference, 1 Dec 2026): music, SFX and ambience all at 60 % of the 4.2 levels
# (music peak .162 -> .097, SFX bus .6 -> .36, beds .12 -> .072). Never raise these.
m = mus*duck; m = m/np.max(np.abs(m))*.097
# Music leveller: ACE scores swell (the cat-eyes score jumped 10-15 dB mid-reel). Pull any passage louder than
# 1.5 dB over the music's typical level back down (2 s window, smooth gain; result within about 3 dB); quiet passages untouched.
# Runs AFTER the peak normalisation, so nothing is raised back up.
W2 = int(2.0*sr); ms = np.sqrt(np.convolve(m**2, np.ones(W2)/W2, 'same'))+1e-9
MREF = np.median(ms[ms > np.max(ms)*.03])*10**(1.5/20)
g = np.minimum(1.0, MREF/ms); g = np.convolve(g, np.ones(int(.8*sr))/int(.8*sr), 'same'); m = m*g
ms2 = np.sqrt(np.convolve(m**2, np.ones(W2)/W2, 'same'))
print('music leveller: max cut %.1f dB, loudest 2 s now %+.1f dB vs typical' % (20*np.log10(g.min()), 20*np.log10(ms2.max()/(MREF/10**(1.5/20)))))
sx = sfx/max(1e-9, np.max(np.abs(sfx)))*.5
bd = beds/max(1e-9, np.max(np.abs(beds)))*.072*duck
mix = vv+m+sx*.36+bd
_mt = pyln.Meter(sr); _vb = _mt.integrated_loudness(vv)-_mt.integrated_loudness(m+sx*.36+bd)
print('voice over background %.1f dB (approved 18.8; keep >= 17)' % _vb)
if _vb < 17: print('WARN voice over background below 17 dB: lower the loud SFX gains in the cue sheet', flush=True)
f = np.ones(n); f[-int(.6*sr):] = np.linspace(1, 0, int(.6*sr)); mix *= f
mt = pyln.Meter(sr); L0 = mt.integrated_loudness(mix); mix = pyln.normalize.loudness(mix, L0, -16.0)
pk = np.max(np.abs(mix))
if pk > .9: mix = mix*.9/pk
sf.write('mix.wav', np.stack([mix, mix], 1), sr); print('ok', round(L0, 1))
