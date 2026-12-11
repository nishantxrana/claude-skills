/* Procedural 3D over-ear headphones (three.js). hp3d(c,x,y,w,{yaw,pitch,roll,t,glow}) draws them into a 2D canvas. */
let HP=null;
function buildHP(){const TH=T3.TH,G=new TH.Group();
 const shell=new TH.MeshPhysicalMaterial({color:0x1a2236,roughness:.28,metalness:.35,clearcoat:1,clearcoatRoughness:.12,envMap:T3.env,envMapIntensity:1.2});
 const alu=new TH.MeshPhysicalMaterial({color:0xc9ced8,roughness:.25,metalness:.9,envMap:T3.env,envMapIntensity:1.3});
 const gold=new TH.MeshPhysicalMaterial({color:0xffc861,roughness:.3,metalness:.85,envMap:T3.env});
 // leather texture for cushions and headband pad
 const lt=mk(512,256),g=lt.getContext('2d');g.fillStyle='#2a2f3d';g.fillRect(0,0,512,256);for(let i=0;i<4000;i++){const x=hash(i*1.3)*512,y=hash(i*2.7)*256,v=hash(i*3.9);g.fillStyle=`rgba(${v>.5?255:0},${v>.5?255:0},${v>.5?255:0},.05)`;g.fillRect(x,y,2,2)}
 g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;for(let x=0;x<512;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,256);g.stroke()}
 const tx=new TH.CanvasTexture(lt);tx.colorSpace=TH.SRGBColorSpace;tx.wrapS=tx.wrapT=TH.RepeatWrapping;tx.repeat.set(3,1);
 const lea=new TH.MeshPhysicalMaterial({map:tx,color:0x9aa2b5,roughness:.62,metalness:0,sheen:.6,sheenColor:new TH.Color(0x8899bb),envMap:T3.env,envMapIntensity:.7});
 // headband: half torus arc, steel inner + padded outer
 const band=new TH.Mesh(new TH.TorusGeometry(2.05,.13,24,96,Math.PI),shell);band.scale.set(1,1.12,1);band.position.y=.35;G.add(band);
 const pad=new TH.Mesh(new TH.TorusGeometry(1.92,.12,20,80,Math.PI*.62),lea);pad.rotation.z=Math.PI*.19;pad.scale.set(1,1.12,1.4);pad.position.y=.35;G.add(pad);
 [1,-1].forEach(sd=>{
  const yoke=new TH.Mesh(new TH.TorusGeometry(.62,.055,16,48,Math.PI),alu);yoke.rotation.z=Math.PI;yoke.rotation.y=Math.PI/2;yoke.position.set(sd*2.05,.2,0);G.add(yoke);
  const st=new TH.Mesh(new TH.CylinderGeometry(.07,.07,.5,20),alu);st.position.set(sd*2.05,.45,0);G.add(st);
  const cup=new TH.Group();
  // ear cup: lathe profile (oval later by scale)
  const pts=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI/2;pts.push(new TH.Vector2(Math.max(.001,.92*Math.sin(a)+.0),-.36*Math.cos(a)))}pts.push(new TH.Vector2(.92,.18));
  const body=new TH.Mesh(new TH.LatheGeometry(pts,80),shell);body.rotation.z=sd*Math.PI/2;cup.add(body);
  const ring=new TH.Mesh(new TH.TorusGeometry(.6,.035,14,64),gold);ring.rotation.y=Math.PI/2;ring.position.x=sd*.37;cup.add(ring);
  const cap=new TH.Mesh(new TH.CylinderGeometry(.58,.58,.04,64),new TH.MeshPhysicalMaterial({color:0x5a647a,roughness:.35,metalness:.8,clearcoat:.6,envMap:T3.env}));cap.rotation.z=Math.PI/2;cap.position.x=sd*.36;cup.add(cap);
  const mic=new TH.Mesh(new TH.SphereGeometry(.06,16,10),new TH.MeshBasicMaterial({color:0x7fd3ff}));mic.position.set(sd*.3,.55,.45);mic.name='mic'+sd;cup.add(mic);
  const cush=new TH.Mesh(new TH.TorusGeometry(.72,.23,24,64),lea);cush.rotation.y=Math.PI/2;cush.position.x=-sd*.22;cush.scale.set(1,1,1);cup.add(cush);const fab=new TH.Mesh(new TH.CircleGeometry(.62,48),new TH.MeshStandardMaterial({color:0x0c0f18,roughness:.9,side:TH.DoubleSide}));fab.rotation.y=-sd*Math.PI/2;fab.position.x=-sd*.12;cup.add(fab);
  cup.scale.set(1,1.22,1);cup.position.set(sd*2.08,-.62,0);G.add(cup)});
 const sc_=new TH.Scene();sc_.environment=T3.env;sc_.add(G);
 const key=new TH.DirectionalLight(0xffd2a8,2.8);key.position.set(-6,4,6);sc_.add(key);const rim=new TH.DirectionalLight(0x8fc8ff,2.0);rim.position.set(5,3,-6);sc_.add(rim);sc_.add(new TH.HemisphereLight(0x9fb8e8,0x1a1420,.55));
 const cam=new TH.PerspectiveCamera(24,T3.w/T3.h,.1,200);cam.position.set(0,1.2,15);cam.lookAt(0,-.1,0);
 HP={G,scene:sc_,cam,key}}
function hp3d(c,x,y,w,o={}){if(!HP){t3init(1200,1200);buildHP()}const {G,scene,cam}=HP,t=o.t||0;
 G.rotation.set(0,0,0);G.rotation.order='YXZ';G.rotation.y=(o.yaw??-.5)+fbm(t*.3,5)*.05;G.rotation.x=(o.pitch??.12)+fbm(t*.35,6)*.03;G.rotation.z=(o.roll??0);
 if(o.key)HP.key.position.set(...o.key);
 T3.r.render(scene,cam);const h=w*T3.h/T3.w;c.drawImage(T3.r.domElement,x-w/2,y-h/2,w,h)}
