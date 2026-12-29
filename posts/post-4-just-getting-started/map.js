// Adds store photo frames and logo pins. Earlier cut without photos: just-getting-started.mp4
const W=window.VW||1080,H=window.VH||1920,FPS=30,DUR=25.5,D=window.DATA,cv=document.getElementById('c'),g=cv.getContext('2d');
const C={ink:'#5b3a29',acc:'#b0562f',mid:'#9b5d43',land:'#f4ead9',water:'#c8d9d6',cream:'#fbf5ea'};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lin=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sine=x=>.5-.5*Math.cos(Math.PI*x),out=x=>1-Math.pow(1-x,3),back=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
let sd=5;const R=()=>(sd=sd*16807%2147483647)/2147483647;
const B=D.near.blr.c,Y=D.near.hyd.c;
// route
const rt=[];for(let i=0;i<D.route.length;i+=2)rt.push([D.route[i],D.route[i+1]]);
const L=[0];for(let i=1;i<rt.length;i++)L.push(L[i-1]+Math.hypot(rt[i][0]-rt[i-1][0],rt[i][1]-rt[i-1][1]));const LT=L[L.length-1];
function at(u){const d=cl(u)*LT;let a=0,b=L.length-1;while(b-a>1){const m=a+b>>1;L[m]<=d?a=m:b=m}const k=(d-L[a])/((L[b]-L[a])||1);return[mix(rt[a][0],rt[b][0],k),mix(rt[a][1],rt[b][1],k),a]}
function smoothAt(u,r){let x=0,y=0,n=0;for(let i=-6;i<=6;i++){const p=at(u+i/6*r);x+=p[0];y+=p[1];n++}return[x/n,y/n]}
// van Wijk zoom
function vw(p,q,t){const r=Math.SQRT2,[x0,y0,w0]=p,[x1,y1,w1]=q,dx=x1-x0,dy=y1-y0,d2=dx*dx+dy*dy;
 if(d2<1e-9){const S=Math.log(w1/w0)/r;return[x0+t*dx,y0+t*dy,w0*Math.exp(r*t*S)]}
 const d=Math.sqrt(d2),b0=(w1*w1-w0*w0+4*d2)/(2*w0*2*d),b1=(w1*w1-w0*w0-4*d2)/(2*w1*2*d),r0=Math.log(Math.sqrt(b0*b0+1)-b0),r1=Math.log(Math.sqrt(b1*b1+1)-b1),S=(r1-r0)/r,s=t*S,c=Math.cosh(r0),u=w0/(2*d)*(c*Math.tanh(r*s+r0)-Math.sinh(r0));
 return[x0+u*dx,y0+u*dy,w0*c/Math.cosh(r*s+r0)]}
// timeline
const T={z1:[2.5,5.3],pin1:5.0,z2:[7.6,9.7],drive:[9.2,14.2],z3:[13.9,16.5],pin2:16.2,z4:[18.8,21.0],end:20.7};
const mid=[(B[0]+Y[0])/2+6,(B[1]+Y[1])/2],R0=[mid[0],mid[1]-10,680],R1=[mid[0]+8,mid[1]-92,850],SW=.6;
const du=t=>sine(lin(t,...T.drive));
const fol=t=>{const p=smoothAt(cl(du(t),0,1),.03);return[p[0],p[1]-12,215]};
function cam(t){if(window.STILL)return STILL.cam();let c,a=0;const s1=[B[0],B[1]-.02,SW],s1b=[B[0],B[1]-.02,SW*.86],s2=[Y[0],Y[1]-.02,SW],s2b=[Y[0],Y[1]-.02,SW*.86];
 if(t<T.z1[0])c=[R0[0],R0[1],R0[2]*(1.06-.06*sine(t/T.z1[0]))];
 else if(t<T.z1[1])c=vw(R0,s1,io(lin(t,...T.z1)));
 else if(t<T.z2[0])c=vw(s1,s1b,sine(lin(t,T.z1[1],T.z2[0])));
 else if(t<T.z2[1])c=vw(s1b,fol(T.z2[1]),io(lin(t,...T.z2)));
 else if(t<T.z3[0])c=fol(t);
 else if(t<T.z3[1])c=vw(fol(T.z3[0]),s2,io(lin(t,...T.z3)));
 else if(t<T.z4[0])c=vw(s2,s2b,sine(lin(t,T.z3[1],T.z4[0])));
 else if(t<T.z4[1])c=vw(s2b,R1,io(lin(t,...T.z4)));
 else c=[R1[0],R1[1],R1[2]*(1-.03*lin(t,T.z4[1],DUR))];
 const near=cl(1-Math.log(c[2]/SW)/Math.log(40));
 a=near*(t<11?mix(-.34,-.12,lin(t,4,8.5)):mix(.32,.1,lin(t,15,20)));
 return{x:c[0],y:c[1],w:c[2],s:W/c[2],ky:mix(1,.68,sine(near)),ca:Math.cos(a),sa:Math.sin(a),near}}
