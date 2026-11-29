/* Approved example scenes: "The Moon looks huge on the horizon" (v2, 22 Nov 2026). Read before writing a new topic. */
USE_SVG=[['eye',600,360],['brain',800,660],['hand',1240,560],['person',120,240],['pine',200,400],['oak',300,360]];
/* ---------------- baked world layers (static, drawn once) ---------------- */
let CITY=[],MW,MO;
function bakeCity(){
 const defs=[{h:[110,300],col:['#1a2546','#141d38'],win:.10,haze:.0,seed:3,top:230},{h:[90,360],col:['#111a33','#0c1428'],win:.18,haze:0,seed:7,top:150},{h:[60,250],col:['#070d1b','#050a14'],win:.26,haze:0,seed:11,top:60}];
 CITY=defs.map((d,li)=>{const c=mk(W+240,520),g=c.getContext('2d');let x=-20,i=0;
  while(x<W+260){const r=hash(d.seed*31+i*1.7),w=60+r*110,h=d.h[0]+Math.pow(hash(d.seed*17+i*3.3),1.4)*(d.h[1]-d.h[0]),y0=520-h,cx=x+w/2,dm=Math.abs(cx-120-540)/540;
   const gr=g.createLinearGradient(0,y0,0,520);gr.addColorStop(0,d.col[0]);gr.addColorStop(1,d.col[1]);g.fillStyle=gr;
   const type=Math.floor(hash(d.seed*5+i*9.1)*5);g.beginPath();g.moveTo(x,520);g.lineTo(x,y0);
   if(type===1){g.lineTo(x+w*.2,y0);g.lineTo(x+w*.2,y0-18);g.lineTo(x+w*.8,y0-18);g.lineTo(x+w*.8,y0);}
   else if(type===2){g.lineTo(cx,y0-w*.35);}else if(type===3){g.lineTo(x+w*.45,y0);g.lineTo(x+w*.45,y0-26);g.lineTo(x+w,y0-26);g.lineTo(x+w,y0)}
   g.lineTo(x+w,y0);g.lineTo(x+w,520);g.closePath();g.fill();
   if(type===4){g.fillRect(cx-2,y0-46,4,46);g.fillStyle='rgba(255,90,80,.8)';g.beginPath();g.arc(cx,y0-48,3,0,7);g.fill()}
   // rim light from the moon (behind, centre): warm edge on top and inner side
   const rim=Math.max(0,1-dm)*(li===0?.55:li===1?.7:.85);g.strokeStyle=`rgba(255,196,140,${.55*rim})`;g.lineWidth=2.4;g.beginPath();g.moveTo(x,y0+1);g.lineTo(x+w,y0+1);g.stroke();
   g.strokeStyle=`rgba(255,196,140,${.35*rim})`;g.beginPath();const sx=cx<660?x+w-1:x+1;g.moveTo(sx,y0);g.lineTo(sx,y0+Math.min(h,140));g.stroke();
   // windows
   const cols=Math.floor((w-16)/16),rows=Math.floor((h-24)/20);
   for(let rr=0;rr<rows;rr++)for(let k=0;k<cols;k++){const hh=hash(d.seed*101+i*37+rr*13+k*7);if(hh<d.win){const warm=hash(hh*99)>.25;g.fillStyle=warm?`rgba(255,${200+hh*300|0},140,${.55+.4*hash(hh*7)})`:`rgba(170,210,255,.45)`;g.fillRect(x+10+k*16,y0+16+rr*20,7,10)}}
   x+=w+2+hash(i*2.3+d.seed)*8;i++}
  return c})}
