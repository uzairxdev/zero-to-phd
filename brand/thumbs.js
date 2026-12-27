// Thumbnail styles Uzair approved on 2026-12-27 (see thumbnails-approved.jpg). Not loaded by the build: copy the helpers and one drawing into a lesson's scene.js as thumb().
const HO=(s,x,y,z,col,rot=0,edge=INK)=>{g.save();g.translate(x,y);g.rotate(rot);g.font=`800 ${z}px Bric`;g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';g.lineWidth=z*.2;g.strokeStyle=edge;g.strokeText(s,0,0);g.fillStyle=col;g.fillText(s,0,0);g.restore()};
const BG=(a,b,x,y)=>{const q=g.createRadialGradient(x,y,60,x,y,1300);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,W,H)};
const RAYS=(x,y,col)=>{g.fillStyle=col;for(let i=0;i<16;i++){const a=i*Math.PI/8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*2400,y+Math.sin(a)*2400);g.lineTo(x+Math.cos(a+.2)*2400,y+Math.sin(a+.2)*2400);g.fill()}};
const ARROW=(p,col=RED)=>{const[a,b]=p.slice(-2),r=Math.atan2(b[1]-a[1],b[0]-a[0]);for(const[w,cc]of[[62,INK],[38,col]]){sk(p,{w,col:cc,amp:0});sk([[b[0]-Math.cos(r-.6)*110,b[1]-Math.sin(r-.6)*110],b,[b[0]-Math.cos(r+.6)*110,b[1]-Math.sin(r+.6)*110]],{w,col:cc,amp:0})}};
const TH={
 wash(){BG('#5C86FF','#1B2E94',1350,560);RAYS(1350,590,'rgba(255,255,255,.07)');
  sk(rr(960,70,800,1080,60),{closed:1,fill:'#fff',w:16,seed:3});sk([[960,270],[1760,270]],{w:12,seed:4});sk(rr(1010,120,240,100,22),{closed:1,fill:'#DCE9F8',w:9,seed:5});
  sk(el(1650,170,46),{closed:1,fill:RED,w:10,seed:6});sk(el(1510,170,36),{closed:1,fill:GOLD,w:10,seed:7});
  sk(el(1360,690,340),{closed:1,fill:'#C9CFDC',w:16,seed:8});sk(el(1360,690,270),{closed:1,fill:'#12102A',w:12,seed:9});
  g.save();g.beginPath();g.arc(1360,690,264,0,7);g.clip();const q=g.createRadialGradient(1360,690,20,1360,690,270);q.addColorStop(0,'#3E67F0');q.addColorStop(1,'#12102A');g.fillStyle=q;g.fillRect(1000,400,800,600);robot(1360,1180,1.75,'idle',-1);g.restore();
  HO("WHO'S",90,250,260,'#fff',-.04);HO('IN HERE?',90,530,212,GOLD,-.04);ARROW(Array.from({length:21},(_,i)=>{const k=i/20,a=(1-k)**2,b=2*k*(1-k),d=k*k;return[a*330+b*480+d*1000,a*720+b*1010+d*790]}))},
 ram(){BG('#FF8A6B','#A81E12',1350,600);RAYS(1350,560,'rgba(255,255,255,.08)');
  robot(1330,1070,2.05,'sad',0);
  [[1150,150,-.3],[1640,190,.35],[1790,520,.6],[880,800,-.5],[1700,860,.25]].forEach(([x,y,r],i)=>at(x,y,1.15,()=>{sk([[-75,-95],[75,-95],[75,95],[-75,95]],{closed:1,fill:'#fff',w:9,seed:50+i});for(let j=0;j<4;j++)sk([[-48,-55+j*36],[j%2?20:48,-55+j*36]],{w:9,col:[BLUE,GREY][j%2],seed:60+j})},r));
  HO('IT FORGOT',80,260,185,'#fff',-.04);HO('EVERYTHING',80,480,150,GOLD,-.04)},
 power(){BG('#2B2658','#0B0918',1330,560);const q=g.createRadialGradient(1330,560,80,1330,560,760);q.addColorStop(0,'rgba(60,255,190,.75)');q.addColorStop(1,'rgba(60,255,190,0)');g.fillStyle=q;g.fillRect(0,0,W,H);
  sk(el(1330,560,350),{closed:1,fill:'#1F1B33',w:20,seed:3,col:'#0B0918'});sk(el(1330,560,285),{closed:1,fill:'#0E3B34',w:12,col:'#38F2B4',seed:4});
  sk(el(1330,580,140,140,-1.05,Math.PI+1.05),{w:48,col:'#7CFFD6',amp:1});sk([[1330,400],[1330,570]],{w:48,col:'#7CFFD6',amp:1});
  at(1530,770,1.5,()=>{sk([[-95,-60],[-60,-95],[-15,-75],[90,40],[130,-10],[190,20],[215,30],[290,110],[330,330],[60,330],[20,190],[-10,110]],{closed:1,fill:'#F2B184',w:11,seed:9});sk([[-82,-58],[-52,-82],[-28,-62]],{w:6,seed:12})});
  HO('CLICK.',90,270,250,'#fff',-.04);HO('THEN',90,560,190,GOLD,-.04);HO('WHAT?',90,760,190,GOLD,-.04)}};
