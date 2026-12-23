import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Boneco,M,COR} from './boneco.js';
import {vira} from './teatro.js';
import {Golpe} from './golpe.js';
import {cx,cil,esf,presente,tela,brilho} from './cena.js';
import {Casa3,X,Z,ESC} from './casa.js';
/* ===== O jogo na mão: câmera própria, e só se vê o que o personagem enxerga ===== */
const TINTA=new T.MeshBasicMaterial({color:0x140d1c,side:T.BackSide});TINTA.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*.055;')};
/* contorno escuro em volta do personagem, estilo desenho */
const contorna=b=>{const L=[];b.c.traverse(m=>{if(!m.isMesh||m.material.transparent||!m.geometry.attributes.normal)return;m.geometry.computeBoundingSphere();const w=new T.Vector3();m.getWorldScale(w);if(m.geometry.boundingSphere.radius*w.x/1.55>.24)L.push(m)});L.forEach(m=>{const o=new T.Mesh(m.geometry,TINTA);o.castShadow=false;m.add(o)})};
/* objetos chutáveis */
const esfera=(r,map,o={})=>new T.Mesh(new T.SphereGeometry(r,28,20),new T.MeshStandardMaterial(Object.assign({map,roughness:.45,envMapIntensity:.7},o)));
const futebol=()=>{const f=(1+Math.sqrt(5))/2,L=[];for(const a of [-1,1])for(const b of [-f,f])L.push([0,a,b,1],[a,b,0,1],[b,0,a,1]);for(const a of [-1,1])for(const b of [-1,1])for(const c of [-1,1])L.push([a,b,c,0]);for(const a of [-1/f,1/f])for(const b of [-f,f])L.push([0,b,a,0],[b,a,0,0],[a,0,b,0]);L.forEach(p=>{const n=Math.hypot(p[0],p[1],p[2]);p[0]/=n;p[1]/=n;p[2]/=n});
  return tela(384,192,(q,W,H)=>{const d=q.createImageData(W,H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=(x+.5)/W*TAU,v=(y+.5)/H*Math.PI,a=-Math.cos(u)*Math.sin(v),b=Math.cos(v),c=Math.sin(u)*Math.sin(v);let m=-9,m2=-9,t=0;for(const p of L){const k=a*p[0]+b*p[1]+c*p[2]-(p[3]?.012:0);if(k>m){m2=m;m=k;t=p[3]}else if(k>m2)m2=k}const e=m-m2<.014,i=(y*W+x)*4,g=e?70:t?24:248;d.data[i]=g;d.data[i+1]=g;d.data[i+2]=g+(t?6:0);d.data[i+3]=255}q.putImageData(d,0,0)})};
const FAZ={
  bola:r=>esfera(r,futebol()),
  praia:r=>esfera(r,tela(384,192,(q,W,H)=>{['#e0263b','#fff','#ffc93c','#fff','#2f86ff','#fff'].forEach((k,i)=>{q.fillStyle=k;q.fillRect(i*W/6,0,W/6+1,H)});q.fillStyle='#fff';q.fillRect(0,0,W,11);q.fillRect(0,H-11,W,11)}),{roughness:.25}),
  basquete:r=>esfera(r,tela(384,192,(q,W,H)=>{q.fillStyle='#e2752a';q.fillRect(0,0,W,H);for(let i=0;i<900;i++){q.fillStyle='rgba(90,30,5,.18)';q.fillRect(i*97%W,i*53%H,2,2)}q.strokeStyle='#2a1710';q.lineWidth=5;[0,W/4,W/2,W*.75,W].forEach(x=>{q.beginPath();q.moveTo(x,0);q.lineTo(x,H);q.stroke()});q.beginPath();q.moveTo(0,H/2);q.lineTo(W,H/2);q.stroke()}),{roughness:.8}),
  enfeite:r=>{const g=new T.Group();g.add(esf(r*.94,M(0xd8182c,{roughness:.12,metalness:.35,envMapIntensity:1.3}),0,0,0,26));const a=new T.Mesh(new T.TorusGeometry(r*.93,.07,8,36),M(0xffc93c,{roughness:.2,metalness:.5}));a.rotation.x=Math.PI/2;g.add(a,cil(.17,.17,.2,M(0xffc93c,{roughness:.2,metalness:.5}),0,r*.98,0,14));return g},
  presente:r=>{const g=presente(r*1.75,r*1.6,0x2f86ff,0xffc93c),q=new T.Group();g.position.y=-r;q.add(g);return q},
  pato:r=>{const g=new T.Group(),a=M(0xffcf33,{roughness:.3}),b=M(0x14100e,{roughness:.2});const c=esf(r,a,0,-r*.2,0,22);c.scale.set(.95,.8,1.15);g.add(c,esf(r*.62,a,0,r*.72,r*.42,20),esf(.07,b,-.18,r*.9,r*.95,8),esf(.07,b,.18,r*.9,r*.95,8));const p=esf(r*.27,M(0xff7a2a,{roughness:.4}),0,r*.66,r*1.05,12);p.scale.set(1.15,.45,1);const t=esf(r*.3,a,0,.05,-r*1.05,12);t.scale.set(1,.7,1.3);g.add(p,t);return g}};