function bakeMoonTint(){MW=imgs.moon;MO=mk(MW.width,MW.height);const o=MO.getContext('2d');o.drawImage(MW,0,0);o.globalCompositeOperation='multiply';o.fillStyle='rgb(255,222,182)';o.fillRect(0,0,MO.width,MO.height);o.globalCompositeOperation='destination-in';o.drawImage(MW,0,0)}
function moon(c,x,y,r,warm=1,sy=1,ga=1){
 glow(c,x,y,r*3.4,'rgba(255,175,110,A)',.20*ga*warm+.0);glow(c,x,y,r*3.0,'rgba(190,215,255,A)',.16*ga*(1-warm));glow(c,x,y,r*1.5,'rgba(255,235,205,A)',.22*ga);
 c.save();c.translate(x,y);c.scale(1,sy);c.drawImage(MW,-r,-r,2*r,2*r);if(warm>0){c.globalAlpha=warm;c.drawImage(MO,-r,-r,2*r,2*r);c.globalAlpha=1}
 const g=c.createRadialGradient(-r*.25,-r*.3,r*.2,0,0,r);g.addColorStop(0,'rgba(255,250,235,.10)');g.addColorStop(.7,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(30,14,6,.22)');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.globalCompositeOperation='screen';c.globalAlpha=.32;c.drawImage(warm>0?MO:MW,-r,-r,2*r,2*r);c.restore()}
function city(c,hy,t,par=0,scale=1){ // three parallax layers; par shifts camera sideways
 [[.35,0,.82],[.65,1,.92],[1,2,1]].forEach(([f,li,s])=>{c.save();c.translate(540,hy);c.scale(scale*s,scale*s);c.drawImage(CITY[li],-540-120-par*f*60,-520+(li===0?-40:li===1?-14:0));c.restore();if(li<2)haze(c,hy-(li===0?60:20)*scale,.6)})}
function hookWorld(c,t,u,mY,mR,par=0){sky(c,t,1500);moon(c,540,mY,mR,1);city(c,1505,t,par);ground(c,1500);glow(c,540,1500,560,'rgba(255,150,100,A)',.07)}

// 0 HOOK: giant warm Moon rising behind a layered city
sc[0]=(c,t,u)=>{const tI=wt(0,/^isn/),tF=wt(0,/^inflat/),inf=sm((t-tF)/.7);c.save();cam(c,1+.06*eio(u/5.6),0,0,540,1300);
 const mY=lerp(1340,1250,eio(u/5.5)),mR=330*(1+.07*inf);hookWorld(c,t,u,mY,mR,-.3*sm(u/5.5));
 for(let k=0;k<2;k++){const p=((t-tF)*.55+k/2)%1;if(t>tF){c.strokeStyle=`rgba(255,200,97,${.4*(1-p)*inf})`;c.lineWidth=2.5;c.beginPath();c.arc(540,mY,mR+16+p*150,0,7);c.stroke()}}
 c.restore()};
// 1 CAMERA TEST: two photo prints drop in with overshoot
function print_(c,t,x,y,rot,al,s,mx,my,warm,flash,tag){if(al<=.01)return;c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(rot);c.scale(s,s);softShadow(c,10,330,440,90,.55);
 c.fillStyle='#f3efe6';c.beginPath();c.roundRect(-210,-290,420,580,10);c.fill();c.save();c.beginPath();c.rect(-186,-266,372,452);c.clip();c.translate(-186,-266);
 const sc2=372/1080;c.scale(sc2,sc2);sky(c,t,1250,warm);moon(c,mx,my,52/sc2*.25*3.2,warm);c.save();c.translate(0,-250);city(c,1500,t,0,1.0);c.restore();ground(c,1250);c.restore();
 if(flash>0){c.fillStyle=`rgba(255,255,255,${flash})`;c.fillRect(-186,-266,372,452)}c.font=F(600,24);c.letterSpacing='1px';c.fillStyle='#4a4f5c';c.textAlign='center';c.fillText(tag,0,244);c.restore()}
sc[1]=(c,t,u)=>{const tP=wt(1,/^Photo/),tL=wt(1,/^later/),tS=wt(1,/^Same/);c.save();sky(c,t,1500,.4);ground(c,1500);c.restore();c.save();cam(c,1+.03*eio(u/5));
 const e1=back((t-S[1].t0-.05)/.7,1.2),e2=back((t-tL+.35)/.7,1.2);
 print_(c,t,lerp(-400,300,e1),lerp(900,1080,e1),lerp(-.4,-.07,e1),1,1,540,1080,1,Math.max(0,1-(t-tP-.3)/.4)*(t>tP+.3?1:0),'8:04 pm');
 print_(c,t,lerp(1500,790,e2),lerp(1300,1010,e2),lerp(.5,.08,e2),1,1,540,560,0,Math.max(0,1-(t-tL-.05)/.4)*(t>tL+.05?1:0),'11:37 pm');
 c.restore();eyebrow(c,'The camera test',ap(t,S[1].t0+.2));
 const m=ap(t,tS-.1,.35);label(c,540,1520,'Same width in both photos',m,{dot:GRN,size:34});
 if(m>0){c.save();c.globalAlpha=m;[[300,1080,-.07],[790,1010,.08]].forEach(([x,y,r])=>{c.save();c.translate(x,y);c.rotate(r);const yy=(r<0?1080:560)*372/1080-266,rr=41.6;c.strokeStyle=GRN;c.lineWidth=3;c.beginPath();c.moveTo(-rr*1.05,yy+rr+16);c.lineTo(rr*1.05,yy+rr+16);c.stroke();c.restore()});c.restore()}};
// 2 GEOMETRY with the real Earth
sc[2]=(c,t,u)=>{const tF=wt(2,/^farther/),tSm=wt(2,/^smaller/),tK=wt(2,/^six/);c.save();sky(c,t,H,0);c.restore();c.save();cam(c,1+.04*eio(u/5),0,0,330,1400);
 const ex=330,ey=1440,R=200,D=650,ox=ex,oy=ey-R,hx=ex+Math.sqrt(D*D-R*R),zy=ey-D;
 line(c,ex+D*Math.cos(-2.0),ey+D*Math.sin(-2.0),ex+D*Math.cos(-2.0),ey+D*Math.sin(-2.0),'#fff',1,0);
 c.save();c.setLineDash([3,12]);c.strokeStyle='rgba(200,215,240,.45)';c.lineWidth=2.5;c.lineCap='round';c.beginPath();c.arc(ex,ey,D,-Math.PI*.62,-Math.PI*.01);c.stroke();c.restore();
 glow(c,ex,ey,R*1.7,'rgba(90,160,255,A)',.35);c.save();c.translate(ex,ey);c.rotate(-.5);c.drawImage(imgs.earth,-R,-R,2*R,2*R);c.restore();
 const g=c.createRadialGradient(ex-60,ey-70,R*.3,ex,ey,R);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,20,.45)');c.fillStyle=g;c.beginPath();c.arc(ex,ey,R,0,7);c.fill();
 c.strokeStyle='rgba(140,200,255,.6)';c.lineWidth=3;c.beginPath();c.arc(ex,ey,R+3,0,7);c.stroke();
 const a1=ap(t,S[2].t0+.2,.5),a2=ap(t,tK-.25,.5),gr1=eo((t-S[2].t0-.2)/.9),gr2=eo((t-tK+.25)/1.0);
 line(c,ox,oy,ox,lerp(oy,zy+42,gr1),'#bcd6ff',3,a1);moon(c,ex,zy,38,0,1,a1);
 line(c,ox,oy,lerp(ox,hx-42,gr2),oy,'#ffcf9a',3,a2);moon(c,hx,oy,37,1,1,a2);
 c.fillStyle='#fff';c.beginPath();c.arc(ox,oy,8,0,7);c.fill();glow(c,ox,oy,40,'rgba(255,220,150,A)',.5);
 label(c,ox-24,oy-36,'You',a1,{align:'right',size:28});label(c,ex+64,zy,'Moon overhead',a1,{align:'left',size:28});label(c,hx-10,oy-74,'Moon on the horizon',a2,{align:'right',size:28});
 const a3=ap(t,tF-.15,.45);if(a3>0){const x0=ox+(D-R),x1=hx-42,yb=oy+44;line(c,x0,yb,x0+(x1-x0)*eo((t-tF+.15)/.6),yb,GOLD,3,a3);line(c,x0,yb-10,x0,yb+10,GOLD,3,a3);line(c,x1,yb-10,x1,yb+10,GOLD,3,a3*sm((t-tF-.3)/.3));
  label(c,(x0+x1)/2,yb+44,'+6,400 km',a3,{col:GOLD,size:30,w:700})}
 c.restore();eyebrow(c,'It’s actually farther',ap(t,S[2].t0+.2));label(c,540,1700,'So it’s about 1.5% smaller',ap(t,tSm,.35),{dot:GOLD,size:34});label(c,540,1755,'diagram not to scale',ap(t,S[2].t0+.6)*.55,{size:22,w:500,col:'#aab7c8'})};
// 3 REFRACTION
sc[3]=(c,t,u)=>{const hy=1430,tM=wt(3,/^magnify/),tSq=wt(3,/^squash/),sq=lerp(1,.86,eio((t-tSq)/.7));c.save();cam(c,1+.05*eio(u/3.3),0,0,540,1180);sky(c,t,hy);
 for(let i=0;i<5;i++){c.strokeStyle=`rgba(140,190,255,${.06+i*.02})`;c.lineWidth=40;c.beginPath();c.ellipse(540,hy+2400,2500,2400+70*(4-i)+60,0,Math.PI*1.1,Math.PI*1.9);c.stroke()}
 moon(c,540,1200,200,1,sq);
 for(let k=0;k<4;k++){const y0=1110+k*60;c.save();c.globalAlpha=.5*ap(t,S[3].t0+.2+k*.08,.4);c.strokeStyle='#ffe0b0';c.lineWidth=2.4;c.setLineDash([22,14]);c.lineDashOffset=-t*70;c.beginPath();c.moveTo(540,y0);c.bezierCurveTo(400,y0+8,250,y0+40+k*10,70,y0+92+k*18);c.stroke();c.restore()}
 if(t>tSq){const a=ap(t,tSq,.35),r=200*sq;[[1200-r-14,1],[1200+r+14,-1]].forEach(([y,d])=>{line(c,800,y-d*46,800,y,GOLD,3,a);line(c,786,y-d*14,800,y,GOLD,3,a);line(c,814,y-d*14,800,y,GOLD,3,a)})}
 city(c,hy+4,t,0,.62);ground(c,hy);c.restore();
 eyebrow(c,'The air bends the light',ap(t,S[3].t0+.2));label(c,540,1660,'Not magnified',ap(t,tM,.35),{dot:RED,size:34});label(c,540,1718,'just squashed a little flatter',ap(t,tSq,.35),{size:30,col:'#d6e0ec',w:500})};
// 4 PEA TEST
sc[4]=(c,t,u)=>{const tP=wt(4,/^pea/),tHi=wt(4,/^high/),tLo=wt(4,/^low/);c.save();sky(c,t,H,0);c.restore();c.save();cam(c,1+.05*eio(u/4.6),0,0,560,1080);
 const ex=150,ey=1050,px=640,pr=13,mx=945,mr=pr*(mx-ex)/(px-ex);
 const ca=ap(t,tP+.1,.5);c.save();c.globalAlpha=ca;const g=c.createLinearGradient(ex,0,mx,0);g.addColorStop(0,'rgba(255,200,97,0)');g.addColorStop(1,'rgba(255,200,97,.20)');c.fillStyle=g;c.beginPath();c.moveTo(ex+50,ey);c.lineTo(mx,ey-mr);c.lineTo(mx,ey+mr);c.fill();c.restore();
 line(c,ex+50,ey,mx,ey-mr,'rgba(255,210,130,.75)',1.6,ca);line(c,ex+50,ey,mx,ey+mr,'rgba(255,210,130,.75)',1.6,ca);
 moon(c,mx,ey,mr,.4);
 const hin=back((t-S[4].t0-.1)/.8,1.1);{const im=imgs.hand,sl=(1-hin)*420;c.save();c.translate(px,ey);c.rotate(-.2);c.drawImage(im,-556-sl,-187,620,280);c.restore()}
 const pa=pp(t,tP,.5);c.save();c.translate(px,ey);c.scale(pa,pa);const pg=c.createRadialGradient(-5,-6,2,0,0,pr);pg.addColorStop(0,'#d8ff9e');pg.addColorStop(1,'#3f9a2a');c.fillStyle=pg;c.beginPath();c.arc(0,0,pr,0,7);c.fill();c.restore();
 img(c,'eye',ex,ey,150,ap(t,S[4].t0,.4));
 label(c,px,ey-80,'Pea',ap(t,tP+.15),{size:28,col:'#d8ff9e'});label(c,mx-6,ey-mr-50,'Full Moon',ca,{size:28});
 c.restore();eyebrow(c,'Try it yourself',ap(t,S[4].t0+.2));
 label(c,400,1560,'High',ap(t,tHi,.3),{dot:GRN,size:36});label(c,690,1560,'Low',ap(t,tLo,.3),{dot:GRN,size:36});label(c,540,1625,'covered both times',ap(t,tLo+.25,.35),{size:28,col:'#cfd9e6',w:500})};
// 5-6 FLATTENED DOME (shared world, so the cut between them is invisible)
function dome(c,t,flat){const gy=1420;sky(c,t,gy,0);ground(c,gy);line(c,0,gy,W,gy,'rgba(170,200,240,.4)',2);
 c.save();c.setLineDash([4,12]);c.strokeStyle='rgba(205,220,250,.38)';c.lineWidth=2.5;c.lineCap='round';c.beginPath();c.arc(540,gy,420,Math.PI,2*Math.PI);c.stroke();c.restore();
 const ry=lerp(420,215,flat),rx=lerp(420,450,flat);c.save();c.shadowColor='rgba(127,211,255,.8)';c.shadowBlur=24*flat;c.strokeStyle=CY;c.lineWidth=4;c.beginPath();c.ellipse(540,gy,rx,ry,0,Math.PI,2*Math.PI);c.stroke();c.restore();
 img(c,'person',540,gy,44,1,0,[.5,1]);return{gy,rx,ry}}
sc[5]=(c,t,u)=>{const tF=wt(5,/^flattened/),tB=wt(5,/^brain/),fl=eio((t-tF+.2)/.9);c.save();cam(c,1+.03*eio(u/4.4),0,0,540,1300);const {gy,ry}=dome(c,t,fl);
 if(fl>.03){line(c,540,gy-410,540,gy-ry-18,GOLD,3,fl);line(c,526,gy-ry-32,540,gy-ry-18,GOLD,3,fl);line(c,554,gy-ry-32,540,gy-ry-18,GOLD,3,fl)}
 img(c,'brain',830,800,230,ap(t,tB-.15,.45)*1,Math.sin(t*1.3)*.03);c.restore();
 eyebrow(c,'Idea one',ap(t,S[5].t0+.2),CY);label(c,540,1520,'Your brain pictures the sky as a flat dome',ap(t,tF,.4),{size:30,w:500,col:'#d6e2ee'})};
sc[6]=(c,t,u)=>{const tFar=wt(6,/^far/),tSc=wt(6,/^scales/);c.save();cam(c,1.03+.03*eio(u/3.8),0,0,540,1300);const {gy,rx,ry}=dome(c,t,1);const ox=540,oy=gy-50,ang=.12;
 const za=ap(t,S[6].t0+.15,.4),zy=gy-ry;c.save();c.globalAlpha=za*.85;c.fillStyle='rgba(127,211,255,.16)';c.beginPath();c.moveTo(ox,oy);c.lineTo(540-(oy-zy)*ang,zy);c.lineTo(540+(oy-zy)*ang,zy);c.fill();c.restore();moon(c,540,zy,(oy-zy)*ang,0,1,za);label(c,540,zy-58,'Feels near',za,{size:26,col:CY});
 const ha=ap(t,tFar-.1,.45),th=.42,hx=540-rx*Math.cos(th),hy2=gy-ry*Math.sin(th),dist=Math.hypot(hx-ox,hy2-oy),dx=(hx-ox)/dist,dy=(hy2-oy)/dist,grow=lerp(.82,1,back((t-tSc)/.7,1.2)),rH=dist*ang*grow;
 c.save();c.globalAlpha=ha*.85;c.fillStyle='rgba(255,160,90,.18)';c.beginPath();c.moveTo(ox,oy);c.lineTo(hx-dy*dist*ang,hy2+dx*dist*ang);c.lineTo(hx+dy*dist*ang,hy2-dx*dist*ang);c.fill();c.restore();
 moon(c,hx,hy2,rH,1,1,ha);label(c,hx+10,hy2-rH-36,'Feels far',ha,{size:26,col:'#ffc79a',align:'left'});c.restore();
 eyebrow(c,'Same angle, farther away',ap(t,S[6].t0+.2),CY);label(c,540,1520,'So the brain scales it up',ap(t,tSc,.35),{dot:GOLD,size:34})};
// 7 SIZE CONTRAST
sc[7]=(c,t,u)=>{const hy=1460,tT=wt(7,/^tiny/),tR=wt(7,/^rooftops/),tH=wt(7,/^huge/);c.save();cam(c,1+.05*eio(u/4.1),0,0,540,1300);sky(c,t,hy);moon(c,540,1270,225*(1+.04*sm((t-tH)/.5)),1);
 const rs=back((t-tR+.1)/.6,1.3);c.save();c.translate(0,(1-rs)*160);c.fillStyle='#060b14';for(let i=0;i<9;i++){const x=i*124-20+hash(i)*24,w=96+hash(i*3)*26,h=52+hash(i*5)*30;c.beginPath();c.moveTo(x,hy);c.lineTo(x,hy-h);c.lineTo(x+w/2,hy-h-38);c.lineTo(x+w,hy-h);c.lineTo(x+w,hy);c.fill();c.fillRect(x+w*.7,hy-h-30,12,26);c.strokeStyle='rgba(201,138,90,.35)';c.lineWidth=2;c.beginPath();c.moveTo(x,hy-h);c.lineTo(x+w/2,hy-h-38);c.lineTo(x+w,hy-h);c.stroke()}c.restore();
 for(let i=0;i<8;i++){const e=back((t-tT+.1-i*.05)/.6,1.4),x=40+i*140+hash(i*4)*40,h=120+hash(i)*60;img(c,i%3?'oak':'pine',x,hy+(1-e)*200+4,h*(i%3?.85:.5),1,0,[.5,1])}
 ground(c,hy);c.restore();eyebrow(c,'Idea two',ap(t,S[7].t0+.2),GOLD);label(c,540,1640,'Small things nearby make it look huge',ap(t,tH-.1,.35),{size:30,w:500,col:'#d6e2ee'})};
// 8 THE PROBLEM: empty ocean
function sea(c,t,hy,mx,mr){const g=c.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#14223c');g.addColorStop(1,'#03060c');c.fillStyle=g;c.fillRect(0,hy,W,H-hy);
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<70;i++){const yy=hy+5+Math.pow(i/70,1.7)*600,ww=(mr*.8+i*6)*(.55+.45*Math.sin(t*2.1+i*1.7)),a=.42*(1-i/70);c.fillStyle=`rgba(255,196,140,${a})`;c.beginPath();c.ellipse(mx+Math.sin(t*1.4+i*2.3)*16,yy,ww/2,1.2+i*.05,0,0,7);c.fill()}c.restore();
 for(let i=0;i<12;i++){const yy=hy+18+i*i*4;c.strokeStyle=`rgba(140,175,225,${.10-i*.005})`;c.lineWidth=2;c.beginPath();for(let x=0;x<=W;x+=24)c.lineTo(x,yy+Math.sin(x*.018+t*1.3+i)*2.5);c.stroke()}}
