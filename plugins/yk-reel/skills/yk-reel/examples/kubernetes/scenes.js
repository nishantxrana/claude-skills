/* (yk-reel example; needs engine/editorial.js loaded first)
   Kubernetes in 2 minutes v2, look A (monochrome editorial), refined:
   - one continuous cluster world (same layout across scenes, camera moves instead of slide changes)
   - opacity layers: focus 100 %, context ~40 %, grid ~15 % (signalling)
   - every visual keyed to the word that names it (temporal contiguity); short labels next to what they name
   - explanatory additions: capacity bars + scheduling, pod anatomy, user -> service -> pods, kubectl apply, desired vs actual, threshold autoscaling
   Units 1920x1080 (rendered larger). */
// ---------- cluster world ----------
const NXS=[340,770,1200],NY=560,NW=380,NH=300;
const podXY=(i,k)=>[NXS[i]+26+k*124,NY+74];
function bars(c,x,y,w,cpu,mem,a){if(a<=.01)return;[[cpu,'cpu'],[mem,'mem']].forEach(([v,l],i)=>{const yy=y+i*24;mono(c,l,x,yy,a,{size:14,col:G3});c.save();c.globalAlpha*=a;
 c.fillStyle=G5;rr(c,x+46,yy-3,w-46,6,3);c.fill();c.fillStyle=v>.85?WH:G1;rr(c,x+46,yy-3,Math.max(4,(w-46)*cl(v,0,1)),6,3);c.fill();c.restore()})}
function nodeCard(c,x,y,name,o={}){const a=o.a??1;if(a<=.01)return;const dead=o.dead||0,fl=o.flick||0;const al=a*(fl>0&&fl<1?(Math.sin(fl*40)>0?.35:1):1);card(c,x,y,NW,NH,{a:al,dead,hi:o.hi});
 mono(c,name,x+26,y+38,al*lerp(1,.45,dead),{col:WH,size:20});const st=dead>.5?'NotReady':'Ready';txt(c,st,x+NW-26,y+38,{font:F(500,19),col:dead>.5?G3:G2,align:'right',al,shadow:false});
 c.save();c.globalAlpha*=al;c.fillStyle=dead>.5?G4:'rgba(255,255,255,.75)';c.beginPath();c.arc(x+NW-26-tw(c,st,F(500,19))-16,y+38,4,0,7);c.fill();c.restore();
 if(o.bars!=null&&dead<.5)bars(c,x+26,y+NH-52,NW-52,o.bars[0],o.bars[1],al*(o.barsA??1))}
// pod = wrapper around a container; st 'on' | 'new' | 'off' | 'hot'
function pod(c,x,y,o={}){const a=o.a??1;if(a<=.01)return;const w=o.w||104,h=o.h||124,st=o.st||'on',k=o.k??1;c.save();c.globalAlpha*=a;c.translate(x+w/2,y+h/2);c.scale(k,k);c.translate(-w/2,-h/2);
 rr(c,0,0,w,h,12);if(st==='new'){c.fillStyle=WH;c.fill()}else if(st==='off'){c.fillStyle='rgba(255,255,255,.025)';c.fill();c.strokeStyle=G4;c.setLineDash([4,5]);c.lineWidth=1.2;c.stroke();c.setLineDash([])}
 else{c.fillStyle=st==='hot'?'rgba(255,255,255,.28)':'rgba(255,255,255,.1)';c.fill();c.strokeStyle=st==='hot'?G1:G4;c.lineWidth=1.2;c.stroke()}
 if(st!=='off'){rr(c,16,18,w-32,46,6);c.fillStyle=st==='new'?'#000':'rgba(255,255,255,.16)';c.fill();c.strokeStyle=st==='new'?'#000':G3;c.lineWidth=1;c.stroke();c.strokeStyle=st==='new'?'rgba(255,255,255,.35)':G5;
  c.beginPath();for(let i=1;i<5;i++){c.moveTo(16+i*(w-32)/5,22);c.lineTo(16+i*(w-32)/5,60)}c.stroke()}
 c.restore();if(o.label!==false)mono(c,o.label||'web',x+w/2,y+h-22,a,{size:16,align:'center',col:st==='new'?'#000':st==='off'?G3:G1})}
// helm wheel line drawing (7 spokes), p = draw-on 0..1
function helmDraw(c,x,y,R,p,a=1,rot=0,lw=3){if(p<=0||a<=.01)return;c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(rot);c.strokeStyle=WH;c.lineWidth=lw;c.lineCap='round';
 const p1=cl(p/.35,0,1);c.beginPath();c.arc(0,0,R,-Math.PI/2,-Math.PI/2+p1*Math.PI*2);c.stroke();
 for(let i=0;i<7;i++){const q=cl((p-.3-i*.06)/.25,0,1);if(q<=0)continue;const an=-Math.PI/2+i/7*Math.PI*2;c.beginPath();c.moveTo(Math.cos(an)*R*.22,Math.sin(an)*R*.22);c.lineTo(Math.cos(an)*lerp(R*.22,R*1.22,q),Math.sin(an)*lerp(R*.22,R*1.22,q));c.stroke();
  if(q>=1){c.beginPath();c.arc(Math.cos(an)*R*1.26,Math.sin(an)*R*1.26,lw*1.6,0,7);c.fillStyle=WH;c.fill()}}
 if(p>.3){c.beginPath();c.arc(0,0,R*.22,0,Math.PI*2*cl((p-.3)/.2,0,1));c.stroke()}c.restore()}

