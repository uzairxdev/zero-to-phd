// Lesson 1.4, Short: one exaflop against eight billion people.
const Q=(id,w,o=-.1)=>P(S(id,w)+o);
const CY='#FFE08A',CB='#AFC6FF',CG='#8ED6C9',CR='#FFB9AA';
const person=(x,y,s=1,col=BLUE,arm=0)=>at(x,y,s,()=>{sk(el(0,-150,34),{closed:1,fill:'#F2B184',seed:3600,w:6});sk(rr(-42,-110,84,112,26),{closed:1,fill:col,seed:3601});sk([[-42,-90],[-78,-40+arm]],{w:9,seed:3602});sk([[42,-90],[78,-40-arm]],{w:9,seed:3603});sk([[-20,0],[-22,60]],{w:9,seed:3604});sk([[20,0],[22,60]],{w:9,seed:3605})});
const earth=(x,y,r)=>{sk(el(x,y,r),{closed:1,fill:'#8FC1F0',seed:1020,w:9});sk([[x-r*.5,y-r*.5],[x-r*.2,y-r*.7],[x+r*.1,y-r*.4],[x-r*.1,y-r*.1],[x-r*.4,y+r*.05]],{closed:1,fill:'#9ED89B',seed:1021,w:5});sk([[x+r*.2,y+r*.1],[x+r*.6,y-r*.1],[x+r*.7,y+r*.3],[x+r*.4,y+r*.6],[x+r*.25,y+r*.4]],{closed:1,fill:'#9ED89B',seed:1022,w:5})};
const hall=(x,y,s=1,rows=2,cols=6)=>at(x,y,s,()=>{for(let r=rows-1;r>=0;r--)for(let c=0;c<cols;c++){const k=1-r*.2,xx=(c-(cols-1)/2)*120*k,yy=-r*95;at(xx,yy,k,()=>{sk(rr(-50,-300,100,300,6),{closed:1,fill:['#6D7BC4','#7C89CF'][(c+r)%2],seed:930+c+r*9,w:6});for(let q=0;q<5;q++)sk([[-36,-270+q*52],[36,-270+q*52]],{w:4,col:'#33304A',seed:950+q});sk(el(30,-284,5),{closed:1,fill:Math.sin(T*4+c+r*2)>0?GOLD:TEAL,seed:960,w:2})})}});
function a(){
 const hk=T<.2?1:P(.1);
 tx('1 second',540,190,150,{al:'center',col:BLUE,k:hk});tx('= 4 years',540,370,150,{al:'center',col:RED,k:hk});
 hall(540,800,.62*Q('q1','supercomputer',.0)+.0001,2,4);
 const e=Q('q2','Picture');earth(540,1070,150*Math.min(1,e));
 for(let i=0;i<16;i++){const an=i/16*6.283,x=540+Math.cos(an)*235,y=1070+Math.sin(an)*235;at(x,y,Q('q2','eight billion',i*.04-.3),()=>person(0,40,.45,[BLUE,RED,TEAL,GOLD,'#7A4FC9'][i%5],Math.sin(T*3+i)*10))}
 tx('8 billion people',540,1400,76,{al:'center',col:RED,k:Q('q2','eight billion')});
}
function b(){
 tx('1 exaflop',540,250,160,{al:'center',col:RED,k:P(S('q3','exaflop')-.4)});
 tx('a billion billion',540,470,100,{al:'center',col:BLUE,k:Q('q3','billion billion')});tx('sums, every second',540,590,84,{al:'center',col:INK,k:Q('q3','every single')});
 hall(540,1150,1.3,3,4);
}
function cc(){
 tx('10¹⁸ sums',540,260,130,{al:'center',col:BLUE,k:Q('q4','Divide')});
 tx('÷ 8 000 000 000',540,440,110,{al:'center',col:RED,k:Q('q4','eight billion',-.3)});
 sk([[120,540],[960,540]],{w:10,seed:2360,pr:E(S('q4','you get')-.4,.4)});
 tx('125 000 000 s',540,680,130,{al:'center',col:TEAL,k:Q('q4','about',0)});
 tx('≈ 4 years',540,900,200,{al:'center',col:RED,k:Q('q4','four years')});
 for(let i=0;i<5;i++)person(140+i*200,1300,.5*Q('q4','four years',i*.1),[BLUE,RED,TEAL,GOLD,'#7A4FC9'][i],0);
}
function d(){
 tx('Still a computer',540,220,110,{al:'center',col:BLUE,k:Q('q5','still a computer')});
 chip(270,560,2.6*Q('q5','microwave'));hall(770,760,.9,2,3);
 ['Input','Processing','Output','Storage'].forEach((s,i)=>{const k=Q('q6',s.toLowerCase(),-.1);if(k>0)at(540,880+i*100,k,()=>{sk(rr(-270,-40,540,80,30),{closed:1,fill:[CR,CB,CG,CY][i],seed:3100+i,w:6});tx(s,0,2,72,{al:'center'})})});
 tx('size · power · job differ',540,1345,72,{al:'center',col:RED,k:Q('q6','size')});
}
function e(){
 tx('Learn computers',540,400,130,{al:'center',col:BLUE,k:P(S('q7')-.1)});tx('from zero',540,570,160,{al:'center',col:RED,k:Q('q7','zero')});
 robot(270,1250,.9,'happy',1);
 at(540,880,Q('q7','one lesson'),()=>tag('Zero to PhD: Lesson 4',0,0,1,{bg:GOLD,z:64}));
}
const SCENES=[{from:'q1',bg:'#DDF0E4',fn:a},{from:'q3',bg:'#E4EAF8',fn:b},{from:'q4',bg:'#FBF2CF',fn:cc},{from:'q5',bg:'#DDF1F0',fn:d},{from:'q7',bg:'#F3E3C8',fn:e}];
const SFX=()=>[[S('q1','one second'),'pop'],[S('q2','eight billion'),'pop'],[S('q3','exaflop'),'ding'],[S('q4','four years'),'ding'],[S('q6','Input'),'pop'],[S('q7','zero'),'win']];
