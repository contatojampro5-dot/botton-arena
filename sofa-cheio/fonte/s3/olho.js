import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Boneco,M,COR} from './boneco.js';
import {cx,brilho} from './cena.js';
import {Casa3,X,Z} from './casa.js';
/* ===== O jogo na mão: câmera própria, e só se vê o que o personagem enxerga ===== */
const TINTA=new T.MeshBasicMaterial({color:0x140d1c,side:T.BackSide});TINTA.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*.055;')};
/* contorno escuro em volta do personagem, estilo desenho */
const contorna=b=>{const L=[];b.c.traverse(m=>{if(!m.isMesh||m.material.transparent||!m.geometry.attributes.normal)return;m.geometry.computeBoundingSphere();const w=new T.Vector3();m.getWorldScale(w);if(m.geometry.boundingSphere.radius*w.x/1.55>.24)L.push(m)});L.forEach(m=>{const o=new T.Mesh(m.geometry,TINTA);o.castShadow=false;m.add(o)})};
const NR=256,TAU=Math.PI*2;
export class Olho{
  constructor(cv,D,natal){
    const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.02;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
    this.cv=cv;this.D=D;const c=this.c=new T.Scene();c.background=new T.Color(0x070a18);const p=new T.PMREMGenerator(r);c.environment=p.fromScene(new RoomEnvironment(),.04).texture;p.dispose();
    this.cam=new T.PerspectiveCamera(36,1,2,120);const s=this.sol=new T.DirectionalLight(0xffe6c4,1.25);s.position.set(-22,44,22);s.castShadow=true;s.shadow.mapSize.set(2048,2048);s.shadow.normalBias=.03;s.shadow.bias=-.0004;Object.assign(s.shadow.camera,{left:-37,right:37,top:36,bottom:-36,far:130});this.contra=new T.DirectionalLight(0x9ec5ff,1.2);this.contra.position.set(20,24,-18);this.hemi=new T.HemisphereLight(0xfff4e2,0x9c6a48,.62);c.add(s,s.target,this.contra,this.hemi);
    const d=this.dados=new Uint8Array(NR*4);this.tx=new T.DataTexture(d,NR,1,T.RGBAFormat);this.tx.wrapS=T.RepeatWrapping;this.tx.magFilter=this.tx.minFilter=T.LinearFilter;this.U={vpP:{value:new T.Vector2()},vpR:{value:12},vpT:{value:this.tx},vpE:{value:1}};
    const ca=this.ca=new Casa3();ca.tema(natal,D.SALAS,D.PAREDES,D.POSTOS);c.add(ca.g);ca.fr.visible=true;const vistos={};
    ca.cen.traverse(m=>{if(m.isMesh&&!Array.isArray(m.material)){const k=m.material.uuid;if(!vistos[k])vistos[k]=this.olha(m.material.clone());const v=vistos[k];if(ca.poca.includes(m))m.material=this.olha(m.material.clone());else m.material=v}});if(ca.na){ca.na.pi().forEach(q=>{const v=vistos[q[0].uuid];if(v)q[0]=v});ca.cen.traverse(m=>{if(m.isPoints)m.visible=false});ca.na.jardim.visible=false}
    this.brs=[];ca.cen.traverse(m=>{if(m.isSprite){m.material=m.material.clone();const w=new T.Vector3();m.getWorldPosition(w);this.brs.push([m,w,m.material.opacity])}});ca.fogo=[];ca.cen.traverse(m=>{if(m.isMesh&&m.geometry.type==='ConeGeometry'&&m.material.isMeshBasicMaterial&&!ca.inc.children.includes(m))ca.fogo.push(m)});
    /* portas que descem */
    this.pt=D.PORTAS.map(q=>{const g=new T.Group(),dp=q[3]>q[2],w=dp?q[3]:q[2],m=this.olha(new T.MeshStandardMaterial({color:0xd8402f,roughness:.45})),n=this.olha(new T.MeshStandardMaterial({color:0xffc93c,roughness:.4}));g.add(cx(w,2.5,.55,m,0,1.25,0,.1));for(let i=0;i<4;i++){const f=cx(.34,2.3,.6,n,-w/2+.6+i*(w-1.2)/3,1.25,0,.05);f.rotation.z=.35;g.add(f)}g.position.set(X(q[0]+q[2]/2),-3,Z(q[1]+q[3]/2));if(dp)g.rotation.y=Math.PI/2;c.add(g);return g});
    const sm=new T.MeshBasicMaterial({map:brilho(),color:0,transparent:true,opacity:.62,depthWrite:false});this.sombra=()=>{const e=new T.Mesh(new T.PlaneGeometry(3.2,2.5),sm);e.rotation.x=-Math.PI/2;e.position.y=.14;return e};
    this.b={};this.est={};this.q=1;this.ms=16;this.nq=0;this.pz=new T.Vector3(0,0,0);this.v3=new T.Vector3();this.R=12;this.esc=0;r.shadowMap.needsUpdate=true;this.uns=[];
  }
  olha(m){
    const U=this.U;m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vVp;').replace('#include <project_vertex>','#include <project_vertex>\nvec4 vpw=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nvpw=instanceMatrix*vpw;\n#endif\nvVp=(modelMatrix*vpw).xyz;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vVp;uniform vec2 vpP;uniform float vpR;uniform sampler2D vpT;uniform float vpE;').replace('#include <dithering_fragment>','#include <dithering_fragment>\n{vec2 vd=vVp.xz-vpP;float vl=length(vd);float va=atan(vd.y,vd.x)/6.2831853+.5;float vm=texture2D(vpT,vec2(va,.5)).r*24.;float vv=(1.-smoothstep(vm+.85,vm+1.5,vl))*(1.-smoothstep(vpR-2.6,vpR,vl));gl_FragColor.rgb=mix(gl_FragColor.rgb*vec3(.11,.13,.22)*vpE,gl_FragColor.rgb,vv);}')};
    m.customProgramCacheKey=()=>'olho';return m;
  }
  raios(px,pz,W){const d=this.dados;for(let i=0;i<NR;i++){const a=((i+.5)/NR-.5)*TAU,dx=Math.cos(a),dz=Math.sin(a);let m=24;for(const w of W){const t1=(w[0]-px)/dx,t2=(w[2]-px)/dx,t3=(w[1]-pz)/dz,t4=(w[3]-pz)/dz,a0=Math.max(Math.min(t1,t2),Math.min(t3,t4)),a1=Math.min(Math.max(t1,t2),Math.max(t3,t4));if(a1>=Math.max(0,a0)&&a0<m&&a0>0)m=a0}d[i*4]=Math.min(255,m/24*255)}this.tx.needsUpdate=true}
  tam(){const w=this.cv.clientWidth,h=this.cv.clientHeight;if(!w||!h)return false;const p=Math.min(2,window.devicePixelRatio||1)*this.q;if(this.w!==w||this.h!==h||this.p!==p){this.w=w;this.h=h;this.p=p;this.r.setPixelRatio(p);this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}return true}
  boneco(n,look,fan){let b=this.b[n];if(!b){b=this.b[n]=new Boneco(look);b.som=this.sombra();b.g.add(b.som);b.g.scale.setScalar(1.55);this.c.add(b.g);b.novo=true}const k=look.join()+fan;if(b.kk!==k){b.kk=k;b.k='';b.vestir(look,false,false);b.c.traverse(m=>{if(m.isMesh){m.castShadow=false;if(fan){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.42}}});b.som.visible=!fan;if(!fan){b.g.updateMatrixWorld(true);contorna(b)}}return b}
  /* E: {eu,look,out:{n:{x,y,dx,dy,b,fan,look}},est:[[n,x,y,look]],R,portas,apag,fogo,quer,W} */
  quadro(t,dt,E){
    if(!this.tam())return;const s=t/1000,ca=this.ca,ex=X(E.eu.x),ez=Z(E.eu.y),fan=E.eu.fan;
    this.R+=((fan?60:E.R)-this.R)*Math.min(1,dt*(E.apag?5:2.5));this.U.vpR.value=this.R;this.U.vpP.value.set(ex,ez);this.U.vpE.value=E.apag?.35:1;if(fan){if(!this.lim){for(let i=0;i<NR*4;i++)this.dados[i]=255;this.tx.needsUpdate=true;this.lim=true}}else{this.lim=false;this.raios(ex,ez,E.W)}
    const poe=(n,x,z,dx,dy,b0,look,fn,liso)=>{const b=this.boneco(n,look,fn),v=Math.hypot(dx,dy);if(b.novo||Math.hypot(b.g.position.x-x,b.g.position.z-z)>7){b.g.position.set(x,0,z);b.novo=false}else{const k=liso?1:1-Math.exp(-dt*12);b.g.position.x+=(x-b.g.position.x)*k;b.g.position.z+=(z-b.g.position.z)*k}b.vel=b0?0:v;if(v>.1)b.dir=Math.atan2(dx,dy);else b.dir*=1-Math.min(1,dt*3);let dg=(((b.dir||0)-b.g.rotation.y+Math.PI)%TAU+TAU)%TAU-Math.PI;b.g.rotation.y+=dg*(1-Math.exp(-dt*12));b.g.position.y=fn?.5+Math.sin(s*2.4+n)*.18:0;b.pose='pe';b.anima(dt,t);b.c.rotation.z=b0?Math.sin(s*11)*.05:0;b.uso=t;b.oc=b0};
    poe(-9,ex,ez,E.eu.dx,E.eu.dy,E.eu.b,E.look,fan,true);Object.keys(E.out).forEach(n=>{const o=E.out[n];if(o.look)poe(+n,X(o.x),Z(o.y),o.dx,o.dy,o.b,o.look,o.fan)});
    Object.keys(this.b).forEach(n=>{const b=this.b[n];if(b.uso!==t){this.c.remove(b.g);delete this.b[n]}});
    const vi={};E.est.forEach(e=>{vi[e[0]]=1;if(!this.est[e[0]]){const q=ca.gelo.clone();q.visible=true;const b=new Boneco(e[3]);b.g.scale.setScalar(1.45);b.pose='triste';b.pisca=1e9;b.anima(.01,0);b.br.forEach((a,i)=>a.rotation.z=(i?1:-1)*2.2);b.c.traverse(m=>{if(m.isMesh){m.castShadow=false;m.material=m.material.clone();if(m.material.color)m.material.color.lerp(new T.Color(0x9fdcff),.42)}});q.add(b.g);q.position.set(X(e[1]),0,Z(e[2]));this.c.add(q);this.est[e[0]]=q}});Object.keys(this.est).forEach(n=>{if(!vi[n]){this.c.remove(this.est[n]);delete this.est[n]}});
    this.pt.forEach((p,i)=>{p.position.y+=((E.portas[i]?0:-3.2)-p.position.y)*Math.min(1,dt*11)});
    /* casa viva */
    const ap=E.apag?0:1;this.brs.forEach((b,i)=>{const d=Math.hypot(b[1].x-ex,b[1].z-ez),v=fan||d<this.R-1.5?1:0,m=b[0];const al=m.parent===ca.inc?(E.fogo?.7:0):m===ca.qlz?(E.apag?.6+Math.sin(s*9)*.35:0):(m.userData.f?.3+.5*(.5+.5*Math.sin(s*2.6+m.userData.f)):b[2]*.8)*ap;m.material.opacity+=(al*v-m.material.opacity)*Math.min(1,dt*8)});
    ca.fogo.forEach((f,i)=>f.scale.set(1,.85+Math.sin(s*11+i*2)*.25,1));ca.poca.forEach(m=>m.material.opacity=ap*m.userData.o*.9);ca.lus.forEach((l,i)=>{l.visible=false});ca.inc.visible=!!E.fogo;if(E.fogo)ca.inc.children.forEach((f,i)=>{if(f.isMesh)f.scale.set(1+Math.sin(s*8+i)*.15,.85+Math.sin(s*13+i*1.7)*.35,1)});ca.anim.forEach((o,i)=>o.position.y=o.userData.y+Math.sin(s*1.8+i)*.14);if(ca.nev)ca.nev.visible=false;if(ca.na)ca.na.pisca(s,!!E.apag);ca.qan.visible=!!E.apag;const qq=1+Math.sin(s*6)*.12;ca.qan.scale.set(qq,qq,1);
    ca.pts.forEach((p,i)=>{p.visible=!!E.quer[i];if(!p.visible)return;p.e.position.y=3.9+Math.sin(s*3+i)*.22;p.e.rotation.set(-.6,0,Math.sin(s*3+i)*.12);const q=1+Math.sin(s*3+i)*.07;p.a.scale.set(q,q,1)});ca.fg.anima(dt);
    this.sol.intensity=E.apag?.12:1.25;this.hemi.intensity=E.apag?.75:.62;this.contra.intensity=E.apag?.5:1.2;
    const rt=this.cam.aspect<1,al=rt?27:19,k=1-Math.exp(-dt*9);if(!this.ini||Math.hypot(this.pz.x-ex,this.pz.z-ez)>9){this.pz.set(ex,0,ez);this.ini=true}this.pz.x+=(ex-this.pz.x)*k;this.pz.z+=(ez-this.pz.z)*k;this.cam.position.set(this.pz.x,al,this.pz.z+al*.8+(rt?1.6:.6));this.cam.lookAt(this.pz.x,0,this.pz.z+(rt?1.6:.6));
    this.r.render(this.c,this.cam);if(dt>0){this.ms+=(dt*1000-this.ms)*.04;if(++this.nq>70&&!window.SEM_AJUSTE){this.nq=0;if(this.ms>26&&this.q>.45){this.q-=.15;this.ms=18}else if(this.ms>85)this.fraco=true}}
  }
  tela(n){const b=this.b[n];if(!b)return null;const v=this.v3.set(b.g.position.x,3.75+b.g.position.y,b.g.position.z).project(this.cam);return[(v.x+1)/2*this.w,(1-v.y)/2*this.h]}
  feito(i){const o=this.ca.pts[i];if(o)this.ca.fg.solta(o.position.x,2,o.position.z,[0xffcb35,0xffffff,0x3ddc84],22,7,1.4)}
  fim(){this.r.dispose();if(this.r.forceContextLoss)this.r.forceContextLoss()}
}