sc[8]=(c,t,u)=>{const hy=1320,tE=wt(8,/^empty/),tC=wt(8,/^closer/),tN=wt(8,/^farther/);c.save();cam(c,1+.04*eio(u/5.4),0,0,540,1200);sky(c,t,hy,1);moon(c,540,hy-110,170,1);sea(c,t,hy,540,170);c.restore();
 eyebrow(c,'But there’s a problem',ap(t,S[8].t0+.2),RED);label(c,540,820,'No trees, no rooftops. Still huge.',ap(t,tE,.35),{size:32,w:600});
 const pa=ap(t,tC-.3,.4);if(pa>0){c.save();c.globalAlpha=pa;c.fillStyle='rgba(5,10,20,.62)';c.beginPath();c.roundRect(150,1470,780,210,24);c.fill();c.restore();
  label(c,190,1515,'Most people say the big Moon looks',pa,{align:'left',size:26,w:500,col:'#c9d5e4'});
  const b1=eo((t-tC)/.7)*.82,b2=eo((t-tN)/.7)*.14;[[1572,b1,GRN,'closer'],[1630,b2,RED,'farther']].forEach(([y,v,col,txt])=>{c.save();c.globalAlpha=pa;c.fillStyle='rgba(255,255,255,.10)';c.fillRect(360,y-4,520,8);c.fillStyle=col;c.fillRect(360,y-4,Math.max(6,520*v),8);c.restore();label(c,190,y,txt,pa,{align:'left',size:30,w:600})});
  label(c,540,1712,'perception surveys (McCready)',pa*.6,{size:22,w:500,col:'#9fb0c4'})}};
