/* editorial9.js - tk-reel: the monochrome editorial look (yk-reel's approved Kubernetes style) for the 9:16 x-reel engine.
   Load after core.js and pro.js, before scenes.js (reel.html/cover.html do). Units are the reel's 1080x1920.
   Compat layer: the 9:16 engine has no txt/rr/tw/MONO/st/se, so they are defined here if missing; JetBrains Mono is loaded from
   window.FONTS_JBM (embed_assets.py fonts writes it) before boot(); captions use white key words (window.CAP_KEY) instead of gold;
   window.SHAKE=0 and the default POSTCFG (no bloom halo, no lens dirt, no warm grade, SAT:0 = true black and white) give the still, clean finish.
   Do not load kit3d/cards3d.js with this kit (both define card()). Same helpers as yk-reel's editorial.js:
   kick h1 p1 mono beats | stageA card drawRect | path bz hair dot | glyphUser chapterK camZ zoomAt | codeMono | ea TQ countTo.
   Portrait layout tips: headline block top third (y 260-420, size 88-110), the diagram in the middle third, captions sit at y=330 in the
   engine, so put headlines at y >= 470 or move captions; type sizes x1.3 vs 16:9 (read on a phone). */
(function(){const w=window;
 if(typeof w.rr!=='function')w.rr=(c,x,y,ww,h,r)=>{c.beginPath();c.roundRect(x,y,ww,h,r)};
 if(typeof w.tw!=='function')w.tw=(c,s,font)=>{c.save();c.font=font;const v=c.measureText(s).width;c.restore();return v};
 if(typeof w.MONO!=='function')w.MONO=(wt,s)=>`${wt} ${s}px JBM, ui-monospace, monospace`;
 if(typeof w.txt!=='function')w.txt=(c,s,x,y,o={})=>{const al=o.al??1;if(al<=.01)return;c.save();c.globalAlpha*=al;c.font=o.font||F(o.w||600,o.size||32);c.letterSpacing=(o.ls||0)+'px';c.textAlign=o.align||'left';c.textBaseline=o.base||'middle';
  if(o.shadow!==false){c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=o.blur??14}c.fillStyle=o.col||'#fff';c.fillText(s,x,y);c.restore()};
 if(typeof w.st!=='function')w.st=si=>S[si].t0;
 if(typeof w.se!=='function')w.se=si=>S[si].t1;
 w.SHAKE=w.SHAKE??0;w.CAP_KEY=w.CAP_KEY||'#ffffff';
 try{POSTCFG=()=>({BLM:.12,CA:0,R:0,WARM:0,DIRT:0,SAT:0})}catch(e){}   // clean monochrome finish by default; scenes may override
 const J=w.FONTS_JBM||[],b0=w.boot;if(J.length&&b0)w.boot=()=>Promise.all(J.map(([wt,u])=>new FontFace('JBM',`url(${u})`,{weight:wt}).load().then(f=>document.fonts.add(f)))).then(()=>b0()).catch(()=>b0());
})();
window.SHAKE=0;window.GRAIN_A=.03;
const WH='#ffffff',G1='rgba(255,255,255,.74)',G2='rgba(255,255,255,.5)',G3='rgba(255,255,255,.32)',G4='rgba(255,255,255,.16)',G5='rgba(255,255,255,.07)';
const ea=(t,t0,d=.5)=>eo(cl((t-t0)/d,0,1));
const TQ=t=>Math.round(t*(window.FPS||30))/(window.FPS||30);
// ---------- type ----------
function kick(c,s,x,y,a,o={}){if(a<=.01)return;txt(c,s.toUpperCase(),x,y,{font:MONO(500,o.size||18),col:o.col||G2,ls:2.4,al:a,align:o.align||'left',shadow:false})}
function h1(c,s,x,y,a,o={}){if(a<=.01)return;c.save();c.globalAlpha*=a;c.translate(0,(1-a)*16);txt(c,s,x,y,{font:F(600,o.size||76),col:o.col||WH,align:o.align||'left',ls:-(o.size||76)*.034,shadow:false});c.restore()}
function p1(c,s,x,y,a,o={}){if(a<=.01)return;c.save();c.globalAlpha*=a;c.translate(0,(1-a)*10);txt(c,s,x,y,{font:F(400,o.size||30),col:o.col||G2,align:o.align||'left',ls:-.2,shadow:false});c.restore()}
function mono(c,s,x,y,a,o={}){if(a<=.01)return;txt(c,s,x,y,{font:MONO(o.w||500,o.size||20),col:o.col||G1,align:o.align||'left',al:a,ls:o.ls||0,shadow:false})}
// headline block that swaps per beat: list of [t, head, sub]
function beats(c,t,list,o={}){let k=-1;list.forEach((b,i)=>{if(t>=b[0]-.05)k=i});if(k<0)return;const [t0,hd,sb]=list[k],a=ea(t,t0-.05,.45),out=k+1<list.length?1-ea(t,list[k+1][0]-.3,.25):1;
 h1(c,hd,o.x??136,o.y??190,a*out,{size:o.size||68});if(sb)p1(c,sb,(o.x??136)+4,(o.y??190)+66,ea(t,t0+.12,.45)*out)}
