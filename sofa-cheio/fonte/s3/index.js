import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Boneco,JUNTA} from './boneco.js';
import {Sala,FINO} from './cena.js';
import {Regente,vivo,chao,funde} from './regente.js';
import {Cobra3} from './cobra.js';
import {Casa3} from './casa.js';
import {Teatro} from './teatro.js';
import {Olho} from './olho.js';
import {Predio} from './predio.js';
import {Portal} from './portal.js';
import {Capa} from './capa.js';
import {Golpe,DUR,GELOU} from './golpe.js';
const V3=T.Vector3;
function motor(canvas,alpha){const r=new T.WebGLRenderer({canvas,antialias:true,alpha:!!alpha,powerPreference:'high-performance',preserveDrawingBuffer:!!alpha});r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.12;return r}
function ambiente(r,cena){const p=new T.PMREMGenerator(r);cena.environment=p.fromScene(new RoomEnvironment(),.04).texture;p.dispose()}
/* retratos: a mesma personagem 3D em qualquer lugar da interface */
let rr,rc,rcam;const cache={};
export function retrato(look,mask,crown,s=192){
  const k=look.join()+(mask?1:0)+(crown?1:0)+s;if(cache[k])return cache[k];
  if(!rr){rr=motor(document.createElement('canvas'),true);rc=new T.Scene();ambiente(rr,rc);rcam=new T.PerspectiveCamera(24,1,.1,30);const a=new T.DirectionalLight(0xfff1dd,2.3);a.position.set(-2,4,5);const b=new T.DirectionalLight(0x9fc3ff,1.5);b.position.set(4,3,-4);rc.add(a,b,new T.HemisphereLight(0xffffff,0xc79a7a,.7))}
  rr.setSize(s,s,false);const b=new Boneco(look);b.vestir(look,!!mask,!!crown);b.pisca=2;b.anima(.001,0);b.g.rotation.y=-.2;rc.add(b.g);rcam.position.set(0,1.45,6.2);rcam.lookAt(0,1.08,0);rr.render(rc,rcam);rc.remove(b.g);return cache[k]=rr.domElement.toDataURL('image/png');
}
/* vitrine no celular: personagem girando ao vivo */
export function vitrine(canvas,look){
  const r=motor(canvas,true),c=new T.Scene();ambiente(r,c);const cam=new T.PerspectiveCamera(26,1,.1,40),a=new T.DirectionalLight(0xfff1dd,2.3),b=new T.DirectionalLight(0x9fc3ff,1.6);a.position.set(-2,4,5);b.position.set(4,3,-4);c.add(a,b,new T.HemisphereLight(0xffffff,0xc79a7a,.7));
  const B=new Boneco(look);c.add(B.g);let vivo=true,u=0,giro=0,arr=null;const d=canvas;d.addEventListener('pointerdown',e=>{arr=e.clientX});addEventListener('pointermove',e=>{if(arr!==null){giro+=(e.clientX-arr)*.012;arr=e.clientX}});addEventListener('pointerup',()=>{arr=null});
  const q=t=>{if(!vivo)return;requestAnimationFrame(q);const dt=Math.min(.05,(t-u)/1000||0);u=t;const w=d.clientWidth,h=d.clientHeight,p=Math.min(2,devicePixelRatio||1);if(w&&(d.width!==Math.round(w*p))){r.setPixelRatio(p);r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}cam.position.set(0,1.6,6.6);cam.lookAt(0,1.12,0);if(arr===null)giro+=(Math.sin(t/1400)*.35-giro)*dt*2;B.g.rotation.y=giro;B.anima(dt,t);r.render(c,cam)};requestAnimationFrame(q);
  return{look(l){if(l.join()!==B.look.join()){B.vestir(l,false,false);B.saltar(.7)}},fim(){vivo=false;r.dispose();if(r.forceContextLoss)r.forceContextLoss()}};
}
/* ===== Palco da TV ===== */
export class Palco{
  constructor(canvas){
    this.r=motor(canvas);FINO.k=2;FINO.a=Math.min(16,this.r.capabilities.getMaxAnisotropy());this.q=new Regente(this.r);JUNTA.f=g=>funde(g);this.r.shadowMap.enabled=true;this.r.shadowMap.type=T.PCFSoftShadowMap;this.c=new T.Scene();ambiente(this.r,this.c);this.cam=new T.PerspectiveCamera(32,16/9,.1,400);
    this.sol=new T.DirectionalLight(0xffe6c4,2.6);this.sol.castShadow=true;this.sol.shadow.mapSize.set(2048,2048);this.sol.shadow.bias=-.0004;this.sol.shadow.normalBias=.03;this.contra=new T.DirectionalLight(0x9ec5ff,.9);this.hemi=new T.HemisphereLight(0xfff4e2,0x9c6a48,.95);this.foco=new T.SpotLight(0xfff0c8,0,60,.27,.55,.6);this.foco.position.set(0,13,7);this.c.add(this.sol,this.sol.target,this.contra,this.hemi,this.foco,this.foco.target);
    this.sala=new Sala();this.c.add(this.sala.g);this.bon={};this.modo='';this.alvo={p:new V3(0,4,16),o:new V3(0,2.4,0)};this.p=this.alvo.p.clone();this.o=this.alvo.o.clone();this.luz={sol:1,hemi:1,abaj:.7,pisca:1,env:1};this.al=Object.assign({},this.luz);this.trem=0;
    this.cf=new T.InstancedMesh(new T.PlaneGeometry(.2,.32),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.6}),220);this.cf.count=0;this.cf.frustumCulled=false;this.c.add(vivo(this.cf));this.cfd=[];this.tam(innerWidth,innerHeight)
  }
  tam(w,h){this.w=w;this.h=h;this.q.tam(w,h);this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}
  get fixo(){return this.q.fixo}
  predio(){return this._pr||(this._pr=new Predio(this.c.environment,true))}
  festa(){const C=[0xffc93c,0xff5a5f,0x3d86ff,0x10b98a,0xffffff].map(c=>new T.Color(c));this.cfd=[];for(let i=0;i<220;i++){this.cfd.push({x:(Math.random()-.5)*20,y:8+Math.random()*9,z:Math.random()*5-1,r:Math.random()*6,v:1.6+Math.random()*1.6,g:2+Math.random()*4});this.cf.setColorAt(i,C[i%5])}this.cf.instanceColor.needsUpdate=true;this.cf.count=220}
  ceu(n,b){const k=b?'b':n?'n':'d';return(this.cs||(this.cs={b:new T.Color(0x02030a),n:new T.Color(0x24376e),d:new T.Color(0xa5dcf7)}))[k]}
  treme(f){this.trem=Math.max(this.trem,f)}
  /* e: {tela, natal, humor, pl:[{n,look,on,foc,mask,crown,pose}]} */
  sync(e){
    this.e=e;const por=e.tela==='portal'||e.tela==='capa',qp=e.tela==='capa'?'pc':'pp';if(this.po&&(!por||this.po!==this[qp]))this.po.sai();if(por){if(!this[qp])this[qp]=qp==='pc'?new Capa(this.c.environment):new Portal(this);this.po=this[qp];this.po.fixo=this.fixo;this.po.entra();this.po.sync(e.pl,e.mau||[]);this.modo='portal';this.cf.count=0;return}this.sala.tema(e.natal);const N=e.pl.length;const arena=e.tela==='cobra'||e.tela==='casa';this.sala.g.visible=!arena;
    if(e.tela==='cobra'&&!this.co){this.co=new Cobra3(this);this.c.add(this.co.g)}if(e.tela==='casa'&&!this.ca){this.ca=new Casa3(this);this.ca.PT=this.pts;this.c.add(this.ca.g)}if(this.co)this.co.g.visible=e.tela==='cobra';if(this.ca)this.ca.g.visible=e.tela==='casa';
    if(e.tela!==this.modo){this.modo=e.tela;this.corte=arena||this.eraArena||!this.jafoi;this.eraArena=arena;this.jafoi=true}
    if(!arena){this.sala.medida(N);const v={};e.pl.forEach((p,i)=>{v[p.n]=1;let b=this.bon[p.n];if(!b){b=this.bon[p.n]=new Boneco(p.look);if(this.fixo)chao(b,.95,.5,.05);b.g.position.set(this.sala.lugar(i,N),7,-.75);b.cai=1;b.vy=0;this.c.add(b.g)}b.vestir(p.look,!!p.mask,!!p.crown);b.idx=i;b.N=N;b.pl=p;b.g.visible=true});Object.keys(this.bon).forEach(n=>{if(!v[n]){this.c.remove(this.bon[n].g);delete this.bon[n]}})}
    else Object.keys(this.bon).forEach(n=>this.bon[n].g.visible=false);
    if(!e.pl.some(p=>p.pose==='festa'))this.cf.count=0;this.camera();const H=e.humor;Object.assign(this.al,H==='noite'?{sol:.22,hemi:.4,abaj:1.7,pisca:1.25,env:.35}:H==='voto'?{sol:.8,hemi:.62,abaj:1.1,pisca:1,env:.7}:H==='breu'?{sol:.02,hemi:.16,abaj:0,pisca:0,env:.0}:H==='casa'?{sol:.36,hemi:.5,abaj:1,pisca:1.1,env:.74}:{sol:1,hemi:1,abaj:.75,pisca:1,env:1});
  }
  camera(){
    const e=this.e,N=e.pl.length,w=Math.max(4.6,N*1.72+.4),A=this.alvo,f=e.pl.findIndex(p=>p.foc),nf=e.pl.filter(p=>p.foc).length,tg=Math.tan(this.cam.fov*Math.PI/360),as=this.cam.aspect;
    const dist=(larg,min)=>Math.max(min,larg/(2*tg*as));
    if(e.tela==='cobra'){this.co.camera(A);return}if(e.tela==='casa'){this.ca.camera(A);return}
    if(e.tela==='lobby'){const d=dist(w+7.6,16.5);A.o.set(-d*.085,d*.225,-1);A.p.set(-d*.03,d*.23+1,d)}
    else if(e.tela==='painel'){const d=dist(w+3,27);A.o.set(0,3.7+d*.143,-1);A.p.set(0,4.4+d*.13,d)}
    else if(e.tela==='estante'){const d=dist(w+3.4,22.5);A.o.set(0,3.7+d*.112,-1);A.p.set(0,4.5+d*.1,d)}
    else if(nf===1){const x=this.sala.lugar(f,N),d=Math.max(13.4,dist(w+3,0)*.8);A.o.set(x*.6,d*.168+1,-1);A.p.set(x*.5,d*.16+1.6,d)}
    else{const d=dist(w+4.6,14.6);A.o.set(0,d*.2+1,-1);A.p.set(0,d*.2+1.3,d)}
  }
  proj(v){const q=v.clone().project(this.e&&this.po&&this.po.on?this.po.pr.cam:this.cam);return{x:(q.x+1)/2*this.w,y:(1-q.y)/2*this.h}}
  cabeca(n){if(this.po&&this.po.on){const v=this.po.cabeca(n);return v&&this.proj(v)}const b=this.bon[n];if(!b||!b.g.visible)return null;const p=b.g.position;return this.proj(new V3(p.x,p.y+2.15*b.g.scale.y+b.c.position.y,p.z))}
  atras(n){return this.po&&this.po.on&&this.po.atras?this.po.atras(n):0}
  pe(n){if(this.po&&this.po.on){const v=this.po.pe(n);return v&&this.proj(v)}const b=this.bon[n];if(!b)return null;if(b.pose!=='senta')return this.proj(new V3(b.g.position.x,-.1,b.g.position.z+.5));return this.proj(new V3(b.g.position.x,.72,.05))}
  quadro(t,dt,jogo){
    const e=this.e;if(!e)return;const T0=performance.now(),k=1-Math.exp(-dt*3.4);
    if(this.po&&this.po.on){const c=this.po.pr.cam;if(c.aspect!==this.w/this.h){c.aspect=this.w/this.h;c.updateProjectionMatrix()}this.po.quadro(t,dt,e.cap===undefined?-1:e.cap(),0,k=>this.aoCena&&this.aoCena(k));this.r.toneMappingExposure=this.po.exp;this.q.pinta(this.po.pr.c,c,{fixo:true,ch:'po'+this.modo+(this.po.cap||''),t:t/1000});return}
    const FX=this.fixo;this.sala.fixo=FX;if(this.corte||FX){this.p.copy(this.alvo.p);this.o.copy(this.alvo.o);this.corte=false}else{this.p.lerp(this.alvo.p,k);this.o.lerp(this.alvo.o,k)}
    const s=t/1000;this.cam.position.copy(this.p);const ar=e.tela==='cobra'||e.tela==='casa';if(!ar&&!FX){this.cam.position.x+=Math.sin(s*.19)*.35;this.cam.position.y+=Math.sin(s*.27)*.12}
    if(this.trem>0){this.trem=Math.max(0,this.trem-dt*2.4);const q=this.trem*this.trem*(ar?1.5:.4);if(FX){this.r.domElement.style.transform=this.trem>.02?'translate('+((Math.random()-.5)*q*14).toFixed(1)+'px,'+((Math.random()-.5)*q*14).toFixed(1)+'px)':''}else{this.cam.position.x+=(Math.random()-.5)*q;this.cam.position.y+=(Math.random()-.5)*q}}this.cam.lookAt(this.o);
    const kl=FX?1:1-Math.exp(-dt*(e.humor==='breu'?14:4));for(const c in this.luz)this.luz[c]+=(this.al[c]-this.luz[c])*kl;const L=this.luz;this.sol.intensity=2.7*L.sol;this.hemi.intensity=.95*L.hemi;this.contra.intensity=e.tela==='casa'&&e.humor==='casa'?1.5:.95*L.sol+.05;this.r.toneMappingExposure=(ar?.86:1.08)*(e.humor==='breu'?.1+.9*L.env:.35+.65*L.env);
    if(!ar&&this.cam.near!==1){this.cam.near=1;this.cam.updateProjectionMatrix()}this.c.background=this.ceu(e.natal,e.humor==='breu');if(!ar){this.sol.position.set(-6,11,9);this.sol.target.position.set(0,1,-1);const c=this.sol.shadow.camera,m=this.sala.w/2+5;if(c.right!==m){c.left=-m;c.right=m;c.top=9;c.bottom=-6;c.far=34;c.updateProjectionMatrix()}this.contra.position.set(6,6,-2);this.sala.anima(dt,s,L)
      {const te=this.te||(this.te=new Teatro());te.som=this.aoSusto;const L=Object.keys(this.bon).map(n=>({n:+n,b:this.bon[n]})).filter(q=>q.b.pl&&!q.b.cai);if(e.tenso){L.forEach(q=>{q.x=q.b.g.position.x*1.5;q.z=q.b.g.position.z});te.anda(L,dt,{foco:e.foco,medo:e.tenso>1});this.tn=true}else if(this.tn){this.tn=false;te.larga(L.map(q=>q.b))}}
      let fx=null;Object.keys(this.bon).forEach(n=>{const b=this.bon[n],p=b.pl;if(!p)return;const x=this.sala.lugar(b.idx,b.N),pe=p.pose||'senta',de=pe!=='senta'||p.foc,az=de?.9:-.72,ay=de?0:1.43;b.pose=pe==='senta'&&p.foc?'pe':pe;
        if(b.cai){b.vy-=24*dt;b.g.position.y+=b.vy*dt;b.g.position.x=x;b.g.position.z=-.72;if(b.g.position.y<1.43){b.g.position.y=1.43;b.cai=0;b.saltar(.35);if(this.aoCair)this.aoCair(+n)}b.pose='senta'}
        else{const q=1-Math.exp(-dt*7),dz=az-b.g.position.z;b.g.position.x+=(x-b.g.position.x)*q;b.g.position.z+=dz*q;b.g.position.y+=(ay-b.g.position.y)*q}
        const cr=p.foc?1.12:1;b.g.scale.setScalar(b.g.scale.x+(cr-b.g.scale.x)*k);b.g.rotation.y+=((-x*.035)-b.g.rotation.y)*k;b.anima(dt,t);b.c.visible=true;const op=p.on===false?.0:1;b.c.traverse(m=>{});b.g.position.y+=op?0:0;if(p.foc)fx=b.g.position});
      const um=e.pl.filter(p=>p.foc).length===1;this.foco.intensity+=((um&&fx?85:0)-this.foco.intensity)*(FX?1:k);if(fx){const X=FX?this.sala.lugar(e.pl.findIndex(p=>p.foc),e.pl.length):fx.x;this.foco.position.set(X*.8,12.5,8);this.foco.target.position.set(X,1,FX?.9:fx.z)}
    }else{this.foco.intensity=0;const a=e.tela==='cobra'?this.co:this.ca;a.quadro(t,dt,jogo,this)}
    if(this.cf.count){const o=this.ob||(this.ob=new T.Object3D());let v=0;this.cfd.forEach((q,i)=>{q.y-=q.v*dt;q.r+=q.g*dt;o.position.set(q.x+Math.sin(q.r)*.3,q.y,q.z);o.rotation.set(q.r,q.r*.7,0);o.updateMatrix();this.cf.setMatrixAt(i,o.matrix);if(q.y>-1)v++});this.cf.instanceMatrix.needsUpdate=true;if(!v)this.cf.count=0}
    const px=e.tela==='casa'&&this.ca.px;if(!px&&this.ca&&this.ca.px===undefined)this.ca.px=null;if(e.tela!=='casa'&&this.ca&&this.ca.px){this.ca.px=null;if(this.aoRua)this.aoRua(false)}if(px){this.r.toneMappingExposure=1;this.q.pinta(px.c,px.cam,{fixo:false})}else this.q.pinta(this.c,this.cam,{fixo:true,t:s,luz:e.tela==='casa'&&this.ca.escA?0:L.pisca,ch:e.tela+e.natal+e.humor+(ar?'':e.pl.length+'f'+e.pl.findIndex(p=>p.foc)+e.pl.filter(p=>p.foc).length)+(e.tela==='casa'?this.ca.chv:'')});
  }
}
export {Boneco,T,Olho,Golpe};
export {GELOU};export const DUR_GOLPE=DUR;
