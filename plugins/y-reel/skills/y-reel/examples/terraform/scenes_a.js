/* Part A: cold open, title, ch1 the mess, ch2 history, ch3 declarative */
const CHN={};(window.CHAPTERS||[]).forEach((c,i)=>CHN[c[0]]=[i,c[1]]);
const chap=(c,t,si)=>{const x=CHN[si];if(x&&x[0]>0)chapterTitle(c,t,st(si)+.15,x[0],x[1])};
// generic cloud console mock (no real brand): sidebar, header, table of instances
function consoleUI(c,x,y,w,h,t,o={}){panel(c,x,y,w,h,{title:o.title||'console.cloud — Instances',al:o.al});const al=o.al??1;c.save();c.globalAlpha*=al;
 c.fillStyle='rgba(255,255,255,.03)';c.fillRect(x,y+53,220,h-53);['Dashboard','Instances','Networks','Firewalls','Storage','Databases','Load balancers','IAM'].forEach((s,i)=>{const on=i===(o.nav??1);if(on){c.fillStyle='rgba(143,92,255,.18)';c.fillRect(x+8,y+74+i*46,204,38)}txt(c,s,x+30,y+93+i*46,{font:F(500,19),col:on?INK:DIM,shadow:false})});
 if(o.body)o.body(c,x+240,y+70,w-260,h-90);c.restore()}
function dropdown(c,x,y,w,label,val,t,openA=0){txt(c,label,x,y-26,{font:F(500,17),col:DIM,shadow:false});rr(c,x,y-20,w,44,8);c.fillStyle='rgba(255,255,255,.05)';c.fill();c.strokeStyle='rgba(160,170,255,.3)';c.lineWidth=1.5;c.stroke();
 txt(c,val,x+16,y+2,{font:F(500,19),shadow:false});c.fillStyle=DIM;c.beginPath();c.moveTo(x+w-28,y-3);c.lineTo(x+w-16,y-3);c.lineTo(x+w-22,y+5);c.fill();
 if(openA>0){c.save();c.globalAlpha*=openA;rr(c,x,y+30,w,150,8);c.fillStyle='rgba(28,30,52,.98)';c.fill();c.stroke();['t3.micro','t3.small','t3.medium','m5.large'].forEach((s,i)=>{if(i===2){c.fillStyle='rgba(143,92,255,.25)';c.fillRect(x+4,y+38+i*34,w-8,32)}txt(c,s,x+16,y+54+i*34,{font:F(500,18),shadow:false})});c.restore()}}
function cursor(c,x,y,click=0){c.save();c.translate(x,y);if(click>0){c.strokeStyle=`rgba(255,255,255,${.7*(1-click)})`;c.lineWidth=2;c.beginPath();c.arc(0,0,10+26*click,0,7);c.stroke()}
 c.scale(1.25,1.25);c.beginPath();c.moveTo(0,0);c.lineTo(0,22);c.lineTo(6,17);c.lineTo(10,26);c.lineTo(14,24);c.lineTo(10,15);c.lineTo(17,15);c.closePath();c.fillStyle='#fff';c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=8;c.fill();c.strokeStyle='#111';c.lineWidth=1.2;c.stroke();c.restore()}
// path for a moving cursor through waypoints [[t,x,y],...]
function cpath(t,pts){if(t<=pts[0][0])return pts[0].slice(1);for(let i=1;i<pts.length;i++)if(t<pts[i][0]){const a=eio((t-pts[i-1][0])/(pts[i][0]-pts[i-1][0]));return [lerp(pts[i-1][1],pts[i][1],a),lerp(pts[i-1][2],pts[i][2],a)]}return pts[pts.length-1].slice(1)}
const PURC=[.78,.55,1.15],GRNC=[.45,1.1,.7],REDC=[1.3,.35,.3],AMBC=[1.25,.8,.3],WHC=[.9,.9,1.05];

