// Lesson 1.4, long: types of computers. Theme: a size ladder from a chip smaller than a fingernail to a hall, told with vehicles, a microwave, a restaurant and a data centre.
const hd=(s,id,col=INK,z=96,w=0)=>tx(s,960,100,z,{al:'center',col,k:P(S(id,w)-.1)});
const pan=(x,y,w,h,k,f,fill=WHITE,sd=900)=>at(x,y,k,()=>{sk(rr(-w/2,-h/2,w,h,28),{closed:1,fill,seed:sd,w:7});f&&f()});
const Q=(id,w,o=-.1)=>P(S(id,w)+o);
const CY='#FFE08A',CB='#AFC6FF',CG='#8ED6C9',CR='#FFB9AA',DW='#7A4F2B',WOOD='#C98F5A';
const person=(x,y,s=1,col=BLUE,arm=0)=>at(x,y,s,()=>{sk(el(0,-150,34),{closed:1,fill:'#F2B184',seed:3600,w:6});sk(rr(-42,-110,84,112,26),{closed:1,fill:col,seed:3601});sk([[-42,-90],[-78,-40+arm]],{w:9,seed:3602});sk([[42,-90],[78,-40-arm]],{w:9,seed:3603});sk([[-20,0],[-22,60]],{w:9,seed:3604});sk([[20,0],[22,60]],{w:9,seed:3605})});
const XX=(x,y,s=40,k=1)=>{if(k<=0)return;sk([[x-s,y-s],[x-s+2*s*k,y-s+2*s*k]],{w:16,col:RED,seed:701});if(k>.5)sk([[x+s,y-s],[x+s-2*s*(k-.5)*2,y-s+2*s*(k-.5)*2]],{w:16,col:RED,seed:702})};
const scooter=(x,y,s=1)=>at(x,y,s,()=>{sk(el(-110,-34,34),{closed:1,fill:WHITE,seed:710,w:7});sk(el(110,-34,34),{closed:1,fill:WHITE,seed:711,w:7});sk([[-110,-34],[-70,-60],[80,-60],[110,-34]],{w:9,seed:712});sk([[80,-60],[96,-180]],{w:9,seed:713});sk([[74,-184],[124,-176]],{w:10,seed:714});sk(rr(-90,-80,150,22,8),{closed:1,fill:TEAL,seed:715})});
const carS=(x,y,s=1,body=RED)=>at(x,y,s,()=>{sk([[-200,-40],[-200,-100],[-130,-110],[-80,-180],[90,-180],[150,-110],[200,-100],[200,-40]],{closed:1,fill:body,seed:720});sk([[-70,-110],[-50,-165],[20,-165],[20,-110]],{closed:1,fill:'#CFE6FF',seed:721,w:5});sk([[40,-110],[40,-165],[85,-165],[125,-110]],{closed:1,fill:'#CFE6FF',seed:722,w:5});for(const d of[-115,115]){sk(el(d,-36,42),{closed:1,fill:INK,seed:723+d,w:6});sk(el(d,-36,18),{closed:1,fill:GREY,seed:730+d,w:4})}});
const bus=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-260,-210,520,170,24),{closed:1,fill:GOLD,seed:740});for(let i=0;i<5;i++)sk(rr(-230+i*92,-185,70,64,8),{closed:1,fill:'#CFE6FF',seed:741+i,w:5});for(const d of[-160,160]){sk(el(d,-36,42),{closed:1,fill:INK,seed:750+d,w:6});sk(el(d,-36,18),{closed:1,fill:GREY,seed:760+d,w:4})}});
const ship=(x,y,s=1)=>at(x,y,s,()=>{sk([[-300,-80],[300,-80],[240,-10],[-240,-10]],{closed:1,fill:'#3A4A8A',seed:770});[[-220,RED],[-130,BLUE],[-40,TEAL],[50,GOLD]].forEach(([a,c],i)=>{sk(rr(a,-146,84,66,4),{closed:1,fill:c,seed:771+i,w:5});sk(rr(a+30,-212,84,66,4),{closed:1,fill:[BLUE,RED,GOLD,TEAL][i],seed:776+i,w:5})});sk(rr(160,-190,110,110,6),{closed:1,fill:WHITE,seed:781});sk([[-330,10],[330,10]],{w:6,col:BLUE,seed:782})});
const micro=(x,y,s=1,disp='',glow=0)=>at(x,y,s,()=>{sk(rr(-230,-280,460,280,22),{closed:1,fill:'#E8E0CF',seed:790});sk(rr(-200,-250,290,220,14),{closed:1,fill:glow?'#FFD27A':'#2A2745',seed:791,w:6});sk(rr(112,-250,96,52,8),{closed:1,fill:INK,seed:792,w:4});tx(disp,160,-224,34,{al:'center',col:'#7CFFD6'});for(let i=0;i<9;i++)sk(el(128+(i%3)*32,-160+Math.floor(i/3)*32,11),{closed:1,fill:WHITE,seed:793+i,w:3});sk(rr(120,-62,88,30,8),{closed:1,fill:TEAL,seed:803,w:4})});
const thermo=(x,y,s=1,v='21')=>at(x,y,s,()=>{sk(el(0,-110,110),{closed:1,fill:WHITE,seed:810,w:9});sk(el(0,-110,80),{closed:1,fill:'#EAF1FF',seed:811,w:5});tx(v,0,-108,74,{al:'center',col:BLUE});sk([[-70,-40],[-50,-60]],{w:7,col:RED,seed:812})});
const remote=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-50,-300,100,300,30),{closed:1,fill:INK,seed:820});sk(el(0,-250,14),{closed:1,fill:RED,seed:821,w:3});for(let i=0;i<6;i++)sk(el(-22+(i%2)*44,-200+Math.floor(i/2)*50,13),{closed:1,fill:[GOLD,CB,CG][i%3],seed:822+i,w:3})});
const bell=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-60,-240,120,240,26),{closed:1,fill:'#E8E0CF',seed:830});sk(el(0,-180,34),{closed:1,fill:INK,seed:831,w:6});sk(el(0,-180,12),{closed:1,fill:'#3E67F0',seed:832,w:3});sk(el(0,-80,26),{closed:1,fill:GOLD,seed:833,w:6})});
const watch=(x,y,s=1,f)=>at(x,y,s,()=>{sk(rr(-56,-270,112,160,14),{closed:1,fill:TEAL,seed:840});sk(rr(-56,110,112,160,14),{closed:1,fill:TEAL,seed:841});sk(rr(-104,-134,208,268,46),{closed:1,fill:INK,seed:842});sk(rr(-86,-116,172,232,32),{closed:1,fill:'#12102A',seed:843,w:4});f&&f()});
const desk=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-300,-360,360,250,16),{closed:1,fill:INK,seed:850});sk(rr(-282,-342,324,214,8),{closed:1,fill:'#EAF1FF',seed:851,w:4});sk([[-140,-110],[-100,-110],[-90,-56],[-150,-56]],{closed:1,fill:GREY,seed:852});sk(rr(-200,-56,180,18,6),{closed:1,fill:GREY,seed:853});sk(rr(100,-340,150,340,14),{closed:1,fill:'#E8E0CF',seed:854});sk(rr(120,-300,110,24,6),{closed:1,fill:INK,seed:855,w:4});sk(el(175,-60,14),{closed:1,fill:TEAL,seed:856,w:4});sk(rr(-260,-30,250,28,8),{closed:1,fill:WHITE,seed:857,w:6})});
const consol=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-190,-90,380,90,30),{closed:1,fill:INK,seed:860});sk([[-150,-44],[120,-44]],{w:7,col:'#3E67F0',seed:861});sk(el(150,-44,12),{closed:1,fill:TEAL,seed:862,w:3})});
const pad=(x,y,s=1,rot=0)=>at(x,y,s,()=>{sk([[-110,-14],[-90,-84],[90,-84],[110,-14],[84,40],[54,4],[-54,4],[-84,40]],{closed:1,fill:'#4A5799',seed:870});sk([[-66,-48],[-26,-48]],{w:12,col:WHITE,seed:871});sk([[-46,-68],[-46,-28]],{w:12,col:WHITE,seed:872});sk(el(42,-36,11),{closed:1,fill:GOLD,seed:873,w:3});sk(el(72,-56,11),{closed:1,fill:RED,seed:874,w:3})},rot);
const board=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-260,-170,520,340,18),{closed:1,fill:'#2E9E6B',seed:880});for(const[a,b]of[[-235,-145],[235,-145],[-235,145],[235,145]])sk(el(a,b,10),{closed:1,fill:'#E9F5EC',seed:881+a+b,w:3});sk(rr(-110,-80,130,130,10),{closed:1,fill:GREY,seed:890});sk(rr(-80,-50,70,70,6),{closed:1,fill:INK,seed:891,w:4});sk(rr(50,-60,90,80,6),{closed:1,fill:INK,seed:892,w:4});sk(rr(-250,-60,60,110,6),{closed:1,fill:'#C9CFDC',seed:893,w:5});sk(rr(200,-90,60,50,6),{closed:1,fill:'#C9CFDC',seed:894,w:5});sk(rr(200,-20,60,50,6),{closed:1,fill:'#C9CFDC',seed:895,w:5});sk(rr(-120,80,240,50,6),{closed:1,fill:'#1F1B33',seed:896,w:4})});
const srack=(x,y,s=1,n=8)=>at(x,y,s,()=>{const u=320/n;sk(rr(-110,-360,220,360,8),{closed:1,fill:'#7D8393',seed:850,w:7});for(let r=0;r<n;r++){const yy=-340+r*u;sk(rr(-92,yy,184,u-6,3),{closed:1,fill:'#C9CFDC',seed:851+r,w:3});sk(el(-70,yy+(u-6)/2,5),{closed:1,fill:Math.sin(T*5+r*2.1+x)>0?TEAL:GOLD,seed:870+r,w:2});sk([[-40,yy+(u-6)/2],[60,yy+(u-6)/2]],{w:3,col:GREY,seed:880+r})}});
const mainf=(x,y,s=1)=>at(x,y,s,()=>{for(let i=0;i<3;i++){const a=-270+i*180;sk(rr(a,-440,170,440,10),{closed:1,fill:['#3E4B8A','#4A5799','#3E4B8A'][i],seed:890+i,w:8});sk(rr(a+16,-420,138,110,6),{closed:1,fill:'#12102A',seed:895+i,w:4});for(let r=0;r<6;r++)sk(el(a+35+(r%3)*46,-250+Math.floor(r/3)*46,9),{closed:1,fill:(Math.sin(T*4+r+i*3)>0)?GOLD:TEAL,seed:900+i*6+r,w:2});sk(rr(a+20,-140,130,100,4),{closed:1,fill:'#2A2F55',seed:920+i,w:4})}});
const hall=(x,y,s=1,rows=2,cols=6)=>at(x,y,s,()=>{for(let r=rows-1;r>=0;r--)for(let c=0;c<cols;c++){const k=1-r*.2,xx=(c-(cols-1)/2)*120*k,yy=-r*95;at(xx,yy,k,()=>{sk(rr(-50,-300,100,300,6),{closed:1,fill:['#6D7BC4','#7C89CF'][(c+r)%2],seed:930+c+r*9,w:6});for(let q=0;q<5;q++)sk([[-36,-270+q*52],[36,-270+q*52]],{w:4,col:'#33304A',seed:950+q});sk(el(30,-284,5),{closed:1,fill:Math.sin(T*4+c+r*2)>0?GOLD:TEAL,seed:960,w:2})})}});
const tube=(x,y,s=1)=>at(x,y,s,()=>{const q=g.createRadialGradient(0,-80,10,0,-80,150);q.addColorStop(0,'rgba(255,200,90,.7)');q.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=q;g.fillRect(-160,-240,320,320);sk([[-50,0],[-55,-110],[-40,-190],[0,-225],[40,-190],[55,-110],[50,0]],{closed:1,fill:'rgba(200,225,255,.6)',seed:3750,w:7});sk([[-22,-20],[-22,-130]],{w:6,seed:3751});sk([[22,-20],[22,-130]],{w:6,seed:3752});sk([[-22,-100],[22,-100]],{w:6,col:RED,seed:3753});sk(rr(-58,0,116,34,8),{closed:1,fill:GREY,seed:3754,w:6})});
const cloud=(x,y,s=1,fill=WHITE)=>at(x,y,s,()=>{const C=[[-110,0,70],[-30,-50,90],[60,-30,80],[120,10,64],[0,10,80]];for(const[a,b,r]of C)sk(el(a,b,r),{closed:1,fill,seed:970+a,w:8});g.fillStyle=fill;for(const[a,b,r]of C){g.beginPath();g.arc(a,b,r-5,0,7);g.fill()}});
const bank=(x,y,s=1)=>at(x,y,s,()=>{sk([[-150,-170],[0,-260],[150,-170]],{closed:1,fill:'#F3DDB6',seed:980});for(let i=0;i<4;i++)sk(rr(-120+i*64,-160,40,140,6),{closed:1,fill:WHITE,seed:981+i,w:6});sk(rr(-160,-20,320,26,6),{closed:1,fill:'#F3DDB6',seed:985})});
const plane=(x,y,s=1)=>at(x,y,s,()=>{sk([[-200,0],[160,-20],[230,-50],[160,-70],[-160,-60]],{closed:1,fill:WHITE,seed:990});sk([[-40,-30],[-120,-150],[-80,-150],[40,-40]],{closed:1,fill:'#C9CFDC',seed:991,w:6});sk([[-40,-40],[-100,60],[-60,60],[40,-30]],{closed:1,fill:'#C9CFDC',seed:992,w:6});sk([[-180,-50],[-200,-120],[-160,-120],[-120,-55]],{closed:1,fill:RED,seed:993,w:6})});
const shop=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-140,-180,280,180,8),{closed:1,fill:WHITE,seed:995});for(let i=0;i<5;i++)sk([[-140+i*56,-180],[-130+i*56,-120],[-84+i*56,-120],[-84+i*56,-180]],{closed:1,fill:i%2?RED:WHITE,seed:996+i,w:5});sk(rr(-40,-90,80,90,6),{closed:1,fill:CB,seed:1001,w:5})});
const batt=(x,y,w,h,lv,col=TEAL)=>{sk(rr(x-w/2,y-h/2,w,h,14),{closed:1,fill:WHITE,seed:1010});sk(rr(x+w/2,y-h/5,16,h*.4,4),{closed:1,fill:INK,seed:1011,w:4});if(lv>0)sk(rr(x-w/2+10,y-h/2+10,(w-20)*lv,h-20,8),{closed:1,fill:lv<.3?RED:col,seed:1012,w:3})};
const earth=(x,y,r)=>{sk(el(x,y,r),{closed:1,fill:'#8FC1F0',seed:1020,w:9});sk([[x-r*.5,y-r*.5],[x-r*.2,y-r*.7],[x+r*.1,y-r*.4],[x-r*.1,y-r*.1],[x-r*.4,y+r*.05]],{closed:1,fill:'#9ED89B',seed:1021,w:5});sk([[x+r*.2,y+r*.1],[x+r*.6,y-r*.1],[x+r*.7,y+r*.3],[x+r*.4,y+r*.6],[x+r*.25,y+r*.4]],{closed:1,fill:'#9ED89B',seed:1022,w:5})};
const tri=(x,y,s,f=WHITE)=>{};
const ladderIcons=()=>[[(x,y,s)=>chip(x,y-70*s,1.4*s),'chip'],[(x,y,s)=>phone(x,y,.75*s),'phone'],[(x,y,s)=>laptop(x,y,.8*s),'laptop'],[(x,y,s)=>srack(x,y,.8*s),'server'],[(x,y,s)=>mainf(x,y,.42*s),'mainframe'],[(x,y,s)=>hall(x,y,.5*s,2,4),'supercomputer']];
const flower=(x,y,s=1,col=RED)=>at(x,y,s,()=>{for(let i=0;i<6;i++){const a=i*1.047;sk(el(Math.cos(a)*26,Math.sin(a)*26,18),{closed:1,fill:col,seed:3740+i,w:4})}sk(el(0,0,14),{closed:1,fill:GOLD,seed:3747,w:4});sk([[0,30],[0,90]],{w:7,col:TEAL,seed:3748})});
// ---------- hook
function hook(){
 tx('Is it a computer?',960,150,150,{al:'center',k:P(.2)});
 const it=[[(x,y)=>phone(x,y+150,.7),'phone','phone'],[(x,y)=>watch(x,y+20,.55),'watch','watch'],[(x,y)=>carS(x,y+110,.62),'car','car'],[(x,y)=>srack(x,y+170,.8),'website','website']];
 it.forEach(([f,w,l],i)=>{const x=290+i*447,t=S('h1',w);pan(x,520,370,420,P(t-.3),()=>{at(-x,-560,1,()=>f(x,520));tx(l,0,178,56,{al:'center',col:GREY})},WHITE,1030+i);if(T<S('h2','Yes')+i*.4)tx('?',x+120,380,110,{al:'center',col:RED,k:P(t)});else tick(x+110,390,E(S('h2','Yes')+i*.4,.3),1.6)});
 if(T>S('h2','smaller'))[['smaller than a fingernail',520],['a hall',1420]].forEach(([s,x],i)=>tag(s,x,900+0,P(S('h2',i?'fills':'smaller')),{bg:[CY,CB][i],z:56,seed:1040+i}));
 if(T>S('h2','fills'))arrow(800,900,1270,900,E(S('h2','fills'),.5),GREY,1045);
}
function plan(){
 hd('Same plan. Different size, power, job.','h3',INK,76);
 ['Input','Processing','Output','Storage'].forEach((s,i)=>{const x=260+i*480,k=Q('h3',s.toLowerCase());pan(x,430,360,250,k,()=>tx(s,0,0,56,{al:'center',col:[RED,BLUE,TEAL,'#C9731A'][i]}),WHITE,1050+i);if(i<3)arrow(x+190,430,x+290,430,E(S('h3',['processing','output','storage'][i])-.5,.3),GREY,1060+i)});
 ['size','power','job'].forEach((s,i)=>tag('the '+s,420+i*540,800,Q('h3',s),{bg:[CY,CB,CG][i],z:70,seed:1070+i}));
}
function goals(){
 hd('By the end you can...','h4',BLUE,92);
 [['name the main kinds of computers','name',RED],['say what each one is good at','say what',BLUE],['sort any new machine into a group','sort',TEAL]].forEach(([s,w,c],i)=>{const k=Q('h4',w),y=330+i*230;at(200,y,k,()=>{sk(el(0,0,64),{closed:1,fill:c,seed:1080+i,w:7});tx(String(i+1),0,4,80,{al:'center',col:WHITE})});tx(s,310,y,66,{col:INK,k})});
 robot(1640,1030,.7,'happy',-1);
}
// ---------- one plan, many sizes
function veh(){
 hd('Carry people and goods','k1',INK,92);ground(860,80,1840,1100);
 [[()=>scooter(0,0,1.15),'scooter','scooter'],[()=>carS(0,0,.9),'a car','car'],[()=>bus(0,0,.62),'a bus','bus'],[()=>ship(0,0,.55),'cargo ship','cargo ship']].forEach(([f,w,l],i)=>{const x=[230,640,1060,1480][i];at(x,860,Q('k1',w,-.3),f);tag(l,x,960,Q('k1',w,-.1),{bg:[CY,CB,CG,CR][i],z:56,seed:1090+i})});
}
function veh2(){
 hd('Same parts, different jobs','k2',BLUE,92);
 carS(520,720,1.6);ground(740,120,920,1110);
 [['engine',-150,-300,CR],['a place for the load',160,-330,CY],['a way to steer',-60,-420,CG]].forEach(([s,x,y,c],i)=>tag(s,520+x+(i==0?-30:0),y+(i==1?100:250),Q('k2',['engine','load','steer'][i]),{bg:c,z:50,seed:1100+i}));
 const t=S('k2','nobody uses a cargo ship');
 pan(1320,380,640,230,P(t),()=>{at(-230,80,.4,()=>ship(0,0,1));tx('to the shop',100,-10,56,{al:'center'})},WHITE,1105);XX(1095,380,45,E(t+1,.3));
 pan(1320,660,640,230,Q('k2','scooter'),()=>{at(-230,80,1,()=>scooter(0,0,.7));tx('across an ocean',100,-10,50,{al:'center'})},WHITE,1106);XX(1095,660,45,E(S('k2','scooter')+1.2,.3));
}
function ktype(){
 hd('A kind of computer = a type','k3',RED,90);
 [[()=>chip(0,-100,1.1),'same basic parts'],[()=>phone(0,80,.55),'same basic parts'],[()=>laptop(0,80,.55),'different size of job'],[()=>srack(0,120,.6),'different size of job']].forEach(([f,l],i)=>{const x=290+i*447;pan(x,470,370,420,Q('k3',i<2?'same basic parts':'different size',.1+(i%2)*.4),()=>{f()},WHITE,1110+i)});
 tag('same basic parts',520,860,Q('k3','same basic parts'),{bg:CG,z:60,seed:1115});tag('different size of job',1300,860,Q('k3','different size'),{bg:CY,z:60,seed:1116});
 tx('type',960,1000,110,{al:'center',col:RED,k:P(S('k3','a type'))});
}
function three(){
 hd('Three questions for every type','k4',INK,88);
 [['How big?',()=>{sk([[-90,30],[90,30]],{w:10,seed:1120});for(let i=0;i<7;i++)sk([[-90+i*30,30],[-90+i*30,i%2?10:-6]],{w:6,seed:1121+i})},CY,'How big'],['How much electricity?',()=>{sk([[10,-70],[-40,10],[0,10],[-10,80],[50,-20],[8,-20]],{closed:1,fill:GOLD,seed:1130,w:7})},CB,'electricity'],['What job?',()=>{gear(0,0,64,T*.6,GREY)},CG,'job']].forEach(([s,f,c,w],i)=>pan(340+i*620,480,520,520,Q('k4',w,-.2),()=>{at(0,-100,1.4,f);tx(s,0,150,i==1?42:56,{al:'center'})},c,1140+i));
 tx('ask them of every computer',960,930,60,{al:'center',col:GREY,wt:700,f:'Shan',k:Q('k4','job',.5)});
}
function ladder0(){
 hd('From the smallest to the largest','k5',BLUE,88);
 sk([[120,900],[1800,900]],{w:9,col:GREY,seed:1150});
 ladderIcons().forEach(([f,l],i)=>{const x=210+i*300;at(x,900,Q('k5',['smallest','three questions','build a picture','from the smallest','largest','largest'][i],-.2+(i>4?.3:0)+i*.12),()=>f(0,0,1));tx(l,x,970,44,{al:'center',col:GREY})});
 tx('small',210,220,72,{al:'center',col:TEAL,k:Q('k5','smallest')});tx('large',1710,220,72,{al:'center',col:RED,k:Q('k5','largest')});arrow(330,220,1600,220,E(S('k5','largest')-.2,.5),GREY,1160);
}
// ---------- embedded
function emb1(){
 hd('Embedded = built into something else','e1',RED,80);
 washer(620,920,1.5);
 const k=Q('e1','built into');
 at(1320,600,k,()=>{sk(el(0,0,260),{closed:1,fill:'#FFF6E4',seed:1170,w:10});chip(0,0,2.3);});
 sk([[880,470],[1080,420]],{w:7,col:GREY,seed:1171,pr:k});sk([[880,790],[1080,720]],{w:7,col:GREY,seed:1172,pr:k});
 tx('a hidden computer',1320,930,64,{al:'center',col:BLUE,k:Q('e1','something else')});
}
function home(){
 hd('Tiny computers hide in a home','e2',INK,88);ground(900,80,1640,1180);
 [[()=>micro(0,0,.62),'microwave','microwave'],[()=>washer(0,0,.62),'washing machine','washer'],[()=>thermo(0,0,.95),'thermostat','thermostat'],[()=>remote(0,0,.95),'remote','remote'],[()=>bell(0,0,1.1),'doorbell','doorbell']].forEach(([f,w,l],i)=>{const x=200+i*335,k=Q('e2',w,-.3);at(x,900,k,f);at(x,560,Q('e2',w,.2),()=>{sk(el(0,0,48),{closed:1,fill:GOLD,seed:1190+i,w:6});chip(0,0,.5)});tx(l,x,975,46,{al:'center',col:GREY,k})});
}
function car(){
 hd('A car has dozens','e3',RED,92);carS(760,860,2.5);ground(880,80,1500,1200);
 [['engine',1140,650,-70],['brakes',473,770,130],['windows',760,520,-90],['radio',700,640,80]].forEach(([s,x,y,dy],i)=>{const k=Q('e3',s);at(x,y,k,()=>{sk(el(0,0,34),{closed:1,fill:GOLD,seed:1210+i,w:5});chip(0,0,.38)});tag(s,x,y+dy,k,{bg:WHITE,z:42,seed:1217+i})});
 tag('dozens',1560,330,Q('e3','dozens'),{bg:CY,z:70,seed:1215});tag('sometimes 100+',1560,520,Q('e3','hundred'),{bg:CR,z:62,seed:1216});
}
function mc(){
 hd('A microcontroller','e4',BLUE,100);
 at(620,600,Q('e4','single chip',-.5),()=>{for(let i=-3;i<4;i++){sk([[-300,i*70],[300,i*70]],{w:9,col:GREY,seed:1220+i});sk([[i*70,-300],[i*70,300]],{w:9,col:GREY,seed:1230+i})}sk(rr(-230,-230,460,460,24),{closed:1,fill:INK,seed:1240});
  sk(rr(-190,-190,180,180,10),{closed:1,fill:'#3E67F0',seed:1241,w:5});tx('CPU',-100,-100,50,{al:'center',col:WHITE,k:Q('e4','processor',.1)});
  sk(rr(20,-190,170,110,10),{closed:1,fill:TEAL,seed:1242,w:5});tx('memory',105,-135,38,{al:'center',col:WHITE,k:Q('e4','memory',.1)});
  sk(rr(-190,20,380,170,10),{closed:1,fill:'#C9731A',seed:1243,w:5});tx('input / output',0,105,50,{al:'center',col:WHITE,k:Q('e4','connections',.1)})});
 [['the processor',CB,'processor',380],['a little memory',CG,'memory',540],['input and output',CY,'connections',700]].forEach(([s,c,w,y],i)=>tag(s,1300,y,Q('e4',w),{bg:c,z:56,seed:1250+i}));
 tag('a whole computer, one chip',1300,900,Q('e4','whole small'),{bg:CR,z:50,seed:1254});
}
function mc2(){
 hd('Cousins','e4b',INK,100);
 pan(400,470,460,420,Q('e4b','microprocessor'),()=>{chip(0,-55,1.5);tx('microprocessor',0,125,46,{al:'center',col:BLUE});tx('lesson 3',0,178,42,{al:'center',col:GREY})},WHITE,1260);
 tx('+',690,470,140,{al:'center',col:RED,k:Q('e4b','memory')});
 pan(980,470,460,360,Q('e4b','memory'),()=>{tx('memory',0,-50,64,{al:'center',col:TEAL});tx('+ input / output',0,40,56,{al:'center',col:RED})},'#E2F5EC',1261);
 tx('=',1260,470,140,{al:'center',col:RED,k:Q('e4b','same chip',-.3)});
 pan(1590,470,420,360,Q('e4b','same chip',-.2),()=>{chip(0,-50,1.5);tx('microcontroller',0,140,40,{al:'center',col:RED});},'#FFF3C4',1262);
 robot(960,980,.6,'happy',0);
}
function kb(){
 hd('Two kilobytes of memory','e5',BLUE,92);
 tx('2 KB',480,380,230,{al:'center',col:RED,k:Q('e5','two kilobytes')});
 tx('= about 2 000 bytes',480,560,70,{al:'center',col:INK,k:Q('e5','thousand')});
 tx('1 letter = 1 byte',480,700,64,{al:'center',col:GREY,k:Q('e5','letter')});
 at(1360,600,Q('e5','page'),()=>{sk(rr(-270,-330,540,660,12),{closed:1,fill:'#FFFDF5',seed:1270,w:8});for(let i=0;i<14;i++)sk([[-220,-260+i*42],[i%5==4?60:220,-260+i*42]],{w:8,col:INK,seed:1280+i,al:.5,amp:1})});
 tx('about one page of a book',1360,990,56,{al:'center',col:TEAL,k:Q('e5','page')});
}
function years(){
 hd('Tiny, but not weak','e6',TEAL,96);
 [['one job',CY,'one job'],['all day and all night',CB,'all day'],['very little electricity',CG,'very little']].forEach(([s,c,w],i)=>tag(s,520,300+i*190,Q('e6',w),{bg:c,z:62,seed:1300+i}));
 at(1350,520,Q('e6','small battery',-.3),()=>{sk(el(0,0,130),{closed:1,fill:'#D9DCE6',seed:1310,w:9});sk(el(0,0,100),{closed:1,fill:'#EEF0F6',seed:1311,w:5});tx('+',0,0,100,{al:'center',col:INK});});
 tx('years',1350,780,120,{al:'center',col:RED,k:Q('e6','years')});
 for(let i=0;i<4;i++)sk([[1190+i*110,930],[1250+i*110,930]],{w:12,col:TEAL,seed:1315+i,pr:E(S('e6','years')+i*.3,.3)});
}
function bil(){
 hd('Made in huge numbers','e7',INK,96);ground(900,160,1760,1320);
 const k=E(S('e7','billions'),1.4);
 at(480,900,1,()=>{sk(rr(-110,-640*k,220,640*k,10),{closed:1,fill:GOLD,seed:1330,w:8});chip(0,-330*k,.9*Math.min(1,k*3))});tx('embedded',480,975,56,{al:'center',col:GOLD});
 at(1120,900,1,()=>{sk(rr(-110,-130*k,220,130*k,10),{closed:1,fill:CB,seed:1331,w:8})});tx('phones',1120,975,56,{al:'center',col:BLUE});
 at(1440,900,1,()=>{sk(rr(-110,-70*k,220,70*k,10),{closed:1,fill:CG,seed:1332,w:8})});tx('laptops',1440,975,56,{al:'center',col:TEAL});
 tx('many billions every year',1300,330,80,{al:'center',col:RED,k:Q('e7','billions')});
}
// ---------- microwave
function mw1(){
 hd('Example: a microwave oven','f1',RED,92);
 const d=T>S('f1','start')?'1:30':T>S('f1','zero')?'130':T>S('f1','three')?'13':T>S('f1','press one')?'1':'';
 micro(760,920,2.2,d,T>S('f1','start')+.8?1:0);ground(940,100,1400,1300);
 [['1',CY,'press one'],['3',CB,'three'],['0',CG,'zero'],['start',CR,'start']].forEach(([s,c,w],i)=>tag(s,1560,300+i*150,Q('f1',w),{bg:c,z:62,seed:1340+i}));
}
function mw2(){
 hd('Input','f2',RED,110);
 micro(500,800,1.55,'1:30',0);
 at(1360,540,Q('f2','keypad'),()=>{sk(rr(-230,-200,460,400,30),{closed:1,fill:'#FFF3C4',seed:1350,w:8});chip(0,-30,1.6);tx('the computer',0,150,48,{al:'center',col:GREY})});
 tag('keypad: 1 min 30 s',1000,330,Q('f2','keypad'),{bg:CY,z:50,seed:1351});arrow(1000,372,1150,470,E(S('f2','keypad'),.3),RED,1352);
 tag('door switch: closed',1000,820,Q('f2','switch'),{bg:CG,z:50,seed:1353});arrow(1000,780,1150,690,E(S('f2','switch'),.3),TEAL,1354);
}
function mw3(){
 hd('Processing','f3',BLUE,110);
 tx('1 min 30 s',600,340,120,{al:'center',col:INK,k:Q('f3','one minute')});
 tx('= 60 + 30',600,520,110,{al:'center',col:GREY,k:Q('f3','ninety seconds',-.6)});tx('= 90 seconds',600,700,130,{al:'center',col:RED,k:Q('f3','ninety')});
 const a=Q('f3','loop',-.2);at(1400,540,a,()=>{const r=T*1.8;sk(el(0,0,200,200,r,r+4.6),{w:16,col:BLUE,seed:1360});const e=r+4.6;sk([[Math.cos(e)*200-50*Math.cos(e-.7),Math.sin(e)*200-50*Math.sin(e-.7)],[Math.cos(e)*200,Math.sin(e)*200],[Math.cos(e)*200-50*Math.cos(e+.5),Math.sin(e)*200-50*Math.sin(e+.5)]],{w:16,col:BLUE,seed:1361});tx('repeat',0,0,76,{al:'center',col:BLUE})});
 robot(1640,1000,.6,'think',-1);
}
function flow(){
 hd('The loop, step by step','f4',INK,84);
 const dm=(x,y,s,k,sd)=>at(x,y,k,()=>{sk([[0,-110],[190,0],[0,110],[-190,0]],{closed:1,fill:WHITE,seed:sd,w:8});tx(s,0,0,50,{al:'center'})});
 const bx=(x,y,w,h,s,k,sd,c)=>at(x,y,k,()=>{sk(rr(-w/2,-h/2,w,h,24),{closed:1,fill:c,seed:sd,w:8});s.forEach((l,i)=>tx(l,0,(i-(s.length-1)/2)*52,46,{al:'center'}))});
 dm(380,400,'door open?',Q('f4','door open'),1370);
 arrow(570,400,770,400,E(S('f4','If no')-.2,.3),INK,1371);tx('no',670,350,46,{al:'center',col:TEAL,k:Q('f4','If no')});
 dm(960,400,'time left?',Q('f4','time left'),1372);
 arrow(1150,400,1290,400,E(S('f4','keep the heater')-.4,.3),INK,1373);tx('yes',1220,350,46,{al:'center',col:TEAL,k:Q('f4','keep the heater')});
 bx(1540,400,430,230,['heater on','wait 1 second','count minus 1'],Q('f4','keep the heater'),1374,CG);
 if(T>S('f4','take one away')){sk([[1540,280],[1540,210],[380,210],[380,285]],{w:9,col:GREY,seed:1375,pr:E(S('f4','take one away'),.8)})}
 arrow(380,510,380,700,E(S('f4','If yes, stop')-.2,.3),INK,1376);tx('yes',440,600,46,{col:RED,k:Q('f4','If yes, stop')});
 bx(380,810,300,150,['STOP'],Q('f4','stop',0),1377,CR);
 arrow(960,510,960,700,E(S('f4','If no time')-.2,.3),INK,1378);tx('no',1010,600,46,{col:RED,k:Q('f4','If no time')});
 bx(960,820,430,170,['heater off','BEEP'],Q('f4','beep',-.3),1379,CY);
}
function mw5(){
 hd('Output','f5',TEAL,110);
 const t0=S('f5','ninety'),t1=S('f5','zero'),v=Math.max(0,Math.round(lerp(90,0,cl((T-t0)/(t1-t0)))));
 const done=T>S('f5','speaker');
 micro(700,880,2.2,done?'0:00':Math.floor(v/60)+':'+String(v%60).padStart(2,'0'),T>S('f5','heater')&&!done?1:0);ground(900,100,1300,1310);
 if(T>S('f5','heater')&&!done)for(let i=0;i<3;i++)sk([0,1,2,3,4,5].map(j=>[430+i*200+Math.sin(j*1.3+T*6+i)*16,590-j*28]),{w:9,col:RED,seed:1390+i});
 if(done){tag('BEEP',1560,330,P(S('f5','speaker')),{bg:CY,z:90,seed:1395});for(let i=0;i<3;i++)sk(el(1300,330,60+i*30,60+i*30,-.8,.8),{w:8,col:INK,seed:1396+i})}
 tag('display counts down',1500,520,Q('f5','display'),{bg:CB,z:50,seed:1399});
 tag('heater on, then off',1500,680,Q('f5','heater'),{bg:CR,z:50,seed:1400});
}
function mw6(){
 hd('Storage','f6','#C9731A',110);
 pan(540,480,640,300,Q('f6','program'),()=>{tx('the program',0,-60,64,{al:'center',col:BLUE});tx('(the steps of the loop)',0,50,46,{al:'center',col:GREY})},WHITE,1410);
 pan(1380,480,640,300,Q('f6','seconds left'),()=>{tx('seconds left',0,-60,64,{al:'center',col:RED});tx(String(Math.max(0,Math.round(lerp(90,37,E(S('f6','seconds left'),3))))),0,50,100,{al:'center',col:INK})},WHITE,1411);
 tx('that is all it needs',960,900,80,{al:'center',col:TEAL,k:Q('f6','all it needs')});
}
function mw7(){
 hd('The same plan again','f7',INK,96);
 [['Input','keypad, door switch',RED,'Input'],['Processing','the loop',BLUE,'processing'],['Output','display, heater, beep',TEAL,'output'],['Storage','program, seconds left','#C9731A','storage']].forEach(([s,d,c,w],i)=>pan(440+(i%2)*1040,300+Math.floor(i/2)*300,900,230,Q('f7',w),()=>{tx(s,0,-50,64,{al:'center',col:c});tx(d,0,40,50,{al:'center',col:GREY})},WHITE,1420+i));
 tag('a chip that costs very little',960,930,Q('f7','costs very little'),{bg:CY,z:62,seed:1425});
}
// ---------- wearables, phones
function wat1(){
 hd('Wearables','w1',TEAL,104);
 watch(640,600,1.35,()=>{tx('10:09',0,-50,60,{al:'center',col:WHITE});sk(el(-40,60,22),{closed:1,fill:RED,seed:1430,w:3});tx('4 210',30,62,40,{al:'center',col:'#7CFFD6'})});
 [['small screen',CY,'screen',300],['battery',CG,'battery',470],['a few sensors',CR,'sensors',640],['radio to your phone',CB,'radio',810]].forEach(([s,c,w,y],i)=>{tag(s,1300,y-80,Q('w1',w),{bg:c,z:56,seed:1431+i})});
}
function wat2(){
 hd('Counts movement, feels a heartbeat','w2',RED,80);
 watch(560,620,1.35,()=>{const b=Math.abs(Math.sin(T*4));at(0,-40,1+b*.25,()=>{sk(Array.from({length:25},(_,i)=>{const t=i/24*6.283;return[16*Math.pow(Math.sin(t),3)*2.6,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*2.6]}),{closed:1,fill:RED,seed:1440,w:5})});tx('4 210',0,70,46,{al:'center',col:'#7CFFD6'})});
 sk([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=>[1000+i*52,400+(i%4==2?-90:i%4==3?70:0)+Math.sin(T*3+i)*3]),{w:11,col:RED,seed:1441,pr:E(S('w2','heartbeat')-.3,1.2)});
 tag('heartbeat',1300,250,Q('w2','heartbeat'),{bg:CR,z:56,seed:1442});
 tag('steps',1250,790,Q('w2','steps'),{bg:CY,z:56,seed:1443});person(1500,900,1.2,BLUE,Math.sin(T*6)*20);
}
function wat3(){
 hd('The big challenge: the battery','w3',INK,84);
 batt(700,520,560,280,lerp(1,.25,E(S('w3','very little')-.5,5)),TEAL);
 tx('small',1500,330,90,{al:'center',col:BLUE,k:Q('w3','small')});tx('+ little power',1500,480,84,{al:'center',col:TEAL,k:Q('w3','very little')});tx('= lasts longer',1500,630,84,{al:'center',col:RED,k:Q('w3','as long')});
}
function ph1(){
 hd('The smartphone','p1',BLUE,100);phone(620,960,1.8,()=>{});
 tx('a computer',1400,420,140,{al:'center',col:RED,k:Q('p1','Yes')});tx('a real one',1400,600,130,{al:'center',col:TEAL,k:Q('p1','real one')});
 tick(1400,790,E(S('p1','real one')+.2,.4),3);
}
function ph2(){
 hd('Same plan, inside a phone','p2',INK,88);
 phone(960,960,1.7,()=>{tx('chip',0,-180,60,{al:'center',col:BLUE})});
 [['touch screen',0],['microphone',1],['camera',2],['motion sensors',3]].forEach(([s,i])=>tag(s,340,300+i*120+140,Q('p2','Input',i*.35),{bg:CR,z:50,seed:1450+i}));
 tx('Input',340,250,70,{al:'center',col:RED,k:Q('p2','Input')});
 tag('Processing: chip',1500,380,Q('p2','Processing'),{bg:CB,z:46,seed:1460});
 tag('Output: screen, speaker',1500,540,Q('p2','Output'),{bg:CG,z:46,seed:1461});
 tag('Storage: photos, apps',1500,700,Q('p2','Storage'),{bg:CY,z:46,seed:1462});
}
function ph3(){
 hd('A phone also has radios','p3',INK,88);phone(960,960,1.5,()=>{});
 const w=(x,y,n,k)=>{for(let i=0;i<n;i++)sk(el(x,y,40+i*34,40+i*34,-2.2,-.9),{w:9,col:BLUE,seed:1470+i,pr:k})};
 sk([[300,700],[340,520],[380,700]],{w:10,seed:1475,pr:Q('p3','mobile network')});sk([[320,640],[360,640]],{w:6,seed:1476,pr:Q('p3','mobile network')});
 tag('mobile network',340,800,Q('p3','mobile network'),{bg:CB,z:50,seed:1477});
 w(1500,560,3,Q('p3','Wi-Fi',0));tag('Wi-Fi',1500,640,Q('p3','Wi-Fi'),{bg:CG,z:50,seed:1478});
 tag('Bluetooth',1400,790,Q('p3','Bluetooth'),{bg:CY,z:50,seed:1479});
 at(1500,230,Q('p3','satellites'),()=>{sk(rr(-30,-24,60,48,6),{closed:1,fill:GREY,seed:1480,w:6});sk(rr(-110,-14,70,28,4),{closed:1,fill:'#3E67F0',seed:1481,w:5});sk(rr(40,-14,70,28,4),{closed:1,fill:'#3E67F0',seed:1482,w:5})});tag('where you are',1500,350,Q('p3','where you are'),{bg:CR,z:46,seed:1483});
}
function ph4(){
 hd('Fast, but cool and careful','p4',RED,90);
 phone(400,940,1.6,()=>{batt(0,-190,90,46,.8,TEAL)});
 pan(1250,380,1000,260,Q('p4','watt'),()=>{tx('watt',-470,-40,110,{al:'left',col:BLUE});tx('= electricity used per second',-290,-40,46,{al:'left'});tx('a phone chip: a few watts',0,75,64,{al:'center',col:RED})},WHITE,1490);
 tag('fits in a pocket',1000,720,Q('p4','pocket'),{bg:CY,z:56,seed:1491});tag('runs on a battery',1000,850,Q('p4','battery'),{bg:CG,z:56,seed:1492});tag('cool and careful',1000,980,Q('p4','cool'),{bg:CR,z:56,seed:1493});
}
function ph5(){
 hd('Mobile devices','p5',BLUE,104);
 phone(500,900,1.5,()=>{});
 at(1250,900,Q('p5','tablet'),()=>{sk(rr(-330,-480,660,480,40),{closed:1,fill:INK,seed:1500});sk(rr(-298,-448,596,416,14),{closed:1,fill:'#BFD3FA',seed:1501,w:4});sk(el(-316,-240,8),{closed:1,fill:WHITE,seed:1502,w:3})});
 tag('phone',500,990,Q('p5','phone',-.3),{bg:CY,z:52,seed:1503});tag('tablet: a bigger screen',1250,990,Q('p5','bigger'),{bg:CB,z:52,seed:1504});
 tx('carry it around',1500,260,70,{al:'center',col:RED,k:Q('p5','carry')});
}
function ph6(){
 hd('A surprise','p6',RED,104);
 pan(520,560,640,620,Q('p6','nineteen'),()=>{tx('1985',0,-240,110,{al:'center',col:GREY});at(0,250,1,()=>{srack(-110,0,.8);srack(110,0,.8)});tx('fastest supercomputer',0,300,44,{al:'center',col:GREY})},WHITE,1510);
 tx('<',960,560,220,{al:'center',col:RED,k:Q('p6','surprise',.2)});
 pan(1400,560,640,620,Q('p6','phone'),()=>{tx('today',0,-240,110,{al:'center',col:TEAL});phone(0,220,1.1,()=>{});tx('a phone',0,300,44,{al:'center',col:TEAL})},'#E2F5EC',1511);
 tx('more sums per second',960,960,66,{al:'center',col:BLUE,k:Q('p6','sums')});
}
// ---------- memory numbers
function mem1(){
 hd('The small chip','n1',BLUE,100);
 chip(620,520,3.4);tx('2 KB',620,930,130,{al:'center',col:RED,k:Q('n1','two kilobytes')});
 tx('about 2 000 bytes',1340,520,92,{al:'center',col:INK,k:Q('n1','two thousand')});
}
function mem2(){
 hd('The phone','n2',BLUE,100);
 phone(620,960,2.2,()=>{});tx('8 GB',1300,400,180,{al:'center',col:RED,k:Q('n2','eight gigabytes')});
 tx('1 GB = 1 000 000 000 bytes',1300,590,60,{al:'center',col:GREY,k:Q('n2','A gigabyte')});
 tx('8 000 000 000 bytes',1300,740,84,{al:'center',col:INK,k:Q('n2','eight billion')});
}
function mem3(){
 hd('How many times more?','n3',INK,92);
 tx('8 000 000 000',960,300,150,{al:'center',col:BLUE,k:Q('n3','Divide')});tx('÷  2 000',960,470,150,{al:'center',col:RED,k:Q('n3','two thousand',-.2)});
 sk([[420,560],[1500,560]],{w:10,seed:1520,pr:E(S('n3','you get')-.3,.4)});
 tx('= 4 000 000',960,700,190,{al:'center',col:TEAL,k:Q('n3','four million')});
 tag('about four million times more',960,890,Q('n3','four million',.6),{bg:CY,z:62,seed:1521});chip(300,900,.9*Q('n3','tiny chip'));
 tx('still enough for a thermostat',1150,1010,50,{al:'center',col:GREY,k:Q('n3','tiny chip')});
}
// ---------- laptops and desktops
function pc1(){
 hd('The personal computer','l1',BLUE,96);ground(900,80,1840,1540);
 desk(620,900,1.35);person(150,900,1.0,'#C95D8A',0);
 at(1300,900,Q('l1','lap'),()=>{person(0,0,1.3,BLUE,0);at(10,-50,1,()=>laptop(0,0,.42))});
 tag('at a desk',620,990,Q('l1','desk'),{bg:CY,z:52,seed:1530});tag('on a lap',1300,990,Q('l1','lap'),{bg:CB,z:52,seed:1531});
 tx('one person at a time',960,250,84,{al:'center',col:RED,k:Q('l1','one person')});
}
function pc2(){
 hd('Two shapes','l2',INK,104);
 desk(480,900,1.35);laptop(1330,900,1.2);
 tag('desktop: plugged into the wall',480,990,Q('l2','desktop'),{bg:CY,z:46,seed:1540});
 tag('laptop: everything in one case',1250,990,Q('l2','laptop'),{bg:CB,z:46,seed:1541});
 at(900,560,Q('l2','plugged'),()=>{sk([[-30,0],[-80,-60],[-130,-60]],{w:9,seed:1542});sk(rr(-60,-16,44,32,6),{closed:1,fill:INK,seed:1543,w:4})});
 batt(1330,470,170,80,.8,TEAL);
}
function pc3(){
 hd('Each shape is a trade','l3',RED,92);
 tx('laptop',660,230,80,{al:'center',col:BLUE});tx('desktop',1460,230,80,{al:'center',col:TEAL});
 [['carry it',['yes','no'],'portable'],['cooling',['tight','roomy'],'harder to cool'],['upgrades',['hard','easy'],'harder to upgrade'],['cost, same speed',['more','less'],'costs less']].forEach(([r,[a,b],w],i)=>{const y=380+i*160,k=Q('l3',w,-.3);tx(r,960,y-50,46,{al:'center',col:GREY,k});pan(560,y+10,360,90,k,()=>tx(a,0,0,54,{al:'center',col:a=='no'?RED:INK}),WHITE,1550+i);pan(1360,y+10,360,90,k,()=>tx(b,0,0,54,{al:'center',col:b=='no'?RED:INK}),WHITE,1560+i)});
}
function pc4(){
 hd('Power used','l4',INK,104);
 const w=(y,v,col,s,l,sd,id)=>{tx(l,300,y,66,{al:'right',col,k:Q('l4',id)});const k=E(S('l4',id),.8);sk(rr(360,y-50,v*k,100,20),{closed:1,fill:col,seed:sd,w:8})};
 w(400,160,BLUE,0,'laptop',1570,'tens of watts');w(640,960,TEAL,0,'desktop',1571,'few hundred');
 tx('tens of watts',570,400,56,{al:'left',col:INK,k:Q('l4','tens of watts')});tx('a few hundred watts',1360,640,52,{al:'left',col:INK,k:Q('l4','few hundred')});
 at(1000,880,Q('l4','big game'),()=>{sk(rr(-120,-90,240,180,24),{closed:1,fill:INK,seed:1572});sk(rr(-95,-68,190,136,10),{closed:1,fill:'#BFD3FA',seed:1573,w:4});tx('big game',0,160,56,{al:'center',col:RED})});
}
function pc5(){
 hd('General purpose','l5',RED,100);
 laptop(480,800,1.4);
 [['a letter',()=>{sk(rr(-50,-62,100,124,6),{closed:1,fill:WHITE,seed:1580,w:6});for(let i=0;i<4;i++)sk([[-30,-36+i*22],[30,-36+i*22]],{w:5,seed:1581+i})},'letter'],['a video',()=>{sk(rr(-70,-50,140,100,12),{closed:1,fill:INK,seed:1590});sk([[-14,-26],[30,0],[-14,26]],{closed:1,fill:RED,seed:1591,w:4})},'video'],['a game',icoGame,'game']].forEach(([s,f,w],i)=>{const y=310+i*240;pan(1300,y,640,190,Q('l5',w,-.2),()=>{at(-200,0,.85,f);tx(s,80,0,66,{al:'left'})},WHITE,1595+i);arrow(840,y<500?y+80:y>500?y-80:y,960,y,E(S('l5',w)-.3,.3),GREY,1600+i)});
 tag('change the program',480,960,Q('l5','changing'),{bg:CY,z:56,seed:1605});
}
// ---------- consoles, boards
function con1(){
 hd('Built for one main job','c1',RED,92);
 consol(520,720,1.9);pad(1400,760,1.9,.05);
 [['processor',CB,'processor',440,250],['graphics chip',CR,'graphics chip',440,700],['storage',CG,'storage',440,1150],['controller',CY,'controller',800,1080]].forEach(([s,c,w,y,x],i)=>tag(s,i==3?1400:x,i==3?960:y,Q('c1',w),{bg:c,z:52,seed:1610+i}));
 tx('games',960,250,130,{al:'center',col:GOLD,k:Q('c1','games')});
}
function con2(){
 hd('Every one built the same way','c2',BLUE,84);ground(800,80,1840,1620);
 [0,1,2].forEach(i=>consol(270+i*440,800,1.2*Q('c2','same way',i*.15)));
 tag('same inside',660,880,Q('c2','same way'),{bg:CG,z:58,seed:1620});
 person(1500,800,1.6,'#7A4FC9',0);bubble(['I know exactly','what to make for.'],1480,420,Q('c2','exactly'),{z:50,tail:1});
 tag('less freedom, a steady target',960,980,Q('c2','trade'),{bg:CY,z:58,seed:1621});
}
function con3(){
 hd('A computer in a costume','c3',RED,96);
 chip(700,640,3);at(700,470,Q('c3','costume'),()=>{sk([[-60,0],[0,-150],[60,0]],{closed:1,fill:GOLD,seed:1630,w:7});sk(el(0,-155,14),{closed:1,fill:RED,seed:1631,w:4})});
 pad(1400,760,1.8,-.1);tx('same plan, shaped for play',1100,960,76,{al:'center',col:BLUE,k:Q('c3','same plan')});
}
function sbc1(){
 hd('A computer the size of a card','r1',TEAL,84);
 at(960,600,1.7*Q('r1','single-board computer',-.3),()=>{sk(rr(-270,-176,540,346,20),{closed:1,fill:'#F4F0E8',seed:1640,w:5,al:.6});board(0,0,1);});
 tag('about the size of a credit card',960,980,Q('r1','credit card'),{bg:CY,z:60,seed:1641});
}
function sbc2(){
 hd('Everything on one board','r2',INK,92);
 board(640,620,1.3);
 [['processor',CB,'processor',330],['memory',CG,'memory',470],['storage',CY,'storage',610],['sockets for cables',CR,'sockets',750],['cheap, for learning',CR,'cheap',890]].forEach(([s,c,w,y],i)=>tag(s,1330,y,Q('r2',w),{bg:c,z:52,seed:1650+i}));
}
function sbc3(){
 hd('Build your own gadgets','r3',BLUE,96);
 [[()=>{sk(rr(-50,-50,100,100,10),{closed:1,fill:'#C98F5A',seed:1660});flower(0,-110,.8,RED)},'waters a plant','robot'],[()=>{sk([[0,0],[0,-130]],{w:9,seed:1661});sk(el(0,-165,34),{closed:1,fill:GOLD,seed:1662,w:6});sk(rr(-50,-80,100,50,6),{closed:1,fill:WHITE,seed:1663,w:5})},'garden weather station','weather station'],[()=>srack(0,60,.35),'a small server at home','server']].forEach(([f,s,w],i)=>pan(340+i*620,470,520,560,Q('r3',w,-.2),()=>{at(0,80,1.4,f);tx(s,0,220,44,{al:'center'})},WHITE,1670+i));
 tx('practise programming',960,920,76,{al:'center',col:RED,k:Q('r3','programming')});
}
// ---------- trade-offs
function tr1(){
 hd('A bargain between four things','t1',INK,84);
 [['speed',()=>{sk(el(0,0,80,80,Math.PI,Math.PI*2),{w:10,seed:1700});sk([[0,0],[Math.cos(-1)*62,Math.sin(-1)*62]],{w:9,col:RED,seed:1701})},CY],['power use',()=>{sk([[10,-70],[-40,10],[0,10],[-10,80],[50,-20],[8,-20]],{closed:1,fill:GOLD,seed:1702,w:7})},CB],['size',()=>{sk(rr(-80,-50,160,100,8),{closed:1,fill:CG,seed:1703});sk([[-80,70],[80,70]],{w:7,seed:1704})},CG],['cost',()=>{sk(el(0,0,66),{closed:1,fill:GOLD,seed:1705,w:8});tx('$',0,4,80,{al:'center'})},CR]].forEach(([s,f,c],i)=>pan(240+i*480,470,400,460,Q('t1',s==='power use'?'power use':s,-.2),()=>{at(0,-70,1.3,f);tx(s,0,150,62,{al:'center'})},c,1710+i));
}
function tr2(){
 hd('You cannot have everything','t2',RED,92);
 pan(340,500,520,600,Q('t2','fast chip',-.2),()=>{chip(0,-60,1.4);for(let i=0;i<3;i++)sk([0,1,2,3,4].map(j=>[-60+i*60+Math.sin(j*1.4+T*7+i)*10,-160-j*25]),{w:8,col:RED,seed:1720+i});tx('fast = hot, hungry',0,190,44,{al:'center'})},WHITE,1725);
 pan(960,500,520,600,Q('t2','tiny battery',-.2),()=>{batt(0,-40,300,150,.15);tx('tiny battery,',0,130,44,{al:'center'});tx('hungry chip',0,180,44,{al:'center'})},WHITE,1726);
 pan(1580,500,520,600,Q('t2','cheap chip',-.2),()=>{chip(0,-80,1.2);tx('$',0,-80,1,{a:0});tx('cheap',0,90,64,{al:'center',col:TEAL});tx('not the fastest',0,170,44,{al:'center'})},WHITE,1727);
 tag('designers choose what matters most',960,940,Q('t2','designers'),{bg:CY,z:60,seed:1728});
}
function tr3(){
 hd('Each job picks different priorities','t3',BLUE,84);
 [[()=>micro(0,110,.42),'microwave','low cost, small size','speed: who cares',CY],[()=>phone(0,160,.7,()=>{}),'phone','low power, good speed','',CB],[()=>srack(0,160,.6),'supercomputer','top speed','pays: size, cost, power',CR]].forEach(([f,w,a,b,c],i)=>pan(340+i*620,470,520,620,Q('t3',w,-.2),()=>{at(0,-120,1.2,f);tx(w,0,115,52,{al:'center',col:GREY});tx(a,0,180,42,{al:'center',col:INK});if(b)tx(b,0,235,42,{al:'center',col:RED})},c,1730+i));
}
function tr4(){
 hd('Two thought experiments','t4',INK,90);
 pan(520,500,760,640,Q('t4','supercomputer chip',-.3),()=>{at(-170,-20,.6,()=>watch(0,0,1));chip(140,-70,1.4);batt(0,130,260,100,0,RED);tx('flat in minutes, too hot',0,265,46,{al:'center',col:RED})},WHITE,1740);
 pan(1400,500,760,640,Q('t4','microwave chip',-.3),()=>{chip(-160,-30,1.3);at(120,40,.5,()=>cloud(0,0,1,WHITE));tx('weather forecast',120,-140,44,{al:'center',col:BLUE});tx('for tomorrow...',120,-90,44,{al:'center',col:GREY});tx('arrives next week',0,260,46,{al:'center',col:RED});},WHITE,1741);
 tx('too much',520,930,64,{al:'center',col:RED,k:Q('t4','flat')});tx('too little',1400,930,64,{al:'center',col:RED,k:Q('t4','long after')});
}
// ---------- servers
function sv1(){
 hd('A computer for thousands','s1',BLUE,96);
 person(300,760,1.6,'#C95D8A',0);tx('one user',300,930,56,{al:'center',col:GREY,k:Q('s1','one person')});
 for(let i=0;i<24;i++){const k=Q('s1','thousands',-.2+i*.04);person(800+(i%8)*110,520+Math.floor(i/8)*170,.5*k,[BLUE,RED,TEAL,GOLD,'#7A4FC9'][i%5],0)}
 tx('thousands at once',1190,270,84,{al:'center',col:RED,k:Q('s1','thousands')});
 srack(1650,960,1.35*Q('s1','server'));tag('the server',1650,1040,Q('s1','The server'),{bg:CY,z:50,seed:1750});
}
function sv2(){
 hd('Like a restaurant','s2',RED,104);ground(880,80,1840,1760);
 person(360,880,1.7,BLUE,Math.sin(T*3)*10);
 bubble(['I would like','a web page!'],420,360,Q('s2','customer'),{z:52,tail:-1});
 at(1250,880,Q('s2','kitchen'),()=>{sk(rr(-330,-420,660,420,20),{closed:1,fill:'#F3DDB6',seed:1760});sk(rr(-270,-280,540,40,6),{closed:1,fill:GREY,seed:1761});chefHat(0,-300,1.2);sk(el(-110,-120,60,14),{closed:1,fill:WHITE,seed:1762,w:6});sk(el(110,-120,60,14),{closed:1,fill:WHITE,seed:1763,w:6})});
 tx('kitchen',1250,1030,52,{al:'center',col:GREY,k:Q('s2','kitchen')});tx('customer',360,1030,52,{al:'center',col:GREY,k:Q('s2','customer')});
 arrow(640,560,900,560,E(S('s2','you ask')-.2,.5),RED,1764);arrow(900,700,640,700,E(S('s2','sends it back')-.3,.5),TEAL,1765);
}
function sv3(){
 hd('Client and server','s3',INK,100);
 pan(500,500,620,640,Q('s3','client'),()=>{phone(0,235,.85,()=>{});tx('client',0,-230,90,{al:'center',col:BLUE});tx('asks',0,-150,54,{al:'center',col:GREY})},WHITE,1770);
 pan(1420,500,620,640,Q('s3','answers'),()=>{srack(0,235,.7);tx('server',0,-230,90,{al:'center',col:RED});tx('answers',0,-150,54,{al:'center',col:GREY})},WHITE,1771);
 tx('customer = client',500,920,60,{al:'center',col:BLUE,k:Q('s3','Your phone')});tx('kitchen = server',1420,920,60,{al:'center',col:RED,k:Q('s3','Your phone',.4)});
}
function sv4(){
 hd('A request, an answer','s4',BLUE,96);
 phone(300,880,1.5,()=>{});srack(1480,900,1.3);
 const r=E(S('s4','request'),1.2),a=E(S('s4','sends it back'),1.2);
 const X0=470,X1=1290;const env=(x,y,c,l)=>{sk(rr(x-50,y-36,100,72,8),{closed:1,fill:c,seed:1780+Math.floor(x),w:6});tx(l,x,y,34,{al:'center'})};
 sk([[470,500],[1290,500]],{w:6,col:GREY,seed:1781});sk([[470,680],[1290,680]],{w:6,col:GREY,seed:1782});
 if(T>S('s4','request')&&T<S('s4','finds the page'))env(lerp(470,1290,r),500,CB,'ask');
 if(T>S('s4','sends it back'))env(lerp(1290,470,a),680,CG,'page');
 tag('please send me this page',880,380,Q('s4','request'),{bg:CB,z:50,seed:1783});tag('here it is',880,780,Q('s4','sends it back'),{bg:CG,z:50,seed:1784});
 tx('a fraction of a second',880,900,72,{al:'center',col:RED,k:Q('s4','fraction')});
 if(T>S('s4','many other')){for(let i=0;i<5;i++)person(640+i*130,1040,.4,[BLUE,RED,TEAL,GOLD,'#7A4FC9'][i],0)}
}
function sv5(){
 hd('Nobody sits at a server','s5',INK,90);
 srack(1400,960,1.8*Q('s5','rack',-.4));
 [['no screen',()=>{sk(rr(-50,-36,100,72,8),{closed:1,fill:'#EAF1FF',seed:1790,w:6})},'no screen',400],['no keyboard',()=>{sk(rr(-60,-24,120,48,8),{closed:1,fill:WHITE,seed:1791,w:6});for(let i=0;i<5;i++)sk([[-44+i*22,-4],[-38+i*22,-4]],{w:6,seed:1792+i})},'no keyboard',620],['no mouse',()=>{sk(el(0,0,34,48),{closed:1,fill:WHITE,seed:1800,w:6});sk([[0,-48],[0,-8]],{w:5,seed:1801})},'no mouse',840]].forEach(([s,f,w,y],i)=>{const k=Q('s5',w);at(400,y,k,()=>{at(-150,0,1.3,f);XX(-150,0,64,E(S('s5',w)+.3,.3));tx(s,90,0,56,{col:RED})})});
 tag('works all day and all night',760,980,Q('s5','all day'),{bg:CY,z:50,seed:1802});
}
function sv6(){
 hd('Built to keep running','s6',TEAL,92);
 [['power supply A',520,true],['power supply B',520,false]].forEach(([s,x],i)=>{const y=360+i*260;const fail=i==0&&T>S('s6','spare');pan(x,y,560,180,Q('s6','without stopping',-.1+i*.3),()=>{tx(s,0,-30,50,{al:'center',col:fail?GREY:INK});tx(fail?'failed':'working',0,40,50,{al:'center',col:fail?RED:TEAL})},fail?'#EEE':WHITE,1810+i);if(fail)XX(765,y,26,E(S('s6','spare'),.3))});
 tx('spare parts take over',520,830,60,{al:'center',col:BLUE,k:Q('s6','spare')});
 pan(1380,360,640,180,Q('s6','ordinary computer',-.3),()=>tx('an ordinary computer',0,0,56,{al:'center'}),WHITE,1812);
 tx('+',1380,490,100,{al:'center',col:RED,k:Q('s6','job',-.5)});
 pan(1380,620,640,180,Q('s6','the job',-.2),()=>tx('the job: answer requests',0,0,52,{al:'center'}),CY,1813);
 tx('= a server',1380,830,110,{al:'center',col:RED,k:Q('s6','the job')});
}
function sv7(){
 hd('An online shop on a busy day','s7',INK,84);
 for(let i=0;i<18;i++){const t=S('s7','thousands')+i*.18,k=Q('s7','thousands',i*.18);person(120+(i%6)*100,420+Math.floor(i/6)*160,.45*k,[BLUE,RED,TEAL,GOLD,'#7A4FC9','#C95D8A'][i%6],0)}
 tx('customers',360,260,60,{al:'center',col:GREY,k:Q('s7','thousands')});
 pan(900,560,300,260,Q('s7','load balancer'),()=>{tx('load',0,-50,56,{al:'center',col:RED});tx('balancer',0,20,56,{al:'center',col:RED});tx('gives each one to...',0,95,30,{al:'center',col:GREY})},'#FFF3C4',1820);
 for(let i=0;i<3;i++){const y=320+i*240,k=Q('s7','many servers',i*.2);srack(1500,y+140,.55*k);if(T>S('s7','not busy')+i*.3||true){arrow(1060,560,1340,y+(y<560?20:y>560?-20:0)+60,E(S('s7','hands')+.2,.3)*k,GREY,1830+i)}}
 tag('not busy',1700,960,Q('s7','not busy'),{bg:CG,z:56,seed:1835});
}
// ---------- data centre
function dc1(){
 hd('A data center','d1',BLUE,104);
 for(let r=2;r>=0;r--)for(let c=0;c<6;c++){const k=Q('d1','rows of racks',-.2+r*.3+c*.05)*(.85-r*.13);srack(260+c*280+r*60,720+r*-150+(r==0?190:r==1?130:80),k,6)}
 tag('thousands of servers',960,980,Q('d1','thousands'),{bg:CY,z:58,seed:1840});
 tag('stacked like pizza boxes',1400,250,Q('d1','pizza'),{bg:CR,z:56,seed:1841});
}
function dc2(){
 hd('One rack, measured','d2',INK,96);
 const k=Q('d2','one U',-.5);at(620,1000,k,()=>{sk(rr(-130,-760,260,760,10),{closed:1,fill:'#7D8393',seed:1850,w:8});for(let r=0;r<42;r++){sk(rr(-110,-740+r*17.3,220,14,2),{closed:1,fill:r==40?GOLD:'#C9CFDC',seed:1851+r,w:2})}});
 tag('1 U ≈ 4.5 cm',1300,460,Q('d2','one U'),{bg:CY,z:64,seed:1900});
 tag('42 U in a common rack',1300,640,Q('d2','forty-two'),{bg:CB,z:64,seed:1901});
 tag('about 2 m high',1300,820,Q('d2','two metres'),{bg:CG,z:64,seed:1902});
 sk([[840,250],[840,1000]],{w:8,col:RED,seed:1903,pr:E(S('d2','two metres')-.3,.5)});
}
function dc3(){
 hd('Heat, backup, cables','d3',RED,104);
 [['cooling',()=>{for(let i=0;i<3;i++)sk([[-50+i*50,-70],[-50+i*50,70]],{w:9,col:BLUE,seed:1910+i});sk([[-80,0],[80,0]],{w:9,col:BLUE,seed:1914});sk([[-56,-56],[56,56]],{w:9,col:BLUE,seed:1915});sk([[56,-56],[-56,56]],{w:9,col:BLUE,seed:1916})},'cooling',CB,'heat'],['backup power',()=>{batt(0,0,200,100,1,TEAL)},'backup power',CG,'backup power'],['network cables',()=>{for(let i=0;i<5;i++)sk([[-100,-60+i*30],[-30,-60+i*30+Math.sin(i)*20],[40,-40+i*30],[100,-60+i*30]],{w:8,col:[RED,BLUE,GOLD,TEAL,INK][i],seed:1920+i})},'network cables',CY,'network cables']].forEach(([s,f,l,c,w],i)=>pan(340+i*620,480,520,560,Q('d3',w,-.2),()=>{at(0,-60,1.6,f);tx(s,0,170,52,{al:'center'})},c,1925+i));
 tx('almost all the electricity becomes heat',960,930,64,{al:'center',col:RED,k:Q('d3','heat')});
}
function dc4(){
 hd('The cloud','d4',BLUE,104);
 cloud(560,450,1.8,'#fff');tx('?',560,450,140,{al:'center',col:GREY,k:Q('d4','cloud')});
 if(T>S('d4','not in the sky'))XX(560,450,170,E(S('d4','not in the sky'),.4));
 arrow(800,620,1000,720,E(S('d4','other people'),.5),INK,1930);
 at(1300,900,Q('d4','other people'),()=>{sk(rr(-260,-380,520,380,10),{closed:1,fill:'#D6DBE8',seed:1931,w:8});for(let r=0;r<3;r++)for(let c=0;c<4;c++)sk(rr(-220+c*110,-340+r*110,80,80,4),{closed:1,fill:Math.sin(T*3+r+c)>0?'#FFE9A8':'#9FB2E0',seed:1932+r*4+c,w:4})});
 tx("other people's computers",1300,985,50,{al:'center',col:RED,k:Q('d4','other people')});tag('you use them over the internet',600,860,Q('d4','internet'),{bg:CY,z:50,seed:1944});
}
function dc5(){
 hd('Something is working for you','d5',INK,88);
 [[()=>{sk(rr(-80,-60,160,120,14),{closed:1,fill:INK,seed:1950});sk([[-20,-30],[34,0],[-20,30]],{closed:1,fill:RED,seed:1951,w:4})},'watch a video','video'],[()=>{sk(rr(-70,-70,140,140,10),{closed:1,fill:WHITE,seed:1952,w:7});sk([[-60,50],[-20,0],[10,30],[30,10],[60,50]],{w:7,col:TEAL,seed:1953});sk(el(30,-30,14),{closed:1,fill:GOLD,seed:1954,w:3})},'open a photo','photo'],[()=>{sk(el(-10,-10,50),{w:11,seed:1955});sk([[26,26],[70,70]],{w:14,seed:1956})},'search the web','search']].forEach(([f,s,w],i)=>{pan(340+i*620,330,520,300,Q('d5',w,-.2),()=>{at(0,-30,1.3,f);tx(s,0,110,50,{al:'center'})},WHITE,1960+i);arrow(340+i*620,500,960,700,E(S('d5',w)+.1,.3),GREY,1965+i)});
 at(960,860,Q('d5','doing the work'),()=>{sk(rr(-180,-130,360,150,10),{closed:1,fill:'#D6DBE8',seed:1970,w:7});for(let c=0;c<5;c++)sk(rr(-150+c*62,-104,48,100,3),{closed:1,fill:Math.sin(T*3+c)>0?'#FFE9A8':'#9FB2E0',seed:1971+c,w:4})});tx('a server, doing the work',1400,900,56,{col:RED,k:Q('d5','doing the work')});
}
// ---------- mainframe
function mf1(){
 hd('The mainframe','m1',BLUE,104);mainf(960,1000,1.5*Q('m1','mainframe',-.4));
 tag('very reliable',330,420,Q('m1','reliable'),{bg:CG,z:58,seed:1980});tag('many small jobs at once',1500,330,Q('m1','small jobs'),{bg:CY,z:54,seed:1981});tag('transactions',1500,500,Q('m1','transactions'),{bg:CR,z:62,seed:1982});
}
function mf2(){
 hd('One transaction','m2',RED,104);
 pan(500,480,720,470,Q('m2','money',-.4),()=>{tx('move money',0,-150,60,{al:'center',col:GREY});tx('account A  →  account B',0,-50,60,{al:'center'});tx('50',0,70,110,{al:'center',col:BLUE});tick(220,150,E(S('m2','correctly')+.4,.4),1.4)},WHITE,1990);
 pan(1420,480,720,470,Q('m2','seat',-.4),()=>{tx('book a seat',0,-150,60,{al:'center',col:GREY});tx('flight 88, seat 14C',0,-40,58,{al:'center'});tx('14C',0,70,110,{al:'center',col:TEAL});tick(220,150,E(S('m2','correctly')+.6,.4),1.4)},WHITE,1991);
 tag('recorded correctly, or not at all',960,930,Q('m2','correctly'),{bg:CY,z:62,seed:1992});
}
function mf3(){
 hd('Who uses them','m3',INK,104);
 [[()=>bank(0,0,1),'banks','Banks'],[()=>plane(0,-60,1),'airlines','airlines'],[()=>shop(0,0,1),'large shops','shops']].forEach(([f,s,w],i)=>pan(340+i*620,450,520,480,Q('m3',w,-.2),()=>{at(0,110,1.2,f);tx(s,0,180,58,{al:'center'})},WHITE,2000+i));
 tag('reliability',560,880,Q('m3','reliability'),{bg:CG,z:62,seed:2010});tag('accuracy',1040,880,Q('m3','accuracy'),{bg:CB,z:62,seed:2011});tag('runs for years, checks for errors',900,990,Q('m3','years'),{bg:CY,z:46,seed:2012});
}
function mf4(){
 hd('A different job, a different design','m4',BLUE,80);
 pan(500,480,700,560,Q('m4','not the best'),()=>{at(0,60,.9,()=>hall(0,0,.6,2,3));tx('giant calculations',0,-190,60,{al:'center',col:RED});tx('supercomputer',0,230,48,{al:'center',col:GREY})},WHITE,2020);
 pan(1420,480,700,560,Q('m4','records'),()=>{at(0,110,.8,()=>mainf(0,0,.6));tx('keeping records',0,-210,60,{al:'center',col:TEAL});tx('safe and correct',0,-140,50,{al:'center',col:GREY});tx('mainframe',0,230,48,{al:'center',col:GREY})},'#E2F5EC',2021);
 tx('while many people use it at once',960,930,64,{al:'center',col:RED,k:Q('m4','at once')});
}
// ---------- supercomputer
function sc1(){
 hd('The supercomputer','u1',RED,104);
 const k=Q('u1','supercomputer',-.4);hall(960,960,1.7*k,3,6);
 for(let i=0;i<6;i++)sk([[360+i*40,250],[600+i*160,330],[1500-i*30,250]],{w:6,col:BLUE,seed:2030+i,pr:E(S('u1','one enormous')-.6,.8)});
 tag('one enormous problem',960,230,Q('u1','enormous problem'),{bg:CY,z:62,seed:2040});
}
function sc2(){
 hd('What problems?','u2',INK,104);
 [[()=>{at(0,0,1,()=>cloud(0,0,.6,WHITE));sk(el(60,-80,30),{closed:1,fill:GOLD,seed:2050,w:5});for(let i=0;i<3;i++)sk([[-70+i*50,60],[-80+i*50,100]],{w:7,col:BLUE,seed:2051+i})},'tomorrow\'s weather','weather'],[()=>{sk([[0,-60],[52,-30],[52,30],[0,60],[-52,30],[-52,-30]],{closed:1,fill:CG,seed:2060,w:7});sk(rr(-110,40,90,40,20),{closed:1,fill:RED,seed:2061,w:6})},'a new medicine','medicine'],[()=>{plane(0,0,.5);for(let i=0;i<4;i++)sk([[-150,-60+i*40],[150,-70+i*40]],{w:5,col:BLUE,seed:2062+i,amp:4})},'air around a plane','aeroplane'],[()=>{for(let i=0;i<60;i++){const a=i*.35,r=8+i*1.3;sk(el(Math.cos(a)*r,Math.sin(a)*r*.7,3),{closed:1,fill:GOLD,seed:2070+i,w:2})}},'how galaxies form','galaxies']].forEach(([f,s,w],i)=>pan(250+i*475,480,420,500,Q('u2',w,-.2),()=>{at(0,-30,1.5,f);tx(s,0,170,42,{al:'center'})},WHITE,2100+i));
}
function sc3(){
 hd('Thousands of computers, working as one','u3',BLUE,76);
 for(let r=0;r<4;r++)for(let c=0;c<10;c++){const x=280+c*150,y=330+r*150,k=Q('u3','thousands',-.6+(r*10+c)*.03);if(c<9)sk([[x+30,y],[x+120,y]],{w:5,col:GREY,seed:2110+r*10+c,pr:k});if(r<3)sk([[x,y+30],[x,y+120]],{w:5,col:GREY,seed:2150+r*10+c,pr:k});at(x,y,k,()=>{sk(rr(-34,-28,68,56,8),{closed:1,fill:Math.sin(T*3+r*2+c)>.3?'#FFE9A8':CB,seed:2200+r*10+c,w:5})})}
 tag('not one giant chip',440,900,Q('u3','not one'),{bg:CR,z:50,seed:2240});tag('called nodes',940,900,Q('u3','nodes'),{bg:CY,z:50,seed:2241});tag('a very fast network',1400,900,Q('u3','fast network'),{bg:CB,z:50,seed:2242});
}
function sc4(){
 hd('Split the job','u4',INK,104);
 pan(280,520,300,460,Q('u4','Split',-.2),()=>{tx('one huge',0,-100,50,{al:'center'});tx('job',0,-40,50,{al:'center'});for(let i=0;i<4;i++)sk([[-90,30+i*30],[90,30+i*30]],{w:7,seed:2250+i})},WHITE,2255);
 for(let i=0;i<6;i++){const y=260+i*100,k=Q('u4','Give one piece',i*.15);arrow(440,520,720,y,E(S('u4','Split')+i*.1,.3),GREY,2260+i);at(900,y,k,()=>{sk(rr(-70,-34,140,68,10),{closed:1,fill:CB,seed:2270+i,w:6});tx('page '+(i+1),0,0,42,{al:'center'})});if(T>S('u4','gather')){arrow(980,y,1300,520,E(S('u4','gather')+i*.08,.3),TEAL,2280+i)}}
 pan(1500,520,320,300,Q('u4','gather'),()=>{tx('answer',0,-20,64,{al:'center',col:TEAL});tick(0,80,E(S('u4','gather')+.6,.4),1.6)},'#E2F5EC',2290);
 tag('like a school, one page each',960,980,Q('u4','school'),{bg:CY,z:56,seed:2291});
}
function sc5(){
 hd('Measured in flops','u5',RED,104);
 tx('FLOPS',500,300,190,{al:'center',col:BLUE,k:Q('u5','flops')});
 tx('FLoating-point OPerations',500,450,50,{al:'center',col:GREY,k:Q('u5','floating-point')});tx('per Second',500,510,50,{al:'center',col:GREY,k:Q('u5','floating-point')});
 pan(1390,480,720,420,Q('u5','decimal',-.2),()=>{tx('one operation:',0,-130,56,{al:'center',col:GREY});tx('3.14 × 2.5 = 7.85',0,-20,80,{al:'center',col:RED,k:Q('u5','three point')});tx('a sum with decimal numbers',0,110,50,{al:'center',col:BLUE})},WHITE,2300);
 tx('flops = operations in one second',960,900,72,{al:'center',col:TEAL,k:Q('u5','per second',.3)});
}
function sc6(){
 hd('Prefixes','u6',INK,104);
 [['giga','one billion','10⁹',1],['tera','one thousand billion','10¹²',2],['peta','one million billion','10¹⁵',3],['exa','one billion billion','10¹⁸',4]].forEach(([n,d,e,i])=>{const w=['Giga','Tera','Peta','exa'][i-1],k=Q('u6',w,-.2),x=120+(i-1)*400,h=i*150;at(x+150,960,k,()=>{sk(rr(-130,-h,260,h,12),{closed:1,fill:[CY,CB,CG,CR][i-1],seed:2310+i,w:8});tx(n,0,-h-70,74,{al:'center',col:[TEAL,BLUE,'#7A4FC9',RED][i-1]});tx(e,0,-h/2,60,{al:'center'})});tx(d,x+150,1030,42,{al:'center',col:GREY,k})});
}
function sc7(){
 hd('Passed one exaflop','u7',RED,92);
 tx('1 000 000 000 000 000 000',960,380,110,{al:'center',col:INK,k:Q('u7','exaflop')});
 tx('that is 1 followed by 18 zeros',960,530,60,{al:'center',col:GREY,k:Q('u7','exaflop',.5)});
 at(960,800,Q('u7','twenty twenty-two'),()=>{sk(el(0,0,170),{closed:1,fill:GOLD,seed:2320,w:10});tx('2022',0,-20,110,{al:'center'});tx('first',0,70,56,{al:'center',col:RED})});
}
function sc8(){
 hd('How big is the machine?','u8',BLUE,90);
 hall(460,780,1.3,3,4);tag('a large hall',460,940,Q('u8','large hall'),{bg:CY,z:54,seed:2330});
 tag('hundreds of millions of dollars',1400,330,Q('u8','hundreds of millions'),{bg:CG,z:50,seed:2331});
 tag('tens of megawatts',1400,490,Q('u8','megawatts'),{bg:CR,z:56,seed:2332});
 tx('1 megawatt = 1 000 000 watts',1400,630,50,{al:'center',col:GREY,k:Q('u8','one million watts')});
 for(let i=0;i<10;i++){const k=Q('u8','many thousands',-.3+i*.06);at(900+i*75,880,k,()=>{sk([[-36,0],[-36,-50],[0,-86],[36,-50],[36,0]],{closed:1,fill:['#F7B7C0',CB,CY][i%3],seed:2340+i,w:5})})}
 tx('many thousands of homes',1250,990,54,{al:'center',col:TEAL,k:Q('u8','many thousands')});
}
function sc8b(){
 hd('Power check','u8b',RED,100);
 tx('20 000 000 W',960,290,130,{al:'center',col:BLUE,k:Q('u8b','twenty million')});tx('÷   5 W  (a phone)',960,450,110,{al:'center',col:RED,k:Q('u8b','five watts',-.4)});
 tx('= 4 000 000',960,640,150,{al:'center',col:TEAL,k:Q('u8b','four million')});
 for(let i=0;i<24;i++)phone(200+i*60,900,.2*Q('u8b','four million',-.4+i*.04),()=>{});
 tx('four million phones',960,980,64,{al:'center',col:GREY,k:Q('u8b','phones')});
}
function sc9(){
 hd('Feel one exaflop','u9',BLUE,104);
 earth(520,560,270);
 for(let i=0;i<14;i++){const a=i/14*6.283,x=520+Math.cos(a)*350,y=560+Math.sin(a)*350;at(x,y,Q('u9','every person',i*.05),()=>person(0,40,.5,[BLUE,RED,TEAL,GOLD,'#7A4FC9'][i%5],Math.sin(T*3+i)*10))}
 tx('8 000 000 000 people',1400,340,72,{al:'center',col:RED,k:Q('u9','eight billion')});tx('1 sum each second',1400,470,72,{al:'center',col:BLUE,k:Q('u9','one sum every')});
 tx('no stopping',1400,600,72,{al:'center',col:TEAL,k:Q('u9','without stopping')});tag('1 exaflop = 10¹⁸ sums a second',1200,920,Q('u9','billion billion'),{bg:CY,z:50,seed:2350});
}
function sc10(){
 hd('The division','ua',INK,104);
 tx('1 000 000 000 000 000 000',960,260,90,{al:'center',col:BLUE,k:Q('ua','Divide')});tx('÷  8 000 000 000',960,390,90,{al:'center',col:RED,k:Q('ua','eight billion',-.3)});
 sk([[300,470],[1620,470]],{w:9,seed:2360,pr:E(S('ua','you get')-.5,.4)});
 tx('≈ 125 000 000 seconds',960,590,110,{al:'center',col:TEAL,k:Q('ua','one hundred')});
 tx('= about 4 years',960,800,170,{al:'center',col:RED,k:Q('ua','four years')});
 tx('125 000 000 s ÷ 31 557 600 s per year ≈ 3.96',960,960,46,{al:'center',col:GREY,k:Q('ua','four years',.5)});
}
function sc11(){
 hd('One second versus four years','ub',RED,90);
 const k=E(S('ub','four years'),1.6);
 tx('supercomputer',80,330,60,{al:'left',col:BLUE,k:Q('ub','one second')});sk(rr(560,280,18,100,4),{closed:1,fill:BLUE,seed:2370,w:5});tx('1 second',640,330,56,{col:BLUE,k:Q('ub','one second')});
 tx('all of humanity',80,560,60,{al:'left',col:RED,k:Q('ub','all of humanity')});sk(rr(560,500,1150*k+10,120,20),{closed:1,fill:CR,seed:2371,w:7});tx('4 years',620+1150*k/2,560,66,{al:'center'});
 tag('no mistakes',700,880,Q('ub','no mistakes'),{bg:CG,z:62,seed:2372});tag('no sleep',1200,880,Q('ub','no sleep'),{bg:CY,z:62,seed:2373});
}
function sc12(){
 hd('Lesson 3, remembered','uc',BLUE,100);
 pan(520,520,700,640,Q('uc','ENIAC'),()=>{tx('ENIAC',0,-250,90,{al:'center',col:RED});for(let i=0;i<4;i++)at(-240+i*160,170,.9,()=>tube(0,0,.85,1));tx('18 000 tubes',0,280,50,{al:'center',col:GREY})},WHITE,2380);
 pan(1420,520,700,640,Q('uc','nodes'),()=>{tx('one node',0,-250,90,{al:'center',col:TEAL});chip(0,0,2);tx('faster than all of ENIAC',0,250,50,{al:'center',col:GREY})},'#E2F5EC',2381);
 tx('still as big as rooms',960,960,72,{al:'center',col:RED,k:Q('uc','as big as rooms')});
}
// ---------- side by side
function ld(){
 hd('The types, small to large','a1',BLUE,92);
 sk([[120,900],[1800,900]],{w:9,col:GREY,seed:2390});
 ladderIcons().forEach(([f,l],i)=>{const x=160+i*275;at(x,900,Q('a1','side by side',.1+i*.5),()=>f(0,0,1));tx(l,x,970,44,{al:'center',col:GREY})});
 ['How big?','How much electricity?','What job?'].forEach((s,i)=>tag(s,360+i*600,250,Q('a1','three questions',i*.3),{bg:[CY,CB,CG][i],z:54,seed:2391+i}));
}
const row=(y,cells,k,sd,cols=[760,560,560],fill=WHITE)=>{at(960,y,k,()=>{let x=-900;const CW=[380,300,560,560];cells.forEach((c,i)=>{sk(rr(x+10,-70,CW[i]-20,140,18),{closed:1,fill,seed:sd+i,w:6});tx(c,x+10+(CW[i]-20)/2,0,46,{al:'center',col:i?INK:RED});x+=CW[i]})})};
function tb1(){
 hd('Types, part one','a2',INK,104);
 ['Type','Size','Power','Job'].forEach((s,i)=>tx(s,[-710,-370,60,620][i]+960,220,46,{al:'center',col:GREY,k:Q('a2','Embedded',-.2)}));
 row(340,['Embedded','fingernail','tiny','one fixed job'],Q('a2','Embedded'),2400);
 row(520,['Wearable, phone','pocket','a few watts','many jobs'],Q('a2','Wearables and phones'),2410);
 row(700,['Laptop, desktop','desk','tens to hundreds of watts','many jobs, one user'],Q('a2','Laptops and desktops'),2420);
}
function tb2(){
 hd('Types, part two','a3',INK,104);
 ['Type','Size','Power','Job'].forEach((s,i)=>tx(s,[-710,-370,60,620][i]+960,220,46,{al:'center',col:GREY,k:Q('a3','Servers',-.2)}));
 row(340,['Server','a rack','runs all day','serves many people'],Q('a3','Servers'),2430);
 row(520,['Mainframe','cabinets','built to be reliable','records, exactly'],Q('a3','Mainframes'),2440);
 row(700,['Supercomputer','a whole hall','tens of megawatts','one giant problem'],Q('a3','Supercomputers'),2450);
}
function tb3(){
 hd('The job matters most','a4',RED,96);
 [['one fixed task','embedded|computers',()=>chip(0,-40,1.2),CY,'Embedded'],['many tasks','phones,|personal computers',()=>phone(0,90,.55,()=>{}),CB,'Phones and personal'],['one job, huge scale','servers, mainframes,|supercomputers',()=>srack(0,120,.5),CG,'Servers, mainframes']].forEach(([a,b,f,c,w],i)=>pan(340+i*620,460,500,600,Q('a4',w,-.2),()=>{at(0,-70,1.4,f);tx(a,0,130,50,{al:'center',col:RED});b.split('|').forEach((l,j)=>tx(l,0,195+j*50,42,{al:'center',col:GREY}))},c,2460+i));
}
// ---------- sorting a new machine
function db1(){
 hd('Sort a new machine','b1',INK,100);bell(560,940,2.4*Q('b1','doorbell',-.3));
 ['How big?','How much electricity?','What job?'].forEach((s,i)=>tag(s,1400,320+i*190,Q('b1','three questions',i*.4),{bg:[CY,CB,CG][i],z:60,seed:2470+i}));
}
function db2(){
 hd('Three answers','b2',BLUE,100);
 [['How big?','a small box by the door',CY,'How big'],['How much electricity?','very little',CB,'How much electricity'],['What job?','watch the door, send video',CG,'What job']].forEach(([q,a,c,w],i)=>{const y=300+i*210;pan(420,y,560,170,Q('b2',w,-.2),()=>tx(q,0,0,i==1?46:56,{al:'center',col:INK}),c,2480+i);arrow(720,y,860,y,E(S('b2',w)+.5,.3),INK,2485+i);tx(a,920,y,52,{col:INK,k:Q('b2',w,.5)})});
}
function db3(){
 hd('Three types, one small task','b3',RED,90);
 pan(360,470,460,460,Q('b3','embedded',-.3),()=>{bell(0,140,1.6);tx('embedded',0,180,56,{al:'center',col:GOLD})},WHITE,2490);
 pan(960,470,360,460,Q('b3','server',-.3),()=>{srack(0,150,.75);tx('server',0,180,56,{al:'center',col:RED})},WHITE,2491);
 pan(1560,470,360,460,Q('b3','client',-.3),()=>{phone(0,160,.8,()=>{});tx('client',0,195,56,{al:'center',col:BLUE})},WHITE,2492);
 arrow(600,470,770,470,E(S('b3','Wi-Fi'),.3),INK,2493);arrow(1150,470,1340,470,E(S('b3','client')+.2,.3),INK,2494);
 tag('Wi-Fi',690,360,Q('b3','Wi-Fi'),{bg:CG,z:44,seed:2495});tx('stores the video',960,770,56,{al:'center',col:GREY,k:Q('b3','stores')});
}
// ---------- general / special
function gp1(){
 hd('Two ways to sort','g1',BLUE,100);
 pan(500,480,640,500,Q('g1','general purpose',-.1),()=>{tx('general purpose',0,-130,62,{al:'center',col:TEAL});at(0,130,.6,()=>laptop(0,0,1))},'#E2F5EC',2500);
 pan(1420,480,640,500,Q('g1','special purpose'),()=>{tx('special purpose',0,-130,62,{al:'center',col:RED});at(0,140,.6,()=>micro(0,0,1))},'#FFF0EC',2501);
 tx('any job',500,850,80,{al:'center',col:TEAL,k:Q('g1','general purpose',.6)});tx('one job',1420,850,80,{al:'center',col:RED,k:Q('g1','special purpose',.6)});
}
function gp2(){
 hd('Install an app, learn a trick','g2',TEAL,84);
 phone(500,960,1.9,()=>{});
 [[icoNote,'music'],[icoGame,'game'],[icoMap,'maps']].forEach(([f,s],i)=>pan(1250,300+i*240,560,190,Q('g2',['any job','new app','new trick'][i]),()=>{at(-180,0,.9,f);tx(s,80,0,66,{al:'left'})},WHITE,2510+i));
}
function gp3(){
 hd('Program fixed inside','g3',RED,96);
 micro(560,860,2.2,'1:30',0);
 at(1370,500,Q('g3','fixed'),()=>{sk(rr(-80,-30,160,130,14),{closed:1,fill:GOLD,seed:2520,w:8});sk(el(0,-40,50,60,Math.PI,Math.PI*2),{w:14,seed:2521});sk(el(0,40,14),{closed:1,fill:INK,seed:2522,w:3})});
 pan(1370,820,520,180,Q('g3','never browse',-.3),()=>tx('browse the web',0,0,54,{al:'center'}),WHITE,2523);XX(1560,820,44,E(S('g3','never browse'),.3));
 tx('made to cook. that is all.',1370,960,46,{al:'center',col:TEAL,k:Q('g3','cook')});
}
function gp4(){
 hd('Computers absorb jobs','g4',INK,96);
 phone(600,940,2,()=>{});
 [['camera',()=>{sk(rr(-70,-46,140,92,14),{closed:1,fill:INK,seed:2530});sk(el(0,0,30),{closed:1,fill:'#9FC4F5',seed:2531,w:5})},1110,320],['map',icoMap,1500,320],['music player',icoNote,1110,640],['torch',()=>{sk(el(0,-20,46),{closed:1,fill:GOLD,seed:2532,w:6});for(let i=0;i<8;i++){const a=i*.785;sk([[Math.cos(a)*62,-20+Math.sin(a)*62],[Math.cos(a)*92,-20+Math.sin(a)*92]],{w:6,col:GOLD,seed:2533+i})}},1500,640]].forEach(([s,f,x,y],i)=>pan(x,y,340,260,Q('g4',s),()=>{at(0,-20,.9,f);tx(s,0,90,46,{al:'center'})},WHITE,2545+i));
}
// ---------- mistakes
function mi1(){
 hd('Mistake 1: a computer is a desktop','x1',RED,84);
 pan(520,470,700,520,Q('x1','desktop'),()=>{desk(0,210,.9);XX(0,0,180,E(S('x1','No')+.2,.4))},WHITE,2550);
 pan(1420,470,700,520,Q('x1','chip'),()=>{chip(0,-40,2.2);tx('no screen at all',0,200,56,{al:'center',col:TEAL})},'#E2F5EC',2551);
 tx('screen and keyboard = input and output only',960,880,58,{al:'center',col:BLUE,k:Q('x1','input and output')});
}
function mi2(){
 hd('Mistake 2: a fast laptop','x2',RED,92);
 pan(500,470,700,520,Q('x2','laptop'),()=>{laptop(0,180,1.2);XX(0,0,180,E(S('x2','No')+.2,.4))},WHITE,2560);
 pan(1420,470,700,520,Q('x2','thousands of computers'),()=>{for(let r=0;r<3;r++)for(let c=0;c<5;c++)at(-200+c*100,-110+r*100,1,()=>sk(rr(-32,-26,64,52,8),{closed:1,fill:CB,seed:2570+r*5+c,w:5}));tx('thousands together',0,200,54,{al:'center',col:TEAL})},'#E2F5EC',2561);
 tag('needs special programs',960,870,Q('x2','special programs'),{bg:CY,z:58,seed:2562});
 tx('a web browser does not speed up',960,980,50,{al:'center',col:GREY,k:Q('x2','web browser')});
}
function mi3(){
 hd('Mistake 3: the cloud is in the sky','x3',RED,84);
 cloud(540,440,1.6,'#fff');XX(540,440,160,E(S('x3','No')+.2,.4));
 at(1400,900,Q('x3','real machines'),()=>{sk(rr(-260,-420,520,420,10),{closed:1,fill:'#D6DBE8',seed:2580,w:8});for(let r=0;r<3;r++)for(let c=0;c<4;c++)sk(rr(-220+c*110,-380+r*120,80,90,4),{closed:1,fill:Math.sin(T*3+r+c)>0?'#FFE9A8':'#9FB2E0',seed:2581+r*4+c,w:4})});
 ['real machines','real buildings','real electricity'].forEach((s,i)=>tx(s,560,700+i*110,66,{al:'center',col:[BLUE,RED,TEAL][i],k:Q('x3',s)}));
}
function mi4(){
 hd('Bonus mistake: bigger = faster','x4',RED,84);
 pan(520,470,700,520,Q('x4','bigger'),()=>{at(0,190,.85,()=>{srack(-90,0,1);srack(90,0,1)});tx('machine of 40 years ago',0,-210,50,{al:'center',col:GREY})},WHITE,2590);
 tx('<',960,470,200,{al:'center',col:RED,k:Q('x4','beat')});
 pan(1420,470,700,520,Q('x4','phone today'),()=>{phone(0,200,.95,()=>{});tx('a phone today',0,-210,50,{al:'center',col:TEAL})},'#E2F5EC',2591);
 tx('a tiny chip can be perfect where a giant computer is useless',960,880,54,{al:'center',col:BLUE,k:Q('x4','tiny chip')});
}
// ---------- quiz
function qIntro(){
 hd('Quiz: which type fits the job?','q1',BLUE,84);
 robot(460,1000,1.5,'happy',1);
 ['Embedded','Server','Supercomputer','Mainframe'].forEach((s,i)=>tag(s,1230,290+i*170,Q('q1','which type',.2+i*.45),{bg:[CY,CB,CR,CG][i],z:60,seed:2600+i}));
 tx('pause if you need more time',1230,990,50,{al:'center',col:GREY,wt:700,f:'Shan',k:Q('q1','Pause')});
}
const quiz=(q,a,prob,ans,ico)=>()=>{
 hd('Which type?',q,BLUE,88);
 const tA=S(a);tx(prob,960,270,56,{al:'center',col:INK,k:P(S(q)+.2)});
 ['Embedded','Server','Mainframe','Supercomputer'].forEach((s,i)=>tag(s,320+i*420,850,Q(q,'Which type',.0+i*.2),{bg:T>=tA-.1&&s==ans?GOLD:WHITE,z:46,seed:2610+i}));
 const n=Math.max(0,Math.ceil(3-(T-S(q,'end'))/.75));if(T>S(q,'end')&&T<tA)tx(String(n),960,600,300,{al:'center',col:RED});
 if(T>=tA-.1){pan(960,600,1100,300,P(tA),()=>{at(-380,90,1.3,ico);tx(ans,120,0,76,{al:'center',col:TEAL})},'#E2F5EC',2620+prob.length%7);tick(1380,760,E(tA+.3,.4),1.5)}
 else at(960,640,P(S(q)+.4),()=>tx('?',0,0,300,{al:'center',col:GREY}));
 robot(1700,1050,.5,T>=tA?'happy':'think',-1);
};
// ---------- recap
function recap(){hd('Recap','z0',INK,110);robot(960,960,1.3,'happy',0);tx('three points',960,250,90,{al:'center',col:BLUE,k:Q('z0','three')})}
function rec1(){
 const L=[['1','Same plan everywhere. Types differ in size, power, job','z1'],['2','Embedded · phones · PCs · servers · mainframes · supercomputers','z2'],['3','General or special purpose: the job, not the shape','z3']];
 L.forEach(([n,s,id],i)=>{const k=P(S(id)-.1),y=270+i*250;at(200,y,k,()=>{sk(el(0,0,64),{closed:1,fill:[RED,BLUE,TEAL][i],seed:5300+i,w:7});tx(n,0,4,80,{al:'center',col:WHITE})});tx(s,310,y,i==1?46:56,{col:INK,k})});
 robot(1680,1030,.6,'happy',-1);
}
function tryit(){
 hd('Try it: count the tiny computers','y1',RED,88);
 [[()=>micro(0,0,.55),'microwave','microwave'],[()=>remote(0,0,.8),'remote','remote'],[()=>washer(0,0,.55),'washing machine','washing machine'],[()=>thermo(0,0,.9),'thermostat','thermostat']].forEach(([f,s,w],i)=>{const x=230+i*390,k=Q('y1',w,-.3);at(x,720,k,f);tx(s,x,800,46,{al:'center',col:GREY,k});at(x,430,Q('y1',w,.1),()=>{sk(el(0,0,40),{closed:1,fill:GOLD,seed:2630+i,w:5});chip(0,0,.4)})});
 tag('how many can you find?',960,930,Q('y1','How many'),{bg:GOLD,z:64,seed:2635});
}
function next(){
 hd('Next lesson','y2',BLUE,100);
 tx('Hardware and software',960,340,120,{al:'center',col:RED,k:Q('y2','next lesson',0)});
 pan(520,700,520,340,Q('y2','split'),()=>{chip(0,-40,1.5);tx('hardware: touch it',0,130,46,{al:'center',col:BLUE})},WHITE,2640);
 pan(1400,700,520,340,Q('y2','two halves',-.2),()=>{tx('if  door  open:',0,-70,50,{al:'center',col:TEAL});tx('   stop',0,0,50,{al:'center',col:TEAL});tx('software: instructions',0,110,46,{al:'center',col:RED})},WHITE,2641);
 robot(960,960,.6,'happy',0);
}
let RBF=0;const _rb=robot;robot=(...a)=>{RBF=1;_rb(...a)};
const wrapS=fn=>()=>{RBF=0;fn();if(!RBF)_rb(1780,1070,.8,'idle',-1)};
const SCENES=withChapters([['h1','sky',hook],['h3','butter',plan],['h4','mint',goals],
['k1','cream',veh],['k2','rose',veh2],['k3','mint',ktype],['k4','butter',three],['k5','lilac',ladder0],
['e1','sky',emb1],['e2','butter',home],['e3','rose',car],['e4','mint',mc],['e4b','lilac',mc2],['e5','butter',kb],['e6','cream',years],['e7','sky',bil],
['f1','butter',mw1],['f2','lilac',mw2],['f3','mint',mw3],['f4','rose',flow],['f5','sky',mw5],['f6','cream',mw6],['f7','mint',mw7],
['w1','lilac',wat1],['w2','rose',wat2],['w3','butter',wat3],['p1','sky',ph1],['p2','mint',ph2],['p3','lilac',ph3],['p4','butter',ph4],['p5','sky',ph5],['p6','rose',ph6],
['n1','mint',mem1],['n2','butter',mem2],['n3','lilac',mem3],
['l1','cream',pc1],['l2','sky',pc2],['l3','rose',pc3],['l4','butter',pc4],['l5','mint',pc5],
['c1','lilac',con1],['c2','sky',con2],['c3','butter',con3],['r1','mint',sbc1],['r2','cream',sbc2],['r3','sky',sbc3],
['t1','rose',tr1],['t2','butter',tr2],['t3','mint',tr3],['t4','lilac',tr4],
['s1','sky',sv1],['s2','cream',sv2],['s3','butter',sv3],['s4','mint',sv4],['s5','lilac',sv5],['s6','rose',sv6],['s7','butter',sv7],
['d1','sky',dc1],['d2','mint',dc2],['d3','rose',dc3],['d4','butter',dc4],['d5','lilac',dc5],
['m1','cream',mf1],['m2','butter',mf2],['m3','sky',mf3],['m4','mint',mf4],
['u1','lilac',sc1],['u2','butter',sc2],['u3','mint',sc3],['u4','cream',sc4],['u5','rose',sc5],['u6','sky',sc6],['u7','butter',sc7],['u8','mint',sc8],['u8b','rose',sc8b],
['u9','sky',sc9],['ua','butter',sc10],['ub','mint',sc11],['uc','lilac',sc12],
['a1','cream',ld],['a2','sky',tb1],['a3','butter',tb2],['a4','mint',tb3],
['b1','rose',db1],['b2','butter',db2],['b3','mint',db3],
['g1','lilac',gp1],['g2','sky',gp2],['g3','butter',gp3],['g4','mint',gp4],
['x1','rose',mi1],['x2','lilac',mi2],['x3','mint',mi3],['x4','butter',mi4],
['q1','#F9E0DA',qIntro],
['q2','cream',quiz('q2','q3','It counts down ninety seconds and switches a heater.','Embedded',()=>micro(0,0,.5))],
['q4','sky',quiz('q4','q5','Same web page, thousands of people, same moment.','Server',()=>srack(0,0,.5))],
['q6','butter',quiz('q6','q7','Simulate the air over a whole continent, fast.','Supercomputer',()=>hall(0,0,.4,2,3))],
['q8','mint',quiz('q8','q9','Millions of seat bookings, exact, never stopping.','Mainframe',()=>mainf(0,0,.3))],
['z0','cream',recap],['z1','sky',rec1],['y1','sky',tryit],['y2','mint',next]].map(([from,bg,fn])=>({from,bg,fn:wrapS(fn)})));
const SFX=()=>{const o=[],a=(k,...l)=>l.forEach(([i,w,d=0])=>o.push([S(i,w)+d,k]));
 a('pop',['h1','phone'],['h1','watch'],['e2','microwave'],['e2','doorbell'],['e7','billions'],['p2','Input'],['t1','speed'],['t1','cost'],['u6','Giga'],['u6','exa'],['d2','one U'],['m1','transactions'],['x1','desktop'],['x2','laptop'],['x3','fluffy']);
 a('ding',['h2','Yes'],['f4','beep'],['f7','costs very little'],['n3','four million'],['u7','twenty twenty-two'],['u8b','four million'],['ua','four years'],['ub','four years'],['b3','Three types'],['q3','embedded'],['q5','server'],['q7','supercomputer'],['q9','mainframe'],['y1','How many']);
 a('win',['z1','One'],['z2','Two'],['z3','Three'],['y2','Hardware']);a('bad',['x1','No'],['x2','No'],['x3','No'],['g3','never browse']);
 for(const i of['q2','q4','q6','q8'])for(let q=0;q<3;q++)o.push([S(i,'end')+.1+q*.75,'tick']);return o};
