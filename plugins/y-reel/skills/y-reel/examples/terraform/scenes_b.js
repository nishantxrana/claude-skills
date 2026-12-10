/* Part B: ch4 HCL, ch5 workflow, ch6 worked example, ch7 state */
const MAIN=['terraform {','  required_providers {','    aws = {','      source  = "hashicorp/aws"','      version = "~> 5.0"','    }','  }','}','',
 'provider "aws" {','  region = "eu-west-1"','}','',
 'resource "aws_instance" "web" {','  ami           = data.aws_ami.ubuntu.id','  instance_type = var.instance_type','}','',
 'data "aws_ami" "ubuntu" {','  most_recent = true','  owners      = ["099720109477"]','}','',
 'variable "instance_type" {','  default = "t3.micro"','}','',
 'output "public_ip" {','  value = aws_instance.web.public_ip','}','',
 'locals {','  env = "prod"','}'];
const RANGE={tf:[0,7],prov:[9,11],res:[13,16],data:[18,21],var:[23,25],out:[27,29],loc:[31,33]};
// editor view: scroll (line at top), hl ranges with alpha, per-line dim
function editor(c,t,o){const x=o.x??360,y=o.y??110,w=o.w??1200,h=o.h??860,fs=o.size||26,lh=fs*1.62;panel(c,x,y,w,h,{tabs:o.tabs||['main.tf'],tab:o.tab||0,al:o.al});
 c.save();c.globalAlpha*=(o.al??1);c.beginPath();c.rect(x,y+54,w,h-58);c.clip();const hl={},dim={};
 (o.hl||[]).forEach(([r,a])=>{const [a0,a1]=RANGE[r]||r;for(let i=a0;i<=a1;i++)hl[i]=Math.max(hl[i]||0,a)});
 if(o.focus!=null){const [a0,a1]=RANGE[o.focus]||o.focus;MAIN.forEach((_,i)=>dim[i]=i>=a0&&i<=a1?1:lerp(1,.28,o.fa??1))}
 code(c,x+110,y+100-(o.scroll||0)*lh,o.lines||MAIN,{size:fs,hl,dim,hw:w-70,shown:o.shown,cursor:o.cursor??false});c.restore();return {lh,y0:y+100-(o.scroll||0)*lh,x0:x+110,cw:tw(c,'M',MONO(500,fs))}}
// block outline (rounded bracket) around line range in an editor view
function blockBox(c,v,r,al,col=PUR,wch=34){const [a0,a1]=RANGE[r];if(al<=0)return;c.save();c.globalAlpha*=al;c.strokeStyle=col;c.lineWidth=2.5;c.setLineDash([8,6]);rr(c,v.x0-20,v.y0+a0*v.lh-v.lh*.62,v.cw*wch+40,(a1-a0+1)*v.lh+v.lh*.24,12);c.stroke();c.restore()}

// ---------- CH4 ----------
SCN.push({s:37,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#1b1a3a'});chap(c,t,37);
 const tb=wt(39,/^blocks/),ttf=st(40),tpv=wt(40,/^provider/);
 const v=editor(c,t,{x:620,w:1180,shown:typed(t,st(37)+.4,90),hl:[['tf',ap(t,ttf,.3)*(1-ap(t,tpv,.3))],['prov',ap(t,tpv,.3)]],scroll:0});
 // HCL label + human reading
 const ha=ap(t,wt(37,/^HCL/),.4);icon(c,'terraform',300,330,110,ha,{glow:'rgba(143,92,255,A)'});txt(c,'HCL',300,460,{font:MONO(700,64),align:'center',col:PUR,al:ha});txt(c,'HashiCorp Configuration',300,520,{font:F(500,22),align:'center',col:DIM,al:ha});txt(c,'Language',300,550,{font:F(500,22),align:'center',col:DIM,al:ha});
 label(c,300,650,'Humans first',ap(t,wt(38,/^humans/),.4),{size:32,dot:GOLD});
 ['tf','prov','res','data'].forEach((r,i)=>blockBox(c,v,r,ap(t,tb+i*.15,.3)*(1-ap(t,ttf,.3))));
 callout(c,t,wt(40,/^pins/),v.x0+v.cw*30,v.y0+4*v.lh,1500,v.y0+4*v.lh-100,'pins your versions',{col:GOLD,dot:GOLD,out:tpv});
 callout(c,t,wt(40,/^region/)-.2,v.x0+v.cw*22,v.y0+10*v.lh,1480,v.y0+10*v.lh+80,'which cloud + region',{col:CY,dot:CY})}});
