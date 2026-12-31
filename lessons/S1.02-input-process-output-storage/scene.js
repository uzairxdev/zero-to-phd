// Lesson 1.2, Short: a billion steps at one per second = almost 32 years.
function a(){
 const hook=T<.2?1:P(.1);
 tx('1 000 000 000',540,230,120,{al:'center',col:BLUE,k:hook});tx('steps',540,350,104,{al:'center',k:hook});tx('one per second?',540,480,96,{al:'center',col:RED,k:hook});
 const q3=S('q3');
 if(T<q3-.1){const n=Math.round(32*E(S('q2'),1.3));tx(String(n),540,860,420,{al:'center',col:RED,k:P(S('q2')-.1)});tx('years',540,1110,150,{al:'center',k:P(S('q2','thirty')),a:1-E(q3-.3,.2)});robot(220,1380,.8,'sad',1);
  const d=P(S('q1','second'));for(let i=0;i<12;i++)sk([[120+i*74,1290],[120+i*74,1330]],{w:8,seed:3300+i,col:i<(T*3)%13?RED:GREY})}
 else{const k=P(q3);at(540,830,k,()=>{chip(0,0,3.4)});tx('about 1 second',540,1190,112,{al:'center',col:TEAL,k:P(S('q3','one second'))});tx('billions of steps',540,1310,76,{al:'center',wt:700,f:'Shan',a:E(S('q3','processor'),.3)})}
}
function b(){
 tx('Tiny steps only',540,130,120,{al:'center',k:P(S('q4')-.1)});
 if(T<S('q5')-.1){[['Add','3 + 4 = 7',BLUE,'Add'],['Compare','5 < 8 ? yes',RED,'Compare'],['Copy','7 → box B',TEAL,'Copy']].forEach(([s,e,c,w],i)=>{const t=S('q4',w);pan(540,370+i*310,900,250,P(t-.1),()=>{tx(s,0,-55,110,{al:'center',col:c});tx(e,0,60,84,{al:'center'})},WHITE,3310+i)})}
 else{phone(300,1330,1.55,()=>{heart(0,-186,1.2,T>S('q5','processed')?RED:WHITE,3320)});
  [['goes in',RED,'goes in'],['processed',BLUE,'processed'],['on screen',TEAL,'screen'],['saved','#A8652B','saved']].forEach(([s,c,w],i)=>{const t=S('q5',w);tag(s,740,760+i*150,P(t-.1),{bg:c,col:WHITE,z:72,seed:3330+i})});}
}
function d(){
 JN.forEach(([n,j],i)=>{const t=S('q6',n);tag(n,540,230+i*190,P(t-.1),{bg:JC[j],col:WHITE,z:96,seed:3340+i})});
 tx('60 times a second',540,1060,104,{al:'center',col:RED,k:P(S('q6','sixty'))});
 if(T>S('q7')-.1){tx('adds · compares',540,1175,90,{al:'center',col:BLUE,k:P(S('q7','adds'))});robot(130,1400,.5,'happy',0)}
 at(540,1330,P(S('q8','zero')-.3),()=>tag('Zero to PhD: Lesson 2',0,0,1,{bg:GOLD,z:64}));
}
const JC={in:RED,pr:BLUE,out:TEAL,st:'#A8652B'},JN=[['Input','in'],['Processing','pr'],['Output','out'],['Storage','st']];
const pan=(x,y,w,h,k,f,fill=WHITE,sd=900)=>at(x,y,k,()=>{sk(rr(-w/2,-h/2,w,h,28),{closed:1,fill,seed:sd,w:7});f&&f()});
const heart=(x,y,s,col=RED,sd=950)=>at(x,y,s,()=>{const p=[];for(let i=0;i<=40;i++){const t=i/40*6.2832;p.push([16*Math.sin(t)**3*3,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*3])}sk(p,{closed:1,fill:col,seed:sd,w:6})});
const SCENES=[{from:'q1',bg:'#F9E0DA',fn:a},{from:'q4',bg:'butter',fn:b},{from:'q6',bg:'#DDF1F0',fn:d}];
const SFX=()=>[[S('q2'),'ding'],[S('q3'),'win'],[S('q4','Add'),'pop'],[S('q4','Compare'),'pop'],[S('q4','Copy'),'pop'],[S('q5','goes in'),'pop'],[S('q5','processed'),'pop'],[S('q5','screen'),'pop'],[S('q5','saved'),'ding'],[S('q6','Input'),'pop'],[S('q6','Processing'),'pop'],[S('q6','Output'),'pop'],[S('q6','Storage'),'pop'],[S('q8','zero')-.3,'pop']];
