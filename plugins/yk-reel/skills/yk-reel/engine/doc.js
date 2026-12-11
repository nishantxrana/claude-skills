/* Long-form 16:9 documentary engine (fork of x-reel core.js + pro.js for 1920x1080, scenes not tied 1:1 to sentences).
   Load: data.js, fonts.js, img_*.js, icons.js, three_classic.js, doc.js, scenes.js, boot().
   scenes.js fills SCN=[{s:sentenceIndex, w:/word/ (optional: start at that word), f:(c,t,u)=>{}, tr:'push'|'whip'|'cross'|'match'|'cut'}], POSTCFG, BAKE. */
const W=1920,H=1080,TL=window.TL,S=TL.sents,N=S.length,T=TL.total;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
// output size: scenes draw in 1920x1080 units; set window.OUTW=2560 before doc.js for 2560x1440 (1440p)
const OW=window.OUTW||W,OH=Math.round(OW*H/W);cv.width=OW;cv.height=OH;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const ACC=mk(OW,OH);
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.min(b,Math.max(a,x)),sm=x=>{x=cl(x,0,1);return x*x*(3-2*x)},eo=x=>1-Math.pow(1-cl(x,0,1),3),ei=x=>Math.pow(cl(x,0,1),3),eio=x=>{x=cl(x,0,1);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=(x,s=1.5)=>{if(x<=0)return 0;if(x>=1)return 1;const c3=s+1;return 1+c3*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const F=(w,s,fam='Inter')=>`${w} ${s}px ${fam}`,MONO=(w,s)=>`${w} ${s}px JBM`;
const words=[];S.forEach((s,i)=>s.words.forEach(w=>words.push({...w,si:i})));
const wt=(si,re,k=0)=>{const ws=words.filter(x=>x.si===si&&re.test(x.w));return ws[k]?ws[k].a:S[si].t0};
const st=si=>S[si].t0,se=si=>S[si].t1;
const siAt=t=>{let k=0;for(let i=0;i<N;i++)if(t>=S[i].t0-.05)k=i;return k};
const ap=(t,t0,d=.4)=>sm((t-t0)/d),pp=(t,t0,d=.55)=>back((t-t0)/d);
// palette: Terraform purple hero, amber for emphasis, plan colours green/amber/red, cool cyan for data/signals
const PUR='#8f5cff',PUR2='#5c4ee5',GOLD='#ffc861',CY='#7fd3ff',RED='#ff6b5b',GRN='#5ee39b',INK='#e9eff7',DIM='rgba(233,239,247,.55)';
const spr=(x,f=1.8,z=.4)=>{if(x<=0)return 0;const w=2*Math.PI*f,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*x)*(Math.cos(wd*x)+z*w/wd*Math.sin(wd*x))};
const vn=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hash(i*.71+3.1),hash((i+1)*.71+3.1),u)*2-1};
const fbm=(x,s=0)=>vn(x+s*17.3)*.6+vn(x*2.1+s*5.1)*.3+vn(x*4.3+s*9.7)*.1;
const ring=(t,t0,d=.9)=>{const a=(t-t0)/d;return a>0&&a<1?a:0};
const fmtN=n=>Math.round(n).toLocaleString('en-US');

/* ---------- assets ---------- */
const imgs={};const loadImg=(k,src)=>new Promise((r,j)=>{const im=new Image();im.onload=()=>{imgs[k]=im;r()};im.onerror=()=>j('img '+k);im.src=src});
const svgURL=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
let SCN=[],BAKE=null,POSTCFG=()=>({}),TNOW=0;
const GRAIN=[0,1,2].map(s=>{const c=mk(384,384),g=c.getContext('2d'),id=g.createImageData(384,384);for(let i=0;i<id.data.length;i+=4){const v=128+(hash(i*.37+s*911)-.5)*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}g.putImageData(id,0,0);return c});