SCN.push({s:41,tr:'match',f:(c,t,u)=>{bg(c,t,{tint:'#1b1a3a'});const z=eo(u/1.2);
 const v=editor(c,t,{x:lerp(620,260,z),y:lerp(110,200,z),w:lerp(1180,1400,z),h:lerp(860,560,z),size:lerp(26,40,z),scroll:lerp(0,13,z),focus:'res',fa:z,hl:[['res',ap(t,st(41)+.6,.4)*.6]]});
 const t42=st(42),tt=wt(43,/^Resource/),tn=wt(43,/^local/),ta=wt(43,/^arguments/);
 const y0=v.y0+13*v.lh,x0=v.x0,cw=v.cw;
 // spans: resource "aws_instance" "web" {
 const sp=(a,b,yy,col,al)=>{if(al<=0)return;c.save();c.globalAlpha*=al;c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(x0+a*cw,yy+v.lh*.55);c.lineTo(x0+b*cw,yy+v.lh*.55);c.stroke();c.restore()};
 sp(9,23,y0,CY,ap(t,Math.min(tt,wt(42,/^AWS/)),.3));sp(24,29,y0,GOLD,ap(t,Math.min(tn,wt(42,/^web/)),.3));
 for(let i=1;i<=2;i++)sp(2,40,y0+i*v.lh,GRN,ap(t,Math.min(ta,wt(42,/^machine/)+(i-1)*.6),.3)*.8);
 label(c,x0+16*cw,y0-80,'resource type',ap(t,tt,.3),{size:30,col:CY,w:700});label(c,x0+26.5*cw,y0-80,'local name',ap(t,tn,.3),{size:30,col:GOLD,w:700});
 label(c,x0+52*cw,y0+1.5*v.lh,'arguments',ap(t,ta,.3),{size:30,col:GRN,w:700,align:'left'});
 const pa=ap(t,wt(43,/^pattern/),.4);if(pa>0){txt(c,'type  +  name  +  arguments',960,900,{font:MONO(700,40),align:'center',col:INK,al:pa})}}});
SCN.push({s:44,tr:'match',f:(c,t,u)=>{bg(c,t,{tint:'#1b1a3a'});const td=st(44),tv=st(45),to=wt(45,/^Outputs/),tl=st(46),tz=st(47);
 const sc=t<tv?lerp(13,17,eio((t-td)/1)):t<tl?lerp(17,22,eio((t-tv)/1.2)):lerp(22,26,eio((t-tl)/1));const zo=eio((t-tz-.2)/1.4);
 const fs=lerp(34,15,zo);const v=editor(c,t,{x:lerp(260,560,zo),y:lerp(150,70,zo),w:lerp(1400,800,zo),h:lerp(800,940,zo),size:fs,scroll:lerp(sc,0,zo),
  hl:[['data',ap(t,td+.3,.3)*(1-ap(t,tv,.3))],['var',ap(t,tv,.3)*(1-ap(t,to,.3))],['out',ap(t,to,.3)*(1-ap(t,tl,.3))],['loc',ap(t,tl,.3)*(1-ap(t,tz,.3))]]});
 const L=(s,a,col)=>label(c,1660,540,s,a,{size:40,col,w:800,align:'center'});
 if(zo<.05){L('data: read what exists',ap(t,wt(44,/^data/),.3)*(1-ap(t,tv,.25)),CY);L('variable: an input',ap(t,tv+.1,.3)*(1-ap(t,to,.25)),GOLD);L('output: a result',ap(t,to,.3)*(1-ap(t,tl,.25)),GRN);L('locals: named values',ap(t,tl+.1,.3)*(1-ap(t,tz,.25)),PUR)}
 if(zo>0){const a=ap(t,wt(47,/^missing/),.4);[['no list of steps',/^steps/],['no if-this-then-that',/^then/]].forEach(([s,re],i)=>{const t0=wt(47,re);txt(c,s,1410,380+i*80,{font:F(700,34),col:RED,al:ap(t,t0,.3)});});
  txt(c,'Just the world you want.',1410,620,{font:F(800,40),col:INK,al:ap(t,wt(47,/^description/),.4)});c.fillStyle=GOLD;c.fillRect(1410,655,lerp(0,300,ap(t,wt(47,/^world/),.6)),3)}}});

// ---------- CH5 workflow ----------
const CMDS=[['init','download providers',CY],['plan','preview the change',GOLD],['apply','make it real',GRN],['destroy','tear it down',RED]];
SCN.push({s:48,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#1c1a3e'});chap(c,t,48);const tf=wt(48,/^Four/);
 kinetic(c,t,st(48)+.1,[['File','#fff'],['→',DIM],['servers?',PUR]],960,300,{size:72,w:700,al:1-ap(t,tf-.1,.3)*.6});
 CMDS.forEach(([n,d,col],i)=>{const t0=tf+i*.14,a=t-t0;if(a<=0)return;const k=spr(a,1.4,.5),x=330+i*420,y=600;c.save();c.globalAlpha=cl(a/.25,0,1);c.translate(x,y+(1-k)*80);
  panel(c,-180,-150,360,300,{bar:false,fill:'rgba(18,18,36,.95)',stroke:col});txt(c,String(i+1),-150,-110,{font:MONO(700,26),col});txt(c,'terraform',0,-30,{font:MONO(500,28),align:'center',col:DIM});txt(c,n,0,30,{font:MONO(700,58),align:'center',col});txt(c,d,0,100,{font:F(500,22),align:'center',col:DIM});c.restore()})}});