// ---------- surfaces ----------
function stageA(c,t,o={}){c.fillStyle='#000';c.fillRect(-300,-300,W+600,H+600);
 const g=c.createRadialGradient(o.lx??620,o.ly??-220,0,o.lx??620,o.ly??-220,1500);g.addColorStop(0,'rgba(255,255,255,.06)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-300,-300,W+600,H+600);
 const da=o.dots??1;if(da>0){c.save();c.fillStyle=`rgba(255,255,255,${.065*da})`;for(let x=-280;x<W+300;x+=40)for(let y=-280;y<H+300;y+=40)c.fillRect(x-.75,y-.75,1.5,1.5);c.restore()}}
function card(c,x,y,w,h,o={}){const a=o.a??1;if(a<=.01)return;c.save();c.globalAlpha*=a;rr(c,x,y,w,h,o.r??14);const dead=o.dead||0,hi=o.hi||0;
 const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,`rgba(255,255,255,${lerp(.06,.012,dead)+.05*hi})`);g.addColorStop(1,'rgba(255,255,255,.006)');c.fillStyle=g;c.fill();
 c.strokeStyle=`rgba(255,255,255,${lerp(.3,.18,dead)+.4*hi})`;c.lineWidth=1.5;if(dead>.5)c.setLineDash([6,6]);c.stroke();c.restore()}
// stroke a rounded rect progressively (draw-on)
function drawRect(c,x,y,w,h,r,p,col=G4,dash){if(p<=0)return;const per=2*(w+h);c.save();c.strokeStyle=col;c.lineWidth=1.5;c.setLineDash(dash?[...dash]:[per*p,per]);if(dash){c.setLineDash(dash);c.lineDashOffset=0}
 if(dash){c.beginPath();c.rect(x-2,y-2,(w+4)*Math.min(1,p*1.0001),h+4);c.clip()}rr(c,x,y,w,h,r);c.stroke();c.restore()}
function path(c,x1,y1,cx1,cy1,cx2,cy2,x2,y2,p,a=1,o={}){if(p<=0||a<=0)return;c.save();c.globalAlpha*=a;c.strokeStyle=o.col||G1;c.lineWidth=o.lw||1.5;c.setLineDash(o.dash||[3,6]);c.beginPath();
 const n=60;for(let i=0;i<=n*cl(p,0,1);i++){const u=i/n,v=1-u,px=v*v*v*x1+3*v*v*u*cx1+3*v*u*u*cx2+u*u*u*x2,py=v*v*v*y1+3*v*v*u*cy1+3*v*u*u*cy2+u*u*u*y2;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();c.restore()}
const bz=(u,a,b,cc,d)=>{const v=1-u;return v*v*v*a+3*v*v*u*b+3*v*u*u*cc+u*u*u*d};
function hair(c,x1,y1,x2,y2,a=1,col=G4,lw=1.5,dash){if(a<=.01)return;c.save();c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}   // own stroke: core.js line() sets alpha absolutely
function dot(c,x,y,r,a,col=WH){if(a<=.01)return;c.save();c.globalAlpha*=a;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore()}
// laptop (user) glyph
function glyphUser(c,x,y,a){if(a<=.01)return;c.save();c.globalAlpha*=a;c.strokeStyle=G1;c.lineWidth=1.5;rr(c,x-46,y-34,92,58,6);c.stroke();c.beginPath();c.moveTo(x-62,y+32);c.lineTo(x+62,y+32);c.stroke();c.restore();mono(c,'users',x,y+64,a,{align:'center',size:16,col:G2})}
function chapterK(c,t,n,title,t0){kick(c,String(n).padStart(2,'0')+'  —  '+title,140,96,ea(t,t0,.5))}
// slow camera: zoom z around focus (fx,fy); world drawn inside
function camZ(c,z,fx=W/2,fy=H/2){c.translate(W/2,H/2);c.scale(z,z);c.translate(-fx,-fy)}
function zoomAt(c,z,px=W/2,py=H/2,dy=0){c.translate(px,py+dy);c.scale(z,z);c.translate(-px,-py)}
function codeMono(c,x,y,lines,shown,hl){const fs=26,lh=42;let n=0;c.save();c.textBaseline='middle';c.font=MONO(500,fs);
 lines.forEach((ln,i)=>{const yy=y+i*lh;if(hl[i]>0){c.fillStyle=`rgba(255,255,255,${.92*hl[i]})`;rr(c,x-18,yy-lh/2+4,540,lh-8,6);c.fill()}
  c.fillStyle=G4;c.textAlign='right';c.fillText(String(i+1),x-36,yy);c.textAlign='left';const k=ln.indexOf(':'),parts=k>=0?[[ln.slice(0,k+1),G2],[ln.slice(k+1),WH]]:[[ln,WH]];let cx=x;
  for(const [s,col] of parts){if(n>=shown)break;const v=s.slice(0,Math.max(0,shown-n));c.fillStyle=hl[i]>.5?'#000':col;c.fillText(v,cx,yy);cx+=c.measureText(v).width;n+=s.length}n+=1});c.restore()}
// counting number that motion blur cannot smear: value at frame-quantised time
const countTo=(t,t0,d,v)=>Math.round(v*ea(TQ(t),t0,d));
