/* Science-reel engine v3 "pro" layer (skill v4.1). Load after core.js, before scenes.js. Needs the GPU flags in rend.py for speed.
   Adds: 1.5x supersampled scene rendering, handheld camera drift, WebGL finishing pass (multi-scale bloom,
   god rays, lens dirt, chromatic edge, halation, split-tone grade, filmic contrast, vignette), spring/noise helpers,
   animated labels + callouts with leader lines, number counters, foreground bokeh, three.js layer helper. */
const SS=1.5,BW=Math.round(W*SS),BH=Math.round(H*SS);
const BIG=mk(BW,BH),BA=mk(BW,BH),BB=mk(BW,BH),bx=BIG.getContext('2d');
let POSTCFG=()=>({}),TNOW=0;   // POSTCFG(si,t) -> {L:[x,y] light for god rays, R:ray strength 0-.6, BLM:bloom (.6), CA:chromatic edge (.010), WARM:highlight warmth (1)}
/* ---------- motion helpers ---------- */
const spr=(x,f=1.8,z=.4)=>{if(x<=0)return 0;const w=2*Math.PI*f,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*x)*(Math.cos(wd*x)+z*w/wd*Math.sin(wd*x))};
const vn=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hash(i*.71+3.1),hash((i+1)*.71+3.1),u)*2-1};
const fbm=(x,s=0)=>vn(x+s*17.3)*.6+vn(x*2.1+s*5.1)*.3+vn(x*4.3+s*9.7)*.1;
const ring=(t,t0,d=.9)=>{const a=(t-t0)/d;return a>0&&a<1?a:0};
const fmtN=n=>Math.round(n).toLocaleString('en-US');
/* ---------- scene + composite at SS ---------- */
function scene(i,t,out){TNOW=t;out.save();out.setTransform(SS,0,0,SS,0,0);out.fillStyle='#000';out.fillRect(0,0,W,H);
 const SK=window.SHAKE??1,hx=fbm(t*.33,1)*5*SK,hy=fbm(t*.29,2)*5*SK,hr=fbm(t*.23,3)*.003*SK;out.translate(540+hx,960+hy);out.rotate(hr);out.scale(1.012,1.012);out.translate(-540,-960);
 sc[i](out,t,Math.max(0,t-S[i].t0));out.restore()}
function composite(t){const si=siAt(t),ty=TRANS[si]||'cross',d=TRD[ty]||.5,tr=si>0?cl((t-S[si].t0)/d,0,1):1;
 if(tr>=1){scene(si,t,bx);return}
 scene(si-1,t,BA.getContext('2d'));scene(si,t,BB.getContext('2d'));const e=eio(tr),c=bx;c.save();c.setTransform(SS,0,0,SS,0,0);c.fillStyle='#000';c.fillRect(0,0,W,H);
 if(ty==='whip'){const v=Math.sin(Math.PI*tr);for(let k=0;k<5;k++){const o=(k-2)*38*v;c.globalAlpha=k===2?1:.22*v;c.drawImage(BA,-W*e+o,0,W,H);c.drawImage(BB,W*(1-e)+o,0,W,H)}c.globalAlpha=1}
 else if(ty==='push'){c.save();c.globalAlpha=1-sm(tr*1.3);const s0=lerp(1,1.6,e);c.translate(540,1000);c.scale(s0,s0);c.translate(-540,-1000);c.drawImage(BA,0,0,W,H);c.restore();
  c.save();c.globalAlpha=sm(tr*1.4);const s1=lerp(.82,1,e);c.translate(540,1000);c.scale(s1,s1);c.translate(-540,-1000);c.drawImage(BB,0,0,W,H);c.restore()}
 else{c.drawImage(BA,0,0,W,H);c.save();c.globalAlpha=e;if(ty==='cross'){const s1=lerp(.97,1,e);c.translate(540,960);c.scale(s1,s1);c.translate(-540,-960)}c.drawImage(BB,0,0,W,H);c.restore()}
 c.restore()}
