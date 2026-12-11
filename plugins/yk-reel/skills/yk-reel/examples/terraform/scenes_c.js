/* Part C: ch8 variables+modules, ch9 drift/import/envs, ch10 alternatives, ch11 licence, ch12 best practices + close */
// ---------- CH8 ----------
SCN.push({s:83,tr:'push',f:(c,t,u)=>{bg(c,t,{grid:0,dust:0,tint:'#1b1a3e'});chap(c,t,83);const tt=wt(84,/^tiny/),th=wt(84,/^huge/);
 const big=ap(t,th,.6);const G2=rackGrid(6,4,1.1,1.4,0,0);
 W3.draw(c,{cam:[lerp(4,10,big),lerp(4.5,9,big),lerp(7,15,big)],look:[0,.6,0],fov:32,items:G2.map((g,i)=>{const inSmall=i===9||i===10;const s=inSmall?ap(t,st(83)+.3,.5):back(cl((t-th-.1-i*.02)/.4,0,1),1.2);return {x:g.x,z:g.z,s,col:inSmall?GRNC:PURC}}),rim:70});
 const va=ap(t,st(84),.4);panel(c,1260,90,560,220,{title:'terraform.tfvars',al:va});c.save();c.globalAlpha=va;code(c,1300,190,[big>.5?'env            = "prod"':'env            = "test"',big>.5?'instance_count = 24':'instance_count = 2'],{size:22,nums:false,cursor:false,hl:{0:big,1:big},hw:500});c.restore();
 label(c,960,1000,big>.5?'Same code. Production size.':'Same code. Tiny test environment.',ap(t,tt,.4),{size:34,w:700,dot:big>.5?PUR:GRN})}});
SCN.push({s:85,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#1c1a40'});const tm=wt(85,/^modules/),tf=wt(86,/^folder/),ti=wt(86,/^inputs/),to=wt(86,/^outputs/),t87=st(87),t88=st(88);
 const sh=ap(t,t87,.6),fn=ap(t,t88-.1,.35);c.save();c.globalAlpha=1-fn;
 if(t<tf)kinetic(c,t,tm,[['Modules',PUR]],960,540,{size:150});
 if(t>tf-.2){const mx=lerp(960,1260,eio(sh)),a=ap(t,tf,.4);node(c,t,tf,mx,520,380,300,'modules/network',{font:MONO(600,24),ty:110,glyph:(c,x,y,s)=>{G.file(c,x-40,y-10,s*.9,INK,'main');G.file(c,x+20,y,s*.9,INK,'vars');G.file(c,x+80,y+10,s*.9,INK,'out')},ix:-20,iy:-30,lit:.5});
  arrow(c,t,ti,mx-420,470,mx-200,470,{col:GOLD});arrow(c,t,ti+.1,mx-420,570,mx-200,570,{col:GOLD});txt(c,'cidr',mx-430,440,{font:MONO(600,22),col:GOLD,al:ap(t,ti,.3),align:'right'});txt(c,'name',mx-430,600,{font:MONO(600,22),col:GOLD,al:ap(t,ti,.3),align:'right'});
  arrow(c,t,to,mx+200,520,mx+400,520,{col:GRN});txt(c,'vpc_id',mx+420,520,{font:MONO(600,22),col:GRN,al:ap(t,to,.3)})}
 if(sh>0){['Payments','Search','Data'].forEach((n,i)=>{const y=260+i*260,a=ap(t,t87+.3+i*.2,.4);if(a<=0)return;c.save();c.globalAlpha=a;panel(c,120,y-90,520,180,{bar:false,fill:'rgba(16,16,32,.95)'});G.user(c,180,y-30,50,[CY,GOLD,GRN][i]);txt(c,n+' team',220,y-30,{font:F(700,24)});
  code(c,170,y+30,['module "net" { source = "./modules/network" }'],{size:15,nums:false,cursor:false});c.restore()})}
 c.restore();
 if(fn>0){c.save();c.globalAlpha=fn;panel(c,160,240,760,420,{title:'network.py'});code(c,220,350,['def network(cidr, name):','    vpc = create_vpc(cidr)','    return vpc.id','','vpc_id = network("10.0.0.0/16", "prod")'],{size:24,lang:'plain',cursor:false});
  panel(c,1000,240,760,420,{title:'main.tf'});code(c,1060,350,['module "network" {','  source = "./modules/network"','  cidr   = "10.0.0.0/16"','  name   = "prod"','}'],{size:24,cursor:false});txt(c,'=',960,450,{font:F(800,60),align:'center',col:GOLD});
  label(c,960,780,'A module is a function for infrastructure',ap(t,wt(88,/^function/),.4),{size:36,w:700});c.restore()}}});
