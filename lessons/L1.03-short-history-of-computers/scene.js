// Lesson 1.3, long: a short history of computers. Theme: a walk along a time river, each stop with its own props.
const hd=(s,id,col=INK,z=96,w=0)=>tx(s,960,100,z,{al:'center',col,k:P(S(id,w)-.1)});
const pan=(x,y,w,h,k,f,fill=WHITE,sd=900)=>at(x,y,k,()=>{sk(rr(-w/2,-h/2,w,h,28),{closed:1,fill,seed:sd,w:7});f&&f()});
const yr=(s,id,w=0,col=RED,x=1700,y=200)=>tx(s,x,y,110,{al:'center',col,k:P(S(id,w)-.1)});
const BRASS='#D9A441',WOOD='#C98F5A',DW='#7A4F2B';
const person=(x,y,s=1,col=BLUE,arm=0)=>at(x,y,s,()=>{sk(el(0,-150,34),{closed:1,fill:'#F2B184',seed:3600,w:6});sk(rr(-42,-110,84,112,26),{closed:1,fill:col,seed:3601});sk([[-42,-90],[-78,-40+arm]],{w:9,seed:3602});sk([[42,-90],[78,-40-arm]],{w:9,seed:3603});sk([[-20,0],[-22,60]],{w:9,seed:3604});sk([[20,0],[22,60]],{w:9,seed:3605})});
const abacus=(x,y,s=1,mv=0)=>at(x,y,s,()=>{sk(rr(-200,-130,400,260,14),{closed:1,fill:'#E9C99B',seed:3610,w:9});for(let r=0;r<5;r++){const yy=-96+r*48;sk([[-184,yy],[184,yy]],{w:5,col:DW,seed:3611+r});for(let b=0;b<6;b++){const sl=(b<3?0:1)*mv*(r%2?1:.6);sk(rr(-176+b*28+sl*96,yy-18,24,36,12),{closed:1,fill:[RED,BLUE,TEAL,GOLD,RED][r],seed:3620+r*6+b,w:4})}}});
const card=(x,y,s=1,pat=[1,0,1,1,0,0,1,0],rot=0,fill='#F3DDB6')=>at(x,y,s,()=>{sk([[-110,-70],[90,-70],[110,-50],[110,70],[-110,70]],{closed:1,fill,seed:3630,w:6});pat.forEach((v,i)=>{if(v)sk(rr(-90+i*24,-36,14,26,3),{closed:1,fill:INK,seed:3631+i,w:2});if(!(i%3))sk(rr(-90+i*24,14,14,26,3),{closed:1,fill:v?INK:'#F3DDB6',seed:3650+i,w:2})})},rot);
const wheel=(x,y,r,d,sd=3660)=>{sk(el(x,y,r),{closed:1,fill:BRASS,seed:sd,w:7});for(let i=0;i<10;i++){const a=i/10*6.283;sk([[x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82],[x+Math.cos(a)*r,y+Math.sin(a)*r]],{w:5,seed:sd+i+1})}tx(String(d),x,y,r*.9,{al:'center'})};
const pascal=(x,y,s=1,ds=[0,5,8])=>at(x,y,s,()=>{sk([[-230,80],[-180,-90],[180,-90],[230,80]],{closed:1,fill:WOOD,seed:3670,w:8});ds.forEach((d,i)=>{sk(rr(-130+i*100,-78,80,54,8),{closed:1,fill:WHITE,seed:3671+i,w:5});tx(String(d),-90+i*100,-50,48,{al:'center',col:BLUE});sk(el(-90+i*100,30,40),{closed:1,fill:BRASS,seed:3675+i,w:6});for(let k=0;k<10;k++){const a=k*.628+T*0;sk([[-90+i*100+Math.cos(a)*30,30+Math.sin(a)*30],[-90+i*100+Math.cos(a)*40,30+Math.sin(a)*40]],{w:4,seed:3680+k})}})});
const loom=(x,y,s=1,lift=0)=>at(x,y,s,()=>{sk(rr(-260,-260,520,330,10),{closed:1,fill:'#E4C08C',seed:3700,w:9});for(let i=0;i<13;i++){const up=((i*7)%5<2)&&lift>0;sk([[-230+i*38,-240],[-230+i*38,up?-60:10]],{w:6,col:up?RED:BLUE,seed:3701+i})}sk(rr(-270,-20,540,36,8),{closed:1,fill:DW,seed:3720});for(let i=0;i<13;i++)if((i*7)%5<2&&lift>0)sk([[-230+i*38,-110],[-230+i*38,-30]],{w:4,col:INK,seed:3730+i});});
const flower=(x,y,s=1,col=RED)=>at(x,y,s,()=>{for(let i=0;i<6;i++){const a=i*1.047;sk(el(Math.cos(a)*26,Math.sin(a)*26,18),{closed:1,fill:col,seed:3740+i,w:4})}sk(el(0,0,14),{closed:1,fill:GOLD,seed:3747,w:4});sk([[0,30],[0,90]],{w:7,col:TEAL,seed:3748})});
const tube=(x,y,s=1,glow=1)=>at(x,y,s,()=>{if(glow){const q=g.createRadialGradient(0,-80,10,0,-80,150);q.addColorStop(0,'rgba(255,200,90,.7)');q.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=q;g.fillRect(-160,-240,320,320)}sk([[-50,0],[-55,-110],[-40,-190],[0,-225],[40,-190],[55,-110],[50,0]],{closed:1,fill:'rgba(200,225,255,.6)',seed:3750,w:7});sk([[-22,-20],[-22,-130]],{w:6,seed:3751});sk([[22,-20],[22,-130]],{w:6,seed:3752});sk([[-22,-100],[22,-100]],{w:6,col:glow?RED:GREY,seed:3753});sk(rr(-58,0,116,34,8),{closed:1,fill:GREY,seed:3754,w:6});for(const d of[-36,-12,12,36])sk([[d,34],[d,66]],{w:5,seed:3755+d})});
const trans=(x,y,s=1)=>at(x,y,s,()=>{sk([[-46,0],[-46,-70],[-20,-100],[20,-100],[46,-70],[46,0]],{closed:1,fill:INK,seed:3760,w:6});sk([[-46,-70],[46,-70]],{w:3,col:GREY,seed:3761});for(const d of[-26,0,26])sk([[d,0],[d,90]],{w:7,col:BRASS,seed:3762+d})});
const bigchip=(x,y,s=1)=>at(x,y,s,()=>{for(let i=-3;i<4;i++){sk([[-120,i*28],[120,i*28]],{w:7,col:GREY,seed:3770+i});sk([[i*28,-120],[i*28,120]],{w:7,col:GREY,seed:3780+i})}sk(rr(-90,-90,180,180,14),{closed:1,fill:INK,seed:3790});sk(rr(-50,-50,100,100,8),{closed:1,fill:'#3E67F0',seed:3791,w:4});for(let i=0;i<5;i++)sk([[-36+i*18,-36],[-36+i*18,36]],{w:3,col:'#BFD3FA',seed:3792+i})});
const oldpc=(x,y,s=1,f)=>at(x,y,s,()=>{sk(rr(-150,-270,300,230,30),{closed:1,fill:'#E8E0CF',seed:3800,w:8});sk(rr(-120,-246,240,172,14),{closed:1,fill:INK,seed:3801,w:4});sk(rr(-200,-28,400,60,14),{closed:1,fill:'#E8E0CF',seed:3802,w:8});for(let i=0;i<9;i++)sk(rr(-170+i*38,-16,30,14,3),{closed:1,fill:WHITE,seed:3803+i,w:3});g.save();g.translate(0,-160);f&&f();g.restore()});
const bomb=()=>{};
const globe=(x,y,r,pts)=>{sk(el(x,y,r),{closed:1,fill:'#CFE6FF',seed:3820,w:7})};
const sandbox=0;
const rack=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-90,-300,180,300,8),{closed:1,fill:'#9A9FA8',seed:3830,w:7});for(let r=0;r<6;r++){sk(rr(-70,-280+r*46,140,34,4),{closed:1,fill:'#C9CFDC',seed:3831+r,w:4});for(let c=0;c<3;c++)sk(el(-46+c*34,-263+r*46,7),{closed:1,fill:r==3&&c==1&&Math.sin(T*4)>0?RED:GOLD,seed:3840+r*3+c,w:2})}});
const relay=(x,y,s=1)=>at(x,y,s,()=>{const on=Math.sin(T*9+x)>0;sk(rr(-60,-50,120,100,8),{closed:1,fill:'#E8E0CF',seed:3850,w:6});for(let i=0;i<5;i++)sk([[-30,-30+i*14],[10,-30+i*14]],{w:5,col:'#B86B2B',seed:3851+i});sk([[20,-50],[on?60:50,on?-90:-100]],{w:8,seed:3860})});
const tape=(x,y,s=1,pos=0)=>at(x,y,s,()=>{for(let i=-5;i<=5;i++){sk(rr(i*70-30,-30,60,60,6),{closed:1,fill:WHITE,seed:3870+i+5,w:5});const v=(((i+Math.floor(pos))%3)+3)%3;tx(['0','1','1'][v],i*70,0,44,{al:'center',col:BLUE})}sk([[0,-40],[-24,-100],[24,-100]],{closed:1,fill:RED,seed:3890,w:5})});
const cityDot=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-40,-80,80,80,6),{closed:1,fill:'#AFC6FF',seed:3895,w:5});for(let i=0;i<4;i++)sk(rr(-28+(i%2)*32,-68+Math.floor(i/2)*32,18,20,2),{closed:1,fill:WHITE,seed:3896+i,w:3})});
// ---------- hook
function hook(){
 tx('Who invented the',820,190,130,{al:'center',k:P(.2)});tx('computer?',820,360,200,{al:'center',col:RED,k:P(S('h1','computer')-.3)});
 robot(1640,1020,1.05,T>S('h2')?'happy':'think',-1);
 if(T>S('h2','no')){sk([[470,520],[1170,520]],{col:RED,w:16,pr:E(S('h2','no'),.3),seed:3900});tx('one person?',820,470,90,{al:'center',col:GREY,k:1});sk([[430,470],[1210,470]],{col:RED,w:14,pr:E(S('h2','no'),.3),seed:3901});tx('No.',820,610,150,{al:'center',col:TEAL,k:P(S('h2','no'))})}
 else tx('one person?',820,520,90,{al:'center',col:GREY,k:P(S('h1','one clever')-.1)});
 [[()=>person(0,60,1.1),'people','people'],[()=>{gear(-20,-20,62,T,BRASS);gear(66,-50,40,-T*1.5,BLUE)},'gears','gears'],[()=>card(0,0,.9),'a loom','loom']].forEach(([f,s,w],i)=>{const x=280+i*520,k=P(S('h2',w)-.2);pan(x,880,340,250,k,()=>{at(0,-50,.85,f);tx(s,0,100,46,{al:'center',col:GREY})},WHITE,3910+i)});
}
function road(){
 hd('Thousands of years, one step at a time','h3',INK,84);
 const ic=[[()=>abacus(0,0,.42),'abacus'],[()=>wheel(0,0,56,7),'gears'],[()=>card(0,0,.6),'cards'],[()=>tape(0,0,.4),'idea'],[()=>tube(0,50,.5),'giants'],[()=>trans(0,0,.9),'switch'],[()=>bigchip(0,0,.7),'chip'],[()=>oldpc(0,80,.38,()=>{}),'PC'],[()=>{for(let i=0;i<3;i++)sk(el(-50+i*50,(i%2)*30-20,16),{closed:1,fill:GOLD,seed:3920+i,w:4});sk([[-50,-20],[0,10],[50,-20]],{w:5,seed:3925})},'web'],[()=>phone(0,80,.4),'phone']];
 sk([[120,620],[960,590],[1800,620]],{w:12,col:GREY,seed:3930,pr:E(S('h3','thousands'),4)});
 const t0=S('h3','ideas');ic.forEach(([f,w],i)=>{const x=190+i*171,y=620+(i%2?-210:210),k=P(t0-1.5+i*.6);if(k>0){sk([[x,620],[x,y+(i%2?70:-70)]],{w:5,col:GREY,seed:3940+i});at(x,y,k,()=>{at(0,0,1.1,f)})}});
 robot(960,1040,.6,'idle',0);
}
// ---------- when a computer was a person
function clerk(){
 hd('A computer was a person','p1',BLUE,92);ground(950,120,1800);
 sk(rr(200,720,560,50,8),{closed:1,fill:WOOD,seed:3950});sk([[260,770],[260,950]],{w:14,seed:3951,col:DW});sk([[700,770],[700,950]],{w:14,seed:3952,col:DW});
 person(480,720,1.7,'#C95D8A',Math.sin(T*3)*12);
 pan(1180,380,520,480,P(S('p2','columns')),()=>{for(let r=0;r<6;r++){tx(String(Math.floor(h(r+3)*9000+1000)),-200,-180+r*62,46,{col:INK});tx(String(Math.floor(h(r+9)*9000+1000)),60,-180+r*62,46,{col:INK})}sk([[-220,170],[220,170]],{w:7,seed:3953});tx('sum?',150,215,48,{col:RED})},'#FFFDF5',3954);
 [['banks',1520,720,'#AFC6FF'],['ships',1740,720,'#FFE08A'],['observatories',1600,860,'#CFBFF5']].forEach(([s,x,y,c],i)=>{tag(s,x,y,P(S('p2',s)),{bg:c,z:52,seed:3955+i})});
}
function tired(){
 hd('Mistakes. Months of work.','p3',RED,88);
 robot(460,930,1.3,T>S('p3','simple')?'think':'sad',1);
 [['mistakes',RED,'made mistakes'],['tired',GOLD,'tired'],['months',BLUE,'months']].forEach(([s,c,w],i)=>pan(1000+i*0,300+i*230,760,180,P(S('p3',w)-.1),()=>{tx(['x  wrong answers','zzz  tired eyes','12  months for a table'][i],0,0,64,{al:'center',col:c})},WHITE,3960+i));
 if(T>S('p3','simple'))at(1500,720,P(S('p3','simple')),()=>tx('?',0,0,260,{al:'center',col:RED}));
 tag('Can a machine count for us?',960,1000,P(S('p3','build')),{bg:'#AFC6FF',z:56,seed:3965});
}
function answer(){
 hd('Each machine answers a question','p4',INK,84);
 const a=[['slow','use electricity',RED],['too big','use a transistor',BLUE],['too much wiring','print a chip',TEAL],['too far apart','join a network',GOLD]];
 a.forEach(([p,s,c],i)=>{const k=P(S('p4','answer')+i*.5-.5);pan(480,300+i*220,640,170,k,()=>tx('problem: '+p,0,0,52,{al:'center',col:c}),WHITE,3970+i);arrow(820,300+i*220,1020,300+i*220,E(S('p4','answer')+i*.5,.3),INK);pan(1440,300+i*220,640,170,P(S('p4','answer')+i*.5),()=>tx(s,0,0,52,{al:'center',col:INK}),'#DDF0E4',3980+i)});
 tx('(you will meet all four)',960,1030,50,{al:'center',col:GREY,wt:700,f:'Shan',k:P(S('p4','leaves'))});
}
// ---------- counting tools
function notch(){
 hd('The oldest tool: a mark for each one','a1',INK,84);
 sk([[220,650],[1400,630]],{w:70,col:'#B9874F',seed:4000,pr:E(S('a1','stick')-.6,.7)});
 const n=Math.min(12,Math.floor(Math.max(0,T-S('a1','notch'))*2.2));for(let i=0;i<n;i++)sk([[280+i*92,610],[280+i*92,680]],{w:9,seed:4010+i});
 at(1640,700,P(S('a1','shepherd')),()=>{for(let i=0;i<3;i++)at(-60+i*70,50,1,()=>{sk(el(0,-30,50,38),{closed:1,fill:WHITE,seed:4020+i,w:6});sk(el(38,-50,20),{closed:1,fill:INK,seed:4030+i,w:4});sk([[-20,0],[-20,30]],{w:6,seed:4040+i});sk([[14,0],[14,30]],{w:6,seed:4050+i})})});
 robot(460,1020,.9,'idle',1);tx('fingers, then marks',960,880,72,{al:'center',col:RED,k:P(S('a1','fingers'))});
}
function abA(){
 hd('The abacus','a2',BLUE,100);abacus(960,560,2.2,E(S('a2','slide'),1.2));
 tx('more than 2000 years',960,960,84,{al:'center',col:RED,k:P(S('a2','more than'))});
}
function abB(){
 abacus(560,640,1.9,Math.sin(T*.8)*.5+.5);
 tx('The person does the work',1400,300,60,{al:'center',col:RED,k:P(S('a3','person'))});
 tx('The beads hold the number',1400,470,60,{al:'center',col:BLUE,k:P(S('a3','gave'))});
 tag('a number kept in a thing',1400,680,P(S('a3','physical')),{bg:GOLD,z:58,seed:4060});
 person(1500,1040,1.0,BLUE,0);
}
function keep(){
 const k=P(S('a4','Keep'));pan(960,420,1300,420,k,()=>{tx('A number stored in a physical thing',0,-60,80,{al:'center',col:BLUE});tx('smaller and smaller, again and again',0,70,60,{al:'center',col:RED,wt:700,f:'Shan'})},'#FFFDF5',4070);
 [abacus,()=>{},()=>{}].length;at(480,880,P(S('a4','again')-1.5),()=>abacus(0,0,.6));at(960,880,P(S('a4','again')-1.2),()=>trans(0,0,1.4));at(1440,880,P(S('a4','again')-.9),()=>bigchip(0,0,1.1));
 arrow(600,880,820,880,E(S('a4','again')-.6,.3),GREY);arrow(1090,880,1290,880,E(S('a4','again')-.3,.3),GREY);
}
// ---------- gears that add
function pasc(){
 hd('Pascal, 1642','m1',BLUE,96);yr('1642','m1',0,RED,1650,100);
 person(460,940,1.5,'#7A4FC9',0);pan(1100,640,560,420,P(S('m1','taxes')),()=>{tx('TAX',0,-130,70,{al:'center',col:RED});for(let r=0;r<4;r++)tx(String(1000+r*777),-130,-50+r*60,48,{al:'left'})},'#FFFDF5',4080);
 if(T>S('m1','built'))pascal(1560,900,1.0*P(S('m1','built')));
 tx('a machine to help',960,1030,64,{al:'center',col:GREY,a:E(S('m1','help'),.3)});
}
function pasc2(){
 hd('A box of wheels','m2',INK,96);pascal(700,800,2.1,[T>S('m2','answer')?1:0,T>S('m2','answer')?2:0,T>S('m2','answer')?3:0]);
 tag('digits 0 to 9',1500,400,P(S('m2','digits')),{bg:'#FFE08A',z:56,seed:4090});
 tag('turn to enter',1500,580,P(S('m2','turned')),{bg:'#AFC6FF',z:56,seed:4091});
 tag('windows show the answer',1500,760,P(S('m2','windows')),{bg:'#8ED6C9',z:56,seed:4092});
 tag('adds and subtracts',1500,940,P(S('m2','subtract')),{bg:'#FFB9AA',z:56,seed:4093});
}
function carry(){
 hd('The carry happens by itself','m3',RED,90);
 tx('7 + 5',480,330,150,{al:'center',col:INK,k:P(S('m3','seven')-.1)});
 tx('on paper: write 2, carry 1',480,500,56,{al:'center',col:GREY,k:P(S('m3','paper'))});
 const q=E(S('m3','passes'),.8);wheel(1080,640,130,Math.round(lerp(9,0,q)),4100);wheel(1500,640,130,Math.round(lerp(0,1,q)),4110);
 tx('ones',1080,830,56,{al:'center',col:BLUE});tx('tens',1500,830,56,{al:'center',col:BLUE});
 arrow(1190,520,1390,520,E(S('m3','nudges'),.4),RED);tag('+1',1290,440,P(S('m3','nudges')),{bg:GOLD,z:56,seed:4120});
 tx('2 in the ones, 1 in the tens: 12',960,1000,64,{al:'center',col:TEAL,k:P(S('m3','by itself'))});
}
function leib(){
 hd('Leibniz, about 1673','m4',BLUE,90);
 pan(500,560,640,560,P(S('m4','showed')),()=>{gear(-100,-60,90,T*.8,BRASS);gear(90,60,70,-T*1.1,BLUE);tx('x  ÷',0,180,70,{al:'center',col:RED})},'#FFFDF5',4130);
 ['add','subtract','multiply','divide'].forEach((s,i)=>{const t=i<2?S('m4','also'):S('m4',s=='multiply'?'multiply':'divide');tag(s,1300,300+i*160,P(t+(i<2?i*.3:0)),{bg:['#FFB9AA','#FFE08A','#AFC6FF','#8ED6C9'][i],z:60,seed:4140+i})});
 tx('arithmetic done by turning metal',960,1000,60,{al:'center',col:GREY,k:P(S('m4','same'))});
}
function sumA(){
 hd('Try it: 58 + 67','m5a',INK,96);
 tx('5 8',520,330,190,{al:'center',col:BLUE,k:P(S('m5a','Take')-.1)});tx('+ 6 7',570,520,190,{al:'center',col:BLUE,k:P(S('m5a','Take')+.4)});sk([[300,630],[800,630]],{w:10,seed:4150});
 const o=T>S('m5a','fifteen');tx('5',720,770,190,{al:'center',col:RED,k:P(S('m5a','It shows')-.1)});
 if(o){tx('15',1250,330,170,{al:'center',col:RED,k:P(S('m5a','fifteen')-.1)});tx('8 + 7',1250,190,64,{al:'center',col:GREY,k:P(S('m5a','ones wheel'))})}
 if(T>S('m5a','nudges')-.2){tag('carry 1',640,205,P(S('m5a','nudges')-.1),{bg:GOLD,z:60,seed:4160});arrow(690,240,660,350,E(S('m5a','nudges'),.4),RED)}
 robot(1560,1030,.9,'think',-1);
}
function sumB(){
 hd('Tens wheel: 5 + 6 + 1','m5b',INK,90);
 tx('5 8',520,330,190,{al:'center',col:BLUE});tx('+ 6 7',570,520,190,{al:'center',col:BLUE});sk([[300,630],[800,630]],{w:10,seed:4150});
 tx('5',720,770,190,{al:'center',col:RED});
 const a=T>S('m5b','twelve');tx('5 + 6 + 1 = 12',1320,330,96,{al:'center',col:BLUE,k:P(S('m5b','five')-.1)});
 tx('2',520,770,190,{al:'center',col:RED,k:P(S('m5b','shows two')-.1)});tx('1',320,770,190,{al:'center',col:RED,k:P(S('m5b','hundreds wheel'))});
 tx('= 125',1320,560,170,{al:'center',col:TEAL,k:P(S('m5b','answer'))});
 if(a)tag('no person did the carrying',1320,860,P(S('m5b','no person')),{bg:'#8ED6C9',z:56,seed:4170});
}
function fixed(){
 hd('But each machine did one job','m5',RED,90);
 pascal(600,780,1.6);tx('change the job?',1300,300,80,{al:'center',col:RED,k:P(S('m5','To change'))});
 tag('build a new machine',1300,520,P(S('m5','new machine')),{bg:'#FFB9AA',z:60,seed:4180});
 tx('?',1300,780,260,{al:'center',col:GREY,k:P(S('m5','give')-.1)});tx('no new instructions, yet',1300,960,60,{al:'center',col:BLUE,wt:700,f:'Shan',k:P(S('m5','Not yet'))});
}
// ---------- loom
function loomA(){
 hd('A loom that weaves pictures','j1',INK,88);yr('1804','j1',0,RED,1650,230);
 loom(700,760,1.7,T>S('j1','all by')?1:0);
 [[1400,520],[1560,620],[1500,430]].forEach(([x,y],i)=>flower(x,y,1.6*P(S('j1',['flowers','faces','all by'][i])-.2),[RED,GOLD,BLUE][i]));
 tx('Jacquard',1500,900,80,{al:'center',col:BLUE,k:P(S('j1','Jacquard'))});
}
function loomB(){
 hd('Holes lift the threads','j2',BLUE,92);
 const p=[[1,0,1,1,0,0,1,0],[0,1,0,0,1,1,0,1],[1,1,0,1,0,1,0,0],[0,0,1,0,1,0,1,1]],n=Math.floor(T*1.2)%4;
 card(420,500,2.2,p[n]);
 tag('hole: thread goes up',1250,310,P(S('j2','hole')),{bg:'#FFB9AA',z:56,seed:4190});tag('no hole: stays down',1250,460,P(S('j2','no hole')),{bg:'#AFC6FF',z:56,seed:4191});
 for(let i=0;i<8;i++){const up=p[n][i];sk([[1040+i*95,640],[1040+i*95,up?690:800]],{w:9,col:up?RED:BLUE,seed:4200+i});sk(el(1040+i*95,up?670:810,14),{closed:1,fill:up?RED:BLUE,seed:4210+i,w:4})}
 tx('one card, one row of cloth',1320,980,60,{al:'center',col:GREY,k:P(S('j2','Each'))});
}
function loomC(){
 hd('The pattern moved onto cards','j3',RED,90);
 pan(520,440,620,380,P(S('j3','pattern')),()=>{tx('in the gears',0,-30,70,{al:'center',col:GREY});sk([[-240,-30],[240,-30]],{w:10,col:RED,pr:E(S('j3','no longer'),.4),seed:4220})},WHITE,4221);
 pan(1400,440,620,380,P(S('j3','written')),()=>{card(-130,-10,.8,[1,0,1,1,0,0,1,0]);card(110,30,.8,[0,1,1,0,1,0,0,1],.1);tx('on cards',0,-140,64,{al:'center',col:TEAL})},'#E2F5EC',4222);
 tag('change the cards',960,820,P(S('j3','Change')),{bg:GOLD,z:64,seed:4223});tx('same loom, new picture',960,960,74,{al:'center',col:BLUE,k:P(S('j3','different'))});
}
function loomD(){
 hd('Instructions you can swap','j4',BLUE,92);
 card(520,500,2.4,[1,0,1,1,0,0,1,0]);
 tx('holes / no holes',1320,380,80,{al:'center',col:RED,k:P(S('j4','Holes'))});tx('yes / no',1320,540,110,{al:'center',col:BLUE,k:P(S('j4','Yes'))});
 tag('binary, Level 3',1320,780,P(S('j4','binary')),{bg:'#CFBFF5',z:60,seed:4230});robot(1640,1040,.8,'happy',-1);
}
// ---------- Babbage
function babA(){
 hd('Charles Babbage, 1820s','b1',BLUE,88);
 pan(560,500,780,640,P(S('b1','tables')-.2),()=>{tx('TABLE',0,-230,60,{al:'center',col:GREY});for(let r=0;r<7;r++){tx(String(1200+r*317),-250,-160+r*70,50,{al:'left'});tx(String(Math.floor(h(r+20)*90000)+10000),60,-160+r*70,50,{al:'left',col:r==3?RED:INK})}},'#FFFDF5',4240);
 if(T>S('b1','mistakes'))tag('an error!',1080,640,P(S('b1','mistakes')),{bg:'#FFB9AA',z:56,seed:4241});
 at(1480,760,P(S('b1','sailors')-.2),()=>{sk([[-150,90],[150,90],[120,130],[-120,130]],{closed:1,fill:DW,seed:4242});sk([[0,90],[0,-200]],{w:10,seed:4243});sk([[0,-190],[150,0],[0,0]],{closed:1,fill:WHITE,seed:4244,w:7});sk([[0,-150],[-110,0],[0,0]],{closed:1,fill:'#F7E9C8',seed:4245,w:7});sk([[-220,170],[-100,150],[20,170],[140,150],[240,170]],{w:8,col:BLUE,seed:4246})});
 tx('sailors used the tables',1480,980,56,{al:'center',col:GREY,k:P(S('b1','sailors'))});
}
function engine(){
 hd('The Difference Engine','b2',BLUE,96);
 at(600,740,P(S('b2','huge')),()=>{sk(rr(-330,-380,660,500,14),{closed:1,fill:'#EBD9B0',seed:4250,w:9});for(let r=0;r<3;r++)for(let c=0;c<5;c++)wheel(-240+c*120,-300+r*150,48,(c*3+r*2)%10,4260+r*20+c*10)});
 tag('no human errors',1500,330,P(S('b2','errors')),{bg:'#8ED6C9',z:58,seed:4251});
 tag('never finished',1500,560,P(S('b2','never')),{bg:'#FFB9AA',z:58,seed:4252});
 tag('money ran out',1500,760,P(S('b2','Money')),{bg:'#FFE08A',z:58,seed:4253});tag('parts too hard to make',1500,940,P(S('b2','hard')),{bg:'#CFBFF5',z:54,seed:4254});
}
function analytic(){
 hd('The Analytical Engine, 1837','b3',RED,88);
 const parts=[['Store','numbers',BLUE,'storing'],['Mill','arithmetic',TEAL,'arithmetic'],['Cards','instructions',GOLD,'punched cards']];
 parts.forEach(([n,s,c,w],i)=>{const x=340+i*620;pan(x,520,500,560,P(S('b3',w)-.4),()=>{at(0,-50,1.3,()=>{if(i==0){for(let k=0;k<3;k++)wheel(-70+k*70,-40+k*0,30,k*3+2,4270+k*12)}else if(i==1){gear(-30,0,70,T,BRASS);gear(70,-40,46,-T*1.4,BLUE)}else{card(0,0,.9,[1,0,1,1,0,0,1,0]);card(10,60,.9,[0,1,1,0,1,0,0,1],.05)}});tx(n,0,160,80,{al:'center',col:c});tx(s,0,225,48,{al:'center',col:GREY})},WHITE,4280+i)});
 tx('a plan, drawn by hand',960,1000,60,{al:'center',col:RED,wt:700,f:'Shan',k:P(S('b3','described')-.1)});
}
function plan(){
 hd('Store. Calculate. Follow cards.','b4',BLUE,90);
 [['Store',0],['Calculate',1],['Follow cards',2]].forEach(([s,i])=>{const t=S('b4',['Store','Calculate','Follow'][i]);tag(s,400+i*560,380,P(t),{bg:[BLUE,TEAL,GOLD][i],col:i==2?INK:WHITE,z:76,seed:4290+i})});
 tx('almost a modern computer',960,640,92,{al:'center',col:RED,k:P(S('b4','almost exactly'))});
 tx('100 years before one was built',960,800,72,{al:'center',col:INK,k:P(S('b4','hundred'))});
 tx('never completed in his lifetime',960,940,56,{al:'center',col:GREY,wt:700,f:'Shan',k:P(S('b4','never'))});
}
function ada(){
 hd('Ada Lovelace, 1843','b5',RED,96);
 person(470,900,1.8,'#C95D8A',0);
 pan(1250,520,720,620,P(S('b5','notes')-.1),()=>{tx('NOTES',0,-240,64,{al:'center',col:GREY});for(let i=0;i<5;i++){const t=S('b5','step-by-step')+i*.5;sk([[-280,-150+i*88],[280-i*30,-150+i*88]],{w:10,seed:4300+i,pr:E(t,.4)});tx(String(i+1),-320,-150+i*88,42,{col:BLUE,a:E(t,.3)})}},'#FFFDF5',4310);
 tag('the first computer program?',1250,960,P(S('b5','first')),{bg:GOLD,z:56,seed:4311});
}
function ada2(){
 hd('Numbers can stand for anything','b6',BLUE,90);
 const w=[['music',()=>{sk([[-30,50],[-30,-62],[52,-80],[52,32]],{w:12,seed:4320});sk(el(-52,52,27,20),{closed:1,fill:RED,seed:4321});sk(el(30,34,27,20),{closed:1,fill:RED,seed:4322})},'music'],['words',()=>{tx('Aa',0,0,110,{al:'center',col:BLUE})},'work'],['pictures',()=>{sk([[-90,-60],[90,-60],[90,60],[-90,60]],{closed:1,fill:'#CFE6FF',seed:4323});sk([[-80,50],[-20,-10],[20,30],[50,0],[85,50]],{w:8,col:TEAL,seed:4324})},'anything']];
 w.forEach(([n,f,k],i)=>{const x=340+i*620,t=S('b6',k);pan(x,470,480,420,P(t-.2),()=>{at(0,-40,1.4,f);tx(n,0,150,56,{al:'center',col:GREY})},WHITE,4330+i);if(i<2)arrow(x+260,470,x+350,470,E(t+.3,.3),GREY)});
 tx('= numbers',960,820,110,{al:'center',col:RED,k:P(S('b6','turned'))});
 if(T>S('b6','today')-.3){phone(960,1070,.55,()=>{});tx('your phone does this today',1340,1000,56,{col:TEAL,k:P(S('b6','today'))})}
}
function plansum(){
 hd('A plan is not a machine','b7',INK,92);
 pan(500,480,640,420,P(S('b7','plan')-.1),()=>{tx('the plan',0,-120,64,{al:'center',col:BLUE});sk([[-230,-50],[230,-50]],{w:8,seed:4340});for(let i=0;i<3;i++)sk([[-230,10+i*55],[140-i*40,10+i*55]],{w:8,seed:4341+i})},WHITE,4345);
 pan(1420,480,640,420,P(S('b7','But')),()=>{tx('the parts',0,-120,64,{al:'center',col:RED});sk(el(0,30,90),{closed:1,fill:'#E8E0CF',seed:4346,w:7});tx('?',0,40,150,{al:'center',col:RED})},WHITE,4347);
 tx('not yet',1420,800,84,{al:'center',col:RED,k:P(S('b7','nobody')-.1)});tx('who invented it? a fair answer: Babbage and Lovelace invented the plan',960,980,46,{al:'center',col:GREY,wt:700,f:'Shan',k:P(S('b7','fair'))});
}
// ---------- census
function census(){
 hd('Counting a whole nation','c1',BLUE,90);yr('1880','c1',0,RED,1650,230);
 at(560,920,1,()=>{for(let i=0;i<6;i++)at(-200+i*110,0,P(S('c1','government')-.2+i*.15),()=>person(0,0,.55,[BLUE,RED,TEAL,GOLD,'#7A4FC9','#C95D8A'][i],0))});
 cal(1400,470,P(S('c1','ten years')-.2));
 const y=Math.min(7,Math.max(0,(T-S('c1','seven'))*1.5));tx(y>0?'7 years by hand':'',1400,800,84,{al:'center',col:RED,k:1});
 if(T>S('c1','about seven'))for(let i=0;i<7;i++)sk(rr(1080+i*68,880,56,40,6),{closed:1,fill:i<y?RED:GREY,seed:4350+i,w:4});
 robot(1700,1050,.5,'sad',-1);
}
const cal=(x,y,k)=>at(x,y,k,()=>{sk(rr(-140,-140,280,250,14),{closed:1,fill:WHITE,seed:4360,w:8});sk(rr(-140,-140,280,62,14),{closed:1,fill:RED,seed:4361,w:8});tx('10',0,10,110,{al:'center',col:INK})});
function hollerith(){
 hd('Herman Hollerith: holes for answers','c2',RED,84);
 card(460,470,2.3,[1,0,1,1,0,0,1,0]);tag('one person',460,720,P(S('c2','each person')),{bg:'#FFE08A',z:56,seed:4370});
 arrow(720,470,980,470,E(S('c2','machine'),.4),INK);
 pan(1340,470,560,420,P(S('c2','machine')),()=>{sk(rr(-210,-130,420,160,10),{closed:1,fill:DW,seed:4371});tx('counters',0,90,60,{al:'center',col:GREY});for(let i=0;i<4;i++){sk(rr(-180+i*95,-100,80,80,8),{closed:1,fill:WHITE,seed:4372+i,w:4});tx(String(Math.floor(T*(i+1)*1.3)%10),-140+i*95,-60,56,{al:'center',col:RED})}},'#F3E3C8',4376);
 if(T>S('c2','electric')-.2){for(let i=0;i<3;i++){const q=(T*1.2+i*.3)%1;sk([[1080,620],[1220,700]],{col:GOLD,w:8,al:.5+.5*Math.sin(q*6),seed:4380+i})}tag('a hole closes a circuit',1340,880,P(S('c2','electric')),{bg:'#FFF0A8',z:54,seed:4385})}
}
function cardsWork(){
 hd('Cards replace months of counting','c3',TEAL,84);
 pan(500,500,720,560,P(S('c3','machines')),()=>{tx('by hand',0,-200,64,{al:'center',col:GREY});for(let i=0;i<8;i++)sk(rr(-270+i*70,-130,56,56,6),{closed:1,fill:i<7?RED:GREY,seed:4390+i,w:4});tx('years',0,0,90,{al:'center',col:RED});tx('1880',0,150,80,{al:'center',col:GREY})},WHITE,4400);
 pan(1420,500,720,560,P(S('c3','census')),()=>{tx('with cards',0,-200,64,{al:'center',col:GREY});tx('weeks',0,0,120,{al:'center',col:TEAL});tx('1890',0,150,80,{al:'center',col:GREY})},'#E2F5EC',4401);
 arrow(860,500,1060,500,E(S('c3','weeks')-.6,.4),INK);
 tx('first totals',1420,900,56,{al:'center',col:BLUE,k:P(S('c3','first'))});
}
function howCard(){
 hd('How one card works','c3b',BLUE,92);
 const P1=[1,0],P2=[0,1];card(480,520,2.6,[1,0,0,0,0,0,0,0]);
 const set=[['place 1','hole: city  |  none: village',90],['place 2','hole: a child',90]];
 tag('place 1: city or village',1380,330,P(S('c3b','first')||S('c3b','hole')),{bg:'#FFE08A',z:54,seed:4410});
 tag('place 2: child?',1380,520,P(S('c3b','second')),{bg:'#AFC6FF',z:54,seed:4411});
 tx('holes = answers',1380,780,84,{al:'center',col:RED,k:P(S('c3b','no hole'))});robot(1650,1040,.6,'think',-1);
}
function howCard2(){
 hd('Holes close circuits','c3c',RED,92);
 card(420,420,1.8,[1,0,1,1,0,0,1,0]);
 for(let i=0;i<4;i++){const x=240+i*130,dn=T>S('c3c','touch')+.3;sk([[x,dn?600:560],[x,720]],{w:8,col:GREY,seed:4420+i});sk([[x-50,720],[x+50,720],[x+40,790],[x-40,790]],{closed:1,fill:'#C9CFDC',seed:4425+i,w:5})}
 tx('liquid metal cups',460,870,54,{al:'center',col:GREY,k:P(S('c3c','cup'))});
 const n=Math.min(9,Math.floor(Math.max(0,T-S('c3c','counter'))*1.5));pan(1420,480,560,400,P(S('c3c','adds')),()=>{tx('counter',0,-130,60,{al:'center',col:GREY});tx(String(n),0,20,220,{al:'center',col:RED})},WHITE,4430);
 tx('thousands of cards later: the totals',1420,880,50,{al:'center',col:BLUE,k:P(S('c3c','Thousands'))});
}
function cardsTwo(){
 hd('Punched cards: two jobs','c4',INK,92);
 pan(500,500,620,480,P(S('c4','loom')),()=>{card(0,-30,1.3,[1,0,1,1,0,0,1,0]);tx('a loom pattern',0,160,60,{al:'center',col:BLUE})},WHITE,4440);
 pan(1420,500,620,480,P(S('c4','person')),()=>{card(0,-30,1.3,[0,1,0,0,1,1,0,1]);tx("a person's data",0,160,60,{al:'center',col:RED})},WHITE,4441);
 tag('+ electricity',960,420,P(S('c4','Electricity')),{bg:GOLD,z:56,seed:4442});tx('data in holes does many jobs',960,930,64,{al:'center',col:TEAL,k:P(S('c4','same'))});
}
// ---------- Turing & Zuse
function turA(){
 hd('Alan Turing asks a strange question','t1',BLUE,84);yr('1930s','t1',0,RED,1650,230);
 pan(520,560,720,540,P(S('t1','simple rules')),()=>{tx('simple rules',0,-200,70,{al:'center',col:BLUE});sk([[-180,-100],[180,-100]],{w:8,seed:4450});tx('can work out',0,-20,60,{al:'center',col:TEAL});tx('?',0,160,200,{al:'center',col:RED})},WHITE,4451);
 pan(1400,560,720,540,P(S('t1','never')-.1),()=>{tx('can never',0,-200,70,{al:'center',col:RED});sk([[-180,-100],[180,-100]],{w:8,seed:4452});tx('work out',0,-20,60,{al:'center',col:GREY});tx('?',0,160,200,{al:'center',col:RED})},WHITE,4453);
 robot(960,1040,.6,'think',0);
}
function turB(){
 hd('Turing machine, 1936','t2',RED,94);
 const pos=Math.max(0,(T-S('t2','reads'))*1.0);tape(960,450,1.5,pos);
 pan(960,830,980,300,P(S('t2','table')-.1),()=>{tx('small table of rules',0,-100,56,{al:'center',col:GREY});[['see 0 → write 1, move right'],['see 1 → write 0, move left']].forEach(([s],i)=>tx(s,0,-10+i*70,54,{al:'center',col:i?TEAL:BLUE}))},'#FFFDF5',4460);
 tag('an imaginary machine',360,240,P(S('t2','imaginary')),{bg:'#CFBFF5',z:50,seed:4461});
}
function turC(){
 hd('One machine, many jobs','t3',TEAL,96);
 pan(960,430,760,360,P(S('t3','one machine')),()=>{at(0,0,2,()=>tape(0,0,.55,T))},WHITE,4470);
 ['music','maps','games','homework'].forEach((s,i)=>tag(s,340+i*414,830,P(S('t3','many')+.3+i*.4),{bg:['#FFB9AA','#8ED6C9','#FFE08A','#AFC6FF'][i],z:56,seed:4471+i}));
 tx('chosen by instructions',960,980,66,{al:'center',col:RED,k:P(S('t3','chosen'))});
}
function zuse(){
 hd('Konrad Zuse, Berlin, 1941','t4',BLUE,84);yr('Z3','t4','Z3',RED,1650,230);
 for(let i=0;i<8;i++)relay(280+(i%4)*240,560+Math.floor(i/4)*260,1.7*P(S('t4','switches')-1.6+i*.2));
 tag('first working programmable',1440,480,P(S('t4','first working')),{bg:GOLD,z:50,seed:4480});tag('fully automatic, digital',1440,640,P(S('t4','fully')),{bg:'#8ED6C9',z:50,seed:4481});
 tag('parents\' living room',1440,820,P(S('t4','living')),{bg:'#FFE08A',z:50,seed:4482});
}
function relays(){
 hd('A relay: a switch with a magnet','t5',RED,80);
 relay(480,560,4.2);
 tx('click',1150,340,110,{col:RED,al:'center',k:Math.sin(T*9+480)>0?1:.7});
 tag('works, but slow',1250,560,P(S('t5','slow')),{bg:'#FFB9AA',z:60,seed:4490});
 tx('click click click click',1250,770,70,{al:'center',col:GREY,k:P(S('t5','rain')-.3)});tag('need: no moving parts',1250,960,P(S('t5','no moving')),{bg:'#AFC6FF',z:56,seed:4491});
}
// ---------- war and giants
function war(){
 hd('Two big problems in the war','e1',RED,88);
 pan(520,520,640,520,P(S('e1','firing')-.3),()=>{sk([[-200,120],[0,-140],[200,120]],{w:9,col:RED,seed:4500});sk(el(0,-150,12),{closed:1,fill:INK,seed:4501,w:4});tx('firing tables',0,190,58,{al:'center',col:BLUE});tx('where will it land?',0,-200,44,{al:'center',col:GREY})},WHITE,4502);
 pan(1400,520,640,520,P(S('e1','secret')-.3),()=>{sk(rr(-100,-70,200,140,8),{closed:1,fill:'#E8E0CF',seed:4503,w:7});sk([[-100,-70],[0,10],[100,-70]],{w:6,seed:4504});tx('X Q Z R',0,190,66,{al:'center',col:RED});tx('secret messages',0,-200,54,{al:'center',col:BLUE})},WHITE,4505);
}
function colossus(){
 hd('Colossus, 1943-44','e2',BLUE,96);
 for(let r=0;r<2;r++)for(let c=0;c<5;c++)tube(250+c*150,460+r*340,.95*P(S('e2','electronic')-.6+(r*5+c)*.12),1);
 tag('Bletchley Park',1420,300,P(S('e2','Bletchley')),{bg:'#CFBFF5',z:56,seed:4510});tag('vacuum tubes help read codes',1420,480,P(S('e2','vacuum')),{bg:'#FFE08A',z:46,seed:4511});
 tag('kept secret for 30 years',1420,700,P(S('e2','secret')),{bg:'#FFB9AA',z:56,seed:4512});
}
function eniac(){
 hd('ENIAC, 1945 to 1946','e3',RED,94);
 for(let i=0;i<5;i++)rack(250+i*180,880,1.3*P(S('e3','built')-.4+i*.15));
 pan(1480,480,720,520,P(S('e3','Pennsylvania')),()=>{tx('made to work out',0,-130,58,{al:'center',col:GREY});sk([[-200,80],[0,-60],[200,80]],{w:9,col:RED,seed:4520});tx('paths of shells',0,170,62,{al:'center',col:BLUE})},WHITE,4521);
 tag('finished 1945',900,300,P(S('e3','finished')),{bg:'#FFE08A',z:56,seed:4522});tag('shown 1946',900,450,P(S('e3','shown')),{bg:'#AFC6FF',z:56,seed:4523});
}
function eniacBig(){
 hd('ENIAC was enormous','e4',INK,96);
 const nums=[['18 000','vacuum tubes',RED,'eighteen'],['30 tons','heavy',BLUE,'thirty'],['5 000','additions a second',TEAL,'five thousand']];
 nums.forEach(([n,s,c,w],i)=>{const x=340+i*620;pan(x,520,540,480,P(S('e4',w)-.3),()=>{tx(n,0,-50,110,{al:'center',col:c});tx(s,0,110,50,{al:'center',col:GREY})},WHITE,4530+i)});
 tx('filled a whole room',960,930,76,{al:'center',col:INK,k:P(S('e4','room')-.2)});robot(1700,1050,.5,'happy',-1);
}
function eniacSet(){
 hd('Fast, but slow to change','e5',RED,92);
 pan(560,520,760,520,P(S('e5','faster')-.3),()=>{tx('5 000 a second',0,-90,92,{al:'center',col:TEAL});tx('far faster than any machine before',0,40,48,{al:'center',col:GREY});person(0,260,.7)},WHITE,4540);
 pan(1440,520,760,520,P(S('e5','new job')-.3),()=>{tx('a new job =',0,-190,64,{al:'center',col:RED});for(let i=0;i<4;i++){sk([[-160+i*80,-80],[-80+((i*3)%4)*70,80]],{w:10,col:[RED,BLUE,GOLD,TEAL][i],seed:4541+i});sk(el(-160+i*80,-80,14),{closed:1,fill:INK,seed:4550+i,w:3})}tx('cables and switches by hand',0,160,46,{al:'center',col:GREY})},WHITE,4546);
 tag('days of work',1440,880,P(S('e5','days')),{bg:'#FFB9AA',z:60,seed:4547});
}
function stored(){
 hd('What if instructions live in memory?','e6',BLUE,80);
 pan(960,500,1200,470,P(S('e6','same memory')),()=>{tx('MEMORY',0,-190,64,{al:'center',col:GREY});for(let i=0;i<8;i++){sk(rr(-540+i*135,-110,115,115,8),{closed:1,fill:i<4?'#FFE08A':'#AFC6FF',seed:4560+i,w:5});tx(i<4?'do':String(i*7),-482+i*135,-52,44,{al:'center'})}tx('instructions',-270,110,56,{al:'center',col:'#B98B00'});tx('numbers',270,110,56,{al:'center',col:BLUE})},WHITE,4570);
 tx('new job = load new numbers',960,900,84,{al:'center',col:RED,k:P(S('e6','changing')-.3)});
}
function baby(){
 hd('The Baby, Manchester','e7',RED,96);yr('21 June 1948','e7','June',RED,960,230);
 rack(400,900,1.8);rack(620,900,1.8);
 pan(1370,520,620,440,P(S('e7','first stored')),()=>{tx('first stored program',0,-120,60,{al:'center',col:BLUE});tx('in history',0,-40,66,{al:'center',col:TEAL});tx('nickname: the Baby',0,120,56,{al:'center',col:RED})},WHITE,4580);
}
function design(){
 hd('Instructions are data','e8',TEAL,98);
 const f=[['load',BLUE],['change',RED],['save',GOLD]];
 f.forEach(([s,c],i)=>{tag(s,460+i*500,420,P(S('e8',s)),{bg:c,col:i==2?INK:WHITE,z:84,seed:4590+i})});
 tx('like any other data',960,640,90,{al:'center',col:INK,k:P(S('e8','just like')-.2)});
 tx('the design we still use',960,830,74,{al:'center',col:RED,k:P(S('e8','still')-.2)});tx('70+ years later',960,960,60,{al:'center',col:GREY,k:P(S('e8','seventy'))});
}
// ---------- transistor
function tubeA(){
 hd('The vacuum tube','v1',BLUE,96);tube(520,880,3.2*P(.3),1);
 tag('big',1300,300,P(S('v1','big')),{bg:'#AFC6FF',z:70,seed:4600});tag('uses a lot of power',1300,480,P(S('v1','power')),{bg:'#FFE08A',z:62,seed:4601});tag('makes heat',1300,660,P(S('v1','heat')),{bg:'#FFB9AA',z:70,seed:4602});
 tx('a glowing wire in glass',1300,880,56,{al:'center',col:GREY,k:P(S('v1','glowing')-.3)});
}
function tubeB(){
 hd('Tubes burn out','v2',RED,96);
 for(let i=0;i<12;i++){const dead=(i==4||i==9)&&T>S('v2','burn out');tube(200+(i%6)*250,500+Math.floor(i/6)*390,.85,!dead)}
 person(1720,1040,1.0,BLUE,0);tag('a box of spare tubes',1500,300,P(S('v2','spare')),{bg:'#FFE08A',z:52,seed:4610});tx('18 000 of them',960,1040,56,{al:'center',col:RED,k:P(S('v2','eighteen'))});
}
function trA(){
 hd('December 1947','v3',BLUE,110);
 pan(520,560,600,560,P(S('v3','first working')),()=>{at(0,0,3,()=>trans(0,30,1))},WHITE,4620);
 tag('New Jersey',1300,340,P(S('v3','New Jersey')),{bg:'#CFBFF5',z:70,seed:4621});tx('3 scientists',1300,560,100,{al:'center',col:RED,k:P(S('v3','Three'))});
 for(let i=0;i<3;i++)person(1160+i*150,960,.75,[BLUE,RED,TEAL][i],0);
}
function trB(){
 hd('The transistor: a tiny switch','v4',RED,92);
 at(470,600,2.6,()=>trans(0,0,1));
 pan(1320,400,700,230,P(S('v4','small')),()=>{tx('small signal',-150,-20,54,{al:'center',col:BLUE});arrow(-20,-20,120,-20,E(S('v4','decides'),.4),RED,4630);tx('current',230,-20,48,{al:'center',col:TEAL})},'#FFFDF5',4631);
 tag('no moving parts',1320,690,P(S('v4','moving parts')),{bg:'#8ED6C9',z:60,seed:4632});tag('no glowing wire',1320,840,P(S('v4','glowing')),{bg:'#FFE08A',z:60,seed:4633});tag('a semiconductor',1320,990,P(S('v4','semiconductor')),{bg:'#CFBFF5',z:60,seed:4634});
}
function sw(){
 hd('Everything is switches','v4b',BLUE,96);
 for(let i=0;i<8;i++){const on=(Math.floor(T*1.5+i*1.7)%3)>0;const x=230+i*210;sk(rr(x-50,460,100,180,30),{closed:1,fill:on?'#8ED6C9':'#D8D2C8',seed:4640+i,w:7});sk(el(x,on?510:590,34),{closed:1,fill:WHITE,seed:4650+i,w:6});tx(on?'on':'off',x,720,44,{al:'center',col:on?TEAL:GREY})}
 tx('two states: on and off',960,260,90,{al:'center',col:RED,k:P(S('v4b','two states')-.2)});tx('patterns of on and off build everything',960,900,64,{al:'center',col:INK,k:P(S('v4b','patterns')-.2)});
}
function trC(){
 hd('Tube versus transistor','v5',INK,92);
 const rows=[['size','big','tiny'],['power','a lot','little'],['heat','hot','cool'],['lifetime','burns out','lasts']];
 pan(400,520,540,620,P(S('v5','Compared')),()=>{tube(0,230,1.6,1)},WHITE,4660);pan(1520,520,540,620,P(S('v5','Compared')+.2),()=>{at(0,0,3.6,()=>trans(0,30,1))},WHITE,4661);
 rows.forEach(([a,b,c],i)=>{const t=S('v5',['smaller','less power','cooler','longer'][i]);tx(a,960,340+i*140,60,{al:'center',col:GREY,k:P(t)});tx(b,960,400+i*140,44,{al:'center',col:RED,k:P(t)})});
 tag('late 1950s: transistor computers',960,1020,P(S('v5','late')),{bg:GOLD,z:50,seed:4662});
}
// ---------- chip
function wire(){
 hd('Wiring by hand','s1',RED,96);
 for(let i=0;i<10;i++){const x=260+(i%5)*340,y=420+Math.floor(i/5)*300;trans(x,y,1.1*P(S('s1','thousands')-.4+i*.1))}
 for(let i=0;i<14;i++)sk([[260+(i%5)*340,470+(i%2)*300],[260+((i*3+1)%5)*340,470+(1-i%2)*300]],{w:6,col:[RED,BLUE,TEAL,GOLD][i%4],seed:4670+i,pr:E(S('s1','wired')+i*.15,.4)});
 tag('every wire: a chance for a mistake',960,1000,P(S('s1','chance')),{bg:'#FFB9AA',z:54,seed:4671});
}
function kilby(){
 hd('Jack Kilby and Robert Noyce','s2',BLUE,84);yr('late 1950s','s2','late',RED,960,200);
 pan(960,660,900,560,P(S('s2','single')-.3),()=>{sk(rr(-200,-200,400,400,16),{closed:1,fill:'#3E67F0',seed:4680,w:8});for(let i=0;i<6;i++){sk([[-170+i*68,-170],[-170+i*68,170]],{w:4,col:'#BFD3FA',seed:4681+i});sk([[-170,-170+i*68],[170,-170+i*68]],{w:4,col:'#BFD3FA',seed:4690+i})}tx('many parts, one piece',0,260,50,{al:'center',col:GREY})},WHITE,4700);
 tag('working separately',420,330,P(S('s2','separately')),{bg:'#CFBFF5',z:48,seed:4701});
}
function print(){
 hd('Print it, do not copy it','s3',TEAL,96);
 pan(480,560,600,600,P(S('s3','whole')-.3),()=>{at(0,0,2,()=>bigchip(0,0,.9))},WHITE,4710);
 tx('integrated circuit = chip',1320,360,70,{al:'center',col:RED,k:P(S('s3','integrated')-.3)});
 tag('whole circuit at once',1320,540,P(S('s3','once')),{bg:'#8ED6C9',z:58,seed:4711});
 pan(1320,800,500,200,P(S('s3','printing')),()=>{for(let i=0;i<5;i++)sk(rr(-210+i*85,-50,66,100,6),{closed:1,fill:['#FFE08A','#AFC6FF','#FFB9AA','#8ED6C9','#CFBFF5'][i],seed:4712+i,w:4});tx('page',0,-80,42,{al:'center',col:GREY,a:0})},WHITE,4717);
}
function cheap(){
 hd('Print one, print thousands','s4',BLUE,92);
 for(let i=0;i<10;i++)bigchip(260+(i%5)*345,430+Math.floor(i/5)*300,.9*P(S('s4','thousands')-1.2+i*.2));
 tx('small',420,1000,80,{al:'center',col:RED,k:P(S('s4','small')-.1)});tx('cheap',960,1000,80,{al:'center',col:BLUE,k:P(S('s4','cheap')-.1)});tx('price dropping',1500,1000,80,{al:'center',col:TEAL,k:P(S('s4','dropping')-.1)});
}
// ---------- micro
function micro(){
 hd('The microprocessor, 1971','u1',RED,92);
 pan(500,560,560,600,P(S('u1','whole')-.3),()=>{tx('processing part',0,-240,50,{al:'center',col:BLUE});at(0,20,2,()=>bigchip(0,0,.9))},WHITE,4720);
 arrow(860,560,1060,560,E(S('u1','one single')-.4,.4),RED);
 pan(1400,560,560,600,P(S('u1','one single')),()=>{at(0,30,1.9,()=>bigchip(0,0,.9));tx('one chip',0,-260,60,{al:'center',col:RED})},WHITE,4721);
}
function fourk(){
 hd('The first one','u2',BLUE,100);
 tx('2 300',600,420,230,{al:'center',col:RED,k:P(S('u2','twenty-three')-.2)});tx('transistors',600,590,90,{al:'center',col:BLUE,k:P(S('u2','twenty-three'))});
 pan(1380,380,520,330,P(S('u2','calculator')-.2),()=>{sk(rr(-110,-140,220,280,18),{closed:1,fill:'#E8E0CF',seed:4730,w:8});sk(rr(-84,-118,168,60,6),{closed:1,fill:'#BFE3FF',seed:4731,w:4});for(let r=0;r<3;r++)for(let c=0;c<3;c++)sk(el(-50+c*50,-10+r*46,16),{closed:1,fill:WHITE,seed:4732+r*3+c,w:4})},WHITE,4741);
 tx('a brain the size of a fingernail',960,900,70,{al:'center',col:TEAL,k:P(S('u2','fingernail')-.3)});
}
function small(){
 hd('No room needed','u3',TEAL,96);
 const a=P(S('u3','room')-.2);rack(300,800,1.4*a);rack(480,800,1.4*a);
 if(T>S('u3','need')){sk([[170,470],[650,830]],{col:RED,w:18,seed:4750});sk([[650,470],[170,830]],{col:RED,w:18,seed:4751})}
 ['thinking chip','memory chip','a few parts'].forEach((s,i)=>{const x=1020+i*290,t=S('u3',['chip for thinking','memory','few'][i]);at(x,560,P(t-.1),()=>{at(0,0,1.5,()=>bigchip(0,0,.6));tx(s,0,150,44,{al:'center',col:i==1?BLUE:i?GREY:RED})})});
}
// ---------- Moore
function moore(){
 hd("Moore's law",'k1',RED,110);yr('1965','k1','sixty',BLUE,1650,230);
 const n=6;for(let i=0;i<n;i++){const t=S('k1','doubling')+i*.5,s=Math.pow(1.5,i);const k=P(t-.2);at(260+i*270,900,k,()=>{sk(rr(-50*s*.5-15,-60*s,100*s*.5+30,60*s,6),{closed:1,fill:['#FFE08A','#AFC6FF','#FFB9AA','#8ED6C9','#CFBFF5','#FFD6D0'][i],seed:4760+i,w:5});tx('x2',0,-70*s-30,48,{al:'center',col:RED})})}
 tx('parts on a chip keep doubling',960,300,72,{al:'center',col:INK,k:P(S('k1','doubling')-.1)});tag('about every two years',960,470,P(S('k1','two years')),{bg:GOLD,z:64,seed:4770});
}
function notLaw(){
 hd('Not a law of nature','k2',BLUE,96);
 pan(540,560,720,520,P(S('k2','trend')-.2),()=>{tx('a trend',0,-150,90,{al:'center',col:RED});tx('kept alive by hard work',0,0,56,{al:'center',col:GREY});person(0,230,.6,TEAL);person(-150,230,.6,BLUE);person(150,230,.6,GOLD)},WHITE,4780);
 pan(1420,560,720,520,P(S('k2','test')-.2),()=>{tx('test it',0,-150,90,{al:'center',col:BLUE});tx('chip from 1971',0,0,64,{al:'center',col:INK});tx('real numbers',0,110,64,{al:'center',col:TEAL})},'#E2F5EC',4781);
}
function mooreMath(){
 hd('2 300 x doubling, 25 times','k3',INK,90);
 tx('2 300',430,340,150,{al:'center',col:BLUE,k:P(S('k3','Start')-.1)});tx('50 years / 2 = 25 doublings',1240,340,64,{al:'center',col:RED,k:P(S('k3','Fifty')-.1)});
 pan(960,720,1300,340,P(S('k3','code')-.2),()=>{tx('print(2300 * 2**25)',0,-60,84,{al:'center',col:TEAL,f:'Shan',wt:700});tx('77 175 193 600',0,80,110,{al:'center',col:RED,k:P(S('k3','seventy-seven')-.3)})},'#1F1B33',4790);
 tx('about 77 billion',960,1000,76,{al:'center',col:GOLD,k:P(S('k3','seventy-seven')-.1)});
}
function mooreCheck(){
 hd('Real chips today: tens of billions','k4',TEAL,84);
 pan(540,520,620,440,P(S('k4','Real')-.2),()=>{tx('trend: 77 billion',0,-80,64,{al:'center',col:BLUE});tx('real: tens of billions',0,40,64,{al:'center',col:RED});tx('close match',0,150,64,{al:'center',col:TEAL})},WHITE,4800);
 at(1400,560,P(S('k4','fingernail')-.1),()=>{at(0,0,2.4,()=>bigchip(0,0,.8));tx('thousands -> billions',0,230,58,{al:'center',col:RED})});
 tx('same idea: doubling again and again',960,960,66,{al:'center',col:INK,k:P(S('k4','doubling')-.2)});
}
function fold(){
 hd('Doubling surprises us','k5',RED,96);
 for(let i=0;i<8;i++){const n=i+1,hgt=Math.pow(1.85,i)*6;sk(rr(120+i*150,900-hgt,110,hgt,4),{closed:1,fill:'#FFFDF5',seed:4810+i,w:5});tx(String(n),175+i*150,940,44,{al:'center',col:GREY,k:P(S('k5','Fold')+i*.3)})}
 tx('42 folds of paper',1300,300,64,{al:'center',col:BLUE,k:P(S('k5','forty-two')-.1)});tx('more than 400 000 km',1300,410,64,{al:'center',col:RED,k:P(S('k5','four hundred')-.1)});
 if(T>S('k5','Moon')-.2){at(1640,760,P(S('k5','Moon')-.2),()=>{sk(el(0,0,120),{closed:1,fill:'#E8E0D0',seed:4820,w:7});sk(el(-40,-30,24),{closed:1,fill:'#CFC8BA',seed:4821,w:4});sk(el(40,30,18),{closed:1,fill:'#CFC8BA',seed:4822,w:4});tx('Moon',0,170,50,{al:'center',col:GREY})})}
}
// ---------- PC
function hobby(){
 hd('A computer for one person','w1',BLUE,92);yr('1970s','w1','nineteen seventies',RED,1650,230);
 oldpc(560,860,2.3,()=>{tx('> _',0,0,80,{al:'center',col:'#7CFFD6',k:Math.sin(T*5)>0?1:.5,f:'Shan'})});
 tag('home-built kits',1400,420,P(S('w1','kits')),{bg:'#FFE08A',z:60,seed:4830});tag('late 70s: on sale',1400,600,P(S('w1','ready-made')),{bg:'#AFC6FF',z:60,seed:4831});
 tag('1980s: everywhere',1400,780,P(S('w1','eighties')),{bg:'#8ED6C9',z:60,seed:4832});
}
function pcUse(){
 hd('Games, letters, accounts','w2',TEAL,92);
 [['games',icoGame2],['letters',()=>{sk(rr(-50,-62,100,124,6),{closed:1,fill:WHITE,seed:4840,w:6});for(let i=0;i<4;i++)sk([[-32,-34+i*26],[32,-34+i*26]],{w:5,seed:4841+i})}],['accounts',()=>{tx('12+5',0,-20,56,{al:'center',col:BLUE});tx('=17',0,40,56,{al:'center',col:RED})}]].forEach(([n,f],i)=>{const x=330+i*310;pan(x,420,260,300,P(S('w2',['games','letters','accounts'][i])),()=>{at(0,-30,1.2,f);tx(n,0,100,44,{al:'center',col:GREY})},WHITE,4850+i)});
 pan(1380,520,620,500,P(S('w2','mouse')-.6),()=>{sk(rr(-200,-190,400,290,14),{closed:1,fill:'#BFD3FA',seed:4860,w:7});for(let i=0;i<3;i++)sk(rr(-150+i*110,-140,80,80,10),{closed:1,fill:[GOLD,RED,TEAL][i],seed:4861+i,w:5});at(60+Math.sin(T*2)*40,-10,1,()=>sk([[0,0],[0,60],[16,44],[34,80],[48,72],[30,38],[54,34]],{closed:1,fill:WHITE,seed:4865,w:5}));tx('point with a mouse',0,160,48,{al:'center',col:RED})},WHITE,4866);
}
const icoGame2=()=>{sk(rr(-105,-52,210,110,50),{closed:1,fill:TEAL,seed:4870});sk([[-82,2],[-34,2]],{w:14,col:WHITE,seed:4871});sk([[-58,-22],[-58,26]],{w:14,col:WHITE,seed:4872});sk(el(42,14,14),{closed:1,fill:GOLD,seed:4873,w:4});sk(el(74,-12,14),{closed:1,fill:RED,seed:4874,w:4})};
function cyc(){
 hd('Cheaper -> more users -> more programs','w2b',INK,74);
 const a=[['cheaper',RED],['more people',BLUE],['more programs',TEAL],['more reasons to buy',GOLD]];
 a.forEach(([s,c],i)=>{const ang=-1.57+i*1.57,x=960+Math.cos(ang)*330,y=600+Math.sin(ang)*250;const t=S('w2b',['cheaper','More people','more programs','buy'][i]);tag(s,x,y,P(t-.1),{bg:c,col:i==3?INK:WHITE,z:56,seed:4880+i})});
 for(let i=0;i<4;i++){const a1=-1.57+i*1.57+.5,a2=a1+.6;arrow(960+Math.cos(a1)*230,600+Math.sin(a1)*175,960+Math.cos(a2)*230,600+Math.sin(a2)*175,E(S('w2b','Each')+2+i*.7,.4),GREY,4890+i)}
 robot(960,830,.5,'happy',0);
}
function desk(){
 hd('From companies to kitchen tables','w3',BLUE,84);
 pan(500,470,640,460,P(S('w3','Before')),()=>{tx('Before',0,-170,60,{al:'center',col:GREY});for(const [x,y,s] of[[-200,40,'company'],[0,40,'university'],[200,40,'government']]){sk(rr(x-80,y-110,160,180,8),{closed:1,fill:'#DDD6CC',seed:4900+x,w:5});tx(s,x,y+110,42,{al:'center',col:INK,wt:700})}},WHITE,4901);
 pan(1420,470,640,460,P(S('w3','Now')),()=>{tx('Now',0,-170,60,{al:'center',col:TEAL});at(-130,40,1,()=>oldpc(0,80,.6,()=>{}));sk(rr(10,50,220,14,4),{closed:1,fill:WOOD,seed:4902,w:5});tx('kitchen table',90,130,42,{al:'center'})},'#E2F5EC',4903);
 arrow(840,470,1080,470,E(S('w3','Now')-.2,.4),RED);
}
// ---------- network
function arpa(){
 hd('Joining computers together','n1',BLUE,88);yr('Oct 1969','n1','October',RED,1650,230);
 const A=[420,620],Bp=[1500,620];at(A[0],A[1]+100,1,()=>oldpc(0,0,1.1,()=>{}));at(Bp[0],Bp[1]+100,1,()=>oldpc(0,0,1.1,()=>{}));
 tx('California',420,880,56,{al:'center',col:GREY});tx('another lab',1500,880,56,{al:'center',col:GREY,k:P(S('n1','California'))});
 const q=E(S('n1','sent')-.2,2.2);sk([[560,600],[1360,600]],{w:7,col:GREY,seed:4910,pr:E(S('n1','network')-1,1)});
 if(q>0&&q<1)at(lerp(560,1360,q),560,1,()=>{sk(rr(-30,-22,60,44,6),{closed:1,fill:GOLD,seed:4911,w:5})});tag('ARPANET',960,380,P(S('n1','ARPANET')),{bg:'#CFBFF5',z:70,seed:4912});
}
function lo(){
 hd('The first message','n2',RED,96);
 if(T<S('n2','crashed')-.4)tx('LOGIN',960,400,220,{al:'center',col:GREY,k:P(S('n2','word')-.1)});
 else tx('LO',960,400,220,{al:'center',col:RED,k:1})
 tag('system crashed',960,680,P(S('n2','crashed')),{bg:'#FFB9AA',z:80,seed:4920});tx('Lo.',960,880,130,{al:'center',col:BLUE,k:P(S('n2','Lo.')-.1)});
}
function inet(){
 hd('Networks agree on rules','n3',TEAL,92);
 const N=[[300,450],[600,700],[850,400],[1100,760],[1350,470],[1600,720],[1000,560],[500,960],[1500,980]];
 N.forEach(([x,y],i)=>at(x,y,P(S('n3','more')+i*.2-.5),()=>{sk(el(0,0,40),{closed:1,fill:['#FFE08A','#AFC6FF','#FFB9AA','#8ED6C9','#CFBFF5'][i%5],seed:4930+i,w:6})}));
 [[0,1],[1,2],[2,6],[6,3],[3,4],[4,5],[1,7],[5,8],[6,4],[0,2]].forEach(([a,b],i)=>sk([N[a],N[b]],{w:6,col:GREY,seed:4940+i,pr:E(S('n3','more')+i*.35,.5)}));
 tag('common rules',960,215,P(S('n3','rules')),{bg:GOLD,z:64,seed:4950});tx('internet = network of networks',960,1030,64,{al:'center',col:RED,k:P(S('n3','Together')-.2)});
}
function web(){
 hd('The World Wide Web','n4',BLUE,96);yr('1989-1991','n4','around',RED,1650,230);
 for(let i=0;i<4;i++){const x=340+(i%2)*460,y=420+Math.floor(i/2)*330;pan(x,y,380,250,P(S('n4','pages')-.4+i*.3),()=>{tx('page '+(i+1),0,-60,56,{al:'center',col:BLUE});sk([[-130,0],[130,0]],{w:7,seed:4960+i});sk([[-130,50],[60,50]],{w:7,seed:4965+i})},WHITE,4970+i)}
 [[340,420,800,420],[340,420,340,750],[800,420,800,750],[800,750,340,750]].forEach(([a,b,c,d],i)=>arrow(a+(c>a?190:0),b+(d>b?125:0)-(d>b?0:0),c-(c>a?190:0),d-(d>b?125:0),E(S('n4','link')+i*.2,.4),TEAL,4980+i));
 tag('Switzerland',1480,400,P(S('n4','Switzerland')),{bg:'#CFBFF5',z:60,seed:4990});tx('pages that link',1480,620,66,{al:'center',col:RED,k:P(S('n4','pages that link'))});
}
function roadWeb(){
 hd('Internet is not the web','n5',RED,96);
 pan(500,520,640,520,P(S('n5','internet')-.2),()=>{sk([[-250,60],[250,60]],{w:40,col:GREY,seed:5000});sk([[-250,60],[250,60]],{w:4,col:WHITE,seed:5001});tx('the internet',0,-140,64,{al:'center',col:BLUE});tx('the road',0,180,56,{al:'center',col:GREY})},WHITE,5002);
 pan(1420,520,640,520,P(S('n5','web')-.2),()=>{at(-80,60,1,()=>{sk(rr(-60,-50,120,90,6),{closed:1,fill:'#AFC6FF',seed:5003,w:6});sk([[-110,-50],[-130,60]],{w:0})});sk(rr(-80,0,160,110,8),{closed:1,fill:'#FFE08A',seed:5004,w:6});tx('the web',0,-140,64,{al:'center',col:RED});tx('travels on it',0,180,56,{al:'center',col:GREY})},WHITE,5005);
 tag('later level: the details',960,1000,P(S('n5','later')),{bg:'#CFBFF5',z:52,seed:5006});
}
// ---------- phone
function tiny(){
 hd('A whole computer in your hand','f1',BLUE,90);
 phone(560,980,2.3,()=>{tx('12:00',0,-230,56,{al:'center',col:INK});for(let i=0;i<4;i++)sk(rr(-58+(i%2)*60,-180+Math.floor(i/2)*60+60,50,50,10),{closed:1,fill:[RED,GOLD,TEAL,BLUE][i],seed:5010+i,w:3})});
 ['touchscreen','cameras','a radio','a battery for a day'].forEach((s,i)=>tag(s,1340,330+i*170,P(S('f1',['touchscreen','cameras','radio','battery'][i])),{bg:['#FFB9AA','#FFE08A','#AFC6FF','#8ED6C9'][i],z:62,seed:5020+i}));
}
function today(){
 hd('Billions of people carry one','f2',RED,90);
 const parts=[['a billion-part chip',()=>bigchip(0,0,.8)],['stored programs',()=>card(0,0,.8)],['a network',()=>{for(let i=0;i<3;i++)sk(el(-50+i*50,(i%2)*30-20,16),{closed:1,fill:GOLD,seed:5030+i,w:4});sk([[-50,-20],[0,10],[50,-20]],{w:5,seed:5034})}],['a screen',()=>phone(0,90,.4)]];
 parts.forEach(([s,f],i)=>{const x=260+i*470;pan(x,520,400,520,P(S('f2',['chip','stored','network','screen'][i])-.2),()=>{at(0,-60,1.5,f);tx(s,0,170,i?46:40,{al:'center',col:INK,wt:700,f:'Shan'})},WHITE,5040+i)});
 tx('all of today inside it',960,960,74,{al:'center',col:TEAL,k:P(S('f2','Everything')+1)});
}
function compare(){
 hd('Phone chip versus ENIAC','f3',BLUE,88);
 pan(500,520,640,560,P(S('f3','ENIAC')-.1),()=>{tx('ENIAC',0,-200,70,{al:'center',col:GREY});tx('5 000',0,-50,160,{al:'center',col:RED});tx('additions a second',0,80,54,{al:'center',col:INK});rack(-80,340,.5);rack(80,340,.5)},WHITE,5050);
 pan(1420,520,640,560,P(S('f3','modern')-.1),()=>{tx('Phone chip',0,-200,70,{al:'center',col:GREY});tx('3 000 000 000',0,-50,76,{al:'center',col:TEAL});tx('steps a second (say)',0,80,54,{al:'center',col:INK});phone(0,340,.4)},'#E2F5EC',5051);
 tx('?',960,520,200,{al:'center',col:GOLD,k:P(S('f3','Say')-.1)});
}
function divide(){
 hd('Three billion / five thousand','f4',RED,90);
 tx('3 000 000 000  /  5 000',960,340,120,{al:'center',col:BLUE,k:P(S('f4','Three')-.1)});
 tx('= 600 000',960,560,220,{al:'center',col:RED,k:P(S('f4','six hundred')-.2)});
 pan(500,880,560,180,P(S('f4','weighs')-.2),()=>{tx('ENIAC: about 30 tons',0,0,50,{al:'center',col:GREY})},WHITE,5060);pan(1400,880,560,180,P(S('f4','grams')-.3),()=>{tx('phone: about 200 g',0,0,50,{al:'center',col:TEAL})},'#E2F5EC',5061);
 tx('hundreds of thousands of times faster',960,720,56,{al:'center',col:INK,k:P(S('f4','hundreds'))});
}
function same(){
 hd('What changed, and what did not','f5',INK,88);
 pan(500,470,640,380,P(S('f5','speed')-.1),()=>{tx('changed',0,-130,64,{al:'center',col:RED});tx('speed · size · price',0,0,58,{al:'center',col:INK});tx('enormously',0,90,50,{al:'center',col:GREY})},WHITE,5070);
 pan(1420,470,640,380,P(S('f5','plan')-.1),()=>{tx('the same plan',0,-130,64,{al:'center',col:TEAL});tx('input · processing',0,0,54,{al:'center',col:INK});tx('output · storage',0,70,54,{al:'center',col:INK})},'#E2F5EC',5071);
 robot(960,1040,.6,'happy',0);tx('Lesson 2',960,780,50,{al:'center',col:GREY,a:E(S('f5','last lesson'),.3)});
}
// ---------- the whole line
function line(){
 hd('The whole story on one line','g1',INK,84);
 sk([[120,560],[1800,560]],{w:12,col:GREY,seed:5080,pr:E(S('g1','Thousands'),2.5)});
 const items=[['counting',()=>abacus(0,0,.38),'counting'],['1642',()=>wheel(0,0,50,7),'Sixteen'],['1804',()=>card(0,0,.55),'eighteen oh']];
 items.forEach(([s,f,w],i)=>{const x=340+i*620,k=P(S('g1',w)-.1);const up=i%2==0;at(x,560,k,()=>{sk([[0,0],[0,up?-90:90]],{w:5,col:GREY,seed:5090+i});at(0,up?-200:200,1.1,f);tx(s,0,up?-330:330,64,{al:'center',col:RED});});});
}
function line2(){
 hd('1837 ... 1946','g2',INK,84);
 sk([[120,560],[1800,560]],{w:12,col:GREY,seed:5100});
 [['1837','plan',()=>wheel(0,0,50,3)],['1936','idea',()=>tape(0,0,.4,T)],['1941-46','giants',()=>tube(0,50,.5)]].forEach(([s,n,f],i)=>{const x=340+i*620,w=['thirty-seven','thirty-six','forty-one'][i],k=P(S('g2',w)-.1),up=i%2==0;at(x,560,k,()=>{sk([[0,0],[0,up?-90:90]],{w:5,col:GREY,seed:5110+i});at(0,up?-200:200,1.1,f);tx(s,0,up?-330:330,64,{al:'center',col:RED});tx(n,0,up?-280:280,44,{al:'center',col:GREY})})});
}
function line3(){
 hd('1947 ... today','g3',INK,84);
 sk([[120,620],[1800,620]],{w:12,col:GREY,seed:5120});
 const a=[['1947','transistor',()=>trans(0,0,.9),'transistor'],['1948','stored',()=>tape(0,0,.3,T),'stored'],['late 50s','chip',()=>bigchip(0,0,.7),'chip'],['1969','network',()=>{sk([[-50,-20],[0,10],[50,-20]],{w:5,seed:5135});for(let i=0;i<3;i++)sk(el(-50+i*50,(i%2)*30-20,16),{closed:1,fill:GOLD,seed:5130+i,w:4})},'first network'],['1971','micro',()=>bigchip(0,0,.5),'microprocessor'],['then','PC · web · phone',()=>phone(0,70,.35),'Then']];
 a.forEach(([s,n,f,w],i)=>{const x=210+i*300,k=P(S('g3',w)-.1),up=i%2==0;at(x,620,k,()=>{sk([[0,0],[0,up?-80:80]],{w:5,col:GREY,seed:5140+i});at(0,up?-190:190,1,f);tx(s,0,up?-320:340,56,{al:'center',col:RED});tx(n,0,up?-270:390,42,{al:'center',col:GREY})})});
}
function chain(){
 hd('Each step fixed the last problem','g4',BLUE,84);
 const a=[['Slow?','use electricity',RED],['Too big and hot?','a transistor',BLUE],['Too much wiring?','print a chip',TEAL],['Too far apart?','join a network',GOLD]];
 a.forEach(([q,s,c],i)=>{const x=260+i*470,t=S('g4',['Slow','big','wiring','far'][i]);pan(x,460,420,400,P(t-.1),()=>{tx(q,0,-90,50,{al:'center',col:c});tx('→',0,0,70,{al:'center',col:GREY});tx(s,0,100,48,{al:'center',col:INK})},WHITE,5150+i)});
 robot(960,1050,.6,'happy',0);
}
// ---------- mistakes
function m1(){
 hd('Mistake 1: one inventor','x1',RED,92);
 pan(960,500,1200,460,P(S('x1','one person')),()=>{for(let i=0;i<6;i++)person(-450+i*180,160,1,[BLUE,RED,TEAL,GOLD,'#7A4FC9','#C95D8A'][i],0);tx('many people, many countries',0,-170,62,{al:'center',col:TEAL});tx('each added a piece',0,-100,50,{al:'center',col:GREY})},WHITE,5160);
 tx('even the order is argued about',960,900,64,{al:'center',col:BLUE,k:P(S('x1','argued'))});tx('x',960,250,1,{a:0});
}
function m2(){
 hd('Mistake 2: Babbage built the first','x2',RED,90);
 pan(520,520,640,500,P(S('x2','designed')-.2),()=>{tx('1837',0,-160,80,{al:'center',col:GREY});tx('designed',0,-50,90,{al:'center',col:BLUE});tx('never finished',0,60,64,{al:'center',col:RED});at(0,200,.6,()=>wheel(0,0,60,3))},WHITE,5170);
 pan(1420,520,640,500,P(S('x2','nineteen ninety')-.2),()=>{tx('1991',0,-160,80,{al:'center',col:GREY});tx('built from',0,-50,64,{al:'center',col:INK});tx('his drawings',0,20,64,{al:'center',col:INK});tx('and it worked',0,130,70,{al:'center',col:TEAL});tx('Science Museum, London',0,210,42,{al:'center',col:GREY})},'#E2F5EC',5171);
 tx('his plans were right',960,940,76,{al:'center',col:RED,k:P(S('x2','right'))});
}
function m2b(){
 hd('Mistake: new replaced old','x2b',RED,92);
 const a=[['a stored program',0],['switches',1],['one step at a time',2]];
 pan(960,480,1400,420,P(S('x2b','newest')-.1),()=>{tx('inside your phone',0,-150,64,{al:'center',col:BLUE});a.forEach(([s,i])=>tag(s,-470+i*470,0,P(S('x2b',['stored','switches','one step'][i])),{bg:['#FFE08A','#AFC6FF','#8ED6C9'][i],z:52,seed:5180+i}))},WHITE,5183);
 tx('the old ideas sit inside the new machines',960,900,64,{al:'center',col:RED,k:P(S('x2b','sit')-.3)});
}
function m3(){
 hd('Mistake 3: mixing things up','x3',RED,92);
 pan(500,500,640,460,P(S('x3','internet')-.1),()=>{tx('internet ≠ web',0,-100,84,{al:'center',col:RED});tx('road  vs  traffic',0,40,58,{al:'center',col:GREY})},WHITE,5190);
 pan(1420,500,640,460,P(S('x3','company')-.1),()=>{tx('a company',0,-130,64,{al:'center',col:BLUE});tx('made computers',0,-30,58,{al:'center',col:INK});tx('cheaper and nicer',0,50,58,{al:'center',col:INK});tx('the ideas came from many',0,170,46,{al:'center',col:TEAL})},WHITE,5191);
}
// ---------- quiz
function qIntro(){
 hd('Quiz: which invention solved it?','q1',BLUE,84);
 robot(460,1000,1.5,'happy',1);
 ['Tubes burn out','Rewiring for each job','Wiring by hand','Plan, never built'].forEach((s,i)=>tag(s,1230,290+i*170,P(S('q1','problem')+.2+i*.45),{bg:['#FFB9AA','#FFE08A','#AFC6FF','#8ED6C9'][i],z:60,seed:5200+i}));
 tx('pause if you need more time',1230,990,50,{al:'center',col:GREY,wt:700,f:'Shan',k:P(S('q1','Pause'))});
}
const quiz=(q,a,prob,ans,ico)=>()=>{
 hd('Which invention?',q,BLUE,88);
 const tA=S(a);tx(prob,960,300,64,{al:'center',col:INK,k:P(S(q)+.2)});
 const n=Math.max(0,Math.ceil(3-(T-S(q,'end'))/.75));if(T>S(q,'end')&&T<tA)tx(String(n),960,640,300,{al:'center',col:RED});
 if(T>=tA-.1){pan(960,620,1100,300,P(tA),()=>{at(-380,0,1.6,ico);tx(ans,120,0,76,{al:'center',col:TEAL})},'#E2F5EC',5210+prob.length%7);tick(1380,780,E(tA+.3,.4),1.5)}
 else at(960,780,P(S(q)+.4),()=>tx('?',0,0,300,{al:'center',col:GREY}));
 robot(1700,1050,.5,T>=tA?'happy':'think',-1);
};
// ---------- recap
function recap(){
 hd('Recap','z0',INK,110);robot(960,960,1.3,'happy',0);
 tx('three points',960,250,90,{al:'center',col:BLUE,k:P(S('z0','three'))});
}
function rec1(){
 const L=[['1','Not one inventor: step by step','z1'],['2','Gears · cards · stored program · transistor · chip · network','z2'],['3','Smaller, faster, cheaper: same plan','z3']];
 L.forEach(([n,s,id],i)=>{const k=P(S(id)-.1),y=270+i*250;at(200,y,k,()=>{sk(el(0,0,64),{closed:1,fill:[RED,BLUE,TEAL][i],seed:5300+i,w:7});tx(n,0,4,80,{al:'center',col:WHITE})});tx(s,310,y,i==1?50:62,{col:INK,k})});
 robot(1680,1030,.7,'happy',-1);
}
function tryit(){
 hd('Try it','y1',RED,110);
 person(520,940,1.7,'#7A4FC9',0);person(1100,940,1.7,TEAL,0);
 bubble(['What was the first','computer you saw?'],640,330,P(S('y1','first')),{z:54,tail:-1});
 bubble(['It was this big!'],1250,460,P(S('y1','How big')-.1),{z:54,tail:-1});
 tag('tell us in the comments',1450,230,P(S('y1','Tell')),{bg:GOLD,z:58,seed:5310});
}
function next(){
 hd('Next lesson','y2',BLUE,100);
 tx('Types of computers',960,340,120,{al:'center',col:RED,k:P(S('y2','many')-.2)});
 [[()=>chip(0,0,.6),'watch'],[()=>laptop(0,60,.4),'kinds'],[()=>{rack(-70,110,.5);rack(70,110,.5)},'warehouses']].forEach(([f,w],i)=>at(480+i*480,720,P(S('y2',w)-.3),()=>{f()}));
 tx('from a chip in a watch to a warehouse',960,980,64,{al:'center',col:BLUE,k:P(S('y2','tiny')-.2)});robot(1700,1040,.9,'happy',-1);
}
let RBF=0;const _rb=robot;robot=(...a)=>{RBF=1;_rb(...a)};
const wrapS=fn=>()=>{RBF=0;fn();if(!RBF)_rb(1760,1065,.85,'idle',-1)};
const SCENES=withChapters([['h1','sky',hook],['h3','butter',road],['p1','#F3E3C8',clerk],['p3','rose',tired],['p4','mint',answer],
['a1','cream',notch],['a2','sky',abA],['a3','butter',abB],['a4','lilac',keep],
['m1','#F3E3C8',pasc],['m2','mint',pasc2],['m3','rose',carry],['m4','sky',leib],['m5a','butter',sumA],['m5b','cream',sumB],['m5','lilac',fixed],
['j1','#E4F1E9',loomA],['j2','butter',loomB],['j3','sky',loomC],['j4','rose',loomD],
['b1','#F3E3C8',babA],['b2','cream',engine],['b3','mint',analytic],['b4','sky',plan],['b5','rose',ada],['b6','lilac',ada2],['b7','butter',plansum],
['c1','#E6EAF8',census],['c2','cream',hollerith],['c3','mint',cardsWork],['c3b','butter',howCard],['c3c','sky',howCard2],['c4','rose',cardsTwo],
['t1','lilac',turA],['t2','#E4EAF8',turB],['t3','mint',turC],['t4','#FBF2CF',zuse],['t5','rose',relays],
['e1','#EADCCB',war],['e2','#E4EAF8',colossus],['e3','butter',eniac],['e4','cream',eniacBig],['e5','rose',eniacSet],['e6','sky',stored],['e7','mint',baby],['e8','lilac',design],
['v1','#FBF2CF',tubeA],['v2','rose',tubeB],['v3','sky',trA],['v4','mint',trB],['v4b','butter',sw],['v5','cream',trC],
['s1','#F8E6E1',wire],['s2','lilac',kilby],['s3','mint',print],['s4','sky',cheap],
['u1','butter',micro],['u2','cream',fourk],['u3','rose',small],
['k1','#E6EAF8',moore],['k2','butter',notLaw],['k3','#E4EAF8',mooreMath],['k4','mint',mooreCheck],['k5','rose',fold],
['w1','sky',hobby],['w2','cream',pcUse],['w2b','butter',cyc],['w3','mint',desk],
['n1','#E4EAF8',arpa],['n2','rose',lo],['n3','mint',inet],['n4','butter',web],['n5','lilac',roadWeb],
['f1','sky',tiny],['f2','cream',today],['f3','#E4EAF8',compare],['f4','butter',divide],['f5','mint',same],
['g1','cream',line],['g2','#F3E3C8',line2],['g3','sky',line3],['g4','rose',chain],
['x1','butter',m1],['x2','lilac',m2],['x2b','mint',m2b],['x3','rose',m3],
['q1','#F9E0DA',qIntro],
['q2','cream',quiz('q2','q3','Tubes burn out, run hot, fill a room.','The transistor',()=>trans(0,0,1.2))],
['q4','sky',quiz('q4','q5','Every new job needed rewiring by hand.','The stored program',()=>tape(0,0,.22,T))],
['q6','butter',quiz('q6','q7','Thousands of parts wired one by one.','The chip',()=>bigchip(0,0,.8))],
['q8','mint',quiz('q8','q9','Store, calculate, follow cards. Never finished.',"Babbage's engine",()=>wheel(0,0,60,3))],
['z0','cream',recap],['z1','sky',rec1],['y1','sky',tryit],['y2','mint',next]].map(([from,bg,fn])=>({from,bg,fn:wrapS(fn)})));
const SFX=()=>{const o=[],a=(k,...l)=>l.forEach(([i,w,d=0])=>o.push([S(i,w)+d,k]));
 a('pop',['h2','people'],['h2','gears'],['h2','loom'],['a2','slide'],['m2','digits'],['j2','hole'],['b3','storing'],['b3','arithmetic'],['e4','eighteen'],['e4','thirty'],['e4','five thousand'],['v4','moving parts'],['k1','doubling'],['x2b','stored'],['x2b','switches']);
 a('ding',['h2','no'],['m3','by itself'],['m5b','answer'],['b5','first'],['e7','first stored'],['k3','seventy-seven'],['f4','six hundred'],['q3','transistor'],['q5','stored'],['q7','integrated'],['q9','Analytical'],['y1','Tell']);
 a('win',['z1','One'],['z2','Two'],['z3','Three'],['y2','See']);a('bad',['n2','crashed'],['v2','burn out'],['x1','Mistake'],['x2','Mistake'],['x3','Mistake']);
 for(const i of['q2','q4','q6','q8'])for(let q=0;q<3;q++)o.push([S(i,'end')+.1+q*.75,'tick']);return o};