// ---------- S: cold open console click ----------
SCN.push({s:0,tr:'fade',f:(c,t,u)=>{photo(c,'aisle',1.08+u*.012,-.2+u*.02,0,{br:.55,vig:.85});
 const tc=wt(0,/^clicked/);eyebrow(c,'Friday · 18:02',ap(t,.4,.6),110,100);
 const al=ap(t,st(0)+.6,.5),y0=lerp(600,250,eo((t-st(0)-.6)/.7));
 consoleUI(c,360,y0,1200,620,t,{al,body:(c,x,y,w,h)=>{txt(c,'Instances (300)',x,y+14,{font:F(700,26),shadow:false});
  for(let i=0;i<7;i++){const yy=y+70+i*52;c.fillStyle=i%2?'rgba(255,255,255,.02)':'rgba(255,255,255,.04)';c.fillRect(x,yy-22,w,48);c.fillStyle=GRN;c.beginPath();c.arc(x+22,yy,6,0,7);c.fill();
   txt(c,`prod-web-${String(i+1).padStart(3,'0')}`,x+44,yy,{font:MONO(500,19),shadow:false});txt(c,'running',x+340,yy,{font:F(500,18),col:GRN,shadow:false});txt(c,'m5.large',x+520,yy,{font:MONO(500,18),col:DIM,shadow:false})}
  // confirm dialog
  const da=ap(t,tc-1.3,.35);if(da>0){c.save();c.globalAlpha*=da;c.fillStyle='rgba(0,0,0,.45)';c.fillRect(x-240,y-20,w+260,h+40);const dx=x+w/2-300,dy=y+120;panel(c,dx,dy,600,250,{bar:false,fill:'rgba(26,24,44,.98)',stroke:'rgba(255,107,91,.5)'});
   txt(c,'Terminate 300 instances?',dx+40,dy+56,{font:F(700,28),shadow:false});txt(c,'This action cannot be undone.',dx+40,dy+100,{font:F(500,19),col:DIM,shadow:false});
   rr(c,dx+260,dy+160,130,52,10);c.fillStyle='rgba(255,255,255,.06)';c.fill();txt(c,'Cancel',dx+325,dy+187,{font:F(600,20),align:'center',shadow:false});
   const pr=ap(t,tc,.15);rr(c,dx+410,dy+160,150,52,10);c.fillStyle=pr>0?'#ff8a7a':RED;c.fill();txt(c,'Terminate',dx+485,dy+187,{font:F(700,20),align:'center',col:'#1a0b0b',shadow:false});c.restore()}}});
 const [mx,my]=cpath(t,[[tc-1.6,1500,900],[tc-.15,1186,722],[tc+5,1190,724]]);cursor(c,mx,my,ring(t,tc,.5));
 const fl=ring(t,tc+.05,.35);if(fl){c.fillStyle=`rgba(255,90,70,${.25*(1-fl)})`;c.fillRect(0,0,W,H)}}});

// ---------- S: 300 servers vanish ----------
const G300=rackGrid(20,15,1.15,1.5);
SCN.push({s:1,tr:'cut',f:(c,t,u)=>{bg(c,t,{grid:0,dust:0});const tg=wt(1,/^Gone/);
 const cz=lerp(1,1.08,eio(u/10));
 W3.draw(c,{cam:[16*cz,13*cz,18*cz],look:[0,0,0],fov:32,exp:1,items:G300.map(g=>{const d=Math.hypot(g.x,g.z)/20,a=(t-(tg-.35+d*.9));const red=cl(a/.25,0,1);const s=1-eo((a-.2)/.45);return {x:g.x,z:g.z,s:Math.max(0,s),col:[lerp(PURC[0],REDC[0],red),lerp(PURC[1],REDC[1],red),lerp(PURC[2],REDC[2],red)],y:-(1-s)*.6}}),rim:lerp(60,20,ap(t,tg,1))});
 const n=Math.round(300*(1-cl((t-tg+.3)/1.6,0,1)));txt(c,fmtN(n),W-120,140,{font:MONO(700,84),align:'right',col:n>0?INK:RED,al:ap(t,st(1)-.1,.3)*(1-ap(t,st(2)+.4,.5))});
 txt(c,'servers',W-120,205,{font:F(600,26),align:'right',col:DIM,al:ap(t,st(1),.3)*(1-ap(t,st(2)+.4,.5))});
 // line 2: no documentation
 const a2=ap(t,wt(2,/^wrote/),.4)*(1-ap(t,st(3)-.1,.3));if(a2>0){c.save();c.globalAlpha*=a2;G.file(c,960,470,170,INK);cross(c,960,470,150,ap(t,wt(2,/^built/),.5));label(c,960,640,'No documentation',1,{size:36});c.restore()}
 const a3=ap(t,wt(2,/^left/),.4);if(a3>0)label(c,960,700,'The person who built it: gone two years',a3*(1-ap(t,st(3),.3)),{size:28,col:DIM,w:500});
 if(t>st(3)-.1){kinetic(c,t,wt(3,/^Days/),[['Days?',GOLD]],760,560,{size:120});kinetic(c,t,wt(3,/^Weeks/),[['Weeks?',RED]],1200,560,{size:120})}}});

// ---------- S: same Friday, terraform apply ----------
SCN.push({s:4,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#221a46'});bokeh(c,t,8);
 kinetic(c,t,st(4)+.1,[['Same',INK],['Friday.',INK]],960,200,{size:64,w:700});kinetic(c,t,wt(4,/^company/),[['Different',DIM],['company.',PUR]],960,280,{size:44,w:600,al:.9});
 const t5=st(5);terminal(c,420,380,1080,460,t,[['$ terraform apply -auto-approve',wt(5,/^types/),18],['',wt(5,/^command/)+.5],['Plan: 300 to add, 0 to change, 0 to destroy.',wt(5,/^command/)+.7],['aws_vpc.main: Creating...',wt(5,/^command/)+1.0],['aws_subnet.app[0]: Creating...',wt(5,/^command/)+1.2]],{size:24});}});