SCN.push({s:89,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#1b1c3a'});const t90=st(90),tc=wt(90,/^Count/);const go=ap(t,t90,.5);
 c.save();c.globalAlpha=1-go;eyebrow(c,'Public module registry',ap(t,st(89),.4),160,130);
 [['terraform-aws-modules/vpc/aws','A whole VPC: subnets, routes, NAT',/^VPC/],['terraform-aws-modules/eks/aws','A Kubernetes cluster on AWS',/^Kubernetes/],['Azure/aks/azurerm','A Kubernetes cluster on Azure',/^Kubernetes/],['terraform-google-modules/network','A Google Cloud network',/^dozen/]].forEach(([n,d,re],i)=>{const a=ap(t,wt(89,re)+i*.05,.4);if(a<=0)return;const x=170+(i%2)*820,y=230+Math.floor(i/2)*290;c.save();c.globalAlpha*=a;c.translate(0,(1-eo(a))*30);panel(c,x,y,760,240,{bar:false,fill:'rgba(18,18,36,.95)'});
  icon(c,['amazonwebservices','kubernetes','azure','googlecloud'][i],x+90,y+120,90,1,{tile:i===0});txt(c,n,x+170,y+90,{font:MONO(600,22),col:PUR});txt(c,d,x+170,y+140,{font:F(500,24),col:DIM});c.restore()});
 c.restore();
 if(go>0){c.save();c.globalAlpha=go;panel(c,120,300,700,330,{title:'servers.tf'});code(c,170,410,['resource "aws_instance" "web" {','  count         = 10','  instance_type = "t3.micro"','}'],{size:24,cursor:false,hl:{1:ap(t,tc,.3)}});
  for(let i=0;i<10;i++){const a=t-(tc+.3+i*.07);if(a<=0)continue;const k=spr(a,1.5,.5),x=1000+(i%5)*175,y=380+Math.floor(i/5)*230;c.save();c.globalAlpha*=cl(a/.2,0,1);c.translate(lerp(820,x,k),lerp(470,y,k));G.server(c,0,0,110,PUR);txt(c,`web[${i}]`,0,90,{font:MONO(500,20),align:'center'});c.restore()}
  txt(c,'count / for_each: copies from one block',960,880,{font:F(600,32),align:'center',al:ap(t,wt(90,/^copies/),.4)});c.restore()}}});

