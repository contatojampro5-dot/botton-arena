import * as T from 'three';
import {Boneco,M} from './boneco.js';
import {cx,cil,esf,tela,brilho,luzinha,arvore,presente,floco,COLUZ} from './cena.js';
import {Fagulha} from './cobra.js';
/* ===== Tela inicial: noite de neve, chalé aceso e a família reunida em volta do QR code ===== */
const V1=new T.Vector3(),sua=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};
let sem=11;const rn=(a,b)=>{sem=sem*16807%2147483647;return a+sem/2147483647*(b-a)};
export class Capa{
  constructor(env){
    this.pr=this;const c=this.c=new T.Scene();c.environment=env;this.b={};this.anim=[];this.exp=.95;
    c.background=tela(16,512,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);[[0,'#16256b'],[.22,'#2c3f9c'],[.42,'#6a55b0'],[.8,'#b0739f'],[1,'#f0a98c']].forEach(k=>g.addColorStop(k[0],k[1]));q.fillStyle=g;q.fillRect(0,0,w,h)});c.fog=new T.Fog(0x7a6fb0,48,120);
    this.cam=new T.PerspectiveCamera(28,16/9,1,200);
    c.add(new T.HemisphereLight(0xa9bcff,0xd9a9b0,.95));const s=this.sol=new T.DirectionalLight(0xfff0dc,2.1);s.position.set(-13,17,24);s.target.position.set(2,1,2);s.castShadow=true;s.shadow.mapSize.set(1536,1536);s.shadow.normalBias=.04;s.shadow.bias=-.0005;Object.assign(s.shadow.camera,{left:-20,right:20,top:16,bottom:-12,near:1,far:70});c.add(s,s.target);const r=new T.DirectionalLight(0x86a8ff,1.5);r.position.set(12,10,-18);c.add(r);
    const nv=M(0xf3f7ff,{roughness:.95,envMapIntensity:.45}),nz=M(0xb9c6f2,{roughness:1,envMapIntensity:.4}),md=M(0x8a4f2f,{roughness:.8}),ve=M(0xc8203a,{roughness:.6}),cr=M(0xfff3dc,{roughness:.7}),am=new T.MeshBasicMaterial({color:0xffd983,toneMapped:false});
    /* céu */
    const lu=new T.Mesh(new T.CircleGeometry(6.2,48),new T.MeshBasicMaterial({color:0xfff1cf,fog:false,toneMapped:false}));lu.position.set(6.4,18.5,-70);lu.scale.setScalar(1.45);c.add(lu);const ha=luzinha(0xffdca0,52,6.4,18.5,-69,.55);ha.material.fog=false;c.add(ha);
    const es=floco(150,150,46,2);es.position.set(0,6,-78);es.material=es.material.clone();es.material.size=.75;es.material.fog=false;c.add(es);
    /* morros e bosque */
    const mo=(x,y,z,a,b,d,m)=>{const e=esf(1,m,x,y,z,56);e.scale.set(a,b,d);e.receiveShadow=true;e.castShadow=false;c.add(e)};mo(-30,-9,-46,34,16,14,nz);mo(26,-9,-50,40,17,14,nz);mo(0,-10,-32,46,12,14,nv);mo(3,-20,-2,58,20.05,34,nv);
    const pinho=(x,z,h,y=0)=>{const g=new T.Group(),v=M([0x1f6b52,0x256f5c,0x1a5c4c][Math.floor(rn(0,3))],{roughness:.95});g.add(cil(.22,.28,.9,md,0,.4,0,10));[0,1,2].forEach(i=>{const R=(1.55-i*.4)*h/4.6,H=h*.44,e=new T.Mesh(new T.ConeGeometry(R,H,12),v);e.position.y=.7+H/2+i*h*.235;e.castShadow=true;g.add(e);const n=new T.Mesh(new T.ConeGeometry(R*.72,H*.62,12),nv);n.position.y=.7+H*.72+i*h*.235;n.position.z=.02;g.add(n)});g.position.set(x,y,z);g.rotation.y=rn(0,6);c.add(g)};
    [[-23,-14,7],[-19.500,-11,6],[-16.5,-15,7.500],[-13,-12,5.6],[-9.500,-15,6.6],[-6,-17,6],[1,-18,6.5],[4.500,-20,7.500],[17.500,-11,6.6],[20.500,-13,7.600],[15,-15,7],[24,-12,6.6],[27,-15,7.5],[-26,-17,8]].forEach(p=>pinho(p[0],p[1],p[2],p[1]<-14?.3:-.2));
    /* chalé */
    const k=new T.Group();k.position.set(9.6,-.15,-7);k.rotation.y=-.16;k.scale.setScalar(.9);c.add(k);const tb=M(0xb5673c,{roughness:.85}),tc=M(0x9c5430,{roughness:.9});for(let i=0;i<6;i++)k.add(cx(8.4,.62,5.6,i%2?tb:tc,0,.35+i*.6,0,.16));
    const fr=new T.Shape();fr.moveTo(-4.2,0);fr.lineTo(4.2,0);fr.lineTo(0,3.2);const fg=new T.Mesh(new T.ExtrudeGeometry(fr,{depth:5.4,bevelEnabled:false}),tb);fg.position.set(0,3.65,-2.7);fg.castShadow=true;k.add(fg);
    [-1,1].forEach(q=>{const t=cx(6.3,.3,6.9,ve,q*2.55,5.05,.1,.1);t.rotation.z=-q*.655;k.add(t);const n=cx(6.400,.42,7,nv,q*2.62,5.32,.1,.2);n.rotation.z=-q*.655;k.add(n);for(let i=0;i<9;i++){const e=esf(rn(.2,.36),nv,q*(.35+i*.6),6.95-i*.46,3.58,10);k.add(e)}});
    k.add(cx(1.1,2.4,1.1,M(0x8f3f35,{roughness:.9}),2.300,6.7,-1,.08),cx(1.4,.35,1.4,nv,2.300,7.95,-1,.15));this.fu=[0,1,2,3,4].map(i=>{const f=luzinha(0xe8e4ff,1.6,2.300,8.4,-1,.3);f.material.blending=T.NormalBlending;k.add(f);return f});
    const jan=(x,y,w,h)=>{k.add(cx(w+.4,h+.4,.2,cr,x,y,2.84,.06));const v=new T.Mesh(new T.PlaneGeometry(w,h),am);v.position.set(x,y,2.96);k.add(v,cx(.1,h,.06,cr,x,y,2.98,.01),cx(w,.1,.06,cr,x,y,2.98,.01),cx(w+.6,.2,.5,nv,x,y-h/2-.25,3,.09),luzinha(0xffb84d,w*3,x,y,3.3,.5))};jan(-2.65,2.1,1.500,1.5);jan(2.65,2.1,1.5,1.5);jan(0,5.05,1.1,1);
    k.add(cx(1.9,2.900,.25,ve,0,1.5,2.88,.12),esf(.11,M(0xffc93c,{metalness:.5,roughness:.3}),.62,1.4,3.08,12),cx(2.9,.3,1.6,nv,0,.12,3.6,.1));const gu=new T.Mesh(new T.TorusGeometry(.46,.16,10,22),M(0x1f7a48,{roughness:.95}));gu.position.set(0,2.05,3.08);k.add(gu);for(let i=0;i<6;i++)k.add(esf(.08,M(0xffc93c,{roughness:.3}),Math.cos(i*1.05)*.46,2.05+Math.sin(i*1.05)*.46,3.23,8));
    this.pis=COLUZ.map(q=>new T.MeshBasicMaterial({color:q,toneMapped:false}));const bo=(x,y,z,i,pai,r=.13)=>{const e=esf(r,this.pis[i%4],x,y,z,10);e.castShadow=false;pai.add(e)};for(let i=0;i<=8;i++)[-1,1].forEach(q=>bo(q*i*.6,6.55-i*.46,3.8,i,k));
    /* árvore grande, presentes, boneco de neve e lampiões */
    const a=this.av=arvore(6.9);a.position.set(1.4,-.1,-3.600);c.add(a);c.add(luzinha(0xffd070,8,1.4,7.1,-3.2,.5));
    [[-1.2,-1,1.2,.95,0xc8203a,0xffe9b8],[-.1,-.4,.85,.7,0x2f7dd1,0xffffff],[3.1,-.8,1.15,.9,0x1f8f5f,0xffc93c],[4.300,-1.300,.8,1.1,0x8f5bd8,0xffffff]].forEach(q=>{const p=presente(q[2],q[3],q[4],q[5]);p.position.set(q[0],.05,q[1]);p.rotation.y=rn(-.5,.5);c.add(p)});
    const sn=this.sn=new T.Group(),pt=M(0x1a1720,{roughness:.5});sn.add(esf(1.15,nv,0,.95,0,28),esf(.85,nv,0,2.4,0,26),esf(.62,nv,0,3.5,0,24));[-1,1].forEach(q=>{sn.add(esf(.085,pt,q*.22,3.62,.56,10));const b=cil(.05,.05,1.5,md,q*1.3,2.75,0,7);b.rotation.z=-q*.95;sn.add(b)});const ce=new T.Mesh(new T.ConeGeometry(.1,.6,10),M(0xff8a2a));ce.rotation.x=Math.PI/2;ce.position.set(0,3.46,.85);sn.add(ce);[2,2.4,2.8].forEach(y=>sn.add(esf(.08,pt,0,y,.84,10)));const cc=new T.Mesh(new T.TorusGeometry(.56,.17,10,24),ve);cc.rotation.x=Math.PI/2;cc.position.y=3.02;sn.add(cc,cx(.3,.95,.14,ve,.4,2.55,.75,.05),cil(.78,.78,.1,pt,0,3.98,0,24),cil(.5,.52,.75,pt,0,4.35,0,24),cil(.54,.54,.16,ve,0,4.1,0,24));sn.position.set(-9.100,-.55,12.5);sn.rotation.y=.3;sn.scale.setScalar(.47);c.add(sn);
    [[-7.500,10.6,.95,.95,0x2f7dd1,0xffe9b8],[-6.500,11.1,.7,.6,0xc8203a,0xffffff],[-10.900,10.4,.8,1,0x1f8f5f,0xffc93c]].forEach(q=>{const p=presente(q[2],q[3],q[4],q[5]);p.position.set(q[0],-.1,q[1]);p.rotation.y=rn(-.5,.5);c.add(p)});
    [[-4.300,-2]].forEach(q=>{c.add(cil(.12,.16,4.6,pt,q[0],2.2,q[1],12),cil(.4,.28,.16,pt,q[0],4.5,q[1],8),cil(.36,.28,.85,am,q[0],5,q[1],8),cil(.05,.5,.4,pt,q[0],5.6,q[1],8),esf(.35,nv,q[0],5.75,q[1],12),luzinha(0xffb84d,5,q[0],5,q[1]+.5,.7))});
    /* o vulto que espia de trás do chalé */
    const v=this.vu=new T.Group(),pm=new T.MeshBasicMaterial({color:0x15102e,fog:false}),ol=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false,fog:false}),co=esf(1.15,pm,0,1.4,0,28);co.scale.set(1,1.2,.9);v.add(co);[-1,1].forEach(q=>{const o=esf(.27,ol,q*.42,1.8,.92,16);o.scale.z=.4;const p=esf(.11,pm,q*.42-.1,1.78,1.05,10);p.scale.z=.4;const t=new T.Mesh(new T.BoxGeometry(.8,.26,.2),pm);t.position.set(q*.42,2.1,1.1);t.rotation.z=q*.42;v.add(o,p,t)});v.children.forEach(o=>o.castShadow=false);c.add(v);
    this.nv=floco(330,46,20,26);this.nv.position.set(0,-1,8);this.nv.material=this.nv.material.clone();this.nv.material.size=.24;c.add(this.nv);this.fg=new Fagulha(90);c.add(this.fg.m);
  }
  entra(){this.on=true} sai(){this.on=false}
  sync(pl){const v={},N=pl.length,l=N>7?2:1,por=Math.ceil(N/l);pl.forEach((p,i)=>{v[p.n]=1;let b=this.b[p.n];if(!b){b=this.b[p.n]=new Boneco(p.look);this.c.add(b.g);b.x=17;b.z=7;b.novo=1;b.nasc=performance.now()}b.vestir(p.look,false,false);const li=Math.floor(i/por),q=li===l-1&&N%por?N%por:por;b.i=i;b.li=li;b.esp=Math.min(2.9,(l>1?12.4:12.6)/Math.max(1,por-1));b.ax=3.3+(i%por-(q-1)/2)*b.esp+(li&&!(N%por)?-b.esp*.5:0);b.az=li?4.300:8.4});Object.keys(this.b).forEach(n=>{if(!v[n]){this.c.remove(this.b[n].g);delete this.b[n]}});this.N=N}
  quadro(t,dt,cap,te,som){
    const s=t/1000;Object.keys(this.b).forEach(n=>{const b=this.b[n],at=Math.hypot(b.ax-b.x,b.az-b.z);if(at>.08&&performance.now()-b.nasc>4200&&b.novo){b.x=b.ax;b.z=b.az}else if(at>.08){const v=Math.min(at,dt*(b.novo?8:5));b.x+=(b.ax-b.x)/at*v;b.z+=(b.az-b.z)/at*v;b.vel=1;b.g.rotation.y+=(Math.atan2(b.ax-b.x,b.az-b.z)-b.g.rotation.y)*Math.min(1,dt*10)}else{if(b.novo){b.novo=0;b.fe=s+1.6;b.saltar(.9);this.fg.solta(b.x,.4,b.z,[0xffffff,0xffc93c,0xff5a5f,0x5ad1ff],22,5,1.2);som&&som('cai')}b.vel=0;b.g.rotation.y+=(-(b.x-1)*.022-b.g.rotation.y)*Math.min(1,dt*6)}
      b.g.position.set(b.x,b.li?.75:0,b.z);b.g.scale.setScalar(1.14);b.pose=b.fe>s?'festa':'pe';b.mira=null;const k=(s*.13+b.i*.37)%1;b.humor=cap===1?'desconf':b.fe>s?'feliz':k<.14?'desconf':k<.55?'feliz':'neutro';if(b.humor==='desconf')b.mira=(Math.floor(s*1.1+b.i*.7)%2)?.8:-.8;b.anima(dt,t)});
    this.pis.forEach((m,i)=>m.color.setHex(COLUZ[i]).multiplyScalar(.5+.75*(.5+.5*Math.sin(s*2.6+i*1.6))));this.av.children.forEach(o=>{if(o.anima)o.anima(dt,t)});this.nv.anima(dt*1.1);this.fg.anima(dt);this.sn.rotation.z=Math.sin(s*1.3)*.03;this.fu.forEach((f,i)=>{const u=(s*.16+i/5)%1;f.position.set(2.300+Math.sin(u*5+i)*.4+u*1.2,8.3+u*3.6,-1);f.scale.setScalar(.8+u*2.6);f.material.opacity=.32*Math.sin(u*Math.PI)});
    const u=s%10,k=u<1.5?0:u<2.3?sua((u-1.5)/.8):u<7?1:1-sua((u-7)/.3);this.vu.position.set(14.7+k*1.75,.1,-6.4);this.vu.rotation.set(0,-.25,-.2*k);this.vu.visible=k>.02;
    const c=this.cam;c.position.set(Math.sin(s*.15)*.55,4.7+Math.sin(s*.21)*.12,34);c.lookAt(0,4.35,0);c.updateMatrixWorld();
  }
  atras(n){return this.b[n]&&this.b[n].li?1:0}
  pe(n){const b=this.b[n];return b&&V1.set(b.x,b.li?.75:-.2,b.z+.7).clone()}
  cabeca(n){const b=this.b[n];return b&&V1.set(b.x,2.75+(b.li?.75:0),b.z).clone()}
}
