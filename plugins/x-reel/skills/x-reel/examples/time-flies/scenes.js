/* Why does time speed up as you get older? Hero: 3D "memory cards" (one per remembered day).
   Childhood = a dense corridor of bright, unique cards. Adulthood = sparse identical grey cards that merge. Loop reel: no end card. */
USE_SVG=[['brain',700,560]];
LOOP=true;
/* ---------- 3D memory world ---------- */
/* 3D world helpers (buildMem, memBegin, card, memCam, memDraw, corridor) come from engine/kit3d/cards3d.js */
const HOL=['first sea','campfire','kite day','the pool','sandcastle','fireworks','treehouse'],DAYS=['MON','TUE','WED','THU','FRI','SAT','SUN'];
const SKEYS=SUMMER.map(s=>s[0]),AKEYS=ADULT.map(s=>s[0]);
/* backgrounds */
function warmBg(c,t,k=1){const g=c.createRadialGradient(540,900,40,540,960,1300);g.addColorStop(0,`rgb(${lerp(40,92,k)|0},${lerp(52,58,k)|0},${lerp(80,70,k)|0})`);g.addColorStop(.5,`rgb(${lerp(14,30,k)|0},${lerp(20,22,k)|0},${lerp(38,44,k)|0})`);g.addColorStop(1,'#05060c');c.fillStyle=g;c.fillRect(0,0,W,H);
 glow(c,540,900,520,k>.5?'rgba(255,190,120,A)':'rgba(150,180,220,A)',.25)}
function coldBg(c,t){warmBg(c,t,0)}
/* summer corridor camera (shared by the hook and the loop ending) */
const S0Z=u=>3-u*1.4;
function summerShot(c,t,u,camZ){warmBg(c,t,1);memBegin();memCam(Math.sin(u*.5)*.12,Math.cos(u*.4)*.08,camZ,0,0,camZ-10,2.5,19,0x5c3a46,1);corridor(SKEYS,270,.3,1,0,22);memDraw(c);bokeh(c,t,8,'255,210,160',.035)}
function greyShot(c,t,u,camZ){coldBg(c,t);memBegin();memCam(0,0,camZ,0,0,camZ-10,2.5,20,0x283450,0);corridor(AKEYS,40,3.4,7,0,22);memDraw(c)}
/* ---------- 2D helpers ---------- */
function studio2(c,t,tint){bgStudio(c,t,tint||'#1a2440')}
function pie(c,x,y,r,frac,al,label,sub){if(al<=.01)return;c.save();c.globalAlpha=al;c.fillStyle='rgba(233,239,247,.12)';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='rgba(233,239,247,.5)';c.lineWidth=3;c.stroke();
 c.fillStyle=GOLD;c.shadowColor='rgba(255,200,97,.7)';c.shadowBlur=20;c.beginPath();c.moveTo(x,y);c.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*frac);c.closePath();c.fill();c.shadowBlur=0;
 c.font=F(700,64);c.textAlign='center';c.textBaseline='middle';c.fillStyle=INK;c.fillText(label,x,y+r+80);c.font=F(500,30);c.fillStyle='rgba(214,226,240,.8)';c.fillText(sub,x,y+r+132);c.restore()}
function graphLine(c,pts,col,k,lw=7){if(k<=0)return;c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.shadowColor=col;c.shadowBlur=14;c.beginPath();const n=Math.max(2,Math.floor(pts.length*k));for(let i=0;i<n;i++){const[p,q]=pts[i];i?c.lineTo(p,q):c.moveTo(p,q)}c.stroke();c.restore()}
function cardImg(c,key,x,y,w,rot=0,al=1){const im=CARD[key];if(!im||al<=.01)return;c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(rot);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=20;c.drawImage(im,-w/2,-w*.625,w,w*1.25);c.restore()}
/* ---------- scenes ---------- */
// 0 HOOK: endless summer corridor... then a grey zip
sc[0]=(c,t,u)=>{const tThis=wt(0,/^this/),tW=wt(0,/^week/);if(t<tThis-.05){summerShot(c,t,u,S0Z(u));return}
 const k=t-tThis+.05,z=S0Z(tThis-.05-S[0].t0)-6-k*k*9;greyShot(c,t,u,z);
 if(k<.25){c.fillStyle=`rgba(255,255,255,${.5*(1-k/.25)})`;c.fillRect(0,0,W,H)}
 label(c,540,1640,'Childhood summer: 1,000 snapshots',ap(t,S[0].t0+.6)*0,{size:30});
 const kw=ap(t,tW,.25);if(kw>0){const dg=c.createRadialGradient(540,1000,40,540,1000,520);dg.addColorStop(0,`rgba(6,8,16,${.75*kw})`);dg.addColorStop(1,'rgba(6,8,16,0)');c.fillStyle=dg;c.fillRect(0,400,W,1200);c.save();c.globalAlpha=kw;c.font=F(800,150);c.textAlign='center';c.textBaseline='middle';c.fillStyle=INK;c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=30;c.fillText('1 year',540,960);c.font=F(600,48);c.fillStyle=CY;c.fillText('felt like a week',540,1060);c.restore()}};