// ---------- S: rebuild ----------
SCN.push({s:5,w:/^minutes/,tr:'push',f:(c,t,u)=>{bg(c,t,{grid:0,dust:0,tint:'#1c1840'});const t0=wt(5,/^minutes/);
 const zz=lerp(1.15,1,eo(u/6));
 W3.draw(c,{cam:[16*zz+u*.2,12*zz,18*zz],look:[0,0,0],fov:32,items:G300.map(g=>{const d=Math.hypot(g.x,g.z)/20+hash(g.i)*.25,a=(t-(t0+.1+d*1.6));const s=back(cl(a/.5,0,1),1.2);return {x:g.x,z:g.z,s:Math.max(0,s),col:PURC,y:(1-cl(a/.5,0,1))*2.5}}),rim:80});
 const ok=ap(t,t0+2.4,.4);if(ok>0){panel(c,560,880,800,90,{bar:false,al:ok,fill:'rgba(12,20,18,.85)',stroke:'rgba(94,227,155,.5)'});txt(c,'Apply complete!  Resources: 300 added, 0 changed, 0 destroyed.',960,925,{font:MONO(600,22),col:GRN,align:'center',al:ok,shadow:false})}
 if(t>wt(5,/^Exactly/))label(c,960,120,'Exactly as it was.',ap(t,wt(5,/^Exactly/),.4),{size:44,w:700})}});

// ---------- S: infrastructure as code ----------
const IAC=['resource "aws_instance" "web" {','  ami           = data.aws_ami.ubuntu.id','  instance_type = "t3.micro"','}','','resource "aws_vpc" "main" {','  cidr_block = "10.0.0.0/16"','}'];
SCN.push({s:6,tr:'cross',f:(c,t,u)=>{bg(c,t,{tint:'#1e1842'});
 c.save();c.globalAlpha=.16;code(c,200,180+((u*14)%40),IAC.concat(IAC),{size:24,cursor:false,nums:false});c.restore();
 const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(6,7,16,.9)');g.addColorStop(.5,'rgba(6,7,16,.35)');g.addColorStop(1,'rgba(6,7,16,.9)');c.fillStyle=g;c.fillRect(0,0,W,H);
 txt(c,'Not magic.',960,lerp(540,330,ap(t,wt(6,/^idea/),.5)),{font:F(700,lerp(84,40,ap(t,wt(6,/^idea/),.5))),align:'center',col:DIM,al:ap(t,st(6)+.1,.4)*(1-ap(t,wt(6,/^idea/),.4)*.5)});
 kinetic(c,t,wt(6,/^infrastructure/),[['Infrastructure',INK],['as',DIM],['Code',PUR]],960,540,{size:132,w:800,step:.18});
 const la=ap(t,wt(6,/^code/)+.4,.5);c.fillStyle=GOLD;c.fillRect(960-lerp(0,300,eo(la)),640,lerp(0,600,eo(la)),4);
 txt(c,'IaC',960,720,{font:MONO(700,40),align:'center',col:GOLD,al:la,ls:8})}});

// ---------- S: Terraform logo reveal (3D) ----------
SCN.push({s:7,tr:'push',f:(c,t,u)=>{bg(c,t,{grid:0,tint:'#2a1c5a',kx:960,ky:500});
 const p=i=>eo((u-.15-i*.18)/.7);W3.draw(c,{cam:[0,2.1,13],look:[0,2,0],fov:28,floor:1,grid:.5,logo:{s:1.15,y:2.1,ry:Math.sin(u*.5)*.35-.1,rx:.05,parts:[p(0),p(1),p(2),p(3)]},items:[],rim:90,key:2.6,fogN:10,fogF:30});
 glow(c,960,500,520,'rgba(143,92,255,A)',.18*ap(t,st(7),1));txt(c,'Terraform',960,860,{font:F(800,76),align:'center',ls:-1,al:ap(t,wt(7,/^Terraform/),.5)});
 txt(c,'took infrastructure as code mainstream',960,930,{font:F(500,28),align:'center',col:DIM,al:ap(t,wt(7,/^mainstream/),.5)})}});

// ---------- S: what you'll learn ----------
const TOP=[['Providers',/^providers/,(c,x,y,s)=>G.cloud(c,x,y,s,CY)],['State',/^state/,(c,x,y,s)=>G.file(c,x,y,s,GOLD,'tf')],['Plan & apply',/^plan/,(c,x,y,s)=>{rr(c,x-s*.5,y-s*.36,s,s*.72,s*.08);c.fillStyle='#14162a';c.fill();c.strokeStyle=GRN;c.lineWidth=s*.035;c.stroke();txt(c,'$_',x,y,{font:MONO(700,s*.32),col:GRN,align:'center',shadow:false})}],
 ['Modules',/^modules/,(c,x,y,s)=>{for(let i=0;i<3;i++){rr(c,x-s*.42+i*s*.14,y-s*.3-i*s*.08+s*.1,s*.56,s*.46,s*.06);c.fillStyle='#1d1f38';c.fill();c.strokeStyle=PUR;c.lineWidth=s*.03;c.stroke()}}],['The licence fight',/^licence/,(c,x,y,s)=>G.file(c,x,y,s,RED,'BSL')]];
