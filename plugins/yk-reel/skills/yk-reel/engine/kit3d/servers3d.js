/* three.js worlds for the Terraform video: an isometric server floor (instanced racks with LED fronts) and the 3D Terraform mark.
   W3.draw(c, cfg) renders and draws into the 2D scene. cfg: {cam:[x,y,z], look:[x,y,z], fov, items:[{x,z,s,col:[r,g,b],y,rot,h}], logo:{s,rx,ry,y,glow}, floor:alpha, exp}
   W3.proj(x,y,z) -> [sx,sy] screen position under the last camera (for 2D overlays: links, labels). */
const W3=(()=>{let ok=false,TH,scene,camera,racks,MAXI=420,logo,floor,grid,keyL,rimL,dummy,colr;
function ledTex(){const c=mk(256,512),g=c.getContext('2d');g.fillStyle='#07080f';g.fillRect(0,0,256,512);
 for(let u=0;u<10;u++){const y=14+u*49;g.fillStyle='#141725';g.fillRect(10,y,236,40);g.fillStyle='#1d2134';g.fillRect(10,y,236,3);
  for(let k=0;k<5;k++){const on=hash(u*7.1+k*3.3)>.35;g.fillStyle=on?(k===0?'#ffffff':'#d8d8ff'):'#222638';g.fillRect(24+k*16,y+16,8,8)}
  g.fillStyle='rgba(255,255,255,.55)';g.fillRect(120,y+18,90*hash(u*1.9)+20,3)}
 const t=new TH.CanvasTexture(c);t.colorSpace=TH.SRGBColorSpace;t.anisotropy=8;return t}
function gridTex(){const c=mk(1024,1024),g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,1024,1024);g.strokeStyle='rgba(150,120,255,.55)';g.lineWidth=2;
 for(let i=0;i<=16;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,1024);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(1024,i*64);g.stroke()}
 const t=new TH.CanvasTexture(c);t.wrapS=t.wrapT=TH.RepeatWrapping;t.repeat.set(6,6);return t}