SCN.push({s:49,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#14223a'});const t0=wt(49,/^init/);
 terminal(c,260,170,1400,700,t,[['$ terraform init',t0-.2,24],['',t0+.6],['Initializing the backend...',t0+.8],['Initializing provider plugins...',wt(49,/^downloads/)],['- Finding hashicorp/aws versions matching "~> 5.0"...',wt(49,/^downloads/)+.4],['- Installing hashicorp/aws v5.82.2...',wt(49,/^providers/)+.2],['- Installed hashicorp/aws v5.82.2 (signed by HashiCorp)',wt(49,/^code/)+.3],['',wt(49,/^sets/)],['Terraform has been successfully initialized!',wt(49,/^state/)]],{size:26});
 const pb=cl((t-wt(49,/^providers/)-.2)/1.2,0,1);if(pb>0&&pb<1.2){rr(c,300,800,1320,10,5);c.fillStyle='rgba(255,255,255,.08)';c.fill();rr(c,300,800,1320*pb,10,5);c.fillStyle=CY;c.fill()}
 icon(c,'amazonwebservices',1560,320,110,ap(t,wt(49,/^providers/),.4),{tile:true})}});
SCN.push({s:50,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#2a2040'});const t51=st(51);const k1=1-ap(t,t51-.1,.4);
 if(k1>0){c.save();c.globalAlpha=k1;kinetic(c,t,wt(50,/^terraform/),[['terraform',DIM],['plan',GOLD]],960,480,{size:130,w:800,step:.2});txt(c,'the most important command you\'ll ever run',960,620,{font:F(600,34),align:'center',al:ap(t,wt(50,/^important/),.4)});c.restore()}
 if(t>t51-.2){const cx=960,cy=540,R=270;const items=[['Your code',(c,x,y)=>G.file(c,x,y,110,INK,'.tf'),/^code/,-Math.PI/2],['State (memory)',(c,x,y)=>G.file(c,x,y,110,GOLD,'state'),/^memory/,Math.PI/6],['Reality (the cloud)',(c,x,y)=>G.cloud(c,x,y,150,CY),/^actually/,Math.PI*5/6]];
  items.forEach(([n,g,re,an])=>{const t0=wt(51,re)-.1,a=ap(t,t0,.4);if(a<=0)return;const x=cx+Math.cos(an)*R*1.35,y=cy+Math.sin(an)*R*.95;c.save();c.globalAlpha=a;glow(c,x,y,140,'rgba(143,92,255,A)',.2);g(c,x,y);txt(c,n,x,y+100,{font:F(700,30),align:'center'});c.restore();arrow(c,t,t0+.3,x+(cx-x)*.25,y+(cy-y)*.25,x+(cx-x)*.72,y+(cy-y)*.72,{col:'rgba(255,200,97,.8)',packets:2})});
  node(c,t,wt(51,/^compares/),cx,cy,170,130,'diff',{glyph:(c,x,y,s)=>{txt(c,'Δ',x,y+4,{font:F(800,70),align:'center',col:GOLD})},iy:-14,ts:24,lit:.6})}}});
const PLAN=[['$ terraform plan',0],['',.6],['Terraform will perform the following actions:',.8],['',.9],['  + resource "aws_instance" "api" {',1.0],['      + instance_type = "t3.small"',1.1],['    }',1.15],['  ~ resource "aws_security_group" "web" {',1.3],['      ~ ingress.from_port = 80 -> 443',1.4],['    }',1.45],['  - resource "aws_s3_bucket" "old_logs" {',1.6],['    }',1.65],['',1.7],['Plan: 1 to add, 1 to change, 1 to destroy.',1.9]];
SCN.push({s:52,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#1e1a36'});const t0=st(52),t53=st(53),pr=ap(t,wt(53,/^pull/)-.3,.5);
 terminal(c,lerp(200,90,eio(pr)),140,lerp(1150,940,eio(pr)),780,t,PLAN.map(([s,d],i)=>[s,t0+(i?d+.3:0),i?0:30]),{size:24});
 [['+',GRN,'create',/^plus/],['~',GOLD,'change',/^tilde/],['−',RED,'destroy',/^minus/]].forEach(([s,col,n,re],i)=>{const a=ap(t,wt(52,re),.3)*(1-pr);if(a<=0)return;c.save();c.globalAlpha=a;txt(c,s,1480,330+i*150,{font:MONO(700,90),align:'center',col});txt(c,n,1560,330+i*150,{font:F(700,40),col});c.restore()});
 txt(c,'Nothing has happened yet.',1220,180,{font:F(700,36),col:INK,al:ap(t,t53,.3)*(1-pr)});
 if(pr>0){const x=1080,y=170;c.save();c.globalAlpha=pr;panel(c,x,y,680,620,{title:'Pull request #128',fill:'rgba(18,20,34,.97)'});
  txt(c,'Scale the API tier',x+40,y+110,{font:F(700,32)});txt(c,'terraform plan: 1 to add, 1 to change, 1 to destroy',x+40,y+160,{font:MONO(500,19),col:DIM});
  ['Alex','Sam'].forEach((n,i)=>{const yy=y+260+i*110,ta=wt(53,/^review/)+.3+i*.5;G.user(c,x+80,yy,60,[CY,GOLD][i]);txt(c,n+' reviewed the plan',x+140,yy,{font:F(600,24),al:ap(t,ta,.3)});check(c,x+600,yy,50,ap(t,ta+.2,.4))});
  rr(c,x+40,y+500,600,70,12);c.fillStyle=ap(t,wt(53,/^cloud/),.3)>0?'rgba(94,227,155,.85)':'rgba(255,255,255,.08)';c.fill();txt(c,'Approved · ready to apply',x+340,y+536,{font:F(700,24),align:'center',col:'#08130d',shadow:false,al:ap(t,wt(53,/^cloud/),.3)});c.restore()}}});