// ---- base cluster state used across scenes ----
function clusterWorld(c,t,o={}){const fa=o.frame??1;
 if(fa>0){c.save();c.globalAlpha*=fa*(o.ctx??1);rr(c,280,380,1360,540,20);c.strokeStyle=G4;c.lineWidth=1.5;c.setLineDash([2,6]);c.stroke();c.restore();mono(c,'cluster',310,412,fa*(o.ctx??1),{col:G2,size:17})}
 NXS.forEach((x,i)=>nodeCard(c,x,NY,'node-'+(i+1),{a:(o.nodesA?o.nodesA[i]:1)*(o.ctx??1),dead:(o.dead||[])[i]||0,flick:(o.flick||[])[i]||0,bars:(o.bars||[])[i],barsA:o.barsA,hi:(o.hi||[])[i]}))}
// live traffic packets from the left edge into healthy pods
function traffic(c,t,targets,a,rate=.6){if(a<=.01)return;for(let k=0;k<9;k++){const ph=(t*rate+k/9)%1,tg=targets[k%targets.length];if(!tg)continue;const [px,py]=tg;
 const x=bz(ph,180,330,px-120,px+52),y=bz(ph,NY+150,NY+150,py+200,py+124);dot(c,x,y,3.5,a*Math.sin(ph*Math.PI))}}

// ================= SCENES =================
// 0-3: cold open in the cluster world: live traffic, node-2 dies, pods move themselves, "Kubernetes"
SCN.push({s:0,tr:'fade',f:(c,t,u)=>{stageA(c,t);const td=wt(0,/^died/),tm=st(2)+.4,tk=st(3);const dd=ea(t,td+.35,.4),fl=cl((t-td)/.45,0,1);
 const dim=ea(t,tk-.15,.6);c.save();zoomAt(c,lerp(1.06,1.0,ea(t,0,9)),960,700);c.globalAlpha*=1-dim*.85;
 const mv=eio(cl((t-tm)/1.5,0,1)),mv2=eio(cl((t-tm-.35)/1.5,0,1));
 clusterWorld(c,t,{dead:[0,dd,0],flick:[0,fl,0],bars:[[.42+.18*mv2,.38+.14*mv2],[.55,.5],[.36+.22*mv,.33+.2*mv]]});
 const healthy=[podXY(0,0),podXY(0,1),podXY(2,0),podXY(2,1)];traffic(c,t,dd>.5?healthy:healthy.concat([podXY(1,0),podXY(1,1)]),ea(t,.4,1));
 pod(c,...podXY(0,0));pod(c,...podXY(0,1),{label:'api'});pod(c,...podXY(2,0));pod(c,...podXY(2,1),{label:'api'});
 // node-2's pods: ghost, then move (web -> node-3 slot 2, api -> node-1 slot 2)
 const [ax,ay]=podXY(1,0),[bx,by]=podXY(1,1),[cx,cy]=podXY(2,2),[ex,ey]=podXY(0,2);
 if(t<tm){pod(c,ax,ay,{st:dd>.5?'off':'on'});pod(c,bx,by,{st:dd>.5?'off':'on',label:'api'})}
 else{pod(c,ax,ay,{st:'off',label:false,a:1-mv});pod(c,bx,by,{st:'off',label:false,a:1-mv2});
  path(c,ax+52,ay,ax+120,ay-250,cx-60,cy-250,cx+52,cy,ea(t,tm-.2,1.2),.6*(1-ea(t,tm+2,.6)));path(c,bx+52,by,bx-60,by-250,ex+140,ey-250,ex+52,ey,ea(t,tm+.15,1.2),.6*(1-ea(t,tm+2.3,.6)));
  pod(c,bz(mv,ax,ax+68,cx-112,cx),bz(mv,ay,ay-250,cy-250,cy),{st:mv>=1?'new':'on'});pod(c,bz(mv2,bx,bx-112,ex+88,ex),bz(mv2,by,by-250,ey-250,ey),{st:mv2>=1?'new':'on',label:'api'})}
 c.restore();
 c.save();c.globalAlpha*=1-dim;kick(c,'02:00  ·  production',140,120,ea(t,.3,.6));
 beats(c,t,[[td-.15,'One server just died.',null],[st(1),'One server just died.','No alerts. No pages. Nobody awake.'],[st(2),'Your app moves itself.','Before anyone wakes up.']],{y:205});c.restore();
 if(dim>0){helmDraw(c,960,430,92,ea(t,tk-.1,1.1),dim,t*.15);h1(c,'Kubernetes',960,640,ea(t,tk+.15,.5),{size:132,align:'center'});mono(c,'container orchestration',960,730,ea(t,tk+.45,.5),{align:'center',col:G2,size:20,ls:3})}}});
