import * as T from 'three';
import {Boneco,M} from './boneco.js';
import {cx,cil,esf,tela} from './cena.js';
/* ===== Outras quatro maneiras de sair pela sacada. Cada uma revela quem era do seu jeito ===== */
const sua=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},mix=(a,b,k)=>a+(b-a)*k,AN=5.4,YF=AN*6,YA=YF+1.9,H=AN*9;
/* floco de gelo = traidor; coração com auréola = inocente */
export function selo(q,mau,x,y,r){q.save();q.translate(x,y);q.scale(r/74,r/74);q.beginPath();q.arc(0,0,74,0,7);q.fillStyle=mau?'#0d3a78':'#fff';q.fill();if(mau){q.strokeStyle='#dff4ff';q.lineWidth=11;q.lineCap='round';for(let i=0;i<6;i++){q.save();q.rotate(i*Math.PI/3);q.beginPath();q.moveTo(0,0);q.lineTo(0,-56);q.moveTo(-16,-46);q.lineTo(0,-31);q.lineTo(16,-46);q.stroke();q.restore()}}else{q.fillStyle='#e0263b';q.beginPath();q.moveTo(0,50);q.bezierCurveTo(-78,-4,-42,-54,0,-18);q.bezierCurveTo(42,-54,78,-4,0,50);q.fill();q.strokeStyle='#ffc93c';q.lineWidth=9;q.beginPath();q.ellipse(0,-52,34,10,0,0,7);q.stroke()}q.restore()}
const faixa=(mau,w,h,rep)=>tela(w,h,q=>{q.fillStyle=mau?'#2f7fd6':'#ffc93c';q.fillRect(0,0,w,h);q.strokeStyle=mau?'#e9f6ff':'#e0263b';q.lineWidth=h*.07;q.strokeRect(h*.06,h*.06,w-h*.12,h-h*.12);for(let i=0;i<rep;i++)selo(q,mau,w*(i+.5)/rep,h/2,h*.36)});
const FESTA=m=>m?[0xbfeaff,0xffffff,0x3a86ff]:[0xffc93c,0xffffff,0xff5a5f];
const V=new T.Vector3(),W=new T.Vector3(),UP=new T.Vector3(0,1,0);
const segue=(P,d=45,a=3.2)=>({ap:[P.x*.5-3,P.y+a,d],ao:[P.x*.72,P.y+2.5,6],r:5.5});
export const RV=[6.3,6.4,6.4,6.95,6.95];

/* ---------- 1. balões e o corvo ---------- */
function montaBaloes(p){
  const g=new T.Group();g.b=[];const cor=[0xff4d5e,0xffc93c,0x3a86ff,0x3ddc84,0x9f6cf0,0xff8a3a];const L=[[0,5.6,.5,1.45]];for(let i=0;i<13;i++){const a=i*2.4,r=1.1+(i%3)*.62;L.push([Math.cos(a)*r*1.15,4.6+(i*7%5)*.62,Math.sin(a)*r*.8-.4,.72+(i%4)*.09])}
  L.forEach((q,i)=>{const b=new T.Group(),m=i?M(cor[i%6],{roughness:.12,envMapIntensity:1.2}):new T.MeshStandardMaterial({roughness:.15});const e=esf(q[3],m,0,0,0,26);e.scale.y=1.14;b.add(e);if(!i)b.m=m;const n=new T.Mesh(new T.ConeGeometry(q[3]*.14,q[3]*.2,8),m);n.position.y=-q[3]*1.18;b.add(n);b.position.set(q[0],q[1],q[2]);const y0=q[1]-q[3]*1.2;V.set(q[0],y0-1.9,q[2]);const l=V.length(),f=cil(.018,.018,l,M(0xffffff));f.castShadow=false;f.position.set(q[0]/2,(y0+1.9)/2,q[2]/2);f.quaternion.setFromUnitVectors(UP,V.normalize());const c=new T.Group();c.add(b,f);c.q=q;g.add(c);g.b.push(c)});
  const t=mau=>tela(512,256,q=>{q.fillStyle=mau?'#bfe6ff':'#fff1c4';q.fillRect(0,0,512,256);[128,384].forEach(x=>selo(q,mau,x,128,72))});g.tx=[t(true),t(false)];
  /* corvo */
  const k=new T.Group(),pr=M(0x17161d,{roughness:.55}),am=M(0xf2a12c,{roughness:.4});const co=esf(.62,pr,0,0,0,18);co.scale.set(1.35,.95,.95);const ca=esf(.42,pr,.78,.42,0,16),bi=new T.Mesh(new T.ConeGeometry(.15,.62,10),am);bi.rotation.z=-Math.PI/2;bi.position.set(1.36,.38,0);const ra=cx(.8,.12,.5,pr,-1,.02,0,.05);ra.rotation.z=.2;k.add(co,ca,bi,ra);[-1,1].forEach(s=>{k.add(esf(.13,M(0xffffff),.98,.56,s*.24,10),esf(.065,M(0x100d12),1.07,.58,s*.3,8));const so=cx(.26,.05,.08,pr,1.02,.7,s*.27,.02);so.rotation.z=-.5;k.add(so)});k.as=[-1,1].map(s=>{const a=new T.Group(),m=cx(.85,.1,1.7,pr,-.1,0,s*.85,.05);a.add(m,cx(.55,.09,.8,pr,-.35,0,s*1.9,.04));a.position.set(0,.22,s*.3);a.s=s;k.add(a);return a});k.scale.setScalar(1.35);g.k=k;p.c.add(k);p.c.add(g);return g}