/* ---------- drawing helpers ---------- */
function glow(c,x,y,r,col,a){if(a<=0)return;const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A',0));c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function line(c,x1,y1,x2,y2,col,lw=2.5,al=1,dash){if(al<=0)return;c.save();c.globalAlpha*=al;c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
function img(c,k,x,y,w,al=1,rot=0,anchor=[.5,.5]){const im=imgs[k];if(!im||al<=.01)return;const h=w*im.height/im.width;c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(rot);c.drawImage(im,-w*anchor[0],-h*anchor[1],w,h);c.restore()}
function cam(c,z,ox=0,oy=0,cx=960,cy=540){c.translate(cx+ox,cy+oy);c.scale(z,z);c.translate(-cx,-cy)}
function txt(c,s,x,y,o={}){const al=o.al??1;if(al<=.01)return;c.save();c.globalAlpha*=al;c.font=o.font||F(o.w||600,o.size||32,o.fam);c.letterSpacing=(o.ls||0)+'px';c.textAlign=o.align||'left';c.textBaseline=o.base||'middle';
 if(o.shadow!==false){c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=o.blur??14}c.fillStyle=o.col||INK;c.fillText(s,x,y);c.restore()}
function tw(c,s,font){c.save();c.font=font;const w=c.measureText(s).width;c.restore();return w}
function softShadow(c,x,y,w,h,a=.5){const g=c.createRadialGradient(x,y,1,x,y,w/2);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');c.save();c.translate(x,y);c.scale(1,h/w);c.translate(-x,-y);c.fillStyle=g;c.fillRect(x-w/2,y-w/2,w,w);c.restore()}
// documentary background: deep charcoal-navy, soft key light, faint blueprint grid, drifting dust
function bg(c,t,o={}){const kx=o.kx??620,ky=o.ky??300,tint=o.tint||'#1b1a3a';
 const g=c.createRadialGradient(kx,ky,40,kx,ky,1500);g.addColorStop(0,tint);g.addColorStop(.45,'#0c0f1f');g.addColorStop(1,'#04050b');c.fillStyle=g;c.fillRect(-200,-200,W+400,H+400);
 if(o.grid!==false){c.save();c.globalAlpha=o.grid??.05;c.strokeStyle='#9fb6ff';c.lineWidth=1;const s=64,ox=(t*(o.gv??4))%s;c.beginPath();for(let x=-s-200;x<W+200;x+=s){c.moveTo(x+ox,-200);c.lineTo(x+ox,H+200)}for(let y=-200;y<H+200;y+=s){c.moveTo(-200,y);c.lineTo(W+200,y)}c.stroke();c.restore()}
 dust(c,t,o.dust??40)}
function dust(c,t,n=40,col='190,205,255'){for(let i=0;i<n;i++){const x=((hash(i*3.1)*(W+200)+t*(5+hash(i*9.3)*10))%(W+200))-100,y=((hash(i*5.7)*(H+200))-t*(3+hash(i*9.3)*8)+(H+200)*5)%(H+200)-100,a=.05+.16*(.5+.5*Math.sin(t*1.1+i));c.fillStyle=`rgba(${col},${a})`;c.beginPath();c.arc(x,y,.8+hash(i*9.3)*1.8,0,7);c.fill()}}
function vignetteTop(c,a=.5){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.25,'rgba(0,0,0,0)');g.addColorStop(.75,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a})`);c.fillStyle=g;c.fillRect(-100,-100,W+200,H+200)}
function bokeh(c,t,n=9,col='160,180,255',a0=.05,seed=0){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const r=30+hash(i*3.7+seed)*80,sp=14+hash(i*5.1+seed)*26;
 const x=((hash(i*1.9+seed)*(W+400)+t*sp)%(W+400))-200,y=((hash(i*2.9+seed)*(H+400)-t*sp*.4+(H+400)*4)%(H+400))-200,a=a0*(.5+.5*Math.sin(t*.7+i));
 const g=c.createRadialGradient(x,y,r*.55,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.85,`rgba(${col},${a*1.25})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.restore()}
// photo with Ken Burns (cover-fit, zoom z, pan px/py in -1..1), graded darker for doc look
function photo(c,k,z=1.05,px=0,py=0,o={}){const im=imgs[k];if(!im)return;const s=Math.max(W/im.width,H/im.height)*z,w=im.width*s,h=im.height*s;
 c.save();if(o.blur)c.filter=`blur(${o.blur}px) brightness(${o.br??.8}) saturate(${o.sat??.9})`;else c.filter=`brightness(${o.br??.8}) saturate(${o.sat??.9}) contrast(${o.con??1.05})`;
 c.drawImage(im,(W-w)/2+px*(w-W)/2,(H-h)/2+py*(h-H)/2,w,h);c.restore();
 const g=c.createRadialGradient(W/2,H/2,300,W/2,H/2,1250);g.addColorStop(0,'rgba(4,5,12,0)');g.addColorStop(1,`rgba(4,5,12,${o.vig??.75})`);c.fillStyle=g;c.fillRect(-100,-100,W+200,H+200)}

/* ---------- type: section titles, labels, kinetic words ---------- */
// lower-left documentary chapter title: number, gold rule, title (springs in, holds, eases out)
function chapterTitle(c,t,t0,num,title,dur=4.2){const a=t-t0;if(a<0||a>dur)return;const inn=cl(a/.6,0,1),out=1-sm((a-(dur-.6))/.6),al=Math.min(sm(inn*1.4),out);
 c.save();c.globalAlpha=al;const x=110,y=880;const k=back(inn,1.3);
 txt(c,String(num).padStart(2,'0'),x,y-62,{font:MONO(500,30),col:PUR,ls:4,al:1});
 c.fillStyle=GOLD;c.fillRect(x,y-30,lerp(0,90,eo(a/.8)),3);
 c.save();c.beginPath();c.rect(x-10,y-20,1400,90);c.clip();txt(c,title,x+(1-k)*-60,y+20,{font:F(700,58),ls:-.5});c.restore();c.restore()}
function eyebrow(c,text,al,x=110,y=110,col=GOLD){if(al<=.01)return;const k=back(cl(al,0,1),1.5);c.save();c.globalAlpha*=al;c.translate((1-k)*-30,0);c.fillStyle=col;c.fillRect(x,y-2,lerp(0,36,eo(al)),3);
 txt(c,text.toUpperCase(),x+52,y,{font:F(600,24),ls:3,col:'rgba(214,226,240,.92)'});c.restore()}
function label(c,x,y,text,al=1,o={}){if(al<=.01)return;const k=back(cl(al,0,1),1.8);c.save();c.translate(0,(1-k)*18);
 if(o.dot){const w=tw(c,text,F(o.w||600,o.size||34));const dx=o.align==='left'?x:o.align==='right'?x-w:x-w/2;c.save();c.globalAlpha*=cl(al*1.3,0,1);c.fillStyle=o.dot;c.beginPath();c.arc(dx-20,y+1,7,0,7);c.fill();c.restore()}
 txt(c,text,x,y,{size:o.size||34,w:o.w||600,align:o.align||'center',col:o.col||INK,al:cl(al*1.3,0,1)});c.restore()}
// big kinetic line: words rise in one by one with blur-free spring; key words in colour
function kinetic(c,t,t0,parts,x,y,o={}){const size=o.size||96,font=F(o.w||800,size);let cx=x;const gap=size*.28,ws=parts.map(p=>tw(c,p[0],font));const tot=ws.reduce((a,b)=>a+b,0)+gap*(parts.length-1);if(o.align!=='left')cx=x-tot/2;
 parts.forEach((p,i)=>{const a=t-(t0+(p[2]??i*(o.step||.12)));if(a<=0){cx+=ws[i]+gap;return}const k=spr(a,1.6,.55);c.save();c.globalAlpha*=cl(a/.25,0,1)*(o.al??1);c.translate(cx,y+(1-k)*size*.45);
  txt(c,p[0],0,0,{font,col:p[1]||INK,ls:o.ls??-1.5,blur:24});c.restore();cx+=ws[i]+gap})}
