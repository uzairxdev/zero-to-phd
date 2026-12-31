// Lesson 1.2, long: input, processing, output, storage. Theme: a small town post office, then a heater, a vending machine, a game and a message.
const JC={in:RED,pr:BLUE,out:TEAL,st:'#A8652B'},JN=[['Input','in'],['Processing','pr'],['Output','out'],['Storage','st']];
const hd=(s,id,col=INK,z=96,w=0)=>tx(s,960,100,z,{al:'center',col,k:P(S(id,w)-.1)});
const pan=(x,y,w,h,k,f,fill=WHITE,sd=900)=>at(x,y,k,()=>{sk(rr(-w/2,-h/2,w,h,28),{closed:1,fill,seed:sd,w:7});f&&f()});
const heart=(x,y,s,col=RED,sd=950)=>at(x,y,s,()=>{const p=[];for(let i=0;i<=40;i++){const t=i/40*6.2832;p.push([16*Math.sin(t)**3*3,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*3])}sk(p,{closed:1,fill:col,seed:sd,w:6})});
const letter=(x,y,s=1,col=WHITE,r=0,sd=960)=>at(x,y,s,()=>{sk(rr(-62,-42,124,84,8),{closed:1,fill:col,seed:sd,w:6});sk([[-62,-42],[0,6],[62,-42]],{w:5,seed:sd+1})},r);
const parcel=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-70,-90,140,90,6),{closed:1,fill:'#D9A86C',seed:970,w:7});sk([[-12,-90],[-12,0]],{w:18,col:'#F3DDB6',seed:971})});
const holes=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-200,-150,400,300,12),{closed:1,fill:'#C98F5A',seed:980,w:8});for(let r=0;r<3;r++)for(let c=0;c<4;c++)sk(rr(-186+c*94,-136+r*94,82,82,6),{closed:1,fill:'#7A4F2B',seed:981+r*4+c,w:4})});
const cap=(x,y,s)=>at(x,y,s,()=>{sk(rr(-100,-34,200,50,16),{closed:1,fill:BLUE,seed:990,w:7});sk([[-100,16],[130,16]],{w:12,seed:991});sk(el(0,-16,14),{closed:1,fill:GOLD,seed:992,w:4})});
const postbox=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-105,-400,210,400,24),{closed:1,fill:RED,seed:1010});sk(rr(-70,-330,140,26,10),{closed:1,fill:INK,seed:1011});sk([[-105,-120],[105,-120]],{w:6,seed:1012})});
const bag=(x,y,s=1)=>at(x,y,s,()=>{sk([[-44,-84],[-26,-132],[26,-132],[44,-84]],{w:9,seed:1013});sk(rr(-56,-90,112,90,18),{closed:1,fill:'#7FA35A',seed:1014});sk([[-56,-60],[56,-60]],{w:5,seed:1015})});
const shelf=(x,y,s=1,n=9)=>at(x,y,s,()=>{for(let r=0;r<3;r++){sk([[-150,-r*100-6],[150,-r*100-6]],{w:12,col:'#7A4F2B',seed:1020+r});for(let c=0;c<3;c++)if(r*3+c<n)at(-90+c*90,-r*100-8,.5,()=>parcel(0,0,1))}sk([[-150,-300],[-150,0]],{w:12,col:'#7A4F2B',seed:1030});sk([[150,-300],[150,0]],{w:12,col:'#7A4F2B',seed:1031})});
const icoMouse=()=>{sk(rr(-52,-78,104,156,52),{closed:1,fill:WHITE,seed:1100});sk([[0,-78],[0,-10]],{w:6,seed:1101});sk([[-52,-10],[52,-10]],{w:6,seed:1102});sk(rr(-10,-62,20,36,10),{closed:1,fill:GOLD,seed:1103,w:4})};
const icoCpu=()=>chip(0,0,1.15);
const icoScr=()=>{sk(rr(-110,-80,220,140,14),{closed:1,fill:INK,seed:1104});sk(rr(-94,-66,188,110,8),{closed:1,fill:'#BFD3FA',seed:1105,w:4});heart(0,-12,.55,RED,1106);sk([[0,60],[0,84]],{w:12,seed:1107});sk([[-44,86],[44,86]],{w:12,seed:1108})};
const icoDisk=()=>{sk(rr(-90,-40,180,110,30),{closed:1,fill:GREY,seed:1109});sk(el(0,-40,90,28),{closed:1,fill:'#DDD6CC',seed:1110,w:6});sk(el(62,42,8),{closed:1,fill:'#38C98B',seed:1111,w:3})};
const icoTap=()=>{for(const r of[100,66,32])sk(el(0,-10,r),{col:BLUE,w:7,seed:1112+r,al:.3+.7*(1-r/110)});sk([[0,0],[0,70]],{w:36,col:'#F2B184',seed:1113})};
const icoSlot=()=>{sk(rr(-60,-90,120,180,16),{closed:1,fill:RED,seed:1114});sk(rr(-38,-52,76,16,6),{closed:1,fill:INK,seed:1115})};
const icoCogs=()=>{gear(-40,10,58,T*1.2,BLUE);gear(52,-30,42,-T*1.6+.2,GOLD)};
const icoBag=()=>bag(0,70,1.3);
const icoShelf=()=>shelf(0,100,.62,6);
// the four-job strip at the bottom: the active job lights up
function strip(a,y=1000){JN.forEach(([n,k],i)=>{const on=i==a,x=330+i*420;tag(n,x,y,1,{bg:on?JC[k]:'#F4EFE6',col:on?WHITE:GREY,z:on?56:46,seed:1200+i})})}
const stripJ=(...p)=>{let a=-1;p.forEach(([id,j])=>{if(T>=S(id)-.05)a=j});return a};
// ---------- hook
function hook(){
 const tp=S('h1','tap'),rd=S('h1','red');
 phone(560,1030,2.5,()=>{sk(rr(-66,-312,132,150,10),{closed:1,fill:'#BFE3FF',seed:1000,w:4});sk(el(34,-272,17),{closed:1,fill:GOLD,seed:1001,w:4});sk([[-66,-170],[-30,-215],[10,-170],[40,-195],[66,-170],[66,-162],[-66,-162]],{closed:1,fill:'#5CBF7A',seed:1002,w:4});heart(0,-102,.55,T>rd?RED:WHITE,1003)});
 const rp=cl((T-tp)/.5);if(rp>0&&rp<1)sk(el(560,775,40+110*rp),{col:BLUE,w:10,al:1-rp,seed:1004});
 tx('You tap.',1010,230,140,{k:P(S('h1')-.1)});tx('A red heart.',1010,420,140,{col:RED,k:P(rd-.25)});
 tx('Less than a blink.',1010,590,80,{k:P(S('h2')-.1)});robot(1700,1050,.9,T>S('h2','lot')?'think':'idle',-1);
 if(T>S('h2','lot'))tx('?',1700,640,120,{al:'center',col:RED,k:P(S('h2','lot'))});
}
const icoHeartTap=()=>{icoTap();};
function four(){
 tx('Four jobs',960,110,108,{al:'center',k:P(S('h3')-.1)});
 [['The tap went in','Input','in',icoTap,'went in'],['It decided','Processing','pr',icoCpu,'decided'],['The screen changed','Output','out',icoScr,'changed'],['It was saved','Storage','st',icoDisk,'written down']].forEach(([s,n,j,f,w],i)=>{const x=250+i*473,k=P(S('h3',w)-.3);
  pan(x,520,420,540,k,()=>{at(0,-80,1.5,f);tx(s,0,150,40,{al:'center',wt:700,f:'Shan',col:INK})});tx(n,x,860,66,{al:'center',col:JC[j],k:P(S('h4',n==='Processing'?'processing':n.toLowerCase()))})});
 if(T>S('h4','four'))tx('input · processing · output · storage',960,985,50,{al:'center',f:'Shan',wt:700,k:P(S('h4','input'))});
}
function recap(){
 robot(480,1000,1.7,T>S('p1','Today')?'happy':'idle',1);
 tx('Last time',860,260,70,{col:GREY,k:P(S('p1')-.1)});tx('a machine that follows',860,380,84,{k:P(S('p1','machine'))});tx('instructions',860,510,120,{col:RED,k:P(S('p1','instructions'))});
 tx('Today: how the work flows',860,760,70,{col:BLUE,k:P(S('p1','Today'))});sk([[860,820],[1200,812],[1560,822]],{col:BLUE,w:10,pr:E(S('p1','flows'),.5),seed:1210});arrow(1440,835,1600,822,E(S('p1','flows')+.4,.3),BLUE);
}
// ---------- post office
function post(){
 hd('A small post office','p2');ground(900,0,W);
 const t3=S('p3'),t4=S('p4'),t5=S('p5'),t6=S('p6');
 postbox(185,900,P(t3-.1));
 for(let i=0;i<4;i++){const q=cl((T-S('p3','drop')-i*.4)/.9);if(q>0&&q<1)letter(185,lerp(240,560,q*q),.8*(1-.5*q),WHITE,.4*Math.sin(i+T*3),1300+i)}
 const cl4=P(t4-.1);if(cl4>0){robot(560,900,1,T>t4+3?'happy':'idle',1);cap(560,900-345+38,1);holes(960,420,1.1*cl4)}
 [[0,0],[2,1],[1,2],[3,0]].forEach(([c,r],i)=>{const t0=S('p4','sorts')+i*.45,q=cl((T-t0)/.8);if(q<=0)return;const tx0=960+(-186+c*94+41)*1.1,ty0=420+(-136+r*94+41)*1.1,x=lerp(185,tx0,out(q)),y=lerp(560,ty0,q)-Math.sin(q*Math.PI)*170;letter(x,y,lerp(.8,.42,q),[WHITE,'#FFE9A8','#CFE6FF','#FFD6D0'][i],0,1310+i)});
 if(T>t5-.1){const d=P(t5-.1);at(1700,900,d,()=>sk(rr(-120,-420,240,420,14),{closed:1,fill:'#E3B27F',seed:1320}));const q=E(S('p5','carried'),1.6);if(q<1)bag(lerp(1200,1700,q),lerp(880,860,q),1-.35*q)}
 if(T>t6-.1)shelf(1330,900,P(t6-.1)*1.1,9);
 tag('comes in',185,440,P(S('p3','comes in')),{bg:'#FFB9AA',z:50});tag('the work',560,470,P(S('p4','work happens')),{bg:'#AFC6FF',z:50});tag('goes out',1700,430,P(S('p5','go out')),{bg:'#8ED6C9',z:50});tag('kept',1330,520,P(S('p6','kept')),{bg:'#E9C99B',z:50});
}
function map(){
 hd('Same four jobs, no bricks','p7',INK,88);
 [[icoSlot,icoMouse,'Input','in','comes in'],[icoCogs,icoCpu,'Processing','pr','Work'],[icoBag,icoScr,'Output','out','goes out'],[icoShelf,icoDisk,'Storage','st','kept']].forEach(([a,b,n,j,w],i)=>{const x=240+i*480,t=S('p7',w);
  pan(x,340,380,270,P(S('p7')+i*.15),()=>at(0,0,1.15*P(t-.9),a),'#FBF3E4',1400+i);arrow(x,490,x,590,E(t,.3),GREY);pan(x,740,380,250,P(S('p7')+.6+i*.15),()=>at(0,0,1.1*P(t),b),WHITE,1410+i);tx(n,x,930,64,{al:'center',col:JC[j],k:P(t+.1)})});
 tx('post office',960,215,1,{a:0});tx('post office',70,200,40,{wt:700,f:'Shan',col:GREY,a:E(S('p7')+.2,.3)});
}
// ---------- input
function translate(){
 hd('Input: from the real world to a signal','i1',RED,82);
 const k=P(S('i1','Input'));
 [[icoTap,'a finger',300],[()=>{for(let i=0;i<5;i++)sk(el(-30+i*10,0,20+i*22,30+i*34,-1.1,1.1),{w:7,seed:1500+i,col:BLUE})},'a voice',650],[()=>{sk(el(0,0,50),{closed:1,fill:GOLD,seed:1510});for(let i=0;i<8;i++){const a=i*.785;sk([[Math.cos(a)*70,Math.sin(a)*70],[Math.cos(a)*100,Math.sin(a)*100]],{w:8,col:GOLD,seed:1511+i})}},'light',1000]].forEach(([f,s,x],i)=>{const t=S('i2',['finger','voice','real world'][i]);at(x,430,P(t-.1),()=>{at(0,0,1.2,f)});tx(s,x,620,52,{al:'center',a:E(t,.3)})});
 pan(1360,430,260,230,P(S('i2','one job')),()=>{tx('translate',0,-30,50,{al:'center',col:INK});sk([[-70,30],[70,30]],{w:8,seed:1520});arrow(-60,30,70,30,1,RED)},'#FFE9E2',1521);
 arrow(1020,430,1215,430,E(S('i2','turn'),.4),INK);arrow(1360,552,1360,598,E(S('i2','signal'),.35));
 const bits='0 1 0 0 1 1 0 1 0 1 1 0';tx(bits,1360,640,48,{al:'center',col:BLUE,k:P(S('i2','signal the computer')),rot:0});
 tx('signals the computer can use',960,820,64,{al:'center',col:BLUE,k:P(S('i2','electrical'))});
 robot(1700,1050,.7,'idle',-1);
}
function keys(){
 hd('Keyboard and mouse','i3',INK,90);
 pan(540,560,700,380,P(S('i3','keyboard')),()=>{for(let r=0;r<3;r++)for(let i=0;i<8;i++){const on=r==1&&i==Math.floor(T*3)%8;sk(rr(-300+i*76,-120+r*86,62,64,10),{closed:1,fill:on?GOLD:'#E8E0D4',seed:1530+r*8+i,w:5})}},WHITE,1531);
 tx('a code for the key',540,830,52,{al:'center',col:RED,k:P(S('i3','code'))});
 pan(1400,560,330,380,P(S('i3','mouse')),()=>{at(0,0,1.8,icoMouse)},WHITE,1532);
 [[0,-1],[1,0],[0,1],[-1,0]].forEach(([dx,dy],i)=>{const t=S('i3',['left','right','up','down'][i]),m=E(t,.3)*(1-E(t+.5,.3));if(m>0)arrow(1400+dx*40*(dx?1:0)-dy*0,560+dy*40,1400+dx*130,560+dy*130,m,TEAL,1540+i)});
 tx('small steps',1400,830,52,{al:'center',col:TEAL,k:P(S('i3','steps'))});
}
function senses(){
 hd('More ways in','i4',INK,90);
 [[()=>{sk(rr(-60,-100,120,200,14),{closed:1,fill:INK,seed:1550});sk(rr(-48,-84,96,150,6),{closed:1,fill:'#BFD3FA',seed:1551,w:3});at(8,20,.5,icoTap)},'touchscreen','touchscreen',340],
  [()=>{sk(rr(-34,-90,68,120,34),{closed:1,fill:GREY,seed:1552});sk([[-60,0],[-60,40],[-30,76],[30,76],[60,40],[60,0]],{w:9,seed:1553});sk([[0,76],[0,110]],{w:9,seed:1554})},'microphone','microphone',960],
  [()=>{sk(rr(-90,-60,180,120,18),{closed:1,fill:INK,seed:1555});sk(el(0,0,40),{closed:1,fill:'#9FC4F5',seed:1556});sk(rr(-40,-82,60,22,6),{closed:1,fill:GREY,seed:1557,w:5})},'camera','camera',1580]].forEach(([f,s,w,x])=>{const t=S('i4',w);pan(x,470,420,420,P(t-.2),()=>at(0,-10,1.4,f));tx(s,x,730,58,{al:'center',k:P(t)})});
 const z=E(S('i4','millions'),1.2);if(T>S('i4','pixels')-1.4){const s=lerp(26,44,z);for(let j=0;j<4;j++)for(let i=0;i<6;i++){g.fillStyle=['#F6B42C','#9FC4F5','#5CBF7A','#E9543B'][(i+j)%4];g.fillRect(1580-3*s+i*s,500+j*s-110,s-3,s-3)}}
 tx('pixels',1580,890,58,{al:'center',col:RED,k:P(S('i4','pixels'))});
}
function sources(){
 hd('Input is not only from people','i5',INK,84);
 const A=[['thermometer',()=>{sk(rr(-22,-130,44,220,22),{closed:1,fill:WHITE,seed:1560});sk(el(0,95,38),{closed:1,fill:RED,seed:1561});sk([[0,95],[0,-30-30*Math.sin(T)]],{w:16,col:RED,seed:1562})},'thermometer',350],['lift button',()=>{sk(el(0,0,100),{closed:1,fill:'#DDD6CC',seed:1563});sk(el(0,0,70),{closed:1,fill:GOLD,seed:1564});sk([[-24,22],[0,-26],[24,22]],{w:12,seed:1565})},'button',960],['another computer',()=>laptop(0,90,.62),'Another',1570]];
 A.forEach(([s,f,w,x],i)=>{const t=S('i5',w);pan(x,500,420,400,P(S('i5')+i*.25),()=>at(0,0,1.3*P(t-.2),f));tx(s,x,790,54,{al:'center',k:P(t)})});
 arrow(350,830,350,900,1,GREY);
 tx('sends the temperature',350,930,44,{al:'center',wt:700,f:'Shan',col:RED,a:E(S('i5','temperature'),.3)});tx('sends a request',960,930,44,{al:'center',wt:700,f:'Shan',col:RED,a:E(S('i5','request'),.3)});tx('sends a message',1570,930,44,{al:'center',wt:700,f:'Shan',col:RED,a:E(S('i5','message'),.3)});
}
function nums(){
 hd('What arrives: numbers','i6',INK,96);
 const rows=['0 1 1 0 0 1 0 1','1 1 0 1 0 0 1 0','0 0 1 1 1 0 1 1','1 0 1 0 0 1 1 0'];
 rows.forEach((r,i)=>tx(r,420+(i%2)*140,300+i*110+((T*40*(i+1))%24),70,{col:BLUE,al:'left',a:.9*P(S('i6')+i*.15)}));
 robot(1450,1020,1.15,T>S('i6','data')?'happy':'idle',-1);
 pan(1450,330,500,200,P(S('i6','data')),()=>tx('data',0,6,130,{al:'center',col:RED}),'#FFE9E2',1580);tx('raw things that come in',1450,480,44,{al:'center',wt:700,f:'Shan',a:E(S('i6','raw'),.3)});
}
function info(){
 hd('Data + meaning = information','i7',INK,86);
 const q=P(S('i7'));pan(430,520,420,380,q,()=>{tx('38',0,0,230,{al:'center',col:BLUE})});tx('data',430,760,64,{al:'center',col:BLUE,k:q});
 plus: {const k=P(S('i7','classroom'));at(960,520,k,()=>{tx('+',0,0,160,{al:'center'})});pan(1010,520,10,10,0);
 pan(1450,520,560,380,P(S('i7')+.6),()=>{sk(rr(-210,-130,260,170,10),{closed:1,fill:'#2E6B4F',seed:1590});tx('class 7B',-80,-60,52,{al:'center',col:WHITE});sk([[130,-120],[130,60]],{w:24,seed:1591});sk(el(130,80,34),{closed:1,fill:RED,seed:1592});tx('degrees',-10,110,50,{al:'center',col:GREY})},'#E4F1E9',1593)}
 tx('information',960,880,100,{al:'center',col:TEAL,k:P(S('i7','information')+.4)});tx('38 °C is hot for a classroom',960,990,50,{al:'center',wt:700,f:'Shan',a:E(S('i7','information')+1,.4)});
}
// ---------- camera
function camGrid(){
 hd('A camera is a grid of light sensors','e1',INK,80);
 const gz=70,ox=960-gz*5,oy=220;
 const z=E(S('e2','one for each'),.6);
 pan(430,560,300,300,P(S('e1')),()=>{sk(rr(-110,-50,220,130,18),{closed:1,fill:INK,seed:1600});sk(el(0,15,48),{closed:1,fill:'#9FC4F5',seed:1601});sk(rr(-60,-72,70,26,6),{closed:1,fill:GREY,seed:1602,w:5})});
 const cols=['#F6B42C','#9FC4F5','#5CBF7A','#E9543B','#F9E0DA'];
 for(let j=0;j<8;j++)for(let i=0;i<10;i++){const a=cl((T-S('e2')-(i+j)*.035)/.3);if(a>0){g.fillStyle=cols[(i*3+j*2)%5];g.fillRect(ox+i*gz+4,oy+j*gz+4+260,gz-8,gz-8)}}
 sk(rr(ox-8,oy+252,gz*10+16,gz*8+16,10),{closed:1,seed:1603});
 const hi=Math.floor(T*6)%10;if(T>S('e2','measures')){sk(rr(ox+hi*gz,oy+260+2*gz,gz,gz,4),{closed:1,col:RED,w:8,seed:1604})}
 tag('sensor',430+0,300,P(S('e2','sensor')),{bg:GOLD,z:50});
}
function rgb(){
 hd('One pixel = three numbers','e3',INK,90);
 const v=[240,170,60],c=[RED,'#3DB36B',BLUE],n=['red','green','blue'];
 pan(430,540,340,340,P(S('e3')),()=>{g.fillStyle='rgb(240,170,60)';g.fillRect(-120,-120,240,240);sk(rr(-120,-120,240,240,14),{closed:1,seed:1610,w:8})},WHITE,1611);
 v.forEach((x,i)=>{const t=S('e3',['red','green','blue'][i]),k=E(t,.5),y=380+i*170;tx(n[i],800,y,64,{col:c[i],a:k});sk(rr(1010,y-32,560,64,30),{closed:1,fill:WHITE,seed:1612+i,w:6,al:k});if(k>.05)sk(rr(1010,y-32,64+496*x/255*k,64,30),{closed:1,fill:c[i],seed:1615+i,w:6});tx(String(Math.round(x*k)),1650,y,70,{a:k})});
 tx('mix the three lights: every colour',960,950,56,{al:'center',wt:700,f:'Shan',a:E(S('e3','Mixing'),.4)});
}
function million(){
 hd('Counting the numbers in one picture','e4',INK,76);
 pan(560,520,520,350,P(S('e4')),()=>{sk(rr(-210,-120,420,240,8),{closed:1,fill:'#BFD3FA',seed:1620});for(let i=0;i<12;i++)sk([[-210+i*35,-120],[-210+i*35,120]],{w:2,seed:1621+i,col:'#8CA7DB'});tx('1920',0,-150,56,{al:'center',col:BLUE});tx('1080',-250,0,56,{al:'center',col:BLUE,rot:-1.57})},WHITE,1622);
 tx('1920 × 1080 = 2 073 600',1170,330,64,{k:P(S('e4','two million'))});tx('× 3 = 6 220 800',1170,450,86,{col:RED,k:P(S('e4','three numbers'))});
 tx('numbers for one picture',1170,560,50,{wt:700,f:'Shan',a:E(S('e4','six million'),.4)});
 const b=E(S('e5','simply'),.8),y=830;
 pan(560,y,520,150,P(S('e5')),()=>{tx('42  58  61  57  …',0,4,70,{al:'center',col:BLUE})},WHITE,1623);arrow(840,y,1060,y,E(S('e5','add'),.4),RED);
 pan(1340,y,520,150,P(S('e5','add')),()=>{tx(b>.5?'62  78  81  77  …':'42  58  61  57  …',0,4,70,{al:'center',col:b>.5?TEAL:BLUE})},WHITE,1624);tx('+20',950,770,56,{al:'center',col:RED,a:E(S('e5','add'),.3)});
}
// ---------- processing
function clerk(){
 hd('Processing: following instructions','c1',BLUE,88);
 robot(480,1000,1.55,'think',1);cap(480,1000-345*1.55+54,1.55);
 pan(1250,560,700,430,P(S('c1','Processing')),()=>{at(0,0,1.7,icoCpu)},'#E6EAF8',1630);
 tx('the processor',1250,840,66,{al:'center',col:BLUE,k:P(S('c2','processor'))});tx('the CPU',1250,930,66,{al:'center',col:RED,k:P(S('c2','CPU'))});
 if(T>S('c2','one idea'))tx('one idea',1250,300,54,{al:'center',wt:700,f:'Shan',col:GREY,a:E(S('c2','one idea'),.3)});
}
function steps(){
 hd('Tiny steps only','c3',INK,100);
 [['Add','3 + 4 = 7',BLUE,'Add'],['Compare','is 5 < 8 ?  yes',RED,'Compare'],['Copy','7  →  box B',TEAL,'Copy']].forEach(([s,ex,col,w],i)=>{const x=340+i*620,t=S('c3',w);pan(x,520,520,420,P(S('c3')+i*.3),()=>{tx(s,0,-110,100,{al:'center',col,k:P(t)});tx(ex,0,50,56,{al:'center'});if(i==0){for(let k=0;k<3;k++)sk(el(-40+k*40,130,12),{closed:1,fill:GOLD,seed:1640+k,w:4})}},WHITE,1635+i)});
 tx('nearly all it does',960,900,70,{al:'center',col:RED,k:P(S('c3','nearly'))});
}
function fast(){
 hd('Billions of steps every second','c4',INK,86);
 const t0=S('c5','Suppose');
 pan(520,520,740,360,P(S('c4','Because')),()=>{tx('1 000 000 000',0,-30,96,{al:'center',col:BLUE});tx('steps in one second',0,90,52,{al:'center',wt:700,f:'Shan'});},WHITE,1650);
 robot(1550,1000,1.2,T>t0+4?'sad':'idle',-1);
 const sec=Math.floor(T*3)%10;
 pan(1550,430,660,300,P(t0),()=>{tx('one step per second',0,-90,48,{al:'center',wt:700,f:'Shan'});tx('almost 32 years',0,20,88,{al:'center',col:RED,k:P(S('c5','thirty-two')+.0)});tx('for a billion steps',0,105,48,{al:'center',wt:700,f:'Shan',a:E(S('c5','thirty-two')+.6,.3)})},'#FFE9E2',1651);
 const p=E(S('c5','does them'),.7);if(p>0){tx('the processor:  about 1 second',520,790,70,{al:'center',col:TEAL,k:p})}
 for(let i=0;i<14;i++){const a=(T*3+i)%14/14;g.fillStyle=BLUE;g.globalAlpha=.25+.5*a;g.fillRect(180+i*50,930,34,34);g.globalAlpha=1}
}
function progSwap(){
 hd('Change the program, change the job','c6',INK,84);
 const sw=T>S('c6','game');
 pan(960,560,380,300,P(S('c6')),()=>{at(0,0,1.6,icoCpu)},'#E6EAF8',1660);tx('same machine',960,760,52,{al:'center',wt:700,f:'Shan',col:GREY,a:E(S('c6','Change'),.4)});
 const k=P(S('c6','calculator'));pan(400,580,330,420,k*(sw?0:1)+(sw?P(S('c6','game')):0),()=>{if(!sw){sk(rr(-110,-150,220,60,8),{closed:1,fill:'#DDF0E4',seed:1661,w:4});tx('7+5=12',90,-120,40,{al:'right'});for(let i=0;i<9;i++)sk(rr(-110+(i%3)*78,-60+Math.floor(i/3)*70,64,56,10),{closed:1,fill:WHITE,seed:1662+i,w:4})}else{robot(0,120,.5,'happy');sk([[-130,128],[130,128]],{w:8,seed:1671})}},WHITE,1672);
 tx(sw?'game program':'calculator program',400,850,52,{al:'center',col:sw?RED:BLUE,k:1});tx(sw?'moves a character':'adds',400,930,50,{al:'center',wt:700,f:'Shan',a:E(S('c6',sw?'moves':'adds'),.3)});
 arrow(560,580,740,580,E(S('c6','Change')+.2,.3),BLUE);
}
function procSum(){
 hd('Processing: input becomes something new','c7',BLUE,78);
 const n=['adds','sorts','compares','decides','changes'];
 pan(430,520,300,260,P(S('c7')),()=>{tx('in',0,0,130,{al:'center',col:RED})},WHITE,1680);arrow(600,520,720,520,E(S('c7','adds'),.3));
 pan(960,520,420,330,P(S('c7','adds')),()=>{at(0,-20,1.2,icoCogs)},'#E6EAF8',1681);arrow(1180,520,1300,520,E(S('c7','changes')+.5,.3));
 pan(1490,520,300,260,P(S('c7','changes')),()=>{tx('new',0,0,120,{al:'center',col:TEAL})},WHITE,1682);
 n.forEach((s,i)=>tx(s,960-(2-i)*0,720+i*0+0,1,{a:0}));
 n.forEach((s,i)=>tag(s,240+i*360,800,P(S('c7',s)),{bg:['#E9C99B','#AFC6FF','#FFE9A8','#8ED6C9','#FFB9AA'][i],z:52,seed:1690+i}));
 tx('it only follows steps',960,960,64,{al:'center',col:RED,k:P(S('c7','follows'))});
}
// ---------- output
function outDef(){
 hd('Output: what comes back to the world','o1',TEAL,82);
 const z=E(S('o2','pixel'),1.2);
 pan(600,560,760,580,P(S('o2')-.2),()=>{sk(rr(-340,-250,680,420,24),{closed:1,fill:INK,seed:1700});for(let j=0;j<12;j++)for(let i=0;i<18;i++){const x=-306+i*34,y=-218+j*30,lit=(i+j+Math.floor(T*2))%7<4;g.fillStyle=(Math.hypot(i-9,j-6)<4.5+z*0)?'#FF7A66':'#BFD3FA';if(Math.hypot(i-9,j-6)>=4.5)g.fillStyle=((i*7+j*3)%5<2)?'#9FC4F5':'#BFD3FA';g.fillRect(x,y,30,26)}sk([[0,170],[0,230]],{w:20,seed:1701});sk([[-90,235],[90,235]],{w:16,seed:1702})},WHITE,1703);
 tx('Every pixel is told',1030,360,64,{k:P(S('o2','Every'))});tx('which colour to be.',1030,450,64,{k:P(S('o2','colour'))});
 tag('screen',600,220,P(S('o2','screen')),{bg:'#8ED6C9',z:52});
 robot(1580,1000,1.1,'happy',-1);
}
function speakers(){
 hd('Sound and print','o3',INK,96);
 pan(520,560,560,540,P(S('o3','speaker')),()=>{sk(rr(-130,-200,260,400,26),{closed:1,fill:INK,seed:1710});const m=Math.sin(T*18)*6;sk(el(0,-60,70+m),{closed:1,fill:GREY,seed:1711});sk(el(0,-60,26),{closed:1,fill:WHITE,seed:1712,w:4});sk(el(0,100,46+m*.6),{closed:1,fill:GREY,seed:1713});for(let i=0;i<3;i++)sk(el(150+i*36,-60,50+i*26,50+i*26,-.9,.9),{w:7,col:BLUE,seed:1714+i,al:.9-.3*i})},WHITE,1717);
 tx('shaking air',520,880,60,{al:'center',col:BLUE,k:P(S('o3','shakes'))});
 pan(1400,560,560,540,P(S('o3','printer')),()=>{sk(rr(-210,-60,420,170,26),{closed:1,fill:'#DDD6CC',seed:1718});sk(rr(-130,-170,260,90,6),{closed:1,fill:WHITE,seed:1719});const y=E(S('o3','ink'),1.2)*50;sk(rr(-110,40-y*0+0,220,130+y,6),{closed:1,fill:WHITE,seed:1720});for(let i=0;i<4;i++)sk([[-80,80+i*26+y*.2],[40+(i%2)*30,80+i*26+y*.2]],{w:8,col:BLUE,seed:1721+i,al:E(S('o3','ink'),.6)})},WHITE,1725);
 tx('ink on paper',1400,880,60,{al:'center',col:RED,k:P(S('o3','ink'))});
}
function motion(){
 hd('Output can be movement','o4',INK,90);
 const A=[['robot arm',()=>{sk([[-80,100],[-30,-20],[60,-70]],{w:30,seed:1730});sk(el(-30,-20,22),{closed:1,fill:GOLD,seed:1731,w:5});sk([[60,-70],[110,-40],[100,-100]],{w:12,seed:1732});sk(rr(-110,90,120,40,6),{closed:1,fill:GREY,seed:1733})},'motor',290],
  ['washing drum',()=>{sk(el(0,0,100),{closed:1,fill:GREY,seed:1734});sk(el(0,0,74),{closed:1,fill:'#9FC4F5',seed:1735,w:5});g.save();g.rotate(T*2);sk(el(0,0,46,46,0,2.2),{col:WHITE,w:10});g.restore()},'drum',770],
  ['lamp',()=>{const on=T>S('o4','switches');if(on)for(let i=0;i<9;i++)sk([[Math.cos(i*.7)*84,-50+Math.sin(i*.7)*84],[Math.cos(i*.7)*118,-50+Math.sin(i*.7)*118]],{w:9,col:GOLD,seed:1736+i});sk(el(0,-50,56),{closed:1,fill:on?'#FFE27A':WHITE,seed:1745});sk(rr(-24,0,48,70,8),{closed:1,fill:GREY,seed:1746})},'lamp',1250],
  ['door lock',()=>{const open=T>S('o4','unlocks');sk(rr(-60,-10,120,100,14),{closed:1,fill:GOLD,seed:1747});sk([[-34,-10],[-34,-50],[0,-84],[34,-50+(open?-26:0)],[34,-10]],{w:14,seed:1748});sk(el(0,40,12),{closed:1,fill:INK,seed:1749,w:3})},'unlocks',1700]];
 A.forEach(([s,f,w,x],i)=>{const t=S('o4',w);pan(x,520,400,420,P(S('o4')+i*.3),()=>at(0,0,1.35*P(t-.2),f));tx(s,x,790,52,{al:'center',k:P(t)})});
}
function chain(){
 hd('Output of one = input of the next','o5',INK,76);
 const P1=(x,y,k)=>pan(x,y,300,360,k,()=>{at(0,0,.9,()=>phone(0,150,.9))},WHITE,1750);
 phone(260,880,1.8,()=>{tx('Hi!',0,-190,44,{al:'center'})});tag('output',260,160,P(S('o5','output')),{bg:'#8ED6C9',z:52});
 phone(1660,880,1.8,()=>{if(T>S('o5','input'))tx('Hi!',0,-190,44,{al:'center'})});tag('input',1660,160,P(S('o5','theirs')),{bg:'#FFB9AA',z:52});
 const q=E(S('o5','becomes'),1.4);for(let i=0;i<4;i++){const x=lerp(440,1480,cl(q*1.25-i*.07));if(q>0&&q<1)letter(x,540+Math.sin(i+T*6)*14,.6,WHITE,0,1760+i)}
 if(T>S('o6')){tx('a chain of post offices',960,900,80,{al:'center',col:BLUE,k:P(S('o6','chain'))});[620,800,980,1160,1340].forEach((x,i)=>at(x,720,P(S('o6','city')+i*.12),()=>{sk(rr(-40,-34,80,68,10),{closed:1,fill:['#E9C99B','#AFC6FF','#8ED6C9','#FFE9A8','#FFB9AA'][i],seed:1770+i});sk([[-40,-34],[0,-6],[40,-34]],{w:5,seed:1780+i})}))}
 else{sk([[440,540],[1480,540]],{w:8,col:GREY,seed:1790,pr:E(S('o5','becomes'),1.4)})}
}
// ---------- storage
function shelves(){
 hd('Storage: the shelves at the back','s1','#A8652B',88);
 shelf(540,900,P(S('s1','shelves'))*1.9,9);
 const it=[['photos',()=>{sk(rr(-50,-40,100,80,8),{closed:1,fill:'#BFE3FF',seed:1800,w:5});sk(el(22,-14,10),{closed:1,fill:GOLD,seed:1801,w:3})},'photos'],['songs',icoNote,'songs'],['homework',()=>{sk(rr(-46,-56,92,112,6),{closed:1,fill:WHITE,seed:1802,w:5});for(let i=0;i<4;i++)sk([[-30,-34+i*22],[30,-34+i*22]],{w:5,seed:1803+i})},'homework'],['programs',icoGame,'programs']];
 it.forEach(([s,f,w],i)=>{const t=S('s2',w),x=1250+(i%2)*400,y=330+Math.floor(i/2)*320;pan(x,y,340,260,P(t-.1),()=>at(0,-20,1.1,f),WHITE,1810+i);tx(s,x,y+92,48,{al:'center',k:P(t)})});
 tag('kept, even when the power is off',1450,880,P(S('s2','even when')),{bg:'#E9C99B',z:50});
}
function devices(){
 hd('Storage devices','s3',INK,96);
 [['hard disk',()=>{sk(el(0,0,100),{closed:1,fill:'#DDD6CC',seed:1820});sk(el(0,0,26),{closed:1,fill:GREY,seed:1821,w:5});sk([[60,60],[10,0]],{w:12,col:GREY,seed:1822})},'hard',300],['SSD',()=>{sk(rr(-110,-60,220,120,12),{closed:1,fill:'#2F5BE7',seed:1823});for(let i=0;i<4;i++)sk(rr(-80+i*44,-40,34,50,4),{closed:1,fill:INK,seed:1824+i,w:4});sk([[-110,30],[110,30]],{w:6,col:GOLD,seed:1830})},'SSD',780],['memory card',()=>{sk([[-50,-80],[30,-80],[60,-50],[60,80],[-50,80]],{closed:1,fill:INK,seed:1831});for(let i=0;i<4;i++)sk([[-30+i*18,-70],[-30+i*18,-30]],{w:6,col:GOLD,seed:1832+i})},'memory card',1260],['USB stick',()=>{sk(rr(-30,-100,60,140,10),{closed:1,fill:TEAL,seed:1836});sk(rr(-22,-130,44,40,4),{closed:1,fill:GREY,seed:1837,w:5})},'USB',1680]].forEach(([s,f,w,x])=>{const t=S('s3',w);pan(x,520,400,440,P(S('s3')+[0,1,2,3][['hard','SSD','memory card','USB'].indexOf(w)]*.3),()=>at(0,0,1.3*P(t-.2),f));tx(s,x,810,54,{al:'center',k:P(t)})});
 tx('solid state drive',780,880,42,{al:'center',wt:700,f:'Shan',col:GREY,a:E(S('s3','solid'),.3)});
}
function photos(){
 hd('Storage is big','s4',INK,100);
 pan(500,540,420,420,P(S('s4','photo')),()=>{sk(rr(-150,-130,300,260,14),{closed:1,fill:'#BFE3FF',seed:1840});sk(el(70,-60,34),{closed:1,fill:GOLD,seed:1841});sk([[-150,60],[-70,-20],[0,50],[60,0],[150,70],[150,116],[-150,116]],{closed:1,fill:'#5CBF7A',seed:1842,w:6})},WHITE,1843);
 tx('a few megabytes',500,820,60,{al:'center',col:RED,k:P(S('s4','few'))});
 const n=Math.round(E(S('s4','thousands'),1.6)*30);
 for(let i=0;i<n;i++){const x=980+(i%10)*88,y=330+Math.floor(i/10)*88;sk(rr(x,y,76,60,8),{closed:1,fill:['#BFE3FF','#FFE9A8','#CFEFD8'][i%3],seed:1850+i,w:4})}
 tx('thousands of them',1420,780,64,{al:'center',col:BLUE,k:P(S('s4','thousands'))});
}
function memory(){
 hd('Memory is different','s5',INK,96);
 pan(520,540,500,440,P(S('s5')+.2),()=>{sk(rr(-210,-30,420,150,10),{closed:1,fill:'#C98F5A',seed:1860});sk([[-180,120],[-180,200]],{w:14,seed:1861});sk([[180,120],[180,200]],{w:14,seed:1862});parcel(-80,-30,.7);sk(rr(10,-100,130,70,6),{closed:1,fill:WHITE,seed:1863,w:5})},WHITE,1864);
 tx('memory = RAM = the desk',520,830,50,{al:'center',col:BLUE,k:P(S('s5','RAM'))});
 pan(1400,540,500,440,P(S('s5')+.8),()=>{const b=Math.floor(T*3)%2;sk(rr(-110,-150,220,300,26),{closed:1,fill:'#FFE9E2',seed:1865});tx('power off',0,-60,38,{al:'center',col:RED});tx('desk: empty',0,30,36,{al:'center'});tx('✗',0,110,96,{al:'center',col:RED})},WHITE,1866);
 tag('lesson 8',1400,820,P(S('s5','number eight')),{bg:GOLD,z:50});
}
function whyBoth(){
 hd('Desk and shelf: two jobs','s5b',INK,86);
 pan(400,520,500,420,P(S('s5b')+.1),()=>{tx('memory',0,-140,60,{al:'center',col:BLUE});tx('fast',0,-60,66,{al:'center',col:TEAL});tx('small',0,20,66,{al:'center'});tx('forgets',0,100,66,{al:'center',col:RED})},WHITE,1870);
 pan(1520,520,500,420,P(S('s5b')+.5),()=>{tx('storage',0,-140,60,{al:'center',col:'#A8652B'});tx('slower',0,-60,66,{al:'center'});tx('huge',0,20,66,{al:'center',col:TEAL});tx('keeps',0,100,66,{al:'center',col:RED})},WHITE,1871);
 if(T>S('s5c')-.2){tx('open a photo: copy it',960,330,56,{al:'center',k:P(S('s5c')),col:BLUE});const q=E(S('s5c','copies'),1.2);arrow(1280,520,680,520,q,BLUE,1872);const r=E(S('s5c','clea'),.8);parcel(lerp(1520,400,out(q)),760,.8*(1-0*r))}
 else tx('?',960,520,200,{al:'center',col:GREY,k:P(S('s5b','different'))});
}
function stSum(){
 hd('Keep vs. work','s6',INK,100);
 pan(520,560,560,480,P(S('s6')),()=>{shelf(0,150,1.2,9)},WHITE,1875);tx('storage: keeps',520,880,60,{al:'center',col:'#A8652B',k:P(S('s6','stays'))});
 pan(1400,560,560,480,P(S('s6','memory')-.5),()=>{sk(rr(-210,-30,420,130,10),{closed:1,fill:'#C98F5A',seed:1876});sk([[-180,100],[-180,170]],{w:14,seed:1877});sk([[180,100],[180,170]],{w:14,seed:1878});sk(rr(-30,-100,130,70,6),{closed:1,fill:WHITE,seed:1879,w:5})},WHITE,1880);tx('memory: works',1400,880,60,{al:'center',col:BLUE,k:P(S('s6','working'))});
 tx('the one that stays',960,990,52,{al:'center',wt:700,f:'Shan',col:RED,a:E(S('s6','stays')+.5,.3)});
}
// ---------- key press
function keyA(){
 hd('Follow one key press','a1',INK,92);
 pan(520,560,700,400,P(S('a1')),()=>{for(let r=0;r<3;r++)for(let i=0;i<8;i++){const on=r==1&&i==1&&T>S('a1','press')&&T<S('a2')+3;sk(rr(-300+i*76,-120+r*86+(on?8:0),62,64,10),{closed:1,fill:on?GOLD:'#E8E0D4',seed:1900+r*8+i,w:5});if(on)tx('A',-300+i*76+31,-120+r*86+38,44,{al:'center',col:RED})}},WHITE,1901);
 const k=P(S('a2','number'));arrow(900,560,1060,560,E(S('a2','sends'),.35),RED);
 tx('65',1370,560,320,{al:'center',col:BLUE,k:P(S('a2','sixty'))});tx('not a picture of A',1370,760,50,{al:'center',wt:700,f:'Shan',a:E(S('a2','a picture'),.3)});
 strip(0);
}
function keyB(){
 hd('Where the number goes','a3',INK,90);
 const a=stripJ(['a3',1],['a4',2],['a5',3]);
 pan(330,500,360,300,P(S('a3')),()=>{tx('65',0,0,200,{al:'center',col:BLUE})},WHITE,1910);arrow(520,500,640,500,E(S('a3','decides'),.3));
 pan(960,500,500,300,P(S('a3','decides')),()=>{tx('a letter?',0,-80,56,{al:'center'});tx('add to text',0,0,52,{al:'center',col:BLUE});tx('find shape of A',0,80,52,{al:'center',col:BLUE})},'#E6EAF8',1911);arrow(1230,500,1350,500,E(S('a4'),.3));
 pan(1640,500,430,300,P(S('a4')),()=>{sk(rr(-170,-110,340,200,14),{closed:1,fill:INK,seed:1912});sk(rr(-150,-92,300,160,6),{closed:1,fill:'#FFFDF5',seed:1913,w:3});tx('A',-70,-12,120,{al:'center',col:INK});sk([[-10,-70],[-10,40]],{w:6,col:RED,al:Math.floor(T*2)%2,seed:1914})},WHITE,1915);
 const sv=T>S('a5','save');tx(sv?'saved to storage':'only in memory',960,800,60,{al:'center',col:sv?TEAL:RED,k:P(S('a5'))});if(sv)at(1200,870,P(S('a5','save')),()=>{at(0,0,.6,icoDisk)});
 strip(a);
}
// ---------- marks
function marks1(){
 hd('Average of three marks','w1',INK,92);
 [70,80,90].forEach((v,i)=>{const t=S('w2',['seventy','eighty','ninety'][i]);at(480+i*330,430,P(t-.1),()=>{sk(rr(-110,-90,220,180,16),{closed:1,fill:WHITE,seed:1920+i});tx(String(v),0,6,130,{al:'center',col:BLUE})})});
 const k=P(S('w3','keyboard'));at(960,820,k,()=>{for(let r=0;r<3;r++)for(let i=0;i<10;i++){const on=Math.floor(T*4)%10==i&&r==1;sk(rr(-380+i*76,-110+r*80,64,60,10),{closed:1,fill:on?GOLD:'#E8E0D4',seed:1930+r*10+i,w:5})}});
 strip(0);
}
function marks2(){
 hd('Processing: add, then divide','w4',BLUE,90);
 const a=P(S('w4','First')),s1=P(S('w4','Seventy')),s2=P(S('w4','Plus'));
  tx('70 + 80 = 150',960,290,110,{al:'center',k:s1});tx('150 + 90 = 240',960,430,110,{al:'center',col:BLUE,k:s2});
 const d=P(S('w5','divide'));tx('240 ÷ 3 = 80',960,640,140,{al:'center',col:RED,k:d});
 tx('3 marks',960,780,56,{al:'center',wt:700,f:'Shan',col:GREY,a:E(S('w5','three'),.3)});
 strip(1);
}
function marks3(){
 hd('Show it. Save it.','w6',TEAL,100);
 pan(500,520,520,360,P(S('w6')),()=>{sk(rr(-200,-120,400,230,14),{closed:1,fill:INK,seed:1940});sk(rr(-180,-100,360,190,6),{closed:1,fill:'#DDF0E4',seed:1941,w:3});tx('80',0,-4,160,{al:'center',col:TEAL})},WHITE,1942);
 pan(1380,520,520,360,P(S('w7')),()=>{sk([[-120,-120],[40,-120],[100,-60],[100,120],[-120,120]],{closed:1,fill:WHITE,seed:1943});tx('average.txt',-10,-40,46,{al:'center'});tx('80',-10,40,90,{al:'center',col:TEAL})},'#F3E3C8',1944);
 tx('open it again tomorrow',1380,800,56,{al:'center',col:'#A8652B',k:P(S('w7','tomorrow'))});
 strip(T>=S('w7')-.05?3:2);
}
function code(){
 hd('The same job in Python','w8',INK,88);
 const L=[['marks = [70, 80, 90]','input',RED,'in'],['average = sum(marks) / len(marks)','processing',BLUE,'pr'],['print(average)','output',TEAL,'out'],['open("average.txt", "w").write(str(average))','storage','#A8652B','st']];
 sk(rr(60,200,1800,560,28),{closed:1,fill:'#1F1B33',seed:1950,w:6});
 L.forEach(([c,n,col],i)=>{const t=S('w9',['numbers come','worked out','shown','saved'][i]),y=290+i*128;tx(c,110,y,52,{col:WHITE,f:'Shan',wt:700,a:P(S('w8')+.15*i)>0?1:0,k:1});tag(n,1650,y,P(t-.1),{bg:col,col:WHITE,z:46,seed:1951+i});if(T>t)sk(rr(90,y-40,1370,80,16),{closed:1,col,w:6,seed:1955+i,al:.9})});
 const o=E(S('w9','prints'),.4);tx('prints  80.0',960,850,92,{al:'center',col:TEAL,k:P(S('w9','prints'))});tx('"#" lines start with: we ran this code for real',960,980,1,{a:0});
}
// ---------- thermostat
const heater=(x,y,s,on)=>at(x,y,s,()=>{sk(rr(-170,-170,340,170,22),{closed:1,fill:GREY,seed:2000});for(let i=0;i<7;i++)sk([[-135+i*45,-150],[-135+i*45,-20]],{w:12,col:on?RED:'#8C857E',seed:2001+i});if(on)for(let i=0;i<4;i++)sk([0,1,2,3,4].map(k=>[-110+i*74+Math.sin(T*5+k+i)*12,-200-k*32]),{w:8,col:RED,seed:2010+i,al:.7})});
const thermo=(x,y,s,v)=>at(x,y,s,()=>{sk(rr(-24,-200,48,300,24),{closed:1,fill:WHITE,seed:2020});sk(el(0,105,44),{closed:1,fill:RED,seed:2021});sk([[0,105],[0,-150+(30-v)*6]],{w:18,col:RED,seed:2022})});
function thermA(){
 hd('A room, a sensor, a setting','r1',INK,88);
 sk(rr(80,220,1760,700,20),{closed:1,fill:'#FFF9EC',seed:2030,w:8});
 thermo(360,740,1.4,T>S('r2','eighteen')?18:15+3*E(S('r1'),1));
 tx('18°',360,220+110,1,{a:0});
 tx('18°',540,500,170,{col:BLUE,k:P(S('r2','eighteen'))});
 tag('sensor reads',420,300,P(S('r2','sensor')),{bg:'#FFB9AA',z:50});
 heater(1450,880,1.1,false);
 pan(1100,420,380,200,P(S('r3','twenty')-.3),()=>{tx('target',0,-50,48,{al:'center',col:GREY});tx('20°',0,38,110,{al:'center',col:RED})},WHITE,2031);
 tag('saved earlier: storage',1100,590,P(S('r3','storage')),{bg:'#E9C99B',z:46});
 strip(stripJ(['r2',0],['r3',3]),1005);
}
function thermB(){
 hd('Compare, then decide','r4',BLUE,90);
 const a=T<S('r5','Output')?0:T<S('r5','twenty-one')?1:2,hot=T>S('r5','twenty-one');
 pan(480,430,640,230,P(S('r4')),()=>{tx(hot?'21 < 20 ?':'18 < 20 ?',0,-30,110,{al:'center'});tx(hot?'no':(T>S('r4','Yes')?'yes':''),0,70,80,{al:'center',col:hot?TEAL:RED})},'#E6EAF8',2040);
 tx(hot?'stop':(T>S('r4','heat')?'heat':''),480,640,120,{al:'center',col:hot?TEAL:RED});
 heater(1300,720,1.2,T>S('r5','switches')&&!hot);
 tx(hot?'OFF':(T>S('r5','switches')?'ON':''),1300,300,130,{al:'center',col:hot?GREY:RED});
 thermo(1700,820,1,hot?21:18);
 strip(T<S('r5')?1:2,1000);
}
function ifelse(){
 hd('if … else','r6',INK,120);
 pan(960,500,1300,420,P(S('r6')),()=>{tx('if  room < target:',-540,-110,84,{col:BLUE});tx('heat',210,-110,84,{col:RED,k:P(S('r6','heat'))});tx('else:',-540,40,84,{col:BLUE,k:P(S('r6','Otherwise'))});tx('stop',-310,40,84,{col:TEAL,k:P(S('r6','stop'))})},WHITE,2050);
 tx('small decisions, repeated again and again',960,860,60,{al:'center',col:RED,k:P(S('r6','Almost'))});
}
// ---------- vending machine
const vend=(x,y,s,o={})=>at(x,y,s,()=>{sk(rr(-190,-520,380,520,24),{closed:1,fill:TEAL,seed:2100});sk(rr(-160,-490,230,330,12),{closed:1,fill:'#F6FBFF',seed:2101,w:6});for(let r=0;r<3;r++)for(let c=0;c<3;c++){const gone=o.gone&&r==2&&c==0;if(!gone)sk(rr(-140+c*72,-470+r*104,56,60,8),{closed:1,fill:['#E9543B','#F6B42C','#B98CE8','#5CBF7A'][(r+c)%4],seed:2102+r*3+c,w:4});sk([[-148,-400+r*104+24],[50,-400+r*104+24]],{w:6,col:GREY,seed:2112+r})}sk(rr(100,-490,70,40,6),{closed:1,fill:o.msg?'#DDF0E4':INK,seed:2120,w:4});for(let i=0;i<9;i++)sk(rr(92+(i%3)*28,-420+Math.floor(i/3)*30,22,22,5),{closed:1,fill:(o.key==i)?GOLD:WHITE,seed:2121+i,w:3});sk(rr(96,-300,70,18,4),{closed:1,fill:INK,seed:2131,w:3});sk(rr(-160,-120,230,90,12),{closed:1,fill:'#0E6B61',seed:2132,w:6})});
const coin=(x,y,s=1)=>at(x,y,s,()=>{sk(el(0,0,32),{closed:1,fill:GOLD,seed:2140,w:6});sk(el(0,0,18),{col:'#C98F2A',w:4,seed:2141})});
function vendA(){
 hd('A vending machine','v1',TEAL,100);
 vend(960,950,1.45,{key:T>S('v2','button')?3:-1});
 [0,1,2].forEach(i=>{const q=cl((T-S('v2','coins')-i*.4)/.7);if(q>0&&q<1)coin(lerp(320+i*60,1180+i*0,out(q)),lerp(500+i*90,330,q)-Math.sin(q*3.14)*100,1.6)});
 const sn=E(S('v2','number')-.3,.4);tx('4',1560,420,320,{al:'center',col:RED,k:P(S('v2','four')-.1)});tx('number',1560,260,64,{al:'center',wt:700,f:'Shan',a:E(S('v2','number'),.3)});
 strip(T>=S('v2')-.05?0:-1);
 tx('coins',380,880,60,{al:'center',col:GOLD,k:P(S('v2','coins'))});
 if(T<S('v2')-.2){robot(300,950,1,'idle',1)}
}
function vendB(){
 hd('Processing inside the machine','v3',BLUE,84);
 const c=[['coins add up: enough?',S('v3','enough')],['snack in stock?',S('v3','stock')]];
 c.forEach(([s,t],i)=>{pan(560+i*0,330+i*210,860,170,P(t-.5),()=>{tx(s,-50,6,52,{al:'center'});tick(370,0,E(t,.3),1.6)},WHITE,2150+i)});
 const y=P(S('v3','yes'));arrow(560,640,560,710,E(S('v3','yes'),.3),BLUE);
 pan(560,810,860,150,y,()=>{tx('give the snack',0,6,76,{al:'center',col:TEAL})},'#DDF0E4',2160);
 const n=P(S('v3','If not'));pan(1500,500,520,330,n,()=>{tx('not enough?',0,-70,56,{al:'center',col:RED});tx('give coins back',0,30,60,{al:'center',col:RED});at(-120,120,1,()=>coin(0,0,1.3));at(0,120,1,()=>coin(0,0,1.3))},'#FFE9E2',2161);
 strip(1,1000);
}
function vendC(){
 hd('Out comes the snack','v4',TEAL,92);
 const f=cl((T-S('v4','falls'))/1.1);vend(520,960,1.35,{gone:f>.2,msg:T>S('v4','screen')});
 if(f>0)at(360,0,1,()=>{const y=lerp(960-520*1.35+2*104*1.35+30,960-50,out(f));sk(rr(-32,y-40,64,60,8),{closed:1,fill:'#E9543B',seed:2102,w:4})});
 [0,1,2].forEach(i=>{const q=cl((T-S('v4','change')-i*.2)/.6);if(q>0)coin(lerp(600+i*30,700,q),lerp(700,950,q*q),1.4)});
 tx('thank you!',1200,330,110,{k:P(S('v4','screen')),col:TEAL});
 const k=P(S('v5'));pan(1460,640,560,330,k,()=>{tx('snacks left',0,-100,50,{al:'center',col:GREY});tx(T>S('v5','how much')?'6':'7',0,-10,140,{al:'center',col:BLUE});tx('money taken',0,100,44,{al:'center',col:GREY});at(0,0,1,()=>0)},WHITE,2170);
 if(T>S('v5','power cut'))tag('saved: survives a power cut',1460,900,P(S('v5','power cut')),{bg:'#E9C99B',z:44});
 strip(T<S('v5')-.05?2:3,1010);
 if(T>S('v6'))tx('same four jobs',1460,420,64,{col:RED,al:'center',k:P(S('v6'))});
}
// ---------- game
function gameA(){
 hd('A game on a phone','g1',INK,92);
 const sx=960,sy=560;
 sk(rr(240,200,1440,640,40),{closed:1,fill:'#BFE3FF',seed:2200,w:10});sk([[260,720],[1660,720]],{w:10,col:'#7A4F2B',seed:2201});sk(rr(260,722,1400,100,10),{closed:1,fill:'#C98F5A',seed:2202,w:4});
 robot(520,720,.62,'idle',1);
 [1000,1380].forEach((x,i)=>at(x,720,P(S('g1')+.4+i*.2),()=>{sk([[-60,0],[-44,-70],[0,-100],[50,-60],[64,0]],{closed:1,fill:'#9A948B',seed:2203+i})}));
 tx('score 0',320,265,50,{col:BLUE});
 if(T>S('g2','tap')-.4){const k=E(S('g2','tap'),.5);const r=cl((T-S('g2','tap'))/.5);at(1500,640,P(S('g2')),()=>icoTap());tag('tap',1500,510,P(S('g2','tap')),{bg:'#FFB9AA',z:54});}
 strip(T>=S('g2')-.05?0:-1,1000);
}
function gameB(){
 hd('Processing: the game program','g3',BLUE,88);
 pan(520,300,720,130,P(S('g3')),()=>{tx('on the ground?  yes',0,4,60,{al:'center'})},'#E6EAF8',2210);
 pan(520,470,720,130,P(S('g3','upward')),()=>{tx('speed up  ↑',0,4,60,{al:'center',col:BLUE})},'#E6EAF8',2211);
 pan(520,640,720,130,P(S('g3','tiny')),()=>{tx('move a tiny bit',0,4,60,{al:'center',col:BLUE})},'#E6EAF8',2212);
 pan(520,810,720,130,P(S('g3','touched')),()=>{tx('touched a rock?  no',0,4,60,{al:'center'})},'#E6EAF8',2213);
 const q=E(S('g4','higher'),.9),j=Math.sin(q*Math.PI);
 sk([[1020,860],[1840,860]],{w:8,col:'#7A4F2B',seed:2214});robot(1340,860-j*210,.7,T>S('g4','higher')?'happy':'idle',1);
 if(T>S('g4','sound')){tag('boing!',1700,420,P(S('g4','sound')),{bg:GOLD,z:56});for(let i=0;i<3;i++)sk(el(1500,520,40+i*26+(T*60%26),40+i*26+(T*60%26),-.9,.9),{w:6,col:BLUE,seed:2215+i,al:.6})}
 if(T>S('g4','buzz'))tag('brrr',1100,470,P(S('g4','buzz')),{bg:'#8ED6C9',z:54});
 strip(T<S('g4')-.05?1:2,1010);
}
function gameC(){
 hd('Best score, saved','g5',INK,92);
 const s=T>S('g5','compares')?12:0;
 pan(520,520,420,300,P(S('g5')),()=>{tx('score',0,-80,56,{al:'center',col:GREY});tx(String(Math.round(12*E(S('g5','hit'),.6))),0,30,150,{al:'center',col:BLUE})},WHITE,2220);
 pan(1400,520,420,300,P(S('g5','best')),()=>{tx('best',0,-80,56,{al:'center',col:GREY});tx(T>S('g5','saves')?'12':'9',0,30,150,{al:'center',col:T>S('g5','saves')?TEAL:RED})},WHITE,2221);
 tx(T>S('g5','saves')?'new best!':'>',960,520,T>S('g5','saves')?64:160,{al:'center',col:RED,k:P(S('g5','higher'))});
 if(T>S('g5','saves')&&T<S('g6')-.1)at(1400,830,P(S('g5','saves')),()=>{at(0,0,.7,icoDisk);tx('saved',140,0,54,{col:TEAL})});
 if(T<S('g6')-.1)tx('still there tomorrow',500,830,56,{col:'#A8652B',k:P(S('g5','tomorrow'))});
 if(T>=S('g6')-.1){tx('one machine, many jobs',960,980,70,{al:'center',col:RED,k:P(S('g6'))});[['calculator',()=>tx('7+5',0,6,80,{al:'center'})],['game',()=>robot(0,70,.35,'happy')],['camera',()=>{sk(rr(-60,-40,120,80,12),{closed:1,fill:INK,seed:2222});sk(el(0,0,24),{closed:1,fill:'#9FC4F5',seed:2223})}]].forEach(([s,f],i)=>{const x=560+i*400;at(x,870,P(S('g6',s)),()=>{sk(rr(-120,-70,240,140,16),{closed:1,fill:WHITE,seed:2224+i});at(0,-5,1,f)})})}
}
// ---------- message
function msgA(){
 hd('A message on its journey','f1',INK,90);
 phone(520,990,2.0,()=>{sk(rr(-60,-300,120,80,14),{closed:1,fill:'#DDF0E4',seed:2300,w:4});tx('Hi!',0,-250,40,{al:'center'})});
 pan(1380,420,560,150,P(S('f3')),()=>{tx('72 105 33',-80,6,70,{al:'center',col:BLUE});tx('→ Sam',200,6,46,{col:RED})},'#E6EAF8',2301);
 tx('H   i   !',1300,640,90,{al:'center',col:INK,k:P(S('f3','words')),a:1});tx('letters become numbers',1380,770,48,{al:'center',wt:700,f:'Shan',a:E(S('f3','numbers'),.4)});
 if(T>S('f3','address'))tag('+ address',1380,880,P(S('f3','address')),{bg:GOLD,z:56});
 strip(stripJ(['f2',0],['f3',1]),1010);
}
function msgB(){
 hd('Out, along, and in','f4',INK,90);
 const x=[260,760,1160,1660];
 phone(x[0],960,1.5,()=>tx('Hi!',0,-250,34,{al:'center'}));
 at(x[1],700,P(S('f4','tower')),()=>{sk([[-50,100],[0,-180],[50,100]],{closed:1,fill:'#DDD6CC',seed:2310});sk([[-30,40],[30,-40]],{w:6,seed:2311});sk([[30,40],[-30,-40]],{w:6,seed:2312});sk(el(0,-200,14),{closed:1,fill:RED,seed:2313,w:4})});
 for(let i=0;i<3;i++){const q=cl((T-S('f4','radio')-i*.25)/1.2);sk(el(760,500,40+q*150,40+q*150,-.9,.9),{w:7,col:BLUE,seed:2314+i,al:q>0&&q<1?1-q:0})}
 [0,1].forEach(i=>at(1160,520+i*220,P(S('f5','other')+i*.25),()=>{sk(rr(-90,-50,180,100,14),{closed:1,fill:'#AFC6FF',seed:2320+i});tx('in·do·out',0,6,34,{al:'center'})}));
 phone(x[3],960,1.5,()=>{if(T>S('f6','takes'))tx('Hi!',0,-250,34,{al:'center'})});
 arrow(360,560,640,560,E(S('f4','sends'),.5),RED);arrow(880,560,1050,560,E(S('f5','passes'),.4),RED);arrow(1260,560,1560,560,E(S('f6','At the end'),.5),RED);
 if(T>S('f6','storage'))tag('both phones store the chat',960,980,P(S('f6','storage')),{bg:'#E9C99B',z:50});
 tag('output',260,300,P(S('f4','Output')),{bg:'#8ED6C9',z:46});tag('input',1660,300,P(S('f6','input')),{bg:'#FFB9AA',z:46});
}
// ---------- loop
function loopA(){
 hd('The four jobs repeat','l1',INK,94);
 const cx=960,cy=560,R=270,N=[['input',RED,-Math.PI/2],['process',BLUE,.55],['draw',TEAL,2.6]];
 sk(el(cx,cy,R),{col:GREY,w:8,seed:2400});
 N.forEach(([s,col,a],i)=>{const x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;at(x,y,P(S('l1','loop')+i*.2),()=>{sk(el(0,0,92),{closed:1,fill:WHITE,seed:2401+i,w:7,col});tx(s,0,4,40,{al:'center',col})})});
 const a=T*3.2-1.57;at(cx+Math.cos(a)*R,cy+Math.sin(a)*R,P(S('l1')),()=>sk(el(0,0,18),{closed:1,fill:GOLD,seed:2410,w:5}));
 tx('60 times every second',960,950,90,{al:'center',col:RED,k:P(S('l2','sixty'))});
}
function loopB(){
 hd('One turn = one sixtieth of a second','l3',INK,74);
 for(let i=0;i<6;i++){const x=220+i*290,t=S('l3','So')+i*.2,k=P(t);at(x,520,k,()=>{sk(rr(-120,-100,240,200,14),{closed:1,fill:'#BFE3FF',seed:2420+i,w:7});sk([[-120,50],[120,50]],{w:6,seed:2430+i,col:'#7A4F2B'});robot(-60+i*24,48,.32,'happy')});if(i)arrow(x-165,520,x-135,520,E(t,.2),GREY)}
 tx('1 / 60 s',960,800,140,{al:'center',col:BLUE,k:P(S('l3','one sixtieth'))});
 tx('read taps · move · draw',960,930,60,{al:'center',wt:700,f:'Shan',a:E(S('l3','read'),.4)});
 if(T>S('l4','film'))tx('a film: the same trick',960,1020,1,{a:0});
}
function flip(){
 hd('Still pictures, fast = motion','l4',INK,82);
 const n=(T*8)%6|0;
 pan(960,560,640,460,P(S('l4')),()=>{sk([[-300,100],[300,100]],{w:6,col:'#7A4F2B',seed:2440});robot(-200+n*80,92,.6,'happy',1)},'#FFF9EC',2441);
 for(let i=0;i<6;i++)at(300+i*264,930,P(S('l4','still')+i*.1),()=>{sk(rr(-100,-70,200,140,10),{closed:1,fill:i==n?GOLD:WHITE,seed:2450+i,w:5});robot(-60+i*24,50,.26,'idle')});
}
// ---------- two jobs
function two(){
 hd('Some parts do two jobs','t1',INK,88);
 pan(960,560,500,540,P(S('t1')+.4),()=>{sk(rr(-130,-230,260,460,34),{closed:1,fill:INK,seed:2500});sk(rr(-112,-200,224,380,12),{closed:1,fill:'#BFD3FA',seed:2501,w:4});heart(0,-30,1.1,RED,2502)},WHITE,2503);
 arrow(360,560,680,560,E(S('t2','input'),.5),RED);tag('input: it feels your finger',350,420,P(S('t2','input')),{bg:'#FFB9AA',z:46});at(350,660,P(S('t2','feels')),()=>at(0,0,.8,icoTap));
 arrow(1250,560,1560,560,E(S('t2','output'),.5),TEAL);tag('output: it shows the picture',1580,420,P(S('t2','output')),{bg:'#8ED6C9',z:46});
 tx('one part, two jobs',960,980,70,{al:'center',col:BLUE,k:P(S('t2','One part'))});
}
function two2(){
 hd('Which way is the data moving?','t3',INK,80);
 pan(500,560,520,520,P(S('t3','drive')),()=>{at(0,-60,1.5,icoDisk)},WHITE,2510);
 const w=S('t3','writing'),r=S('t3','reading');arrow(900,470,720,470,E(w,.5),RED);arrow(720,650,900,650,E(r,.5),TEAL);
 tx('write: computer → storage',1000,470,52,{col:RED,a:E(w,.3)});tx('read: storage → computer',1000,650,52,{col:TEAL,a:E(r,.3)});
 pan(500,960,1,1,0);
 at(1650,730,P(S('t4','Wi-Fi')),()=>{for(let i=0;i<3;i++)sk(el(0,70,40+i*45,40+i*45,-2.3,-.85),{w:14,col:BLUE,seed:2511+i});sk(el(0,70,14),{closed:1,fill:BLUE,seed:2514})});tx('out  ·  in',1650,820,60,{al:'center',col:BLUE,k:P(S('t4','out'))});
 tx('Wi-Fi chip',1650,890,48,{al:'center',wt:700,f:'Shan',col:GREY,a:E(S('t4','Wi-Fi'),.3)});
 tx('the direction decides the job',960,985,64,{al:'center',col:RED,k:P(S('t5','moving'))});
}
// ---------- missing job
function missing(){
 hd('Take one job away','m1',INK,96);
 const J=[['Input',icoMouse,'in','m2'],['Processing',icoCpu,'pr','m3'],['Output',icoScr,'out','m4'],['Storage',icoDisk,'st','m5']];
 const cur=T<S('m2')-.1?-1:T<S('m3')-.1?0:T<S('m4')-.1?1:T<S('m5')-.1?2:3;
 J.forEach(([n,f,j,id],i)=>{const x=250+i*473;pan(x,400,400,380,P(S('m1')+i*.1),()=>{at(0,-30,1.2,f);tx(n,0,140,50,{al:'center',col:JC[j]})},WHITE,2600+i);if(i==cur&&T>S(id)){const k=P(S(id));sk([[x-150,250],[x+150,550]],{w:22,col:RED,pr:k,seed:2610});sk([[x+150,250],[x-150,550]],{w:22,col:RED,pr:k,seed:2611})}});
 const M=['deaf and blind','just a box of wires','work done in secret','forgets everything'];
 if(cur>=0)tx(M[cur],960,830,110,{al:'center',col:RED,k:P(S(J[cur][3])+.0)});
 tx(['can never hear what you want','data goes in, nothing happens','nobody sees the answer','every morning starts from nothing'][Math.max(cur,0)],960,960,54,{al:'center',wt:700,f:'Shan',a:cur>=0?1:0});
}
// ---------- mistakes
function mist1(){
 hd('Mistake one: the screen is the computer','x1',RED,76);
 pan(500,560,560,560,P(S('x1')+.3),()=>{at(0,-30,1.6,icoScr)},WHITE,2700);tx('only shows output',500,880,52,{al:'center',col:TEAL,k:P(S('x2','shows'))});
 sk([[500,540],[500,540]],{w:1});
 if(T>S('x2','traffic')-.2)pan(1400,560,560,560,P(S('x2','traffic')),()=>{sk(rr(-80,-210,160,380,28),{closed:1,fill:INK,seed:2701});[RED,GOLD,'#38C98B'].forEach((c,i)=>sk(el(0,-130+i*110,40),{closed:1,fill:Math.floor(T*.8)%3==i?c:'#444',seed:2702+i,w:4}));sk([[0,170],[0,260]],{w:20,seed:2705})},WHITE,2706);
 tx('a computer, no screen',1400,880,52,{al:'center',col:BLUE,k:P(S('x2','no screen'))});
}
function mist2(){
 hd('Mistake two: memory vs. storage','x3',RED,80);
 pan(500,540,560,480,P(S('x3')+.2),()=>{sk(rr(-210,-30,420,130,10),{closed:1,fill:'#C98F5A',seed:2710});sk([[-180,100],[-180,180]],{w:14,seed:2711});sk([[180,100],[180,180]],{w:14,seed:2712});sk(rr(-30,-100,130,70,6),{closed:1,fill:WHITE,seed:2713,w:5})},WHITE,2714);
 tx('desk: forgets',500,830,60,{al:'center',col:BLUE,k:P(S('x3','forgets'))});
 pan(1400,540,560,480,P(S('x3')+.6),()=>{shelf(0,150,1.2,9)},WHITE,2715);tx('shelf: keeps',1400,830,60,{al:'center',col:'#A8652B',k:P(S('x3','keeps'))});
}
function mist3(){
 hd('Mistake three: it understands','x4',RED,84);
 pan(560,560,560,520,P(S('x4','photo')),()=>{sk(rr(-200,-170,400,300,14),{closed:1,fill:'#BFE3FF',seed:2720});sk(el(-60,-60,40),{closed:1,fill:'#F2B184',seed:2721});sk([[-120,60],[-60,-20],[0,60]],{w:10,seed:2722});sk(el(80,-60,40),{closed:1,fill:'#F2B184',seed:2723})},WHITE,2724);
 tx('friend?',560,880,60,{al:'center',col:GREY,k:P(S('x4','friend'))});
 arrow(870,540,1040,540,E(S('x4','follows'),.4),INK);
 tx('51 87 90 12 …',1420,430,70,{al:'center',col:BLUE,k:P(S('x4','numbers'))});robot(1420,1050,.95,'think',-1);tx('the meaning comes from us',1420,560,56,{al:'center',col:RED,k:P(S('x4','meaning'))});
}
// ---------- quiz
function quizIntro(){
 tx('Quiz time!',960,330,230,{al:'center',k:P(S('q1','Quiz'))});
 JN.forEach(([n,j],i)=>tag(n,330+i*420,640,P(S('q1',n.toLowerCase())),{bg:JC[j],col:WHITE,z:56,seed:2800+i}));
 robot(960,1060,.9,'happy',0);
}
const quiz=(id,aid,icon,ans,lab)=>()=>{
 tx('Which job?',960,100,100,{al:'center',col:GREY,k:P(S(id))});
 pan(960,430,520,420,P(S(id)-.2),()=>at(0,-20,1.6,icon),WHITE,2810);tx(lab,960,690,64,{al:'center'});
 const rev=T>S(aid)-.05;
 JN.forEach(([n,j],i)=>{const x=330+i*420,on=rev&&(ans.includes(i));tag(n,x,850,1,{bg:on?JC[j]:'#F4EFE6',col:on?WHITE:GREY,z:on?58:48,seed:2820+i});if(on)tick(x+130,790,E(S(aid),.3),1.2)});
 if(!rev){const q=cl((T-S(id,'end'))/2.3);const a=cl((T-S(id,.2))/2.3);sk(el(960,990,36),{col:GREY,w:7,seed:2830,al:.4});sk(el(960,990,36,36,-1.57,-1.57+6.28*cl((T-S(id,'Question'))/(S(id,'end')+2.4-S(id,'Question')))),{col:RED,w:10,seed:2831})}
};
// ---------- recap
function rec(){
 hd('Recap','z0',INK,110);
 [['1','Input: how data gets in',RED,'z1','One'],['2','Processing follows instructions on it; output shows the result',BLUE,'z2','Two'],['3','Storage keeps data when the power is off',TEAL,'z3','Three']].forEach(([n,s,col,id,w],i)=>{const t=S(id,w),y=300+i*220;at(960,y,P(S('z0')+i*.3),()=>{sk(rr(-800,-85,1600,170,36),{closed:1,fill:WHITE,seed:2900+i});sk(el(-700,0,52),{closed:1,fill:col,seed:2905+i,w:6});tx(n,-700,4,64,{al:'center',col:WHITE});tx(s,-620,4,i==1?48:56,{a:E(t-.1,.3)});tick(740,0,E(t+.6,.3),1.5)})});
 robot(1790,1060,.55,'happy',-1);
}
function tryit(){
 hd('Try it: pick one machine','y1',INK,90);
 [['microwave',()=>{sk(rr(-100,-60,200,120,12),{closed:1,fill:WHITE,seed:2950});sk(rr(-80,-44,110,88,6),{closed:1,fill:'#BFD3FA',seed:2951,w:4});sk(el(66,-20,12),{closed:1,fill:GOLD,seed:2952,w:4});sk(el(66,20,12),{closed:1,fill:RED,seed:2953,w:4})},'microwave',500],['phone',()=>phone(0,100,.55),'phone',960],['TV remote',()=>{sk(rr(-34,-100,68,200,20),{closed:1,fill:INK,seed:2954});for(let i=0;i<5;i++)sk(el(0,-70+i*38,10),{closed:1,fill:[RED,GOLD,TEAL,WHITE,BLUE][i],seed:2955+i,w:3})},'remote',1420]].forEach(([s,f,w,x])=>{const t=S('y1',w);pan(x,430,360,340,P(S('y1')+[500,960,1420].indexOf(x)/500*.25),()=>at(0,0,1.15*P(t-.2),f));tx(s,x,650,52,{al:'center',k:P(S('y1')+.3)})});
 JN.forEach(([n,j],i)=>tag(n+' ?',330+i*420,850,P(S('y1','Name')+i*.35),{bg:JC[j],col:WHITE,z:50,seed:2960+i}));
 tx('tell us in the comments',960,990,56,{al:'center',col:RED,k:P(S('y1','comments'))});
}
function next(){
 tx('Next lesson',960,260,70,{al:'center',col:GREY,k:P(S('y2')-.1)});tx('A short history',960,440,150,{al:'center',col:BLUE,k:P(S('y2')+.1)});tx('of computers',960,610,150,{al:'center',col:BLUE,k:P(S('y2')+.4)});
 [['counting tools',()=>{for(let i=0;i<5;i++)sk(el(-80+i*40,0,14),{closed:1,fill:GREY,seed:3000+i,w:4});sk([[-110,30],[110,30]],{w:6,seed:3005})},'first counting',470],['phone',()=>phone(0,100,.5),'phone',1450]].forEach(([s,f,w,x])=>{pan(x,880,300,220,P(S('y2',w)),()=>at(0,0,.9,f))});
 arrow(640,880,1290,880,E(S('y2','from'),1.2),GREY);
 tag('Zero to PhD · Lesson 3',960,1010,P(S('y2','See')),{bg:GOLD,z:52});
}