// ---------- CH9 drift ----------
const DR=rackGrid(3,2,1.25,1.5);
SCN.push({s:91,tr:'push',f:(c,t,u)=>{bg(c,t,{grid:0,dust:0,tint:'#24183a'});chap(c,t,91);const th=wt(91,/^hand/),td=wt(92,/^drift/),tc=wt(93,/^catches/),t94=st(94);
 const dr=eo((t-th)/.8),fix=ap(t,wt(94,/^back/),.6)*0;const sh=ap(t,tc-.3,.6);
 W3.draw(c,{cam:[lerp(0,2.8,sh),6,11],look:[lerp(0,2.8,sh),.7,0],fov:32,items:DR.map((g,i)=>i===4?{x:g.x+dr*.35,z:g.z+dr*.25,rot:dr*.35,col:[lerp(PURC[0],AMBC[0],dr),lerp(PURC[1],AMBC[1],dr),lerp(PURC[2],AMBC[2],dr)]}:{x:g.x,z:g.z,col:PURC}),rim:lerp(60,22,sh)});
 const p=W3.proj(DR[4].x,2.2,DR[4].z);if(t>th-1)cursor(c,p[0]+40*(1-dr),p[1]-20,ring(t,th,.4));
 if(t>td-.2&&t<tc)kinetic(c,t,td,[['Drift',GOLD]],960,200,{size:110});
 if(sh>0){terminal(c,1060,160,800,520,t,[['$ terraform plan',tc-.2,26],['Note: Objects have changed outside of',tc+.6],['Terraform',tc+.6],['',tc+.7],['  ~ aws_security_group.web',tc+.9],['      ~ from_port = 443 -> 0',tc+1.0],['      ~ to_port   = 443 -> 65535',tc+1.1],['Plan: 0 to add, 1 to change, 0 to destroy.',tc+1.4]],{size:21,al:sh})}
 if(t>t94-.2){[['Put it back','terraform apply',GRN,/^back/],['Or accept it','update your code',CY,/^update/]].forEach(([a,b,col,re],i)=>{const al=ap(t,wt(94,re),.35);label(c,1260+i*380,800,a,al,{size:32,col,w:700});txt(c,b,1260+i*380,850,{font:MONO(500,22),align:'center',col:DIM,al})})}}});
SCN.push({s:95,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#1b1c36'});const ti=wt(95,/^import/),t96=st(96),go=ap(t,t96-.1,.35);
 c.save();c.globalAlpha=1-go;
 // legacy sketch
 const la=ap(t,st(95)+.2,.4);c.save();c.globalAlpha*=la;c.filter='grayscale(1)';c.globalAlpha*=.75;G.server(c,300,430,150,'#9a9ab0');G.db(c,470,520,120,'#9a9ab0');G.server(c,330,620,120,'#9a9ab0');c.filter='none';c.restore();
 txt(c,'clicked together in 2019',390,780,{font:F(500,24),align:'center',col:DIM,al:la});
 arrow(c,t,ti,600,520,880,520,{col:GOLD,lw:4,packets:2});
 const ia=ap(t,ti,.4);panel(c,920,300,860,420,{title:'import.tf',al:ia});c.save();c.globalAlpha*=ia;code(c,980,410,['import {','  to = aws_instance.legacy','  id = "i-0abc1234def567890"','}','','resource "aws_instance" "legacy" { ... }'],{size:24,cursor:false});c.restore();
 label(c,1350,800,'Now Terraform manages it',ap(t,wt(95,/^control/),.4),{size:32,col:GRN,w:700,dot:GRN});c.restore();
 if(go>0){c.save();c.globalAlpha=go;[['dev',GRN],['staging',GOLD],['production',RED]].forEach(([n,col],i)=>{const x=380+i*580,y=520,a=ap(t,wt(96,[/^dev/,/^staging/,/^production/][i]),.35);if(a<=0)return;c.save();c.globalAlpha*=a;
   rr(c,x-230,y-230,460,460,30);c.fillStyle='rgba(18,18,36,.95)';c.fill();c.strokeStyle=col;c.lineWidth=3;c.stroke();txt(c,n,x,y-170,{font:F(800,40),align:'center',col});G.file(c,x-80,y+10,120,GOLD,'state');G.server(c,x+80,y+10,110,col);c.restore()});
  const tm=wt(96,/^mistake/);if(t>tm){const p=cl((t-tm)/1.2,0,1);const bx=lerp(500,1290,p<.8?p/.8:1-(p-.8)*2.5);c.save();glow(c,bx,520,40,'rgba(255,107,91,A)',.8);c.fillStyle=RED;c.beginPath();c.arc(bx,520,14,0,7);c.fill();c.restore();
   if(p>.75){G.shield(c,1305,520,110,GRN)}label(c,960,920,'A mistake in testing can never touch production',ap(t,wt(96,/^never/),.4),{size:32,w:700})}
  c.restore()}}});