function baloes(d){
  const {te,dt,mau,toca,F,P,g,s}=d,B=this.o1||(this.o1=montaBaloes(this)),A=5.95,PO=8.5,CA=9.55,CH=11.05,K=B.k;B.visible=K.visible=true;B.b[0].children[0].m.map=B.tx[mau?0:1];if(B.mm!==mau){B.mm=mau;B.b[0].children[0].m.needsUpdate=true}
  if(te<A){d.cai(20);B.visible=false;K.visible=false;return segue(P)}
  const y0=YA-1;let cam;
  if(te<CA){const e=te-A;this.uma('b',()=>{toca('pano');this.fg.solta(P.x,P.y+4,P.z,FESTA(mau),34,9,1.4)});const sobe=sua(e/2.4),cai=te>PO?Math.pow(te-PO,2)*3:0;P.set(2.500+Math.sin(e*1.7)*1.6,y0+sobe*8.500+Math.sin(e*3)*.3-cai,11.5);g.rotation.set(0,0,Math.cos(e*1.7)*.16+(te>PO?Math.sin(te*26)*.08:0));F.pose='festa';F.humor=te<A+.5?'susto':te<8.1?'neutro':'susto';F.mira=te>8.1?-1:null;const u=e<.2?e/.2*1.15:1+.15*Math.exp(-(e-.2)*7);B.position.set(P.x,P.y+.3,P.z);B.rotation.copy(g.rotation);B.scale.setScalar(u)}
  else{const e=te-CA;this.uma('g',()=>toca('grito'));const k=Math.min(1,e/(CH-CA)),yt=y0+8.5-Math.pow(CA-PO,2)*3;if(te<CH){P.set(mix(this.lx||3,4,k),mix(yt,3.45,k*k),mix(11.5,14.3,k));g.rotation.set(Math.PI*k*3,0,0);F.humor='susto';F.pose='festa'}else d.neve(CH)}
  if(te<CA)this.lx=P.x;
  B.b.forEach((c,i)=>{const h=PO+(i?i*.072:13*.072+.09),viv=te<h;if(!viv&&c.visible&&te<CH)this.uma('p'+i,()=>{toca('estouro');this.fg.solta(B.position.x+c.q[0],B.position.y+c.q[1],B.position.z+c.q[2],i?[0xff4d5e,0xffc93c,0x3a86ff]:FESTA(mau),i?6:22,5,.9)});c.visible=viv;c.children[0].position.x=c.q[0]+Math.sin(s*2+i)*.06});
  /* corvo chega, estoura, ri e pousa no pé */
  const al=(i,do_=0)=>K.as.forEach(a=>{a.rotation.x=a.s*i;a.rotation.y=-a.s*do_});K.visible=te>7.5;if(te<8.45){const k=sua((te-7.5)/.95);K.position.set(mix(-26,P.x-3.1,k),mix(P.y+13,P.y+5.6,k),mix(18,12.6,k));K.rotation.set(0,0,-.2);al(Math.sin(s*24)*.8);this.uma('k',()=>toca('corvo'))}
  else if(te<CA){const k=(te-PO)*13.9;K.position.set(P.x-2.6+Math.abs(Math.sin(k))*1.6,P.y+5.200+Math.sin(k*.7),12.8);K.rotation.set(0,0,Math.sin(k)*.4);al(Math.sin(s*28)*.8)}
  else if(te<11.55){const k=sua((te-CA)/2);K.position.set(mix(this.lx,4,k)+Math.sin(te*4)*(1-k)*4,mix(YA+8,4.5,k),14.3);K.rotation.set(0,0,-.35*(1-k));al(Math.sin(s*20)*.75)}
  else{this.uma('q',()=>toca('corvo'));K.position.set(4,4.15+Math.abs(Math.sin(s*9))*.1,14.3);K.rotation.set(0,-.5,Math.sin(s*18)*.1);al(.12,1.38)}
  const pz=te<CA?1:Math.max(0,1-(te-CA)/.7);cam={ap:[P.x*.5-2,P.y+4.5*pz+3.2*(1-pz),45-9*pz],ao:[P.x*.8,P.y+2.5+3.2*pz,8],r:5};return te<CH-.3?cam:null}