function tryYou(){
 hd('Your turn!','w10',RED,110);
 [60,70,80].forEach((v,i)=>at(560+i*400,430,P(S('w10')+i*.3),()=>{sk(rr(-110,-90,220,180,16),{closed:1,fill:WHITE,seed:3200+i});tx(String(v),0,6,130,{al:'center',col:BLUE})}));
 const rev=T>S('w11');
 if(!rev){const q=cl((T-S('w10','Pause'))/(S('w10','end')+5-S('w10','Pause')));sk(el(960,800,60),{col:GREY,w:8,seed:3210,al:.4});sk(el(960,800,60,60,-1.57,-1.57+6.28*q),{col:RED,w:12,seed:3211});tx('average = ?',960,640,90,{al:'center',col:RED})}
 else{tx('60 + 70 + 80 = 210',960,640,84,{al:'center',k:P(S('w11','Add'))});tx('210 ÷ 3 = 70',960,800,130,{al:'center',col:TEAL,k:P(S('w11','Two hundred'))})}
}
const gate=(x,y,s,open)=>at(x,y,s,()=>{sk(rr(-60,-300,120,300,16),{closed:1,fill:'#AFC6FF',seed:3220});sk(rr(-44,-270,88,70,8),{closed:1,fill:INK,seed:3221,w:4});sk(rr(-30,-180,60,36,8),{closed:1,fill:GOLD,seed:3222,w:4});g.save();g.translate(60,-120);g.rotate(open?-1.35:0);sk([[0,0],[330,0]],{w:22,col:RED,seed:3223});g.restore()});
const card=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-90,-56,180,112,14),{closed:1,fill:'#F6B42C',seed:3230});sk([[-90,-20],[90,-20]],{w:12,seed:3231});sk(rr(-70,16,60,20,4),{closed:1,fill:WHITE,seed:3232,w:3})});
function busA(){
 hd('A bus card at the gate','b1',INK,90);
 gate(1250,900,1.5,false);const q=E(S('b2','tap'),.8);card(lerp(420,1000,q),lerp(700,640,q),1.5);
 pan(420,330,380,200,P(S('b2','left')),()=>{tx('balance',0,-50,48,{al:'center',col:GREY});tx('50',0,36,110,{al:'center',col:BLUE})},WHITE,3240);
 strip(T>=S('b2')-.05?0:-1,1000);
}
function busB(){
 hd('Can this person ride?','b3',BLUE,90);
 pan(480,430,760,300,P(S('b3')),()=>{tx('fare 20',0,-90,60,{al:'center',col:GREY});tx('50 ≥ 20 ?   yes',0,0,70,{al:'center'});tx('50 − 20 = 30',0,100,76,{al:'center',col:BLUE,k:P(S('b3','subtracts'))})},'#E6EAF8',3241);
 pan(1420,430,760,300,P(S('b4')),()=>{tx('only 10 left',0,-90,60,{al:'center',col:GREY});tx('10 ≥ 20 ?   no',0,0,70,{al:'center',col:RED});tx('gate stays shut',0,100,70,{al:'center',col:RED})},'#FFE9E2',3242);
 gate(1700,980,.9,false);
 tx('nothing is taken from the card',700,880,52,{al:'center',wt:700,f:'Shan',a:E(S('b4','nothing'),.3)});
 strip(1,1010);
}
function busC(){
 hd('Open, beep, save','b5',TEAL,92);
 gate(500,900,1.5,T>S('b5','opens'));
 for(let i=0;i<2;i++)sk(el(980,520,40+i*34+(T*50%34),40+i*34+(T*50%34),-.9,.9),{w:6,col:BLUE,seed:3250+i,al:T>S('b5','beep')&&T<S('b5','screen')+.4?.8:0});
 pan(1260,400,420,260,P(S('b5','screen')),()=>{tx('balance',0,-70,48,{al:'center',col:GREY});tx('30',0,30,150,{al:'center',col:TEAL})},WHITE,3243);
 tag('written back to storage',1260,620,P(S('b6','written')),{bg:'#E9C99B',z:50});at(1260,740,P(S('b6','written')),()=>at(0,0,.8,icoDisk));
 tx('next tap starts from 30',1260,880,56,{al:'center',col:RED,k:P(S('b6','next'))});
 strip(T<S('b6')-.05?2:3,1010);
}
function whyFour(){
 hd('Why four separate jobs?','n1',INK,86);
 const J=[['Input',icoMouse,'in'],['Processing',icoCpu,'pr'],['Output',icoScr,'out'],['Storage',icoDisk,'st']];
 J.forEach(([n,f,j],i)=>{const x=250+i*473,sw=(i==2&&T>S('n2','bigger'))||(i==0&&T>S('n3','faster'))||(i==3&&T>S('n3','big drive'));pan(x,480,400,380,P(S('n1')+i*.1),()=>{at(0,-30,sw?1.5:1.1,f);tx(n,0,140,50,{al:'center',col:JC[j]})},sw?'#DDF0E4':WHITE,3260+i);if(sw)tag('swapped',x,260,P(S('n3')),{bg:GOLD,z:46,seed:3270+i})});
 tx('the others stay the same',960,780,64,{al:'center',col:TEAL,k:P(S('n2','processor'))});
 tx('split a big problem into parts with clear jobs',960,930,52,{al:'center',col:RED,wt:700,k:P(S('n4','split'))});
 tx('build · test · replace',960,1010,48,{al:'center',wt:700,f:'Shan',a:E(S('n4','tested'),.3)});
}

