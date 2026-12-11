/* Procedural 3D airliner (three.js), lit by a sunset environment. plane3d(c,x,y,w,{yaw,pitch,roll,t}) draws it into a 2D canvas. */
let P3=null;
function buildPlane(){const TH=T3.TH,G=new TH.Group();
 // livery texture for the fuselage (u around, v along length)
 const lv=mk(1024,512),g=lv.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#c9ced6');gr.addColorStop(.18,'#f3f5f8');gr.addColorStop(.5,'#f3f5f8');gr.addColorStop(.82,'#c9ced6');gr.addColorStop(1,'#c9ced6');
 g.fillStyle='#bfc5ce';g.fillRect(0,0,1024,512);
 // u = angle (x), v = along body (y). Side bands at u .25 and .75
 [256,768].forEach(cx=>{g.fillStyle='#f4f6f9';g.fillRect(cx-170,0,340,512);g.fillStyle='#ffc861';g.fillRect(cx+64,40,10,440);g.fillStyle='#1b2a4a';g.fillRect(cx+76,40,6,440);
  g.fillStyle='#202a3c';for(let v=118;v<420;v+=11.5)if(v<200||v>214){g.beginPath();g.roundRect(cx+34,v,14,7,3);g.fill()}
  g.fillStyle='#1d2638';g.beginPath();g.roundRect(cx+26,96,24,12,4);g.fill();g.fillRect(cx+20,200,30,3)});
 g.fillStyle='#e9ecf1';g.fillRect(0,0,1024,40);g.fillStyle='#e9ecf1';g.fillRect(0,478,1024,34);[256,768].forEach(cx=>{g.fillStyle='#141c2c';g.beginPath();g.moveTo(cx+28,452);g.lineTo(cx+52,446);g.lineTo(cx+52,456);g.lineTo(cx+30,460);g.closePath();g.fill()});
 const tex=new TH.CanvasTexture(lv);tex.colorSpace=TH.SRGBColorSpace;tex.anisotropy=8;
 const skin=new TH.MeshPhysicalMaterial({map:tex,roughness:.32,metalness:.15,clearcoat:.8,clearcoatRoughness:.2,envMap:T3.env,envMapIntensity:1.1});
 const alu=new TH.MeshPhysicalMaterial({color:0xd5dae2,roughness:.38,metalness:.55,clearcoat:.4,envMap:T3.env});
 const navy=new TH.MeshPhysicalMaterial({color:0x1b2a4a,roughness:.3,metalness:.2,clearcoat:.9,envMap:T3.env});
 const dark=new TH.MeshStandardMaterial({color:0x0a0d14,roughness:.6,metalness:.4,envMap:T3.env});
 // fuselage: lathe around Y, then laid along X (nose at +X)
 const pts=[];for(let i=0;i<=60;i++){const y=lerp(-5,5,i/60);let r=.56;if(y<-3.7)r=.56*Math.sqrt(Math.max(0,1-Math.pow((y+3.7)/1.3,2)));if(y>2.0)r=lerp(.56,.10,Math.pow((y-2)/3,1.25));pts.push(new TH.Vector2(Math.max(r,.001),y))}
 const fus=new TH.Mesh(new TH.LatheGeometry(pts,96),skin);fus.rotation.z=-Math.PI/2;fus.rotation.x=-Math.PI/2;G.add(fus);
 // wings (swept, slight dihedral)
 const wing=(span,root,tip,sweep,th)=>{const s=new TH.Shape();s.moveTo(0,0);s.lineTo(sweep,span);s.lineTo(sweep+tip,span);s.lineTo(root,0);s.closePath();
  return new TH.ExtrudeGeometry(s,{depth:th,bevelEnabled:true,bevelThickness:th*.5,bevelSize:th*.6,bevelSegments:3,curveSegments:4})};
 [1,-1].forEach(sd=>{const w=new TH.Mesh(wing(4.4,2.3,.7,1.9,.06),alu);w.rotation.x=sd*Math.PI/2;w.position.set(-.9,-.25,0);w.rotation.y=0;w.rotation.order='XYZ';
  w.rotation.x=sd>0?-Math.PI/2+.08:Math.PI/2-.08;w.scale.set(1,1,1);if(sd<0){w.scale.z=-1}G.add(w);
  const hs=new TH.Mesh(wing(1.6,1.0,.4,.9,.04),alu);hs.rotation.x=sd>0?-Math.PI/2+.05:Math.PI/2-.05;hs.position.set(3.9,.05,0);if(sd<0)hs.scale.z=-1;G.add(hs);
  // engine + pylon
  const en=new TH.Group(),cy=new TH.Mesh(new TH.CylinderGeometry(.3,.26,1.35,48,1,true),alu);cy.rotation.z=Math.PI/2;en.add(cy);
  const cap=new TH.Mesh(new TH.CylinderGeometry(.3,.3,.06,48),navy);cap.rotation.z=Math.PI/2;cap.position.x=-.66;en.add(cap);
  const inl=new TH.Mesh(new TH.CircleGeometry(.24,40),dark);inl.rotation.y=-Math.PI/2;inl.position.x=-.69;en.add(inl);
  const fan=new TH.Mesh(new TH.ConeGeometry(.09,.2,24),alu);fan.rotation.z=Math.PI/2;fan.position.x=-.66;en.add(fan);
  const py=new TH.Mesh(new TH.BoxGeometry(.7,.3,.06),alu);py.position.set(.15,.25,0);en.add(py);en.position.set(-1.1+1.1,-.6,sd*1.6);G.add(en);
  const nl=new TH.Mesh(new TH.SphereGeometry(.05,12,8),new TH.MeshBasicMaterial({color:sd>0?0x30ff80:0xff3030}));nl.position.set(1.35,.12,sd*4.45);nl.name='nav'+sd;G.add(nl)});
 // vertical fin
 const fs=new TH.Shape();fs.moveTo(0,0);fs.lineTo(1.25,1.9);fs.lineTo(1.85,1.9);fs.lineTo(1.9,0);fs.closePath();
 const fin=new TH.Mesh(new TH.ExtrudeGeometry(fs,{depth:.06,bevelEnabled:true,bevelThickness:.03,bevelSize:.04,bevelSegments:2}),navy);fin.position.set(2.85,.25,-.05);G.add(fin);
 const st=new TH.Mesh(new TH.SphereGeometry(.05,12,8),new TH.MeshBasicMaterial({color:0xffffff}));st.position.set(4.95,.15,0);st.name='strobe';G.add(st);
 // lights
 const sc_=new TH.Scene();sc_.environment=T3.env;sc_.add(G);
 const key=new TH.DirectionalLight(0xffd2a8,2.6);key.position.set(-6,4,6);sc_.add(key);const rim=new TH.DirectionalLight(0x8fc8ff,1.6);rim.position.set(5,3,-6);sc_.add(rim);sc_.add(new TH.HemisphereLight(0x9fb8e8,0x1a1420,.5));
 const cam=new TH.PerspectiveCamera(20,T3.w/T3.h,.1,200);cam.position.set(0,6,29);cam.lookAt(0,0,0);
 P3={G,scene:sc_,cam,key}}
function plane3d(c,x,y,w,o={}){if(!P3){t3init(960,480);buildPlane()}const {G,scene,cam}=P3,t=o.t||0;
 G.rotation.set(0,0,0);G.rotation.order='YXZ';G.rotation.y=o.yaw??-.42;G.rotation.z=(o.pitch??0);G.rotation.x=(o.roll??0)+fbm(t*.4,7)*.04;G.position.y=fbm(t*.5,8)*.12;
 // plane faces +X on screen with nose at -X in model: flip so it flies right
 G.scale.set(-1,1,1);
 const sb=G.getObjectByName('strobe');sb.visible=(t%1.2)<.06;['nav1','nav-1'].forEach(n=>{const m=G.getObjectByName(n);if(m)m.scale.setScalar(1.6)});
 if(o.key)P3.key.position.set(...o.key);
 T3.r.render(scene,cam);const h=w*T3.h/T3.w;c.drawImage(T3.r.domElement,x-w/2,y-h/2,w,h);
 if(sb.visible){/* strobe flash glow */glow(c,x+(-.0)*w,y,0,'rgba(255,255,255,A)',0)}}