let K;const P=(x,y)=>{const dx=(x-K.x)*K.s,dy=(y-K.y)*K.s;return[W/2+dx*K.ca-dy*K.sa,H/2+(dx*K.sa+dy*K.ca)*K.ky]};
function path(a,ox=0,oy=0,close){let vis=false;const n=a.length;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<n;i+=2){const p=P(a[i]+ox,a[i+1]+oy);tmp[i]=p[0];tmp[i+1]=p[1];if(p[0]<x0)x0=p[0];if(p[0]>x1)x1=p[0];if(p[1]<y0)y0=p[1];if(p[1]>y1)y1=p[1]}
 if(x1<-60||x0>W+60||y1<-60||y0>H+60)return 0;g.moveTo(tmp[0],tmp[1]);for(let i=2;i<n;i+=2)g.lineTo(tmp[i],tmp[i+1]);if(close)g.closePath();return 1}
const tmp=new Float64Array(40000);
// decoration
const riverKm=[];D.rivers.forEach(r=>{for(let i=0;i<r[1].length;i+=2)riverKm.push([r[1][i],r[1][i+1]])});
const land=new Path2D;D.states.forEach(([n,a])=>{land.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)land.lineTo(a[i],a[i+1]);land.closePath()});
const deco=[];for(let x=mid[0]-460;x<mid[0]+460;x+=27)for(let y=mid[1]-720;y<mid[1]+720;y+=27){const q=[x+R()*20,y+R()*20],k=R(),z=R();if(k<.34)continue;
 if(!g.isPointInPath(land,q[0]+0,q[1]))continue;
 let ok=1;for(let i=0;i<rt.length;i+=3)if(Math.hypot(rt[i][0]-q[0],rt[i][1]-q[1])<17){ok=0;break}
 if(ok)for(const r of riverKm)if(Math.hypot(r[0]-q[0],r[1]-q[1])<8){ok=0;break}
 if([[B,-46,-4],[Y,52,4]].some(([c,a,b])=>Math.abs(q[0]-c[0]-a)<48&&Math.abs(q[1]-c[1]-b)<42))ok=0;
 if(ok)deco.push([q[0],q[1],k<.46?2:k<.72?1:0,.8+z*.45])}
deco.sort((a,b)=>a[1]-b[1]);
function tree(x,y,s,k){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#5b3a2918';g.beginPath();g.ellipse(4,1,13,4,0,0,7);g.fill();
 if(k==2){g.fillStyle='#d9c09b';g.beginPath();g.moveTo(-30,2);g.quadraticCurveTo(-14,-30,-3,-28);g.quadraticCurveTo(12,-24,30,2);g.fill();g.fillStyle='#e8d5b6';g.beginPath();g.moveTo(-30,2);g.quadraticCurveTo(-14,-30,-3,-28);g.quadraticCurveTo(-8,-12,-2,2);g.fill()}
 else{g.fillStyle='#8a5f45';g.fillRect(-1.5,-10,3,11);g.fillStyle=k?'#a9b088':'#b9b98f';g.beginPath();if(k)g.ellipse(0,-19,9,13,0,0,7);else{g.moveTo(-11,-7);g.lineTo(0,-36);g.lineTo(11,-7)}g.fill();g.fillStyle='#ffffff2e';g.beginPath();if(k)g.ellipse(-3,-22,4,8,0,0,7);else{g.moveTo(-11,-7);g.lineTo(0,-36);g.lineTo(-1,-7)}g.fill()}g.restore()}
