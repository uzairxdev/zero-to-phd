// Lesson 1.1, long. Each function draws one scene; times come from the spoken lines.
function hook(){
 ground(780,140,1780);
 [[phone,'phone',420],[washer,'washing',960],[rocket,'rocket',1500]].forEach(([f,w,x],i)=>{const k=P(S('h1',w)-.15);at(x,778,k,()=>f(0,0,.95));
  const q=S('h2','computer')+i*.18;at(x,[607,640,538][i],P(q)*(1+.05*Math.sin(T*5+i)),()=>{sk(el(0,0,112),{closed:1,fill:WHITE,seed:700+i,w:6});chip(0,0,.86)})});
 tx('?',960,215,250,{al:'center',col:RED,k:P(S('h1','What'))*(1-E(S('h3')-.15,.25))});
 tx('What is a computer?',960,190,150,{al:'center',k:P(S('h3','what'))});sk([[330,290],[1590,282]],{pr:E(S('h3','computer'),.6),col:RED,w:13,seed:705});
}
function defn(){
 tx('A machine that follows',960,105,92,{al:'center',k:P(S('d1','machine'))});tx('instructions',960,212,118,{al:'center',col:RED,k:P(S('d1','instructions'))});
 ground(960,180,1740);const say=T>S('d2','gives');robot(960,958,1.35,say?'happy':'idle',T<S('d2','tell')?-1:1);
 const k=P(S('d2','tell'));at(1470,390,k,()=>{sk(rr(-190,-130,380,270,16),{closed:1,fill:WHITE,seed:710});[0,1,2].forEach(i=>{tx(String(i+1),-150,-78+i*82,46,{col:BLUE});sk([[-100,-78+i*82],[130-i*34,-78+i*82]],{w:11,seed:711+i,pr:E(S('d2','tell')+.2+i*.2,.3)})})});
 arrow(1280,470,1130,560,E(S('d2','what to do'),.35),BLUE);
 arrow(480,800,770,800,E(S('d2')+.5,.4));tag('information',310,800,P(S('d2','information')),{bg:GOLD,z:52});
 arrow(1150,800,1400,800,E(S('d2','gives'),.35));tag('result',1540,800,P(S('d2','result')),{bg:'#8ED6C9',z:58});
}
function tomato(x,y,s){at(x,y,s,()=>{sk(el(0,0,46,42),{closed:1,fill:RED,seed:720});sk([[-20,-38],[0,-28],[20,-38]],{w:9,col:TEAL,seed:721})})}
function onion(x,y,s){at(x,y,s,()=>{sk([[0,-62],[-14,-44],[-46,-14],[-40,28],[0,42],[40,28],[46,-14],[14,-44]],{closed:1,fill:'#EBD3F2',seed:722});sk([[0,-40],[0,34]],{w:4,seed:723})})}
function kitchen(){
 const sw=S('k3','recipe'),nw=T>sw,cookY=840;
 robot(960,cookY,1.2,T>S('k2','out comes')&&T<sw?'happy':T>S('k3','different')?'happy':'idle',T<S('k2','recipe')?-1:1);chefHat(960,cookY-345*1.2+14,1.15);
 sk(rr(150,820,1620,150,20),{closed:1,fill:'#C98F5A',seed:730});
 // pot
 at(620,820,1,()=>{sk(rr(-120,-135,240,130,24),{closed:1,fill:GREY,seed:731});sk([[-120,-90],[-160,-90]],{w:14,seed:732});sk([[120,-90],[160,-90]],{w:14,seed:733});const b=T>S('k2','follows');if(b)for(const d of[-50,0,50])sk([0,1,2,3,4,5].map(i=>[d+Math.sin(i*1.2+T*4+d)*10,-155-i*16]),{w:6,col:GREY,seed:734+d})});
 const fly=(f,t,x0,y0)=>{const a=P(S('k2',t)-.2),q=E(S('k2','follows')-.5+(t=='onions'?.2:0),.6);if(q>=1&&!(T>S('k4')))return;if(T>S('k4'))return f(x0,y0,P(S('k4','information')-.2));f(lerp(x0,620,q),lerp(y0,690,q)-Math.sin(q*Math.PI)*190,a*(1-.4*q))};
 fly(tomato,'Tomatoes',250,775);fly(onion,'onions',370,780);
 // recipe
 const kr=P(S('k2','recipe')-.2);at(1560,330,kr,()=>{const flip=Math.abs(Math.cos(Math.PI*E(sw-.2,.5)));g.scale(Math.max(.04,flip),1);sk(rr(-190,-190,380,390,18),{closed:1,fill:WHITE,seed:740});tx(nw?'Cake':'Soup',0,-130,76,{al:'center',col:nw?BLUE:RED});
  [0,1,2].forEach(i=>{const t0=nw?S('k3','same')+i*.55:S('k2','step')+i*.32;sk([[-130,-40+i*82],[60,-40+i*82]],{w:11,seed:741+i});tick(128,-40+i*82,E(t0,.25),1.1)})});
 if(!nw)bowl(1370,825,1.05*P(S('k2','soup')-.35));else cake(1370,825,1.05*P(S('k3','completely')));
 tag('information',310,640,P(S('k4','information')),{bg:GOLD,z:50});tag('program',1560,592,P(S('k4','program')),{bg:'#AFC6FF',z:54});tag('result',1370,985,P(S('k4','result')),{bg:'#8ED6C9',z:54});
}
const icoKeys=()=>{sk(rr(-125,-62,250,124,16),{closed:1,fill:WHITE,seed:750});for(let r=0;r<3;r++)for(let i=0;i<6;i++)sk(rr(-108+i*37,-46+r*33,26,22,5),{closed:1,fill:r==1&&i==(Math.floor(T*4)%6)?GOLD:'#DDD6CC',seed:751+i,w:3})};
const icoScreen=()=>{sk(rr(-120,-84,240,150,14),{closed:1,fill:INK,seed:760});sk(rr(-102,-68,204,118,8),{closed:1,fill:'#BFD3FA',seed:761,w:4});sk([[0,68],[0,92]],{w:14,seed:762});sk([[-50,94],[50,94]],{w:12,seed:763});sk([[-70,20],[-25,-20],[10,10],[70,-42]],{w:9,col:RED,seed:764})};
const icoGears=()=>{gear(-42,12,62,T*1.2,BLUE);gear(56,-28,46,-T*1.6+.2,GOLD)};
const icoDrawer=()=>{sk(rr(-120,-84,240,176,14),{closed:1,fill:'#C98F5A',seed:770});for(const y of[-66,12]){sk(rr(-100,y,200,62,8),{closed:1,fill:'#E3B27F',seed:771+y,w:6});sk([[-24,y+31],[24,y+31]],{w:11,seed:772+y})}};
function names(){
 const N=[['Input','n1','input',430,RED,icoKeys,'what goes in'],['Processing','n2','processing',960,BLUE,icoGears,'the work'],['Output','n3','output',1490,TEAL,icoScreen,'what comes out']];
 N.forEach(([s,id,w,x,col,f,sub],i)=>{const k=P(S(id,i?.1:'What'));at(x,330,k,()=>{sk(rr(-210,-190,420,310,30),{closed:1,fill:WHITE,seed:780+i});at(0,-38,1.18,f)});tx(s,x,520,76,{al:'center',col,k:P(S(id,w))});tx(sub,x,590,42,{al:'center',f:'Shan',wt:700,a:E(S(id,w)+.2,.3)});if(i)arrow(x-310,330,x-222,330,E(S(id),.3))});
 at(960,830,P(S('n4','place')),()=>{sk(rr(-210,-150,420,280,30),{closed:1,fill:WHITE,seed:790});icoDrawer()});tx('Storage',1210,800,76,{col:'#A8652B',k:P(S('n4','storage'))});tx('kept for later',1212,870,42,{f:'Shan',wt:700,a:E(S('n4','storage')+.2,.3)});
 arrow(925,622,925,668,E(S('n4','kept'),.25));arrow(998,668,998,622,E(S('n4','later'),.25));
}
function calc(){
 const pr=[['7','seven'],['+','plus'],['5','five'],['=','equals']].map(([a,w])=>[a,S('e1',w)]);let d='';pr.forEach(([a,t],i)=>{if(T>t&&i<3)d+=(i?' ':'')+a});if(T>S('e3','twelve')-.1)d='12';
 sk(rr(270,90,620,900,48),{closed:1,fill:INK,seed:800});sk(rr(320,140,520,170,20),{closed:1,fill:'#DDF0E4',seed:801,w:4});tx(d||'0',805,230,d=='12'?150:112,{al:'right',col:d=='12'?TEAL:INK});
 const K=['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','=','+'];K.forEach((s,i)=>{const x=388+(i%4)*128,y=408+Math.floor(i/4)*140,hit=pr.find(p=>p[0]==s),on=hit&&T>hit[1]-.05&&T<hit[1]+.32;sk(rr(x-52,y-54+(on?7:0),104,108,22),{closed:1,fill:on?GOLD:i%4==3||s=='='?RED:WHITE,seed:802+i,w:5});tx(s,x,y+4+(on?7:0),62,{al:'center',col:(i%4==3||s=='=')&&!on?WHITE:INK})});
 const R=[['Input','7   +   5',S('e2','input'),RED],['Processing','add the numbers',S('e2','adds'),BLUE],['Output','12',S('e3','output'),TEAL]];
 R.forEach(([a,b,t,col],i)=>{const y=210+i*235;at(1390,y,P(t),()=>{sk(rr(-370,-92,740,184,30),{closed:1,fill:WHITE,seed:820+i});tx(a,-330,-36,60,{col});tx(b,-330,38,54,{f:'Shan',wt:700})});if(i)arrow(1390,y-140,1390,y-102,E(t-.1,.2))});
 tx('Not magic. Just steps.',1390,920,70,{al:'center',k:P(S('e4','only')-.2)});
}
function jam(){
 const put=S('w3')+.1,q=E(put,.7);tx('Clever?',960,115,120,{al:'center',k:P(S('w1','clever'))*(1-E(S('w2')-.2,.25))});tx('Not really.',960,235,90,{al:'center',col:RED,k:P(S('w1','Not'))*(1-E(S('w2')-.2,.25))});
 robot(520,870,1.3,T>put+.7&&T<S('w3','not what')?'happy':T<S('w2')?'think':'idle',1);
 sk(rr(150,866,1620,64,16),{closed:1,fill:'#C98F5A',seed:830});
 const kb=P(S('w2','jam'));bread(1130,868,1.35*kb);jar(lerp(1530,1130,q),lerp(866,790,q)-Math.sin(q*Math.PI)*260,1.35*kb,1,Math.sin(q*Math.PI)*.22);
 bubble(['“Put the jam','on the bread.”'],960,230,P(S('w2','put'))*(1-E(S('w3','exactly')-.3,.25)),{z:62});
 at(790,185,P(S('w3','exactly')),()=>{sk(rr(-300,-95,600,190,30),{closed:1,fill:WHITE,seed:840});tx('What you said',0,-28,64,{al:'center'});tick(0,46,E(S('w3','said'),.3),1.3)});
 at(1440,185,P(S('w3','not what')),()=>{sk(rr(-300,-95,600,190,30),{closed:1,fill:WHITE,seed:841});tx('What you meant',0,-28,64,{al:'center'});sk([[-26,24],[26,68]],{col:RED,w:15});sk([[26,24],[-26,68]],{col:RED,w:15})});
}
function useful(){
 tx('Why are they so useful?',960,120,104,{al:'center',k:P(S('s1','why'))});
 const C=[['Fast','s2',RED,400],['Reliable','s3',BLUE,960],['Flexible','s4',TEAL,1520]];
 C.forEach(([s,id,col,x],i)=>at(x,590,P(S(id)),()=>{sk(rr(-250,-330,500,700,36),{closed:1,fill:WHITE,seed:850+i});tx(s,0,-245,84,{al:'center',col});
  if(i==0){const k=cl((T-S('s2','ordinary'))/2.6),n=Math.floor(2e9*Math.pow(k,5));tx(n.toLocaleString('en-US'),0,20,Math.min(92,92*430/Math.max(1,tw(n.toLocaleString('en-US'),92))),{al:'center'});tx('steps every second',0,110,46,{al:'center',f:'Shan',wt:700});sk(el(0,215,46,46,-1.57,-1.57+6.28*((T*1.5)%1)),{col:RED,w:13})}
  if(i==1){const n=Math.floor(cl((T-S('s3','repeat'))/2.6)*30);for(let q=0;q<30;q++)if(q<n)tick(-165+(q%6)*66,-120+Math.floor(q/6)*84,1,.72,q%2?BLUE:TEAL);tx('…a million times',0,310,46,{al:'center',f:'Shan',wt:700,a:E(S('s3','million'),.3)})}
  if(i==2){const f=T<S('s4','music')-.15?null:T<S('s4','game')-.15?icoNote:T<S('s4','map')-.15?icoGame:icoMap,t0=T<S('s4','game')-.15?S('s4','music'):T<S('s4','map')-.15?S('s4','game'):S('s4','map');laptop(0,215,.88,()=>f&&at(0,0,1.15*P(t0-.15),f));tx('same machine',0,290,46,{al:'center',f:'Shan',wt:700,a:E(S('s4','same'),.3)})}}));
}
function secret(){
 ground(800,160,1760);const up=E(S('x1','one job'),.25);toaster(480,798,1.55*P(S('x1','toaster')-.2),up);tag('one job',480,910,P(S('x1','one job')),{bg:GOLD,z:62});
 const k=P(S('x2')),F=[icoNote,icoGame,icoMap,()=>tx('7+5',0,0,110,{al:'center',col:BLUE}),icoScreen],n=Math.max(0,Math.floor((T-S('x2','new job'))/.55)+1);laptop(1360,798,1.35*k,()=>at(0,0,1.25*P(S('x2','new job')+(n-1)*.55),F[n%5]));tag('any job you can write instructions for',1330,910,P(S('x2','new job')),{bg:'#8ED6C9',z:50});
 tx('New instructions, new job',960,170,112,{al:'center',k:P(S('x2','changing'))});sk([[250,262],[1670,254]],{pr:E(S('x2','instructions'),.5),col:RED,w:12,seed:860});
}
function recap(){
 tx('What we learned',170,130,100,{k:P(S('r0')+.1)>0?1:0});
 [['r1','A computer follows instructions.',RED,'machine'],['r2','Input → process → output, plus storage.',BLUE,'input'],['r3','New program, new abilities.',TEAL,'Change']].forEach(([id,s,col,w],i)=>{const y=340+i*235;at(270,y,P(S(id)),()=>{sk(el(0,0,78),{closed:1,fill:col,seed:870+i});tx(String(i+1),0,4,96,{al:'center',col:WHITE})});tx(s,400,y+2,60,{a:E(S(id,w)-.1,.3)})});
 robot(1750,1010,.85,'happy',-1);
}
function tryit(){
 const n2=E(S('t2')-.35,.4);g.save();g.translate(0,-n2*H);
 tx('Your turn',960,130,130,{al:'center',k:P(S('t1','try')-.1)});tx('Find 3 things in your room with a computer inside.',960,245,60,{al:'center',f:'Shan',wt:700,a:E(S('t1','Look'),.3)});
 [470,960,1450].forEach((x,i)=>{const t=S('t1','three')+i*.3;at(x,610,P(t-.3),()=>{sk(rr(-190,-210,380,420,36),{closed:1,fill:WHITE,seed:880+i});tx('?',0,8,260,{al:'center',col:[RED,BLUE,TEAL][i]})})});g.restore();
 g.save();g.translate(0,(1-n2)*H);tag('Next: Lesson 2',960,170,1,{bg:GOLD,z:64});tx('Input, process, output, storage',960,330,108,{al:'center'});
 [icoKeys,icoGears,icoScreen,icoDrawer].forEach((f,i)=>at(390+i*380,570,P(S('t2',['input','process','output','storage'][i])-.1)*1.1,f));
 robot(960,1040,.82,'happy',0);g.restore();
}
const SCENES=[{from:'h1',bg:'cream',fn:hook},{from:'d1',bg:'sky',fn:defn},{from:'k1',bg:'butter',fn:kitchen},{from:'n1',bg:'mint',fn:names},{from:'e1',bg:'rose',fn:calc},{from:'w1',bg:'sky',fn:jam},{from:'s1',bg:'lilac',fn:useful},{from:'x1',bg:'butter',fn:secret},{from:'r0',bg:'cream',fn:recap},{from:'t1',bg:'mint',fn:tryit}];
const SFX=()=>[[S('h1','phone')-.15,'pop'],[S('h1','washing')-.15,'pop'],[S('h1','rocket')-.15,'pop'],[S('h2','computer'),'ding'],[S('h3','computer'),'draw'],[S('d1','instructions'),'pop'],[S('d2','information'),'pop'],[S('d2','tell'),'draw'],[S('d2','result'),'ding'],[S('k2','Tomatoes')-.2,'pop'],[S('k2','onions')-.2,'pop'],[S('k2','step'),'tick'],[S('k2','step')+.32,'tick'],[S('k2','step')+.64,'tick'],[S('k2','soup')-.35,'ding'],[S('k3','recipe')-.2,'whoosh'],[S('k3','completely'),'ding'],[S('k4','information'),'pop'],[S('k4','program'),'pop'],[S('k4','result'),'pop'],[S('n1','input'),'pop'],[S('n2','processing'),'pop'],[S('n3','output'),'pop'],[S('n4','storage'),'pop'],...['seven','plus','five','equals'].map(w=>[S('e1',w),'tick']),[S('e2','input'),'pop'],[S('e2','adds'),'pop'],[S('e3','twelve')-.1,'ding'],[S('w1','Not'),'pop'],[S('w2','put'),'pop'],[S('w3')+.1,'whoosh'],[S('w3')+.78,'thud'],[S('w3','not what'),'bad'],[S('s2'),'pop'],[S('s2','ordinary'),'draw'],[S('s3'),'pop'],...[0,1,2,3,4,5].map(i=>[S('s3','repeat')+i*.4,'tick']),[S('s4'),'pop'],[S('s4','music'),'pop'],[S('s4','game'),'pop'],[S('s4','map'),'pop'],[S('x1','one job'),'ding'],[S('x2','new job'),'pop'],[S('x2','changing'),'win'],[S('r1'),'pop'],[S('r2'),'pop'],[S('r3'),'pop'],[S('t1','three'),'pop'],[S('t2')-.35,'whoosh'],[S('t2','See'),'win']];
function thumb(){g.fillStyle='#F6B42C';g.fillRect(0,0,W,H);g.fillStyle='rgba(31,27,51,.09)';for(let y=30;y<H;y+=60)for(let q=30;q<W;q+=60)g.fillRect(q-3,y-3,6,6);tx('What IS a',110,290,205);tx('computer?',110,500,192,{col:'#C9331A'});tag('Lesson 1',330,790,1,{bg:WHITE,z:88});robot(1450,1010,2.1,'think',-1);tx('?',1755,300,330,{al:'center',col:BLUE,rot:.18})}