// 4: title card (wheel turns slowly, topics tick in)
SCN.push({s:4,tr:'cross',f:(c,t,u)=>{stageA(c,t);const t0=st(4);helmDraw(c,1500,560,250,1,.07,t*.05,2);
 kick(c,'A two-minute explainer',140,330,ea(t,t0,.6));h1(c,'Kubernetes,',136,440,ea(t,t0+.15,.7),{size:124});h1(c,'in two minutes.',136,570,ea(t,t0+.35,.7),{size:124,col:G2});
 [['01','Desired state'],['02','The control loop'],['03','Nodes, pods, services']].forEach(([n,s],i)=>{const a=ea(t,t0+1+i*.22,.5),y=720+i*64;hair(c,140,y-34,760,y-34,a,G5);mono(c,n,140,y,a,{col:G3});txt(c,s,200,y,{font:F(500,28),col:G1,al:a,shadow:false})});
 hair(c,140,878,760,878,ea(t,t0+1.6,.5),G5)}});
// 5-6: a container assembles from layers; one is easy
SCN.push({s:5,tr:'cross',f:(c,t,u)=>{stageA(c,t);chapterK(c,t,1,'The problem',st(5));const e6=ea(t,st(6),.8);
 beats(c,t,[[st(5),'A container','Your code, packed with everything it needs.'],[st(6),'One container is easy.','One machine, one box. Nothing to manage.']]);
 const bx=lerp(960,700,e6),by=600,w=420,h=300,x=bx-w/2,y=by-h/2;
 const L=[['runtime',/^needs/,0],['libraries',/^everything/,1],['your code',/^code/,2]];
 L.forEach(([s,re,i])=>{const tt=wt(5,re),a=ea(t,tt-.2,.5),k=eo(cl((t-tt+.2)/.6,0,1)),yy=y+h-70-i*78,fx=i===1?-260:i===2?260:0,fy=i===0?140:0;
  c.save();c.globalAlpha*=a;c.translate(fx*(1-k),fy*(1-k));rr(c,x+24,yy,w-48,62,8);c.fillStyle=i===2?'rgba(255,255,255,.92)':'rgba(255,255,255,.08)';c.fill();c.strokeStyle=i===2?WH:G4;c.lineWidth=1.2;c.stroke();c.restore();
  mono(c,s,x+50+fx*(1-k),yy+32+fy*(1-k),a,{col:i===2?'#000':G1,size:20})});
 const sealed=ea(t,se(5)-.3,.5);drawRect(c,x,y,w,h,16,sealed,G1);mono(c,'container',x+24,y-22,sealed,{col:WH,size:18});
 if(e6>0){c.save();c.globalAlpha*=e6;rr(c,bx-260,by-210,520,440,18);c.strokeStyle=G4;c.setLineDash([2,6]);c.lineWidth=1.5;c.stroke();c.restore();mono(c,'machine',bx-236,by-232,e6,{col:G2,size:16});
  txt(c,'1',1300,560,{font:F(600,160),col:WH,ls:-6,al:ea(t,st(6)+.2,.5),shadow:false});mono(c,'container  ·  1 machine',1310,650,ea(t,st(6)+.35,.5),{col:G2})}}});
// 7: five hundred across fifty machines; traffic doubling each evening
SCN.push({s:7,tr:'cross',f:(c,t,u)=>{stageA(c,t,{dots:.5});const th=wt(7,/^hundred/),tf=wt(7,/^fifty/),tt=wt(7,/^traffic/),tq=TQ(t);
 const n=Math.round(500*ea(tq,th-.4,1.3));txt(c,fmtN(n),136,210,{font:F(600,112),col:WH,ls:-4,shadow:false,al:ea(t,th-.5,.3)});mono(c,'containers',140,290,ea(t,th-.3,.4),{col:G2});
 txt(c,'50',620,210,{font:F(600,112),col:WH,ls:-4,shadow:false,al:ea(t,tf,.4)});mono(c,'machines',624,290,ea(t,tf+.1,.4),{col:G2});
 c.save();zoomAt(c,lerp(1.04,1,ea(t,st(7),5)),960,620);const x0=140,y0=380,cw=158,chh=80;
 for(let m=0;m<50;m++){const r=Math.floor(m/10),q=m%10,x=x0+q*(cw+6),y=y0+r*(chh+12),ma=ea(t,tf-.4+(q+r)*.03,.35);
  if(ma>0){c.save();c.globalAlpha*=ma;rr(c,x,y,cw,chh,6);c.strokeStyle=G4;c.lineWidth=1;c.stroke();c.restore()}
  for(let k=0;k<10;k++){const a=ea(t,th-.5+(m*10+k)*.0022,.2);if(a<=0)continue;const busy=hash(m*13+k+Math.floor(t*2))>.93&&t>tt;c.save();c.globalAlpha*=a;c.fillStyle=busy?WH:'rgba(255,255,255,.5)';c.fillRect(x+12+(k%5)*28,y+14+Math.floor(k/5)*30,20,22);c.restore()}}c.restore();
 const ga=ea(t,tt-.2,.5);if(ga>0){const gx=1060,gy=280,gw=720;hair(c,gx,gy,gx+gw,gy,ga,G4);['Mon','Tue','Wed','Thu'].forEach((d,i)=>mono(c,d,gx+i*gw/4+8,gy+26,ga,{col:G3,size:15}));
  c.save();c.globalAlpha*=ga;c.strokeStyle=WH;c.lineWidth=2;c.lineJoin='round';c.beginPath();const pr=ea(t,tt,2.2);for(let i=0;i<=240*pr;i++){const u2=i/240,d=Math.floor(u2*4),f=u2*4-d,v=10+Math.pow(2,d)*15*Math.exp(-Math.pow((f-.75)/.08,2));i?c.lineTo(gx+u2*gw,gy-v):c.moveTo(gx+u2*gw,gy-v)}c.stroke();c.restore();
  kick(c,'traffic · evenings ×2',gx+gw,gy-150,ga,{align:'right',col:G2,size:15})}}});