// dependency graph: nodes with dependencies; created in waves (parallel where independent)
const DG=[{id:'vpc',n:'aws_vpc',x:420,y:540,w:0,g:'net'},{id:'sub',n:'aws_subnet',x:820,y:400,w:1,g:'net'},{id:'sg',n:'aws_security_group',x:820,y:680,w:1,g:'shield'},{id:'ec2',n:'aws_instance',x:1260,y:540,w:2,g:'server'},{id:'s3',n:'aws_s3_bucket',x:1600,y:260,w:0,g:'db'},{id:'iam',n:'aws_iam_role',x:1600,y:820,w:0,g:'user'}];
const DE=[['vpc','sub'],['vpc','sg'],['sub','ec2'],['sg','ec2']];
function depGraph(c,t,tStart,o={}){const dt=o.dt||1.1,rev=o.rev;const nd=Object.fromEntries(DG.map(d=>[d.id,d]));const maxW=2;
 DE.forEach(([a,b],i)=>{const A=nd[a],B=nd[b];arrow(c,t,(o.tEdges??tStart)+i*.1,A.x+120,A.y+(B.y-A.y)*.15,B.x-125,B.y-(B.y-A.y)*.1,{col:'rgba(200,190,255,.55)',lw:2.5})});
 DG.forEach(d=>{const wv=rev?maxW-d.w:d.w,t0=tStart+wv*dt,p=cl((t-t0)/dt*1.1,0,1);let lit=p>0?1:0;const doneA=p>=1;const al=rev?1-sm((t-t0-dt*.6)/.4)*.8:1;
  node(c,t,(o.tNodes??0)+(rev?0:(o.pre?0:0)),d.x,d.y,250,150,d.n,{al,font:MONO(600,19),ty:48,glyph:(c,x,y,s)=>{({net:()=>{rr(c,x-s*.5,y-s*.4,s,s*.8,s*.12);c.strokeStyle=CY;c.lineWidth=3;c.setLineDash([6,5]);c.stroke();c.setLineDash([])},shield:()=>G.shield(c,x,y,s*.9,GRN),server:()=>G.server(c,x,y,s*.95,PUR),db:()=>G.db(c,x,y,s*.9,CY),user:()=>G.user(c,x,y,s*.9,INK)})[d.g]()},iy:-14,lit:p>0&&p<1?1:doneA?.4:0,litCol:rev?'rgba(255,107,91,A)':'rgba(94,227,155,A)',stroke:p>0?(rev?RED:GRN):'rgba(200,200,255,.35)'});
  if(p>0&&p<1){c.save();c.strokeStyle=rev?RED:GRN;c.lineWidth=4;c.beginPath();c.arc(d.x+108,d.y-58,16,-Math.PI/2,-Math.PI/2+p*6.283);c.stroke();c.restore()}if(doneA&&!rev)check(c,d.x+108,d.y-58,30,1)})}
SCN.push({s:54,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#1a1a36'});const tg=wt(54,/^graph/),tp=wt(55,/^parallel/);
 terminal(c,60,60,560,120,t,[['$ terraform apply',st(54)+.1,24]],{size:22,title:'zsh'});
 depGraph(c,t,Math.max(tg+1.2,wt(54,/^network/)),{tEdges:tg,tNodes:tg-.6});
 if(t>tp-.3){c.save();c.globalAlpha=ap(t,tp-.3,.4);[0,1,2].forEach(wv=>{const xs=DG.filter(d=>d.w===wv);xs.forEach(d=>{c.strokeStyle='rgba(255,200,97,.5)';c.setLineDash([4,6]);c.lineWidth=2;rr(c,d.x-140,d.y-90,280,180,20);c.stroke()})});c.restore();
  label(c,960,970,'Independent resources: created at the same time',ap(t,tp,.4),{size:32,col:GOLD,w:700})}}});
SCN.push({s:56,tr:'match',f:(c,t,u)=>{bg(c,t,{tint:'#2a1626'});terminal(c,60,60,560,120,t,[['$ terraform destroy',st(56)+.1,24]],{size:22,title:'zsh'});depGraph(c,t,wt(56,/^tears/),{dt:.8,rev:true,tEdges:-1,tNodes:-1});
 label(c,960,970,'Reverse order: the server goes before its network',ap(t,wt(56,/^order/),.4),{size:32,col:RED,w:700})}});
