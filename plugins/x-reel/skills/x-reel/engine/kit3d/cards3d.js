/* cards3d: a three.js world of textured cards (photo prints, memory cards, documents, screens, tiles), drawn into the 2D scene.
   Approved on the "Why does time speed up as you get older?" pilot (x-reel 5). Needs three_classic.js and pro.js (t3init).
   The reel supplies CARD = {key: canvas} (each a 256x320 card face drawn in 2D) before the first draw.
   Per frame:  memBegin(); memCam(...); card(key, x,y,z, ry,rz, scale, rx) ...; memDraw(c);
   - Positions are world units (a card is 1 x 1.25). The camera looks down -z by default.
   - memCam(..., fogNear, fogFar, fogColor, warm, keyLight): set fogColor to the 2D background's centre colour
     (a mismatched fog turns far cards into dark jagged shapes), and lower keyLight (7-10) for close-ups or cards blow out.
   - corridor(keys, n, spacing, seed, z0, far): cards on both walls of a tunnel; cards past `far` are skipped and
     cards near it shrink away (smoothstep over 9 units), which reads as depth fading into the light. */
let MEM=null;
function buildMem(w=1620,h=2880){t3init(w,h);const TH=T3.TH,scene=new TH.Scene();scene.fog=new TH.Fog(0x0a0f22,5,34);
 const MAT={};Object.keys(CARD).forEach(k=>{const tx=new TH.CanvasTexture(CARD[k]);tx.colorSpace=TH.SRGBColorSpace;tx.anisotropy=8;
  MAT[k]=new TH.MeshStandardMaterial({map:tx,roughness:.55,metalness:0,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.27,side:TH.DoubleSide})});
 const geo=new TH.PlaneGeometry(1,1.25),pool=[],first=Object.keys(CARD)[0];for(let i=0;i<280;i++){const m=new TH.Mesh(geo,MAT[first]);m.visible=false;scene.add(m);pool.push(m)}
 const hemi=new TH.HemisphereLight(0xfff1dc,0x1b2038,1.1);scene.add(hemi);const key=new TH.PointLight(0xffd2a0,18,30,1.6);scene.add(key);
 const cam=new TH.PerspectiveCamera(48,1080/1920,.05,200);MEM={TH,scene,pool,MAT,hemi,key,cam,geo,first}}
function memBegin(){if(!MEM)buildMem();MEM.pool.forEach(m=>m.visible=false);MEM.n=0}
function card(key,x,y,z,ry=0,rz=0,s=1,rx=0){const m=MEM.pool[MEM.n++];if(!m)return;m.visible=true;m.material=MEM.MAT[key]||MEM.MAT[MEM.first];m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.setScalar(s);return m}
function memCam(x,y,z,lx,ly,lz,fogNear=5,fogFar=34,fogCol=0x0a0f22,warm=1,ki=18){const {cam,scene,key,hemi}=MEM;key.intensity=ki;cam.position.set(x,y,z);cam.lookAt(lx,ly,lz);scene.fog.near=fogNear;scene.fog.far=fogFar;scene.fog.color.setHex(fogCol);
 key.position.set(x+.4,y+.6,z-.8);key.color.setRGB(lerp(.75,1,warm),.82,lerp(.95,.62,warm));hemi.intensity=lerp(.8,1.15,warm)}
function memDraw(c){T3.r.render(MEM.scene,MEM.cam);c.drawImage(T3.r.domElement,0,0,W,H)}
function corridor(keys,n,sp,seed,z0=0,far=15){const cz=MEM.cam.position.z;for(let i=0;i<n;i++){const side=i%2?1:-1,z=z0-i*sp-hash(i+seed)*sp*.5,d=cz-z;if(d<-1||d>far)continue;const fs=sm((far-d)/9);
 card(keys[Math.floor(hash(i*2.3+seed)*keys.length)],side*(1.3+hash(i*3.1+seed)*.95),(hash(i*5.7+seed)-.5)*3.6,z,-side*(.55+hash(i*7.7+seed)*.35),(hash(i*9.1+seed)-.5)*.35,fs)}}