// 8: the full-time job, each item with a small animated glyph
SCN.push({s:8,tr:'cross',f:(c,t,u)=>{stageA(c,t);const items=[['Which machine runs which container?',/^which/],['A machine died. Move everything on it.',/^what/],['Traffic doubled. Start more copies.',/^machine/],['Ship version two without downtime.',/^dies/]];
 items.forEach(([s,re],i)=>{const t0=wt(8,re),a=ea(t,t0-.1,.45),y=200+i*118,gx=1260;hair(c,140,y-58,1480,y-58,a,G5);mono(c,String(i+1).padStart(2,'0'),140,y,a,{col:G3});txt(c,s,220,y,{font:F(500,40),col:WH,al:a,ls:-1,shadow:false});
  const q=(t-t0)%2.4/2.4;c.save();c.globalAlpha*=a;c.strokeStyle=G1;c.fillStyle=G1;c.lineWidth=1.5;
  if(i===0){for(let k=0;k<3;k++){rr(c,gx+k*60,y-18,44,36,4);c.stroke()}const xx=gx+lerp(0,120,eio(q));c.fillRect(xx+12,y-8,20,16)}
  if(i===1){rr(c,gx,y-18,44,36,4);c.setLineDash([3,4]);c.stroke();c.setLineDash([]);rr(c,gx+120,y-18,44,36,4);c.stroke();c.fillRect(lerp(gx+12,gx+132,eio(q)),y-8,20,16)}
  if(i===2){for(let k=0;k<3;k++){const ka=cl(q*3-k,0,1);c.globalAlpha=a*ka;c.fillRect(gx+k*42,y-14,30,28)}}
  if(i===3){c.globalAlpha=a;c.fillStyle=G2;c.fillRect(gx,y-14,30,28);c.fillStyle=WH;c.fillRect(gx+60,y-14,30*eio(q),28);mono(c,'v1',gx+15,y+36,a,{align:'center',size:14,col:G3});mono(c,'v2',gx+75,y+36,a,{align:'center',size:14,col:G3})}
  c.restore()});
 hair(c,140,672,1480,672,ea(t,wt(8,/^dies/),.5),G5);const fa=ea(t,wt(8,/^full/),.5);h1(c,'A full-time job.',136,820,fa,{size:96});p1(c,'For a person. Every night.',140,898,ea(t,wt(8,/^job/)+.2,.5))}});
// 9-10: Kubernetes takes it: instructions vs desired outcome
SCN.push({s:9,tr:'cross',f:(c,t,u)=>{stageA(c,t);chapterK(c,t,2,'The core idea',st(9));h1(c,'Kubernetes takes that job.',136,200,ea(t,st(9),.6),{size:72});helmDraw(c,1690,180,46,ea(t,st(9),1),1,t*.3,2.5);
 const t1=wt(10,/^do/),ha=ea(t,t1,.5),wa=ea(t,wt(10,/^want/),.5),strike=ea(t,wt(10,/^tell/,1),.7);
 kick(c,'Instructions  ·  how',140,400,ha);['Start web on machine 3.','If machine 3 dies,','start web on machine 7.','Check again at 2 AM.'].forEach((s,i)=>{const sh=Math.floor(s.length*ea(t,t1+i*.28,.45));const a=ha*lerp(1,.35,strike);
  txt(c,s.slice(0,sh),140,470+i*62,{font:MONO(500,30),col:G1,al:a,shadow:false});if(strike>0){const w=tw(c,s,MONO(500,30));hair(c,140,470+i*62,140+w*cl(strike*1.5-i*.15,0,1),470+i*62,1,G2,1.5)}});
 hair(c,960,400,960,760,wa,G5);
 kick(c,'Desired outcome  ·  what',1040,400,wa);txt(c,'3 copies of web,',1040,480,{font:F(600,56),col:WH,ls:-1.6,al:wa,shadow:false});txt(c,'always running.',1040,548,{font:F(600,56),col:G2,ls:-1.6,al:ea(t,wt(10,/^want/)+.25,.5),shadow:false});
 for(let k=0;k<3;k++)pod(c,1040+k*124,640,{a:ea(t,wt(10,/^want/)+.4+k*.12,.4),k:lerp(.85,1,ea(t,wt(10,/^want/)+.4+k*.12,.4))})}});