// ---------- CH10 alternatives ----------
SCN.push({s:97,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#1b1a3c'});chap(c,t,97);const t98=st(98),t99=st(99);
 const L=(name,ic,x,y,t0,col)=>{const a=ap(t,t0,.4);if(a<=0)return;icon(c,ic,x,y,110,a,{tile:true});arrow(c,t,t0+.3,x+120,y,x+330,y,{col,head:false});node(c,t,t0+.3,x+460,y,230,100,name,{font:F(700,26),ty:4,stroke:col})};
 L('CloudFormation','amazonwebservices',240,330,wt(98,/^CloudFormation/),GOLD);L('Bicep','azure',240,620,wt(98,/^Bicep/),CY);
 txt(c,'each speaks to its own cloud only',560,800,{font:F(600,26),align:'center',col:DIM,al:ap(t,wt(98,/^own/),.4)});
 const ta=ap(t,t99,.4);if(ta>0){const cx=1420,cy=500;node(c,t,t99,cx,cy,220,200,'Terraform',{icon:'terraform',is:80,iy:-24,lit:.7,ts:26});
  ['amazonwebservices','azure','googlecloud','kubernetes','github','cloudflare','datadog','digitalocean'].forEach((k,i)=>{const an=i/8*6.283-1.57,x=cx+Math.cos(an)*300,y=cy+Math.sin(an)*270,t0=wt(99,/^all/)+i*.06;arrow(c,t,t0,cx+Math.cos(an)*120,cy+Math.sin(an)*110,x-Math.cos(an)*55,y-Math.sin(an)*55,{col:'rgba(143,92,255,.6)',head:false,lw:2});icon(c,k,x,y,58,ap(t,t0+.2,.3),{tile:true})});
  txt(c,'one language · one workflow',cx,cy+380,{font:F(700,30),align:'center',col:INK,al:ap(t,wt(99,/^workflow/),.4)})}}});
SCN.push({s:100,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#22202e',kx:960,ky:200});const ta=wt(100,/^Ansible/),tin=wt(100,/^inside/),th=wt(101,/^house/),tr2=wt(101,/^rooms/),tb=wt(101,/^both/);
 const pa=ap(t,ta,.4)*(1-ap(t,th-.3,.3));[['ansible','Ansible'],[null,'Chef'],[null,'Puppet']].forEach(([k,n],i)=>{const x=560+i*400;if(k)icon(c,k,x,330,110,pa,{tile:true});else{c.save();c.globalAlpha=pa;rr(c,x-82,330-82,164,164,33);c.fillStyle='rgba(245,247,255,.96)';c.fill();txt(c,n[0],x,334,{font:F(800,80),align:'center',col:'#30304a',shadow:false});c.restore()}txt(c,n,x,470,{font:F(700,30),align:'center',al:pa})});
 label(c,960,640,'configure what runs inside a server',ap(t,tin,.4)*(1-ap(t,th-.3,.3)),{size:32,col:DIM,w:600});
 if(t>th-.4){const p=eo((t-th+.2)/1.2);c.save();c.translate(960,600);c.strokeStyle=PUR;c.lineWidth=6;c.lineJoin='round';c.setLineDash([2400]);c.lineDashOffset=2400*(1-p);c.beginPath();c.moveTo(-380,260);c.lineTo(-380,-60);c.lineTo(0,-330);c.lineTo(380,-60);c.lineTo(380,260);c.closePath();c.moveTo(0,-60);c.lineTo(0,260);c.moveTo(-380,100);c.lineTo(380,100);c.stroke();c.restore();
  icon(c,'terraform',420,250,90,ap(t,th,.4));txt(c,'Terraform builds the house',420,340,{font:F(700,28),align:'center',col:PUR,al:ap(t,th,.4)});
  const fr=ap(t,tr2,.4);if(fr>0){c.save();c.globalAlpha=fr;// furniture: sofa, lamp, table, bed
   rr(c,700,780,170,60,12);c.fillStyle=GOLD;c.fill();rr(c,690,750,40,90,10);c.fill();rr(c,840,750,40,90,10);c.fill();line(c,1040,640,1040,840,INK,4);c.fillStyle=INK;c.beginPath();c.moveTo(1000,640);c.lineTo(1080,640);c.lineTo(1060,600);c.lineTo(1020,600);c.fill();glow(c,1040,630,90,'rgba(255,220,150,A)',.5);
   rr(c,1100,560,200,60,10);c.fillStyle=CY;c.fill();rr(c,660,560,160,40,8);c.fillStyle='#c9a4ff';c.fill();c.restore();icon(c,'ansible',1500,250,90,fr,{tile:true});txt(c,'Ansible furnishes the rooms',1500,340,{font:F(700,28),align:'center',col:'#ff8080',al:fr})}
  label(c,960,1000,'Many teams use both',ap(t,tb,.4),{size:32,w:700,dot:GRN})}}});