const HO=(s,x,y,z,col,rot=0,edge=INK)=>{g.save();g.translate(x,y);g.rotate(rot);g.font=`800 ${z}px Bric`;g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';g.lineWidth=z*.2;g.strokeStyle=edge;g.strokeText(s,0,0);g.fillStyle=col;g.fillText(s,0,0);g.restore()};
const BG=(a,b,x,y)=>{const q=g.createRadialGradient(x,y,60,x,y,1300);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,W,H)};
const RAYS=(x,y,col)=>{g.fillStyle=col;for(let i=0;i<16;i++){const a=i*Math.PI/8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*2400,y+Math.sin(a)*2400);g.lineTo(x+Math.cos(a+.2)*2400,y+Math.sin(a+.2)*2400);g.fill()}};
const ARROW=(p,col=RED)=>{const[a,b]=p.slice(-2),r=Math.atan2(b[1]-a[1],b[0]-a[0]);for(const[w,cc]of[[62,INK],[38,col]]){sk(p,{w,col:cc,amp:0});sk([[b[0]-Math.cos(r-.6)*110,b[1]-Math.sin(r-.6)*110],b,[b[0]-Math.cos(r+.6)*110,b[1]-Math.sin(r+.6)*110]],{w,col:cc,amp:0})}};
function thumb(){BG('#2B2658','#0B0918',1350,560);RAYS(1400,560,'rgba(255,255,255,.06)');
 const q=g.createRadialGradient(1400,600,60,1400,600,700);q.addColorStop(0,'rgba(255,190,80,.75)');q.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=q;g.fillRect(0,0,W,H);
 tube(1450,1060,3.6,1);
 g.save();g.translate(1700,250);g.rotate(.25);card(0,0,1.5,[1,0,1,1,0,0,1,0]);g.restore();
 g.save();g.translate(1800,780);gear(0,0,90,.3,BRASS);g.restore();
 g.save();g.translate(1010,960);abacus(0,0,.85,.4);g.restore();
 HO('WHO MADE',70,230,230,'#fff',-.04);HO('THE FIRST?',70,490,230,GOLD,-.04);
 ARROW(Array.from({length:21},(_,i)=>{const k=i/20,a=(1-k)**2,b=2*k*(1-k),d=k*k;return[a*250+b*430+d*1000,a*760+b*980+d*640]}));
 robot(400,1140,1.35,'think',1)}