/* ---------- 2. trenó do Papai Noel ---------- */
function montaTreno(p){
  const g=new T.Group(),v=M(0xc4192c,{roughness:.3}),o=M(0xffc93c,{roughness:.25,metalness:.4});g.add(cx(4.4,1.1,2.300,v,0,.6,0,.3),cx(1,1.9,2.300,v,-1.900,1.3,0,.3),cx(4.5,.16,2.4,o,0,1.15,0,.05),cx(.9,.9,2.1,v,1.900,1,0,.35));[-1,1].forEach(s=>{g.add(cx(5.6,.14,.16,o,.2,-.35,s*.9,.05));const t=new T.Mesh(new T.TorusGeometry(.5,.08,8,18,Math.PI),o);t.rotation.z=-Math.PI/2;t.position.set(3,.14,s*.9);g.add(t);[-1.2,1.2].forEach(x=>g.add(cil(.07,.07,.6,o,x,0,s*.9,8)))});
  const sc=esf(.95,M(0x8a5a30,{roughness:1}),-2.300,1.9,-.2,16);g.add(sc);[[-2.6,2.8,.2,0x3a86ff],[-2,2.900,-.4,0x3ddc84]].forEach(q=>g.add(cx(.7,.7,.7,M(q[3]),q[0],q[1],q[2],.05)));
  const n=new Boneco([0,0,0,1,13]);n.g.scale.setScalar(.95);n.g.position.set(1.05,.75,0);n.g.rotation.y=.9;g.add(n.g);[[-.24,.86,.62],[.24,.86,.62],[0,.7,.74],[-.12,.55,.66],[.14,.55,.66]].forEach(q=>n.g.add(esf(.2,M(0xffffff,{roughness:1}),q[0],q[1],q[2],10)));g.n=n;
  g.r=[[5,-.75],[5,.75],[7.4,-.75],[7.4,.75]].map((q,i)=>{const b=new Boneco([i%2?0:2,9,i%2?0:4,1,14]);b.g.scale.setScalar(.82);b.g.position.set(q[0],0,q[1]);b.g.rotation.y=Math.PI/2-.35;g.add(b.g);return b});[-.75,.75].forEach(z=>{const r=cil(.04,.04,5.6,o,5,.95,z,6);r.rotation.z=Math.PI/2;g.add(r)});
  const f=new T.Mesh(new T.PlaneGeometry(9,2.8,18,1),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.9}));f.position.set(-8.2,.9,0);g.add(f);g.f=f;g.tx=[faixa(true,768,240,3),faixa(false,768,240,3)];[-1,1].forEach(k=>{const r=cil(.03,.03,1.8,M(0xffffff),-3,.9+k*.8,0,6);r.rotation.z=Math.PI/2-k*.35;g.add(r)});
  g.c=new T.CatmullRomCurve3([[-46,19,20],[3.25,28.1,14.1],[25,41,12],[24,57,3],[4,64.5,-3],[-17,64,-5],[-5,62,-8],[26,70,2],[80,86,-20]].map(q=>new T.Vector3(...q)),false,'catmullrom',.5);g.ts=[5.35,6.25,7.05,7.800,8.500,9.2,9.75,10.4,11.6];p.c.add(g);
  /* fuligem */g.fu=new T.MeshBasicMaterial();return g}