SCN.push({s:102,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#1c1a3e'});const tp=wt(102,/^Pulumi/),t103=st(103);const go=ap(t,t103+.2,.5);
 c.save();c.globalAlpha=1-go;icon(c,'pulumi',300,300,130,ap(t,tp,.4),{tile:true});txt(c,'Pulumi',300,430,{font:F(700,32),align:'center',al:ap(t,tp,.4)});
 panel(c,560,180,620,330,{title:'index.ts',al:ap(t,wt(102,/^TypeScript/),.4)});c.save();c.globalAlpha*=ap(t,wt(102,/^TypeScript/),.4);code(c,610,280,['const vpc = new aws.ec2.Vpc("main", {','  cidrBlock: "10.0.0.0/16",','});'],{size:20,lang:'plain',cursor:false,nums:false});icon(c,'typescript',1130,230,50);c.restore();
 panel(c,1240,180,560,330,{title:'__main__.py',al:ap(t,wt(102,/^Python/),.4)});c.save();c.globalAlpha*=ap(t,wt(102,/^Python/),.4);code(c,1290,280,['vpc = aws.ec2.Vpc("main",','    cidr_block="10.0.0.0/16")'],{size:20,lang:'plain',cursor:false,nums:false});icon(c,'python',1750,230,50);c.restore();
 txt(c,'instead of HCL',1180,600,{font:F(600,28),align:'center',col:DIM,al:ap(t,wt(102,/^HCL/),.4)});c.restore();
 if(go>0){c.save();c.globalAlpha=go;kinetic(c,t,t103+.2,[['Different',DIM],['syntax.',DIM]],960,330,{size:60,w:700});kinetic(c,t,wt(103,/^same/),[['Same',INK],['big',INK],['idea.',PUR]],960,430,{size:80,w:800});
  [['reviewed',/^reviewed/],['tested',/^tested/],['rolled back',/^rolled/]].forEach(([s,re],i)=>{const t0=wt(103,re),x=520+i*440,a=ap(t,t0,.3);if(a<=0)return;check(c,x-90,700,60,ap(t,t0+.1,.4));txt(c,s,x-40,700,{font:F(700,40),al:a})});c.restore()}}});

