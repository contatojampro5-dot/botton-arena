import * as T from 'three';
import {Boneco,M} from './boneco.js';
import {cx,cil,esf,tela,brilho,floco} from './cena.js';
import {Fagulha} from './cobra.js';
import {selo} from './cenas.js';
/* ===== A hora do golpe: tela cheia no celular de quem foi congelado. Na TV, a mesma cena vira "reconstituição", só com a sombra ===== */
const sua=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},cl=u=>Math.max(0,Math.min(1,u)),mix=(a,b,k)=>a+(b-a)*k,pula=u=>u<=0||u>=1?0:Math.sin(u*Math.PI),mola=e=>e<=0?0:1-Math.exp(-e*7)*Math.cos(e*17);
export const DUR=4.9,NG=5;const E0=1.3,GELO=new T.Color(0x9fdfff);
export class Golpe{
  constructor(env){
    const c=this.c=new T.Scene();c.environment=env;c.background=new T.Color(0x070a1c);this.cam=new T.PerspectiveCamera(30,1,.5,80);
    c.add(new T.HemisphereLight(0xdfe9ff,0x5a4a78,1.05));const s=new T.DirectionalLight(0xfff2dd,2.1);s.position.set(-4,8,9);s.castShadow=true;s.shadow.mapSize.set(1024,1024);s.shadow.normalBias=.03;Object.assign(s.shadow.camera,{left:-6,right:6,top:7,bottom:-3,near:1,far:30});c.add(s);const r=this.rim=new T.DirectionalLight(0x6fc8ff,1.8);r.position.set(5,4,-6);c.add(r);
    /* faixa em movimento atrás dos dois */
    const lin=(a,b,k)=>tela(1024,256,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.5,b);g.addColorStop(1,a);q.fillStyle=g;q.fillRect(0,0,w,h);for(let i=0;i<70;i++){const y=(i*37)%h,x=(i*211)%w,l=120+(i*83)%360,e=1+(i%5)*1.8;q.fillStyle=i%3?'rgba(255,255,255,.13)':k;for(const d of [0,-w])q.fillRect(x+d,y,l,e)}});
    this.tq=[lin('#7a0f1f','#e0402a','rgba(255,214,110,.35)'),lin('#0c3f86','#3aa6ea','rgba(225,248,255,.5)')];this.fx=[0,1].map(i=>{const m=new T.Mesh(new T.PlaneGeometry(46,8.6),new T.MeshBasicMaterial({map:this.tq[i],transparent:true,toneMapped:false,depthWrite:false}));m.position.set(0,1.9,-6-i*.02);m.rotation.z=.1;m.renderOrder=-2+i;c.add(m);return m});this.fx[1].position.z=-5.95;
    this.bd=[-1,1].map(k=>{const m=new T.Mesh(new T.PlaneGeometry(46,.22),new T.MeshBasicMaterial({color:0xfff6e0,toneMapped:false}));m.rotation.z=.1;m.position.set(0,1.9+k*4.3,-5.9);c.add(m);return m});
    const ch=new T.Mesh(new T.CircleGeometry(5.4,48),M(0xeaf3ff,{roughness:.9}));ch.rotation.x=-Math.PI/2;ch.scale.y=.42;ch.receiveShadow=true;c.add(ch);const ba=cil(5.4,5.1,.5,M(0xb9cfe8,{roughness:.9}),0,-.27,0,48);ba.scale.z=.42;ba.castShadow=false;c.add(ba);
    this.nv=floco(150,16,22,8);this.nv.position.set(0,-6,-1);c.add(this.nv);
    /* bloco de gelo */
    const g=this.gelo=new T.Group(),mg=new T.MeshPhysicalMaterial({color:0x9fe2ff,transparent:true,opacity:.36,roughness:.04,envMapIntensity:2.2,depthWrite:false}),b=cx(2.65,3.15,2.3,mg,0,1.58,0,.24);b.castShadow=true;const pi=new T.MeshStandardMaterial({color:0xdff6ff,transparent:true,opacity:.85,roughness:.1});g.add(b,cx(2.75,.34,2.4,M(0xf8fcff,{roughness:.95}),0,3.16,0,.16));for(let i=0;i<8;i++){const h=.35+(i*7%4)*.17,p=new T.Mesh(new T.ConeGeometry(.12,h,7),pi);p.rotation.x=Math.PI;p.position.set(-1.15+i*.33,3-h/2,1.2);g.add(p)}[[-.8,2.2,.12],[.86,1.2,.09],[-.95,.8,.08]].forEach(q=>{const l=cx(q[2],.75,.02,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}),q[0],q[1],1.17,.01);l.rotation.z=-.5;l.castShadow=false;g.add(l)});c.add(g);
    this.fg=new Fagulha(130);c.add(this.fg.m);this.props();
  }
  props(){
    const c=this.c,nv=M(0xf7fbff,{roughness:1,envMapIntensity:.4});
    this.bola=new T.Group();this.bola.add(esf(1,nv,0,0,0,30));for(let i=0;i<9;i++){const a=i*2.4,y=-.8+i*.2,r=Math.sqrt(1-y*y);this.bola.add(esf(.26,nv,Math.cos(a)*r*.86,y*.86,Math.sin(a)*r*.86,10))}
    /* geladeira */
    const g=this.gel=new T.Group(),w=M(0xf6f0e2,{roughness:.3}),z=M(0xb8c4cc,{roughness:.25,metalness:.5});g.add(cx(.18,4.6,2,w,-1.25,2.3,0,.06),cx(.18,4.6,2,w,1.25,2.3,0,.06),cx(2.6,.2,2,w,0,4.5,0,.06),cx(2.6,.25,2,w,0,.13,0,.06),cx(2.5,4.5,.15,new T.MeshStandardMaterial({color:0xd8f1ff,emissive:0x8fd8ff,emissiveIntensity:.7}),0,2.3,-.95,.03));
    g.add(cx(2.300,.08,1.5,z,0,3.45,-.1,.03),esf(.3,M(0xe0263b,{roughness:.3}),-.6,3.8,0,14),cx(.5,.7,.5,M(0xffc93c),.15,3.85,0,.06),cil(.18,.18,.75,M(0x3ddc84,{roughness:.2}),.75,3.88,0,12));const lz=new T.Sprite(new T.SpriteMaterial({map:brilho(),color:0xbfeaff,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));lz.scale.set(6,7,1);lz.position.set(0,2.300,.6);g.add(lz);g.lz=lz;
    g.p=new T.Group();g.p.position.set(1.3,0,1.05);g.p.add(cx(2.6,4.6,.22,w,-1.3,2.3,0,.1),cx(.12,1.3,.16,z,-2.35,2.7,.2,.05));[[-.7,3.6,0xe0263b],[-1.1,3.25,0xffc93c],[-.6,2.95,0x3a86ff],[-1.4,3.7,0x3ddc84]].forEach(q=>g.p.add(cx(.24,.24,.06,M(q[2]),q[0],q[1],.14,.03)));g.add(g.p);
    this.pic=new T.Group();this.pic.add(cx(.42,.7,.2,M(0x5fd0ff,{roughness:.2}),0,.45,0,.1),cx(.1,.4,.06,M(0xd9a86a),0,-.05,0,.02));
    /* caixa surpresa */
    const p=this.pre=new T.Group(),v=M(0xc8203a,{roughness:.5}),o=M(0xffc93c,{roughness:.35});p.add(cx(1.5,1.3,1.5,v,0,.66,0,.06),cx(.3,1.32,1.53,o,0,.66,0,.01),cx(1.53,1.32,.3,o,0,.66,0,.01));p.t=new T.Group();p.t.add(cx(1.66,.3,1.66,v,0,.12,0,.06),cx(.3,.33,1.7,o,0,.12,0,.01));[-1,1].forEach(s=>{const l=new T.Mesh(new T.TorusGeometry(.26,.08,8,18),o);l.position.set(s*.24,.46,0);l.rotation.z=s*.5;p.t.add(l)});p.t.position.y=1.3;p.add(p.t);
    const lu=this.lu=new T.Group(),rm=M(0xe0263b,{roughness:.3});const f=esf(.78,rm,0,0,0,24);f.scale.set(1.12,.95,1);const d=esf(.3,rm,-.05,.62,.3,14);d.scale.set(1.3,.8,.9);lu.add(f,d,cil(.42,.46,.5,M(0xffffff),-.95,0,0,18));lu.children[2].rotation.z=Math.PI/2;const se=new T.Mesh(new T.CircleGeometry(.44,28),new T.MeshBasicMaterial({map:tela(160,160,q=>{q.clearRect(0,0,160,160);selo(q,true,80,80,78)}),transparent:true}));se.position.set(.1,0,.8);lu.add(se);
    this.mo=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:90},(x,i)=>new T.Vector3(i/89,Math.cos(i*.75)*.26,Math.sin(i*.75)*.26))),260,.045,6),M(0xb8c4cc,{roughness:.2,metalness:.6}));
    this.cor=new T.Group();const cs=tela(96,96,q=>{q.fillStyle='#ff4d6d';q.beginPath();q.moveTo(48,84);q.bezierCurveTo(-20,38,14,0,48,28);q.bezierCurveTo(82,0,116,38,48,84);q.fill()});for(let i=0;i<9;i++){const e=new T.Sprite(new T.SpriteMaterial({map:cs,transparent:true,depthWrite:false}));e.f=i;this.cor.add(e)}
    this.pr=[this.bola,this.gel,this.pic,this.pre,this.lu,this.mo,this.cor];this.pr.forEach(x=>c.add(x));
  }
  /* sombra: na TV ninguém pode reconhecer o culpado */
  poe(lk,lv,cena,sombra){
    [this.K,this.V].forEach(b=>b&&this.c.remove(b.g));const K=this.K=new Boneco(sombra?[0,11,0,0,0]:lk),V=this.V=new Boneco(lv);[K,V].forEach(b=>{b.g.scale.setScalar(E0);this.c.add(b.g);b.pisca=1e9;b.c.traverse(m=>{if(m.isMesh){m.material=m.material.clone();if(m.material.color)m.cor0=m.material.color.clone()}})});
    if(sombra)K.c.traverse(m=>{if(m.isMesh&&m.material.color&&m.cor0.getHex()!==0xffffff){m.material.color.setHex(0x08080e);m.material.envMapIntensity=.1;m.material.roughness=1}});
    this.cn=((cena|0)%NG+NG)%NG;this.pr.forEach(x=>{x.visible=false;x.rotation.set(0,0,0);x.scale.set(1,1,1)});this.gelo.visible=false;this.gk=-1;this.ev={};this.tb=0;this.te=0;this.z=0;
  }
  uma(k,f){if(!this.ev[k]){this.ev[k]=1;f()}}
  gela(k){k=cl(k);if(Math.abs(k-this.gk)<.01)return;this.gk=k;this.V.c.traverse(m=>{if(m.isMesh&&m.cor0){m.material.color.copy(m.cor0).lerp(GELO,k*.72)}})}
  bloco(e,x,z=0){const g=this.gelo;g.rotation.order='XYZ';g.rotation.set(0,0,0);g.visible=e>0;if(e>0){const k=mola(e);g.scale.set(k,k*(1+Math.exp(-e*8)*.2),k);g.position.set(x,0,z)}}
  /* braços: 0 = lado esquerdo da tela, 1 = direito; x para a frente, z para o lado */
  br(b,i,x,z){b.br[i].rotation.set(x,0,(i?1:-1)*z)}
  quadro(t,dt,asp,toca,te){
    if(te===undefined)te=this.te+=dt;else this.te=te;const s=te,K=this.K,V=this.V,som=k=>toca&&toca(k);K.vel=V.vel=0;K.pose=V.pose='pe';K.mira=V.mira=null;K.humor=V.humor='neutro';K.g.rotation.set(0,.75,0);V.g.rotation.set(0,-.75,0);K.g.scale.setScalar(E0);V.g.scale.setScalar(E0);this.pos=null;
    this.uma('ini',()=>som('faca'));const poses=[];const q=this['c'+this.cn](te,t,dt,som,poses)||{};K.anima(dt,t);V.anima(dt,t);poses.forEach(f=>f());
    /* faixa quente vira gelo */
    const ab=sua(te/.2)*(1-sua((te-DUR+.22)/.2)),gl=sua((te-(q.fr||3))/.3);this.fx.forEach(m=>{m.scale.y=Math.max(.001,ab);m.material.map.offset.x-=dt*(te<(q.fr||3)?1.5:.35)});this.fx[1].material.opacity=gl;this.bd.forEach((m,i)=>m.position.y=1.9+(i?1:-1)*4.3*ab);this.nv.anima(dt*2);this.fg.anima(dt);
    /* enquadra os dois em pé ou deitado */
    const L=q.l||6.7,tg=Math.tan(this.cam.fov*Math.PI/360);let d=Math.max(L/(2*tg*asp),(q.h||6.6)/(2*tg));this.z+=(((q.zoom||1)-1)-this.z)*(1-Math.exp(-dt*7));d*=1/(1+this.z);const tr=q.tr||0;if(this.cam.aspect!==asp){this.cam.aspect=asp;this.cam.updateProjectionMatrix()}this.cam.position.set((q.x||0)*this.z*2+(Math.random()-.5)*tr,2.3+(Math.random()-.5)*tr,d);this.cam.lookAt((q.x||0)*this.z*2,1.75,0);this.dc=d;
    return te>=DUR}
  /* 0. abraço falso */
  c0(te,t,dt,som,P){
    const K=this.K,V=this.V,A=.9,H=1.75,F=2.45,B=3.05,T0=3.75;const k=sua((te-A)/(H-A)),kx=mix(-2.5,-.78,k),vx=mix(1.9,.72,k),sol=sua((te-B)/.3);K.g.position.set(mix(kx,-1.9,sol),pula(((te-A)*2.2)%1)*(te>A&&te<H?.35:0),mix(0,.1,k));V.g.position.set(vx,pula(((te-A)*2.2+.5)%1)*(te>A&&te<H?.35:0),0);K.vel=te>A&&te<H?1.3:0;V.vel=K.vel;
    V.humor=te<.55?'desconf':te<F?'feliz':'susto';V.mira=te<F?-1:null;K.humor=te<F-.1?'feliz':te<B?'mau':'mau';K.mira=te<F-.1?.9:te<T0?0:.9;
    if(te<F)P.push(()=>{const a=te<H?1.35:.5,x=te<H?-.5:-1.35;[0,1].forEach(i=>{this.br(K,i,te<.25?0:x,te<.25?.4:a);if(te>.6)this.br(V,i,x,a)})});else if(te<B)P.push(()=>[0,1].forEach(i=>{this.br(K,i,-1.35,.5);this.br(V,i,-1.2,1.2)}));
    if(te>H&&te<F){const e=(te-H)*4;K.g.rotation.z=Math.sin(e)*.07;V.g.rotation.z=Math.sin(e)*.07;this.uma('h',()=>som('ding'))}
    this.cor.visible=te>H-.1&&te<F+.1;this.cor.children.forEach(e=>{const u=((te-H)*.9+e.f*.13)%1;e.position.set(Math.sin(e.f*2.4)*1.5,2.3+u*2.300,.9);e.scale.setScalar(.5*pula(u));});
    if(te>F)this.uma('f',()=>{som('gelo');som('susto')});this.gela((te-F)/.6);if(te>B)this.uma('b',()=>{som('estalo');this.fg.solta(.72,1.6,1,[0xbfeaff,0xffffff],34,6,1)});this.bloco(te-B,.72);
    /* cutuca e o bloco tomba */
    if(te>T0-.25&&te<T0+.3)P.push(()=>this.br(K,1,-1.500,.2));const c=cl((te-T0)/.5);if(te>T0){const a=-c*c*Math.PI/2*(c<1?1:1)+(c>=1?-Math.abs(Math.sin((te-T0-.5)*14))*Math.exp(-(te-T0-.5)*7)*-.12:0);this.tomba(a,.72);if(c>=1)this.uma('t',()=>{som('poff');this.fg.solta(2.5,.3,.6,0xffffff,34,6,1.3)})}
    return{fr:F,zoom:te>H&&te<B?1.3:1,l:7,tr:te>T0+.5&&te<T0+.75?.14:0}}
  tomba(a,x){const p=x+1.2;[this.gelo,this.V.g].forEach(g=>{const ry=g===this.gelo?0:g.rotation.y,h=g.position.x-p;g.position.x=p+h*Math.cos(a);g.position.y=h*Math.sin(a);g.rotation.set(0,ry,0);g.rotation.order='ZYX';g.rotation.z=a})}
  /* 1. bola de neve gigante */
  c1(te,t,dt,som,P){
    const K=this.K,V=this.V,S=1.75,H=2.35,B=2.95;const an=sua(te/1.5);K.g.position.set(mix(-3.300,-1.55,an),Math.abs(Math.sin(te*8))*.1*(te<1.5?1:0),.1);K.vel=te<1.5?.55:0;V.g.position.set(1.35,0,0);V.g.rotation.y=te<S?.55:-.75;V.humor=te<S-.35?'inocente':te<S?'desconf':'susto';V.mira=te<S-.35?.9:te<S?-.4:-1;K.humor=te<S?'mau':te<H?'inocente':'mau';K.mira=te<S?.8:te<H?-.4:te<3.300?.8:0;
    const o=this.bola;o.visible=te<H+.65;const r=mix(.35,1.75,sua((te-.2)/1.5));if(te<S+.12){o.position.set(K.g.position.x-.1,2.75+r*.95+K.g.position.y,-.1);o.scale.setScalar(r);o.rotation.set(te*2.4,0,te*1.300)}else if(te<H){const k=(te-S-.12)/(H-S-.12);o.position.set(mix(-1.65,1.35,k),mix(4.4,2.300,k*k)+pula(k)*1.7,.0);o.rotation.z=-k*5;o.scale.setScalar(1.75)}else{o.position.set(1.35,1.5,-.98);const e=te-H;o.scale.set(1.75*(1+Math.exp(-e*8)*.25),1.75*(1-Math.exp(-e*8)*.3),1.75)}
    if(te<S+.12)P.push(()=>{this.br(K,0,0,2.75);this.br(K,1,0,2.75)});else if(te<H)P.push(()=>{this.br(K,0,-1.300,.4);this.br(K,1,-1.300,.4)});
    if(te>S)this.uma('g',()=>som('ui'));if(te>H)this.uma('p',()=>{som('poff');this.fg.solta(1.35,2.200,1,0xffffff,60,9,1.7)});if(te>H)V.g.scale.set(E0*1.12,E0*mix(.62,1,sua((te-H-.1)/.4)),E0);this.gela((te-H)/.5);if(te>B)this.uma('b',()=>{som('gelo');som('estalo');this.fg.solta(1.35,1.600,1.2,[0xbfeaff,0xffffff],34,6,1)});this.bloco(te-B,1.35);
    if(te>3.300&&te<4.1)P.push(()=>{const w=Math.sin(te*26)*.35;this.br(K,0,-1.35+w,.15);this.br(K,1,-1.35-w,.15)});if(te>4.1){K.humor='inocente';K.g.rotation.y=-.5;K.vel=1;K.g.position.x-=(te-4.1)*2.6}
    return{fr:H,l:6.5,h:7.6,tr:te>H&&te<H+.3?.22:0,zoom:te>H+.2&&te<B+.4?1.2:1,x:.5}}
  /* 2. sopro gelado */
  c2(te,t,dt,som,P){
    const K=this.K,V=this.V,I=.55,S=1.55,F=2.75;K.g.position.set(-1.75,0,0);const inf=sua((te-I)/(S-I))*(1-sua((te-S)/(F-S))),mur=sua((te-F)/.15)*(1-sua((te-F-.75)/.35));const e=E0*(1+inf*.55-mur*.32);K.g.scale.set(e*(1+inf*.16),e*(1-inf*.02+mur*.06),e);K.humor=te<I?'mau':te<S?'inocente':te<F?'susto':te<F+1.1?'medo':'mau';K.mira=.9;K.g.rotation.z=te>S&&te<F?-.14:inf*.12;if(te>S-.35&&te<S)K.g.position.x+=Math.sin(te*70)*.04;
    const so=te>S&&te<F;V.humor=te<I?'inocente':te<S?'desconf':te<S+.15?'susto':'medo';V.mira=-1;const re=sua((te-S)/(F-S));V.g.position.set(mix(1.35,1.85,re),0,0);V.g.rotation.z=so?-.24+Math.sin(te*46)*.03:0;if(so)P.push(()=>{const w=Math.sin(te*40)*.2;this.br(V,0,.8,1.6+w);this.br(V,1,.8,1.6-w)});else if(te<S&&te>I)P.push(()=>{this.br(K,0,0,.4+inf*.9);this.br(K,1,0,.4+inf*.9)});
    if(te>I)this.uma('i',()=>som('inspira'));if(te>S)this.uma('s',()=>som('vento'));if(so){this.tb+=dt;while(this.tb>.022){this.tb-=.022;const f=this.fg,p=f.p[f.i];f.solta(-.55,2.05+(Math.random()-.5)*.4,.7,Math.random()<.5?0xffffff:0xbfeaff,1,1,.8+Math.random());Object.assign(p,{vx:9+Math.random()*5,vy:2.5+(Math.random()-.5)*3,vz:(Math.random()-.5)*2,d:1.8})}}
    this.gela((te-S-.1)/(F-S-.15));if(te>F)this.uma('b',()=>{som('gelo');som('estalo');this.fg.solta(1.85,1.6,1.2,[0xbfeaff,0xffffff],34,6,1)});this.bloco(te-F,1.85);const tq=te>4&&te<4.4;if(tq)P.push(()=>this.br(K,1,-1.500-Math.sin((te-4)*30)*.2,.2));if(te>4)this.uma('k',()=>som('toque'));
    return{fr:S+.3,l:6.7,tr:so?.05:0}}
  /* 3. geladeira */
  c3(te,t,dt,som,P){
    const K=this.K,V=this.V,G=this.gel,AB=.55,EN=1.15,CH=1.65,FE=1.95,SO=3.05;G.visible=true;G.position.set(1.05,0,-1.5);const bat=te>FE&&te<SO,tr=bat?Math.sin(te*44)*.06*(1-(te-FE)/2):0;G.rotation.z=tr;G.scale.set(1+(bat?Math.abs(Math.sin(te*19))*.07:0),1-(bat?Math.abs(Math.sin(te*19))*.03:0),1);const po=te<CH+.1?sua((te-AB)/.35):te<SO?1-sua((te-CH-.12)/.16):sua((te-SO)/.2);G.p.rotation.y=po*2.05;G.lz.material.opacity=.75*po;
    K.g.position.set(mix(-1.75,-1.35,sua((te-CH+.25)/.2)),te>CH-.25&&te<CH+.2?pula((te-CH+.25)/.45)*.7:0,.6);K.humor=te<AB+.5?'feliz':te<CH?'mau':'mau';K.mira=te<AB+.5?.4:te>SO+.5?0:.9;
    V.g.visible=te<FE-.05||te>SO+.05;const en=sua((te-EN)/.5),ch=sua((te-CH)/.16);V.g.position.set(mix(-.05,1.05,en),pula(en)*.25,mix(.6,-.35,en)-ch*.9);V.g.rotation.y=te<AB+.2?-.75:te<EN?.75:mix(.75,2.700,en);V.vel=te>EN&&te<CH?1.2:0;V.humor=te<AB+.2?'desconf':'feliz';V.mira=te<AB+.2?-.8:te<EN?.9:null;if(te>CH)V.g.rotation.x=ch*.5;
    if(te>AB&&te<EN+.1)P.push(()=>this.br(K,1,-1.300,.5));if(te>AB)this.uma('a',()=>som('ding'));if(te>CH-.02&&te<CH+.3)P.push(()=>{this.br(K,0,-1.500,.3);this.br(K,1,-1.500,.3)});if(te>CH)this.uma('c',()=>som('chute'));if(te>FE-.05)this.uma('f',()=>{som('porta');this.fg.solta(1.05,.4,.6,0xffffff,20,5,1)});if(bat&&Math.floor(te*4)!==this.ub){this.ub=Math.floor(te*4);som('cai');this.fg.solta(1.05+(Math.random()-.5)*2,1+Math.random()*3,.2,[0xbfeaff,0xffffff],9,4,.8)}
    if(te>SO){const e=te-SO,x=1.05,z=mix(-.9,1.2,sua(e/.45));this.uma('s',()=>{som('gelo');som('estalo');this.fg.solta(1.05,1.500,1.4,[0xbfeaff,0xffffff],40,7,1.200)});V.g.position.set(x,0,z);V.g.rotation.set(0,-.25,0);V.humor='susto';V.mira=0;this.gela(1);this.bloco(1.5,x,z);this.gelo.scale.setScalar(1)}else{this.gela(0);this.bloco(0,0)}
    if(te>3.7){this.pic.visible=true;this.pic.position.set(K.g.position.x+.72,1.62+Math.sin(te*9)*.12,1.55);this.pic.rotation.z=-.35;P.push(()=>this.br(K,1,-1.700,.1));K.g.rotation.y=.35;if(te>3.8)this.uma('l',()=>som('ding'))}
    return{fr:SO,l:6,h:7,tr:te>FE-.05&&te<FE+.12?.16:0}}
  /* 4. presente surpresa: a vítima gruda na tela */
  c4(te,t,dt,som,P){
    const K=this.K,V=this.V,X=this.pre,AB=1.55,SO=1.75,GR=2.3,CA=3.55;K.g.position.set(-2.2,0,0);X.visible=true;const en=sua(te/.6);X.position.set(mix(-1.500,-.62,en),pula(en)*.4,.55);K.humor=te<AB?'feliz':'mau';K.mira=te<CA+.3?.9:0;if(te<.7)P.push(()=>{this.br(K,0,-1.400,.2);this.br(K,1,-1.400,.2)});
    V.humor=te<.4?'desconf':te<SO?'feliz':'susto';V.mira=-1;const pu=te>.6&&te<AB?Math.abs(Math.sin((te-.6)*8)):0;V.g.position.set(1.35,pu*.45,.2);if(te>.6&&te<AB)V.pose='festa';if(te>.6)this.uma('d',()=>som('ding'));
    /* tampa treme e voa */
    const tp=X.t;if(te<AB){tp.position.set(0,1.3+(te>1.05?Math.abs(Math.sin(te*34))*.09:0),0);tp.rotation.z=te>1.05?Math.sin(te*40)*.06:0}else{const e=te-AB;tp.position.set(-e*2.2,1.3+e*8-e*e*9,-e*2);tp.rotation.z=e*7;tp.visible=e<1.2}if(te<AB)tp.visible=true;
    const mv=te>AB;this.lu.visible=this.mo.visible=mv;if(mv){this.uma('m',()=>{som('boing');this.fg.solta(-.62,1.5,.6,[0xffc93c,0xffffff,0xff5a5f],30,8,1.1)});const e=te-AB,l=2.35*mola(e*1.5)*(1-.45*sua((e-.9)/.6)),a=.42,ox=X.position.x,oy=1.2,oz=.55;this.lu.position.set(ox+Math.cos(a)*l,oy+Math.sin(a)*l+.2,oz);this.lu.rotation.z=a+Math.sin(te*13)*.07*(1-cl((e-1.5)));this.mo.position.set(ox,oy,oz);this.mo.rotation.z=a;this.mo.scale.set(Math.max(.1,l-.9),1,1)}
    let q={fr:GR,l:6.6};
    if(te>SO&&te<GR){const k=(te-SO)/(GR-SO);this.uma('x',()=>{som('chute');som('grito')});V.g.position.set(mix(1.35,0,k),mix(.3,1.05,k)+pula(k)*1.300,mix(.2,this.dc-4.4,k*k));V.g.rotation.set(k*Math.PI*2,-.75*(1-k),k*5*(1-k));V.pose='festa';V.g.scale.setScalar(E0*mix(1,.62,k))}
    else if(te>=GR&&te<CA){const e=te-GR;this.uma('g',()=>{som('poff');som('estalo')});const w=E0*.62;V.g.rotation.set(0,0,-.1+Math.sin(e*2)*.05);V.g.scale.set(w*1.22,w*(1.08+Math.exp(-e*8)*.2),w*.38);V.g.position.set(0,1.02-Math.pow(cl((e-.35)/.9),2)*1.900,this.dc-4.4);V.pose='festa';V.humor='susto';V.mira=0;P.push(()=>{this.br(V,0,0,1.9);this.br(V,1,0,1.9)});this.gela(e/.8);if(e>.35)this.uma('r',()=>som('desliza'));q.tr=e<.25?.2:0}
    else if(te>=CA){const e=te-CA;V.g.position.set(1.5,Math.max(0,3.500-e*e*36),.2);V.g.rotation.set(0,-.35,0);V.humor='susto';V.mira=0;this.gela(1);this.bloco(1.5,1.5,.2);this.gelo.position.y=V.g.position.y;if(e>.31)this.uma('q',()=>{som('cai');som('gelo');this.fg.solta(1.5,.4,1.2,0xffffff,36,6,1.300)});q.tr=e>.31&&e<.5?.14:0}
    if(te<SO)this.gela(0);return q}
}