// 1 the popular theory: a year is a slice of your life
sc[1]=(c,t,u)=>{const tE=wt(1,/^eight/),tS=wt(1,/^slice/);studio2(c,t);c.save();cam(c,1.02+.04*eio(u/4),0,0,540,1000);
 const k8=eo((t-tE+.1)/.8),k40=eo((t-tS-.2)/.8);pie(c,lerp(540,330,k40),1000,lerp(260,200,k40),.125*k8,ap(t,tE-.2),'Age 8','1 year = 1/8 of life');pie(c,760,1000,200,.025*k40,k40,'Age 40','1 year = 1/40');c.restore();
 eyebrow(c,'The popular theory',ap(t,S[1].t0+.15))};
// 2 the survey: weeks and months don't speed up, the decade does
sc[2]=(c,t,u)=>{const tR=wt(2,/^researchers/),tW=wt(2,/^weeks/),tS=wt(2,/^same/);studio2(c,t,'#182238');const X0=150,X1=960,Y0=1380,Y1=760,ax=a=>X0+(X1-X0)*(a-14)/(94-14),ay=v=>Y0-(Y0-Y1)*v;
 const ka=ap(t,tR-.2,.5);c.save();c.globalAlpha=ka;c.strokeStyle='rgba(233,239,247,.55)';c.lineWidth=3;c.beginPath();c.moveTo(X0,Y1-40);c.lineTo(X0,Y0);c.lineTo(X1+20,Y0);c.stroke();c.font=F(500,26);c.fillStyle='rgba(214,226,240,.8)';c.textAlign='center';[14,30,50,70,94].forEach(a=>c.fillText(a,ax(a),Y0+40));c.fillText('age',X1-10,Y0+80);
 c.save();c.translate(X0-50,(Y0+Y1)/2);c.rotate(-Math.PI/2);c.fillText('how fast it felt  →',0,0);c.restore();c.restore();
 const flat=v=>{const p=[];for(let a=14;a<=94;a+=2)p.push([ax(a),ay(v+.015*Math.sin(a*.3))]);return p},dec=[];for(let a=14;a<=94;a+=2)dec.push([ax(a),ay(.3+.42*sm((a-14)/36))]);
 const kw=eo((t-tW+.1)/1.2),kd=eo((t-tS-.1)/1.4);graphLine(c,flat(.36),CY,kw);graphLine(c,flat(.42),'rgba(200,215,235,.8)',kw);graphLine(c,dec,GOLD,kd,9);
 label(c,ax(88),ay(.36)+44,'a week',kw,{col:CY,size:26,w:600,align:'right'});label(c,ax(88),ay(.42)-36,'a month',kw,{col:'#c8d7eb',size:26,w:600,align:'right'});label(c,ax(60),ay(.72)-50,'the last 10 years',kd,{col:GOLD,size:30,w:700});
 eyebrow(c,'499 people, ages 14 to 94',ap(t,tR-.1));label(c,540,1790,'Wittmann & Lehnhoff, 2005 (trend drawn schematically)',ap(t,tR)*.6,{size:21,w:500})};
// 3 what's eating your years: month stack peels off faster and faster
sc[3]=(c,t,u)=>{const tE=wt(3,/^stealing/);coldBg(c,t);memBegin();let tk=S[3].t0+.1,dt=.55;for(let i=0;i<12;i++){const a=i===11?-1:t-tk,m=MONTHS[i];
  if(a<0)card('m_'+m,0,0,-i*.02,0,0,1);else{const f=eo(a/.6);card('m_'+m,-f*2.6+(i%2?1:-1)*f*.5,f*1.6-f*f*3,-i*.02+f*1.2,-f*1.4,f*(i%2?.8:-.8),1,f*.6)}
  tk+=dt;dt*=(tk>tE-.2)?.45:.9}memCam(0,0,2.7-.5*eio((t-tE)/1.6),0,0,0,3,20,0x283450,.3,7);memDraw(c);label(c,540,1560,'Where did it go?',ap(t,tE+.2),{col:GOLD,size:44,w:700});eyebrow(c,'So what is stealing the years?',ap(t,S[3].t0+.2)*0)};