// callout with leader line
function callout(c,t,t0,ax,ay,lx,ly,text,o={}){const a=t-t0;if(a<=0)return;const out=o.out?1-ap(t,o.out,.3):1;if(out<=.01)return;
 const col=o.col||INK,dc=o.dot||col,sz=o.size||28,side=lx>=ax?1:-1;c.save();c.globalAlpha*=out;
 const pd=spr(a,1.7,.45);c.fillStyle=dc;c.shadowColor=dc;c.shadowBlur=14;c.beginPath();c.arc(ax,ay,Math.max(0,6*pd),0,7);c.fill();c.shadowBlur=0;
 const pr=ring(t,t0,.9);if(pr){c.strokeStyle=dc;c.globalAlpha=out*.6*(1-pr);c.lineWidth=2.5;c.beginPath();c.arc(ax,ay,8+30*eo(pr),0,7);c.stroke();c.globalAlpha=out}
 const L1=eo((a-.1)/.35);if(L1>0){c.strokeStyle='rgba(233,239,247,.7)';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(ax,ay);c.lineTo(lerp(ax,lx,L1),lerp(ay,ly,L1));c.stroke()}
 const L2=eo((a-.38)/.3);c.font=F(o.w||600,sz);const tww=c.measureText(text).width+10;
 if(L2>0){c.beginPath();c.moveTo(lx,ly);c.lineTo(lx+side*(tww+18)*L2,ly);c.stroke();
  const L3=eo((a-.45)/.4);c.save();c.beginPath();c.rect(side>0?lx:lx-(tww+30)*L3,ly-sz*1.6,(tww+30)*L3,sz*1.5);c.clip();
  c.fillStyle=col;c.textBaseline='alphabetic';c.textAlign=side>0?'left':'right';c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=14;c.fillText(text,lx+side*(12-(1-L3)*20),ly-12);c.restore()}
 c.restore()}

/* ---------- UI components: glass panel, code editor, terminal, icons, nodes, arrows ---------- */
function panel(c,x,y,w,h,o={}){const al0=o.al??1;if(al0<=.01)return;c.save();c.globalAlpha*=al0;const al=c.globalAlpha;
 c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=60;c.shadowOffsetY=24;rr(c,x,y,w,h,o.r??18);c.fillStyle=o.fill||'rgba(14,16,30,.92)';c.fill();c.restore();
 const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'rgba(255,255,255,.06)');g.addColorStop(1,'rgba(255,255,255,0)');rr(c,x,y,w,h,o.r??18);c.fillStyle=g;c.fill();
 c.strokeStyle=o.stroke||'rgba(160,170,255,.22)';c.lineWidth=1.5;rr(c,x+.5,y+.5,w-1,h-1,o.r??18);c.stroke();
 if(o.bar!==false){const bh=o.bh||52;c.fillStyle='rgba(255,255,255,.035)';c.beginPath();c.roundRect(x,y,w,bh,[o.r??18,o.r??18,0,0]);c.fill();c.fillStyle='rgba(255,255,255,.08)';c.fillRect(x,y+bh,w,1);
  ['#ff5f57','#febc2e','#28c840'].forEach((cc,i)=>{c.fillStyle=cc;c.globalAlpha=al*.85;c.beginPath();c.arc(x+28+i*24,y+bh/2,7,0,7);c.fill()});c.globalAlpha=al;
  if(o.title)txt(c,o.title,x+w/2,y+bh/2+1,{font:MONO(500,22),col:'rgba(220,226,255,.7)',align:'center',shadow:false});
  if(o.tabs){let tx=x+120;o.tabs.forEach((tb,i)=>{const on=i===(o.tab||0),ww=tw(c,tb,MONO(500,21))+40;c.fillStyle=on?'rgba(143,92,255,.18)':'rgba(255,255,255,0)';c.beginPath();c.roundRect(tx,y+8,ww,bh-8,[10,10,0,0]);c.fill();if(on){c.fillStyle=PUR;c.fillRect(tx,y+bh-2,ww,2)}
   txt(c,tb,tx+20,y+bh/2+4,{font:MONO(500,21),col:on?INK:'rgba(220,226,255,.45)',shadow:false});tx+=ww+6})}}
 c.restore()}
