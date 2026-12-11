/* Why your ears pop on a plane. Hero: the ear cross-section (sealed middle-ear pocket + Eustachian tube "door"). */
USE_SVG=[['head',1280,1600],['plane',600,200]];
const AIR='#0c1631',AIR2='#101d3c',TIS0='#b97482',TIS1='#5e2f46',PEARL='#f3dccb',IVORY='rgba(234,220,196,';
let MTN=null;
const view=(c,z,wx,wy,sx=540,sy=1040)=>cam(c,z,sx-wx,sy-wy,wx,wy);
function arrow(c,x1,y1,x2,y2,col,lw,a){if(a<=.01)return;const an=Math.atan2(y2-y1,x2-x1),h=lw*3.2;c.save();c.globalAlpha=a;c.strokeStyle=col;c.fillStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2-Math.cos(an)*h*.6,y2-Math.sin(an)*h*.6);c.stroke();c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-Math.cos(an-.5)*h,y2-Math.sin(an-.5)*h);c.lineTo(x2-Math.cos(an+.5)*h,y2-Math.sin(an+.5)*h);c.closePath();c.fill();c.restore()}
/* ---------- tube geometry ---------- */
const B=[[700,1028],[735,1200],[860,1300],[905,1470]];
function bz(s){const u=1-s;return[u*u*u*B[0][0]+3*u*u*s*B[1][0]+3*u*s*s*B[2][0]+s*s*s*B[3][0],u*u*u*B[0][1]+3*u*u*s*B[1][1]+3*u*s*s*B[2][1]+s*s*s*B[3][1]]}
function bn(s){const a=bz(Math.max(0,s-.01)),b=bz(Math.min(1,s+.01)),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return[-dy/l,dx/l]}
function tubePath(c,s0=0,s1=1){c.beginPath();for(let k=0;k<=40;k++){const p=bz(lerp(s0,s1,k/40));k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}}
/* ---------- the ear world (world coords ~ x -100..1180, y 620..1700) ---------- */
function cavPath(c,b){c.beginPath();c.moveTo(478,982);c.quadraticCurveTo(478-150*b,880,478,778);c.bezierCurveTo(560,700,770,690,805,800);c.bezierCurveTo(840,905,800,1010,722,1042);c.bezierCurveTo(650,1070,540,1020,478,982);c.closePath()}
function dots(c,t,n,cx,cy,rx,ry,seed,col='127,211,255',r=5.5){for(let i=0;i<Math.ceil(n);i++){const a=cl(n-i,0,1);if(a<=0)break;const px=cx+(hash(i*3.1+seed)-.5)*2*rx+Math.sin(t*1.7+i*2.1)*9,py=cy+(hash(i*5.3+seed)-.5)*2*ry+Math.cos(t*1.3+i*1.7)*9;const gg=c.createRadialGradient(px-r*.35,py-r*.4,r*.1,px,py,r*1.15);gg.addColorStop(0,`rgba(240,250,255,${.95*a})`);gg.addColorStop(.5,`rgba(${col},${.85*a})`);gg.addColorStop(1,`rgba(${col},0)`);c.fillStyle=gg;c.beginPath();c.arc(px,py,r*1.15,0,7);c.fill()}}
function earWorld(c,t,st){let b=st.b??0;if(st.burst>0&&st.burst<1){const d=st.burst*.8;b+=.16*Math.sin(d*30)*Math.exp(-d*5)}const o=st.o??0,sw=st.sw??0,lw=st.lw??1;
 // tissue block
 const g=c.createLinearGradient(0,620,0,1700);g.addColorStop(0,TIS0);g.addColorStop(1,TIS1);c.fillStyle=g;c.beginPath();c.roundRect(-100,620,1280,1080,110);c.fill();if(imgs.tis){c.save();c.beginPath();c.roundRect(-100,620,1280,1080,110);c.clip();c.globalCompositeOperation='soft-light';c.globalAlpha=.5;c.drawImage(imgs.tis,-100,620);c.globalCompositeOperation='source-over';c.globalAlpha=.55;c.drawImage(imgs.tisv,-100,620);c.restore()}
 c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(60,640);c.lineTo(980,640);c.stroke();
 // cochlea (decor)
 c.save();c.strokeStyle=IVORY+'.38)';c.lineWidth=9;c.beginPath();for(let k=0;k<=60;k++){const a=k/60*Math.PI*4.2,r=74-k*1.0;const x=950+Math.cos(a)*r,y=850+Math.sin(a)*r*.85;k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore();
 // nasopharynx (back of the nose)
 c.fillStyle=AIR2;c.beginPath();c.moveTo(830,1490);c.bezierCurveTo(860,1446,1000,1436,1180,1446);c.lineTo(1180,1700);c.lineTo(830,1700);c.closePath();c.fill();inset(c,()=>{c.beginPath();c.moveTo(830,1490);c.bezierCurveTo(860,1446,1000,1436,1180,1446);c.lineTo(1180,1700);c.lineTo(830,1700);c.closePath()},40,.55);
 // ear canal
 c.fillStyle=AIR2;c.fillRect(-100,812,740,136);inset(c,()=>{c.beginPath();c.rect(-140,812,640,136)},34,.6);c.strokeStyle='rgba(240,180,160,.35)';c.lineWidth=4;c.beginPath();c.moveTo(-100,812);c.lineTo(478,812);c.moveTo(-100,948);c.lineTo(478,948);c.stroke();
 // tube walls + lumen
 const wallW=70+46*sw;c.save();c.lineCap='round';c.strokeStyle=sw>0?`rgb(${lerp(125,206,sw)|0},${lerp(60,72,sw)|0},${lerp(85,90,sw)|0})`:'#7d3c55';c.lineWidth=wallW;tubePath(c);c.stroke();c.save();c.translate(-wallW*.16,-wallW*.08);c.strokeStyle='rgba(255,205,220,.13)';c.lineWidth=wallW*.55;tubePath(c);c.stroke();c.restore();
 if(sw>0){c.save();c.globalAlpha=.35*sw;c.shadowColor='rgba(255,90,90,1)';c.shadowBlur=40;c.strokeStyle='#ff6b6b';c.lineWidth=wallW*.6;tubePath(c,.3,1);c.stroke();c.restore()}
 for(let k=0;k<40;k++){const s0=k/40,s1=(k+1)/40,sm_=(s0+s1)/2,soft=sm(cl((sm_-.22)/.15,0,1)),w=lerp(30,lerp(4,34,o)*(1-.85*sw),soft);c.strokeStyle=AIR2;c.lineWidth=w;tubePath(c,s0,s1+.004);c.stroke()}
 if(st.hiDoor>0){c.save();c.globalAlpha=st.hiDoor;c.shadowColor='rgba(255,200,97,1)';c.shadowBlur=30;c.strokeStyle=GOLD;c.lineWidth=7*lw;tubePath(c,.3,1);c.stroke();c.restore()}
 if(st.draw>0&&st.draw<2){c.save();c.globalAlpha=cl(2-st.draw,0,1)*.9;c.shadowColor='rgba(255,200,97,1)';c.shadowBlur=26;c.strokeStyle=GOLD;c.lineWidth=6;tubePath(c,0,cl(st.draw,0,1));c.stroke();c.restore()}
 c.restore();
 // muscle that tugs the tube open
 if(st.mus>0){const m=st.musK||0;c.save();c.globalAlpha=st.mus;c.lineCap='round';c.beginPath();for(let k=0;k<=30;k++){const s=lerp(.38,.92,k/30),p=bz(s),n=bn(s),off=86-18*m;const x=p[0]+n[0]*off,y=p[1]+n[1]*off;k?c.lineTo(x,y):c.moveTo(x,y)}
  const mg=c.createLinearGradient(700,1150,1000,1450);mg.addColorStop(0,'#f08a8f');mg.addColorStop(1,'#b84a5e');c.strokeStyle=mg;c.lineWidth=26+14*m;c.stroke();c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=4;c.stroke();
  for(let k=0;k<3;k++){const s=.5+k*.15,p=bz(s),n=bn(s);arrow(c,p[0]+n[0]*22,p[1]+n[1]*22,p[0]+n[0]*58,p[1]+n[1]*58,'#ffd2d2',4*lw,m)}c.restore()}
 // middle ear cavity with ossicles
 c.save();cavPath(c,b);const cg=c.createRadialGradient(620,850,20,640,880,220);cg.addColorStop(0,'#16244a');cg.addColorStop(1,AIR);c.fillStyle=cg;c.fill();c.restore();inset(c,()=>cavPath(c,b),44,.6);c.save();cavPath(c,b);c.strokeStyle=IVORY+'.30)';c.lineWidth=10;c.stroke();c.translate(-2,-4);c.strokeStyle='rgba(255,236,240,.16)';c.lineWidth=3;cavPath(c,b);c.stroke();c.restore();
 if(st.seal>0){c.save();c.globalAlpha=st.seal;c.setLineDash([14,12]);c.lineDashOffset=-t*40;c.strokeStyle=CY;c.lineWidth=5;c.shadowColor='rgba(127,211,255,.9)';c.shadowBlur=18;cavPath(c,b);c.stroke();c.restore()}
 const ex=478-75*b;const oss=(col,lw,dx,dy)=>{c.save();c.translate(dx,dy);c.strokeStyle=col;c.fillStyle=col;c.lineCap='round';c.lineJoin='round';c.lineWidth=13*lw;c.beginPath();c.moveTo(ex,880);c.lineTo(560,836);c.lineTo(612,826);c.stroke();c.lineWidth=10*lw;c.beginPath();c.moveTo(612,826);c.lineTo(640,862);c.lineTo(668,858);c.stroke();c.beginPath();c.arc(560,834,13*lw,0,7);c.fill();c.restore()};oss('rgba(40,14,24,.45)',1.15,3,6);c.save();c.strokeStyle=IVORY+'.9)';c.fillStyle=IVORY+'.9)';c.lineCap='round';c.lineWidth=13;c.beginPath();c.moveTo(ex,880);c.lineTo(560,836);c.lineTo(612,826);c.stroke();c.lineWidth=10;c.beginPath();c.moveTo(612,826);c.lineTo(640,862);c.lineTo(668,858);c.stroke();c.beginPath();c.arc(560,834,13,0,7);c.fill();c.restore();oss('rgba(255,252,240,.45)',.3,-2,-3);
 // air: cabin air in canal + nose, sealed air in the cavity
 const od=st.outD??1;dots(c,t,26*od,180,880,270,56,11);dots(c,t,16*od,1010,1580,160,95,23);dots(c,t,26*(st.inD??1),645,885,120,125,37);
 if(st.flow){const fa=st.flowA??1;for(let k=0;k<8;k++){let s;if(st.flow>0)s=(t*.75+k/8)%1;else if(st.flow<0)s=1-((t*.75+k/8)%1);else s=.98-.22*Math.abs(Math.sin(t*3+k*1.3));if(st.flow===2)s=.97-.25*Math.abs(Math.sin(t*2.6+k*.9));const A=.9*fa*Math.sin(Math.PI*cl(st.flow===2?1-(1-s)*2:s,0,1)+.0001),dir=st.flow<0?1:-1;for(let q=5;q>=0;q--){const p=bz(cl(s+dir*q*.011,0,1));c.fillStyle=q?`rgba(127,211,255,${A*.22*(1-q/6)})`:`rgba(220,245,255,${A})`;c.beginPath();c.arc(p[0],p[1],q?6-q*.5:6.5,0,7);c.fill()}glow(c,bz(s)[0],bz(s)[1],26,'rgba(127,211,255,A)',A*.35)}}
 // eardrum
 c.save();c.lineCap='round';c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,220,200,.10)';c.lineWidth=30;c.beginPath();c.moveTo(478,782);c.quadraticCurveTo(478-150*b,880,478,978);c.stroke();c.restore();c.save();c.lineCap='round';c.shadowColor=st.drumGlow?`rgba(255,200,97,${st.drumGlow})`:'rgba(0,0,0,0)';c.shadowBlur=26;c.strokeStyle=PEARL;c.lineWidth=11;c.beginPath();c.moveTo(478,782);c.quadraticCurveTo(478-150*b,880,478,978);c.stroke();c.shadowBlur=0;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;c.beginPath();c.moveTo(474,800);c.quadraticCurveTo(474-150*b,860,474-60*b,900);c.stroke();c.restore();
 // pressure arrows
 const ao=st.aOut||0,ai=st.aIn||0,pul=.75+.25*Math.sin(t*7);
 for(let k=-1;k<=1;k++){arrow(c,640,880+k*58,520-75*b*(1-Math.abs(k)*.5),880+k*58,RED,7*lw,ao*pul);arrow(c,300,880+k*42,440-75*b*(1-Math.abs(k)*.5),880+k*42,RED,7*lw,ai*pul)}
 if(st.press>0){for(let k=0;k<3;k++){const s=.5+k*.16,p=bz(s),n=bn(s);[1,-1].forEach(d=>arrow(c,p[0]+n[0]*d*110,p[1]+n[1]*d*110,p[0]+n[0]*d*48,p[1]+n[1]*d*48,RED,6*lw,st.press*pul))}}
 if(st.pain>0){glow(c,478,880,170,'rgba(255,80,80,A)',st.pain*(.35+.2*Math.sin(t*6)))}
 if(st.burst>0&&st.burst<1){const p=st.burst;c.save();c.strokeStyle=`rgba(255,226,150,${1-p})`;c.lineWidth=8*(1-p)+2;c.beginPath();c.arc(478,880,60+p*260,0,7);c.stroke();c.restore();glow(c,478,880,200,'rgba(255,240,200,A)',.6*(1-p))}
}
function diagramBg(c,t){bgStudio(c,t,'#1b1c3a')}
function fadeBottom(c){bokeh(c,TNOW,5,'150,190,235',.03,3);const g=c.createLinearGradient(0,1430,0,1760);g.addColorStop(0,'rgba(4,7,14,0)');g.addColorStop(1,'rgba(4,7,14,.88)');c.fillStyle=g;c.fillRect(0,1430,W,490)}
/* ---------- cabin world (hook) ---------- */
const EAR=[831,1170],LR=232;
function cabin(c,t){const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#16223a');g.addColorStop(.5,'#0d1628');g.addColorStop(1,'#060a14');c.fillStyle=g;c.fillRect(-400,-400,W+900,H+800);
 c.strokeStyle='rgba(150,180,220,.07)';c.lineWidth=3;for(let k=0;k<3;k++){c.beginPath();c.moveTo(40+k*30,0);c.quadraticCurveTo(-10+k*30,960,40+k*30,1920);c.stroke()}
 glow(c,290,960,700,'rgba(255,160,110,A)',.16);
 // window: bezel + photo
 c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=30;const bg=c.createLinearGradient(100,700,480,1220);bg.addColorStop(0,'#2a3756');bg.addColorStop(1,'#0e1526');c.fillStyle=bg;c.beginPath();c.roundRect(95,690,390,540,190);c.fill();c.restore();
 c.strokeStyle='rgba(255,200,160,.35)';c.lineWidth=3;c.beginPath();c.roundRect(95,690,390,540,190);c.stroke();
 c.save();c.beginPath();c.roundRect(130,728,320,464,160);c.clip();const ph=imgs.sky,hh=520,ww=hh*ph.width/ph.height;c.filter='blur(2.5px)';c.drawImage(ph,130-90-((t*7)%60),710,ww,hh);c.filter='none';
 const ig=c.createLinearGradient(0,728,0,1192);ig.addColorStop(0,'rgba(10,14,30,.25)');ig.addColorStop(1,'rgba(10,14,30,.15)');c.fillStyle=ig;c.fillRect(130,728,320,464);
 c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=10;c.beginPath();c.moveTo(170,800);c.quadraticCurveTo(200,760,250,748);c.stroke();c.restore();
 c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=10;c.beginPath();c.roundRect(130,728,320,464,160);c.stroke();
 beam(c,t)}