/* ---------- WebGL finishing pass ---------- */
const GLC=mk(W,H),gl=GLC.getContext('webgl2',{premultipliedAlpha:false,preserveDrawingBuffer:true,antialias:false});if(!gl)console.warn('pro.js: no WebGL2, falling back to the v2 canvas finish');
const Q1=mk(W/4|0,H/4|0),Q2=mk(W/12|0,H/12|0),Q3=mk(W/30|0,H/30|0),DIRT=mk(540,960);
(()=>{const g=DIRT.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,540,960);g.globalCompositeOperation='lighter';
 for(let i=0;i<90;i++){const x=hash(i*4.7)*540,y=hash(i*8.1)*960,r=6+hash(i*2.3)*46,a=.03+hash(i*6.6)*.08,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,250,240,${a})`);gr.addColorStop(.7,`rgba(255,250,240,${a*.5})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
 g.strokeStyle='rgba(255,255,255,.05)';for(let i=0;i<14;i++){g.lineWidth=1+hash(i*3.3)*2;g.beginPath();const x=hash(i*9.1)*540,y=hash(i*7.7)*960;g.moveTo(x,y);g.quadraticCurveTo(x+40*(hash(i)-.5),y+60,x+90*(hash(i*2)-.5),y+120);g.stroke()}})();
const VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D tB,t1,t2,t3,tD;uniform vec2 L;uniform float R,CA,BLM,WARM,DIRT,SAT;
void main(){vec2 d=v-.5;vec2 da=d*vec2(.5625,1.);float r2=dot(da,da);
 vec2 off=d*CA*r2;vec3 c=vec3(texture(tB,v+off).r,texture(tB,v).g,texture(tB,v-off).b);
 vec3 b1=texture(t1,v).rgb,b2=texture(t2,v).rgb,b3=texture(t3,v).rgb;vec3 bl=b1*.45+b2*.6+b3*.55;
 vec3 ray=vec3(0);if(R>0.){vec2 dl=(L-v)/56.;vec2 q=v;float w=1.;for(int i=0;i<56;i++){q+=dl;ray+=texture(t1,q).rgb*w;w*=.962;}ray/=56.;}
 c=1.-(1.-c)*(1.-clamp(bl*BLM,0.,1.));
 c+=ray*R*vec3(1.,.8,.58)*2.4;
 vec3 dirt=texture(tD,v).rgb;c+=dirt*(b3*1.6+b2*.6+ray*R*2.)*.55*DIRT;
 c+=vec3(.9,.32,.18)*b2.r*.05;
 float l=dot(c,vec3(.2126,.7152,.0722));
 c=mix(c,c*vec3(.90,.99,1.10)+vec3(0.,.008,.022),(1.-smoothstep(0.,.42,l))*.65);
 c=mix(c,c*vec3(1.06,1.,.92),smoothstep(.42,1.,l)*.45*WARM);
 vec3 cs=clamp(c,0.,1.);c=mix(c,cs*cs*(3.-2.*cs),.18);
 l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.13*SAT);   // SAT 0 = true black and white (tk-reel)
 c*=mix(mix(vec3(1.),vec3(1.05,1.0,.95),SAT),mix(vec3(1.),vec3(.96,.99,1.05),SAT),v.y);
 float vg=smoothstep(1.02,.28,length(d*vec2(1.,1.12))*1.3);c*=mix(.58,1.,vg);
 o=vec4(c,1);}`;
const GLP=gl&&(()=>{const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);return s};
 const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);const tex=['tB','t1','t2','t3','tD'].map((n,i)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(gl.getUniformLocation(p,n),i);return t});
 gl.activeTexture(gl.TEXTURE4);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,DIRT);
 const U={};['L','R','CA','BLM','WARM','DIRT','SAT'].forEach(n=>U[n]=gl.getUniformLocation(p,n));return{tex,U}})();
function post(t){if(!gl){finish(t);return}const cfg=POSTCFG(siAt(t),t)||{};
 const q1=Q1.getContext('2d');q1.save();q1.filter='brightness(.6) contrast(3.4) blur(2px)';q1.clearRect(0,0,Q1.width,Q1.height);q1.drawImage(cv,0,0,Q1.width,Q1.height);q1.restore();
 const q2=Q2.getContext('2d');q2.save();q2.filter='blur(3px)';q2.clearRect(0,0,Q2.width,Q2.height);q2.drawImage(Q1,0,0,Q2.width,Q2.height);q2.restore();
 const q3=Q3.getContext('2d');q3.save();q3.filter='blur(3px)';q3.clearRect(0,0,Q3.width,Q3.height);q3.drawImage(Q2,0,0,Q3.width,Q3.height);q3.restore();
 [cv,Q1,Q2,Q3].forEach((s,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s)});
 const L=cfg.L||[540,0];gl.uniform2f(GLP.U.L,L[0]/W,1-L[1]/H);gl.uniform1f(GLP.U.R,cfg.R||0);gl.uniform1f(GLP.U.CA,cfg.CA??.010);gl.uniform1f(GLP.U.BLM,cfg.BLM??.6);gl.uniform1f(GLP.U.WARM,cfg.WARM??1);gl.uniform1f(GLP.U.DIRT,cfg.DIRT??1);gl.uniform1f(GLP.U.SAT,cfg.SAT??1);
 gl.viewport(0,0,W,H);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);ctx.drawImage(GLC,0,0)}
function frame(t){composite(t);
 const lp=LOOP?cl((t-(T-.6))/.6,0,1):0;if(lp>0){scene(0,.02,BA.getContext('2d'));bx.save();bx.globalAlpha=eio(lp);bx.drawImage(BA,0,0);bx.restore()}
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(BIG,0,0,W,H);ctx.restore();
 post(t);
 const g=ctx.createLinearGradient(0,0,0,480);g.addColorStop(0,'rgba(2,4,8,.7)');g.addColorStop(.6,'rgba(2,4,8,.3)');g.addColorStop(1,'rgba(2,4,8,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,480);
 caps(ctx,t)}
/* ---------- animated type ---------- */
const _lab=label,_eb=eyebrow;
label=function(c,x,y,text,al=1,o={}){if(al<=.01)return;const k=back(cl(al,0,1),1.8);c.save();c.translate(0,(1-k)*24);_lab(c,x,y,text,cl(al*1.3,0,1),o);c.restore()};
eyebrow=function(c,text,al,col=GOLD){if(al<=.01)return;c.save();c.translate((1-back(cl(al,0,1),1.5))*-36,0);_eb(c,text,al,col);c.restore()};
// callout: anchor dot + ping, leader line that draws on, label wiped in from the line end
function callout(c,t,t0,ax,ay,lx,ly,text,o={}){const a=t-t0;if(a<=0)return;const out=o.out?1-ap(t,o.out,.3):1;if(out<=.01)return;
 const col=o.col||INK,dc=o.dot||col,sz=Math.round((o.size||26)*1.12),side=lx>=ax?1:-1;c.save();c.globalAlpha=out;
 const pd=spr(a,1.7,.45);c.fillStyle=dc;c.shadowColor=dc;c.shadowBlur=14;c.beginPath();c.arc(ax,ay,Math.max(0,7*pd),0,7);c.fill();c.shadowBlur=0;
 const pr=ring(t,t0,.9);if(pr){c.strokeStyle=dc;c.globalAlpha=out*.6*(1-pr);c.lineWidth=2.5;c.beginPath();c.arc(ax,ay,8+34*eo(pr),0,7);c.stroke();c.globalAlpha=out}
 const L1=eo((a-.1)/.35);if(L1>0){c.strokeStyle='rgba(233,239,247,.75)';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(ax,ay);c.lineTo(lerp(ax,lx,L1),lerp(ay,ly,L1));c.stroke()}
 const L2=eo((a-.38)/.3);c.font=F(o.w||600,sz);const tw=c.measureText(text).width+10;
 if(L2>0){c.beginPath();c.moveTo(lx,ly);c.lineTo(lx+side*(tw+18)*L2,ly);c.stroke();
  const L3=eo((a-.45)/.4);c.save();c.beginPath();c.rect(side>0?lx:lx-(tw+30)*L3,ly-sz*1.6,(tw+30)*L3,sz*1.5);c.clip();
  c.fillStyle=col;c.textBaseline='alphabetic';c.textAlign=side>0?'left':'right';c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=14;c.fillText(text,lx+side*(12-(1-L3)*20),ly-12);c.restore()}
 c.restore()}
/* ---------- depth helpers ---------- */
// inset: recessed/ambient-occlusion shading inside any closed path (pf draws the path)
function inset(c,pf,w=36,a=.5){c.save();pf();c.clip();c.filter=`blur(${w*.45}px)`;c.strokeStyle=`rgba(6,2,12,${a})`;c.lineWidth=w;pf();c.stroke();c.restore()}
// noise2: tileable value-noise ImageData (bake once in BAKE; use as a soft-light texture for organic surfaces)
function noise2(w,h,sc,seed){const id=new ImageData(w,h),gx=Math.ceil(w/sc)+2,gy=Math.ceil(h/sc)+2,gr=[];for(let i=0;i<gx*gy;i++)gr.push(hash(i*1.37+seed));
 const at=(x,y)=>{const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),q=(a,b)=>gr[(b%gy)*gx+(a%gx)];return lerp(lerp(q(ix,iy),q(ix+1,iy),u),lerp(q(ix,iy+1),q(ix+1,iy+1),u),v)};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=at(x/sc,y/sc)*.55+at(x/sc*2.3,y/sc*2.3)*.28+at(x/sc*5.1,y/sc*5.1)*.17,o=(y*w+x)*4,vv=n*255;id.data[o]=id.data[o+1]=id.data[o+2]=vv;id.data[o+3]=255}return id}

// foreground bokeh: large out-of-focus specks that drift faster than the world (parallax depth cue)
function bokeh(c,t,n=9,col='160,200,240',a0=.10,seed=0){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const r=26+hash(i*3.7+seed)*60,sp=18+hash(i*5.1+seed)*30;
 const x=((hash(i*1.9+seed)*(W+400)+t*sp)%(W+400))-200,y=((hash(i*2.9+seed)*(H+400)-t*sp*.6+(H+400)*4)%(H+400))-200,a=a0*(.5+.5*Math.sin(t*.7+i));
 const g=c.createRadialGradient(x,y,r*.55,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.85,`rgba(${col},${a*1.25})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.restore()}
/* ---------- three.js layer ---------- */
const T3={};
function t3init(w=960,h=480){const TH=window.THREE;if(!TH)throw 'three.js missing';const r=new TH.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
 r.setPixelRatio(1);r.setSize(w,h,false);r.toneMapping=TH.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.outputColorSpace=TH.SRGBColorSpace;r.setClearColor(0,0);
 const pm=new TH.PMREMGenerator(r),es=new TH.Scene();const sky=new TH.Mesh(new TH.SphereGeometry(50,32,16),new TH.ShaderMaterial({side:TH.BackSide,
  vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 p;void main(){float y=p.y;vec3 top=vec3(.10,.16,.34),hor=vec3(1.4,.75,.5),gnd=vec3(.05,.05,.09);vec3 c=y>0.?mix(hor,top,pow(y,.55)):mix(hor*.6,gnd,pow(-y,.4));float s=pow(max(0.,dot(p,normalize(vec3(-.8,.12,.5)))),60.)*14.;gl_FragColor=vec4(c+vec3(1.,.7,.45)*s,1.);}'}));
 es.add(sky);const env=pm.fromScene(es,.02).texture;Object.assign(T3,{TH,r,env,w,h})}