// ---------- CH11 licence ----------
SCN.push({s:104,tr:'fade',f:(c,t,u)=>{bg(c,t,{tint:'#2a1420',kx:960,ky:300});chap(c,t,104);const t105=st(105),t106=st(106),t107=st(107);
 if(t<t105)kinetic(c,t,st(104)+.1,[['The',DIM],['plot',INK],['twist.',RED]],960,540,{size:120});
 const ta=ap(t,t105,.4)*(1-ap(t,t107,.4));if(ta>0){c.save();c.globalAlpha=ta;const X0=260,X1=1660,p=eo((t-t105)/1.6);rr(c,X0,360,(X1-X0)*p,40,20);c.fillStyle='rgba(94,227,155,.75)';c.fill();txt(c,'2014',X0,450,{font:MONO(600,26),col:DIM});txt(c,'2023',X1,450,{font:MONO(600,26),col:DIM,align:'right'});
  txt(c,'open source · MPL 2.0',X0+30,381,{font:F(700,22),col:'#08130d',shadow:false,al:p>.4?1:0});
  if(t>t106-.2){const da=ap(t,wt(106,/^August/),.4);txt(c,'10 Aug 2023',960,600,{font:F(800,96),align:'center',al:da});stamp(c,t,wt(106,/^Business/),'BSL 1.1',960,780,{col:GOLD,size:64,rot:-.05})}c.restore()}
 if(t>t107-.2){const a=ap(t,t107,.4);c.save();c.globalAlpha=a;[['Use it at work','free, as before',GRN,true,/^use/],['Build a rival product on it','not allowed',RED,false,/^competitors/]].forEach(([h,s,col,okk,re],i)=>{const x=560+i*800,t0=wt(107,re);panel(c,x-330,330,660,420,{bar:false,fill:'rgba(18,18,34,.95)',stroke:col});
  (okk?check:cross)(c,x,470,110,ap(t,t0+.2,.4),col);txt(c,h,x,630,{font:F(700,34),align:'center'});txt(c,s,x,680,{font:F(500,24),align:'center',col:DIM})});c.restore()}}});
SCN.push({s:108,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#1d1a34'});const tf=wt(108,/^forked/),to=wt(109,/^OpenTofu/),tl=wt(109,/^Linux/),tj=wt(109,/^January/);
 const X=x=>x;c.save();c.lineWidth=10;c.lineCap='round';const p=eo((t-st(108))/1.4);c.strokeStyle=PUR;c.beginPath();c.moveTo(160,420);c.lineTo(lerp(160,1780,p),420);c.stroke();
 for(let i=0;i<9;i++){const x=220+i*180;if(x>lerp(160,1780,p))break;c.fillStyle=i<4?'#fff':PUR;c.beginPath();c.arc(x,420,i===3?18:12,0,7);c.fill()}
 const fp=eo((t-tf)/1.2);if(fp>0){c.strokeStyle='#ffda18';c.beginPath();c.moveTo(760,420);c.bezierCurveTo(900,420,900,700,1040,700);c.lineTo(lerp(1040,1780,fp),700);c.stroke();for(let i=0;i<4;i++){const x=1120+i*180;if(x<lerp(1040,1780,fp)){c.fillStyle='#ffda18';c.beginPath();c.arc(x,700,12,0,7);c.fill()}}}c.restore();
 txt(c,'Terraform (BSL)',1780,370,{font:F(700,30),align:'right',col:PUR,al:ap(t,st(108),.4)});txt(c,'last open (MPL) version',760,350,{font:F(600,22),align:'center',col:DIM,al:ap(t,tf-.3,.4)});
 txt(c,'OpenTofu',1780,780,{font:F(800,48),align:'right',col:'#ffda18',al:ap(t,to,.4)});txt(c,'Linux Foundation',1780,840,{font:F(600,26),align:'right',col:INK,al:ap(t,tl,.4)});
 const ja=ap(t,tj,.4);if(ja>0){callout(c,t,tj,1300,700,1300,560,'Jan 2024 · v1.6.0 stable',{col:'#ffda18',dot:'#ffda18'})}}});