function beam(c,t){c.save();c.globalCompositeOperation='lighter';c.filter='blur(36px)';const g=c.createLinearGradient(440,900,1200,1250);g.addColorStop(0,'rgba(255,170,110,.13)');g.addColorStop(1,'rgba(255,170,110,0)');c.fillStyle=g;c.beginPath();c.moveTo(440,760);c.lineTo(1250,980);c.lineTo(1250,1640);c.lineTo(440,1180);c.closePath();c.fill();c.filter='none';
 for(let i=0;i<46;i++){const x=440+((hash(i*3.3)*800+t*(6+hash(i)*10))%800),y=780+hash(i*7.1)*700+Math.sin(t*.6+i)*14+(x-440)*.35,a=.5*(.4+.6*Math.sin(t*1.3+i*2.1))*(1-(x-440)/820);if(a>0){c.fillStyle=`rgba(255,220,180,${a})`;c.beginPath();c.arc(x,y,1.2+hash(i*5.5)*2.2,0,7);c.fill()}}c.restore()}
function seatFG(c,t){c.save();c.filter='blur(16px)';c.fillStyle='#04070e';c.beginPath();c.roundRect(250,1480,300,420,90);c.fill();c.strokeStyle='rgba(255,160,110,.25)';c.lineWidth=14;c.beginPath();c.moveTo(270,1540);c.quadraticCurveTo(300,1490,380,1484);c.stroke();c.restore()}
function lens(c,t,st,a=1,pulse=0){if(a<=.01)return;const [x,y]=EAR;c.save();c.globalAlpha=a;glow(c,x,y,LR*1.6,'rgba(127,211,255,A)',.16+.25*pulse);
 c.beginPath();c.arc(x,y,LR,0,7);c.fillStyle='rgba(5,9,18,.92)';c.fill();c.save();c.clip();c.translate(x,y);c.scale(.5,.5);c.translate(-690,-1110);earWorld(c,t,{...st,lw:2.4});c.restore();
 {const ig=c.createRadialGradient(x,y,LR*.72,x,y,LR);ig.addColorStop(0,'rgba(0,0,0,0)');ig.addColorStop(1,'rgba(0,6,16,.55)');c.fillStyle=ig;c.beginPath();c.arc(x,y,LR,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=7;c.lineCap='round';c.beginPath();c.arc(x,y,LR-14,3.5,4.4);c.stroke();c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=16;c.beginPath();c.arc(x,y,LR-24,3.6,4.2);c.stroke();c.lineWidth=2;c.strokeStyle='rgba(255,90,90,.35)';c.beginPath();c.arc(x+1.5,y,LR+1,0,7);c.stroke();c.strokeStyle='rgba(90,220,255,.35)';c.beginPath();c.arc(x-1.5,y,LR+1,0,7);c.stroke()}c.strokeStyle='rgba(127,211,255,.85)';c.lineWidth=4;c.beginPath();c.arc(x,y,LR,0,7);c.stroke();c.strokeStyle='rgba(127,211,255,.3)';c.lineWidth=2;c.beginPath();c.arc(x,y,LR+14,0,7);c.stroke();
 for(let k=0;k<24;k++){const an=k/24*6.283+t*.1;line(c,x+Math.cos(an)*(LR+8),y+Math.sin(an)*(LR+8),x+Math.cos(an)*(LR+20),y+Math.sin(an)*(LR+20),'rgba(127,211,255,.35)',2)}c.restore()}
function hookWorld(c,t,st,la=1,pulse=0){cabin(c,t);img(c,imgs.head_lit?'head_lit':'head',700,1170,640);lens(c,t,st,la,pulse);seatFG(c,t);bokeh(c,t,5,'255,190,140',.04,11)}
const hookCam=u=>1.24+.16*eio(u/5.2),HOX=-150;
const hookSt=(t,u)=>{const tD=wt(0,/^door/),tS=wt(0,/^snapping/),op=back((t-tS)/.5,1.6),eq=eio((t-tS-.1)/.6);
 return{b:lerp(.85,0,eq),aOut:(1-eq)*.95,o:cl(op,0,1.15),hiDoor:ap(t,tD-.1,.3)*(1-eq*.6),flow:t>tS?1:0,flowA:sm((t-tS)/.2),inD:lerp(1,.8,eq),drumGlow:0,burst:t>tS?(t-tS)/.8:0}};
// 0 HOOK: passenger at the window, x-ray lens on the ear: eardrum straining, then the door snaps open
sc[0]=(c,t,u)=>{const tS=wt(0,/^snapping/),sh=t>tS?Math.sin((t-tS)*60)*10*Math.max(0,1-(t-tS)/.35):0;c.save();cam(c,hookCam(u),HOX+sh,0,EAR[0],EAR[1]);
 hookWorld(c,t,hookSt(t,u),1,Math.max(0,1-Math.abs(t-.36)/.5)+(t>tS?Math.max(0,1-(t-tS)/.7):0));c.restore()};
/* ---------- 1 MOUNTAIN ---------- */
function bakeMtn(){const c=mk(W+200,900),g=c.getContext('2d');const ridge=(base,amp,pk,sharp,ph)=>x=>base+amp*Math.pow(Math.min(1,Math.abs(x-pk)/620),sharp)+22*Math.sin(x*.031+ph)+11*Math.sin(x*.083+ph*2);
 [[ridge(360,330,180,1.2,1),'#2a2036','#171225',.35],[ridge(150,640,640,1.05,2),'#1d1528','#0a0812',.6]].forEach(([f,c0,c1,rim])=>{const gr=g.createLinearGradient(0,100,0,900);gr.addColorStop(0,c0);gr.addColorStop(1,c1);g.fillStyle=gr;g.beginPath();g.moveTo(0,900);for(let x=0;x<=W+200;x+=6)g.lineTo(x,f(x));g.lineTo(W+200,900);g.fill();
  g.strokeStyle=`rgba(255,170,120,${rim})`;g.lineWidth=3;g.beginPath();for(let x=0;x<=W+200;x+=6){const y=f(x);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()});MTN=c}
sc[1]=(c,t,u)=>{const tT=wt(1,/^thin/),tM=wt(1,/^mountain/),tP=wt(1,/^purpose/);c.save();cam(c,1.04+.04*eio(u/4.5),0,0,540,1100);
 const ph=imgs.sky,hh=H*1.02,ww=hh*ph.width/ph.height;c.filter='blur(1.5px)';c.drawImage(ph,-260-u*8,-20,ww,hh);c.filter='none';cloud(c,0,-100+((u*14)%1),980,900,.35,0);c.fillStyle='rgba(8,10,24,.28)';c.fillRect(0,0,W,H);
 // thin air: denser dots low, sparse high
 for(let i=0;i<70;i++){const y=600+Math.pow(hash(i*2.7),.6)*1300,x=hash(i*4.1)*W+Math.sin(t+i)*8,a=.25+.5*(y-600)/1300;c.fillStyle=`rgba(200,230,255,${a*ap(t,tT-.2,.5)})`;c.beginPath();c.arc(x,y,3.2,0,7);c.fill()}
 const mr=back((t-tM+.35)/.8,1.1);c.drawImage(MTN,-100,1920-900+(1-mr)*700);
 const px=lerp(160,700,eio(u/5)),py=760;trail(c,px,py,300,t);plane3d(c,px,py,660,{yaw:-.34,pitch:.02,t,key:[-7,2,3]});
 const pk=[540,1020+150+(1-mr)*700],la=ap(t,tM+.1,.4);if(la>0){line(c,px+10,py+30,pk[0],pk[1]-20,GOLD,3,la,[10,10]);c.save();c.globalAlpha=la;c.fillStyle=GOLD;c.beginPath();c.arc(pk[0],pk[1]-6,9,0,7);c.fill();c.restore();glow(c,pk[0],pk[1]-6,60,'rgba(255,200,97,A)',.5*la)}
 label(c,pk[0]-30,pk[1]-80,'Cabin air ≈ '+fmtN(Math.round(2400*eo(cl((t-tM-.1)/1.3,0,1))/10)*10)+' m up',la,{align:'right',size:30,col:GOLD,w:700});
 cloud(c,1,1200-u*60,1500,1500,.55,9);c.restore();eyebrow(c,'At cruising altitude',ap(t,S[1].t0+.2));
 label(c,540,1600,'Why: less strain on the fuselage',ap(t,tP,.35),{dot:GOLD,size:32});label(c,540,1652,'cabin limit 8,000 ft (FAA rule)',ap(t,tM+.4,.4)*.6,{size:23,w:500,col:'#c2cddc'})};
/* ---------- 2-3 the sealed pocket (ear close-up) ---------- */
const CU=[1.32,600,880,540,1010];
sc[2]=(c,t,u)=>{const tP=wt(2,/^pocket/),tS=wt(2,/^sealed/);diagramBg(c,t);c.save();view(c,CU[0]*(1+.03*eio(u/4)),CU[1],CU[2],CU[3],CU[4]);
 earWorld(c,t,{b:0,inD:26*0+cl((t-tP+.1)/.9,0,1),seal:ap(t,tS,.3),o:0});
 callout(c,t,S[2].t0+.3,300,900,330,760,'Ear canal',{size:24,col:'#d6e2ee',dot:CY});callout(c,t,S[2].t0+.6,478,950,560,1070,'Eardrum',{size:24,col:PEARL,dot:PEARL});c.restore();fadeBottom(c);
 eyebrow(c,'Inside your ear',ap(t,S[2].t0+.2),CY);label(c,540,1590,'The middle ear: a sealed air pocket',ap(t,tS,.35),{dot:CY,size:32})};
sc[3]=(c,t,u)=>{const tT=wt(3,/^thins/),tP=wt(3,/^pushes/),tB=wt(3,/^bulges/),bb=eio((t-tB+.25)/.8)*.9;diagramBg(c,t);c.save();view(c,CU[0]*1.03,CU[1],CU[2],CU[3],CU[4]);
 earWorld(c,t,{b:bb,outD:lerp(1,.4,eio((t-tT)/.9)),aOut:ap(t,tP,.3),seal:.0,drumGlow:ap(t,tB,.3)*.6});
 callout(c,t,tT+.05,300,905,330,760,'Cabin air thins',{size:24,col:CY,dot:CY});c.restore();fadeBottom(c);
 eyebrow(c,'Climbing',ap(t,S[3].t0+.2));label(c,540,1590,'Inside pushes harder, the eardrum bulges',ap(t,tB,.35),{dot:RED,size:30})};
/* ---------- 4-6 the tube (wide view) ---------- */
const TV=[.84,600,1160,540,1080];
function tubeCam(c,u,k){const z=lerp(CU[0]*1.03,TV[0],k),wx=lerp(CU[1],TV[1],k),wy=lerp(CU[2],TV[2],k),sx=lerp(CU[3],TV[3],k),sy=lerp(CU[4],TV[4],k);view(c,z,wx,wy,sx,sy)}
sc[4]=(c,t,u)=>{const tT=wt(4,/^tube/),tN=wt(4,/^nose/),k=eio(u/1.6);diagramBg(c,t);c.save();tubeCam(c,u,k);
 earWorld(c,t,{b:.9,outD:.4,aOut:.35*(1-k),draw:cl((t-tT+.1)/1.1,0,1.4)+cl((t-tN-1.2),0,1)*0,hiDoor:ap(t,tT+.9,.5)*.5});
 callout(c,t,tN-.05,1010,1585,880,1450,'Back of the nose',{size:26,col:'#d6e2ee',dot:CY});callout(c,t,tT+.2,bz(.5)[0],bz(.5)[1],900,1180,'Eustachian tube',{size:26,col:GOLD,dot:GOLD});c.restore();fadeBottom(c);
 eyebrow(c,'The door',ap(t,S[4].t0+.2));label(c,540,1640,'named after Bartolomeo Eustachi, 1500s anatomist',ap(t,tN+.3,.4)*.6,{size:22,w:500,col:'#b9c6d6'})};
function sign(c,t,x,y,a,r1,r2){if(a<=.01)return;c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(Math.sin(t*1.6)*.03);line(c,-90,-150,-60,-70,'rgba(220,230,240,.5)',2);line(c,90,-150,60,-70,'rgba(220,230,240,.5)',2);
 c.fillStyle='rgba(8,13,26,.92)';c.beginPath();c.roundRect(-190,-70,380,200,16);c.fill();c.strokeStyle='rgba(255,200,97,.7)';c.lineWidth=3;c.stroke();c.restore();
 label(c,x,y-32,'OPENING HOURS',a,{size:22,w:700,col:GOLD});label(c,x-40,y+20,'Swallowing',a*(.35+.65*r1),{size:28,align:'left',dot:r1>.5?GRN:'#55627a',col:INK});label(c,x-40,y+72,'Yawning',a*(.35+.65*r2),{size:28,align:'left',dot:r2>.5?GRN:'#55627a',col:INK})}
sc[5]=(c,t,u)=>{const tSh=wt(5,/^shut/),tSw=wt(5,/^swallow/),tY=wt(5,/^yawn/);diagramBg(c,t);c.save();view(c,TV[0]*(1+.03*eio(u/4)),TV[1],TV[2],TV[3],TV[4]);
 earWorld(c,t,{b:.9,outD:.4,hiDoor:.5*(1-ap(t,tSh,.3))});
 const fl=ap(t,tSh,.2)*(1-ap(t,tSh+.6,.4));if(fl>0){c.save();c.globalAlpha=fl;c.shadowColor='rgba(255,107,91,1)';c.shadowBlur=30;c.strokeStyle=RED;c.lineWidth=7;tubePath(c,.3,1);c.stroke();c.restore()}
 c.restore();fadeBottom(c);eyebrow(c,'Closed by default',ap(t,S[5].t0+.2),RED);
 sign(c,t,300,1560,ap(t,tSh+.15,.45),ap(t,tSw,.25),ap(t,tY,.25))};
sc[6]=(c,t,u)=>{const tM=wt(6,/^muscle/),tE=wt(6,/^escapes/),tEv=wt(6,/^evens/),tP=wt(6,/^Pop/),mk_=eio((t-tM-.2)/.6),op=back((t-tM-.45)/.6,1.4),eq=eio((t-tEv)/.8);
 diagramBg(c,t);c.save();view(c,TV[0]*(1.03+.04*eio(u/4)),TV[1],TV[2]-20*eio(u/4),TV[3],TV[4]);
 earWorld(c,t,{b:lerp(.9,0,eq),outD:.4+.25*eq,mus:ap(t,tM-.1,.35),musK:mk_,o:cl(op,0,1.1),flow:t>tE-.3?1:0,flowA:sm((t-tE+.3)/.3)*(1-sm((t-tP-.6)/.6)),inD:lerp(1,.62,eq),burst:t>tP?(t-tP)/.8:0,drumGlow:t>tP?Math.max(0,1-(t-tP)/.8):0});
 {const mp=bz(.66),mn=bn(.66);callout(c,t,tM,mp[0]+mn[0]*80,mp[1]+mn[1]*80,1000,1240,'Muscle',{size:26,col:'#ffc2c8',dot:'#ff8f98'})}c.restore();fadeBottom(c);
 eyebrow(c,'The pop',ap(t,S[6].t0+.2),GRN);label(c,540,1620,'Pressure equal on both sides',ap(t,tEv+.2,.35),{dot:GRN,size:32})};
/* ---------- 7-9 up vs down (compact diagram + plane) ---------- */
const PV=[.74,600,1190,540,1230];
function planeIcon(c,t,u,dir){const k=eo(u/4),x=lerp(200,780,k),y=dir<0?lerp(840,640,k):lerp(520,680,k),pit=dir<0?.2:-.07;trail(c,x,y,260,t,dir<0?-.2:.16);plane3d(c,x,y,560,{yaw:-.4,pitch:pit,roll:dir<0?.05:-.05,t,key:[-5,6,5]})}
sc[7]=(c,t,u)=>{const tC=wt(7,/^Climbing/),tS=wt(7,/^slips/),cyc=(t-tS)%1.5,ven=t>tS-.2?sm(cyc/.25)*(1-sm((cyc-.7)/.4)):0;diagramBg(c,t);planeIcon(c,t,u,-1);c.save();view(c,PV[0]*(1+.03*eio(u/4)),PV[1],PV[2],PV[3],PV[4]);
 earWorld(c,t,{b:.35-.25*ven,outD:.45,o:ven,flow:t>tS-.2?1:0,flowA:.9*sm((t-tS+.2)/.3),inD:.85});c.restore();fadeBottom(c);
 eyebrow(c,'Take-off',ap(t,S[7].t0+.2),GRN);label(c,540,1630,'Going up: it vents on its own',ap(t,tS,.35),{dot:GRN,size:32})};
sc[8]=(c,t,u)=>{const tH=wt(8,/^hard/),tBk=wt(8,/^back/),tSq=wt(8,/^squeezed/),tR=wt(8,/^resists/),bi=eio((t-tH+.2)/.8);diagramBg(c,t);planeIcon(c,t,u,1);c.save();view(c,PV[0]*(1+.04*eio(u/4.5)),PV[1],PV[2],PV[3],PV[4]);
 earWorld(c,t,{b:lerp(.1,-.85,bi),outD:lerp(.6,1.7,bi),aIn:ap(t,tH,.3),press:ap(t,tSq-.1,.35),flow:t>tBk-.2?2:0,flowA:sm((t-tBk+.2)/.3),pain:ap(t,tR,.4)*.6});
 const fl=ap(t,tR,.2);if(fl>0){c.save();c.globalAlpha=fl*(.6+.4*Math.sin(t*8));c.shadowColor='rgba(255,107,91,1)';c.shadowBlur=30;c.strokeStyle=RED;c.lineWidth=7;tubePath(c,.3,1);c.stroke();c.restore()}
 c.restore();fadeBottom(c);eyebrow(c,'Landing',ap(t,S[8].t0+.2),RED);label(c,540,1630,'Going down: the tube gets pinched shut',ap(t,tSq,.35),{dot:RED,size:30})};
sc[9]=(c,t,u)=>{const tL=wt(9,/^landings/),tC=wt(9,/^cold/),tSw=wt(9,/^swollen/),sw=eio((t-tC)/1.2);diagramBg(c,t);planeIcon(c,t,u+4,1);c.save();view(c,PV[0]*(1.04+.04*eio(u/4.5)),PV[1],PV[2],PV[3],PV[4]);
 earWorld(c,t,{b:-.85,outD:1.7,aIn:.7,press:.5,pain:.6+.3*ap(t,tL,.4),sw});c.restore();fadeBottom(c);
 eyebrow(c,'Why landings hurt',ap(t,S[9].t0+.2),RED);label(c,540,1600,'A cold swells the tube even more',ap(t,tSw-.2,.35),{dot:GOLD,size:32});
 label(c,540,1652,'Pain that lasts, or muffled hearing? See a doctor.',ap(t,tSw+.3,.4)*.65,{size:23,w:500,col:'#c2cddc'})};
/* ---------- 10-11 back in the cabin ---------- */
const popsAt=ts=>t=>{let o=0,bu=0;ts.forEach(x=>{const d=t-x;if(d>0&&d<1.3){o=Math.max(o,Math.sin(Math.PI*cl(d/1.1,0,1)));bu=d<.8?d/.8:bu}});return{o,bu}};
sc[10]=(c,t,u)=>{const ws=[wt(10,/^Swallow/),wt(10,/^chew/),wt(10,/^yawn/)],tG=wt(10,/^gently/),P=popsAt(ws)(t);c.save();cam(c,1.3+.05*eio(u/5),HOX,0,EAR[0],EAR[1]);
 hookWorld(c,t,{b:.25*(1-P.o),o:P.o,flow:P.o>.2?-1:0,flowA:P.o,inD:.9,burst:P.bu||0},1,P.o*.6);c.restore();
 eyebrow(c,'Next landing',ap(t,S[10].t0+.2),GRN);label(c,540,1600,'Each one tugs the tube open',ap(t,ws[0]+.2,.35),{dot:GRN,size:32});label(c,540,1652,'Gently. Never force it.',ap(t,tG,.4)*.7,{size:24,w:500,col:'#c2cddc'})};
sc[11]=(c,t,u)=>{const tD=wt(11,/^door/),tJ=wt(11,/^job/),P=popsAt([tD+.1])(t);c.save();cam(c,1.35+.05*eio(u/4),HOX,0,EAR[0],EAR[1]);
 hookWorld(c,t,{b:0,o:P.o,hiDoor:ap(t,tD-.1,.3)*(1-ap(t,tD+1.4,.5)),inD:.9,burst:P.bu||0,drumGlow:0},1,P.o*.5);c.restore();
 label(c,540,1600,'Job: open, equalise, close',ap(t,tJ,.35),{dot:GOLD,size:32})};
/* ---------- 12 END CARD ---------- */
sc[12]=(c,t,u)=>{const t0=S[12].t0,set=eio((t-(T-1.9))/1.9);c.save();cam(c,lerp(1.4,hookCam(.02),set),HOX,0,EAR[0],EAR[1]);
 const s0=hookSt(.02,.02),st={b:lerp(0,s0.b,set),aOut:lerp(0,s0.aOut,set),o:0,hiDoor:0,inD:lerp(.9,1,set)};hookWorld(c,t,st,1,0);
 for(let k=0;k<2;k++){const p=((u*.3+k/2)%1);c.strokeStyle=`rgba(255,200,97,${.28*(1-p)*(1-set)})`;c.lineWidth=2.5;c.beginPath();c.arc(EAR[0],EAR[1],LR+20+p*200,0,7);c.stroke()}c.restore();
 const a=ap(t,t0+.35,.6)*(1-ap(t,T-1.1,.45));if(a>.01){{const gg=c.createLinearGradient(0,1380,0,1760);gg.addColorStop(0,'rgba(3,5,10,0)');gg.addColorStop(.45,`rgba(3,5,10,${.6*a})`);gg.addColorStop(1,'rgba(3,5,10,0)');c.fillStyle=gg;c.fillRect(0,1380,W,380)}const rw=360*eo((t-t0-.35)/.8);c.save();c.globalAlpha=a;c.fillStyle=GOLD;c.fillRect(540-rw/2,1534,rw,2.5);c.textAlign='center';c.textBaseline='middle';c.font=F(700,48);c.letterSpacing=`${lerp(20,11,eo((t-t0-.35)/1.4))}px`;c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=18;c.fillStyle='#f6f8fb';c.fillText('HIDDEN SCIENCE',546,1592);
  c.font=F(500,26);c.letterSpacing='1px';c.globalAlpha=a*ap(t,t0+.8,.6)*.85;c.fillStyle='#c9d5e3';c.fillText('the science behind everyday things',540,1648);c.restore()}};
function trail(c,x,y,len,t,ang=0){c.save();c.translate(x,y);c.rotate(ang);c.globalCompositeOperation='lighter';[-1,1].forEach(k=>{const g=c.createLinearGradient(-60,0,-60-len,0);g.addColorStop(0,'rgba(230,240,255,.0)');g.addColorStop(.08,'rgba(230,240,255,.35)');g.addColorStop(1,'rgba(230,240,255,0)');c.strokeStyle=g;c.lineWidth=5+k;c.beginPath();c.moveTo(-60,18+k*6);for(let q=0;q<=10;q++)c.lineTo(-60-len*q/10,18+k*6+Math.sin(q*.8+t*2)*2*q/10);c.stroke()});c.restore()}
function cloud(c,k,x,y,w,a,blur){const im=imgs['cloud'+k];if(!im)return;c.save();if(blur)c.filter=`blur(${blur}px)`;c.globalAlpha=a;c.drawImage(im,x,y-w*.2,w,w*.4);c.restore()}
POSTCFG=(si,t)=>({0:{L:[-60,880],R:.42},10:{L:[-60,880],R:.38},11:{L:[-60,880],R:.38},12:{L:[-60,880],R:.38},1:{L:[210,1200],R:.2,BLM:.45}})[si]||{R:0,CA:.008};
function bakeTissue(){const s=mk(640,540),g=s.getContext('2d');g.putImageData(noise2(640,540,24,5),0,0);const c=mk(1280,1080),o=c.getContext('2d');o.imageSmoothingQuality='high';o.drawImage(s,0,0,1280,1080);
 o.globalAlpha=.14;o.strokeStyle='#fff';for(let i=0;i<120;i++){o.lineWidth=1+hash(i*2.1)*3;const x=hash(i*3.7)*1280,y=hash(i*5.9)*1080,a=hash(i*7.3)*.6-.3;o.beginPath();o.moveTo(x,y);o.bezierCurveTo(x+80*Math.cos(a),y+80*Math.sin(a)+20,x+160*Math.cos(a),y+160*Math.sin(a)-20,x+240*Math.cos(a),y+240*Math.sin(a));o.stroke()}imgs.tis=c;
 const v=mk(1280,1080),q=v.getContext('2d');q.lineCap='round';const br=(x,y,a,l,w,d)=>{if(d>5||l<8)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;q.strokeStyle=`rgba(150,30,55,${.16+.05*(5-d)})`;q.lineWidth=w;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo((x+x2)/2+(hash(x*.1+d)-.5)*l*.5,(y+y2)/2+(hash(y*.1+d)-.5)*l*.5,x2,y2);q.stroke();br(x2,y2,a-.45-hash(x2)*.3,l*.72,w*.7,d+1);br(x2,y2,a+.4+hash(y2)*.3,l*.68,w*.7,d+1)};
 [[40,40,.9],[1250,60,2.3],[60,1060,-.6],[1260,1050,3.8],[640,40,1.6],[1240,600,3.2]].forEach(([x,y,a])=>br(x,y,a,150,5,0));imgs.tisv=v}
function bakeHead(){const h=imgs.head,c=mk(h.width,h.height),o=c.getContext('2d');o.drawImage(h,0,0);o.globalCompositeOperation='source-atop';let g=o.createLinearGradient(0,0,h.width,0);g.addColorStop(0,'rgba(255,170,110,.55)');g.addColorStop(.22,'rgba(255,170,110,0)');o.fillStyle=g;o.fillRect(0,0,h.width,h.height);
 g=o.createLinearGradient(0,0,h.width,0);g.addColorStop(.55,'rgba(4,6,16,0)');g.addColorStop(1,'rgba(4,6,16,.45)');o.fillStyle=g;o.fillRect(0,0,h.width,h.height);imgs.head_lit=c}
function bakeClouds(){[0,1].forEach(k=>{const c=mk(1200,480),o=c.getContext('2d');o.filter='blur(14px)';for(let i=0;i<46;i++){const x=120+hash(i*3.1+k*9)*960,y=240+(hash(i*5.3+k*7)-.5)*160*(1-Math.abs(x-600)/700),r=40+hash(i*7.7+k)*90;const g=o.createRadialGradient(x,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'rgba(255,236,220,.55)');g.addColorStop(.6,'rgba(230,190,190,.30)');g.addColorStop(1,'rgba(160,130,160,0)');o.fillStyle=g;o.beginPath();o.arc(x,y,r,0,7);o.fill()}imgs['cloud'+k]=c})}
TRANS=['','whip','push','match','match','match','match','whip','push','match','cross','match','match'];
BAKE=()=>{bakeMtn();bakeTissue();bakeHead();bakeClouds()};