function treno(d){
  const {te,t,dt,mau,toca,F,P,g,s}=d,S=this.o2||(this.o2=montaTreno(this)),PG=6.25,SO=9.75,CE=10.3,CT=10.6;S.visible=te>5.35&&te<11.500;S.f.material.map=S.tx[mau?0:1];if(S.mm!==mau){S.mm=mau;S.f.material.needsUpdate=true}
  const ts=S.ts;let i=0;while(i<ts.length-2&&te>ts[i+1])i++;const u=Math.max(0,Math.min(1,(i+Math.max(0,(te-ts[i])/(ts[i+1]-ts[i])))/(ts.length-1)));S.c.getPoint(u,V);S.position.copy(V);S.c.getTangent(u,W);S.rotation.set(0,Math.atan2(-W.z,W.x),Math.asin(Math.max(-.5,Math.min(.5,W.y))),'YXZ');
  S.r.forEach((b,k)=>{b.vel=1.6;b.pose='pe';b.anima(dt,t+k*90);b.g.position.y=Math.abs(Math.sin(s*9+k))*.35});S.n.pose=te>SO?'festa':'pe';S.n.humor=te>PG-.2&&te<PG+.8?'susto':'neutro';S.n.anima(dt,t);{const p=S.f.geometry.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,Math.sin(p.getX(k)*.8+s*9)*.32*(1-(p.getX(k)+4.5)/9.5));p.needsUpdate=true}
  if(te>5.4)this.uma('s',()=>toca('sino'));
  if(te<PG){d.cai(20);return te>5.7?{ap:[-3,31,48],ao:[0,30.5,6],r:6}:segue(P)}
  if(te<SO){this.uma('c',()=>{toca('boing');this.fg.solta(P.x,P.y,P.z,FESTA(mau),40,10,1.5)});V.set(-.7,1.15,.1).applyQuaternion(S.quaternion);P.copy(S.position).add(V);g.rotation.set(0,S.rotation.y*.5,0);F.pose='festa';F.humor=te<PG+.7?'susto':mau?'medo':'neutro';F.mira=te<PG+.7?0:null;return te<9.05?{ap:[S.position.x*.4+2,S.position.y*.6+17,60],ao:[S.position.x*.66,S.position.y+.5,0],r:4.5}:{ap:[1,63,33],ao:[-5,58.5,-8],r:5}}
  if(te<CE){const k=(te-SO)/(CE-SO);this.uma('l',()=>toca('grito'));P.set(-5,mix(61.5,H+3,k*k),-8);g.rotation.set(0,0,k*7);F.pose='festa';F.humor='susto';F.mira=0;return{ap:[1,63,33],ao:[-5,57.500,-8],r:6}}
  if(te<CT){this.uma('f',()=>{toca('poff');this.fg.solta(-5,H+6.2,-8,[0x0c0a0e,0x201d25,0x050406],60,9,3)});P.set(-5,H-3,-8);return{ap:[1,63,33],ao:[-5,57.500,-8],r:6}}
  /* sai pela portaria, preto de fuligem */
  this.mt.visible=false;this.uma('z',()=>{this.ini=false;const nv={};F.c.traverse(m=>{if(m.isMesh&&m.material.color){const h=m.material.color.getHex(),br=h===0xffffff;const k=m.material.uuid;m.material=nv[k]||(nv[k]=m.material.clone());if(!br)m.material.color.lerp(new T.Color(0x1b181e),.86)}})});
  const e=te-CT,k=sua((e-.25)/.8);if(e>.2)this.uma('t',()=>{toca('tosse');this.fg.solta(0,1.5,.6,[0x060507,0x121014],34,7,2.4)});if(e>1.25)this.uma('y',()=>{toca('tosse');F.saltar(.3);this.fg.solta(0,2,8.8,[0x08070a,0x1a171d],12,4,1.4)});P.set(Math.sin(k*5)*.3,Math.abs(Math.sin(k*9.4))*.8*(k<1?1:0),mix(-1.5,8,k));g.rotation.set(0,0,k<1?Math.sin(k*20)*.12:0);g.visible=e>.2;F.pose='pe';F.vel=k<1?1.4:0;F.humor=e<1.35?'medo':'desconf';F.mira=e<1.35?0:Math.sin(e*3)*.5;return{ap:[2.5-e*.4,3.4,27-e*1.300],ao:[.4,2.500,3],r:8}}