// 9 HONEST TWIST
sc[9]=(c,t,u)=>{const tK=wt(9,/^know/),tD=wt(9,/^debate/);c.save();sky(c,t,H,0);c.restore();c.save();cam(c,1+.05*eio(u/5),0,0,540,1050);
 glow(c,540,1040,420,'rgba(255,130,170,A)',.12);img(c,'brain',540,1040,470,1,Math.sin(t*1.1)*.025);
 for(let k=0;k<5;k++){const a=t*.5+k*1.2566,r=290+Math.sin(t*1.7+k)*12,al=ap(t,tD-.5,.7)*.8;label(c,540+Math.cos(a)*r,1040+Math.sin(a)*r*.6,'?',al,{size:54+k*4,w:300,col:k%2?GOLD:CY})}
 c.restore();eyebrow(c,'The honest twist',ap(t,S[9].t0+.2));
 label(c,540,1470,'It’s an illusion: confirmed',ap(t,tK,.35),{dot:GRN,size:34});label(c,540,1545,'Why it happens: still debated',ap(t,tD,.35),{dot:GOLD,size:34});label(c,540,1610,'NASA: the cause isn’t fully understood',ap(t,tD+.3,.4)*.65,{size:24,w:500,col:'#a9b8ca'})};
// 10 PAPER TUBE
sc[10]=(c,t,u)=>{const tT=wt(10,/^tube/),tS=wt(10,/^shrinks/),tL=wt(10,/^look/);c.save();cam(c,1.02,0,0,540,1300);hookWorld(c,t,u,1250,320);c.restore();
 const tu=eo((t-tL+.2)/.9),m=eio((t-tT+.05)/.6);
 if(m<1){c.save();c.globalAlpha=sm((t-tL+.4)/.4)*(1-m);c.translate(lerp(1350,760,tu),lerp(1500,1260,tu));c.rotate(-.42);const g=c.createLinearGradient(0,-95,0,95);g.addColorStop(0,'#a8987a');g.addColorStop(.35,'#f6efdd');g.addColorStop(.7,'#e4d8bc');g.addColorStop(1,'#8f7f62');c.fillStyle=g;c.fillRect(-300,-95,600,190);
  c.strokeStyle='rgba(120,100,70,.35)';c.lineWidth=2;for(let k=-3;k<4;k++){c.beginPath();c.moveTo(-300+k*90,-95);c.lineTo(-240+k*90,95);c.stroke()}c.fillStyle='#1d1810';c.beginPath();c.ellipse(-300,0,36,95,0,0,7);c.fill();c.strokeStyle='#efe5cc';c.lineWidth=7;c.stroke();c.restore()}
 if(m>0){const R=lerp(1000,270,m);c.save();c.fillStyle=`rgba(3,5,9,${.98*m})`;c.beginPath();c.rect(0,0,W,H);c.moveTo(540+R,1250);c.arc(540,1250,R,0,7,true);c.fill('evenodd');
  c.strokeStyle=`rgba(232,220,192,${m})`;c.lineWidth=30;c.beginPath();c.arc(540,1250,R+14,0,7);c.stroke();c.strokeStyle=`rgba(120,100,70,${.5*m})`;c.lineWidth=2;for(let k=0;k<3;k++){c.beginPath();c.arc(540,1250,R+4+k*8,0,7);c.stroke()}c.restore();
  if(m>.4){c.save();c.beginPath();c.arc(540,1250,R,0,7);c.clip();c.globalAlpha=sm((m-.4)/.4);sky(c,t,H,0);moon(c,540,1250,lerp(320,140,eio((t-tS)/.9)),.9);c.restore()}}
 eyebrow(c,'Try it tonight',ap(t,S[10].t0+.2),GRN);label(c,540,1660,'Hide the horizon, and it shrinks',ap(t,tS,.4),{dot:GOLD,size:34})};