// 11-12: desired state in a file, applied with kubectl
const YML=['apiVersion: apps/v1','kind: Deployment','metadata:','  name: web','spec:','  replicas: 3','  template:','    spec:','      containers:','      - name: web','        image: shop/web:1.4'];
SCN.push({s:11,tr:'cross',f:(c,t,u)=>{stageA(c,t);const a=ea(t,st(11)-.2,.5),x=140,y=120,w=800,h=600;card(c,x,y,w,h,{a,hi:.1});
 c.save();c.globalAlpha*=a;for(let i=0;i<3;i++){c.fillStyle=G4;c.beginPath();c.arc(x+34+i*24,y+36,6,0,7);c.fill()}c.restore();mono(c,'web.yaml',x+w/2,y+37,a,{align:'center',col:G2,size:18});hair(c,x,y+72,x+w,y+72,a,G5);
 const tot=YML.join('\n').length;codeMono(c,x+110,y+120,YML,Math.floor(tot*ea(t,st(11),1.6)),{5:ea(t,wt(11,/^Three/),.35)});
 // terminal: kubectl apply
 const ta=ea(t,wt(12,/^short/)-.3,.4);card(c,x,y+640,w,190,{a:ta});const cmd='kubectl apply -f web.yaml',ty=wt(12,/^short/);
 mono(c,'$ '+cmd.slice(0,Math.floor(cmd.length*ea(t,ty,.8))),x+32,y+700,ta,{col:WH,size:24});mono(c,'deployment.apps/web created',x+32,y+752,ea(t,ty+1,.3),{col:G2,size:24});
 const da=ea(t,wt(12,/^desired/),.5);kick(c,'Desired state',1060,360,da);h1(c,'What you want,',1056,450,da,{size:68});h1(c,'not how to get it.',1056,530,ea(t,wt(12,/^desired/)+.2,.5),{size:68,col:G2});
 p1(c,'One short file. One command.',1060,612,ea(t,wt(12,/^short/),.5))}});
// 13-14: the control loop: desired vs actual
SCN.push({s:13,tr:'cross',f:(c,t,u)=>{stageA(c,t);const a=ea(t,st(13)-.1,.6),cx=560,cy=600,R=220,tdf=wt(14,/^different/),tfx=wt(14,/^fixes/);
 h1(c,'The control loop',136,180,ea(t,st(13),.6),{size:72});p1(c,'Compare what you want with what is running. Fix the gap.',140,248,ea(t,st(13)+.3,.5));
 c.save();c.globalAlpha*=a;c.strokeStyle=G4;c.lineWidth=1.5;c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();const ang=-Math.PI/2+(t-st(13))*1.3;
 c.strokeStyle=WH;c.lineWidth=2.2;c.beginPath();c.arc(cx,cy,R,ang-1,ang);c.stroke();c.restore();dot(c,cx+Math.cos(ang)*R,cy+Math.sin(ang)*R,7,a);
 [['Observe',-Math.PI/2],['Compare',Math.PI/6],['Act',Math.PI*5/6]].forEach(([s,an])=>{const x=cx+Math.cos(an)*R,y=cy+Math.sin(an)*R;c.save();c.globalAlpha*=a;c.fillStyle='#000';c.beginPath();c.arc(x,y,12,0,7);c.fill();c.strokeStyle=G1;c.lineWidth=1.5;c.stroke();c.restore();
  txt(c,s,x+Math.cos(an)*58,y+Math.sin(an)*46,{font:F(500,27),col:G1,align:'center',al:a,shadow:false})});
 mono(c,'every few seconds',cx,cy,ea(t,wt(13,/^every/),.5),{align:'center',col:G2,size:19});
 const ca=ea(t,wt(13,/^compares/),.5),gone=t>tdf-.1&&t<tfx+.15;card(c,980,380,800,420,{a:ca});
 kick(c,'desired',1030,450,ca);kick(c,'running',1030,640,ca);
 for(let k=0;k<3;k++){pod(c,1250+k*130,400,{a:ca,w:96,h:112,label:false});if(k<2||!gone){const nw=k===2&&t>tfx;pod(c,1250+k*130,590,{a:ca,w:96,h:112,label:false,st:nw&&t<tfx+1.2?'new':'on',k:nw?lerp(.6,1,eo(cl((t-tfx)/.4,0,1))):1})}else pod(c,1250+k*130,590,{a:ca,w:96,h:112,label:false,st:'off'})}
 const scan=((t-st(13))*.5)%1;hair(c,1220+scan*420,390,1220+scan*420,712,ca*.6,G3,1.5);
 mono(c,gone?'mismatch  ·  2 of 3':t>tfx?'reconciled  ·  3 of 3':'match  ·  3 of 3',1030,760,ca,{col:gone?G2:WH,size:18})}});