SCN.push({s:57,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#1b1c38'});const t57=st(57),t58=st(58),tl=wt(57,/^line/);
 const ch=ap(t,tl,.3);editor(c,t,{x:140,y:160,w:820,h:420,size:26,lines:['resource "aws_instance" "web" {',ch>0?'  instance_type = "t3.small"':'  instance_type = "t3.micro"','  ami           = var.ami','}'],hl:[[[1,1],ch]],cursor:false});
 if(ch>0){txt(c,'- "t3.micro"',260,620,{font:MONO(600,24),col:RED,al:ch});txt(c,'+ "t3.small"',260,660,{font:MONO(600,24),col:GRN,al:ch})}
 const fade=1-ap(t,t58,.3);if(fade>0){c.save();c.globalAlpha=fade;terminal(c,1010,160,780,420,t,[['$ terraform plan',wt(57,/^plan/),26],['  ~ aws_instance.web',wt(57,/^plan/)+.8],['      instance_type: "t3.micro" -> "t3.small"',wt(57,/^plan/)+1.0],['Plan: 0 to add, 1 to change, 0 to destroy.',wt(57,/^touches/)]],{size:22});c.restore()}
 if(t>t58-.1){const n=Math.min(100,Math.floor(cl((t-wt(58,/^hundred/))/2.4,0,1)*100));terminal(c,1010,160,780,420,t,[['$ terraform apply   # run #'+Math.max(1,n),t58],['No changes. Your infrastructure matches',t58+.5],['the configuration.',t58+.5]],{size:22,al:ap(t,t58,.3)});
  txt(c,'×'+Math.max(1,n),1400,720,{font:MONO(700,90),align:'center',col:GOLD,al:ap(t,wt(58,/^hundred/),.3)});
  kinetic(c,t,wt(58,/^idempotence/),[['Idempotence',PUR]],960,900,{size:90});}}});

// ---------- CH6 worked example ----------
function webArch(c,t,o){const a=o.a||(()=>1);const ax=o.x??960,ay=o.y??540,sc=o.s??1;c.save();c.translate(ax,ay);c.scale(sc,sc);
 const v=a(0);if(v>0){c.save();c.globalAlpha=v;rr(c,-560,-320,1120,640,28);c.fillStyle='rgba(127,211,255,.04)';c.fill();c.strokeStyle=CY;c.lineWidth=3;c.setLineDash([12,8]);c.stroke();c.restore();txt(c,'VPC · private network · 10.0.0.0/16',-530,-280,{font:MONO(600,22),col:CY,al:v})}
 const s=a(1);if(s>0){c.save();c.globalAlpha=s;rr(c,-460,-200,700,420,20);c.fillStyle='rgba(94,227,155,.04)';c.fill();c.strokeStyle=GRN;c.lineWidth=2.5;c.setLineDash([8,6]);c.stroke();c.restore();txt(c,'subnet · 10.0.1.0/24',-430,-165,{font:MONO(600,20),col:GRN,al:s})}
 const f=a(2);if(f>0){c.save();c.globalAlpha=f;G.shield(c,-110,20,170,GOLD);txt(c,'firewall rule',-110,140,{font:F(600,22),align:'center',col:GOLD});txt(c,':443',-110,20,{font:MONO(700,26),align:'center',col:GOLD});c.restore()}
 const sv=a(3);if(sv>0){c.save();c.globalAlpha=sv;const k=spr(sv*1.2,1.4,.5);c.translate(110,20);c.scale(k,k);glow(c,0,0,160,'rgba(143,92,255,A)',.3);G.server(c,0,0,170,PUR);txt(c,'web server',0,140,{font:F(600,22),align:'center'});c.restore()}
 const ip=a(4);if(ip>0){G.user(c,420,20,80,INK);arrow(c,t,o.tip||0,370,20,215,20,{col:GOLD,packets:2});txt(c,'users',420,90,{font:F(500,20),col:DIM,align:'center',al:ip})}c.restore()}
SCN.push({s:59,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#18203a'});chap(c,t,59);const t60=st(60),t61=st(61);
 const ev=[wt(60,/^network/),wt(60,/^subnet/),wt(60,/^firewall/),wt(60,/^server/),wt(59,/^web/)+6];const zs=lerp(1,.78,eio((t-t61)/.8));
 {const ga=ap(t,st(59)+.2,.4)*(1-ap(t,wt(60,/^network/)-.2,.4));kinetic(c,t,st(59)+.2,[['A',INK],['simple',INK],['web',PUR],['app',PUR]],960,470,{size:110,al:ga});txt(c,'on AWS',960,590,{font:F(600,40),align:'center',col:DIM,al:ga*ap(t,wt(59,/^AWS/),.4)})}
 webArch(c,t,{x:lerp(960,700,eio((t-t61)/.8)),y:560,s:zs*.95,a:i=>ap(t,ev[i],.4)});icon(c,'amazonwebservices',1700,140,120,ap(t,wt(59,/^AWS/),.4),{tile:true});
 if(t>t61-.2){const n=Math.floor(cl((t-wt(61,/^forty/)+.6)/2.4,0,1)*40);txt(c,String(n),1560,460,{font:MONO(700,140),align:'center',col:GOLD,al:ap(t,t61,.3)});txt(c,'clicks',1560,560,{font:F(600,34),align:'center',col:DIM,al:ap(t,t61,.3)});
  txt(c,'across 4 pages',1560,610,{font:F(500,26),align:'center',col:DIM,al:ap(t,wt(61,/^four/),.3)});const ph=(t*3)%1;if(n<40&&n>0)cursor(c,1640+Math.sin(t*5)*30,700+Math.cos(t*4)*20,ph<.4?ph/.4:0)}}});