const HO=(s,x,y,z,col,rot=0,edge=INK)=>{g.save();g.translate(x,y);g.rotate(rot);g.font=`800 ${z}px Bric`;g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';g.lineWidth=z*.2;g.strokeStyle=edge;g.strokeText(s,0,0);g.fillStyle=col;g.fillText(s,0,0);g.restore()};
const BGT=(a,b,x,y)=>{const q=g.createRadialGradient(x,y,60,x,y,1300);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,W,H)};
const RAYS=(x,y,col)=>{g.fillStyle=col;for(let i=0;i<16;i++){const a=i*Math.PI/8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*2400,y+Math.sin(a)*2400);g.lineTo(x+Math.cos(a+.2)*2400,y+Math.sin(a+.2)*2400);g.fill()}};
const ARROWT=(p,col=RED)=>{const[a,b]=p.slice(-2),r=Math.atan2(b[1]-a[1],b[0]-a[0]);for(const[w,cc]of[[62,INK],[38,col]]){sk(p,{w,col:cc,amp:0});sk([[b[0]-Math.cos(r-.6)*110,b[1]-Math.sin(r-.6)*110],b,[b[0]-Math.cos(r+.6)*110,b[1]-Math.sin(r+.6)*110]],{w,col:cc,amp:0})}};
function thumb(){BGT('#0E6B5E','#04221E',1350,560);RAYS(1300,560,'rgba(255,255,255,.07)');
 hall(1480,1080,1.8,3,4);
 g.save();g.translate(330,860);const q=g.createRadialGradient(0,0,10,0,0,300);q.addColorStop(0,'rgba(255,200,90,.85)');q.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=q;g.fillRect(-300,-300,600,600);chip(0,0,2.6);g.restore();
 HO('TINY',70,200,250,'#fff',-.04);HO('VS HUGE',70,450,200,GOLD,-.04);
 ARROWT(Array.from({length:21},(_,i)=>{const k=i/20,a=(1-k)**2,b=2*k*(1-k),d=k*k;return[a*560+b*750+d*930,a*840+b*800+d*700]}));
 robot(700,1130,.9,'think',1)}
