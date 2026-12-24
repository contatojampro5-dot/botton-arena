import * as T from 'three';
import {Boneco} from './boneco.js';
import {esf,brilho,luzinha} from './cena.js';
import {Fagulha} from './cobra.js';
import {vivo,chao} from './regente.js';
/* ===== A entrada do jogo: a família chegando no prédio, e o impostor espiando ===== */
const AN=5.4,YF=AN*6,sua=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},V1=new T.Vector3();
export class Portal{
  constructor(P){
    this.P=P;this.pr=P.predio();const g=this.g=new T.Group();this.b={};this.p=new T.Vector3();this.o=new T.Vector3();this.fg=new Fagulha(120);g.add(this.fg.m);
    /* o impostor: só um vulto de olhos acesos */
    const s=this.sb=vivo(new T.Group()),m=new T.MeshBasicMaterial({color:0x0a1a3c,fog:false}),ol=this.olm=new T.MeshBasicMaterial({color:0x9ff0ff,toneMapped:false,fog:false});const co=esf(1.25,m,0,1.45,0,30);co.scale.set(1,1.15,.9);co.castShadow=false;s.add(co);[-1,1].forEach(k=>{const c=new T.Mesh(new T.ConeGeometry(.3,1.1,7),m);c.position.set(k*.62,2.95,0);c.rotation.z=-k*.35;s.add(c);const o=esf(.25,ol,k*.44,1.75,1.0,16);o.scale.set(1,1.15,.4);o.castShadow=false;s.add(o);const br=esf(.3,m,k*.62,1.1,.5,12);s.add(br);const t=new T.Mesh(new T.BoxGeometry(.75,.22,.2),m);t.position.set(k*.44,2.08,1.16);t.rotation.z=k*.42;s.add(t)});[0,1,2].forEach(i=>{const c=new T.Mesh(new T.ConeGeometry(.2,.8+i%2*.5,6),m);c.position.set((i-1)*.36,3.05,0);s.add(c)});
    this.hal=new T.Sprite(new T.SpriteMaterial({map:brilho(),color:0x58c8ff,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending,fog:false}));this.hal.scale.set(8,8,1);this.hal.position.set(0,1.7,-.6);s.add(this.hal);g.add(s);
    this.lz=[[-3.9,4.9,4.9],[3.9,4.9,4.9]].map((q,i)=>{const l=luzinha(0xffc060,5,q[0],q[1]-1,q[2]+.4,.55);g.add(l);return l});this.st='';
  }
  entra(){if(this.on)return;this.on=true;this.ini=false;const p=this.pr;p.c.add(this.g);p.mt.visible=false;Object.keys(p.gt||{}).forEach(n=>p.c.remove(p.gt[n].g));p.gt={};if(p.pq)p.pq.visible=false}
  sai(){if(!this.on)return;this.on=false;const p=this.pr;p.c.remove(this.g);p.mt.visible=true;p.luzcor&&0;p.sol.intensity=1.9}
  sync(pl,mau){this.mau=mau;const v={},N=pl.length;pl.forEach((p,i)=>{v[p.n]=1;let b=this.b[p.n];if(!b){b=this.b[p.n]=new Boneco(p.look);this.g.add(b.g);b.x=22+i;b.z=14;b.novo=1;b.nasc=performance.now()}if(this.P.fixo)chao(b);b.vestir(p.look,false,false);const l=N>7?2:1,por=Math.ceil(N/l),li=Math.floor(i/por),q=li===l-1&&N%por?N%por:por,co=i%por;b.i=i;b.n=p.n;b.li=li;b.co=co-(q-1)/2;b.esp=Math.min(2.9,13.6/Math.max(1,por-1));b.ax=4.1+b.co*b.esp+(li?b.esp*.5*(N%por?0:1):0);b.az=10.6-li*2.3;if(b.novo){/* no final a família já está em cena */b.novo=0;b.x=b.ax;b.z=b.az}});Object.keys(this.b).forEach(n=>{if(!v[n]){this.g.remove(this.b[n].g);delete this.b[n]}});this.N=N}
  /* cap: -1 na sala de espera; 0 a 3 nos quadros da história */
  quadro(t,dt,cap,te,som){
    const s=t/1000,pr=this.pr,cam=pr.cam,rt=1;if(this.cap!==cap){this.cap=cap;this.t0=s;this.corte=true;if(cap===2&&som)som('apaga');if(cap===1&&som)som('sino');if(cap===3&&som)som('vento')}const u=s-this.t0,S=this.sb;let ap,ao,luz=1;
    const L=Object.keys(this.b).map(n=>this.b[n]);
    L.forEach(b=>{const at=Math.hypot(b.ax-b.x,b.az-b.z);if(at>.08&&performance.now()-b.nasc>4200){b.x=b.ax;b.z=b.az}else if(at>.08){const v=Math.min(at,dt*(b.novo?8.5:5));b.x+=(b.ax-b.x)/at*v;b.z+=(b.az-b.z)/at*v;b.vel=1;b.g.rotation.y+=(Math.atan2(b.ax-b.x,b.az-b.z)-b.g.rotation.y)*Math.min(1,dt*10)}else{if(b.novo){b.novo=0;b.fe=s+1.2;b.saltar(.8);this.fg.solta(b.x,.4,b.z,0xffffff,14,4,1);som&&som('cai')}b.vel=0;b.g.rotation.y+=(-(b.x-4)*.02-b.g.rotation.y)*Math.min(1,dt*6)}
      b.g.position.set(b.x,b.li?.35:0,b.z);b.g.scale.setScalar(1.12);b.pose=b.fe>s?'festa':'pe';b.mira=null;b.miraY=0;
      if(cap===-1){const k=(s*.13+b.i*.37)%1;b.humor=k<.12?'desconf':k<.3?'feliz':'neutro';if(k<.12)b.mira=b.i%2?.8:-.8}else if(cap===0){b.humor='feliz';b.pose=(Math.floor(s*1.2)+b.i)%4===0?'festa':'pe'}else if(cap===3){b.humor=u<1.4?'medo':'desconf';b.mira=u<1.4?0:(Math.floor(s*1.3+b.i*.7)%2?.85:-.85)}else b.humor='neutro';if(cap===5&&u<.05)b.gel=0;if(cap===5){const m=this.mau.indexOf(b.n)>=0;if(m){b.g.position.z+=2.6;b.g.position.y+=Math.abs(Math.sin(s*5))*.35;b.g.scale.setScalar(1.35);b.humor='mau';b.pose='festa';b.mira=null}else{b.humor='medo';b.mira=null;b.g.position.x+=Math.sin(s*40+b.i)*.04}}if(cap===1||cap===4){const N=this.N,e=Math.min(2.300,14/Math.max(1,N-1));b.g.position.set((b.i-(N-1)/2)*e-.3,YF+.3+Math.abs(Math.sin(s*5+b.i*1.3))*.28,2.2);b.g.rotation.y=Math.sin(s*2.5+b.i)*.35;b.humor='feliz';b.pose=(Math.floor(s*1.5)+b.i)%3?'festa':'pe'}b.anima(dt,t)});
    /* vulto */
    S.visible=true;S.scale.setScalar(1);const pis=((s*.31)%1)<.03?.1:1;S.children.forEach(o=>{if(o.material===this.olm)o.scale.y=1.15*pis});
    if(cap===-1){const c=s%9,k=c<1?0:c<2?sua(c-1):c<6.5?1:1-sua((c-6.5)/.4);S.position.set(15.7-k*3.1,.1,4.4);S.rotation.set(0,-.35,.22*k);S.visible=k>.02;this.hal.material.opacity=.55*k;
      ap=[2.2+Math.sin(s*.17)*.7,3.7+Math.sin(s*.23)*.2,31];ao=[1.7,5,2]}
    else if(cap===0){S.visible=false;ap=[-14+u*2.2,16-u*1.1,62-u*4.200];ao=[1,9.5-u*1.300,0]}
    else if(cap===4){S.visible=false;ap=[-1+Math.sin(s*.3)*1.2,YF+4.6,24];ao=[-.4,YF+3.3,1];if(Math.random()<.16){const c=[0xffc93c,0xff5a5f,0x3ddc84,0x4aa8ff,0xffffff];this.fg.solta((Math.random()-.5)*16,YF+4+Math.random()*3,5,c,12,6,1.4)}}
    else if(cap===5){S.position.set(4.1,.2,5.2);S.scale.setScalar(2);S.rotation.set(0,0,Math.sin(s*2)*.04);this.hal.material.opacity=.8;luz=.42;ap=[4.1+Math.sin(s*.3),3.6,30];ao=[4.1,4.1,8]}
    else if(cap===1){S.visible=false;ap=[-3.5+u*1.1,YF+4.2,25-u*.8];ao=[-1.500+u*.4,YF+1.2,1]}
    else if(cap===2){const k=sua((u-.7)/1.4);luz=u<.35?(Math.floor(u*20)%2?.9:.15):.13;S.scale.setScalar(1.5);S.position.set(1.5,YF-3.4+k*3.7,2.300);S.rotation.set(0,0,Math.sin(s*1.5)*.05);this.hal.material.opacity=.8*k;ap=[1.5-u*.3,YF+3.300,18-u*1.5];ao=[1.5,YF+2.3,1]}
    else{const k=sua(u/1.3);S.position.set(4.1,.1-sua((u-1)/.7)*4,6);S.scale.setScalar(1.6);S.visible=u<1.7;S.rotation.set(0,0,0);this.hal.material.opacity=.8*(1-sua((u-1)/.6));luz=.45+.55*sua((u-1)/.8);ap=[4.1,3.4,29-u*1];ao=[4.1,1.9,8]}
    this.exp=cap===2?.2+.8*Math.max(0,luz-.13):cap===5?.62:cap===3?.35+.55*luz:cap===-1?.8:.88;this.luz=this.corte||this.P.fixo?luz:this.luz+(luz-this.luz)*Math.min(1,dt*14);pr.sol.intensity=1.9*this.luz;pr.pis.forEach((m,i)=>m.color.setHex([0xff5a5f,0xffc93c,0x3ddc84,0x4aa8ff][i]).multiplyScalar(this.luz<.4?.04:.45+.75*(.5+.5*Math.sin(s*3+i*1.6))));if(Math.random()<.3&&S.visible){S.getWorldPosition(V1);this.fg.solta(V1.x+(Math.random()-.5)*2,V1.y+.5+Math.random()*2,V1.z+.6,0xbfeaff,1,1.4,.8)}
    if(pr.nev)pr.nev.anima(dt*1.2);this.fg.anima(dt);this.lz.forEach(l=>l.visible=this.luz>.4);if(pr.viz)pr.viz.forEach(b=>{b.humor=cap===2?'susto':'neutro';b.mira=null;b.anima(dt,t)});
    const fx=this.P.fixo&&(cap===4||cap===5);if(fx)ap=cap===4?[-1,YF+4.6,24]:[4.1,3.6,30];const r=fx||this.corte||!this.ini?1:1-Math.exp(-dt*3);this.corte=false;this.ini=true;this.p.lerp(V1.set(...ap),r);this.o.lerp(V1.set(...ao),r);cam.position.copy(this.p);cam.lookAt(this.o);cam.updateMatrixWorld();
    const ty=this.o.y;pr.sol.target.position.set(0,ty,4);pr.sol.position.set(-16,ty+30,38);
  }
  pe(n){const b=this.b[n],p=b&&b.g.position;return b&&V1.set(p.x,this.cap===4?YF-.35:b.li?.35:-.15,p.z+.7).clone()}
  cabeca(n){const b=this.b[n];const p=b&&b.g.position;return b&&V1.set(p.x,2.55+p.y,p.z).clone()}
}