// HCL / shell syntax highlighter -> [[text,colour],...] per line
const HC={kw:'#c792ff',str:'#a5e88a',num:'#ffb86b',com:'#6b7394',type:'#7fd3ff',attr:'#e9eff7',pun:'#8c93b8',ref:'#ffd479',bool:'#ff8fa3'};
function hcl(line){const out=[];let m;const re=/(#.*$|\/\/.*$)|("(?:[^"\\]|\\.)*")|\b(resource|data|provider|terraform|variable|output|locals|module|required_providers|backend|for_each|count|import|lifecycle)\b|\b(true|false|null)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_][\w-]*(?:\.[\w\-\[\]*"]+)+)|([A-Za-z_][\w-]*)(?=\s*=)|([{}\[\]=(),])/g;let i=0;
 while((m=re.exec(line))){if(m.index>i)out.push([line.slice(i,m.index),HC.attr]);const s=m[0];out.push([s,m[1]?HC.com:m[2]?HC.str:m[3]?HC.kw:m[4]?HC.bool:m[5]?HC.num:m[6]?HC.ref:m[7]?HC.attr:HC.pun]);i=m.index+s.length}
 if(i<line.length)out.push([line.slice(i),HC.attr]);
 // block labels after resource/data/module keywords: first quoted string = type colour
 let seenKw=false,q=0;out.forEach(p=>{if(p[1]===HC.kw)seenKw=true;else if(seenKw&&p[1]===HC.str){q++;if(q===1)p[1]=HC.type;else if(q===2)p[1]='#ffd479'}});return out}
// code editor: lines (strings), shown = number of characters revealed (Infinity = all), hl = {line: alpha} highlight bars, cursor
function code(c,x,y,lines,o={}){const fs=o.size||26,lh=fs*1.62,shown=o.shown??1e9,font=MONO(o.w||500,fs);let n=0;c.save();c.font=font;c.textBaseline='middle';
 const cw=c.measureText('M').width;let cur=null;const BA0=c.globalAlpha;
 lines.forEach((ln,li)=>{const ly=y+li*lh;const ha=o.hl?(o.hl[li]||0):0;
  if(ha>0){c.fillStyle=`rgba(143,92,255,${.16*ha})`;c.fillRect(x-24,ly-lh/2,o.hw||1100,lh);c.fillStyle=`rgba(143,92,255,${.9*ha})`;c.fillRect(x-24,ly-lh/2,4,lh)}
  const dim=o.dim?(o.dim[li]??1):1;
  if(o.nums!==false){c.globalAlpha=BA0;c.fillStyle=`rgba(140,147,184,${.45*dim})`;c.textAlign='right';c.fillText(String(li+1),x-40,ly);c.textAlign='left'}
  let cx=x;for(const [s,col] of (o.lang==='sh'?shl(ln):o.lang==='json'?jsl(ln):o.lang==='plain'?[[ln,INK]]:hcl(ln))){if(n>=shown)break;const vis=s.slice(0,Math.max(0,shown-n));c.globalAlpha=BA0*dim;c.fillStyle=col;c.fillText(vis,cx,ly);cx+=c.measureText(vis).width;n+=s.length;if(n>=shown){cur=[cx,ly];break}}
  if(n<shown){n+=1;cur=[cx,ly]}});
 c.globalAlpha=BA0;if(o.cursor!==false&&cur&&(Math.floor((TNOW)*2.2)%2===0||shown<n+1e8&&o.typing)){c.fillStyle=PUR;c.fillRect(cur[0]+2,cur[1]-fs*.62,3,fs*1.24)}
 c.restore();return {lh,cw}}
function shl(ln){if(ln.startsWith('$ '))return [['$ ',GRN],[ln.slice(2),INK]];if(/^\s*\+/.test(ln))return [[ln,GRN]];if(/^\s*~/.test(ln))return [[ln,GOLD]];if(/^\s*-/.test(ln))return [[ln,RED]];
 if(/^(Error|│ Error)/.test(ln))return [[ln,RED]];if(/^(Apply complete|Terraform has been|No changes|Plan:)/.test(ln))return [[ln,/Plan:/.test(ln)?INK:GRN]];if(/^#/.test(ln))return [[ln,HC.com]];return [[ln,'rgba(220,226,255,.82)']]}
function jsl(ln){const out=[];const re=/("(?:[^"\\]|\\.)*")(\s*:)?|([{}\[\],])|(\d+)/g;let m,i=0;while((m=re.exec(ln))){if(m.index>i)out.push([ln.slice(i,m.index),INK]);out.push([m[0],m[1]?(m[2]?CY:HC.str):m[3]?HC.pun:HC.num]);i=m.index+m[0].length}if(i<ln.length)out.push([ln.slice(i),INK]);return out}
// typed reveal: number of chars typed of `s` starting at t0 at cps chars/s
const typed=(t,t0,cps=28)=>Math.max(0,Math.floor((t-t0)*cps));
// terminal: list of [text, tAppear] (shell coloured); scrolls to keep the last maxL lines; first command line can be typed via o.type=[lineIndex,t0,cps]
function terminal(c,x,y,w,h,t,rows,o={}){panel(c,x,y,w,h,{title:o.title||'zsh — terraform',al:o.al});const fs=o.size||24,lh=fs*1.55;
 const vis=rows.filter(r=>t>=r[1]);const maxL=Math.floor((h-90)/lh);const off=Math.max(0,vis.length-maxL);c.save();c.globalAlpha*=(o.al??1);c.beginPath();c.rect(x,y+54,w,h-60);c.clip();
 vis.slice(off).forEach((r,i)=>{let s=r[0];if(r[2])s=s.slice(0,typed(t,r[1],r[2]));const ly=y+90+i*lh;let cx=x+36;c.font=MONO(500,fs);c.textBaseline='middle';
  for(const [p,col] of shl(s)){c.fillStyle=col;c.fillText(p,cx,ly);cx+=c.measureText(p).width}
  if(i===vis.length-off-1&&Math.floor(t*2.2)%2===0){c.fillStyle=INK;c.fillRect(cx+4,ly-fs*.55,fs*.55,fs*1.1)}});c.restore()}
// brand / tech icons (devicon SVGs rasterised at 512 px)
function icon(c,k,x,y,s,al=1,o={}){const im=imgs['i_'+k];if(!im||al<=.01)return;c.save();c.globalAlpha*=al;if(o.glow)glow(c,x,y,s*1.1,o.glow,.35*al);
 if(o.tile){c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=30;c.shadowOffsetY=12;rr(c,x-s*.75,y-s*.75,s*1.5,s*1.5,s*.3);c.fillStyle=o.tile===true?'rgba(245,247,255,.96)':o.tile;c.fill();c.restore()}
 const ar=im.width/im.height,w=ar>=1?s:s*ar,h=ar>=1?s/ar:s;c.drawImage(im,x-w/2,y-h/2,w,h);c.restore()}
// node: rounded box with an icon/glyph and a title, springs in at t0
function node(c,t,t0,x,y,w,h,title,o={}){const a=t-t0;if(a<=0)return;const k=spr(a,1.6,.5),al0=cl(a/.25,0,1)*(o.al??1);if(al0<=.01)return;c.save();c.globalAlpha*=al0;const al=c.globalAlpha;c.translate(x,y);c.scale(lerp(.85,1,k),lerp(.85,1,k));
 const col=o.col||PUR;if(o.lit)glow(c,0,0,w*.9,o.litCol||'rgba(143,92,255,A)',.35*o.lit);
 c.save();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=36;c.shadowOffsetY=14;rr(c,-w/2,-h/2,w,h,16);c.fillStyle=o.fill||'rgba(20,22,40,.95)';c.fill();c.restore();
 const g=c.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'rgba(255,255,255,.07)');g.addColorStop(1,'rgba(255,255,255,0)');rr(c,-w/2,-h/2,w,h,16);c.fillStyle=g;c.fill();
 c.lineWidth=2;c.strokeStyle=o.stroke||col;c.globalAlpha*=.85;rr(c,-w/2+1,-h/2+1,w-2,h-2,15);c.stroke();c.globalAlpha=al;
 if(o.icon)icon(c,o.icon,o.ix??0,o.iy??-h*.12,o.is||h*.42,1);if(o.glyph)o.glyph(c,0,o.iy??-h*.12,h*.42);
 if(title)txt(c,title,0,o.ty??h*.3,{font:o.font||F(600,o.ts||26),align:'center',col:o.tcol||INK});if(o.sub)txt(c,o.sub,0,(o.ty??h*.3)+30,{font:MONO(500,19),align:'center',col:DIM});c.restore()}
// arrow that draws on from (x1,y1) to (x2,y2) at t0 over d, with travelling packets afterwards
function arrow(c,t,t0,x1,y1,x2,y2,o={}){const a=(t-t0)/(o.d||.5);if(a<=0)return;const e=eo(a),col=o.col||'rgba(200,190,255,.85)',xe=lerp(x1,x2,e),ye=lerp(y1,y2,e);c.save();c.globalAlpha*=o.al??1;
 c.strokeStyle=col;c.lineWidth=o.lw||3;c.lineCap='round';if(o.dash)c.setLineDash(o.dash);c.beginPath();c.moveTo(x1,y1);c.lineTo(xe,ye);c.stroke();c.setLineDash([]);
 if(o.head!==false&&e>.15){const an=Math.atan2(y2-y1,x2-x1),hs=o.hs||14;c.fillStyle=col;c.beginPath();c.moveTo(xe,ye);c.lineTo(xe-hs*Math.cos(an-.45),ye-hs*Math.sin(an-.45));c.lineTo(xe-hs*Math.cos(an+.45),ye-hs*Math.sin(an+.45));c.fill()}
 if(o.packets&&a>1){const n=o.packets;for(let i=0;i<n;i++){const p=((t-t0)*(o.ps||.6)+i/n)%1;const px=lerp(x1,x2,p),py=lerp(y1,y2,p);glow(c,px,py,18,o.pcol||'rgba(190,160,255,A)',.6);c.fillStyle='#fff';c.beginPath();c.arc(px,py,3,0,7);c.fill()}}
 c.restore()}
// curved arrow (quadratic) drawing on
function carrow(c,t,t0,x1,y1,cx,cy,x2,y2,o={}){const a=eo((t-t0)/(o.d||.6));if(a<=0)return;c.save();c.globalAlpha*=o.al??1;c.strokeStyle=o.col||'rgba(255,212,121,.9)';c.lineWidth=o.lw||3;c.lineCap='round';c.beginPath();
 const N2=40,pts=[];for(let i=0;i<=N2*a;i++){const u=i/N2;pts.push([(1-u)*(1-u)*x1+2*(1-u)*u*cx+u*u*x2,(1-u)*(1-u)*y1+2*(1-u)*u*cy+u*u*y2])}pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
 if(pts.length>2&&o.head!==false){const p=pts[pts.length-1],q=pts[pts.length-3],an=Math.atan2(p[1]-q[1],p[0]-q[0]),hs=13;c.fillStyle=c.strokeStyle;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]-hs*Math.cos(an-.45),p[1]-hs*Math.sin(an-.45));c.lineTo(p[0]-hs*Math.cos(an+.45),p[1]-hs*Math.sin(an+.45));c.fill()}c.restore()}