// 4 the holiday paradox
sc[4]=(c,t,u)=>{const tF=wt(4,/^flies/),tH=wt(4,/^huge/);warmBg(c,t,.8);memBegin();const zip=cl(.25*cl((t-S[4].t0)/(tF-S[4].t0),0,1)+.75*eio((t-tF+.1)/1.1),0,1),big=eio((t-tH+.3)/1.1);
 for(let i=0;i<7;i++){const xs=(i-3)*1.15,xr=i*1.15-zip*(6*1.15+3.2),x=lerp(xr,(i-3)*1.05,big),y=lerp(0,(i%2?.55:-.55),big),s=lerp(.8,1.15,big);card('h'+i,x,y,-(i%3)*.15*big,lerp(0,(i-3)*-.08,big),0,s)}
 memCam(0,0,lerp(3.6,7.6,big),0,0,0,3,24,0x5c3a46,.9,lerp(8,18,big));memDraw(c);
 label(c,540,1520,'7 days: short to live...',ap(t,tF)*(1-big),{size:34});label(c,540,1520,'...long to remember',big,{col:GOLD,size:40,w:700});label(c,540,1790,'The "holiday paradox" (Claudia Hammond)',big*.6,{size:21,w:500})};
// 5 the brain counts memories, not clock time
sc[5]=(c,t,u)=>{const tC=wt(5,/^clock/),tM=wt(5,/^memories/);studio2(c,t,'#1d2140');c.save();cam(c,1.02+.04*eio(u/4.5),0,0,540,1000);img(c,'brain',540,900,560,1);
 const kc=ap(t,tC-.2,.4);if(kc>0){c.save();c.globalAlpha=kc;c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(230,1360,90,0,7);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(230,1360);c.lineTo(230,1300);c.moveTo(230,1360);c.lineTo(275,1380);c.stroke();
  const x=ap(t,tC+.35,.25);c.strokeStyle=RED;c.lineWidth=12;c.globalAlpha=kc*x;c.beginPath();c.moveTo(130,1260);c.lineTo(330,1460);c.stroke();c.restore()}
 let n=0;for(let i=0;i<24;i++){const t0=tM-.6+i*.11,a=(t-t0)/.7;if(a<0)continue;if(a>=1){n++;continue}const k=eio(a);cardImg(c,SKEYS[i%SKEYS.length],lerp(980,560,k),lerp(1500-i%4*60,900,k),lerp(120,30,k),lerp(.3,0,k),1-k*.6)}
 glow(c,540,900,320,'rgba(255,200,97,A)',.25*ap(t,tM));c.restore();
 label(c,230,1530,'Clock time',kc,{size:28,w:600});label(c,800,1300,'Memories: '+n,ap(t,tM-.4),{col:GOLD,size:40,w:700});
 eyebrow(c,'One leading theory',ap(t,S[5].t0+.15));label(c,540,1790,'Memory-based timing: still debated',ap(t,tM)*.6,{size:21,w:500})};
// 6 at eight, everything is a first: a vortex of unique cards
sc[6]=(c,t,u)=>{warmBg(c,t,1);memBegin();for(let i=0;i<120;i++){const a=i*.62+u*.5,r=1.6+hash(i*3.3)*1.1,z=-i*.28+u*2.2;card(SKEYS[i%SKEYS.length],Math.cos(a)*r,Math.sin(a)*r*1.3,z,-Math.cos(a)*.6,a*.2,1)}
 memCam(0,0,3.2,0,0,-10,2.5,20,0x5c3a46,1);memDraw(c);bokeh(c,t,8,'255,210,160',.035);label(c,540,1640,'Every day: something new',ap(t,wt(6,/^mark/)-.2),{dot:GOLD,size:34})};