SCN.push({s:8,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#1a1838'});eyebrow(c,'In the next ten minutes',ap(t,st(8),.5),110,140);
 TOP.forEach(([name,re,gl],i)=>{const t0=wt(8,re),x=300+i*330,y=520,a=t-t0;if(a<=0)return;const k=spr(a,1.5,.5);c.save();c.globalAlpha=cl(a/.25,0,1);c.translate(x,y+(1-k)*60);
  panel(c,-140,-170,280,340,{bar:false,fill:'rgba(20,20,40,.9)'});gl(c,0,-40,120);txt(c,name,0,100,{font:F(700,28),align:'center'});c.restore()});
 const sp=ap(t,wt(8,/^split/),.5);if(sp>0){txt(c,'split the community in two',1620,760,{font:F(600,24),col:RED,align:'center',al:sp})}}});

// ---------- S: read it like a story -> title card ----------
const STORY=['terraform {','  required_providers {','    aws = { source = "hashicorp/aws" }','  }','}','','resource "aws_instance" "web" {','  instance_type = "t3.micro"','}'];
SCN.push({s:9,tr:'cross',f:(c,t,u)=>{bg(c,t,{tint:'#1e1842'});const tE=se(9)+.15,tc=u;
 const fa=1-ap(t,tE,.5);if(fa>0){c.save();c.globalAlpha=fa;panel(c,560,250,800,560,{title:'main.tf'});code(c,660,360,STORY,{size:26,shown:typed(t,st(9)+.2,60)});c.restore()}
 const ta=ap(t,tE+.2,.6);if(ta>0){const lu=t-tE;W3.draw(c,{al:ta,cam:[0,2,12.5],look:[0,2.3,0],fov:28,floor:1,grid:.35,logo:{s:.95,y:2.6,ry:-.5+lu*.25,rx:.06,parts:[1,1,1,1].map((_,i)=>eo((lu-i*.12)/.8))},items:[],rim:90,fogN:10,fogF:28});
  kinetic(c,t,tE+.6,[['TERRAFORM',INK]],960,800,{size:110,w:800,ls:14});txt(c,'From ClickOps to code: the complete explainer',960,890,{font:F(500,30),align:'center',col:DIM,al:ap(t,tE+1.3,.6)});
  c.fillStyle=GOLD;const lw=lerp(0,420,eo((t-tE-1)/.8));c.fillRect(960-lw/2,850,lw,3)}}});

// ================= CH1: the mess =================
SCN.push({s:10,tr:'fade',f:(c,t,u)=>{photo(c,'cables',1.06+u*.01,0,-.3+u*.03,{br:.62,sat:.7,vig:.8});chap(c,t,10);
 label(c,1500,520,'Built by hand',ap(t,wt(11,/^hand/),.4),{size:46,w:700,dot:GOLD})}});
SCN.push({s:12,tr:'push',f:(c,t,u)=>{bg(c,t,{grid:.03});const t12=st(12),t13=wt(13,/^click/);
 const scr=Math.min(20,1+Math.floor(cl((t-t12)/(t13-t12+.5),0,1)*19));
 consoleUI(c,240,150,1440,780,t,{nav:[1,2,3,4,1,6][Math.floor(scr/3.5)%6],title:`console.cloud — Create instance  (step ${scr} of 20)`,body:(c,x,y,w,h)=>{const ph=scr%4;
  txt(c,['Choose an image','Choose a size','Configure network','Add storage'][ph],x,y+14,{font:F(700,28),shadow:false});
  dropdown(c,x,y+110,360,'Region','eu-west-1',t);dropdown(c,x+400,y+110,360,'Instance type','t3.medium',t,ph===1?ap(t,t12+1,.2):0);dropdown(c,x,y+230,360,'Network','vpc-0a3f… (default?)',t);dropdown(c,x+400,y+230,360,'Subnet','subnet-7c1… ',t);
  dropdown(c,x,y+350,360,'Security group','launch-wizard-14',t);rr(c,x+w-220,y+h-80,200,54,10);c.fillStyle=PUR;c.fill();txt(c,'Next  →',x+w-120,y+h-53,{font:F(700,20),align:'center',shadow:false})}});
 const ph=(t*1.3)%1;const [mx,my]=[lerp(1000,1560,sm(ph*2))-lerp(0,560,sm(ph*2-1)),lerp(600,880,sm(ph*2))-lerp(0,280,sm(ph*2-1))];if(t<t13+.3)cursor(c,mx,my,ph>.48&&ph<.7?(ph-.48)/.22:0);
 if(t>t13-.2){c.fillStyle=`rgba(4,5,12,${.6*ap(t,t13,.3)})`;c.fillRect(0,0,W,H);stamp(c,t,t13,'ClickOps',960,520,{col:GOLD,size:120,rot:-.06})}}});
