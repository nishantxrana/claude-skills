// YouTube thumbnail variants: thumb.html?v=0|1|2  (rendered at t=0 as a single scene)
const V=+(new URLSearchParams(location.search).get('v')||0);
SCN.length=0;
SCN.push({s:0,f:(c,t,u)=>{
 if(V===0){bg(c,0,{tint:'#2a1c5a',kx:560,ky:480,grid:.03,dust:0});
  W3.draw(c,{cam:[3.0,2.3,13],look:[3.0,2.2,0],fov:28,floor:1,grid:.4,logo:{s:.85,x:0,y:2.3,ry:.38,rx:.06,parts:[1,1,1,1]},items:[],rim:110,key:2.8,fogN:10,fogF:30});
  glow(c,560,480,520,'rgba(143,92,255,A)',.25);
  txt(c,'Terraform',990,400,{font:F(800,180),ls:-4,blur:30});txt(c,'in 9 minutes',990,580,{font:F(800,140),ls:-3,col:GOLD,blur:30});
  rr(c,996,690,600,74,37);c.fillStyle='rgba(143,92,255,.9)';c.fill();txt(c,'Even your manager gets it',1296,728,{font:F(700,40),align:'center',col:'#fff',shadow:false});}
 if(V===1){bg(c,0,{grid:0,dust:0,tint:'#1c1840'});
  W3.draw(c,{cam:[16,12,18],look:[0,0,0],fov:32,items:G300.map(g=>{const d=g.x+g.z*.3;const on=d<2;return {x:g.x,z:g.z,s:on?1:Math.max(0,1-(d-2)*.25),col:on?PURC:REDC,y:on?0:-.2}}),rim:85});
  const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(4,5,12,.9)');g.addColorStop(.55,'rgba(4,5,12,.2)');g.addColorStop(1,'rgba(4,5,12,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
  txt(c,'300 servers.',110,380,{font:F(800,140),ls:-3,blur:30});txt(c,'One command.',110,540,{font:F(800,140),ls:-3,col:PUR,blur:30});icon(c,'terraform',180,780,150,1,{glow:'rgba(143,92,255,A)'});}
 if(V===2){bg(c,0,{tint:'#2a1428',kx:500,ky:400,grid:.03,dust:0});
  consoleUI(c,90,190,820,620,0,{body:(c,x,y,w,h)=>{txt(c,'Instances',x,y+14,{font:F(700,26),shadow:false});for(let i=0;i<6;i++){const yy=y+70+i*52;c.fillStyle=RED;c.beginPath();c.arc(x+22,yy,6,0,7);c.fill();txt(c,'prod-web-00'+(i+1),x+44,yy,{font:MONO(500,19),shadow:false});txt(c,'terminated',x+300,yy,{font:F(600,18),col:RED,shadow:false})}}});
  stamp(c,9,0,'ClickOps',500,500,{col:RED,size:90,rot:-.08});
  panel(c,1010,190,820,620,{title:'main.tf'});code(c,1110,320,['resource "aws_instance" "web" {','  count         = 300','  instance_type = "t3.micro"','}'],{size:30,cursor:false});
  txt(c,'→',960,500,{font:F(800,110),align:'center',col:GOLD,blur:30});txt(c,'Stop clicking.',960,950,{font:F(800,110),align:'center',ls:-2,blur:30});}
}});
POSTCFG=()=>({BLM:.55,L:[560,380],R:V===0?.2:0});
