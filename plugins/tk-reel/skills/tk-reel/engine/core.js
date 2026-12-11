/* Science-reel engine v2 (core). Load order: data.js, fonts.js, img_*.js, svg_kit.js, core.js, scenes.js, then boot().
   Scenes file fills sc[], TRANS[], USE_SVG, BAKE. Everything here is topic-independent. */
const W=1080,H=1920,TL=window.TL,S=TL.sents,N=S.length,T=TL.total;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const OA=mk(W,H),OB=mk(W,H),ACC=mk(W,H),BL=mk(W/6|0,H/6|0);
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.min(b,Math.max(a,x)),sm=x=>{x=cl(x,0,1);return x*x*(3-2*x)},eo=x=>1-Math.pow(1-cl(x,0,1),3),eio=x=>{x=cl(x,0,1);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=(x,s=1.5)=>{if(x<=0)return 0;if(x>=1)return 1;const c3=s+1;return 1+c3*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const F=(w,s)=>`${w} ${s}px Inter`;
const words=[];S.forEach((s,i)=>s.words.forEach(w=>words.push({...w,si:i})));
const wt=(si,re,k=0)=>{const ws=words.filter(x=>x.si===si&&re.test(x.w));return ws[k]?ws[k].a:S[si].t0};
const siAt=t=>{let k=0;for(let i=0;i<N;i++)if(t>=S[i].t0)k=i;return k};
const GOLD='#ffc861',CY='#7fd3ff',RED='#ff6b5b',GRN='#5ee39b',INK='#e9eff7';
const ap=(t,t0,d=.4)=>sm((t-t0)/d),pp=(t,t0,d=.55)=>back((t-t0)/d);

/* ---------------- assets: images (IMG_* globals) and rasterised SVG kit ---------------- */
const imgs={};const loadImg=(k,src)=>new Promise(r=>{const im=new Image();im.onload=()=>{imgs[k]=im;r()};im.src=src});
const svgURL=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
function raster(k,svg,w,h){return loadImg('_'+k,svgURL(svg)).then(()=>{const c=mk(w,h);c.getContext('2d').drawImage(imgs['_'+k],0,0,w,h);imgs[k]=c})}
const sc=[];let TRANS=[],USE_SVG=[],BAKE=null,LOOP=true;
const GRAIN=[0,1,2].map(s=>{const c=mk(384,384),g=c.getContext('2d'),id=g.createImageData(384,384);for(let i=0;i<id.data.length;i+=4){const v=128+(hash(i*.37+s*911)-.5)*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}g.putImageData(id,0,0);return c});
/* ---------------- drawing helpers ---------------- */
function glow(c,x,y,r,col,a){if(a<=0)return;const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A',0));c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function bakeTint(key,rgb){const src=imgs[key],c=mk(src.width,src.height),o=c.getContext('2d');o.drawImage(src,0,0);o.globalCompositeOperation='multiply';o.fillStyle=rgb;o.fillRect(0,0,c.width,c.height);o.globalCompositeOperation='destination-in';o.drawImage(src,0,0);imgs[key+'_tint']=c}
// photoDisk: a round photo texture (moon, planet, eye, cell...) with glow, optional warm tint, limb shading and a luminous screen lift
function photoDisk(c,key,x,y,r,o={}){const warm=o.warm??0,sy=o.sy??1,ga=o.glow??1,base=imgs[key],tint=imgs[key+'_tint'];
 glow(c,x,y,r*3.4,o.glowWarm||'rgba(255,175,110,A)',.20*ga*warm);glow(c,x,y,r*3.0,o.glowCool||'rgba(190,215,255,A)',.16*ga*(1-warm));glow(c,x,y,r*1.5,'rgba(255,235,205,A)',.22*ga);
 c.save();c.translate(x,y);c.scale(1,sy);c.drawImage(base,-r,-r,2*r,2*r);if(warm>0&&tint){c.globalAlpha=warm;c.drawImage(tint,-r,-r,2*r,2*r);c.globalAlpha=1}
 const g=c.createRadialGradient(-r*.25,-r*.3,r*.2,0,0,r);g.addColorStop(0,'rgba(255,250,235,.10)');g.addColorStop(.7,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(30,14,6,.22)');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
 if(o.lift!==false){c.globalCompositeOperation='screen';c.globalAlpha=.32;c.drawImage(warm>0&&tint?tint:base,-r,-r,2*r,2*r)}c.restore()}
// night-sky world helpers (dark navy house style); write your own backgrounds for other settings with the same restraint
function sky(c,t,hy=1500,warm=1){const g=c.createLinearGradient(0,0,0,hy);g.addColorStop(0,'#040812');g.addColorStop(.5,'#0b1630');g.addColorStop(.82,'#1f2650');g.addColorStop(1,warm?'#5a3c5e':'#26345a');c.fillStyle=g;c.fillRect(0,0,W,hy+2);
 for(let i=0;i<150;i++){const x=hash(i*7.3)*W,y=hash(i*3.9)*hy*.9,b=hash(i*1.7),a=(.2+.65*b)*(.65+.35*Math.sin(t*(1.2+b*2)+i*1.3))*(1-y/hy*.75);c.fillStyle=`rgba(232,240,255,${a})`;c.beginPath();c.arc(x,y,.6+hash(i*2.2)*1.5,0,7);c.fill()}}
function ground(c,hy){const g=c.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#0a0f1d');g.addColorStop(1,'#03050a');c.fillStyle=g;c.fillRect(0,hy,W,H-hy)}
function haze(c,hy,a=1){const g=c.createLinearGradient(0,hy-260,0,hy+20);g.addColorStop(0,'rgba(120,80,120,0)');g.addColorStop(.75,`rgba(150,95,120,${.22*a})`);g.addColorStop(1,`rgba(200,120,110,${.28*a})`);c.fillStyle=g;c.fillRect(0,hy-260,W,280)}
function bgStudio(c,t,tint='#13243a'){const g=c.createRadialGradient(540,980,80,540,1000,1400);g.addColorStop(0,tint);g.addColorStop(.55,'#0a1320');g.addColorStop(1,'#03060b');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<40;i++){const x=(hash(i*3.1)*W+t*(4+hash(i*9.3)*9))%W,y=((hash(i*5.7)*H)-t*(5+hash(i*9.3)*12)+H*3)%H,a=.06+.18*(.5+.5*Math.sin(t*1.2+i));c.fillStyle=`rgba(170,210,240,${a})`;c.beginPath();c.arc(x,y,.8+hash(i*9.3)*1.8,0,7);c.fill()}}
function label(c,x,y,text,al=1,o={}){if(al<=.01)return;const sz=Math.round((o.size||32)*1.12),col=o.col||INK,dot=o.dot;c.save();c.globalAlpha=al;c.font=F(o.w||600,sz);c.letterSpacing='0.3px';c.textAlign=o.align||'center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.65)';c.shadowBlur=16;
 let tx=x;if(dot){const wv=c.measureText(text).width;const dx=(o.align==='left')?x:(o.align==='right'?x-wv:x-wv/2);c.fillStyle=dot;c.beginPath();c.arc(dx-18,y+1,6,0,7);c.fill();}
 c.fillStyle=col;c.fillText(text,tx,y);c.restore()}
function eyebrow(c,text,al,col=GOLD){if(al<=.01)return;c.save();c.globalAlpha=al;c.fillStyle=col;c.fillRect(90,556,lerp(0,40,eo(al)),3);c.font=F(600,30);c.letterSpacing='2px';c.textAlign='left';c.textBaseline='middle';c.fillStyle='rgba(214,226,240,.92)';c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=12;c.fillText(text.toUpperCase(),146,558);c.restore()}
function line(c,x1,y1,x2,y2,col,lw=2.5,al=1,dash){c.save();c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
function img(c,k,x,y,w,al=1,rot=0,anchor=[.5,.5]){const im=imgs[k];if(!im||al<=.01)return;const h=w*im.height/im.width;c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(rot);c.drawImage(im,-w*anchor[0],-h*anchor[1],w,h);c.restore()}
function softShadow(c,x,y,w,h,a=.5){const g=c.createRadialGradient(x,y,1,x,y,w/2);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');c.save();c.translate(x,y);c.scale(1,h/w);c.translate(-x,-y);c.fillStyle=g;c.fillRect(x-w/2,y-w/2,w,w);c.restore()}
function cam(c,z,ox=0,oy=0,cx=540,cy=1040){c.translate(cx+ox,cy+oy);c.scale(z,z);c.translate(-cx,-cy)}
/* ---------------- captions: calm, no boxes ---------------- */
const groups=[];(()=>{let cur=null;words.forEach((w,wi)=>{const prev=words[wi-1];if(!cur||cur.si!==w.si||cur.idx.length>=3||/[.,?!:;]$/.test(prev.w)){cur={si:w.si,idx:[]};groups.push(cur)}cur.idx.push(wi)});groups.forEach(g=>{g.a=words[g.idx[0]].a;g.b=words[g.idx[g.idx.length-1]].b})})();
function caps(c,t){let gi=-1;for(let i=0;i<groups.length;i++)if(t>=groups[i].a-.03)gi=i;if(gi<0)return;const G=groups[gi];if(!groups[gi+1]&&t>G.b+.7)return;if(groups[gi+1]===undefined&&S[siAt(t)].words.length===0&&t>G.b+.3)return;
 c.save();c.textBaseline='middle';let fs=60;const ms=()=>G.idx.map(wi=>{c.font=F(700,fs);return c.measureText(words[wi].w).width});let ws=ms();const gap=18;let tot=ws.reduce((a,b)=>a+b,0)+gap*(ws.length-1);if(tot>940){fs=Math.floor(fs*940/tot);ws=ms();tot=ws.reduce((a,b)=>a+b,0)+gap*(ws.length-1)}
 const gin=eo((t-G.a+.03)/.18);let x=540-tot/2;const y=330+(1-gin)*14;c.globalAlpha=gin;c.shadowColor='rgba(0,0,0,.75)';c.shadowBlur=22;
 G.idx.forEach((wi,k)=>{const w=words[wi],act=t>=w.a&&t<w.b,done=t>=w.b,lift=act?-3*Math.max(0,1-(t-w.a)/.2):0;c.save();c.translate(x+ws[k]/2,y+lift);c.textAlign='center';c.font=F(700,fs);
  c.fillStyle=w.key&&(act||done)?(window.CAP_KEY||GOLD):(act||done)?'#ffffff':'rgba(255,255,255,.40)';c.fillText(w.w,0,0);c.restore();x+=ws[k]+gap});c.restore()}

/* ---------------- compositing, transitions, finishing ---------------- */
// transition INTO scene i: 'push' zoom-through, 'whip' sideways, 'cross', 'match' (shared world, near-invisible)
const TRD={push:.55,whip:.42,cross:.5,match:.35};
function scene(i,t,out){out.save();out.fillStyle='#000';out.fillRect(0,0,W,H);sc[i](out,t,Math.max(0,t-S[i].t0));out.restore()}
function composite(t){const si=siAt(t),ty=TRANS[si]||'cross',d=TRD[ty]||.5,tr=si>0?cl((t-S[si].t0)/d,0,1):1;
 if(tr>=1){scene(si,t,ctx);return}
 scene(si-1,t,OA.getContext('2d'));scene(si,t,OB.getContext('2d'));const e=eio(tr);ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
 if(ty==='whip'){ctx.drawImage(OA,-W*e,0);ctx.drawImage(OB,W*(1-e),0)}
 else if(ty==='push'){ctx.save();ctx.globalAlpha=1-sm(tr*1.3);const s0=lerp(1,1.6,e);ctx.translate(540,1000);ctx.scale(s0,s0);ctx.translate(-540,-1000);ctx.drawImage(OA,0,0);ctx.restore();ctx.save();ctx.globalAlpha=sm(tr*1.4);const s1=lerp(.82,1,e);ctx.translate(540,1000);ctx.scale(s1,s1);ctx.translate(-540,-1000);ctx.drawImage(OB,0,0);ctx.restore()}
 else{ctx.drawImage(OA,0,0);ctx.save();ctx.globalAlpha=e;if(ty==='cross'){const s1=lerp(.97,1,e);ctx.translate(540,960);ctx.scale(s1,s1);ctx.translate(-540,-960)}ctx.drawImage(OB,0,0);ctx.restore()}}
function finish(t){ // bloom + grade, before captions
 const b=BL.getContext('2d');b.save();b.filter='brightness(.8) contrast(2.4) blur(5px)';b.clearRect(0,0,BL.width,BL.height);b.drawImage(cv,0,0,BL.width,BL.height);b.restore();
 ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=.38;ctx.imageSmoothingQuality='high';ctx.drawImage(BL,0,0,W,H);ctx.restore();
 ctx.save();ctx.globalCompositeOperation='soft-light';const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(60,90,150,.35)');g.addColorStop(.6,'rgba(140,110,150,.15)');g.addColorStop(1,'rgba(200,140,100,.30)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}
function frame(t){composite(t);
 const lp=LOOP?cl((t-(T-.6))/.6,0,1):0;if(lp>0){scene(0,.02,OA.getContext('2d'));ctx.save();ctx.globalAlpha=eio(lp);ctx.drawImage(OA,0,0);ctx.restore()}
 finish(t);
 let g=ctx.createLinearGradient(0,0,0,480);g.addColorStop(0,'rgba(2,4,8,.78)');g.addColorStop(.6,'rgba(2,4,8,.35)');g.addColorStop(1,'rgba(2,4,8,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,480);
 caps(ctx,t);
 g=ctx.createRadialGradient(540,1000,560,540,1000,1300);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.42)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function grain(c,t){const f=Math.floor(t*30),im=GRAIN[f%3],ox=(hash(f)*384)|0,oy=(hash(f*1.7)*384)|0;c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.07;for(let y=-oy;y<H;y+=384)for(let x=-ox;x<W;x+=384)c.drawImage(im,x,y);c.restore()}
// motion blur: K sub-frames across a 180-degree shutter, averaged in ACC
window.RB=(t,K=3,q=.93)=>{const a=ACC.getContext('2d');if(K<=1){frame(t);grain(ctx,t);return cv.toDataURL('image/jpeg',q)}
 for(let k=0;k<K;k++){const ts=Math.max(0,Math.min(T-1e-3,t+((k+.5)/K-.5)*(.5/30)));frame(ts);a.globalAlpha=1/(k+1);a.drawImage(cv,0,0)}a.globalAlpha=1;
 ctx.drawImage(ACC,0,0);grain(ctx,t);return cv.toDataURL('image/jpeg',q)};
window.R=(t,q=.93)=>window.RB(t,1,q);

window.boot=()=>{const FONTS=window.FONTS||[],f600=(FONTS.find(f=>f[0]=='600')||[])[1];
 return Promise.all([...FONTS.map(([w,u])=>new FontFace('Inter',`url(${u})`,{weight:w}).load().then(f=>document.fonts.add(f))),
  ...(f600?['500','300'].map(w=>new FontFace('Inter',`url(${f600})`,{weight:w}).load().then(f=>document.fonts.add(f))):[]),
  ...Object.keys(window).filter(k=>k.startsWith('IMG_')).map(k=>loadImg(k.slice(4).toLowerCase(),window[k])),
  ...USE_SVG.map(([k,w,h])=>raster(k,window.SVGKIT[k],w,h))
 ]).then(()=>{if(BAKE)BAKE();window.ready=true}).catch(e=>{console.error('load failed',e);window.loadError=String(e)})};