SCN.push({s:110,tr:'whip',f:(c,t,u)=>{bg(c,t,{tint:'#14203a'});const t110=st(110),tb=wt(110,/^billion/),t111=st(111);const go=ap(t,t111,.5);
 c.save();c.globalAlpha=1-go;eyebrow(c,'February 2025',ap(t,t110,.4),160,180);txt(c,'IBM completes its acquisition of HashiCorp',160,280,{font:F(700,52),al:ap(t,wt(110,/^IBM/),.4)});
 const n=6.4*eo((t-wt(110,/^6/)+.3)/.7);txt(c,'$'+n.toFixed(1)+'B',960,560,{font:F(800,220),align:'center',col:GOLD,al:ap(t,wt(110,/^6/)-.2,.3)});txt(c,'enterprise value',960,700,{font:F(500,30),align:'center',col:DIM,al:ap(t,tb,.4)});c.restore();
 if(go>0){c.save();c.globalAlpha=go;terminal(c,160,260,760,360,t,[['$ terraform plan',t111+.2,22],['Plan: 1 to add, 0 to change, 0 to destroy.',t111+1]],{title:'terraform',size:22});terminal(c,1000,260,760,360,t,[['$ tofu plan',t111+.4,22],['Plan: 1 to add, 0 to change, 0 to destroy.',t111+1.2]],{title:'opentofu',size:22});
  txt(c,'same .tf files',960,720,{font:MONO(600,30),align:'center',col:INK,al:ap(t,wt(111,/^language/),.4)});label(c,960,820,'Learn one, use the other',ap(t,wt(111,/^Learn/),.4),{size:36,w:700,dot:GRN});c.restore()}}});

// ---------- CH12 best practices + close ----------
const BP=[['Code in Git, review every plan',(c,x,y)=>icon(c,'git',x,y,58),/^Git/,113],['State: remote, locked, encrypted',(c,x,y)=>G.lock(c,x,y,62,GOLD),/^remote/,114],['Pin provider versions',(c,x,y)=>txt(c,'~>',x,y,{font:MONO(700,36),align:'center',col:CY}),/^Pin/,115],['Small modules',(c,x,y)=>{for(let i=0;i<3;i++){rr(c,x-26+i*10,y-20-i*6+6,34,30,5);c.fillStyle='#1d1f38';c.fill();c.strokeStyle=PUR;c.lineWidth=2;c.stroke()}},/^small/,116],['Never click in the console',(c,x,y)=>{cursor(c,x-10,y-16);cross(c,x,y,60,1)},/^never/,116]];
SCN.push({s:112,tr:'push',f:(c,t,u)=>{bg(c,t,{tint:'#1a1c38'});chap(c,t,112);
 BP.forEach(([s,g,re,si],i)=>{const t0=wt(si,re),a=ap(t,t0,.35);if(a<=0)return;const y=260+i*130,k=spr(t-t0,1.5,.55);c.save();c.globalAlpha=a;c.translate((1-k)*-40,0);panel(c,420,y-50,1080,100,{bar:false,fill:'rgba(18,18,36,.92)'});g(c,500,y);txt(c,s,570,y,{font:F(700,34)});check(c,1430,y,50,ap(t,t0+.5,.4));c.restore()})}});
SCN.push({s:117,tr:'fade',f:(c,t,u)=>{bg(c,t,{grid:0,dust:0,tint:'#1a1636'});const tc=wt(118,/^code/),t119=st(119);
 const van=ap(t,wt(118,/^servers/),.8);
 W3.draw(c,{cam:[16,12.5,18],look:[0,0,0],fov:32,items:G300.map(g=>{const d=Math.hypot(g.x,g.z)/20;const s=1-eo((t-wt(118,/^servers/)-d*.6)/.5);return {x:g.x,z:g.z,s:Math.max(0,s),col:[.6,.55,.8]}}),rim:30,exp:.9});
 if(t<st(118))label(c,960,980,'Remember that Friday evening?',ap(t,st(117)+.2,.4),{size:38,w:700,col:DIM});
 const ca=ap(t,tc-.3,.5);if(ca>0){c.save();c.globalAlpha=ca;c.fillStyle='rgba(4,5,12,.55)';c.fillRect(0,0,W,H);glow(c,960,470,320,'rgba(143,92,255,A)',.35);G.file(c,960,470,260,PUR,'.tf');c.restore();kinetic(c,t,tc,[['The',INK],['code',PUR],['is.',INK]],960,760,{size:90})}}});