/* ---------- 3. cama elástica dos bombeiros ---------- */
function montaCama(p){
  const g=new T.Group(),m=new T.MeshStandardMaterial({roughness:.7});const d=new T.Mesh(new T.CircleGeometry(3.5,48),m);d.rotation.x=-Math.PI/2;d.receiveShadow=true;const a=new T.Mesh(new T.TorusGeometry(3.55,.2,12,48),M(0xffc93c,{roughness:.35}));a.rotation.x=Math.PI/2;a.castShadow=true;g.t=new T.Group();g.t.add(d,a);g.t.position.y=1.55;g.t.rotation.x=.2;g.d=d;g.add(g.t);g.tx=[true,false].map(k=>tela(512,512,q=>{q.fillStyle=k?'#2f7fd6':'#fff1c4';q.fillRect(0,0,512,512);q.lineWidth=26;q.strokeStyle=k?'#e9f6ff':'#e0263b';q.beginPath();q.arc(256,256,205,0,7);q.stroke();selo(q,k,256,256,150)}));g.m=m;
  g.b=[[-3.9,.4,4],[3.9,.4,2],[-2.300,-3.2,0],[2.300,-3.2,3]].map((q,i)=>{const b=new Boneco([q[2],[6,1,0,3][i],i%3,1,11]);b.g.scale.setScalar(1.15);b.g.position.set(q[0],0,q[1]);p&&g.add(b.g);return b});g.position.set(4,0,13.5);p.c.add(g);return g}