// staging vs production drift (3D)
const ENVA=rackGrid(3,3,1.2,1.5,-4.2,0),ENVB=rackGrid(3,3,1.2,1.5,4.2,0);
SCN.push({s:14,tr:'cross',f:(c,t,u)=>{bg(c,t,{grid:0,dust:0});const td=wt(15,/^drift/),ts=wt(16,/^snowflake/);
 const dr=eo((t-td)/2.5),sn=eo((t-ts)/1.2);
 const items=ENVA.map(g=>({x:g.x,z:g.z,col:PURC})).concat(ENVB.map(g=>{const h=hash(g.i*3.3);return {x:g.x+(h-.5)*.5*dr,z:g.z+(hash(g.i*5.1)-.5)*.6*dr,h:1+(h-.5)*.9*dr+sn*(hash(g.i*9.7)-.3)*.6,rot:(h-.5)*.5*dr,
  col:sn>0?[lerp(PURC[0],[1.2,.4,1,.4,1.1,.9,1.2,.5,.8][g.i],sn),lerp(PURC[1],[.6,1,.4,.9,.5,1.1,.9,.6,.4][g.i],sn),lerp(PURC[2],[.3,.7,1.2,1.2,.4,.6,.4,1.2,1][g.i],sn)]:[lerp(PURC[0],AMBC[0],dr*.6),lerp(PURC[1],AMBC[1],dr*.6),lerp(PURC[2],AMBC[2],dr*.6)]}}));
 W3.draw(c,{cam:[0,9,15],look:[0,.6,0],fov:34,items,rim:50});
 const pA=W3.proj(-4.2,3.4,0),pB=W3.proj(4.2,3.4,0);label(c,pA[0],pA[1],'Staging',ap(t,wt(15,/^Staging/),.4),{size:34,dot:PUR});label(c,pB[0],pB[1],'Production',ap(t,wt(15,/^production/),.4),{size:34,dot:dr>.3?GOLD:PUR});
 if(t>wt(14,/^again/)-.2&&t<td)label(c,960,940,'…until you need to do it again.',ap(t,wt(14,/^again/),.4),{size:30,col:DIM,w:500});
 if(sn>0){['unique','fragile','impossible to reproduce'].forEach((s,i)=>{const t0=wt(16,[/^unique/,/^fragile/,/^impossible/][i]);label(c,560+i*400,930,s,ap(t,t0,.35),{size:34,col:[CY,GOLD,RED][i],w:600})});
  ENVB.forEach((g,i)=>{if(i%3)return;const p=W3.proj(g.x,2.4,g.z);c.save();c.globalAlpha=sn;c.translate(p[0],p[1]);c.strokeStyle='#dff3ff';c.lineWidth=3;for(let k=0;k<6;k++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-22);c.moveTo(0,-13);c.lineTo(6,-18);c.moveTo(0,-13);c.lineTo(-6,-18);c.stroke()}c.restore()})}}});
// scripts: run twice -> duplicates, run after manual change -> error
SCN.push({s:17,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#1a1a30'});eyebrow(c,'Scripts: steps, in order',ap(t,st(17),.4),110,120);
 const a=wt(17,/^steps/),b=wt(18,/^Run/),d=wt(19,/^Run/);
 terminal(c,160,190,1000,760,t,[['$ ./create_servers.sh',st(17)+.4,22],['creating network...     done',a+.2],['creating web-1...       done',a+.6],['creating web-2...       done',a+1.0],['',b-.2],['$ ./create_servers.sh',b,22],['creating network...     done',b+.9],['creating web-1...       done',b+1.2],['creating web-2...       done',b+1.5],['',d-.2],['$ ./create_servers.sh',d,22],['creating network...',d+.9],['Error: firewall "web-sg" already exists, but its ports changed',wt(19,/^breaks/)-.3]],{title:'bash — create_servers.sh',size:22});
 // inventory on the right
 const n=t<b+1.2?(t>a+1?2:t>a+.6?1:0):(t>b+1.5?4:3);c.save();txt(c,'Servers running',1300,260,{font:F(600,26),col:DIM,al:ap(t,a,.4)});
 for(let i=0;i<n;i++){const dup=i>=2;const x=1330+(i%2)*190,y=380+Math.floor(i/2)*190;G.server(c,x+60,y,120,dup?RED:PUR);txt(c,`web-${(i%2)+1}`,x+60,y+90,{font:MONO(500,20),align:'center',col:dup?RED:INK})}
 if(t>b+1.5)label(c,1520,800,'Two of everything',ap(t,b+1.6,.4),{size:34,col:RED,w:700});c.restore()}});
