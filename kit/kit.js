// Zero to PhD drawing kit. Loaded after timeline.js (TL) and before the lesson's scene.js.
const W=TL.w,H=TL.h,INK='#1F1B33',RED='#E9543B',BLUE='#2F5BE7',GOLD='#F6B42C',TEAL='#17998A',GREY='#A79F97',WHITE='#fff';
const PAPER={cream:'#F6EDDD',mint:'#DDF0E4',sky:'#DCE9F8',rose:'#F9E0DA',butter:'#FBEFC4',lilac:'#E7E1F5'};
const c=document.getElementById('c');c.width=W;c.height=H;const g=c.getContext('2d');let T=0,B=0;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3);
const E=(a,d)=>io(cl((T-a)/d)),P=a=>{const x=cl((T-a)/.38);if(x<=0)return 0;const s=1.9;return 1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const h=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const vn=(x,s)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(h(i+s*57),h(i+1+s*57),u)*2-1};
function sk(p,o={}){const{pr=1,w=7,col=INK,fill,closed,amp=2.6,seed=1,al=1}=o;if(pr<=0)return;let q=closed?[...p,p[0]]:p,r=[],L=0;
 for(let i=0;i<q.length-1;i++){const[a,b]=q[i],[x,y]=q[i+1],d=Math.hypot(x-a,y-b),n=Math.max(1,Math.round(d/12));for(let j=0;j<n;j++){const k=j/n;r.push([lerp(a,x,k),lerp(b,y,k),L+d*k])}L+=d}
 r.push([...q[q.length-1],closed?0:L]);const s=seed*13+B*3;r=r.map(([x,y,l])=>[x+vn(l/38,s)*amp,y+vn(l/38,s+1.37)*amp]);
 const n=Math.max(2,Math.ceil(r.length*cl(pr)));g.save();g.globalAlpha*=al;g.beginPath();r.slice(0,n).forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v));
 if(fill&&pr>=1){g.fillStyle=fill;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=col;g.lineCap=g.lineJoin='round';g.stroke()}g.restore()}
