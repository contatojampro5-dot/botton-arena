import * as T from 'three';
import {Boneco,M,COR} from './boneco.js';
import {vivo} from './regente.js';
import {FINO,cil,esf,cx,arvore,tela,floco,brilho} from './cena.js';
const O=new T.Object3D(),K=new T.Color();
/* faíscas compartilhadas */
export class Fagulha{
  constructor(n=260){this.n=n;this.m=new T.InstancedMesh(new T.IcosahedronGeometry(.2,1),new T.MeshStandardMaterial({roughness:.4,emissive:0xffffff,emissiveIntensity:.12}),n);this.m.frustumCulled=false;this.m.userData.vivo=1;this.m.visible=false;this.q=0;this.p=[];for(let i=0;i<n;i++){this.p.push({v:0});this.m.setColorAt(i,K.set(0xffffff))}this.i=0}
  solta(x,y,z,cor,q,f=5,t=1){this.q=1;for(let k=0;k<q;k++){const p=this.p[this.i],a=Math.random()*6.283,u=Math.random();this.m.setColorAt(this.i,K.set(Array.isArray(cor)?cor[k%cor.length]:cor));Object.assign(p,{x,y,z,vx:Math.cos(a)*f*u,vz:Math.sin(a)*f*u,vy:f*(.5+Math.random()*.7),v:1,d:1.1+Math.random(),t:t*(.6+Math.random()*.8)});this.i=(this.i+1)%this.n}this.m.instanceColor.needsUpdate=true}
  anima(dt){this.m.visible=!!this.q;if(!this.q)return;this.q=0;this.p.forEach((p,i)=>{if(p.v>0){this.q=1;p.v-=dt*p.d;p.vy-=16*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.1){p.y=.1;p.vy*=-.4}O.position.set(p.x,p.y,p.z);O.scale.setScalar(Math.max(0,p.v)*p.t);O.rotation.set(p.v*5,p.v*7,0)}else{O.scale.setScalar(0);O.position.set(0,-9,0)}O.updateMatrix();this.m.setMatrixAt(i,O.matrix)});this.m.instanceMatrix.needsUpdate=true;O.rotation.set(0,0,0)}
}
export class Cobra3{
  constructor(){
    this.g=new T.Group();this.h={};this.CW=62;this.CH=34;this.bola=new T.InstancedMesh(new T.SphereGeometry(1,18,12),new T.MeshStandardMaterial({roughness:.34,envMapIntensity:.7}),760);this.bola.frustumCulled=false;this.bola.castShadow=true;this.bola.setColorAt(0,K.set(0));this.g.add(this.bola);
    this.com=new T.InstancedMesh(new T.SphereGeometry(1,16,12),new T.MeshStandardMaterial({roughness:.16,metalness:.15,envMapIntensity:1.2}),90);this.com.frustumCulled=false;this.com.castShadow=true;this.com.setColorAt(0,K.set(0));this.g.add(this.com);
    this.cab=new T.InstancedMesh(new T.CylinderGeometry(.07,.07,.5,6),M(0xd9a441,{metalness:.5,roughness:.3}),90);this.cab.frustumCulled=false;this.g.add(this.cab);
    const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.5:1.05;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const eg=new T.ExtrudeGeometry(s,{depth:.25,bevelEnabled:true,bevelSize:.1,bevelThickness:.12,bevelSegments:2});eg.center();this.est=new T.InstancedMesh(eg,new T.MeshStandardMaterial({color:0xffcb35,emissive:0xff9d00,emissiveIntensity:.55,roughness:.25,metalness:.3}),16);this.est.frustumCulled=false;this.est.castShadow=true;this.g.add(this.est);
    this.som=new T.InstancedMesh(new T.CircleGeometry(1,20),new T.MeshBasicMaterial({color:0xffc93c,transparent:true,opacity:.3,map:brilho(),depthWrite:false,blending:T.AdditiveBlending}),16);this.som.frustumCulled=false;this.g.add(this.som);
    this.fg=new Fagulha();this.g.add(this.fg.m);this.smb=new T.InstancedMesh(new T.PlaneGeometry(2.6,2.6).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:brilho(),color:0x16304a,transparent:true,opacity:.42,depthWrite:false,toneMapped:false}),900);this.smb.frustumCulled=false;this.smb.renderOrder=-4;this.g.add(this.smb);[this.bola,this.com,this.cab,this.est,this.som,this.smb].forEach(vivo);this.cen=new T.Group();this.g.add(this.cen);
  }
  tema(n){
    if(this.nt===n)return;this.nt=n;const c=this.cen;while(c.children.length)c.remove(c.children[0]);const W=this.CW,H=this.CH;
    const tx=tela(1024,1024,(q)=>{q.fillStyle=n?'#cfe0f4':'#7cc653';q.fillRect(0,0,1024,1024);for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2){q.fillStyle=n?'rgba(110,155,215,.24)':'rgba(50,130,40,.16)';q.fillRect(i*128,j*128,128,128)}for(let i=0;i<260;i++){const x=i*397%1024,y=i*631%1024;q.fillStyle=n?'rgba(255,255,255,.85)':i%5?'rgba(60,140,45,.4)':'#fff3a8';if(n||i%5===0){q.beginPath();q.arc(x,y,n?2.4+i%3:4,0,7);q.fill()}else{q.beginPath();q.moveTo(x,y);q.lineTo(x+4,y-13);q.lineTo(x+8,y);q.fill()}}},4,2.2,FINO.k);
    const ch=new T.Mesh(new T.PlaneGeometry(W+3,H+3),new T.MeshStandardMaterial({map:tx,roughness:n?.75:.95,envMapIntensity:.35}));ch.rotation.x=-Math.PI/2;ch.receiveShadow=true;c.add(ch);
    const fo=new T.Mesh(new T.PlaneGeometry(220,160),M(n?0xa9c6e8:0x5fae45,{roughness:1}));fo.rotation.x=-Math.PI/2;fo.position.y=-.35;fo.receiveShadow=true;c.add(fo);
    /* cerca: bengalas de doce ou toras */
    const per=[];const pas=1.75;for(let x=-W/2-1.6;x<=W/2+1.6;x+=pas){per.push([x,-H/2-1.6],[x,H/2+1.6])}for(let z=-H/2-1.6+pas;z<H/2+1.6;z+=pas){per.push([-W/2-1.6,z],[W/2+1.6,z])}
    const g=new T.CapsuleGeometry(.42,1.3,6,14),lt=tela(64,128,(q)=>{q.fillStyle='#fff';q.fillRect(0,0,64,128);q.fillStyle=n?'#e0263b':'#a9713f';if(n)for(let i=-2;i<6;i++){q.beginPath();q.moveTo(0,i*32);q.lineTo(64,i*32-32);q.lineTo(64,i*32-16);q.lineTo(0,i*32+16);q.fill()}else{q.fillRect(0,0,64,128);q.fillStyle='rgba(70,35,10,.35)';for(let i=0;i<7;i++)q.fillRect(i*10,0,2,128)}},2,1);const pi=new T.InstancedMesh(g,new T.MeshStandardMaterial({map:lt,roughness:.3,envMapIntensity:.8}),per.length);per.forEach((p,i)=>{O.position.set(p[0],.75,p[1]);O.rotation.set(0,i,0);O.scale.setScalar(1);O.updateMatrix();pi.setMatrixAt(i,O.matrix)});O.rotation.set(0,0,0);pi.castShadow=pi.receiveShadow=true;c.add(pi);
    const tr=(w,d,x,z)=>c.add(cx(w,.3,d,M(n?0xffffff:0x8a5a30,{roughness:.6}),x,1.05,z,.12));tr(W+3.2,.3,0,-H/2-1.6);tr(W+3.2,.3,0,H/2+1.6);tr(.3,H+3.2,-W/2-1.6,0);tr(.3,H+3.2,W/2+1.6,0);
    /* fundo com floresta */
    const co=[M(n?0x2c8a5a:0x3f9a4a,{roughness:.9}),M(n?0x237349:0x34863f,{roughness:.9})],nv=M(0xffffff,{roughness:1}),tq=M(0x6b4423,{roughness:1});const pinho=(x,z,k)=>{const p=new T.Group();p.add(cil(.3,.38,1.2,tq,0,.5,0,10));for(let i=0;i<3;i++){const r=1.9-i*.48,e=new T.Mesh(new T.ConeGeometry(r,2,12),co[i%2]);e.position.y=1.9+i*1.15;e.castShadow=true;p.add(e);if(n){const s=new T.Mesh(new T.ConeGeometry(r*.62,1,12),nv);s.position.y=2.5+i*1.15;p.add(s)}}p.position.set(x,-.3,z);p.scale.setScalar(k);p.rotation.y=x;c.add(p)};
    for(let i=0;i<30;i++){const x=-44+i*3.1;pinho(x,-H/2-6-(i*7%5)*1.4,1+(i*3%4)*.16)}[-1,1].forEach(s=>{for(let i=0;i<7;i++)pinho(s*(W/2+6+(i*5%4)),-H/2+3+i*5,1+(i%3)*.14)});
    if(n){const bn=(x,z)=>{const b=new T.Group(),w=M(0xffffff,{roughness:.9});b.add(esf(1.3,w,0,1.1,0),esf(.95,w,0,2.9,0),esf(.68,w,0,4.2,0));[-.22,.22].forEach(q=>b.add(esf(.09,M(0x17130f),q,4.35,.62,8)));const nz=new T.Mesh(new T.ConeGeometry(.12,.7,10),M(0xff8a3a));nz.rotation.x=Math.PI/2;nz.position.set(0,4.15,.9);b.add(nz);const ca=new T.Mesh(new T.TorusGeometry(.62,.17,10,24),M(0xe0263b,{roughness:.9}));ca.rotation.x=Math.PI/2;ca.position.y=3.65;b.add(ca,cil(.75,.75,.1,M(0x1b1714),0,4.78,0),cil(.48,.48,.8,M(0x1b1714),0,5.2,0));b.position.set(x,-.2,z);b.scale.setScalar(.95);c.add(b)};bn(-W/2-6,-H/2-2.4);bn(W/2+6.5,-H/2-2);this.nev=floco(150,W+20,16,H+14);this.nev.material.size=.42;c.add(this.nev)}else this.nev=null;
  }
  camera(A){A.p.set(0,63,36);A.o.set(0,0,2.1)}
  px(x){return x-this.CW/2}pz(y){return y-this.CH/2}
  come(x,y,c){this.fg.solta(this.px(x),1,this.pz(y),[c,0xffffff],7,4.5,.9)}
  bate(T0,cor){T0.forEach((q,i)=>{if(i%3===0)this.fg.solta(this.px(q[0]),.9,this.pz(q[1]),[cor,0xffffff,0xffc93c],5,7,1.5)})}
  quadro(t,dt,j,P){
    this.tema(P.e.natal);if(P.cam.near!==8){P.cam.near=8;P.cam.updateProjectionMatrix()}P.sol.position.set(-20,46,20);P.sol.target.position.set(0,0,0);const c=P.sol.shadow.camera;if(c.right!==40){c.left=-40;c.right=40;c.top=28;c.bottom=-28;c.far=110;c.updateProjectionMatrix()}P.contra.position.set(20,20,-20);if(this.nev)this.nev.anima(dt*2.4);this.fg.anima(dt);
    if(!j)return;const s=t/1000,v={},fx=P.fixo;let sm=0,b=0,lider=null,mx=0;Object.keys(j.g.pts).forEach(n=>{if(j.g.pts[n]>mx){mx=j.g.pts[n];lider=n}});
    Object.keys(j.g.sn).forEach(n=>{
      const o=j.g.sn[n],p=j.quem(+n);if(!p)return;v[n]=1;let h=this.h[n];if(!h){h=this.h[n]=new Boneco(p.look);h.g.scale.setScalar(1.75);h.br.forEach(q=>q.visible=false);h.pes.forEach(q=>q.visible=false);this.g.add(h.g);h.nasc=0}
      const cr=n===lider;if(h.kk!==p.look.join()+cr){h.kk=p.look.join()+cr;h.vestir(p.look,false,cr);h.br.forEach(q=>q.visible=false);h.pes.forEach(q=>q.visible=false)}
      h.g.visible=!o.dead;if(o.dead){h.nasc=0;return}h.nasc=Math.min(1,h.nasc+dt*3);const pis=o.pr>0&&Math.floor(s*8)%2,TR=j.TR[n]||[],L=Math.min(TR.length*.45,o.len*.78),x=this.px(o.x),z=this.pz(o.y);
      h.anima(dt,t);h.c.position.y=0;h.g.position.set(x,-.55+Math.sin(s*9+n*2)*.08,z);const al=Math.atan2(Math.cos(o.a),Math.sin(o.a));h.g.rotation.set(-.42,T.MathUtils.clamp(al*.42,-1.05,1.05),-Math.cos(o.a)*.16);h.g.scale.setScalar(1.75*(.4+.6*h.nasc)*(o.t?1.05:1));
      const c1=COR[p.look[1]],bul=o.bul||[];let a=.95,i=0;const R=1.02+Math.min(.34,o.len*.0075);let ac=0,u=[o.x,o.y],k=0;
      for(;k<TR.length&&ac<L&&b<758;k++){const q=TR[k],d=Math.hypot(q[0]-u[0],q[1]-u[1]);ac+=d;u=q;a-=d;if(a>0)continue;a=.74;const f=ac/L,e=(f>.72?1-(f-.72)/.28*.68:1)*(1+bul.reduce((w,z0)=>w+.42*Math.exp(-Math.pow((ac-z0)/1.1,2)),0));const r=R*e*(.4+.6*h.nasc);O.position.set(this.px(q[0]),r*.86,this.pz(q[1]));O.scale.set(r,r*.92,r);O.updateMatrix();this.bola.setMatrixAt(b,O.matrix);if(fx&&sm<900&&i%2===0){O.position.x+=.5;O.position.y=.05;O.position.z+=.45;O.scale.set(r*1.15,1,r*1.15);O.updateMatrix();this.smb.setMatrixAt(sm++,O.matrix)}K.set(c1);if(i%4===2)K.lerp(new T.Color(0xffffff),.55);else if(i%4!==0)K.multiplyScalar(.93);if(pis)K.lerp(new T.Color(0xffffff),.6);this.bola.setColorAt(b,K);b++;i++}
      if(o.t&&Math.random()<.5)this.fg.solta(this.px(u[0]),.6,this.pz(u[1]),[0xffffff,c1],1,2,.9);
    });
    Object.keys(this.h).forEach(n=>{if(!v[n]){this.g.remove(this.h[n].g);delete this.h[n]}});
    this.bola.count=b;this.bola.instanceMatrix.needsUpdate=true;if(this.bola.instanceColor)this.bola.instanceColor.needsUpdate=true;
    const C=this.nt?[0xe0263b,0x1fa65c,0x3d86ff,0xb46cf0]:[0xff5a4f,0xff9c2e,0xf069bd,0x5fa8ff];let f=0,e=0;j.g.fd.forEach((q,i)=>{const x=this.px(q[0]),z=this.pz(q[1]),y=.85+Math.sin(s*3+i)*.16;q[4]=Math.min(1,(q[4]||0)+dt*4);const k=q[4];O.rotation.set(0,0,0);if(q[2]&&e<16){O.position.set(x,1.5+Math.sin(s*2.4+i)*.2,z);O.rotation.set(-.6,Math.sin(s*2+i)*.6,0);O.scale.setScalar(1.05*k);O.updateMatrix();this.est.setMatrixAt(e,O.matrix);O.position.set(x,.05,z);O.rotation.set(-Math.PI/2,0,0);O.scale.setScalar(2.6+Math.sin(s*4)*.3);O.updateMatrix();this.som.setMatrixAt(e,O.matrix);e++}else if(f<90){O.position.set(x,y,z);O.scale.setScalar(.66*k);O.updateMatrix();this.com.setMatrixAt(f,O.matrix);if(fx&&sm<900){O.position.set(x+.35,.05,z+.3);O.scale.set(.72*k,1,.72*k);O.updateMatrix();this.smb.setMatrixAt(sm++,O.matrix)}this.com.setColorAt(f,K.set(C[q[3]]));O.position.set(x,y+.68*k,z-.1);O.scale.setScalar(k);O.updateMatrix();this.cab.setMatrixAt(f,O.matrix);f++}});O.rotation.set(0,0,0);
    this.smb.count=sm;this.smb.visible=sm>0;this.com.count=this.cab.count=f;this.est.count=this.som.count=e;[this.com,this.cab,this.est,this.som,this.smb].forEach(m=>m.instanceMatrix.needsUpdate=true);if(this.com.instanceColor)this.com.instanceColor.needsUpdate=true;
  }
  nome(o){return[this.px(o.x),4.4,this.pz(o.y)-1.6]}
}