// blueprint: describe the result
SCN.push({s:20,tr:'cross',f:(c,t,u)=>{const g=c.createRadialGradient(960,500,50,960,540,1300);g.addColorStop(0,'#14306a');g.addColorStop(1,'#050c22');c.fillStyle=g;c.fillRect(-100,-100,W+200,H+200);
 c.save();c.strokeStyle='rgba(160,200,255,.10)';c.lineWidth=1;for(let x=0;x<W;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<H;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}c.restore();
 const t0=st(20),tr=wt(20,/^result/);
 ['1. create network','2. create subnet','3. open port 443','4. launch server','5. attach disk','6. hope'].forEach((s,i)=>{txt(c,s,180,330+i*64,{font:MONO(500,28),col:'rgba(200,220,255,.8)',al:ap(t,t0+.1+i*.1,.3)});const p=ap(t,wt(20,/^describe/)+i*.08,.3);if(p>0)line(c,170,330+i*64,170+lerp(0,tw(c,s,MONO(500,28))+20,p),330+i*64,RED,3)});
 // drawn target: server stack inside network box
 const p=eo((t-tr+.4)/1.6);c.save();c.strokeStyle='#cfe2ff';c.lineWidth=2.5;c.setLineDash([1400]);c.lineDashOffset=1400*(1-p);rr(c,1000,250,700,520,20);c.stroke();rr(c,1080,340,540,360,14);c.stroke();
 for(let i=0;i<3;i++){rr(c,1200,400+i*90,300,64,8);c.stroke()}c.restore();
 txt(c,'network: 10.0.0.0/16',1020,230,{font:MONO(500,22),col:'#cfe2ff',al:p});txt(c,'subnet: 10.0.1.0/24',1100,325,{font:MONO(500,20),col:'#cfe2ff',al:p});txt(c,'3 × web server, port 443 open',1350,740,{font:MONO(500,20),col:'#cfe2ff',align:'center',al:p});
 label(c,960,920,'Describe the result. Let a tool find the steps.',ap(t,wt(20,/^tool/),.5),{size:40,w:700})}});

// ================= CH2: history =================
// timeline world: x positions per year; camera pans
const YX=y=>(y-2011)*420;
function timelineBase(c,t,camX,o={}){bg(c,t,{tint:'#1d1a3e',grid:.025});c.save();c.translate(960-camX,0);
 c.strokeStyle='rgba(200,190,255,.35)';c.lineWidth=3;c.beginPath();c.moveTo(-600,640);c.lineTo(YX(2026),640);c.stroke();
 for(let y=2011;y<=2025;y++){const x=YX(y);line(c,x,628,x,652,'rgba(200,190,255,.5)',3);txt(c,String(y),x,690,{font:MONO(600,26),align:'center',col:'rgba(220,220,255,.6)'})}
 return ()=>c.restore()}
function ycard(c,t,t0,x,title,sub,o={}){const a=t-t0;if(a<=0)return;const k=spr(a,1.5,.55);c.save();c.globalAlpha*=cl(a/.3,0,1);
 line(c,x,640,x,640-200*eo(a/.5),o.col||PUR,3);c.fillStyle=o.col||PUR;c.beginPath();c.arc(x,640,10*k,0,7);c.fill();glow(c,x,640,60,'rgba(143,92,255,A)',.5);
 c.translate(x,400+(1-k)*30);c.scale(1.25,1.25);panel(c,-210,-120,420,o.h||200,{bar:false,fill:'rgba(22,20,44,.95)'});txt(c,title,-180,-75,{font:F(700,30)});txt(c,sub,-180,-35,{font:F(500,20),col:DIM});if(o.draw)o.draw(c);c.restore()}
SCN.push({s:21,tr:'push',f:(c,t,u)=>{const t21=st(21),t23=st(23);const camX=lerp(YX(2011)+300,YX(2014)+80,eio((t-t23+1.5)/2.2));const done=timelineBase(c,t,camX);
 ycard(c,t,t21+.3,YX(2011),'2011','An idea on a blog: describe all',{draw:c=>{txt(c,'infrastructure in code, any cloud',-180,-8,{font:F(500,20),col:DIM});G.user(c,140,40,70,DIM)}});
 ycard(c,t,wt(22,/^HashiCorp/),YX(2012)+120,'HashiCorp','builds it themselves',{h:150,col:CY});
 ycard(c,t,wt(23,/^shipped/),YX(2014)+80,'July 2014','Terraform 0.1 ships',{h:250,draw:c=>{icon(c,'terraform',-150,30,70);txt(c,'v0.1',-100,32,{font:MONO(700,30),col:PUR});
  icon(c,'amazonwebservices',40,40,90,ap(t,wt(23,/^AWS/),.3),{tile:true});icon(c,'digitalocean',150,40,80,ap(t,wt(23,/^DigitalOcean/),.3),{tile:true})}});
 done();chap(c,t,21)}});