// stamp: rotated outlined word slammed in
function stamp(c,t,t0,s,x,y,o={}){const a=t-t0;if(a<=0)return;const k=lerp(1.8,1,eo(a/.22)),al=cl(a/.12,0,1)*(o.al??1);c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(o.rot??-.08);c.scale(k,k);const col=o.col||RED,f=F(800,o.size||64);
 const w=tw(c,s,f)+48,h=(o.size||64)*1.35;c.strokeStyle=col;c.lineWidth=5;rr(c,-w/2,-h/2,w,h,10);c.stroke();txt(c,s,0,3,{font:f,col,align:'center',ls:2,shadow:false});c.restore()}
function check(c,x,y,s,p,col=GRN){if(p<=0)return;c.save();c.strokeStyle=col;c.lineWidth=s*.14;c.lineCap='round';c.lineJoin='round';c.beginPath();const pts=[[-.35,0],[-.1,.25],[.38,-.28]];const L=[.35,.65];
 c.moveTo(x+pts[0][0]*s,y+pts[0][1]*s);const a1=cl(p/L[0],0,1);c.lineTo(x+lerp(pts[0][0],pts[1][0],a1)*s,y+lerp(pts[0][1],pts[1][1],a1)*s);if(p>L[0]){const a2=cl((p-L[0])/L[1],0,1);c.lineTo(x+lerp(pts[1][0],pts[2][0],a2)*s,y+lerp(pts[1][1],pts[2][1],a2)*s)}c.stroke();c.restore()}