function charminar(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#5b3a2922';g.beginPath();g.ellipse(6,0,62,9,0,0,7);g.fill();
 const a='#e2bd8e',b='#c99b69',d='#7d4f35';const min=(X,h)=>{g.fillStyle=b;g.fillRect(X-6,-h,12,h);g.fillStyle=a;g.fillRect(X-6,-h,5,h);g.fillStyle=d;for(const q of[.42,.62,.8])g.fillRect(X-8,-h*q,16,3);g.fillStyle=a;g.beginPath();g.moveTo(X-8,-h);g.quadraticCurveTo(X-9,-h-13,X,-h-22);g.quadraticCurveTo(X+9,-h-13,X+8,-h);g.fill();g.fillStyle=d;g.fillRect(X-1,-h-31,2,10)};
 min(-28,118);min(28,118);g.fillStyle=a;g.fillRect(-44,-66,88,66);g.fillStyle=b;g.fillRect(-44,-72,88,7);g.fillRect(-36,-90,72,18);g.fillStyle=d;for(let i=-30;i<=26;i+=10){g.beginPath();g.arc(i+2.5,-80,3,Math.PI,0);g.rect(i-.5,-80,6,6);g.fill()}
 g.beginPath();g.moveTo(-22,0);g.lineTo(-22,-28);g.quadraticCurveTo(-20,-46,0,-54);g.quadraticCurveTo(20,-46,22,-28);g.lineTo(22,0);g.fill();min(-46,132);min(46,132);g.restore()}
function vidhana(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#5b3a2922';g.beginPath();g.ellipse(6,0,92,9,0,0,7);g.fill();const a='#ead0a8',b='#cfa678',d='#7d4f35';
 g.fillStyle=a;g.fillRect(-84,-44,168,44);g.fillStyle=b;g.fillRect(-88,-49,176,6);g.fillRect(-86,-6,172,6);g.fillStyle=d;for(let i=-76;i<=68;i+=12)if(Math.abs(i+4)>24)for(const Y of[-37,-21]){g.fillRect(i,Y,6,9)}
 for(const X of[-72,72]){g.fillStyle=a;g.fillRect(X-10,-60,20,12);g.fillStyle=b;g.beginPath();g.arc(X,-60,10,Math.PI,0);g.fill()}
 g.fillStyle=a;g.fillRect(-28,-62,56,62);g.fillStyle=b;g.fillRect(-32,-66,64,6);g.fillStyle=d;for(let i=-22;i<=16;i+=9.5)g.fillRect(i,-54,4,46);g.fillStyle='#f6e6c9';for(let i=-17;i<=14;i+=9.5)g.fillRect(i,-56,4,50);
 g.fillStyle=a;g.fillRect(-18,-80,36,15);g.fillStyle=b;g.beginPath();g.moveTo(-20,-80);g.bezierCurveTo(-24,-110,24,-110,20,-80);g.fill();g.fillStyle=d;g.fillRect(-1.5,-118,3,16);g.restore()}
