// Three research-backed thumbnails (thumb.html?v=0|1|2, render at t=1):
// A = logo + time promise (the most common pattern in top Kubernetes videos; monochrome stands out among blue ones)
// B = architecture diagram (ByteByteGo-style, the long-run view leader)
// C = story / curiosity gap (the 2 AM outage from the cold open)
const V=+(new URLSearchParams(location.search).get('v')||0);
SCN.length=0;
function miniWorld(c,x,y,s,o={}){c.save();c.translate(x,y);c.scale(s,s);c.translate(-280,-380);
 if(o.frame!==false){rr(c,280,380,1360,540,20);c.strokeStyle=G4;c.lineWidth=2;c.setLineDash([2,6]);c.stroke();c.setLineDash([])}
 NXS.forEach((nx,i)=>nodeCard(c,nx,NY,'node-'+(i+1),{dead:o.dead&&i===1?1:0,bars:o.bars?[[.45,.4],[.4,.36],[.5,.42]][i]:null}));
 [[0,0],[2,0]].forEach(([i,k])=>pod(c,...podXY(i,k)));pod(c,...podXY(1,0),{st:o.dead?'off':'on'});if(o.newPod)pod(c,...podXY(2,1),{st:'new'});
 if(o.cp){card(c,NXS[1],250,NW,90,{hi:.6});mono(c,'control plane',NXS[1]+NW/2,295,1,{align:'center',col:WH,size:22})}
 if(o.svc){rr(c,840,955,240,60,30);c.fillStyle='#000';c.fill();c.strokeStyle=G1;c.lineWidth=2;c.stroke();mono(c,'service',960,985,1,{align:'center',col:WH,size:22});
  [0,1,2].forEach(i=>{const [px,py]=podXY(i,0);path(c,960,955,960,880,px+52,py+190,px+52,py+124,1,.6)})}
 if(o.move){const [ax,ay]=podXY(1,0),[cx,cy]=podXY(2,1);path(c,ax+52,ay,ax+120,ay-250,cx-60,cy-250,cx+52,cy,1,.8)}
 c.restore()}
SCN.push({s:0,f:(c,t,u)=>{stageA(c,t,{dots:.8});
 if(V===0){helmDraw(c,1530,540,220,1,1,0,9);txt(c,'Kubernetes',110,420,{font:F(700,200),col:WH,ls:-8,shadow:false});txt(c,'in 2 minutes',116,600,{font:F(600,140),col:G2,ls:-5,shadow:false});
  rr(c,118,700,590,80,40);c.strokeStyle=WH;c.lineWidth=3;c.stroke();txt(c,'No YAML degree required',413,741,{font:F(600,38),col:WH,align:'center',shadow:false})}
 if(V===1){txt(c,'How Kubernetes works',110,150,{font:F(700,120),col:WH,ls:-4.5,shadow:false});mono(c,'nodes · pods · service · control plane',116,250,1,{col:G2,size:34,ls:1});
  miniWorld(c,280,430,1.0,{cp:true,svc:true,newPod:true,bars:true})}
 if(V===2){kick(c,'02:00  ·  production',120,140,1,{size:28});txt(c,'Your server died.',110,290,{font:F(700,150),col:WH,ls:-6,shadow:false});txt(c,'Nobody woke up.',110,440,{font:F(700,150),col:G2,ls:-6,shadow:false});
  miniWorld(c,330,560,.92,{dead:true,newPod:true,move:true,frame:false})}}});
POSTCFG=()=>({BLM:.1,CA:0,WARM:0,DIRT:0});