const EX={vpc:['resource "aws_vpc" "main" {','  cidr_block = "10.0.0.0/16"','}'],sub:['resource "aws_subnet" "app" {','  vpc_id     = aws_vpc.main.id','  cidr_block = "10.0.1.0/24"','}'],sg:['resource "aws_security_group" "web" {','  vpc_id = aws_vpc.main.id','  ingress { from_port = 443 }','}'],ec2:['resource "aws_instance" "web" {','  subnet_id = aws_subnet.app.id','  vpc_security_group_ids = [','    aws_security_group.web.id ]','}']};
const EXP={vpc:[150,180],sub:[150,560],sg:[990,180],ec2:[990,560]};
SCN.push({s:62,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#1a1b38'});const tb=wt(62,/^four/),tr2=st(63);
 Object.entries(EX).forEach(([k,ls],i)=>{const [x,y]=EXP[k],a=ap(t,tb+i*.15,.35);if(a<=0)return;c.save();c.globalAlpha=a;c.translate(0,(1-eo(a))*30);panel(c,x,y,780,ls.length*40+90,{bar:false,fill:'rgba(16,16,32,.95)'});code(c,x+40,y+50,ls,{size:22,nums:false,cursor:false});c.restore()});
 txt(c,'main.tf · 4 blocks · ~40 lines',960,110,{font:MONO(600,26),align:'center',col:DIM,al:ap(t,wt(62,/^lines/),.4)});
 // reference arrows from the reference text to the block it names
 carrow(c,t,wt(63,/^network/),EXP.sub[0]+440,EXP.sub[1]+90,EXP.sub[0]+620,EXP.sub[1]-120,EXP.vpc[0]+500,EXP.vpc[1]+50,{col:GOLD,lw:3});
 carrow(c,t,wt(63,/^subnet/,1),EXP.ec2[0]+420,EXP.ec2[1]+90,EXP.ec2[0]-80,EXP.ec2[1]+150,EXP.sub[0]+600,EXP.sub[1]+50,{col:GOLD,lw:3});
 carrow(c,t,wt(64,/^depends/),EXP.ec2[0]+560,EXP.ec2[1]+170,EXP.ec2[0]+760,EXP.ec2[1]-60,EXP.sg[0]+640,EXP.sg[1]+60,{col:CY,lw:3});
 carrow(c,t,wt(64,/^depends/)+.3,EXP.sg[0]+340,EXP.sg[1]+90,EXP.sg[0]-80,EXP.sg[1]+40,EXP.vpc[0]+760,EXP.vpc[1]+60,{col:CY,lw:3});
 label(c,960,1010,'References = dependencies. You never write the order.',ap(t,wt(64,/^order/),.4),{size:32,w:700})}});
SCN.push({s:65,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#14223a'});const p=wt(65,/^plan/),a=wt(66,/^apply/),y=wt(66,/^yes/),l=wt(66,/^live/);
 terminal(c,220,90,1480,880,t,[['$ terraform plan',p-.3,26],['  + aws_vpc.main',p+.5],['  + aws_subnet.app',p+.6],['  + aws_security_group.web',p+.7],['  + aws_instance.web',p+.8],['Plan: 4 to add, 0 to change, 0 to destroy.',wt(65,/^four/)],['',a-.4],['$ terraform apply',a-.2,26],['  Enter a value: yes',y],
  ['aws_vpc.main: Creation complete after 2s [id=vpc-0a1b2c3d]',y+.6],['aws_security_group.web: Creation complete after 3s',y+1.1],['aws_subnet.app: Creation complete after 1s',y+1.2],['aws_instance.web: Still creating... [10s elapsed]',y+1.6],['aws_instance.web: Creation complete after 34s [id=i-0f3e9a7c]',l-.3],
  ['Apply complete! Resources: 4 added, 0 changed, 0 destroyed.',l],['Outputs:',l+.5],['public_ip = "203.0.113.24"',wt(66,/^IP/)]],{size:23})}});
SCN.push({s:67,tr:'push',f:(c,t,u)=>{bg(c,t,{grid:0,dust:0,tint:'#1a1840'});const tv=wt(68,/^variable/),tt=wt(68,/^twin/);
 const A=rackGrid(2,2,1.1,1.4,-4,0),B=rackGrid(2,2,1.1,1.4,4,0);const bp=i=>back(cl((t-tt+.6-i*.12)/.5,0,1),1.2);
 W3.draw(c,{cam:[0,7.5,14],look:[0,.8,0],fov:32,items:A.map(g=>({x:g.x,z:g.z,col:PURC})).concat(B.map((g,i)=>({x:g.x,z:g.z,s:bp(i),y:(1-cl((t-tt+.6-i*.12)/.5,0,1))*2,col:PURC}))),rim:70});
 const pA=W3.proj(-4,2.6,0),pB=W3.proj(4,2.6,0);label(c,pA[0],pA[1],'eu-west-1',1,{size:30,dot:PUR});label(c,pB[0],pB[1],'us-east-1',ap(t,tt-.5,.4),{size:30,dot:GRN});
 const va=ap(t,tv-.4,.4);if(va>0){panel(c,700,80,520,130,{bar:false,al:va});code(c,750,145,[t<tv+.3?'region = "eu-west-1"':'region = "us-east-1"'],{size:28,nums:false,cursor:false,hl:{0:ap(t,tv+.3,.3)},hw:420})}
 [['No checklist',/^checklist/],['No screenshots',/^screenshots/],['No guessing',/^guessing/]].forEach(([s,re],i)=>{const t0=wt(68,re);label(c,520+i*440,960,s,ap(t,t0,.3),{size:34,w:700,dot:RED})})}});