function cama(d){
  const {te,t,dt,mau,toca,F,P,g,s}=d,Q=this.o3||(this.o3=montaCama(this));Q.visible=true;this.mt.visible=false;Q.m.map=Q.tx[mau?0:1];if(Q.mm!==mau){Q.mm=mau;Q.m.needsUpdate=true}
  if(this.topo===undefined){this.topo=new T.Box3().setFromObject(this.pinA).max.y-2.300}
  const G=30,L=5,T1=L+1.789,Y0=1.55,v1=Math.sqrt(2*G*(YF+3.200-Y0)),D1=2*v1/G,T2=T1+D1,D2=1.45,T3=T2+D2;let c=segue(P);let afunda=0;
  const toque=(k,e)=>{if(e>=0&&e<.6)afunda=Math.max(afunda,Math.exp(-e*7)*Math.cos(e*18)*.9);if(e>=0)this.uma(k,()=>{toca('boing');this.fg.solta(4,2.500,13.5,FESTA(mau),30,11,1.4);Q.b.forEach(b=>b.saltar(.5))})};
  if(te<T1){const e=te-L;P.set(4*e/1.789,YA+8.5*e-G*e*e/2,2.6+10.9*e/1.789);g.rotation.set(-e*7,0,e*1.4);F.humor='susto';F.mira=0;F.pose='festa';this.uma('v',()=>toca('grito'));if(e>1)c={ap:[2,13,39],ao:[3.6,4.500,12],r:7}}
  else if(te<T2){const e=te-T1;toque('b1',e);P.set(4-e*.0,Y0+v1*e-G*e*e/2,13.5-3*Math.sin(e/D1*Math.PI));const al=Math.abs(e-D1/2)<.55;g.rotation.set(0,al?0:e*6*(e<D1/2?1:-1),0);F.pose='festa';F.humor=al?'neutro':'susto';F.mira=0;if(e<.35)c={ap:[2,13,39],ao:[3.6,4.500,12],r:7};else if(al&&this.uma('o',()=>{Object.keys(this.gt).forEach(n=>+n!==this.fora&&this.gt[n].saltar(.9));toca('ui')}));if(e>D1-.45)c={ap:[3,13,39],ao:[4,4.500,12],r:7}}
  else if(te<T3){const e=te-T2,k=e/D2,vv=(this.topo-Y0+G*D2*D2/2)/D2;toque('b2',e);this.uma('v2',()=>toca('grito'));P.set(mix(4,20.5,k),Y0+vv*e-G*e*e/2,mix(13.5,8,k));g.rotation.set(0,0,-k*Math.PI*4);F.pose='festa';F.humor='susto';F.mira=0;c={ap:[10+k*6,12,42],ao:[mix(5,18,k),7,10],r:7}}
  else{const e=te-T3;this.uma('n',()=>{toca('poff');this.fg.solta(20.5,this.topo,8.5,[0xffffff,0x3ddc84,0xffc93c],46,8,1.500)});const b=Math.exp(-e*1.300)*Math.sin(e*7)*.3;P.set(20.5+b*2.500,this.topo,8);g.rotation.set(0,0,-b);this.pinA.rotation.z=-b*.35;F.pose=e<.5?'festa':'pe';F.humor=e<.6?'susto':'medo';F.mira=Math.floor(e*2)%2?.6:-.6;c={ap:[18,this.topo+3.200,31-e*1.300],ao:[20.2,this.topo+1.300,8],r:5}}
  Q.d.position.z=0;Q.d.position.y=-Math.max(-.4,afunda)*.9;Q.d.scale.setScalar(1);Q.t.position.y=1.55-Math.max(0,afunda)*.25;Q.b.forEach((b,i)=>{b.pose='pe';b.humor=te<T1-.05?'medo':te<T3?'susto':'inocente';b.mira=te<T1?(i%2?-.5:.5):0;b.miraY=.05;b.anima(dt,t+i*200)});
  return c}

/* ---------- 4. elástico no pé ---------- */
function montaElastico(p){
  const g=new T.Group();g.r=new T.Mesh(new T.CylinderGeometry(.09,.09,1,8),M(0xff7a2a,{roughness:.6}));g.add(g.r);g.f=new T.Mesh(new T.PlaneGeometry(4.6,3,12,1),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.9}));g.add(g.f);g.tx=[faixa(true,384,250,1),faixa(false,384,250,1)];p.c.add(g);
  const b=new T.Group(),nv=M(0xf6faff,{roughness:.95,envMapIntensity:.4}),m=M(0x5b3a20,{roughness:.9}),pt=M(0x17161d);b.add(esf(2.3,nv,0,1.700,0,26));const cc=new T.Mesh(new T.TorusGeometry(1.25,.3,10,28),M(0xe0263b,{roughness:1}));cc.rotation.x=Math.PI/2;cc.position.y=3.62;b.add(cc,cx(.5,1.5,.2,M(0xe0263b,{roughness:1}),.75,2.9,1.55,.08));[[3,2],[2.300,2.23],[1.6,2.300]].forEach(q=>b.add(esf(.16,pt,0,q[0]-.35,q[1],10)));[-1,1].forEach(k=>{const a=cil(.09,.07,2.400,m,k*2.900,2.6,.3,7);a.rotation.z=-k*1.05;const d=cil(.05,.04,.7,m,k*3.500,3.200,.3,6);d.rotation.z=k*.2;b.add(a,d)});b.position.set(4,0,14);p.c.add(b);g.b=b;return g}