const el=(x,y,a,b=a,f=0,t=Math.PI*2)=>{const r=[],n=Math.max(12,Math.round((a+b)/4));for(let i=0;i<=n;i++){const k=f+(t-f)*i/n;r.push([x+Math.cos(k)*a,y+Math.sin(k)*b])}return r};
const rr=(x,y,w,q,r)=>[...el(x+w-r,y+r,r,r,-Math.PI/2,0),...el(x+w-r,y+q-r,r,r,0,Math.PI/2),...el(x+r,y+q-r,r,r,Math.PI/2,Math.PI),...el(x+r,y+r,r,r,Math.PI,Math.PI*1.5)];
function tx(s,x,y,z,o={}){const{col=INK,al='left',f='Bric',wt=800,k=1,rot=0,a=1}=o;if(k<=0||a<=0)return;g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(rot);g.scale(k,k);g.font=`${wt} ${z}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,0,0);g.restore()}
const at=(x,y,s,f,r=0)=>{if(s<=0)return;g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()};
const mw=(s,z)=>{g.save();g.font=`800 ${z}px Bric`;const w=g.measureText(s).width;g.restore();return w};
function robot(x,y,s,m='idle',look=0,seed=1){const bob=Math.sin(T*3.4)*3,bl=(T%2.7)<.1;at(x,y,s,()=>{
 sk([[-38,-70],[-42,0],[-62,2]],{seed:21,w:9});sk([[38,-70],[42,0],[62,2]],{seed:22,w:9});
 g.translate(0,bob);
 if(m=='happy'){sk([[-68,-125],[-125,-175]],{seed:23,w:9});sk([[68,-125],[125,-175]],{seed:24,w:9})}
 else if(m=='think'){sk([[-68,-125],[-112,-85]],{seed:23,w:9});sk([[68,-125],[120,-120],[84,-168]],{seed:24,w:9})}
 else{sk([[-68,-125],[-108,-80]],{seed:23,w:9});sk([[68,-125],[108,-80]],{seed:24,w:9})}
 sk(rr(-70,-160,140,100,26),{closed:1,fill:BLUE,seed:25});sk(el(0,-110,15),{closed:1,fill:GOLD,seed:26,w:6});
 g.rotate(m=='think'?.07:m=='sad'?-.1:Math.sin(T*2)*.02);
 sk([[0,-345],[4,-385]],{seed:27});sk(el(4,-398,14),{closed:1,fill:RED,seed:28,w:6});
 sk(rr(-120,-345,240,180,48),{closed:1,fill:'#fff',seed:29,w:8});sk(rr(-94,-320,188,130,34),{closed:1,fill:INK,seed:30,w:3});
 const l=look*15;g.fillStyle=GOLD;
 for(const d of[-1,1]){const ex=d*42+l,ey=-258;
  if(m=='happy')sk(el(ex,ey+8,19,20,Math.PI,Math.PI*2),{col:GOLD,w:10,seed:31});
  else if(m=='sad'){sk([[ex-14,ey-14],[ex+14,ey+14]],{col:GOLD,w:9});sk([[ex+14,ey-14],[ex-14,ey+14]],{col:GOLD,w:9})}
  else{g.beginPath();g.ellipse(ex,ey,m=='think'&&d>0?21:15,bl?2:(m=='think'&&d>0?25:19),0,0,7);g.fill()}}
 if(m=='happy')sk(el(l,-226,17,12,.2,Math.PI-.2),{col:GOLD,w:7});else sk([[l-12,-216],[l+12,m=='think'?-220:-216]],{col:GOLD,w:7});
})}
function cat(x,y,s,pr=1){at(x,y,s,()=>{const F=pr>=1?'#F4A64A':null,w=8,tl=Math.sin(T*2.6)*22;
 sk([[92,-30],[165,-40],[190,-110],[165+tl,-175]],{pr,w:34,seed:40});if(F)sk([[92,-30],[165,-40],[190,-110],[165+tl,-175]],{w:20,col:F,seed:40});
 sk([[-80,-10],[-98,-90],[-64,-190],[64,-190],[98,-90],[80,-10],[60,0],[-60,0]],{closed:1,fill:F,pr,seed:41,w});
 sk([[-22,0],[-22,-62]],{pr,seed:42,w:6});sk([[22,0],[22,-62]],{pr,seed:43,w:6});
 const hd=[[-112,-300],[-104,-400],[-48,-352],[0,-360],[48,-352],[104,-400],[112,-300],[92,-222],[40,-186],[-40,-186],[-92,-222]];
 sk(hd,{closed:1,fill:F,pr,seed:44,w});if(pr<1)return;
 for(const d of[-1,1]){sk([[d*88,-368],[d*62,-344]],{col:RED,w:9,seed:45});g.fillStyle=INK;g.beginPath();g.ellipse(d*46,-284,12,(T%3.3)<.1?2:17,0,0,7);g.fill();
  sk([[d*64,-242],[d*142,-256]],{w:5,seed:46});sk([[d*64,-230],[d*140,-222]],{w:5,seed:47});sk(el(d*13,-240,13,11,0,Math.PI),{w:6,seed:48});
  sk([[d*96,-130],[d*62,-122]],{w:7,seed:49})}
 sk([[-9,-256],[9,-256],[0,-246]],{closed:1,fill:RED,w:4});sk([[0,-355],[0,-326]],{w:7})})}
const mix=(a,b,k)=>{const p=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(lerp(v,y[i],k)).toString(16).padStart(2,'0')).join('')};
function star(x,y,s,sd){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?.45:1;p.push([x+Math.cos(a)*s*r,y+Math.sin(a)*s*r])}sk(p,{closed:1,fill:GOLD,seed:sd,w:6})}

// time of a spoken line: S('a1') start, S('a1',.5) start+0.5 s, S('a1','word') about when that word is said, S('a1','end')
const S=(id,o=0)=>{const l=TL.l[id];if(!l)throw Error('no line '+id);if(o==='end')return l.t+l.d;if(typeof o==='number')return l.t+o;const i=l.x.toLowerCase().indexOf(o.toLowerCase());if(i<0)throw Error('no word "'+o+'" in '+id);return l.t+l.d*i/l.x.length};
const tw=(s,z,f='Bric',wt=800)=>{g.save();g.font=`${wt} ${z}px ${f}`;const w=g.measureText(s).width;g.restore();return w};
function tag(s,x,y,k,o={}){const{bg=WHITE,col=INK,z=46,seed=400}=o;if(k<=0)return;const w=tw(s,z)+z*1.1,h=z*1.65;at(x,y,k,()=>{sk(rr(-w/2,-h/2,w,h,h*.36),{closed:1,fill:bg,seed,w:6});tx(s,0,2,z,{al:'center',col})})}
function arrow(x1,y1,x2,y2,k,col=INK,seed=410){if(k<=0)return;const a=Math.atan2(y2-y1,x2-x1),L=30;sk([[x1,y1],[lerp(x1,x2,k),lerp(y1,y2,k)]],{col,w:11,seed});if(k>.9)sk([[x2-Math.cos(a-.6)*L,y2-Math.sin(a-.6)*L],[x2,y2],[x2-Math.cos(a+.6)*L,y2-Math.sin(a+.6)*L]],{col,w:11,seed:seed+1})}
function bubble(lines,x,y,k,o={}){const{z=50,tail=-1,col=INK}=o;if(k<=0)return;const w=Math.max(...lines.map(l=>tw(l,z)))+z*1.4,h=lines.length*z*1.25+z*.9;at(x,y,k,()=>{sk([[tail*w*.2,h/2-12],[tail*w*.34,h/2+52],[tail*w*.06,h/2-12]],{closed:1,fill:WHITE,seed:420});sk(rr(-w/2,-h/2,w,h,34),{closed:1,fill:WHITE,seed:421});g.fillStyle=WHITE;g.fillRect(Math.min(tail*w*.2,tail*w*.06)+5,h/2-20,w*.14-10,18);lines.forEach((l,i)=>tx(l,0,(i-(lines.length-1)/2)*z*1.25+2,z,{al:'center',col}))})}
const ground=(y,a=0,b=W,seed=430)=>sk([[a,y],[b,y]],{seed});
const box=(x,y,w,h,k=1,o={})=>at(x,y,k,()=>sk(rr(-w/2,-h/2,w,h,o.r??28),{closed:1,fill:o.fill||WHITE,seed:o.seed||440,w:o.w||8}));
// ---- props (x,y = bottom centre)
const phone=(x,y,s=1,f)=>at(x,y,s,()=>{sk(rr(-95,-360,190,360,30),{closed:1,fill:INK,seed:500});sk(rr(-78,-326,156,280,12),{closed:1,fill:'#BFD3FA',seed:501,w:4});sk(el(0,-23,10),{closed:1,col:WHITE,w:4});f&&f()});
const washer=(x,y,s=1)=>at(x,y,s,()=>{sk(rr(-165,-360,330,360,22),{closed:1,fill:WHITE,seed:510});sk([[-165,-285],[165,-285]],{seed:511,w:6});sk(el(-110,-322,17),{closed:1,fill:RED,seed:512,w:5});sk(el(-60,-322,17),{closed:1,fill:GOLD,seed:513,w:5});sk(rr(20,-338,115,32,8),{closed:1,fill:INK,seed:514,w:3});sk(el(0,-145,108),{closed:1,fill:GREY,seed:515});sk(el(0,-145,82),{closed:1,fill:'#9FC4F5',seed:516,w:6});g.save();g.translate(0,-145);g.rotate(T*2.4);sk(el(0,0,46,46,0,2.2),{col:WHITE,w:11});sk(el(0,0,46,46,3.1,5.2),{col:BLUE,w:11});g.restore()});
const rocket=(x,y,s=1)=>at(x,y+Math.sin(T*2.2)*6,s,()=>{const f=1+.25*Math.sin(T*23);sk([[-38,-66],[0,-66+88*f],[38,-66]],{closed:1,fill:GOLD,seed:520});for(const d of[-1,1])sk([[d*66,-210],[d*126,-92],[d*122,-48],[d*56,-84]],{closed:1,fill:RED,seed:521+d});sk([[-60,-70],[-78,-190],[-60,-320],[0,-430],[60,-320],[78,-190],[60,-70]],{closed:1,fill:WHITE,seed:524});sk(el(0,-252,33),{closed:1,fill:'#9FC4F5',seed:525});sk([[-46,-345],[46,-345]],{seed:526,w:6})});
const toaster=(x,y,s=1,up=0)=>at(x,y,s,()=>{for(const d of[-58,58])sk(rr(d-46,-215-up*70,92,120,24),{closed:1,fill:'#E9B36B',seed:530+d,w:7});sk(rr(-160,-180,320,180,46),{closed:1,fill:TEAL,seed:533});sk([[160,-118],[196,-118]],{w:15,seed:534});sk(el(-96,-62,17),{closed:1,fill:GOLD,seed:535,w:5})});
const chip=(x,y,s=1)=>at(x,y,s,()=>{for(let i=-1;i<2;i++){sk([[-78,i*30],[78,i*30]],{w:7,seed:540+i});sk([[i*30,-78],[i*30,78]],{w:7,seed:543+i})}sk(rr(-56,-56,112,112,12),{closed:1,fill:GOLD,seed:546});sk(rr(-28,-28,56,56,8),{closed:1,fill:INK,seed:547,w:4})});
const bread=(x,y,s=1,jam=0)=>at(x,y,s,()=>{sk(el(0,-10,185,18),{closed:1,fill:WHITE,seed:550,w:6});sk(rr(-125,-62,250,46,20),{closed:1,fill:'#E9B36B',seed:551});if(jam>0)sk([[-108,-64],[-108+216*jam,-64]],{w:22,col:RED,seed:552})});
const sandwich=(x,y,s=1)=>{bread(x,y,s,1);at(x,y,s,()=>sk(rr(-125,-116,250,46,20),{closed:1,fill:'#E9B36B',seed:553}))};
const jar=(x,y,s=1,lid=1,rot=0)=>at(x,y,s,()=>{sk(rr(-68,-150,136,150,24),{closed:1,fill:'#D8402F',seed:560});sk(rr(-50,-104,100,60,8),{closed:1,fill:'#FFF6E4',seed:561,w:5});tx('JAM',0,-73,34,{al:'center'});if(lid)sk(rr(-60,-186,120,38,10),{closed:1,fill:GOLD,seed:562})},rot);
const gear=(x,y,r,a,col)=>{const p=[];for(let i=0;i<32;i++){const q=a+i/32*6.283,R=(i%4<2)?r:r*.77;p.push([x+Math.cos(q)*R,y+Math.sin(q)*R])}sk(p,{closed:1,fill:col,seed:570,w:7,amp:1.2});sk(el(x,y,r*.3),{closed:1,fill:WHITE,seed:571,w:6})};
const bowl=(x,y,s=1)=>at(x,y,s,()=>{for(const d of[-50,0,50])sk([0,1,2,3,4,5,6].map(i=>[d+Math.sin(i*1.1+T*3+d)*11,-160-i*17]),{w:7,col:GREY,seed:580+d});sk([...el(0,-120,140,120,0,Math.PI)],{closed:1,fill:BLUE,seed:583});sk(el(0,-120,140,24),{closed:1,fill:'#E9743B',seed:584})});
const cake=(x,y,s=1)=>at(x,y,s,()=>{sk(el(0,-8,170,18),{closed:1,fill:WHITE,seed:590,w:6});sk(rr(-130,-125,260,115,18),{closed:1,fill:'#E9B36B',seed:591});sk(rr(-138,-160,276,58,24),{closed:1,fill:'#F7B7C0',seed:592});sk([[0,-162],[0,-214]],{w:12,col:BLUE,seed:593});sk(el(0,-236,11,17+Math.sin(T*17)*3),{closed:1,fill:GOLD,seed:594,w:5})});
const laptop=(x,y,s=1,f)=>at(x,y,s,()=>{sk(rr(-230,-330,460,300,22),{closed:1,fill:INK,seed:600});sk(rr(-206,-308,412,254,10),{closed:1,fill:'#EAF1FF',seed:601,w:4});sk([[-280,0],[-236,-32],[236,-32],[280,0]],{closed:1,fill:GREY,seed:602});g.save();g.translate(0,-181);f&&f();g.restore()});
// small pictures centred on 0,0 (about 160 px)
const icoNote=()=>{sk([[-30,50],[-30,-62],[52,-80],[52,32]],{w:12,seed:610});sk(el(-52,52,27,20),{closed:1,fill:RED,seed:611});sk(el(30,34,27,20),{closed:1,fill:RED,seed:612})};
const icoGame=()=>{sk(rr(-105,-52,210,110,50),{closed:1,fill:TEAL,seed:613});sk([[-82,2],[-34,2]],{w:14,col:WHITE,seed:614});sk([[-58,-22],[-58,26]],{w:14,col:WHITE,seed:615});sk(el(42,14,14),{closed:1,fill:GOLD,seed:616,w:4});sk(el(74,-12,14),{closed:1,fill:RED,seed:617,w:4})};
const icoMap=()=>{sk([[-105,-52],[-35,-76],[35,-52],[105,-76],[105,56],[35,78],[-35,56],[-105,78]],{closed:1,fill:'#CDEBC9',seed:618});sk([[-72,46],[-20,10],[28,34],[62,-10]],{w:9,col:BLUE,seed:619});sk([[62,-12],[40,-50],[62,-74],[84,-50]],{closed:1,fill:RED,seed:620,w:5})};
const tick=(x,y,k,s=1,col=TEAL)=>sk([[x-24*s,y],[x-6*s,y+20*s],[x+28*s,y-24*s]],{pr:k,col,w:13*s,seed:630});
function chefHat(x,y,s){at(x,y,s,()=>{for(const[a,b,r]of[[-58,-62,44],[58,-62,44],[0,-88,56]])sk(el(a,b,r),{closed:1,fill:WHITE,seed:640+a,w:7});sk(rr(-80,-52,160,60,10),{closed:1,fill:WHITE,seed:643,w:7});g.fillStyle=WHITE;g.fillRect(-70,-72,140,30)})}
// burnt-in captions for Shorts: the spoken line in groups of up to 4 words
function captions(y=1500,z=74){for(const id in TL.l){const l=TL.l[id];if(T<l.t-.05||T>l.t+l.d+.12)continue;const w=l.x.split(' '),n=Math.ceil(w.length/4),q=Math.ceil(w.length/n);let p=0;for(let i=0;i<w.length;i+=q){const s=w.slice(i,i+q).join(' '),a=l.t+l.d*p/l.x.length;p+=s.length+1;const b=i+q>=w.length?l.t+l.d+.12:l.t+l.d*p/l.x.length;if(T>=a-.05&&T<b-.05){const zz=Math.min(z,z*(W-130)/tw(s,z)),wd=tw(s,zz)+60;sk(rr(W/2-wd/2,y-zz*.8,wd,zz*1.6,26),{closed:1,fill:INK,seed:650,w:4});tx(s,W/2,y+2,zz,{al:'center',col:WHITE})}}}}
// a full-screen chapter card: withChapters(list) puts one before every chapter in lesson.json except the first (leave a 2.9 s pause there)
const withChapters=L=>L.flatMap(s=>{const i=TL.ch.findIndex(c=>c[0]==s.from);if(i<1)return[s];const col=[RED,BLUE,TEAL,'#7A4FC9','#C9731A'][i%5];return[{from:s.from,lead:2.45,bg:col,fn:()=>{const t=S(s.from)-2.45,z=Math.min(118,118*1560/tw(TL.ch[i][1],118));tx(String(i),960,390,330,{al:'center',col:'rgba(255,255,255,.28)',k:P(t+.35)});tx(TL.ch[i][1],960,600,z,{al:'center',col:WHITE,k:P(t+.5)});TL.ch.slice(1).forEach((_,q,a)=>{const x=960+(q-(a.length-1)/2)*58;sk(el(x,800,q+1==i?17:10),{closed:1,fill:q<i?WHITE:'rgba(255,255,255,.35)',w:0,seed:660+q})})}},s]});
// ---- frame: SCENES=[{from:'line id',bg:'cream',fn}], first scene starts at 0; the camera pans between scenes
const PAN=.65,sc0=i=>i?S(SCENES[i].from)-(SCENES[i].lead||.5):0;
window.sfx=()=>[...SCENES.slice(1).map((_,i)=>[sc0(i+1),'whoosh']),...(typeof SFX==='undefined'?[]:SFX())];
window.draw=t=>{T=t;B=Math.floor(t*7);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 SCENES.forEach((s,i)=>{const a=sc0(i),e=i<SCENES.length-1?sc0(i+1)+PAN:1e9;if(t<a||t>=e)return;const up=W<H,x=(i?1-E(a,PAN):0)-(i<SCENES.length-1?E(sc0(i+1),PAN):0);
  g.save();g.translate(up?0:x*W,up?x*H:0);g.fillStyle=PAPER[s.bg]||s.bg||PAPER.cream;g.fillRect(-1,-1,W+2,H+2);g.fillStyle='rgba(31,27,51,.07)';for(let y=30;y<H;y+=60)for(let q=30;q<W;q+=60)g.fillRect(q-2,y-2,4,4);s.fn();g.restore()});if(W<H)captions()};
window.thumbFrame=()=>{T=1.5;B=3;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;thumb()};