function liftA(){
 hd('A lift in a tall building','u1',INK,88);
 const fl=T<S('u4','motor')?2:Math.min(5,2+(T-S('u4','motor'))/1.0);
 sk(rr(520,160,500,780,10),{closed:1,fill:'#FFF9EC',seed:3400,w:8});
 for(let i=1;i<=5;i++){const y=930-(i-1)*150;sk([[520,y],[1020,y]],{w:5,seed:3401+i,col:GREY});tx(String(i),480,y-70,56,{al:'center',col:GREY})}
 const y=930-(fl-1)*150;at(770,y,1,()=>{sk(rr(-90,-150,180,150,10),{closed:1,fill:'#AFC6FF',seed:3410});sk([[0,-150],[0,0]],{w:5,seed:3411});if(T>S('u4','opens'))sk(rr(-90,-150,40,150,4),{closed:1,fill:'#E9C99B',seed:3412,w:4})});
 pan(1400,400,420,300,P(S('u2')),()=>{tx('buttons',0,-100,48,{al:'center',col:GREY});for(let i=0;i<5;i++){const on=i==4&&T>S('u2','five');sk(el(-140+i*70,10,28),{closed:1,fill:on?GOLD:WHITE,seed:3420+i,w:5});tx(String(5-i),-140+i*70,12,36,{al:'center'})}},WHITE,3430);
 pan(1400,780,420,220,P(S('u3')),()=>{tx(T>S('u3','compares')?'5 > 2  →  up':'',0,-40,64,{al:'center',col:BLUE});tx('list of pressed buttons',0,50,34,{al:'center',wt:700,f:'Shan',col:GREY,a:E(S('u3','list'),.3)})},'#E6EAF8',3431);
 pan(1400,1000,1,1,0);
 tx('display: '+Math.floor(fl),1760,200,1,{a:0});
 if(T>S('u4'))tag('display: '+Math.floor(fl),1400,610,P(S('u4')),{bg:'#8ED6C9',z:50});
 if(T>S('u5'))tag('settings saved: floors, speed',1400,940,P(S('u5')),{bg:'#E9C99B',z:46});
 strip(stripJ(['u2',0],['u3',1],['u4',2],['u5',3]),1030);
}
const icoPrinter=()=>{sk(rr(-90,-30,180,90,14),{closed:1,fill:'#DDD6CC',seed:3440});sk(rr(-56,-80,112,60,4),{closed:1,fill:WHITE,seed:3441});sk(rr(-50,20,100,60,4),{closed:1,fill:WHITE,seed:3442});sk([[-34,40],[30,40]],{w:6,col:BLUE,seed:3443})};
const icoCam=()=>{sk(rr(-90,-60,180,120,18),{closed:1,fill:INK,seed:3444});sk(el(0,0,40),{closed:1,fill:'#9FC4F5',seed:3445});sk(rr(-40,-82,60,22,6),{closed:1,fill:GREY,seed:3446,w:5})};
const SCENES=withChapters([['h1','sky',hook],['h3','butter',four],['p1','cream',recap],['p2','#F3E3C8',post],['p7','mint',map],['i1','rose',translate],['i3','lilac',keys],['i4','butter',senses],['i5','sky',sources],['i6','#E4EAF8',nums],['i7','cream',info],
['e1','mint',camGrid],['e3','lilac',rgb],['e4','sky',million],['c1','#E6EAF8',clerk],['c3','butter',steps],['c4','cream',fast],['c6','mint',progSwap],['c7','rose',procSum],
['o1','#DDF1F0',outDef],['o3','butter',speakers],['o4','lilac',motion],['o5','sky',chain],['s1','#F3E3C8',shelves],['s3','cream',devices],['s4','mint',photos],['s5','sky',memory],['s5b','butter',whyBoth],['s6','rose',stSum],
['a1','lilac',keyA],['a3','#E4F1E9',keyB],['w1','cream',marks1],['w4','sky',marks2],['w6','mint',marks3],['w8','#E6E2F5',code],['w10','rose',tryYou],
['r1','#FBF2CF',thermA],['r4','#E6EAF8',thermB],['r6','rose',ifelse],
['v1','#DDF1F0',vendA],['v3','cream',vendB],['v4','butter',vendC],
['b1','#F4EAD2',busA],['b3','sky',busB],['b5','mint',busC],['u1','#E9F1E1',liftA],['g1','#EAF3DF',gameA],['g3','lilac',gameB],['g5','sky',gameC],
['f1','cream',msgA],['f4','#E4EAF8',msgB],
['l1','mint',loopA],['l3','butter',loopB],['l4','rose',flip],
['t1','sky',two],['t3','cream',two2],['n1','cream',whyFour],['m1','#F8E6E1',missing],
['x1','butter',mist1],['x3','lilac',mist2],['x4','mint',mist3],
['q1','#F9E0DA',quizIntro],['q2','cream',quiz('q2','q3',()=>{sk(rr(-30,-90,60,120,30),{closed:1,fill:GREY,seed:2840});sk([[-56,0],[-56,36],[-28,70],[28,70],[56,36],[56,0]],{w:9,seed:2841});sk([[0,70],[0,106]],{w:9,seed:2842})},[0],'a microphone')],
['q4','sky',quiz('q4','q5',()=>{sk(rr(-80,-110,160,220,20),{closed:1,fill:INK,seed:2843});sk(el(0,-40,40),{closed:1,fill:GREY,seed:2844});sk(el(0,50,24),{closed:1,fill:GREY,seed:2845})},[2],'a speaker')],
['q6','butter',quiz('q6','q7',()=>{sk(rr(-26,-80,52,130,8),{closed:1,fill:TEAL,seed:2846});sk(rr(-20,-110,40,36,4),{closed:1,fill:GREY,seed:2847,w:5})},[3],'a USB stick')],
['q8','mint',quiz('q8','q9',()=>chip(0,0,1.1),[1],'the CPU')],
['q10','lilac',quiz('q10','q11',()=>{sk(rr(-18,-100,36,170,18),{closed:1,fill:WHITE,seed:2848});sk(el(0,80,30),{closed:1,fill:RED,seed:2849});sk([[0,80],[0,-30]],{w:12,col:RED,seed:2850})},[0],'a greenhouse sensor')],
['qa','sky',quiz('qa','qb',icoPrinter,[2],'a printer')],['qc','mint',quiz('qc','qd',icoCam,[0],'a camera')],['qe','butter',quiz('qe','qf',icoDisk,[3],'a hard disk')],['qg','lilac',quiz('qg','qh',()=>{sk(el(0,-30,60),{closed:1,fill:'#FFE27A',seed:3450});sk(rr(-22,20,44,70,8),{closed:1,fill:GREY,seed:3451})},[2],'a lamp')],['q12','rose',quiz('q12','q13',()=>{sk(rr(-60,-100,120,200,18),{closed:1,fill:INK,seed:2851});sk(rr(-48,-84,96,150,6),{closed:1,fill:'#BFD3FA',seed:2852,w:3});heart(0,-12,.5,RED,2853)},[0,2],'a touchscreen')],
['z0','cream',rec],['y1','sky',tryit],['y2','mint',next]].map(([from,bg,fn])=>({from,bg,fn})));
const SFX=()=>{const o=[],a=(k,...l)=>l.forEach(([i,w,d=0])=>o.push([S(i,w)+d,k]));
 a('pop',['h1','tap'],['h3','went in'],['h3','decided'],['h3','changed'],['h3','written down'],['p3','comes in'],['p4','sorts'],['p5','go out'],['p6','kept'],['p7','comes in'],['p7','Work'],['p7','goes out'],['p7','kept'],['i3','keyboard'],['i3','mouse'],['i4','touchscreen'],['i4','microphone'],['i4','camera'],['i5','thermometer'],['i5','button'],['i5','Another'],['c3','Add'],['c3','Compare'],['c3','Copy'],['o3','speaker'],['o3','printer'],['o4','motor'],['o4','drum'],['o4','lamp'],['s3','hard'],['s3','SSD'],['s3','memory card'],['s3','USB'],['s2','photos'],['s2','songs'],['s2','homework'],['s2','programs'],['w2','seventy'],['w2','eighty'],['w2','ninety'],['v2','coins'],['v2','four'],['f4','tower'],['q2','Question'],['q4','Question'],['q6','Question'],['q8','Question'],['q10','Question'],['qa','Question'],['qc','Question'],['qe','Question'],['qg','Question'],['q12','Question']);
 a('ding',['h2','lot'],['i7','information'],['c5','thirty-two'],['e4','six million'],['w5','eighty'],['w9','prints'],['v4','screen'],['g4','higher'],['g5','saves'],['y1','Name'],['q3','Input'],['q5','Output'],['q7','Storage'],['q9','Processing'],['q11','Input'],['q13','Both']);
 a('draw',['a2','sixty'],['r4','Yes'],['e1','Let'],['g3','upward']);a('win',['p7','built'],['a4','appears'],['z1','One'],['z2','Two'],['z3','Three'],['y2','See']);
 a('bad',['i7','means'],['m2','Without'],['m3','Without'],['m4','Without'],['m5','without'],['x2','Mistake'],['x3','Mistake'],['x4','Mistake']);a('thud',['v4','falls',.5]);a('whoosh',['s5c','copies'],['f4','sends']);
 ['coins','four'].forEach(w=>a('tick',['v2',w]));for(const i of['q2','q4','q6','q8','q10','qa','qc','qe','qg','q12'])for(let q=0;q<3;q++)o.push([S(i,'end')+.1+q*.75,'tick']);return o};