function elastico(d){
  const {te,t,dt,mau,toca,F,P,g,s}=d,E=this.o4||(this.o4=montaElastico(this)),L=5,B1=6.8,TO=8.35,B2=9.85,SN=9.95,CH=10.35,lo=5.2,hi=YF+4.700;E.visible=te<SN+.5;E.b.visible=te>=CH;this.mt.visible=te<CH;E.f.material.map=E.tx[mau?0:1];if(E.mm!==mau){E.mm=mau;E.f.material.needsUpdate=true}
  let c=segue(P,43,-.5);c.r=7.5;F.pose='festa';
  if(te<B1){const k=(te-L)/(B1-L);this.uma('v',()=>toca('grito'));P.set(3.6*k,YA+(lo-YA)*k*k+7*k*(1-k),mix(2.6,12.5,Math.min(1,k*1.3)));g.rotation.set(0,0,Math.PI*sua(k*2.4));F.humor='susto';F.mira=0}
  else if(te<TO){const k=(te-B1)/(TO-B1),q=(1-Math.cos(k*Math.PI))/2;this.uma('b',()=>{toca('boing');this.fg.solta(P.x,P.y+4,P.z,FESTA(mau),36,9,1.4)});P.set(mix(3.6,1.4,q),mix(lo,hi,q),mix(12.5,7.6,q));g.rotation.set(0,Math.sin(k*3)*.25,Math.PI);F.humor=k<.75?'susto':'medo';F.mira=0;if(k>.72){c={ap:[-1.5,YF+3.8,23],ao:[.9,YF+3.200,4],r:8};this.uma('cara',()=>{toca('ui');F.saltar&&0;Object.keys(this.gt).forEach(n=>+n!==this.fora&&this.gt[n].saltar(1))})}}
  else if(te<B2){const k=(te-TO)/(B2-TO),q=k<.16?0:(1-Math.cos((k-.16)/.84*Math.PI))/2;P.set(mix(1.4,4,q),mix(hi,lo-.3,q),mix(7.6,14,q));g.rotation.set(0,0,Math.PI);F.humor=q<.02?'medo':'susto';F.mira=0;if(q<.06)c={ap:[-1.5,YF+3.8,23],ao:[.9,YF+3.200,4],r:8};else this.uma('v2',()=>toca('grito'))}
  else if(te<CH){this.uma('sn',()=>toca('estalo'));const k=(te-B2)/(CH-B2);P.set(4,mix(lo-.3,3.8,k)+Math.sin(k*Math.PI)*2.200,14);g.rotation.set(0,0,Math.PI*(1+k*2));F.humor='susto';F.mira=0;c={ap:[1.5,5.5,36],ao:[4,3.500,12],r:6}}
  else{const e=te-CH;this.uma('n',()=>{toca('poff');this.fg.solta(4,3,15,0xffffff,70,10,2.4);F.saltar(.25)});P.set(4,2.95,14);g.rotation.set(0,0,Math.sin(e*5)*.06*Math.exp(-e*.4));F.pose='pe';F.humor=e<.7?'susto':'desconf';F.mira=e<.7?0:Math.sin(e*2.6)*.8;c={ap:[1.6+e*.4,5.4,32-e*1.1],ao:[4.2,4.300,12],r:5}}
  /* corda e bandeira */
  if(E.visible){V.set(1.6,YF+1.3,3.7);if(te>=SN){const e=te-SN;W.set(3,mix(14,30,Math.min(1,e*3)),9)}else W.copy(P);const l=V.distanceTo(W);E.r.position.copy(V).add(W).multiplyScalar(.5);E.r.scale.set(Math.max(.45,1.5-l*.03),l,Math.max(.45,1.5-l*.03));E.r.quaternion.setFromUnitVectors(UP,V.sub(W).normalize());const ab=te>=B1-.1&&te<SN?Math.min(1,(te-B1+.1)*5):0;E.f.visible=ab>0&&(te<7.9||te>8.75);E.f.scale.set(1,Math.max(.01,ab),1);E.f.position.set(P.x+2.4,P.y+2.300,P.z);const p=E.f.geometry.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,Math.sin(p.getX(k)*1.4+s*10)*.18*(p.getX(k)+2.300)/2);p.needsUpdate=true}
  return c}
export const VOOS=[null,baloes,treno,cama,elastico];