function van(x,y,a,s,t){g.save();g.translate(x,y);g.save();g.rotate(a);g.translate(5,7);g.fillStyle='#5b3a2938';rr(-19*s,-34*s,38*s,70*s,9*s);g.fill();g.restore();g.rotate(a);g.scale(s,s);
 g.fillStyle='#4a2f22';for(const[X,Yy]of[[-20,-22],[16,-22],[-20,14],[16,14]]){rr(X,Yy,4,13,2);g.fill()}
 g.fillStyle=C.acc;rr(-18,-34,36,68,9);g.fill();g.fillStyle='#f7ddc4';rr(-14,-23,28,11,4);g.fill();g.fillStyle='#fff8ec';rr(-14,-9,28,38,4);g.fill();
 // cargo: a lamp and a vase, seen from above
 g.fillStyle='#e9b864';g.beginPath();g.arc(-3,1,8.5,0,7);g.fill();g.strokeStyle='#c98f3c';g.lineWidth=1.2;for(const r of[5.5,2.4]){g.beginPath();g.arc(-3,1,r,0,7);g.stroke()}g.fillStyle='#8fa08a';g.beginPath();g.arc(5,18,6.5,0,7);g.fill();g.fillStyle='#5d6d5a';g.beginPath();g.arc(5,18,2.8,0,7);g.fill();
 g.fillStyle='#ffe9b0';g.fillRect(-14,-34,7,3);g.fillRect(7,-34,7,3);g.restore()}
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
const img=s=>{const i=new Image;i.src=s;return i},mark=img('assets/mark.svg'),logo=img('assets/logo.svg'),pinLogo=img('assets/pin-logo.svg'),LP=!window.STILL;
const shots={blr:[1,2,3,4].map(i=>img(`assets/stores/blr-${i}.jpg`)),hyd:[1,2,3,4].map(i=>img(`assets/stores/hyd-${i}.jpg`))};
// near data prep
for(const c of['blr','hyd']){const n=D.near[c];n.b.forEach(b=>{const a=b[1];let x=0,y=0,A=0;const m=a.length/2;for(let i=0;i<m;i++){x+=a[2*i];y+=a[2*i+1];const j=(i+1)%m;A+=a[2*i]*a[2*j+1]-a[2*j]*a[2*i+1]}b[2]=x/m;b[3]=y/m;b[4]=(b[0]||2+R()*2.6)*3.3;if(A<0){const r=[];for(let i=m-1;i>=0;i--)r.push(a[2*i],a[2*i+1]);b[1]=r}b[5]=R();b[6]=Math.abs(A)*5e5});
 let best=1e9;n.b.forEach(b=>{const d=Math.hypot(b[2],b[3]);if(d<best&&b[6]>90){best=d;n.home=b}});n.trees=[];n.park.forEach(p=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}const q=new Path2D;q.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)q.lineTo(p[i],p[i+1]);if((x1-x0)>1)return;for(let x=x0;x<x1;x+=.017)for(let y=y0;y<y1;y+=.017){const X=x+R()*.012,Yy=y+R()*.012;if(g.isPointInPath(q,X,Yy)&&Math.hypot(X,Yy)<1.1)n.trees.push([X,Yy,.7+R()*.6])}})}