// 15-20: the pieces, one diagram; camera visits each piece
SCN.push({s:15,tr:'push',f:(c,t,u)=>{stageA(c,t,{dots:.6});chapterK(c,t,3,'The pieces',st(15));
 const tc=wt(16,/^cluster/),tn=wt(16,/^nodes/),tp=wt(17,/^pods/),td=wt(18,/^deployment/),ts=wt(19,/^service/),tb=st(20),tdc=wt(20,/^decides/);
 const ck=t<tc?0:t<tp?1:t<td?2:t<ts?3:t<tb?4:5;const foc=k=>ck===k||ck===0?1:.4;
 beats(c,t,[[st(15),'How the pieces fit.',null],[tc,'Cluster','A group of machines, called nodes.'],[tp,'Pod','A wrapper around your container. The unit Kubernetes schedules.'],[td,'Deployment','Keeps the right number of pods alive.'],[ts,'Service','One stable address. Traffic finds a healthy pod.'],[tb,'Control plane','The brain. Decides where every pod runs.']],{y:190});
 // camera: zoom into node-1 for the pod anatomy
 const zin=ea(t,tp-.1,.8)*(1-ea(t,td-.4,.8));c.save();zoomAt(c,1+.3*zin,NXS[0]+190,NY+150,130*zin);
 const fr=ea(t,tc-.1,.9),fz=1-zin;if(fr>0&&fz>.02){c.save();c.globalAlpha*=fz;drawRect(c,280,380,1360,540,20,fr,G4);c.restore();mono(c,'cluster',310,412,fr*fz*foc(1),{col:G2,size:17})}
 const bars=[[.45,.4],[.4,.35],[.3,.28]];const sched=ea(t,tdc+.6,1);bars[2]=[.3+.2*sched,.28+.16*sched];
 NXS.forEach((x,i)=>nodeCard(c,x,NY,'node-'+(i+1),{a:ea(t,tn-.25+i*.12,.45)*foc(1),bars:bars[i],barsA:ea(t,tb,.5),hi:ck===1?.3:0}));
 [[0,0],[1,0],[2,0]].forEach(([i,k],n)=>{const [x,y]=podXY(i,k);pod(c,x,y,{a:ea(t,tp-.2+n*.1,.4)*(ck===2||ck===3?1:foc(2)),st:ck===3?'hot':'on'})});
 // pod anatomy callouts while zoomed
 if(zin>.05){const [x,y]=podXY(0,0);hair(c,x+104,y+40,x+200,y+10,zin,G2,1);mono(c,'container',x+208,y+12,zin,{size:13,col:WH});hair(c,x+104,y+110,x+200,y+140,zin,G2,1);mono(c,'pod',x+208,y+142,zin,{size:13,col:WH})}
 c.restore();
 // deployment bracket + replica counter
 const da=ea(t,td-.1,.5)*(1-ea(t,ts-.4,.4));if(da>0){c.save();c.globalAlpha*=da;c.strokeStyle=G1;c.lineWidth=1.5;const y=NY+212,x1=NXS[0]+26,x2=NXS[2]+130;c.beginPath();c.moveTo(x1,y-10);c.lineTo(x1,y);c.lineTo(x2,y);c.lineTo(x2,y-10);c.stroke();c.restore();
  mono(c,'deployment/web  ·  replicas 3/3',(x1+x2)/2,NY+246,da,{align:'center',col:WH,size:18})}
 // service: users -> service -> pods (round robin)
 const sa=ea(t,ts-.1,.5);if(sa>0){const sx=840,sy=985;c.save();c.globalAlpha*=sa*foc(4);rr(c,sx,sy-30,240,60,30);c.fillStyle='#000';c.fill();c.strokeStyle=G1;c.lineWidth=1.5;c.stroke();c.restore();mono(c,'service/web',sx+120,sy,sa*foc(4),{align:'center',size:18,col:WH});
  glyphUser(c,180,985,sa*foc(4));path(c,250,985,500,985,600,985,sx,sy,ea(t,ts,.6),.5*foc(4));
  [[0,0],[1,0],[2,0]].forEach(([i,k],n)=>{const [px,py]=podXY(i,k);path(c,sx+120,sy-30,sx+120,sy-110,px+52,py+190,px+52,py+124,ea(t,ts+.2+n*.12,.7),.45*foc(4))});
  if(ck>=4){const per=.9,ph=((t-ts)/per)%1,n=Math.floor((t-ts)/per)%3;const [px,py]=podXY(n,0);
   const x=ph<.4?lerp(250,sx,ph/.4):bz((ph-.4)/.6,sx+120,sx+120,px+52,px+52),y=ph<.4?985:bz((ph-.4)/.6,sy-30,sy-110,py+190,py+124);dot(c,x,y,5,foc(4));
   if(ph>.9){c.save();c.globalAlpha*=foc(4)*(1-(ph-.9)*10)*.5;rr(c,px,py,104,124,12);c.strokeStyle=WH;c.lineWidth=2;c.stroke();c.restore()}}}
 // control plane: schedules a pod onto the emptiest node
 const ba=ea(t,tb-.1,.5);if(ba>0){card(c,NXS[1],250,NW,90,{a:ba,hi:.5});mono(c,'control plane',NXS[1]+NW/2,283,ba,{align:'center',col:WH,size:20});mono(c,'scheduler  ·  api  ·  state',NXS[1]+NW/2,315,ba,{align:'center',col:G3,size:14});
  const p=ea(t,tdc,1),[tx,ty]=podXY(2,1);path(c,NXS[1]+NW/2,340,NXS[1]+NW/2,440,tx+52,ty-140,tx+52,ty,ea(t,tdc-.2,.7),.6);
  if(p>0)pod(c,lerp(NXS[1]+NW/2-52,tx,eio(p)),lerp(260,ty,eio(p)),{st:'new',k:lerp(.7,1,p)});if(t>tdc+.2)mono(c,'most free capacity',NXS[2]+NW-26,NY+NH+30,ea(t,tdc+.4,.4),{align:'right',size:15,col:G2})}}});
