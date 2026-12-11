"""After the voice: chapters.json, subtitles (SRT), YouTube chapter list."""
import json,re,os,sys
sys.path.insert(0, os.getcwd())
from script import SC,CH
tl=json.load(open('tl.json'));S=tl['sents']
json.dump(sorted([[k,v] for k,v in CH.items()]),open('chapters.json','w'))
open('chapters.js','w').write('window.CHAPTERS='+json.dumps(sorted([[k,v] for k,v in CH.items()]))+';')
def ts(t,srt=True):
    h=int(t//3600);m=int(t%3600//60);s=t%60
    return f'{h:02d}:{m:02d}:{int(s):02d},{int((s%1)*1000):03d}' if srt else (f'{m}:{int(s):02d}' if h==0 else f'{h}:{m:02d}:{int(s):02d}')
# subtitles: split sentences into cues of <= 42 chars per line, 2 lines max, using word times
cues=[]
for s in S:
    ws=s['words'];cur=[]
    for w in ws:
        cur.append(w)
        txt=' '.join(x['w'] for x in cur)
        if len(txt)>70 or re.search(r'[.?!:]$',w['w']) and len(txt)>30:
            cues.append((cur[0]['a'],cur[-1]['b'],txt));cur=[]
    if cur:cues.append((cur[0]['a'],cur[-1]['b'],' '.join(x['w'] for x in cur)))
out=[]
for i,(a,b,t) in enumerate(cues):
    nb=cues[i+1][0] if i+1<len(cues) else b+1
    b=min(max(b+.3,a+1.0),nb-.05)
    if len(t)>42:
        mid=len(t)//2;k=t.rfind(' ',0,mid+8);t=t[:k]+'\n'+t[k+1:]
    out.append(f'{i+1}\n{ts(a)} --> {ts(b)}\n{t}\n')
open('subtitles.srt','w').write('\n'.join(out))
ch=['0:00 '+CH[0]]+[f'{ts(max(0,S[k]["t0"]-.3),False)} {v}' for k,v in sorted(CH.items()) if k>0]
open('youtube_chapters.txt','w').write('\n'.join(ch)+'\n');print('\n'.join(ch));print(len(out),'subtitle cues')
