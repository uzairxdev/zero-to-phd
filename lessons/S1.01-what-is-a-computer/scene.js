// Lesson 1.1, Short: "put the jam on the bread".
const table=()=>sk(rr(-40,1246,W+80,72,16),{closed:1,fill:'#C98F5A',seed:830});
function a(){
 const put=S('q3')+.15,q=E(put,.7),said=T>S('q4','exactly')-.1;
 tx('Not clever.',540,190,150,{al:'center',col:RED,k:P(S('q4')+.15)});
 [['Can a robot',230,0],['make a sandwich?',350,1]].forEach(([s,y,i])=>tx(s,540,y,i?112:104,{al:'center',col:i?RED:INK,a:1-E(S('q2')-.1,.25)}));
 bubble(['“Put the jam','on the bread.”'],540,480,P(S('q2','put'))*(1-E(S('q4')-.3,.25)),{z:92});
 at(540,430,P(S('q4','exactly')),()=>{tx('What you said',-20,0,82,{al:'center'});tick(330,0,E(S('q4','said'),.3),1.6)});at(540,570,P(S('q4','not what')),()=>{tx('What you meant',-20,0,82,{al:'center',col:GREY});sk([[330,-30],[384,26]],{col:RED,w:17});sk([[384,-30],[330,26]],{col:RED,w:17})});
 robot(300,1250,1.3,T>put+.7&&!said?'happy':'idle',1);table();const k=T<.2?1:P(.1);bread(770,1248,1.3*Math.max(k,.9));jar(lerp(975,770,q),lerp(1246,1172,q)-Math.sin(q*Math.PI)*300,1.25,1,Math.sin(q*Math.PI)*.22);
}
function b(){
 tx('Be exact.',540,200,170,{al:'center',k:P(S('q6','exact')-.1)});tx('One step at a time',540,200,108,{al:'center',k:P(S('q5','one step'))*(1-E(S('q6')-.2,.2))});
 [['Open the jar','Open'],['Dip the knife','Dip'],['Spread the jam','Spread']].forEach(([s,w],i)=>{const t=S('q6',w),y=350+i*134;at(540,y,P(t-.1),()=>{sk(rr(-440,-58,880,116,30),{closed:1,fill:WHITE,seed:900+i});tx(String(i+1),-385,2,80,{col:BLUE});tx(s,-300,2,76);tick(375,0,E(t+.35,.25),1.4)})});
 robot(300,1250,1.22,T>S('q6','Spread')?'happy':'idle',1);table();const o=T>S('q6','Open')+.2,sp=E(S('q6','Spread')+.1,.5);bread(720,1248,1.2,sp);jar(960,1246,1.1,!o);if(o)at(960,1246-205-60*out(cl((T-S('q6','Open')-.2)/.3)),1,()=>sk(rr(-66,-20,132,42,10),{closed:1,fill:GOLD,seed:905}),.3);
 const kn=E(S('q6','Dip')-.1,.3);if(kn>0){const s=E(S('q6','Spread')-.15,.25),x=s>0?lerp(960,600+240*sp,s):960,y=s>0?lerp(1110,1165,s):lerp(860,1110,kn);at(x,y,1,()=>{sk([[0,0],[0,-120]],{w:26,col:GREY,seed:906});sk([[0,-120],[0,-210]],{w:32,col:INK,seed:907})},s*.7)}
}
function d(){
 const e=E(S('q8')-.3,.3);tx('Your first',540,200,140,{al:'center',k:P(S('q7','first')-.2)});tx('program!',540,350,180,{al:'center',col:RED,k:P(S('q7','program'))});
 at(540,570,P(S('q8','zero')-.3),()=>{tag('Zero to PhD: Lesson 1',0,0,1,{bg:GOLD,z:72})});
 robot(300,1250,1.3,'happy',1);table();sandwich(750,1248,1.55*P(S('q7','sandwich')-.3));if(T>S('q7','sandwich')-.2)for(let i=0;i<12;i++){const s=T-S('q7','sandwich')+.2,q=i/12*6.283,r=out(cl(s/.6))*260;if(s<.8)sk([[750+Math.cos(q)*r*.75,1150+Math.sin(q)*r*.75],[750+Math.cos(q)*r,1150+Math.sin(q)*r]],{w:10,col:[RED,GOLD,TEAL][i%3],al:1-cl(s/.8)})}
}
const SCENES=[{from:'q1',bg:'sky',fn:a},{from:'q5',bg:'butter',fn:b},{from:'q7',bg:'mint',fn:d}];
const SFX=()=>[[S('q2','put'),'pop'],[S('q3')+.15,'whoosh'],[S('q3')+.83,'thud'],[S('q4')+.15,'bad'],[S('q4','exactly'),'pop'],[S('q5','one step'),'pop'],[S('q6','Open'),'pop'],[S('q6','Dip'),'pop'],[S('q6','Spread'),'draw'],[S('q7','sandwich')-.3,'win'],[S('q7','program'),'ding'],[S('q8','zero')-.3,'pop']];