function cross(c,x,y,s,p,col=RED){if(p<=0)return;c.save();c.strokeStyle=col;c.lineWidth=s*.13;c.lineCap='round';const a=cl(p*2,0,1),b=cl(p*2-1,0,1);c.beginPath();c.moveTo(x-s/2,y-s/2);c.lineTo(x-s/2+s*a,y-s/2+s*a);if(b>0){c.moveTo(x+s/2,y-s/2);c.lineTo(x+s/2-s*b,y-s/2+s*b)}c.stroke();c.restore()}
// generic glyphs (drawn, consistent style): server, db, lock, file, laptop, shield, cloud, globe, user
const G={
 server(c,x,y,s,col=PUR){c.save();c.translate(x,y);for(let i=0;i<3;i++){const yy=-s*.42+i*s*.3;rr(c,-s*.5,yy,s,s*.24,s*.05);c.fillStyle='rgba(30,32,58,1)';c.fill();c.strokeStyle=col;c.lineWidth=s*.035;c.stroke();c.fillStyle=i===1?GRN:col;c.beginPath();c.arc(-s*.34,yy+s*.12,s*.035,0,7);c.fill();c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-s*.15,yy+s*.1,s*.5,s*.04)}c.restore()},
 db(c,x,y,s,col=CY){c.save();c.translate(x,y);c.strokeStyle=col;c.lineWidth=s*.04;c.fillStyle='rgba(30,32,58,1)';const rx=s*.42,ry=s*.13;c.beginPath();c.ellipse(0,s*.32,rx,ry,0,0,Math.PI);c.lineTo(-rx,-s*.32);c.ellipse(0,-s*.32,rx,ry,0,Math.PI,0,true);c.closePath();c.fill();c.stroke();
  for(const yy of [-s*.32,-s*.08,s*.16]){c.beginPath();c.ellipse(0,yy,rx,ry,0,0,Math.PI*(yy===-s*.32?2:1));c.stroke()}c.restore()},
 lock(c,x,y,s,col=GOLD,open=0){c.save();c.translate(x,y);c.strokeStyle=col;c.lineWidth=s*.09;c.beginPath();c.arc(0,-s*.12-open*s*.18,s*.24,Math.PI,0);c.lineTo(s*.24,-s*.02-open*s*.18);c.moveTo(-s*.24,-s*.12-open*s*.18);c.lineTo(-s*.24,-s*.02);c.stroke();rr(c,-s*.36,-s*.04,s*.72,s*.52,s*.08);c.fillStyle=col;c.fill();c.fillStyle='#14162a';c.beginPath();c.arc(0,s*.18,s*.07,0,7);c.fill();c.restore()},
 file(c,x,y,s,col=INK,lab=''){c.save();c.translate(x,y);const w=s*.72,h=s*.92,f=s*.2;c.beginPath();c.moveTo(-w/2,-h/2);c.lineTo(w/2-f,-h/2);c.lineTo(w/2,-h/2+f);c.lineTo(w/2,h/2);c.lineTo(-w/2,h/2);c.closePath();c.fillStyle='rgba(26,28,50,1)';c.fill();c.strokeStyle=col;c.lineWidth=s*.035;c.stroke();
  c.beginPath();c.moveTo(w/2-f,-h/2);c.lineTo(w/2-f,-h/2+f);c.lineTo(w/2,-h/2+f);c.stroke();for(let i=0;i<4;i++){c.fillStyle='rgba(255,255,255,.22)';c.fillRect(-w*.32,-h*.15+i*h*.14,w*(i%2?.45:.62),s*.03)}if(lab)txt(c,lab,0,-h*.3,{font:MONO(700,s*.16),col,align:'center',shadow:false});c.restore()},
 laptop(c,x,y,s,col=CY){c.save();c.translate(x,y);rr(c,-s*.5,-s*.38,s,s*.62,s*.04);c.fillStyle='#1d2038';c.fill();c.strokeStyle=col;c.lineWidth=s*.03;c.stroke();rr(c,-s*.45,-s*.33,s*.9,s*.52,s*.02);c.fillStyle='#0b0d1c';c.fill();
  c.beginPath();c.moveTo(-s*.62,s*.26);c.lineTo(s*.62,s*.26);c.lineTo(s*.52,s*.33);c.lineTo(-s*.52,s*.33);c.closePath();c.fillStyle='#2a2e50';c.fill();c.stroke();c.restore()},
 shield(c,x,y,s,col=GRN){c.save();c.translate(x,y);c.beginPath();c.moveTo(0,-s*.48);c.lineTo(s*.4,-s*.32);c.lineTo(s*.36,s*.08);c.quadraticCurveTo(s*.28,s*.36,0,s*.5);c.quadraticCurveTo(-s*.28,s*.36,-s*.36,s*.08);c.lineTo(-s*.4,-s*.32);c.closePath();c.fillStyle='rgba(30,40,46,1)';c.fill();c.strokeStyle=col;c.lineWidth=s*.05;c.stroke();c.restore()},
 cloud(c,x,y,s,col=CY){c.save();c.translate(x,y);c.beginPath();c.arc(-s*.22,s*.05,s*.2,Math.PI*.5,Math.PI*1.5);c.arc(0,-s*.1,s*.26,Math.PI*1.1,Math.PI*1.95);c.arc(s*.26,s*.06,s*.19,Math.PI*1.5,Math.PI*.5);c.closePath();c.fillStyle='rgba(28,34,60,1)';c.fill();c.strokeStyle=col;c.lineWidth=s*.04;c.stroke();c.restore()},
 user(c,x,y,s,col=INK){c.save();c.translate(x,y);c.fillStyle=col;c.beginPath();c.arc(0,-s*.18,s*.17,0,7);c.fill();c.beginPath();c.moveTo(-s*.32,s*.38);c.quadraticCurveTo(-s*.32,s*.02,0,s*.02);c.quadraticCurveTo(s*.32,s*.02,s*.32,s*.38);c.closePath();c.fill();c.restore()}};

