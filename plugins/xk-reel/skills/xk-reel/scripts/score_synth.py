"""Fallback score when ACE-Step is unavailable: arranged in code to the story beats (intro / build / lift / stop / resolve).
Usage (project folder, render venv): python score_synth.py  -> music_synth.wav. Edit PROG/motif/BPM per topic; tD = the reveal word.
"""
import numpy as np, soundfile as sf, json, re
from scipy.signal import butter, lfilter, fftconvolve
sr=44100;T=60.0;n=int(T*sr);rng=np.random.default_rng(3)
tl=json.load(open('tl.json'));S=tl['sents'];W=[dict(w,si=i) for i,s in enumerate(S) for w in s['words']]
wt=lambda si,p:next((w['a'] for w in W if w['si']==si and re.search(p,w['w'])),S[si]['t0'])
lp=lambda x,f:lfilter(*butter(2,f/(sr/2),'low'),x);hp=lambda x,f:lfilter(*butter(2,f/(sr/2),'high'),x)
L=lambda d:int(d*sr)
def add(b,t0,y,g=1.):
    a=int(t0*sr);y=y[:max(0,len(b)-a)];b[a:a+len(y)]+=y*g
mf=lambda m:440*2**((m-69)/12)
BPM=90;beat=60/BPM;bar=4*beat
# A minor progression, 2 bars each: Am  F  C  G  (voicings in MIDI)
PROG=[[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62]]
tD=wt(int(__import__('os').environ.get('REVEAL_SI','9')),__import__('os').environ.get('REVEAL_WORD',r'^debate'));stop=(tD-.45,tD);tB=S[2]['t0'];tLift=S[8]['t0'];tRes=S[10]['t0'];tEnd=S[12]['t0']
def env_arc(t):  # overall intensity 0..1 by story position
    if t<tB: return .35
    if t<tLift: return .35+.4*(t-tB)/(tLift-tB)
    if t<tD: return .85
    if t<tRes: return .8
    if t<tEnd: return .6
    return .45
strings=np.zeros(n);piano=np.zeros(n);bass=np.zeros(n);pulse=np.zeros(n)
def string_chord(ms,t0,d,g):
    N=L(d);tt=np.arange(N)/sr;y=np.zeros(N)
    for m in ms:
        f=mf(m+12)
        for dt in (-.006,-.002,.002,.006):
            ph=rng.uniform(0,6.28);y+=2*((f*(1+dt)*tt+ph/6.28)%1)-1   # detuned saws
    y=(lp(y,1500)*(.5+.5*np.sin(tt*.7))+lp(y,2600)*(.5-.5*np.sin(tt*.7)))*np.minimum(tt/1.2,1)*np.minimum((d-tt)/1.0,1)
    add(strings,t0,y/len(ms)/4,g)
def felt(m,t0,g):
    d=2.4;N=L(d);tt=np.arange(N)/sr;f=mf(m);y=np.zeros(N)
    for k,a in enumerate([1,.45,.25,.12,.06]):y+=a*np.sin(2*np.pi*f*(k+1)*tt*(1+.0004*k*k))*np.exp(-tt*(1.6+k*1.1))
    y*=np.minimum(tt/.012,1);y=lp(y,2600);add(piano,t0,y,g)
t=0;k=0
while t<T:
    ch=PROG[k%4];g=env_arc(t)
    string_chord(ch,t,2*bar+.6,.55*g)
    N=L(2*bar);tt=np.arange(N)/sr;add(bass,t,np.sin(2*np.pi*mf(ch[0]-12)*tt)*np.minimum(tt/.3,1)*np.minimum((2*bar-tt)/.3,1),.5*g)
    t+=2*bar;k+=1
motif=[69,72,76,74,72,76,79,77]   # gentle rising question
t=S[0]['t1']-.2;i=0
while t<tEnd+2:
    if not(stop[0]-.1<t<stop[1]):
        g=env_arc(t);m=motif[i%8]+(12 if t>tLift and i%4==3 else 0);felt(m,t,.22*(.6+.5*g))
    t+=beat*(1 if t<tB else .5);i+=1
t=tB
while t<tEnd:
    if not(stop[0]-.1<t<stop[1]+.05):
        N=L(.25);tt=np.arange(N)/sr;add(pulse,t,np.sin(2*np.pi*(48+40*np.exp(-tt*30))*tt)*np.exp(-tt*12),.55*env_arc(t))
    t+=beat
# swell into the reveal, then hold the resolve
N=L(2.2);tt=np.arange(N)/sr;sw=hp(rng.normal(0,1,N),2500)*(tt/2.2)**2.5;add(strings,stop[0]-2.2,sw,.05)
mix=strings*.9+piano*1.0+bass*.6+pulse*.5
# room: short synthetic reverb
ir=rng.normal(0,1,L(2.4))*np.exp(-np.arange(L(2.4))/(sr*.55));ir=lp(ir,5000);wet=fftconvolve(mix,ir)[:n];wet/=np.abs(wet).max()+1e-9
mix=mix/np.abs(mix).max()*.8+wet*.35
e=np.ones(n);e[L(stop[0]):L(stop[1])]=.08;e=np.convolve(e,np.ones(1200)/1200,'same');mix*=e
mix=mix/np.abs(mix).max()*.9;sf.write('music_synth.wav',np.stack([mix,mix],1),sr);print('ok')