// 21-23: back to 2 AM, the replay with scheduling
SCN.push({s:21,tr:'cross',f:(c,t,u)=>{stageA(c,t,{dots:.6});chapterK(c,t,4,'Back to 2 AM',st(21));const tdie=wt(22,/^dies/),tv=wt(22,/^vanish/),tl=wt(23,/^sees/),tnw=wt(23,/^new/);
 beats(c,t,[[st(21),'02:00',null],[tdie-.2,'02:00','The node dies. Its pods vanish.'],[tl,'Two, not three.','The control loop notices the gap.'],[tnw,'Rescheduled.','A new pod lands on the healthiest node.']],{y:190});
 const dd=ea(t,tdie+.35,.4),fl=cl((t-tdie)/.45,0,1),gv=ea(t,tv,.5),nw=ea(t,tnw,1);
 c.save();zoomAt(c,lerp(1.0,1.03,ea(t,st(21),8)),960,700);
 clusterWorld(c,t,{dead:[0,dd,0],flick:[0,fl,0],bars:[[.48,.42],[.5,.45],[.3+.2*nw,.27+.17*nw]]});card(c,NXS[1],250,NW,90,{hi:.5});mono(c,'control plane',NXS[1]+NW/2,283,1,{align:'center',col:WH,size:20});mono(c,'scheduler  ·  api  ·  state',NXS[1]+NW/2,315,1,{align:'center',col:G3,size:14});
 pod(c,...podXY(0,0));pod(c,...podXY(2,0));const [gx,gy]=podXY(1,0);pod(c,gx,gy+gv*10,{st:gv>.5?'off':'on',a:1-gv*.5});
 const live=t<tnw+.6?2:3;mono(c,'want 3  ·  running '+(t<tl-.2?3:live),1640,295,ea(t,st(21),.5),{align:'right',col:t>=tl-.2&&t<tnw+.6?G2:WH,size:19});
 if(t>tl-.2&&t<tnw+.6){c.save();c.globalAlpha*=.5+.5*Math.sin(t*8);dot(c,1640-tw(c,'want 3  ·  running 2',MONO(500,19))-18,295,4,1);c.restore()}
 const [x,y]=podXY(2,1);path(c,NXS[1]+NW/2,340,NXS[1]+NW/2,440,x+52,y-140,x+52,y,ea(t,tnw-.4,.6),.6);if(nw>0)pod(c,lerp(NXS[1]+NW/2-52,x,eio(nw)),lerp(260,y,eio(nw)),{st:'new',k:lerp(.7,1,nw)});
 c.restore()}});