SCN.push({s:69,tr:'cross',f:(c,t,u)=>{bg(c,t,{tint:'#1c1a36'});const tg=wt(69,/^Git/);
 panel(c,260,140,1400,540,{title:'git log --oneline main.tf',al:ap(t,st(69),.3)});
 [['e4c1a90','Pin aws provider to ~> 5.0','Jordan','3 Apr'],['a3f9c21','Open port 443 for the web tier (ticket WEB-212)','Alex','12 Jun'],['7b02d5e','Add public_ip output','Sam','14 Jun'],['19fe3c0','Copy stack to us-east-1','Alex','2 Jul']].forEach(([h,m,a,d],i)=>{const yy=250+i*92,hl=i===1?ap(t,tg,.4):0;
  if(hl>0){c.fillStyle=`rgba(255,200,97,${.14*hl})`;c.fillRect(290,yy-38,1340,76);c.fillStyle=GOLD;c.fillRect(290,yy-38,4,76)}
  txt(c,h,320,yy,{font:MONO(600,24),col:GOLD,al:ap(t,st(69)+.2+i*.1,.3)});txt(c,m,470,yy,{font:F(600,26),al:ap(t,st(69)+.2+i*.1,.3)});txt(c,a+' · '+d,1600,yy,{font:F(500,22),col:DIM,align:'right',al:ap(t,st(69)+.2+i*.1,.3)})});
 label(c,960,800,'Why is port 443 open?  It\'s in the history, with a name and a date.',ap(t,wt(69,/^name/),.4),{size:34,w:700});icon(c,'git',960,920,80,ap(t,tg,.4))}});

// ---------- CH7 state ----------
const MAP=[['aws_vpc.main','vpc-0a1b2c3d'],['aws_subnet.app','subnet-7c19e2'],['aws_security_group.web','sg-05d2f1a8'],['aws_instance.web','i-0f3e9a7c']];
SCN.push({s:70,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#2a2410',kx:960,ky:400});chap(c,t,70);const ts=wt(71,/^state/),tf=wt(72,/^file/),tm=wt(73,/^maps/),tw2=st(74);
 if(t<ts+.6)stamp(c,t,wt(70,/^burned/),'⚠  where beginners get burned',960,540,{col:GOLD,size:44,rot:-.03,al:1-ap(t,ts,.3)});
 if(t>ts-.2){const k=ap(t,ts,.4);c.save();c.globalAlpha=k;glow(c,960,500,300,'rgba(255,200,97,A)',.25);G.file(c,960,lerp(500,320,eio((t-tf)/.8)),lerp(260,140,eio((t-tf)/.8)),GOLD,'state');c.restore();
  if(t<tf)kinetic(c,t,ts,[['State',GOLD]],960,780,{size:120});else txt(c,'terraform.tfstate',960,430,{font:MONO(700,30),align:'center',col:GOLD,al:ap(t,tf,.4)})}
 if(t>tf){MAP.forEach(([r,id],i)=>{const y=560+i*100,a=ap(t,tf+.3+i*.12,.3),b=ap(t,tm+.4+i*.15,.3),broken=ap(t,tw2+.3+i*.1,.3);
  txt(c,r,620,y,{font:MONO(600,26),align:'right',col:INK,al:a});txt(c,id,1300,y,{font:MONO(600,26),col:CY,al:b*(1-broken*.5)});
  if(b>0){c.save();c.globalAlpha=b*(1-broken);line(c,640,y,lerp(640,1280,b),y,GOLD,2.5,1);c.restore()}if(broken>0)txt(c,'?',960,y,{font:F(800,40),align:'center',col:RED,al:broken})});
  txt(c,'your code',520,500,{font:F(600,22),align:'center',col:DIM,al:ap(t,tf+.3,.3)});txt(c,'the real cloud',1400,500,{font:F(600,22),align:'center',col:DIM,al:ap(t,tm,.3)});
  label(c,960,1000,'Without state: no idea which server is yours',ap(t,wt(74,/^idea/),.4),{size:32,col:RED,w:700})}}});
SCN.push({s:75,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#1d1a34'});const tl=wt(75,/^laptop/),t76=st(76),tc=wt(77,/^Corrupted/),td=wt(77,/^Duplicate/);const two=ap(t,t76,.5);
 const L1x=lerp(960,560,eio(two)),L2x=1360;c.save();G.laptop(c,L1x,640,320,CY);c.restore();G.file(c,L1x,560,90,GOLD,'state');label(c,L1x,800,'state lives here, on one laptop',ap(t,tl,.4)*(1-two),{size:28,col:DIM,w:500});
 if(two>0){c.save();c.globalAlpha=two;G.laptop(c,L2x,640,320,CY);G.file(c,L2x,560,90,GOLD,'state');c.restore();txt(c,'Alex',L1x,820,{font:F(600,26),align:'center',al:two});txt(c,'Sam',L2x,820,{font:F(600,26),align:'center',al:two});
  const ta=wt(76,/^apply/);arrow(c,t,ta,L1x+60,470,920,250,{col:GRN,packets:3});arrow(c,t,ta+.15,L2x-60,470,1000,250,{col:GRN,packets:3});G.cloud(c,960,200,190,CY);txt(c,'$ terraform apply',L1x,400,{font:MONO(600,22),align:'center',col:GRN,al:ap(t,ta,.3)});txt(c,'$ terraform apply',L2x,400,{font:MONO(600,22),align:'center',col:GRN,al:ap(t,ta+.15,.3)})}
 const tv=wt(77,/^versions/);if(t>tv-.1){label(c,960,560,'Two versions of the truth',ap(t,tv-.4,.3),{size:36,col:GOLD,w:700});stamp(c,t,tc,'CORRUPTED',960,440,{col:RED,size:44});
  for(let i=0;i<4;i++){const a=ap(t,td+i*.12,.3);if(a>0){c.save();c.globalAlpha=a;G.server(c,1500+(i%2)*140,180+Math.floor(i/2)*130,100,i<2?PUR:RED);c.restore()}}if(t>td)txt(c,'duplicates',1570,450,{font:F(600,24),align:'center',col:RED,al:ap(t,td+.4,.3)})}}});