function city(c){const n=D.near[c],w=D.wide[c],[ox,oy]=n.c,s=K.s,q=P(ox,oy);if(K.w>110||Math.hypot(q[0]-W/2,q[1]-H/2)>3500&&K.w<20)return;
 g.save();g.lineJoin=g.lineCap='round';g.globalAlpha=1-lin(K.w,45,105);
 g.fillStyle=C.water;g.beginPath();w.w.forEach(a=>path(a,ox,oy,1));g.fill();
 if(K.w<9){const al=1-lin(K.w,4,9);g.globalAlpha=al;g.fillStyle='#d3dab9';g.beginPath();n.park.forEach(a=>path(a,ox,oy,1));g.fill();g.fillStyle=C.water;g.beginPath();n.water.forEach(a=>path(a,ox,oy,1));g.fill()}
 g.globalAlpha=1-lin(K.w,45,105);
 for(const k of[0,1]){if(k==0&&K.w>60)continue;g.beginPath();w.r.forEach(r=>r[0]==k&&path(r[1],ox,oy));const lw=Math.max(k?3.2:1.7,(k?.017:.013)*s);if(K.w<14){g.lineWidth=lw+3;g.strokeStyle='#e0c9a8';g.stroke()}g.lineWidth=lw;g.strokeStyle=K.w<14?'#fffdf8':(k?'#d9b78f':'#e4cdac');g.stroke()}
 if(K.w<7){const al=1-lin(K.w,3,7);g.globalAlpha=al;const m=[.005,.008,.011,.014,.017];for(const pass of[0,1])for(const k of[-1,0,1,2,3]){g.beginPath();n.roads.forEach(r=>r[0]==k&&path(r[1],ox,oy));const lw=Math.max(1,m[k+1]*s);g.lineWidth=pass?lw:lw+3;g.strokeStyle=pass?'#fffdf8':'#e0c9a8';g.stroke()}}
 if(K.w<2.4){const up=out(1-lin(K.w,.75,2.2)),al=1-lin(K.w,1.3,2.4);g.globalAlpha=al;const V=s/1000*1.5*up,it=[];
  n.b.forEach(b=>{const p=P(b[2]+ox,b[3]+oy);if(p[0]>-90&&p[0]<W+90&&p[1]>-90&&p[1]<H+160)it.push([p[1],b])});n.trees.forEach(t=>{const p=P(t[0]+ox,t[1]+oy);if(p[0]>-30&&p[0]<W+30&&p[1]>-30&&p[1]<H+60)it.push([p[1],0,p[0],t[2]])});it.sort((a,b)=>a[0]-b[0]);
  // ground shadows
  g.fillStyle='#7a4f3422';g.beginPath();it.forEach(([,b])=>{if(!b)return;const a=b[1],h=b[4]*V;for(let i=0;i<a.length;i+=2){const p=P(a[i]+ox,a[i+1]+oy);i?g.lineTo(p[0]+h*.55,p[1]+h*.28):g.moveTo(p[0]+h*.55,p[1]+h*.28)}g.closePath()});g.fill();
  it.forEach(([y,b,x,ts])=>{if(!b){g.globalAlpha=al;const r=.0062*s*ts*up;g.fillStyle='#8f9b71';g.beginPath();g.arc(x,y-r*.9,r,0,7);g.fill();g.fillStyle='#a9b38a';g.beginPath();g.arc(x-r*.2,y-r*1.15,r*.68,0,7);g.fill();return}
   const home=b===n.home,a=b[1],h=b[4]*V*(home?1.25:1),m=a.length/2,p=[];for(let i=0;i<m;i++)p.push(P(a[2*i]+ox,a[2*i+1]+oy));
   for(let i=0;i<m;i++){const u=p[i],v=p[(i+1)%m];if(v[0]-u[0]>=0)continue;const f=cl((v[1]-u[1])/(Math.hypot(v[0]-u[0],v[1]-u[1])||1)*.5+.5);g.fillStyle=home?(f>.5?'#8f3f1f':'#a04a27'):(f>.5?'#d2b591':'#dfc8a8');g.beginPath();g.moveTo(u[0],u[1]);g.lineTo(v[0],v[1]);g.lineTo(v[0],v[1]-h);g.lineTo(u[0],u[1]-h);g.fill()}
   g.fillStyle=home?'#cc7346':b[5]<.12?'#efd2b4':b[5]<.24?'#f3e3c6':'#fdf7ec';g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]-h):g.moveTo(q[0],q[1]-h));g.closePath();g.fill();g.strokeStyle=home?'#8f3f1f':'#dcc5a4';g.lineWidth=1;g.stroke()})}
 g.restore()}
function pin(c,t0,t,k=1,lift=0){if(t<t0)return;const n=D.near[c],q=P(...n.c),u=lin(t,t0,t0+.75),bo=u<.45?1-Math.pow(u/.45,2):Math.abs(Math.sin((u-.45)/.55*Math.PI*2))*.12*(1-u)*2.2,sc=k*mix(.6,1,out(lin(t,t0,t0+.3)));
 const y=q[1]-lift-bo*700*k;const near=u>=.45;
 for(let i=0;i<3;i++){const v=((t-t0-.35)/1.9-i*.33);if(v<0)continue;const f=v%1;g.strokeStyle=C.acc;g.globalAlpha=(1-f)*.5;g.lineWidth=5*k;g.beginPath();g.ellipse(q[0],q[1]-lift,(20+f*150)*k,(20+f*150)*k*K.ky,0,0,7);g.stroke()}g.globalAlpha=1;
 g.fillStyle='#4a2f2244';g.beginPath();g.ellipse(q[0],q[1]-lift,(near?26:14)*k,(near?10:5)*k,0,0,7);g.fill();
 g.save();g.translate(q[0],y);g.scale(sc,sc);g.fillStyle=C.acc;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-18,-40,-74,-76,-74,-134);g.arc(0,-134,74,Math.PI,0);g.bezierCurveTo(74,-76,18,-40,0,0);g.fill();g.fillStyle='#ffffff20';g.beginPath();g.arc(0,-134,74,Math.PI*.75,Math.PI*1.6);g.arc(0,-134,60,Math.PI*1.6,Math.PI*.75,true);g.fill();g.fillStyle='#fffaf0';g.beginPath();g.arc(0,-134,LP?64:55,0,7);g.fill();if(LP)g.drawImage(pinLogo,-58,-150,116,25.6);else g.drawImage(mark,-39,-169,78,68);g.restore()}