SCN.push({s:24,tr:'cross',f:(c,t,u)=>{bg(c,t,{tint:'#1b1838'});eyebrow(c,'Terraform downloads (illustrative shape)',ap(t,st(24),.4),160,130);
 const X0=200,X1=1720,Y0=900,Y1=220,yx=y=>lerp(X0,X1,(y-2014.5)/(2026-2014.5));
 line(c,X0,Y0,X1,Y0,'rgba(220,220,255,.3)',2);for(let y=2015;y<=2025;y+=2)txt(c,String(y),yx(y),Y0+34,{font:MONO(500,20),align:'center',col:DIM});
 const f=y=>y<2016?.03+.01*(y-2014.5):.045+Math.pow((y-2016)/9.5,2.1)*.95;const tf=wt(25,/^exploded/),grow=y=>y<2016?1:cl((t-tf+.6)/2.6*1.0,0,1)*(9.5)+2016>=y?1:0;
 const ymax=lerp(2016,2025.9,cl((t-tf+.5)/3.2,0,1)),yflat=lerp(2014.5,2016,cl((t-st(24))/1.8,0,1));const yE=t>tf-.5?ymax:yflat;
 c.save();c.lineWidth=5;c.strokeStyle=PUR;c.shadowColor=PUR;c.shadowBlur=20;c.beginPath();for(let y=2014.5;y<=yE;y+=.05){const px=yx(y),py=lerp(Y0,Y1,f(y));y===2014.5?c.moveTo(px,py):c.lineTo(px,py)}c.stroke();c.restore();
 const ga=c.createLinearGradient(0,Y1,0,Y0);ga.addColorStop(0,'rgba(143,92,255,.25)');ga.addColorStop(1,'rgba(143,92,255,0)');c.fillStyle=ga;c.beginPath();c.moveTo(yx(2014.5),Y0);for(let y=2014.5;y<=yE;y+=.05)c.lineTo(yx(y),lerp(Y0,Y1,f(y)));c.lineTo(yx(yE),Y0);c.fill();
 label(c,yx(2015.3),Y0-90,'18 months: almost flat',ap(t,wt(24,/^barely/),.4)*(1-ap(t,tf,.5)*.6),{size:28,col:DIM,w:500});
 stamp(c,t,wt(24,/^shutting/),'Shut it down?',yx(2015.6),560,{col:RED,size:48,al:1-ap(t,tf+.2,.5)});
 const t26=st(26);if(t>t26){const p=yx(2021.45),py=lerp(Y0,Y1,f(2021.45));c.fillStyle=GOLD;c.beginPath();c.arc(p,py,9*spr(t-wt(26,/^June/),1.6,.5),0,7);c.fill();callout(c,t,wt(26,/^June/),p,py,p-260,py-120,'v1.0 · June 2021',{dot:GOLD,col:GOLD})}
 const pa=ap(t,wt(26,/^three/),.4);if(pa>0){const n=3000*eo((t-wt(26,/^three/))/1.4);txt(c,fmtN(n)+'+',1700,330,{font:MONO(700,80),align:'right',col:INK,al:pa});txt(c,'providers in the Terraform Registry',1700,400,{font:F(500,24),align:'right',col:DIM,al:pa})}}});

// ================= CH3: declarative =================
SCN.push({s:27,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#1c1a3c'});chap(c,t,27);const td=wt(27,/^declarative/);
 const L=ap(t,st(28)-.2,.5),R=ap(t,wt(28,/^write/,1),.5);
 panel(c,170,200,700,560,{title:'imperative.sh',al:L});c.save();c.globalAlpha=L;code(c,240,300,['create_vpc --cidr 10.0.0.0/16','wait_until_ready','create_subnet --vpc $VPC_ID','open_port 443','launch_instance --subnet $SUBNET','if failed: retry 3 times'],{size:24,lang:'sh',cursor:false});c.restore();
 txt(c,'HOW: every step',520,820,{font:F(700,34),align:'center',col:RED,al:L});cross(c,520,480,220,ap(t,wt(28,/^steps/),.4)*.0);
 panel(c,1050,200,700,560,{title:'main.tf',al:R});c.save();c.globalAlpha=R;code(c,1120,300,['resource "aws_vpc" "main" {','  cidr_block = "10.0.0.0/16"','}','','resource "aws_instance" "web" {','  subnet_id = aws_subnet.app.id','}'],{size:24,cursor:false});c.restore();
 txt(c,'WHAT: the end result',1400,820,{font:F(700,34),align:'center',col:GRN,al:R});
 if(t<st(28)-.2){txt(c,'The core idea',960,380,{font:F(600,40),align:'center',col:DIM,al:ap(t,st(27)+.1,.4)});kinetic(c,t,td,[['Declarative',PUR]],960,540,{size:140})}}});
function pizza(c,x,y,r,rot=0){c.save();c.translate(x,y);c.rotate(rot);const g=c.createRadialGradient(-r*.2,-r*.2,r*.1,0,0,r);g.addColorStop(0,'#f3c46b');g.addColorStop(.85,'#e0a24a');g.addColorStop(1,'#b8702e');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
 c.fillStyle='#ffe28a';c.beginPath();c.arc(0,0,r*.82,0,7);c.fill();for(let i=0;i<9;i++){const a=hash(i*3.1)*6.28,d=hash(i*7.7)*r*.6;c.fillStyle='#c7412f';c.beginPath();c.arc(Math.cos(a)*d,Math.sin(a)*d,r*.1,0,7);c.fill()}
 c.strokeStyle='rgba(120,60,20,.35)';c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-r*Math.cos(i*.785),-r*Math.sin(i*.785));c.lineTo(r*Math.cos(i*.785),r*Math.sin(i*.785));c.stroke()}c.restore()}