// 7 at thirty: copy, paste
sc[7]=(c,t,u)=>{const tC=wt(7,/^Copy/),tP=wt(7,/^paste/);coldBg(c,t);memBegin();const slide=u*.5,mg=eio((t-tP)/.5);
 for(let i=0;i<14;i++){const x0=(i-6.5)*1.15-((slide%1.15+1.15)%1.15)+1.15,x=lerp(x0,0,mg),key=AKEYS[(i+Math.floor(slide/1.15))%4];card(key,x,0,-i*.01*mg,0,0,lerp(1,1.15,mg))}
 memCam(0,.2,lerp(6.5,4.2,mg),0,0,0,3,26,0x283450,0);memDraw(c);
 const kc=ap(t,tC-.1,.25);if(kc>0){c.save();c.globalAlpha=kc;c.font=F(700,64);c.textAlign='center';c.fillStyle=INK;c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=20;c.fillText(t<tP?'Ctrl + C':'Ctrl + V',540,1500);c.restore()}
 label(c,540,1600,'Same day. Again.',ap(t,tP+.3),{dot:RED,size:34})};
// 8 look back: the year folds into a week
sc[8]=(c,t,u)=>{const tF=wt(8,/^folds/),tW=wt(8,/^week/);coldBg(c,t);memBegin();const f=eio((t-tF+.1)/1.2);for(let i=0;i<260;i++){const sp=lerp(.24,.006,f);card(AKEYS[i%4],0,0,-i*sp,0,0,1)}
 memCam(lerp(2.3,1.3,f),.7,lerp(3.4,2.9,f),0,0,lerp(-8,-.4,f),3,30,0x283450,0);memDraw(c);
 const n=Math.round(lerp(365,7,eo((t-tF)/1.2)));label(c,540,1480,n+' days',ap(t,S[8].t0+.4),{col:n<20?GOLD:INK,size:72,w:700});label(c,540,1560,'remembered',ap(t,S[8].t0+.6),{size:30,w:500});
 label(c,540,1790,'Routine shortens remembered time (Avni-Babad & Ritov, 2003)',ap(t,tF)*.6,{size:21,w:500})};
// 9 you can add firsts
sc[9]=(c,t,u)=>{const ws=[wt(9,/^route/),wt(9,/^place/),wt(9,/^skill/)],keys=['new route','new place','new skill'];const wk=ap(t,ws[0]-.2,1.5);warmBg(c,t,lerp(0,.9,wk));memBegin();
 for(let i=1;i<4;i++){const j=i-1,fl=j>=0&&j<3?eio((t-ws[j]+.25)/.45):0,ang=fl*Math.PI,key=ang<Math.PI/2||j<0||j>2?AKEYS[i%4]:keys[j];card(key,(i-2)*1.18,fl*.12,0,ang+(ang>=Math.PI/2?Math.PI:0),0,1)}
 memCam(0,0,6.6-u*.12,0,0,0,3,26,0x2a2a3c,wk);memDraw(c);if(wk>0)bokeh(c,t,6,'255,210,160',.03*wk);
 eyebrow(c,'The fix',ap(t,S[9].t0+.2));label(c,540,1520,'More firsts = more memories = a longer-feeling year',ap(t,ws[2]+.3),{col:GOLD,size:28,w:600})};
// 10 LOOP: the firsts turn into an endless summer again, landing on frame 0
sc[10]=(c,t,u)=>{const d=T-S[10].t0,k=eio(cl(u/d,0,1));summerShot(c,t,u,lerp(14,S0Z(.02),k));
 const a=ap(t,S[10].t0+.3,.5);if(a>0){c.save();c.globalAlpha=a*(1-ap(t,T-.9,.4));c.font=F(600,24);c.letterSpacing='6px';c.textAlign='center';c.fillStyle='rgba(230,226,218,.65)';c.fillText('HIDDEN SCIENCE',540,1700);c.restore()}};
POSTCFG=(si,t)=>({0:{L:[540,900],R:t<wt(0,/^this/)?.3:.05,BLM:.5},4:{L:[540,900],R:.18,BLM:.5},6:{L:[540,900],R:.3,BLM:.5},9:{L:[540,900],R:.15},10:{L:[540,900],R:.3,BLM:.5}})[si]||{R:0,CA:.008};
TRANS=['','push','cross','whip','push','push','push','whip','match','cross','match'];
BAKE=()=>{bakeCards();HOL.forEach((k,i)=>{const f=SUMMER.find(s=>s[0]===k)[1],b=cardBase(DAYS[i],'#fff');f(b.g);CARD['h'+i]=b.fin()})};