function txt(s,x,y,f,col,al='center',ls=0){g.font=f;g.fillStyle=col;g.textAlign=al;g.letterSpacing=ls+'px';g.fillText(s,x,y);g.letterSpacing='0px'}
function rise(s,y,f,col,t,t0,ls=0,x=W/2){const ws=s.split(' ');g.font=f;g.letterSpacing=ls+'px';const sp=g.measureText(' ').width,w=ws.map(a=>g.measureText(a).width);let X=x-(w.reduce((a,b)=>a+b,0)+sp*(ws.length-1))/2;ws.forEach((a,i)=>{const u=out(lin(t,t0+i*.09,t0+i*.09+.6));const o=g.globalAlpha;g.globalAlpha=o*u;txt(a,X,y+(1-u)*46,f,col,'left',ls);g.globalAlpha=o;X+=w[i]+sp})}
function card(a,b,t,i,o){const u=back(lin(t,i,i+.55))*(1-io(lin(t,o,o+.4)));if(t<i||u<=0.001)return;g.save();g.globalAlpha=cl(u*1.3);g.translate(W/2,1330+(1-u)*120);g.shadowColor='#5b3a2940';g.shadowBlur=40;g.shadowOffsetY=14;g.fillStyle='#fffaf1';rr(-290,-105,580,210,44);g.fill();g.shadowColor='transparent';txt(a,0,8,'86px Gilda',C.ink,'center',-1);txt(b,0,64,'36px Inter',C.acc);g.restore()}
function label(s,p,dx,dy,al,u){if(u<=0)return;g.save();g.globalAlpha=u;g.lineJoin='round';g.font='52px Gilda';g.textAlign=al;g.strokeStyle='#f7eddd';g.lineWidth=12;g.strokeText(s,p[0]+dx,p[1]+dy);txt(s,p[0]+dx,p[1]+dy,'52px Gilda',C.ink,al);g.restore()}
const drawMap=t=>{K=cam(t);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle=C.water;g.fillRect(0,0,W,H);
 if(K.w>30){const tint={Karnataka:'#f2dfc3',Telangana:'#f1d8c3','Andhra Pradesh':'#f4e7cd'};
  D.states.forEach(([n,a])=>{g.beginPath();if(path(a,0,0,1)){g.fillStyle=tint[n]||C.land;g.fill()}});
  g.lineJoin='round';g.beginPath();D.states.forEach(([n,a])=>path(a,0,0,1));g.strokeStyle='#fffaf0';g.lineWidth=5;g.stroke();g.setLineDash([10,9]);g.strokeStyle='#cfae88';g.lineWidth=2;g.stroke();g.setLineDash([]);
  g.lineCap='round';g.beginPath();D.rivers.forEach(r=>path(r[1]));g.strokeStyle='#b7cfcc';g.lineWidth=K.w<300?8:5;g.stroke()}
 const nearB=Math.hypot(K.x-B[0],K.y-B[1])<Math.hypot(K.x-Y[0],K.y-Y[1]);
 if(K.w<=30){g.fillStyle=nearB?'#f2dfc3':'#f1d8c3';g.fillRect(0,0,W,H)}
 if(K.w<14){g.globalAlpha=1-lin(K.w,5,14);g.fillStyle='#f3e6d1';g.fillRect(0,0,W,H);g.globalAlpha=1}
 city('blr');city('hyd');
 // route
 const ra=lin(K.w,2,20);if(ra>0){g.save();g.lineCap=g.lineJoin='round';g.globalAlpha=ra;const vis=t>7?lin(t,8,9.2):0;
  if(vis>0){g.globalAlpha=ra*vis;g.beginPath();rt.forEach((p,i)=>{const q=P(...p);i?g.lineTo(...q):g.moveTo(...q)});g.strokeStyle='#fffaf0';g.lineWidth=15;g.stroke();g.setLineDash([3,17]);g.strokeStyle='#b98f69';g.lineWidth=6;g.stroke();g.setLineDash([])}
  const u=du(t);if(u>0){const e=at(u);g.globalAlpha=ra;g.beginPath();for(let i=0;i<=e[2];i++){const q=P(...rt[i]);i?g.lineTo(...q):g.moveTo(...q)}g.lineTo(...P(e[0],e[1]));g.strokeStyle=C.acc;g.lineWidth=9;g.stroke()}g.restore()}
 // decor
 const da=lin(K.w,70,150);if(da>0){const k=K.w<400?mix(1.5,.86,lin(K.w,215,600)):.8;g.globalAlpha=da;deco.forEach(d=>{const q=P(d[0],d[1]);if(q[0]>-40&&q[0]<W+40&&q[1]>-10&&q[1]<H+50)tree(q[0],q[1],d[3]*k,d[2])});
  const lk=mix(1.75,1.0,lin(K.w,215,600)),pb=P(...B),ph=P(...Y);const sb=t<3?1:t>8?back(lin(t,8.5,9.2)):1,sh=t<3?1:back(lin(t,12.3,13));vidhana(pb[0]-(LP?172:140)*lk,pb[1]+10,lk*Math.max(sb,.001));if(sh>0)charminar(ph[0]+(LP?136:100)*lk,ph[1]+24,lk*sh);g.globalAlpha=1}
 // van
 const u=du(t),va=lin(K.w,20,120)*lin(t,8.4,9)*(1-lin(t,T.z3[0]+.2,T.z3[0]+.9));if(va>0){const p=at(u),a=smoothAt(u-.004,.006),b=smoothAt(u+.008,.006),q=P(p[0],p[1]);g.globalAlpha=va;van(q[0],q[1]+Math.sin(t*22)*1.2,Math.atan2(b[0]-a[0],-(b[1]-a[1])),1.45,t);g.globalAlpha=1}
 // pins
 const far=lin(K.w,3,100),big=LP?1.95:1.35,pk=mix(big,LP?1:.62,far),lf=c=>D.near[c].home[4]*1.25*K.s/1000*1.5*out(1-lin(K.w,.75,2.2));
 const hideB=t>8.6&&t<19?1-lin(t,8.9,9.35):1;
 if(hideB>0){g.globalAlpha=1;pin('blr',T.pin1,t,pk,lf('blr'))}pin('hyd',T.pin2,t,pk,lf('hyd'));
 card('Bangalore','Indiranagar',t,5.75,7.45);card('Hyderabad','Jubilee Hills',t,16.95,18.65);
 // km counter
 const ku=lin(t,9.3,9.8)*(1-lin(t,13.9,14.3));if(ku>0){g.save();g.globalAlpha=ku;g.shadowColor='#5b3a2930';g.shadowBlur=26;g.shadowOffsetY=8;g.fillStyle='#fffaf1';rr(W/2-150,330,300,104,52);g.fill();g.shadowColor='transparent';txt(Math.round(575*u)+' km',W/2,400,'56px Gilda',C.ink);g.restore()}
 // opening title
 const o=1-io(lin(t,2.35,3.0));if(o>0){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#fbf5eaf2');gr.addColorStop(.5,'#fbf5eadb');gr.addColorStop(1,'#fbf5ea99');g.globalAlpha=o;g.fillStyle=gr;g.fillRect(0,0,W,H);rise('& we’re just',860,'150px Gilda',C.ink,t,.1,-3);rise('getting started',1020,'150px Gilda',C.acc,t,.42,-3);g.globalAlpha=1}
 // ending
 if(window.STILL)return STILL.end();
 if(t>T.z4[0]+1){const e=lin(t,T.end-.5,T.end+.4);const gt=g.createLinearGradient(0,0,0,640);gt.addColorStop(0,'#fbf5ea');gt.addColorStop(.72,'#fbf5eaf2');gt.addColorStop(1,'#fbf5ea00');g.globalAlpha=e;g.fillStyle=gt;g.fillRect(0,0,W,640);const gb=g.createLinearGradient(0,1390,0,H);gb.addColorStop(0,'#fbf5ea00');gb.addColorStop(.16,'#fbf5eaf2');gb.addColorStop(1,'#fbf5ea');g.fillStyle=gb;g.fillRect(0,1390,W,H-1390);g.globalAlpha=1;
  if(e>0){g.save();pin('blr',T.pin1,t,pk,lf('blr'));pin('hyd',T.pin2,t,pk,lf('hyd'));g.restore()}
  label('Hyderabad',P(...Y),-92,-60,'right',e);label('Bangalore',P(...B),92,-60,'left',e);
  rise('One dream, two cities',355,'92px Gilda',C.ink,t,T.end,-2);rise('and endless possibilities.',465,'92px Gilda',C.ink,t,T.end+.35,-2);
  rise('The Curio Casa story is only beginning.',1530,'40px Inter',C.mid,t,T.end+1.2);const lu=out(lin(t,T.end+2,T.end+2.7));g.globalAlpha=lu;g.drawImage(logo,W/2-195,1585+(1-lu)*24,390,111);g.globalAlpha=1}
 g.globalAlpha=t<T.end?.8:.6;txt('Map data © OpenStreetMap contributors',W/2,1880,'20px Inter','#7d5a45');g.globalAlpha=1};

// ---- store photo frames: the map clock pauses at each `at` while the photos play ----
const GAL=[{c:'blr',at:7.3,city:'Bangalore',area:'Indiranagar'},{c:'hyd',at:18.5,city:'Hyderabad',area:'Jubilee Hills'}],GD=6.6,OPEN=.75,EACH=1.4;
const TOTAL=DUR+GAL.length*GD;
function gallery(G,s){const n=D.near[G.c],q=P(...n.c),k=io(cl(s/OPEN))*(1-io(cl((s-(GD-OPEN))/OPEN)));if(k<=0)return;
 g.save();g.beginPath();g.arc(q[0],q[1]-300*(1-k),k*1500,0,7);g.clip();g.fillStyle=C.cream;g.fillRect(0,0,W,H);
 const X=100,Yy=470,w=880,h=1100,u=s-.45,N=4;
 rise(G.city,346,'112px Gilda',C.ink,s,.35,-2);const a=out(lin(s,.6,1.1));g.globalAlpha=a;txt(G.area,W/2,412,'40px Inter',C.acc);
 const f=out(lin(s,.3,1));g.globalAlpha=f;g.translate(0,(1-f)*70);g.save();g.shadowColor='#5b3a2940';g.shadowBlur=50;g.shadowOffsetY=18;g.fillStyle='#fffaf1';rr(X-16,Yy-16,w+32,h+32,40);g.fill();g.restore();
 g.save();rr(X,Yy,w,h,28);g.clip();
 for(let i=0;i<N;i++){const b=u-i*EACH;if(i&&b<0)break;const e=i?io(cl(b/.55)):1,nx=i<N-1?io(cl((b-EACH)/.55)):0;if(nx>=1)continue;const z=1.02+.07*cl(b/(EACH+.9)),iw=w*z,ih=h*z;
  g.save();g.beginPath();g.rect(X+w*(1-e),Yy,w*e,h);g.clip();g.drawImage(shots[G.c][i],X-(iw-w)/2+(1-e)*w*.35-nx*w*.25,Yy-(ih-h)/2,iw,ih);if(i&&e<1){g.fillStyle='#fffaf1';g.fillRect(X+w*(1-e),Yy,8,h)}g.restore()}
 g.restore();for(let i=0;i<N;i++){const p=cl((u-i*EACH)/EACH);const x=W/2-154+i*80;g.fillStyle='#e3cdb0';rr(x,1624,68,7,4);g.fill();if(p>0){g.fillStyle=C.acc;rr(x,1624,Math.max(7,68*p),7,4);g.fill()}}
 g.restore()}
window.draw=t=>{let m=t;for(const G of GAL){if(m<=G.at)break;const s=m-G.at;if(s<GD){drawMap(G.at);gallery(G,s);return}m-=GD}drawMap(m)};
window.shotsReady=()=>Promise.all([pinLogo,...shots.blr,...shots.hyd].map(i=>i.decode()));