const HO=(s,x,y,z,col,rot=0,edge=INK)=>{g.save();g.translate(x,y);g.rotate(rot);g.font=`800 ${z}px Bric`;g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';g.lineWidth=z*.2;g.strokeStyle=edge;g.strokeText(s,0,0);g.fillStyle=col;g.fillText(s,0,0);g.restore()};
const BG=(a,b,x,y)=>{const q=g.createRadialGradient(x,y,60,x,y,1300);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,W,H)};
const RAYS=(x,y,col)=>{g.fillStyle=col;for(let i=0;i<16;i++){const a=i*Math.PI/8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*2400,y+Math.sin(a)*2400);g.lineTo(x+Math.cos(a+.2)*2400,y+Math.sin(a+.2)*2400);g.fill()}};
const ARROW=(p,col=RED)=>{const[a,b]=p.slice(-2),r=Math.atan2(b[1]-a[1],b[0]-a[0]);for(const[w,cc]of[[62,INK],[38,col]]){sk(p,{w,col:cc,amp:0});sk([[b[0]-Math.cos(r-.6)*110,b[1]-Math.sin(r-.6)*110],b,[b[0]-Math.cos(r+.6)*110,b[1]-Math.sin(r+.6)*110]],{w,col:cc,amp:0})}};
function thumb(){BG('#FF7FA8','#8A1250',1400,540);RAYS(1400,560,'rgba(255,255,255,.08)');
  g.save();g.translate(1450,990);g.rotate(.09);phone(0,0,2.55,()=>{sk(rr(-70,-316,140,262,12),{closed:1,fill:'#FFF3F6',seed:3100,w:4});heart(0,-186,1.45,RED,3101)});g.restore();
  for(let i=0;i<3;i++)sk(el(1460,540,170+i*70),{col:'rgba(255,255,255,.55)',w:10,seed:3110+i,amp:0});
  at(960,300,1,()=>{});
  HO('WHERE DID',80,235,205,'#fff',-.04);HO('MY TAP GO?',80,470,168,GOLD,-.04);
  ARROW(Array.from({length:21},(_,i)=>{const k=i/20,a=(1-k)**2,b=2*k*(1-k),d=k*k;return[a*260+b*420+d*1060,a*800+b*980+d*700]}));
  robot(420,1130,1.45,'think',1)}