SCN.push({s:29,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#2a1c30',kx:900,ky:300});const tp=wt(30,/^pizza/),tk=wt(30,/^kitchen/),t31=st(31);
 // order ticket
 const ta=ap(t,st(29)+.3,.5);c.save();c.globalAlpha=ta;c.translate(470,520);c.rotate(-.05);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=30;c.fillStyle='#f4efe4';c.fillRect(-180,-240,360,480);c.shadowBlur=0;
 txt(c,'ORDER #42',0,-190,{font:MONO(700,30),col:'#2a2533',align:'center',shadow:false});c.fillStyle='#2a2533';c.fillRect(-140,-160,280,2);
 txt(c,'1 × pizza',-140,-100,{font:MONO(700,32),col:'#2a2533',shadow:false,al:ap(t,tp,.3)});txt(c,'+ extra cheese',-140,-50,{font:MONO(500,28),col:'#2a2533',shadow:false,al:ap(t,wt(30,/^cheese/),.3)});
 txt(c,'what you want',0,170,{font:F(600,24),col:'#7a4fd0',align:'center',shadow:false,al:ap(t,tp+.4,.4)});c.restore();
 arrow(c,t,wt(30,/^walk/)-.3,690,520,1060,520,{col:GOLD,lw:4,packets:2});
 // kitchen box
 const ka=ap(t,wt(30,/^walk/),.4),lit=ap(t,t31,.5);node(c,t,wt(30,/^walk/),1380,520,520,420,'',{lit:lit*1.5,stroke:lit>0?PUR:'rgba(200,200,255,.4)'});
 const pz0=ap(t,t31+.4,.6);if(ka>0){c.save();c.globalAlpha=ka*(1-pz0);rr(c,1250,430,260,170,14);c.fillStyle='#2b2d45';c.fill();c.strokeStyle='#5b5f86';c.lineWidth=3;c.stroke();rr(c,1280,460,200,110,10);c.fillStyle='#120d0a';c.fill();glow(c,1380,520,110,'rgba(255,140,60,A)',.5+.15*Math.sin(t*6));
  txt(c,'how an oven works',1380,650,{font:F(500,22),col:DIM,align:'center',al:1-lit});cross(c,1380,515,120,ap(t,wt(30,/^oven/),.3)*(1-lit));c.restore()}
 txt(c,'Terraform',1380,690,{font:F(800,48),col:PUR,align:'center',al:lit});txt(c,'figures out the how',1380,740,{font:F(500,24),col:DIM,align:'center',al:lit});
 const pz=ap(t,t31+.4,.6);if(pz>0){pizza(c,1380,500,120*back(pz),t*.3);}}});
// core + providers architecture
const PROV=[['amazonwebservices',/^AWS/],['azure',/^Azure/],['googlecloud',/^Google/],['kubernetes',/^Kubernetes/],['github',/^GitHub/],['cloudflare',/^Cloudflare/],['datadog',/^Datadog/]];
SCN.push({s:32,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#1c1a40'});const z=lerp(1.04,1,eo(u/3));c.save();cam(c,z);
 const tc=wt(33,/^core/),tp=wt(34,/^Providers/);
 // files
 const fa=ap(t,wt(33,/^files/),.4);for(let i=0;i<3;i++)if(fa>0){c.save();c.globalAlpha=fa;G.file(c,250+i*18,470+i*30,150,INK,['main','vars','out'][i]);c.restore()}txt(c,'your .tf files',290,640,{font:F(600,24),align:'center',col:DIM,al:fa});
 arrow(c,t,wt(33,/^reads/),360,520,620,520,{packets:2});
 node(c,t,st(32)+.2,800,520,300,220,'Terraform core',{icon:'terraform',is:90,iy:-30,lit:ap(t,tc,.4)*(.6+.4*Math.sin(t*3)),ts:28});
 label(c,800,700,'reads → diffs → orders the changes',ap(t,wt(33,/^order/),.4),{size:24,col:DIM,w:500});
 // provider plugins
 const pa=ap(t,tp,.4);arrow(c,t,tp+.1,950,520,1130,520,{packets:3});
 node(c,t,tp,1240,520,200,300,'providers',{glyph:(c,x,y,s)=>{for(let i=0;i<3;i++){rr(c,x-s*.55,y-s*.55+i*s*.38,s*1.1,s*.28,s*.06);c.fillStyle='#232546';c.fill();c.strokeStyle=CY;c.lineWidth=2;c.stroke()}},iy:-30,ts:24});
 txt(c,'API calls',1430,470,{font:MONO(600,20),col:CY,al:ap(t,wt(34,/^API/),.4)});
 PROV.forEach(([k,re],i)=>{const t0=wt(35,re);const d=i-(PROV.length-1)/2,x=1700-d*d*9,y=520+d*122;arrow(c,t,t0,1345,520,x-60,y,{col:'rgba(127,211,255,.6)',lw:2,head:false,packets:t>t0+.6?1:0,ps:.8});icon(c,k,x,y,62,ap(t,t0,.3),{tile:true})});
 c.restore();label(c,960,960,'Has an API? There\'s probably a provider.',ap(t,wt(36,/^provider/),.5),{size:36,w:700})}});