// 24: autoscaling with a threshold
SCN.push({s:24,tr:'cross',f:(c,t,u)=>{stageA(c,t);const t0=st(24),t1=se(24);beats(c,t,[[t0,'Scales with traffic.','Up when it spikes. Back down when it calms.']],{y:180});
 const gx=140,gy=600,gw=1640,thr=gy-150;hair(c,gx,gy,gx+gw,gy,1,G5);mono(c,'traffic',gx,gy+30,1,{col:G2,size:16});hair(c,gx,thr,gx+gw,thr,ea(t,t0+.3,.5),G4,1.2,[6,6]);mono(c,'scale-up threshold',gx+gw,thr-16,ea(t,t0+.4,.5),{align:'right',col:G3,size:15});
 const curve=u2=>28+230*Math.exp(-Math.pow((u2-.46)/.16,2)),pr=cl((t-t0)/(t1-t0+.2),0,1);
 c.save();c.strokeStyle=WH;c.lineWidth=2.2;c.beginPath();for(let i=0;i<=320*pr;i++){const u2=i/320;i?c.lineTo(gx+u2*gw,gy-curve(u2)):c.moveTo(gx+u2*gw,gy-curve(u2))}c.stroke();c.restore();
 const hx=gx+pr*gw,hv=curve(pr);hair(c,hx,gy,hx,gy-hv,.8,G3,1);dot(c,hx,gy-hv,6,1);
 const fq=v=>3+3*cl((v-150)/80,0,1),f=fq(hv),pods=Math.round(fq(curve(cl((TQ(t)-t0)/(t1-t0+.2),0,1))));
 for(let k=0;k<6;k++){const vis=k<3?1:cl(f-k,0,1);pod(c,140+k*136,720,{a:vis,st:k>=3?'new':'on',w:112,h:128,k:lerp(.7,1,vis),label:'web'})}
 txt(c,String(pods),1780,800,{font:F(600,140),col:WH,align:'right',ls:-4,shadow:false});mono(c,'pods',1780,890,1,{align:'right',col:G2})}});
// 25-26: origin timeline
SCN.push({s:25,tr:'cross',f:(c,t,u)=>{stageA(c,t);chapterK(c,t,5,'Where it came from',st(25));const tb=wt(25,/^Borg/),to=wt(26,/^open/),th=wt(26,/^helmsman/);
 const y=560,x0=180,x1=1740;hair(c,x0,y,lerp(x0,x1,ea(t,st(25),3)),y,1,G4);
 const pts=[[x0+40,'Borg','Inside Google. Runs its own services.',tb,''],[x0+480,'2014','Open source. First commit: 6 June.',to,''],[x0+920,'2015','Version 1.0. Given to the CNCF.',to+1.2,'']];
 pts.slice(0,3).forEach(([x,big,s,tt],i)=>{const a=ea(t,tt-.2,.5);dot(c,x,y,6,a);txt(c,big,x,y-70,{font:F(600,72),col:WH,al:a,ls:-2.5,shadow:false});p1(c,s,x,y+60,a,{size:24})});
 const ha=ea(t,th-.6,.5);if(ha>0){helmDraw(c,1640,y-60,56,ea(t,th-.5,1.2),ha,t*.2,2.5);txt(c,'Helmsman',1560,y+90,{font:F(600,44),col:WH,al:ea(t,th,.5),ls:-1.4,shadow:false});p1(c,'Kubernetes, in Greek.',1562,y+140,ea(t,th+.2,.5),{size:24})}}});
// 27: 82 % as a dot grid
SCN.push({s:27,tr:'cross',f:(c,t,u)=>{stageA(c,t,{dots:0});const t0=wt(27,/^eighty/),tq=TQ(t),v=Math.round(82*ea(tq,t0-.3,1.5));
 txt(c,v+'%',136,470,{font:F(600,260),col:WH,ls:-10,shadow:false,al:ea(t,t0-.4,.3)});
 p1(c,'of teams using containers',146,640,ea(t,t0+.3,.5),{size:42,col:G1});p1(c,'run Kubernetes in production.',146,700,ea(t,wt(27,/^production/),.5),{size:42,col:WH});
 mono(c,'Source: CNCF Annual Cloud Native Survey, 2025',146,800,ea(t,t0+.6,.5),{col:G3,size:17});
 const gx=1120,gy=240,s=60;for(let i=0;i<100;i++){const r=Math.floor(i/10),q=i%10,on=i<v;c.save();c.globalAlpha*=ea(t,st(27)+i*.004,.3);c.fillStyle=on?WH:G5;c.beginPath();c.arc(gx+q*s,gy+r*s,on?11:9,0,7);c.fill();c.restore()}}});
// 28: close: the healthy cluster, the loop keeps running
SCN.push({s:28,tr:'cross',f:(c,t,u)=>{stageA(c,t,{dots:.6});beats(c,t,[[st(28),'Write down what you want.',null],[wt(28,/^Kubernetes/),'Write down what you want.','Kubernetes keeps it true. Even at 2 AM.']],{y:180});
 c.save();zoomAt(c,lerp(1.0,.96,ea(t,st(28),5)),960,760);clusterWorld(c,t,{bars:[[.45,.4],[.4,.36],[.42,.38]]});card(c,NXS[1],250,NW,90,{hi:.5});mono(c,'control plane',NXS[1]+NW/2,283,1,{align:'center',col:WH,size:20});
 [[0,0],[1,0],[2,0]].forEach(([i,k])=>pod(c,...podXY(i,k)));traffic(c,t,[podXY(0,0),podXY(1,0),podXY(2,0)],1,.5);
 const ang=t*1.6;dot(c,NXS[1]+NW/2+Math.cos(ang)*70,295+Math.sin(ang)*26,3,.6);
 mono(c,'want 3  ·  running 3',1640,295,ea(t,wt(28,/^true/),.5),{align:'right',col:WH,size:19});c.restore()}});
