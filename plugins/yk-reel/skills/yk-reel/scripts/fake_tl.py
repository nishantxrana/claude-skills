# provisional timeline for building scenes before the voice is done (3.45 words/s)
import json, os, sys; sys.path.insert(0, os.getcwd()); from script import SC
t=0; sents=[]
for r in SC:
    ws=r[0].split(); d=len(ws)/3.45; a=t; wl=[]
    tot=sum(len(w)+2 for w in ws); x=a
    for w in ws:
        dd=d*(len(w)+2)/tot; wl.append({'w':w,'a':round(x,3),'b':round(x+dd,3),'key':w.lower().strip('.,:?!') in r[2]}); x+=dd
    sents.append({'t0':round(a,3),'t1':round(a+d,3),'text':r[0],'words':wl}); t+=d+r[3]
tl={'total':round(t+3,2),'sents':sents}; open('data.js','w').write('window.TL='+json.dumps(tl)+';'); print('total',tl['total'])