function init(){TH=T3.TH;scene=new TH.Scene();scene.environment=T3.env;scene.fog=new TH.Fog(0x070814,18,46);
 camera=new TH.PerspectiveCamera(30,W/H,.1,200);dummy=new TH.Object3D();colr=new TH.Color();
 scene.add(new TH.HemisphereLight(0x8a7cff,0x05050a,.55));
 keyL=new TH.DirectionalLight(0xfff1e0,2.4);keyL.position.set(-8,14,10);keyL.castShadow=true;keyL.shadow.mapSize.set(2048,2048);const sc2=keyL.shadow.camera;sc2.left=-16;sc2.right=16;sc2.top=16;sc2.bottom=-16;sc2.far=60;keyL.shadow.bias=-.0004;keyL.shadow.radius=6;scene.add(keyL);
 rimL=new TH.PointLight(0x8f5cff,60,40,1.6);rimL.position.set(6,5,-6);scene.add(rimL);
 // floor: dark glossy + faint purple grid
 floor=new TH.Mesh(new TH.PlaneGeometry(200,200),new TH.MeshPhysicalMaterial({color:0x0a0b16,roughness:.32,metalness:.5,clearcoat:.6,clearcoatRoughness:.25,envMapIntensity:.6}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
 const gt=gridTex();grid=new TH.Mesh(new TH.PlaneGeometry(60,60),new TH.MeshBasicMaterial({map:gt,transparent:true,opacity:.18,blending:TH.AdditiveBlending,depthWrite:false}));grid.rotation.x=-Math.PI/2;grid.position.y=.003;scene.add(grid);
 // racks: one geometry, front face with LED texture; instance colour tints body + LEDs
 const geo=new TH.BoxGeometry(.8,1.7,.9);geo.translate(0,.85,0);const lt=ledTex();
 const body=new TH.MeshPhysicalMaterial({color:0x2a2d44,roughness:.38,metalness:.75,clearcoat:.8,clearcoatRoughness:.2,envMapIntensity:1.1});
 const front=new TH.MeshPhysicalMaterial({color:0x111320,map:lt,emissiveMap:lt,emissive:0xffffff,emissiveIntensity:1.6,roughness:.3,metalness:.4,clearcoat:1});
 const tintEm=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n#ifdef USE_INSTANCING_COLOR\ntotalEmissiveRadiance*=vColor;\n#endif')}};tintEm(front);
 racks=new TH.InstancedMesh(geo,[body,body,body,body,front,body],MAXI);racks.castShadow=true;racks.receiveShadow=true;racks.instanceMatrix.setUsage(TH.DynamicDrawUsage);
 for(let i=0;i<MAXI;i++){racks.setColorAt(i,colr.setRGB(1,1,1))}scene.add(racks);
 // Terraform mark: 4 parallelograms (devicon geometry, 128 units), extruded
 const P=[[[77.941,44.5],[77.941,81.336],[46.324,62.918],[46.324,26.082]],[[81.41,81.336],[113.043,62.918],[113.043,26.082],[81.41,44.5]],[[11.242,42.36],[42.86,60.776],[42.86,23.941],[11.242,5.523]],[[77.941,85.375],[46.324,66.957],[46.324,103.777],[77.941,122.195]]];
 logo=new TH.Group();const mA=new TH.MeshPhysicalMaterial({color:0x8a4fe0,roughness:.22,metalness:.2,clearcoat:1,clearcoatRoughness:.08,emissive:0x3b1d78,emissiveIntensity:.5,envMapIntensity:1.4}),mB=mA.clone();mB.color.set(0x5b34a8);mB.emissive.set(0x24104c);
 P.forEach((q,i)=>{const sh=new TH.Shape();q.forEach((p,k)=>k?sh.lineTo(p[0]-64,64-p[1]):sh.moveTo(p[0]-64,64-p[1]));const g2=new TH.ExtrudeGeometry(sh,{depth:10,bevelEnabled:true,bevelThickness:1.6,bevelSize:1.4,bevelSegments:4});g2.translate(0,0,-5);
  const m=new TH.Mesh(g2,i===1?mB:mA);m.castShadow=true;m.userData.i=i;logo.add(m)});logo.scale.setScalar(.03);scene.add(logo);ok=true}
let last=null;
function draw(c,cfg){if(!ok)init();const cm=cfg.cam||[10,9,12],lk=cfg.look||[0,.8,0];camera.fov=cfg.fov||30;camera.position.set(...cm);camera.lookAt(...lk);camera.updateProjectionMatrix();
 const items=cfg.items||[];let n=0;for(const it of items){if(n>=MAXI)break;const s=it.s??1;if(s<=.001)continue;dummy.position.set(it.x,it.y||0,it.z);dummy.rotation.set(0,it.rot||0,it.tilt||0);dummy.scale.set(s*(it.sx||1),s*(it.h||1),s*(it.sz||1));dummy.updateMatrix();racks.setMatrixAt(n,dummy.matrix);const k=it.col||[.75,.55,1];racks.setColorAt(n,colr.setRGB(k[0],k[1],k[2]));n++}
 racks.count=n;racks.instanceMatrix.needsUpdate=true;if(racks.instanceColor)racks.instanceColor.needsUpdate=true;
 floor.visible=grid.visible=cfg.floor!==0;grid.material.opacity=.18*(cfg.grid??1);
 if(cfg.logo){logo.visible=true;const L=cfg.logo;logo.scale.setScalar(.03*(L.s??1));logo.position.set(L.x||0,L.y??2,L.z||0);logo.rotation.set(L.rx||0,L.ry||0,0);
  logo.children.forEach(m=>{const e=L.parts?L.parts[m.userData.i]:1;m.visible=e>.01;m.position.set(0,0,(1-e)*60);m.scale.setScalar(Math.max(.001,e))})}else logo.visible=false;
 rimL.intensity=cfg.rim??60;keyL.intensity=cfg.key??2.4;T3.r.toneMappingExposure=cfg.exp??1;scene.fog.near=cfg.fogN??18;scene.fog.far=cfg.fogF??46;
 T3.r.render(scene,camera);last=camera;c.save();c.globalAlpha*=cfg.al??1;c.drawImage(T3.r.domElement,0,0,W,H);c.restore()}
function proj(x,y,z){const v=new TH.Vector3(x,y,z).project(camera);return [(v.x*.5+.5)*W,(-v.y*.5+.5)*H]}
return {draw,proj}})();
// helpers to lay out server grids: returns item list (x,z on a grid centred at cx,cz)
function rackGrid(cols,rows,dx=1.2,dz=1.6,cx=0,cz=0){const a=[];for(let r=0;r<rows;r++)for(let q=0;q<cols;q++)a.push({x:cx+(q-(cols-1)/2)*dx,z:cz+(r-(rows-1)/2)*dz,i:a.length,q,r});return a}
