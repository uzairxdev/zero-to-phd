// Source of logo.png (800x800) and banner.png (2560x1440). Needs kit/kit.js and thumbs.js.
function CAP(x,y,s,r=0){at(x,y,s,()=>{
 sk([[-88,-10],[-88,52],[-40,70],[40,70],[88,52],[88,-10]],{closed:1,fill:'#2A2450',w:9,seed:71});
 sk([[0,-78],[185,-14],[0,50],[-185,-14]],{closed:1,fill:'#3A3270',w:10,seed:72});
 sk([[0,-14],[128,12],[132,92]],{w:16,seed:73,amp:1});sk([[0,-14],[128,12],[132,92]],{w:8,col:GOLD,seed:73,amp:1});
 sk([[114,88],[150,88],[156,146],[108,146]],{closed:1,fill:GOLD,w:8,seed:74});},r)}
function HEAD(){ // robot head, centred on 0,0
 sk(rr(-150,-112,300,226,60),{closed:1,fill:'#fff',seed:29,w:13});sk(rr(-117,-80,234,162,42),{closed:1,fill:INK,seed:30,w:3});
 g.fillStyle=GOLD;for(const d of[-1,1]){g.beginPath();g.ellipse(d*52,-8,22,28,0,0,7);g.fill()}
 sk(el(0,28,24,18,.2,Math.PI-.2),{col:GOLD,w:10,amp:1})}
function LOGO(){g.fillStyle='#2F5BE7';g.fillRect(0,0,W,H);const q=g.createRadialGradient(400,400,40,400,400,520);q.addColorStop(0,'#6C92FF');q.addColorStop(1,'#1F3FC0');g.fillStyle=q;g.fillRect(0,0,W,H);
 at(400,465,1.62,HEAD);at(400,262,1.5,()=>CAP(0,0,1),-.05)}
function BANNER(){BG('#5C86FF','#16267F',1280,720);RAYS(1280,720,'rgba(255,255,255,.055)');
 // phone-safe area x 663-1897, y 551-889
 robot(835,888,.70,'happy',0);CAP(835,888-.70*338,.5,-.05);
 HO('ZERO TO PhD',1010,672,146,'#fff');tx('Computers, explained from zero',1014,800,47,{col:'#FFD36A',f:'Shan'});
 // sides: computers and big screens only
 at(250,720,.34,()=>{g.translate(-1360,-610);sk(rr(960,70,800,1080,60),{closed:1,fill:'#fff',w:26,seed:3});sk([[960,270],[1760,270]],{w:22,seed:4});sk(el(1650,170,46),{closed:1,fill:RED,w:18,seed:6});sk(el(1510,170,36),{closed:1,fill:GOLD,w:18,seed:7});sk(el(1360,690,320),{closed:1,fill:'#C9CFDC',w:26,seed:8});sk(el(1360,690,240),{closed:1,fill:'#12102A',w:20,seed:9});at(1360,700,1.15,HEAD)});
 at(530,720,.95,()=>{sk([[-75,-95],[75,-95],[75,95],[-75,95]],{closed:1,fill:'#fff',w:9,seed:50});for(let j=0;j<4;j++)sk([[-48,-55+j*36],[j%2?20:48,-55+j*36]],{w:9,col:[BLUE,GREY][j%2],seed:60+j})},-.15);
 at(2030,720,.33,()=>{sk(el(0,0,330),{closed:1,fill:'#1F1B33',w:20,seed:3});sk(el(0,0,265),{closed:1,fill:'#0E3B34',w:16,col:'#38F2B4',seed:4});sk(el(0,20,130,130,-1.05,Math.PI+1.05),{w:52,col:'#7CFFD6',amp:1});sk([[0,-150],[0,10]],{w:52,col:'#7CFFD6',amp:1})});
 at(2330,720,1,()=>{sk(rr(-135,-125,270,180,22),{closed:1,fill:INK,w:12,seed:80});tx('0 1 0',0,-62,62,{al:'center',col:'#7CFFD6'});tx('1 1 0',0,8,62,{al:'center',col:GOLD});sk([[-175,95],[-140,58],[140,58],[175,95]],{closed:1,fill:'#fff',w:12,seed:81})})}