SCN.push({s:119,tr:'push',f:(c,t,u)=>{bg(c,t,{grid:0,dust:0,tint:'#1c1840'});const ta=wt(119,/^apply/),t120=st(120);
 W3.draw(c,{cam:[16-u*.25,12,18],look:[0,0,0],fov:32,items:G300.map(g=>{const d=Math.hypot(g.x,g.z)/20+hash(g.i)*.2,a=(t-(ta+d*1.3));const s=back(cl(a/.45,0,1),1.2);return {x:g.x,z:g.z,s:Math.max(0,s),col:PURC,y:(1-cl(a/.45,0,1))*2.2}}),rim:85});
 terminal(c,620,60,680,110,t,[['$ terraform apply',st(119)+.2,22]],{size:22,title:'zsh'});
 if(t>t120-.3){c.fillStyle=`rgba(4,5,12,${.55*ap(t,t120,.5)})`;c.fillRect(0,0,W,H);[['a memory',(c,x,y)=>G.file(c,x,y,120,GOLD,'state'),/^memory/],['a history',(c,x,y)=>icon(c,'git',x,y,110),/^history/],['an undo button',(c,x,y)=>{c.save();c.strokeStyle=GRN;c.lineWidth=10;c.lineCap='round';c.beginPath();c.arc(x,y,48,-2.6,2.2);c.stroke();c.fillStyle=GRN;c.beginPath();c.moveTo(x-62,y-58);c.lineTo(x-18,y-58);c.lineTo(x-48,y-18);c.fill();c.restore()},/^undo/]].forEach(([s,g,re],i)=>{const t0=wt(120,re),a=ap(t,t0,.35);if(a<=0)return;const x=480+i*480,k=spr(t-t0,1.5,.5);c.save();c.globalAlpha=a;c.translate(x,520+(1-k)*40);g(c,0,0);txt(c,s,0,130,{font:F(700,40),align:'center'});c.restore()})}}});
SCN.push({s:121,tr:'cross',f:(c,t,u)=>{bg(c,t,{tint:'#1e1842'});const tp=wt(121,/^plan/),tc=wt(121,/^cloud/);
 const ea=1-ap(t,tc-.3,.35);if(ea>0){c.save();c.globalAlpha=ea;panel(c,460,200,1000,420,{title:'main.tf'});code(c,560,320,['resource "aws_instance" "first" {','  ami           = "ami-0abcdef1234567890"','  instance_type = "t3.micro"','}'],{size:28,shown:typed(t,st(121)+.2,55),typing:true});
  terminal(c,560,660,800,140,t,[['$ terraform plan',tp,22]],{size:24,title:'zsh'});c.restore()}
 const la=ap(t,tc+.05,.6);if(la>0){const lu=t-tc;W3.draw(c,{al:la,cam:[0,2,12.5],look:[0,2.3,0],fov:28,floor:1,grid:.35,logo:{s:.95,y:2.6,ry:-.4+lu*.2,rx:.06,parts:[1,1,1,1].map((_,i)=>eo((lu+.2-i*.1)/.8))},items:[],rim:90,fogN:10,fogF:28});
  txt(c,'TERRAFORM',960,800,{font:F(800,96),align:'center',ls:14,al:ap(t,tc+.4,.6)});txt(c,'Your cloud will never be the same.',960,880,{font:F(500,30),align:'center',col:DIM,al:ap(t,tc+.9,.6)})}}});