SCN.push({s:78,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#15233a'});const tb=wt(78,/^backend/),tl=wt(79,/^locking/),t80=st(80),tself=wt(80,/^itself/);const cx=960,cy=430;
 const ca=ap(t,tb-.3,.5);c.save();c.globalAlpha=ca;glow(c,cx,cy,260,'rgba(127,211,255,A)',.22);G.cloud(c,cx,cy-10,320,CY);G.file(c,cx,cy+10,110,GOLD,'state');c.restore();
 txt(c,'remote backend',cx,cy+150,{font:F(700,30),align:'center',al:ca});
 [['S3 bucket',/^bucket/],['Azure Storage',/^Storage/],['HCP Terraform',/^Terraform/]].forEach(([s,re],i)=>txt(c,s,cx-360+i*360,cy+200,{font:MONO(600,22),align:'center',col:CY,al:ap(t,wt(78,re),.3)*(1-ap(t,t80,.3)*.6)}));
 const LP=[[380,820],[960,880],[1540,820]];LP.forEach(([x,y],i)=>{const a=ap(t,tb+.4+i*.12,.4);if(a<=0)return;c.save();c.globalAlpha=a;G.laptop(c,x,y,170,CY);c.restore();
  const act=i===0,lk=ap(t,tl,.4);arrow(c,t,tb+.6+i*.12,x+(cx-x)*.18,y-80,x+(cx-x)*.7,cy+130+(y-cy)*.1,{col:lk>0&&!act?'rgba(255,200,97,.45)':'rgba(127,211,255,.7)',packets:act||lk<=0?2:0,dash:lk>0&&!act?[6,8]:null});
  if(lk>0)txt(c,act?'applying…':'waiting',x,y+90,{font:F(600,22),align:'center',col:act?GRN:GOLD,al:lk})});
 const lk=ap(t,tl,.4);if(lk>0){c.save();c.globalAlpha=lk;G.lock(c,cx+160,cy-80,90,GOLD,1-eo((t-tl-.2)/.4));c.restore()}
 if(t>t80-.2){const a=ap(t,t80,.4);panel(c,1260,90,600,300,{title:'backend.tf',al:a});c.save();c.globalAlpha=a;code(c,1310,190,['backend "s3" {','  bucket       = "acme-tf-state"','  use_lockfile = true','}'],{size:20,nums:false,cursor:false,hl:{2:ap(t,tself,.3)},hw:540});c.restore();
  c.save();c.globalAlpha=a*(1-ap(t,tself,.4)*.5);G.db(c,180,210,110,'rgba(255,255,255,.6)');txt(c,'DynamoDB lock table',180,300,{font:F(600,22),align:'center',col:DIM});c.restore();cross(c,180,210,120,ap(t,wt(80,/^Since/),.4));
  txt(c,'Terraform 1.10+',1560,420,{font:MONO(600,22),align:'center',col:GRN,al:ap(t,wt(80,/^1/),.3)})}}});
SCN.push({s:81,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#2a1418',kx:500});const ts=wt(81,/^secrets/),t82=st(82);
 const j=['{','  "type": "aws_db_instance",','  "name": "main",','  "attributes": {','    "username": "admin",','    "password": "Sup3r-S3cret!",','    "endpoint": "db.internal:5432"','  }','}'];
 panel(c,180,170,900,560,{title:'terraform.tfstate'});code(c,260,280,j,{size:24,lang:'json',cursor:false,hl:{5:ap(t,ts,.3)},hw:800});
 if(t>ts)callout(c,t,ts+.2,840,280+5*38.9,1180,250,'plain text!',{col:RED,dot:RED,size:30});
 [['Encrypt it',(c,x,y)=>G.lock(c,x,y,70,GOLD),/^encrypt/],['Restrict who can read it',(c,x,y)=>G.shield(c,x,y,70,GRN),/^restrict/],['Never commit it to Git',(c,x,y)=>{icon(c,'git',x,y,62);cross(c,x,y,70,ap(t,wt(82,/^commit/)+.3,.4))},/^never/]].forEach(([s,g,re],i)=>{const a=ap(t,wt(82,re),.35);if(a<=0)return;
  c.save();c.globalAlpha=a;const y=430+i*150;g(c,1230,y);txt(c,s,1310,y,{font:F(700,34)});c.restore()});
 txt(c,'.gitignore  →  *.tfstate',630,820,{font:MONO(600,26),align:'center',col:GRN,al:ap(t,wt(82,/^Git/),.4)})}});