const RODA={bola:1,praia:1,basquete:1,enfeite:1};
const NR=256,TAU=Math.PI*2;
export class Olho{
  constructor(cv,D,natal){
    const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.02;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
    this.cv=cv;this.D=D;const c=this.c=new T.Scene();c.background=new T.Color(0x070a18);const p=new T.PMREMGenerator(r);c.environment=p.fromScene(new RoomEnvironment(),.04).texture;p.dispose();
    this.cam=new T.PerspectiveCamera(36,1,2,120);const s=this.sol=new T.DirectionalLight(0xffe6c4,1.25);s.position.set(-26,52,26);s.castShadow=true;s.shadow.mapSize.set(2048,2048);s.shadow.normalBias=.03;s.shadow.bias=-.0004;Object.assign(s.shadow.camera,{left:-44,right:44,top:43,bottom:-43,far:160});this.contra=new T.DirectionalLight(0x9ec5ff,1.2);this.contra.position.set(20,24,-18);this.hemi=new T.HemisphereLight(0xfff4e2,0x9c6a48,.62);c.add(s,s.target,this.contra,this.hemi);
    const d=this.dados=new Uint8Array(NR*4);this.tx=new T.DataTexture(d,NR,1,T.RGBAFormat);this.tx.wrapS=T.RepeatWrapping;this.tx.magFilter=this.tx.minFilter=T.LinearFilter;this.U={vpP:{value:new T.Vector2()},vpR:{value:12},vpT:{value:this.tx},vpE:{value:1}};
    const ca=this.ca=new Casa3();ca.tema(natal,D.SALAS,D.PAREDES,D.POSTOS);c.add(ca.g);ca.fr.visible=true;const vistos={};
    ca.cen.traverse(m=>{if(m.isMesh&&!Array.isArray(m.material)){const k=m.material.uuid;if(!vistos[k])vistos[k]=this.olha(m.material.clone());const v=vistos[k];if(ca.poca.includes(m))m.material=this.olha(m.material.clone());else m.material=v}});if(ca.na){ca.na.pi().forEach(q=>{const v=vistos[q[0].uuid];if(v)q[0]=v});ca.cen.traverse(m=>{if(m.isPoints)m.visible=false});ca.na.jardim.visible=false}
    this.brs=[];ca.cen.traverse(m=>{if(m.isSprite){m.material=m.material.clone();const w=new T.Vector3();m.getWorldPosition(w);this.brs.push([m,w,m.material.opacity])}});ca.fogo=[];ca.cen.traverse(m=>{if(m.isMesh&&m.geometry.type==='ConeGeometry'&&m.material.isMeshBasicMaterial&&!ca.inc.children.includes(m))ca.fogo.push(m)});
    /* portas que descem */
    this.pt=D.PORTAS.map(q=>{const g=new T.Group(),dp=q[3]>q[2],w=(dp?q[3]:q[2])*ESC,m=this.olha(new T.MeshStandardMaterial({color:0xd8402f,roughness:.45})),n=this.olha(new T.MeshStandardMaterial({color:0xffc93c,roughness:.4}));g.add(cx(w,2.5,.55,m,0,1.25,0,.1));for(let i=0;i<4;i++){const f=cx(.34,2.3,.6,n,-w/2+.6+i*(w-1.2)/3,1.25,0,.05);f.rotation.z=.35;g.add(f)}g.position.set(X(q[0]+q[2]/2),-3,Z(q[1]+q[3]/2));if(dp)g.rotation.y=Math.PI/2;c.add(g);return g});
    const sm=new T.MeshBasicMaterial({map:brilho(),color:0,transparent:true,opacity:.62,depthWrite:false});this.sombra=()=>{const e=new T.Mesh(new T.PlaneGeometry(3.2,2.5),sm);e.rotation.x=-Math.PI/2;e.position.y=.14;return e};
    ca.pts.forEach(p=>p.visible=false);/* brilho suave no chão, no lugar de marcadores */this.gl=D.POSTOS.map(o=>{const m=new T.Mesh(new T.PlaneGeometry(5.4,4.6),new T.MeshBasicMaterial({map:brilho(),color:0xffb400,transparent:true,opacity:0,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.set(X(o[0]),.17,Z(o[1])-.5);c.add(m);return m});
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
    if(!this.tam())return;if(this.at){const g=this.gp;if(this.g0<0){this.g0++;this.g1=t}const f=g.quadro(t,dt,this.w/this.h,this.toca,(t-this.g1)/1000);this.r.shadowMap.needsUpdate=true;this.r.render(g.c,g.cam);if(f)this.para();return}const s=t/1000,ca=this.ca,ex=X(E.eu.x),ez=Z(E.eu.y),fan=E.eu.fan;
    this.R+=((fan?60:E.R)-this.R)*Math.min(1,dt*(E.apag?5:2.5));this.U.vpR.value=this.R;this.U.vpP.value.set(ex,ez);this.U.vpE.value=E.apag?.35:1;if(fan){if(!this.lim){for(let i=0;i<NR*4;i++)this.dados[i]=255;this.tx.needsUpdate=true;this.lim=true}}else{this.lim=false;this.raios(ex,ez,E.W)}
    const poe=(n,x,z,dx,dy,b0,look,fn,liso)=>{const b=this.boneco(n,look,fn),v=Math.hypot(dx,dy);if(b.novo||Math.hypot(b.g.position.x-x,b.g.position.z-z)>7){b.g.position.set(x,0,z);b.novo=false}else{const k=liso?1:1-Math.exp(-dt*12);b.g.position.x+=(x-b.g.position.x)*k;b.g.position.z+=(z-b.g.position.z)*k}b.vel=b0?0:v;if(v>.1)b.dir=Math.atan2(dx,dy);else b.dir*=1-Math.min(1,dt*3);let dg=(((b.dir||0)-b.g.rotation.y+Math.PI)%TAU+TAU)%TAU-Math.PI;b.g.rotation.y+=dg*(1-Math.exp(-dt*12));b.g.position.y=fn?.5+Math.sin(s*2.4+n)*.18:0;b.pose='pe';const hu=E.hum&&E.hum[n];if(hu&&!fn){b.humor=hu.h;if(hu.a)vira(b,X(hu.a[0])-b.g.position.x,Z(hu.a[1])-b.g.position.z);else if(hu.h==='inocente'){b.mira=(n%2?.5:-.5);b.miraY=.06}else b.mira=null;if(hu.pula)b.saltar(.8)}else{b.humor='neutro';b.mira=null}b.anima(dt,t);b.c.rotation.z=b0?Math.sin(s*11)*.05:0;b.uso=t;b.oc=b0};
    poe(-9,ex,ez,E.eu.dx,E.eu.dy,E.eu.b,E.look,fan,true);Object.keys(E.out).forEach(n=>{const o=E.out[n];if(o.look)poe(+n,X(o.x),Z(o.y),o.dx,o.dy,o.b,o.look,o.fan)});
    Object.keys(this.b).forEach(n=>{const b=this.b[n];if(b.uso!==t){this.c.remove(b.g);delete this.b[n]}});
    const vi={};E.est.forEach(e=>{vi[e[0]]=1;if(!this.est[e[0]]){const q=ca.gelo.clone();q.visible=true;const b=new Boneco(e[3]);b.g.scale.setScalar(1.45);b.pose='triste';b.pisca=1e9;b.ja=true;b.humor='susto';b.anima(.01,0);b.br.forEach((a,i)=>a.rotation.z=(i?1:-1)*2.2);b.c.traverse(m=>{if(m.isMesh){m.castShadow=false;m.material=m.material.clone();if(m.material.color)m.material.color.lerp(new T.Color(0x9fdcff),.42)}});q.add(b.g);q.position.set(X(e[1]),0,Z(e[2]));this.c.add(q);this.est[e[0]]=q}});Object.keys(this.est).forEach(n=>{if(!vi[n]){this.c.remove(this.est[n]);delete this.est[n]}});
    this.pt.forEach((p,i)=>{p.position.y+=((E.portas[i]?0:-3.2)-p.position.y)*Math.min(1,dt*11)});
    this.coisas(E.obj||[],t,dt);
    /* casa viva */
    const ap=E.apag?0:1;this.brs.forEach((b,i)=>{const d=Math.hypot(b[1].x-ex,b[1].z-ez),v=fan||d<this.R-1.5?1:0,m=b[0];const al=m.parent===ca.inc?(E.fogo?.7:0):m===ca.qlz?(E.apag?.6+Math.sin(s*9)*.35:0):(m.userData.f?.3+.5*(.5+.5*Math.sin(s*2.6+m.userData.f)):b[2]*.8)*ap;m.material.opacity+=(al*v-m.material.opacity)*Math.min(1,dt*8)});
    ca.fogo.forEach((f,i)=>f.scale.set(1,.85+Math.sin(s*11+i*2)*.25,1));ca.poca.forEach(m=>m.material.opacity=ap*m.userData.o*.9);ca.lus.forEach((l,i)=>{l.visible=false});ca.inc.visible=!!E.fogo;if(E.fogo)ca.inc.children.forEach((f,i)=>{if(f.isMesh)f.scale.set(1+Math.sin(s*8+i)*.15,.85+Math.sin(s*13+i*1.7)*.35,1)});ca.anim.forEach((o,i)=>o.position.y=o.userData.y+Math.sin(s*1.8+i)*.14);if(ca.nev)ca.nev.visible=false;if(ca.na)ca.na.pisca(s,!!E.apag);ca.qan.visible=false;const qq=1+Math.sin(s*6)*.12;ca.qan.scale.set(qq,qq,1);
    this.gl.forEach((m,i)=>{const o=this.D.POSTOS[i],q=E.quer[i]&&Math.hypot(X(o[0])-ex,Z(o[1])-ez)<this.R?.78+Math.sin(s*3.2+i)*.2:0;m.material.opacity+=(q-m.material.opacity)*Math.min(1,dt*7);m.visible=m.material.opacity>.02});ca.fg.anima(dt);
    this.sol.intensity=E.apag?.12:1.25;this.hemi.intensity=E.apag?.75:.62;this.contra.intensity=E.apag?.5:1.2;
    const rt=this.cam.aspect<1,al=rt?27:19,k=1-Math.exp(-dt*9);if(!this.ini||Math.hypot(this.pz.x-ex,this.pz.z-ez)>9){this.pz.set(ex,0,ez);this.ini=true}this.pz.x+=(ex-this.pz.x)*k;this.pz.z+=(ez-this.pz.z)*k;this.cam.position.set(this.pz.x,al,this.pz.z+al*.8+(rt?1.6:.6));this.cam.lookAt(this.pz.x,0,this.pz.z+(rt?1.6:.6));
    this.r.render(this.c,this.cam);if(dt>0){this.ms+=(dt*1000-this.ms)*.04;if(++this.nq>70&&!window.SEM_AJUSTE){this.nq=0;if(this.ms>26&&this.q>.45){this.q-=.15;this.ms=18}else if(this.ms>85)this.fraco=true}}
  }
  /* bola rola de verdade; presente e pato só deslizam e giram */
  coisas(L,t,dt){const O=this.ob||(this.ob={}),vi={};L.forEach(o=>{vi[o.i]=1;let m=O[o.i];if(!m){m=O[o.i]=new T.Group();m.c=FAZ[o.tp](o.r);m.add(m.c);m.c.traverse(k=>{if(k.isMesh){k.material=this.olha(k.material.clone());k.castShadow=false}});m.updateMatrixWorld(true);contorna({c:m.c});m.som=this.sombra();m.som.scale.setScalar(o.r*.75);m.add(m.som);m.ex=new T.Vector3();this.c.add(m);m.position.set(X(o.x),0,Z(o.y))}
      const x=X(o.x),z=Z(o.y),dx=x-m.position.x,dz=z-m.position.z,d=Math.hypot(dx,dz);m.position.x=x;m.position.z=z;m.c.position.y=o.r+.1+o.h;m.som.material.opacity=.62;m.som.scale.setScalar(o.r*.75*Math.max(.5,1-o.h*.12));if(d>.0005&&d<4){if(RODA[o.tp]){m.ex.set(dz/d,0,-dx/d);m.c.rotateOnWorldAxis(m.ex,d/o.r)}else{m.c.rotation.y+=d*.55*(o.i%2?1:-1);m.c.rotation.z=Math.sin(t*.02)*Math.min(.3,d*1.2)}}else if(!RODA[o.tp])m.c.rotation.z*=.85});
    Object.keys(O).forEach(i=>{if(!vi[i]){this.c.remove(O[i]);delete O[i]}})}
  /* a cena do golpe toma a tela inteira */
  golpe(k,v,c){if(!this.gp){this.gp=new Golpe(this.c.environment)}this.gp.poe(k,v,c,false);this.g0=-2;this.at=true}
  para(){if(!this.at)return;this.at=false;this.ini=false;this.quadroLimpo=true;this.r.shadowMap.needsUpdate=true}
  ponto(x,y){const v=this.v3.set(X(x),.8,Z(y)).project(this.cam);return v.z>1?null:[(v.x+1)/2*this.w,(1-v.y)/2*this.h]}
  tela(n){const b=this.b[n];if(!b)return null;const v=this.v3.set(b.g.position.x,3.75+b.g.position.y,b.g.position.z).project(this.cam);return[(v.x+1)/2*this.w,(1-v.y)/2*this.h]}
  feito(i){const o=this.ca.pts[i];if(o)this.ca.fg.solta(o.position.x,2,o.position.z,[0xffcb35,0xffffff,0x3ddc84],22,7,1.4)}
  fim(){this.r.dispose();if(this.r.forceContextLoss)this.r.forceContextLoss()}
}