/* ---------- three.js layer (shared renderer) ---------- */
const T3={};
function t3init(){const TH=window.THREE;const r=new TH.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
 r.setPixelRatio(1);r.setSize(BW,BH,false);r.toneMapping=TH.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.outputColorSpace=TH.SRGBColorSpace;r.setClearColor(0,0);r.shadowMap.enabled=true;r.shadowMap.type=TH.PCFSoftShadowMap;
 const pm=new TH.PMREMGenerator(r),es=new TH.Scene();const sky=new TH.Mesh(new TH.SphereGeometry(50,32,16),new TH.ShaderMaterial({side:TH.BackSide,
  vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 p;void main(){float y=p.y;vec3 top=vec3(.12,.10,.28),hor=vec3(.55,.42,.95),gnd=vec3(.03,.03,.06);vec3 c=y>0.?mix(hor,top,pow(y,.5)):mix(hor*.4,gnd,pow(-y,.4));float s=pow(max(0.,dot(p,normalize(vec3(-.6,.5,.4)))),40.)*6.;gl_FragColor=vec4(c+vec3(1.,.85,.7)*s,1.);}'}));
 es.add(sky);const env=pm.fromScene(es,.02).texture;Object.assign(T3,{TH,r,env})}

/* ---------- supersampled scenes, composite, WebGL finishing pass (from pro.js, landscape) ---------- */
const SS=window.SSF||(OW>W?2:1.5),BW=Math.round(W*SS),BH=Math.round(H*SS);
const BIG=mk(BW,BH),BA=mk(BW,BH),BB=mk(BW,BH),bx=BIG.getContext('2d');
const TRD={push:.6,whip:.42,cross:.6,match:.4,cut:0,fade:.9};
const scStart=k=>{const s=SCN[k];return s.w?wt(s.s,s.w,s.k||0):st(s.s)-(s.pre??.05)};
function scAt(t){let k=0;for(let i=0;i<SCN.length;i++)if(t>=scStart(i))k=i;return k}
function scene(k,t,out){TNOW=t;out.save();out.setTransform(SS,0,0,SS,0,0);out.fillStyle='#000';out.fillRect(0,0,W,H);
 const SK=window.SHAKE??1,hx=fbm(t*.3,1)*4*SK,hy=fbm(t*.27,2)*4*SK,hr=fbm(t*.21,3)*.0018*SK;out.translate(960+hx,540+hy);out.rotate(hr);out.scale(1.01,1.01);out.translate(-960,-540);
 SCN[k].f(out,t,Math.max(0,t-scStart(k)));out.restore()}
function composite(t){const k=scAt(t),ty=SCN[k].tr||'cross',d=TRD[ty]??.6,tr=k>0&&d>0?cl((t-scStart(k))/d,0,1):1;
 if(tr>=1){scene(k,t,bx);return}
 scene(k-1,t,BA.getContext('2d'));scene(k,t,BB.getContext('2d'));const e=eio(tr),c=bx;c.save();c.setTransform(SS,0,0,SS,0,0);c.fillStyle='#000';c.fillRect(0,0,W,H);
 if(ty==='whip'){const v=Math.sin(Math.PI*tr);for(let q=0;q<5;q++){const o=(q-2)*44*v;c.globalAlpha=q===2?1:.22*v;c.drawImage(BA,-W*e+o,0,W,H);c.drawImage(BB,W*(1-e)+o,0,W,H)}c.globalAlpha=1}
 else if(ty==='push'){c.save();c.globalAlpha=1-sm(tr*1.3);const s0=lerp(1,1.5,e);c.translate(960,540);c.scale(s0,s0);c.translate(-960,-540);c.drawImage(BA,0,0,W,H);c.restore();
  c.save();c.globalAlpha=sm(tr*1.4);const s1=lerp(.85,1,e);c.translate(960,540);c.scale(s1,s1);c.translate(-960,-540);c.drawImage(BB,0,0,W,H);c.restore()}
 else if(ty==='fade'){c.globalAlpha=1-sm(tr*2);c.drawImage(BA,0,0,W,H);c.globalAlpha=sm(tr*2-1);c.drawImage(BB,0,0,W,H);c.globalAlpha=1}
 else{c.drawImage(BA,0,0,W,H);c.save();c.globalAlpha=e;if(ty==='cross'){const s1=lerp(.975,1,e);c.translate(960,540);c.scale(s1,s1);c.translate(-960,-540)}c.drawImage(BB,0,0,W,H);c.restore()}
 c.restore()}
const GLC=mk(OW,OH),gl=GLC.getContext('webgl2',{premultipliedAlpha:false,preserveDrawingBuffer:true,antialias:false});
const Q1=mk(W/4|0,H/4|0),Q2=mk(W/12|0,H/12|0),Q3=mk(W/30|0,H/30|0),DIRT=mk(960,540);
(()=>{const g=DIRT.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,960,540);g.globalCompositeOperation='lighter';
 for(let i=0;i<90;i++){const x=hash(i*4.7)*960,y=hash(i*8.1)*540,r=6+hash(i*2.3)*46,a=.03+hash(i*6.6)*.07,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,250,240,${a})`);gr.addColorStop(.7,`rgba(255,250,240,${a*.5})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}})();
const VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D tB,t1,t2,t3,tD;uniform vec2 L;uniform float R,CA,BLM,WARM,FADE,DIRT;
void main(){vec2 d=v-.5;vec2 da=d*vec2(1.,.5625);float r2=dot(da,da)*2.2;
 vec2 off=d*CA*r2;vec3 c=vec3(texture(tB,v+off).r,texture(tB,v).g,texture(tB,v-off).b);
 vec3 b1=texture(t1,v).rgb,b2=texture(t2,v).rgb,b3=texture(t3,v).rgb;vec3 bl=b1*.45+b2*.6+b3*.55;
 vec3 ray=vec3(0);if(R>0.){vec2 dl=(L-v)/56.;vec2 q=v;float w=1.;for(int i=0;i<56;i++){q+=dl;ray+=texture(t1,q).rgb*w;w*=.962;}ray/=56.;}
 c=1.-(1.-c)*(1.-clamp(bl*BLM,0.,1.));
 c+=ray*R*vec3(.85,.75,1.)*2.2;
 vec3 dirt=texture(tD,v).rgb;c+=dirt*(b3*1.4+b2*.5+ray*R*2.)*.5*DIRT;
 c+=vec3(.9,.32,.18)*b2.r*.04;
 float l=dot(c,vec3(.2126,.7152,.0722));
 c=mix(c,c*vec3(.92,.97,1.10)+vec3(.004,.004,.02),(1.-smoothstep(0.,.42,l))*.6);
 c=mix(c,c*vec3(1.05,1.,.93),smoothstep(.45,1.,l)*.4*WARM);
 vec3 cs=clamp(c,0.,1.);c=mix(c,cs*cs*(3.-2.*cs),.16);
 l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.08);
 float vg=smoothstep(1.05,.30,length(d*vec2(1.,.8))*1.25);c*=mix(.62,1.,vg);
 c*=FADE;o=vec4(c,1);}`;
const GLP=(()=>{const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);return s};
 const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);['tB','t1','t2','t3','tD'].forEach((n,i)=>{const tx=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tx);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(gl.getUniformLocation(p,n),i)});
 gl.activeTexture(gl.TEXTURE4);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,DIRT);
 const U={};['L','R','CA','BLM','WARM','FADE','DIRT'].forEach(n=>U[n]=gl.getUniformLocation(p,n));return{U}})();
function post(t){const cfg=POSTCFG(scAt(t),t)||{};
 const q1=Q1.getContext('2d');q1.save();q1.filter='brightness(.6) contrast(3.2) blur(2px)';q1.clearRect(0,0,Q1.width,Q1.height);q1.drawImage(cv,0,0,Q1.width,Q1.height);q1.restore();
 const q2=Q2.getContext('2d');q2.save();q2.filter='blur(3px)';q2.clearRect(0,0,Q2.width,Q2.height);q2.drawImage(Q1,0,0,Q2.width,Q2.height);q2.restore();
 const q3=Q3.getContext('2d');q3.save();q3.filter='blur(3px)';q3.clearRect(0,0,Q3.width,Q3.height);q3.drawImage(Q2,0,0,Q3.width,Q3.height);q3.restore();
 [cv,Q1,Q2,Q3].forEach((s,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s)});
 const L=cfg.L||[960,0];gl.uniform2f(GLP.U.L,L[0]/W,1-L[1]/H);gl.uniform1f(GLP.U.R,cfg.R||0);gl.uniform1f(GLP.U.CA,cfg.CA??.008);gl.uniform1f(GLP.U.BLM,cfg.BLM??.55);gl.uniform1f(GLP.U.WARM,cfg.WARM??.8);gl.uniform1f(GLP.U.DIRT,cfg.DIRT??1);
 const fin=Math.min(sm(t/.8),1-sm((t-(T-1.6))/1.4));gl.uniform1f(GLP.U.FADE,fin);
 gl.viewport(0,0,OW,OH);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);ctx.drawImage(GLC,0,0)}
function frame(t){composite(t);ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(BIG,0,0,OW,OH);ctx.restore();post(t);if(window.OVERLAY){ctx.save();ctx.scale(OW/W,OW/W);window.OVERLAY(ctx,t);ctx.restore()}}
function grain(c,t){const f=Math.floor(t*30),im=GRAIN[f%3],ox=(hash(f)*384)|0,oy=(hash(f*1.7)*384)|0;c.save();c.globalCompositeOperation='overlay';c.globalAlpha=window.GRAIN_A??.06;for(let y=-oy;y<OH;y+=384)for(let x=-ox;x<OW;x+=384)c.drawImage(im,x,y);c.restore()}
window.RB=(t,K=3,q=.93)=>{const a=ACC.getContext('2d');if(K<=1){frame(t);grain(ctx,t);return cv.toDataURL('image/jpeg',q)}
 for(let k=0;k<K;k++){const ts=Math.max(0,Math.min(T-1e-3,t+((k+.5)/K-.5)*(.5/(window.FPS||30))));frame(ts);a.globalAlpha=1/(k+1);a.drawImage(cv,0,0)}a.globalAlpha=1;
 ctx.drawImage(ACC,0,0);grain(ctx,t);return cv.toDataURL('image/jpeg',q)};
window.boot=()=>{const FONTS=window.FONTS||[];
 return Promise.all([...FONTS.map(([fam,w,u])=>new FontFace(fam,`url(${u})`,{weight:w}).load().then(f=>document.fonts.add(f))),
  ...Object.keys(window).filter(k=>k.startsWith('IMG_')).map(k=>loadImg(k.slice(4).toLowerCase(),window[k])),
  ...Object.entries(window.ICONS||{}).map(([k,svg])=>loadImg('_i_'+k,svgURL(svg)).then(()=>{const im=imgs['_i_'+k],s=512/Math.max(im.width||128,im.height||128),c2=mk(Math.round((im.width||128)*s),Math.round((im.height||128)*s));c2.getContext('2d').drawImage(im,0,0,c2.width,c2.height);imgs['i_'+k]=c2}))
 ]).then(()=>{if(window.THREE)t3init();if(BAKE)BAKE();window.ready=true}).catch(e=>{console.error('load failed',e);window.loadError=String(e)})};