// 11 CALLBACK
sc[11]=(c,t,u)=>{const tE=wt(11,/^eyes/),tB=wt(11,/^brain/),tBig=wt(11,/^big/);c.save();cam(c,1.02+.04*eio(u/3.4),0,0,540,1300);const br=1+.10*eio((t-tBig)/.6);hookWorld(c,t,u,1250,315*(t>tB?br:1));c.restore();
 img(c,'eye',290,800,170,ap(t,tE-.1,.35));img(c,'brain',800,800,190,ap(t,tB-.1,.35),Math.sin(t*1.2)*.03);
 label(c,290,900,'sees 0.5°',ap(t,tE+.2,.35),{size:28,col:'#bfe6ff'});label(c,800,920,'decides the size',ap(t,tB+.2,.35),{size:28,col:'#ffc2d2'})};
// 12 END CARD: wordmark sting, then settle into the exact hook framing for a seamless loop
sc[12]=(c,t,u)=>{const t0=S[12].t0,set=eio((t-(T-1.9))/1.9);c.save();const z=lerp(1.02+.04,1+.06*eio(.02/5.6),set);cam(c,z,0,0,540,1300);
 const mY=lerp(1250,lerp(1340,1250,eio(.02/5.5)),set),mR=lerp(330,330,set);hookWorld(c,t,u,mY,mR,lerp(0,-.3*sm(.02/5.5),set));
 for(let k=0;k<2;k++){const p=((u*.3+k/2)%1);c.strokeStyle=`rgba(255,200,97,${.28*(1-p)*(1-set)})`;c.lineWidth=2.5;c.beginPath();c.arc(540,mY,mR+14+p*230,0,7);c.stroke()}c.restore();
 const a=ap(t,t0+.35,.6)*(1-ap(t,T-1.1,.45));if(a>.01){const rw=360*eo((t-t0-.35)/.8);c.save();c.globalAlpha=a;c.fillStyle=GOLD;c.fillRect(540-rw/2,1534,rw,2.5);c.textAlign='center';c.textBaseline='middle';c.font=F(700,48);c.letterSpacing=`${lerp(20,11,eo((t-t0-.35)/1.4))}px`;c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=18;c.fillStyle='#f6f8fb';c.fillText('HIDDEN SCIENCE',546,1592);
  c.font=F(500,26);c.letterSpacing='1px';c.globalAlpha=a*ap(t,t0+.8,.6)*.85;c.fillStyle='#c9d5e3';c.fillText('the science behind everyday things',540,1648);c.restore()}};

TRANS=['', 'push','whip','push','cross','whip','match','push','match','push','cross','match','match'];
BAKE=()=>{bakeMoonTint();bakeCity()};
