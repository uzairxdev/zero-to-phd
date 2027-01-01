// Lesson 1.3, Short: the first computers were people; ENIAC versus a phone.
const person=(x,y,s=1,col=BLUE,arm=0)=>at(x,y,s,()=>{sk(el(0,-150,34),{closed:1,fill:'#F2B184',seed:3600,w:6});sk(rr(-42,-110,84,112,26),{closed:1,fill:col,seed:3601});sk([[-42,-90],[-78,-40+arm]],{w:9,seed:3602});sk([[42,-90],[78,-40-arm]],{w:9,seed:3603});sk([[-20,0],[-22,60]],{w:9,seed:3604});sk([[20,0],[22,60]],{w:9,seed:3605})});
const tube=(x,y,s=1)=>at(x,y,s,()=>{const q=g.createRadialGradient(0,-80,10,0,-80,150);q.addColorStop(0,'rgba(255,200,90,.7)');q.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=q;g.fillRect(-160,-240,320,320);sk([[-50,0],[-55,-110],[-40,-190],[0,-225],[40,-190],[55,-110],[50,0]],{closed:1,fill:'rgba(200,225,255,.6)',seed:3750,w:7});sk([[-22,-20],[-22,-130]],{w:6,seed:3751});sk([[22,-20],[22,-130]],{w:6,seed:3752});sk([[-22,-100],[22,-100]],{w:6,col:RED,seed:3753});sk(rr(-58,0,116,34,8),{closed:1,fill:GREY,seed:3754,w:6})});
const rack=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-90,-300,180,300,8),{closed:1,fill:'#9A9FA8',seed:3830,w:7});for(let r=0;r<6;r++){sk(rr(-70,-280+r*46,140,34,4),{closed:1,fill:'#C9CFDC',seed:3831+r,w:4});for(let c=0;c<3;c++)sk(el(-46+c*34,-263+r*46,7),{closed:1,fill:GOLD,seed:3840+r*3+c,w:2})}});
function a(){
 const hook=T<.2?1:P(.1);
 tx('A computer',540,230,130,{al:'center',k:hook});tx('= a person?',540,390,130,{al:'center',col:RED,k:hook});
 const q2=S('q2');
 ground(1300,60,1020);
 for(let i=0;i<3;i++){const k=P(S('q1','people')-.2+i*.25);sk(rr(60+i*320,1080,260,30,6),{closed:1,fill:'#C98F5A',seed:3900+i});person(190+i*320,1080,1.3*k,['#C95D8A',BLUE,TEAL][i],Math.sin(T*3+i)*12)}
 tx('sums for a living',540,760,92,{al:'center',col:BLUE,k:P(S('q2','sums')-.1)});
 pan0(540,600,880,110,P(S('q2','hundreds')-.1),()=>tx('hundreds of years',0,0,84,{al:'center',col:RED}));
}
const pan0=(x,y,w,h,k,f)=>at(x,y,k,()=>{sk(rr(-w/2,-h/2,w,h,28),{closed:1,fill:WHITE,seed:3950,w:7});f&&f()});
function b(){
 tx('ENIAC, 1946',540,130,110,{al:'center',col:RED,k:P(S('q3','ENIAC')-.1)});
 for(let i=0;i<4;i++)tube(150+i*250,560,1.1*P(S('q3','Eighteen')-.2+i*.15));
 [['18 000 tubes',RED,'Eighteen',760],['30 tons',BLUE,'thirty',900],['a whole room',TEAL,'room',1040]].forEach(([s,c,w,y])=>tx(s,540,y,100,{al:'center',col:c,k:P(S('q3',w)-.1)}));
 if(T>S('q4')-.1){at(540,1250,P(S('q4')),()=>{sk(rr(-460,-80,920,160,30),{closed:1,fill:'#FFF3C4',seed:3960,w:7});tx('5 000 additions / second',0,0,76,{al:'center',col:INK})})}
}
function cc(){
 tx('Phone chip',540,150,110,{al:'center',col:TEAL,k:P(S('q5','phone')-.1)});
 tx('billions',540,330,170,{al:'center',col:BLUE,k:P(S('q5','billions')-.1)});tx('of steps a second',540,470,84,{al:'center',k:P(S('q5','steps')-.1)});
 tx('600 000 x faster',540,660,120,{al:'center',col:RED,k:P(S('q5','six hundred')-.1)});
 if(T>S('q6')-.1){at(540,1020,P(S('q6')),()=>{sk(rr(-95,-230,190,360,30),{closed:1,fill:INK,seed:3970});sk(rr(-78,-200,156,280,12),{closed:1,fill:'#BFD3FA',seed:3971,w:4});});tx('about 200 g',540,1240,100,{al:'center',col:TEAL,k:P(S('q6','two hundred'))})}
 else{rack(400,1350,1.1);rack(680,1350,1.1)}
}
function d(){
 tx('Same plan.',540,300,150,{al:'center',col:BLUE,k:P(S('q7','plan'))});tx('Tiny parts.',540,520,150,{al:'center',col:RED,k:P(S('q7','tiny'))});
 robot(300,1250,.9,'happy',1);
 at(540,1330,P(S('q8','zero')-.3),()=>tag('Zero to PhD: Lesson 3',0,0,1,{bg:GOLD,z:64}));
}
const SCENES=[{from:'q1',bg:'#F3E3C8',fn:a},{from:'q3',bg:'#E4EAF8',fn:b},{from:'q5',bg:'#DDF1F0',fn:cc},{from:'q7',bg:'#FBF2CF',fn:d}];
const SFX=()=>[[S('q1','people'),'pop'],[S('q3','Eighteen'),'pop'],[S('q3','thirty'),'pop'],[S('q4'),'ding'],[S('q5','billions'),'pop'],[S('q5','six hundred'),'ding'],[S('q6','two hundred'),'win'],[S('q8','zero')-.3,'pop']];
