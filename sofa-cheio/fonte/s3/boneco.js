import * as T from 'three';
/* ===== Personagem de vinil: [forma, cor, olhos, boca, acessório] ===== */
export const COR=[0xff5578,0x3d86ff,0x10b98a,0xff8a3a,0x9f6cf0,0x12b4d4,0xd8473a,0x7dbb35,0xf069bd,0x9a6b45,0xfff0cf,0x74879a];
const esc=(c,k)=>new T.Color(c).multiplyScalar(k);
const mats={};
/* na TV, as peças do acessório viram uma malha só */
export const JUNTA={f:null};
export const M=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]||(mats[k]=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.42,metalness:0,envMapIntensity:.55},o)))};
const PRETO=()=>M(0x17130f,{roughness:.22,envMapIntensity:.9}),BRANCO=()=>M(0xffffff,{roughness:.28}),OURO=()=>M(0xffc42e,{roughness:.3,metalness:.35,envMapIntensity:1});
const sup=(v,n)=>{const k=Math.pow(Math.pow(Math.abs(v.x),n)+Math.pow(Math.abs(v.y),n)+Math.pow(Math.abs(v.z),n),-1/n);return v.multiplyScalar(k)};
function molde(f,d){
  const v=d.clone().normalize();
  if(f===0){sup(v,2.25);v.multiply(new T.Vector3(.8,.82,.7))}
  if(f===1){sup(v,4.2);v.multiply(new T.Vector3(.72,.76,.6))}
  if(f===2){sup(v,2.3);const y=v.y;v.multiply(new T.Vector3(.8*(1-.27*y),.9,.72*(1-.22*y)))}
  if(f===3){const a=Math.atan2(v.x,v.y),w=Math.pow(1-v.z*v.z,1.2);sup(v,2.15);const k=1+.085*Math.cos(8*a)*w;v.multiply(new T.Vector3(.8*k,.8*k,.62))}
  if(f===4){const az=Math.atan2(v.x,v.z);sup(v,2.7);if(v.y<0){const q=-v.y;v.x*=1+.1*q;v.z*=1+.1*q;v.y=-Math.min(1,q*1.12)+.085*Math.cos(8*az)*Math.pow(q,3)}v.multiply(new T.Vector3(.74,.86,.64))}
  if(f===5){sup(v,2.6);v.multiply(new T.Vector3(.79,.76,.66))}
  return v;
}
const geos={};
function corpoGeo(f){
  if(geos[f])return geos[f];
  const g=new T.SphereGeometry(1,48,32);g.rotateY(-Math.PI/2);const p=g.attributes.position,v=new T.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const q=molde(f,v);p.setXYZ(i,q.x,q.y,q.z)}
  g.computeVertexNormals();const n=g.attributes.normal,W=49;
  for(let r=0;r<=32;r++){const a=r*W,b=a+W-1;const x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l)}
  return geos[f]=g;
}
const memoZ={};
function frente(f,x,y){const k=f+'|'+x+'|'+y;if(memoZ[k]!==undefined)return memoZ[k];const r=new T.Raycaster(new T.Vector3(x,y,3),new T.Vector3(0,0,-1)),m=new T.Mesh(corpoGeo(f),new T.MeshBasicMaterial());const h=r.intersectObject(m);return memoZ[k]=h.length?h[0].point.z:.5}
function topo(f,x=0,z=0){const k='t'+f+'|'+x+'|'+z;if(memoZ[k]!==undefined)return memoZ[k];const r=new T.Raycaster(new T.Vector3(x,3,z),new T.Vector3(0,-1,0)),m=new T.Mesh(corpoGeo(f),new T.MeshBasicMaterial());const h=r.intersectObject(m);return memoZ[k]=h.length?h[0].point.y:.7}
const E=(r,m,x=0,y=0,z=0,sx=1,sy=1,sz=1,q=20)=>{const e=new T.Mesh(new T.SphereGeometry(r,q,Math.ceil(q*.7)),m);e.position.set(x,y,z);e.scale.set(sx,sy,sz);return e};
const C=(a,b,h,m,x=0,y=0,z=0,q=28)=>{const e=new T.Mesh(new T.CylinderGeometry(a,b,h,q),m);e.position.set(x,y,z);return e};
const TO=(r,t,m,arc=Math.PI*2,x=0,y=0,z=0)=>{const e=new T.Mesh(new T.TorusGeometry(r,t,12,36,arc),m);e.position.set(x,y,z);return e};
const CAP=(r,l,m,x=0,y=0,z=0)=>{const e=new T.Mesh(new T.CapsuleGeometry(r,l,6,14),m);e.position.set(x,y,z);return e};
const chapa=(fn,d,m)=>{const s=new T.Shape();fn(s);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:16});return new T.Mesh(g,m)};

function acessorio(a,f,cab,o){
  const g=new T.Group(),t=topo(f),R=.62;
  const p=(...m)=>{m.forEach(x=>g.add(x));return g};
  if(a===1){const m=M(0x3d86ff,{roughness:.6});const c=E(.62,m,0,t-.2,-.02,1.06,.78,1.02,32);const aba=E(.42,M(0x2a62c9,{roughness:.6}),0,t-.16,.6,1.15,.13,1);p(c,aba,E(.07,M(0x2a62c9),0,t+.29,0))}
  if(a===2||a===12){const y=.2,z=frente(f,.24,y)+.1,m=PRETO();[-.27,.27].forEach(x=>{if(a===2){const r=TO(.2,.028,m,Math.PI*2,x,y,z);g.add(r);const v=C(.19,.19,.012,M(0xffffff,{transparent:true,opacity:.22,roughness:.05,envMapIntensity:2}),x,y,z);v.rotation.x=Math.PI/2;g.add(v)}else{const v=E(.225,M(0x100d0b,{roughness:.06,envMapIntensity:2}),x,y-.01,z-.03,1,.82,.3);g.add(v)}});const h=CAP(.026,.14,m,0,y+.03,z);h.rotation.z=Math.PI/2;g.add(h);[-1,1].forEach(s=>{const b=CAP(.022,.5,m,s*.58,y+.02,z-.28);b.rotation.x=Math.PI/2;b.rotation.z=s*.3;g.add(b)})}
  if(a===3){const cb=CAP(.03,.16,M(0x2f7d3a),0,t+.06,0);p(cb);[-1,1].forEach(s=>{const l=E(.2,M(0x62c93f,{roughness:.5}),s*.17,t+.2,0,1,.32,.62);l.rotation.z=s*.45;g.add(l)})}
  if(a===4){const c=new T.Group();const co=new T.Mesh(new T.ConeGeometry(.34,.78,32),M(0xff4d73,{roughness:.5}));c.add(co);[-.18,.06].forEach(y=>{const r=.34*(1-(y+.39)/.78);const q=TO(r+.01,.03,M(0xffe9a8),Math.PI*2,0,y,0);q.rotation.x=Math.PI/2;c.add(q)});c.add(E(.1,OURO(),0,.42,0));c.position.set(.06,t+.27,0);c.rotation.z=-.14;g.add(c)}
  if(a===5){const m=PRETO();const ar=TO(.8,.05,m,Math.PI,0,.02,0);ar.scale.y=(t+.06)/.85*1.03;g.add(ar);[-1,1].forEach(s=>{const x=s*.8;const d=C(.23,.23,.17,OURO(),x,.05,0);d.rotation.z=Math.PI/2;g.add(d);const e=C(.17,.17,.2,m,x,.05,0);e.rotation.z=Math.PI/2;g.add(e)})}
  if(a===6){const y=-.5,z=frente(f,0,y)+.07,m=M(0xff4d73,{roughness:.5});[-1,1].forEach(s=>{const c=new T.Mesh(new T.ConeGeometry(.17,.3,24),m);c.rotation.z=s*Math.PI/2;c.position.set(s*.16,y,z);c.scale.z=.5;g.add(c)});g.add(E(.075,M(0xc22c50),0,y,z+.03))}
  if(a===7){const m=M(0x2a1a12,{roughness:.75});[[-.46,-.1,.1],[-.25,.08,.2],[0,.13,.22],[.25,.08,.2],[.46,-.1,.1],[-.32,.02,-.2],[.32,.02,-.2],[0,.1,-.2],[-.5,-.12,-.15],[.5,-.12,-.15]].forEach(q=>g.add(E(.25,m,q[0],t+q[1]-.03,q[2],1,1,1,16)))}
  if(a===8){const c=new T.Group();for(let i=0;i<6;i++){const k=i*Math.PI/3;c.add(E(.12,BRANCO(),Math.cos(k)*.16,Math.sin(k)*.16,0,1,1,.45))}c.add(E(.1,OURO(),0,0,.04,1,1,.6));c.position.set(-.42,t-.12,.34);c.rotation.set(-.35,-.35,0);g.add(c)}
  if(a===9){const m=M(0x1b1714,{roughness:.5});const c=new T.Group();c.add(C(.62,.62,.06,m));c.add(C(.42,.38,.55,m,0,.29,0));c.add(C(.415,.39,.12,M(0xffc42e,{roughness:.5}),0,.09,0));c.position.set(0,t-.05,0);c.rotation.z=.07;g.add(c)}
  if(a===10){const y=-.02,z=frente(f,0,y)+.04,m=M(0x2a1a12,{roughness:.7});[-1,1].forEach(s=>{const b=E(.17,m,s*.15,y,z,1.25,.55,.45);b.rotation.z=-s*.25;g.add(b);const e=E(.085,m,s*.34,y+.05,z-.03,1.2,.6,.5);e.rotation.z=s*.5;g.add(e)})}
  if(a===11){const m=M(0xff8a3a,{roughness:.85});g.add(E(.64,m,0,t-.24,0,1.04,.82,1,32));const b=TO(.62,.115,M(0xfff3dd,{roughness:.95}),Math.PI*2,0,t-.27,0);b.rotation.x=Math.PI/2;g.add(b);g.add(E(.16,M(0xfff3dd,{roughness:.95}),0,t+.32,0))}
  if(a===13){const m=M(0xe0263b,{roughness:.8}),b=M(0xffffff,{roughness:1});const pts=[[0,-.1],[.56,-.1],[.52,.08],[.4,.27],[.22,.42]].map(q=>new T.Vector2(q[0],q[1]));const c=new T.Group();c.add(new T.Mesh(new T.LatheGeometry(pts,32),m));let px=.0,py=.38,r=.24;for(let i=0;i<7;i++){c.add(E(r,m,px,py,0,1,1,1,16));px+=.105;py+=.055-i*.034;r-=.02}c.add(E(.14,b,px+.03,py-.06,0));const f2=TO(.55,.12,b,Math.PI*2,0,-.09,0);f2.rotation.x=Math.PI/2;c.add(f2);c.position.set(0,t-.13,0);c.rotation.z=.06;g.add(c)}
  if(a===14){const m=M(0xb98251,{roughness:.7});[-1,1].forEach(s=>{const h=new T.Group();const q=(x,y,l,r)=>{const e=CAP(.05,l,m,x,y,0);e.rotation.z=r;h.add(e)};q(.05,.16,.32,-.25);q(.19,.36,.2,-.9);q(.02,.4,.2,.25);q(.23,.52,.13,-.1);h.position.set(s*.3,t-.1,0);h.scale.x=s;g.add(h)});const y=.0;g.add(E(.125,M(0xff2b3d,{roughness:.15,emissive:0x990010,emissiveIntensity:.55}),0,y,frente(f,0,y)+.05))}
  if(a===15){const m=M(0x1f9d57,{roughness:.7});const c=new T.Group();[[.4,.34,.1],[.31,.32,.32],[.2,.3,.54]].forEach(q=>{const e=new T.Mesh(new T.ConeGeometry(q[0],q[1],24),m);e.position.y=q[2];c.add(e)});for(let i=0;i<9;i++){const k=i*2.4,y=.02+i*.055,r=.37-i*.032;c.add(E(.042,M([0xffc42e,0xff4d5e,0x5ad1ff][i%3],{emissive:[0xffc42e,0xff4d5e,0x5ad1ff][i%3],emissiveIntensity:.5}),Math.cos(k)*r,y,Math.sin(k)*r,1,1,1,10))}c.add(E(.09,OURO(),0,.74,0));c.position.set(0,t+.02,0);g.add(c)}
  if(a===16){const m=M(0xffffff,{roughness:1});const z=k=>frente(f,k[0]*.9,k[1]);[[-.42,-.08],[.42,-.08],[-.44,-.26],[.44,-.26],[-.33,-.42],[.33,-.42],[-.16,-.5],[.16,-.5],[0,-.54],[-.2,-.34],[.2,-.34],[0,-.4]].forEach(k=>g.add(E(.19,m,k[0],k[1],z(k)-.02,1,1,.75,14)));[-1,1].forEach(s=>{const b=E(.15,M(0xf3efe6,{roughness:1}),s*.13,-.04,frente(f,.12,-.04)+.07,1.3,.6,.5);b.rotation.z=-s*.3;g.add(b)})}
  return g;
}
function coroa(f){const g=new T.Group(),m=OURO();g.add(C(.4,.36,.2,m));for(let i=0;i<6;i++){const k=i*Math.PI/3;const c=new T.Mesh(new T.ConeGeometry(.11,.26,4),m);c.position.set(Math.cos(k)*.34,.2,Math.sin(k)*.34);g.add(c);g.add(E(.055,M(0xff4d5e,{emissive:0xff2030,emissiveIntensity:.3}),Math.cos(k)*.34,.35,Math.sin(k)*.34,1,1,1,10))}g.position.y=topo(f)+.1;return g}
function mascara(f){const g=new T.Group(),m=M(0x15110e,{roughness:.6});const y=.2,z=frente(f,0,y);const e=E(.62,m,0,y,z-.42,1.2,.4,.92,32);g.add(e);[-1,1].forEach(s=>{const c=new T.Mesh(new T.ConeGeometry(.12,.34,4),m);c.position.set(.78,y-.02+s*.1,-.1);c.rotation.z=-Math.PI/2+s*.5;g.add(c)});return g}

export class Boneco{
  constructor(look,o={}){
    this.g=new T.Group();this.g.userData.vivo=1;this.c=new T.Group();this.g.add(this.c);this.look=null;this.mask=false;this.crown=false;this.t=Math.random()*9;this.pisca=1+Math.random()*3;this.pulo=0;this.ama=0;this.vel=0;this.pose='pe';this.poseK=0;this.olhar=0;this.op=o;
    this.vestir(look,false,false);
  }
  vestir(look,mask,crown){
    const k=look.join()+mask+crown;if(k===this.k)return;this.k=k;this.look=look;
    while(this.c.children.length)this.c.remove(this.c.children[0]);
    const [f,co,ol,bo,ac]=look,cm=M(COR[co],{roughness:.36,envMapIntensity:.65}),cd=M('#'+esc(COR[co],.72).getHexString(),{roughness:.4});
    const corpo=new T.Mesh(corpoGeo(f),cm);this.corpo=corpo;const tr=new T.Group();this.tr=tr;tr.add(corpo);tr.position.y=.98;this.c.add(tr);
    if(f===5)[-1,1].forEach(s=>{const e=new T.Mesh(new T.ConeGeometry(.23,.42,28),cm);e.position.set(s*.47,.72,0);e.rotation.z=-s*.32;e.scale.z=.7;tr.add(e);const i=new T.Mesh(new T.ConeGeometry(.13,.26,24),M(0xffb3c4));i.position.set(s*.46,.7,.09);i.rotation.z=-s*.32;i.scale.z=.6;tr.add(i)});
    /* rosto */
    const R=new T.Group();tr.add(R);this.olhos=new T.Group();R.add(this.olhos);const P=PRETO(),B=BRANCO();this.pup=[];
    if(mask)R.add(mascara(f));
    const zz=mask?.2:0,ey=.2;
    this.oG=[];this.lidP=[];this.alt=null;
    const olho=(x,r,y=ey)=>{const z=frente(f,x,y)+zz;const g=new T.Group();g.position.set(x,y,z-.045);g.add(E(r,B,0,0,0,1,1.12,.55,24));const pu=new T.Group();pu.add(E(r*.58,P,0,0,r*.36,1,1.08,.5,20));pu.add(E(r*.2,M(0xffffff,{emissive:0xffffff,emissiveIntensity:.8}),r*.2,r*.26,r*.64,1,1,.5,10));g.add(pu);this.pup.push(pu);const li=new T.Mesh(new T.SphereGeometry(r*1.1,22,12,0,Math.PI*2,0,Math.PI/2),cd);li.scale.set(1,1.14,.62);li.visible=false;g.add(li);g.r=r;g.x0=x;g.li=li;g.pu=pu;this.oG.push(g);this.olhos.add(g);return g};
    if(ol===0||(mask&&ol===4)){olho(-.25,.175);olho(.25,.175)}
    if(ol===1){[-.25,.25].forEach(x=>{const g=olho(x,.175);const l=new T.Mesh(new T.SphereGeometry(.192,24,14,0,Math.PI*2,0,Math.PI/2),cd);l.scale.set(1,1.14,.62);l.rotation.x=.12;g.add(l);this.lidP.push(l)})}
    if(ol===2){olho(-.27,.225);olho(.27,.14)}
    if(ol===3)olho(0,.27,.22);
    if(ol===4&&!mask){olho(-.25,.175);olho(.25,.175);this.oG.forEach(g=>g.visible=false);this.alt=[]}if(ol===4&&!mask)[-.26,.26].forEach(x=>{const a=TO(.13,.036,P,Math.PI,x,ey-.05,frente(f,x,ey)+.01);this.olhos.add(a);this.alt.push(a)});
    if(ol===5){[-.25,.25].forEach(x=>olho(x,.17));[-1,1].forEach(s=>{const b=CAP(.042,.24,P,s*.26,ey+.2,frente(f,.26,ey+.2)+.05+zz);b.rotation.z=Math.PI/2+s*.42;R.add(b);this.lidP.push(b)})}
    const by=ac===10?-.2:-.12,bz=frente(f,0,by)+.004,bg=new T.Group();bg.position.set(0,by,bz);this.boca=bg;R.add(bg);
    const ve=M(0xff5a6e,{roughness:.35});
    if(bo===0){const a=TO(.19,.034,P,Math.PI*.8,0,.06,0);a.rotation.z=Math.PI*1.1;bg.add(a)}
    if(bo===1){const m=chapa(s=>{s.moveTo(-.21,.06);s.lineTo(.21,.06);s.quadraticCurveTo(.2,-.2,0,-.2);s.quadraticCurveTo(-.2,-.2,-.21,.06)},.02,P);m.position.z=-.01;bg.add(m);bg.add(E(.1,ve,0,-.12,.03,1.05,.55,.25));const d=new T.Mesh(new T.BoxGeometry(.3,.05,.02),B);d.position.set(0,.035,.03);bg.add(d)}
    if(bo===2)bg.add(E(.085,P,0,-.03,0,1,1.25,.4));
    if(bo===3){const a=TO(.18,.032,P,Math.PI*.8,0,.06,0);a.rotation.z=Math.PI*1.1;bg.add(a);const l=E(.085,ve,.07,-.14,.02,1,1.15,.4);bg.add(l)}
    if(bo===4){const m=chapa(s=>{s.moveTo(-.2,.06);s.lineTo(.2,.06);s.lineTo(.17,-.1);s.lineTo(-.17,-.1)},.02,P);bg.add(m);for(let i=0;i<4;i++){const d=new T.Mesh(new T.BoxGeometry(.075,.13,.03),B);d.position.set(-.123+i*.082,-.02,.03);bg.add(d)}}
    if(bo===5){const a=TO(.17,.034,P,Math.PI*.75,0,-.19,0);a.rotation.z=Math.PI*.125;bg.add(a)}
    /* reações: sobrancelhas, outras bocas e a gota de suor */
    const ha=ol===3?.32:.27;this.sob=[-1,1].map(s=>{const x=s*(ol===3?.15:.26),y=ey+ha,b=CAP(.043,.2,P,x,y,frente(f,x,Math.min(y,.5))+.07+zz);b.y0=y;b.visible=false;R.add(b);return b});
    const zb=bz+.03,alt={};const nova=(k,fn)=>{const g=new T.Group();g.position.set(0,by-.02,zb);g.visible=false;fn(g);R.add(g);alt[k]=g};
    nova('susto',g=>{g.add(E(.155,P,0,-.05,0,1,1.3,.4),E(.09,ve,0,-.15,.045,1.05,.7,.3))});
    nova('medo',g=>{const m=chapa(s=>{s.moveTo(-.2,.05);s.lineTo(.2,.05);s.lineTo(.2,-.1);s.lineTo(-.2,-.1)},.02,P);g.add(m);for(let i=0;i<5;i++){const d=new T.Mesh(new T.BoxGeometry(.062,.055,.03),B);d.position.set(-.148+i*.074,.012,.03);const e=d.clone();e.position.y=-.062;g.add(d,e)}});
    nova('desconf',g=>{const a=CAP(.034,.2,P,0,-.02,0);a.rotation.z=Math.PI/2-.3;g.add(a)});
    nova('feliz',g=>{const m=chapa(s=>{s.moveTo(-.2,.06);s.lineTo(.2,.06);s.quadraticCurveTo(.19,-.2,0,-.21);s.quadraticCurveTo(-.19,-.2,-.2,.06)},.02,P);const d=new T.Mesh(new T.BoxGeometry(.3,.05,.03),B);d.position.set(0,.025,.03);g.add(m,d,E(.085,ve,0,-.12,.035,1.1,.6,.3))});
    nova('mau',g=>{const m=chapa(s=>{s.moveTo(-.27,.09);s.quadraticCurveTo(0,-.05,.27,.09);s.quadraticCurveTo(.2,-.17,0,-.18);s.quadraticCurveTo(-.2,-.17,-.27,.09)},.02,P);g.add(m);for(let i=0;i<5;i++){const x=-.15+i*.075;const d=new T.Mesh(new T.BoxGeometry(.064,.075,.03),B);d.position.set(x,-.045+x*x*1.4,.035);g.add(d)}});
    nova('inocente',g=>{g.add(TO(.055,.03,P,Math.PI*2,.03,-.02,0))});
    this.bX=alt;this.gota=E(.075,M(0x9fe0ff,{roughness:.05,envMapIntensity:1.6}),.5,.42,frente(f,.44,.3)+.06,.8,1.25,.6,12);this.gota.visible=false;R.add(this.gota);this.hum='';this.v={e:1,p:1,l:0,s:0,a:0,j:0,y:0};
    [-1,1].forEach(s=>{const x=s*.46,y=.0;const b=E(.1,M(0xff7f8f,{transparent:true,opacity:.38,roughness:.8}),x,y,frente(f,x,y)-.015,1,.75,.35,16);b.rotation.y=s*.55;R.add(b)});
    this.ace=null;if(!crown&&!(mask&&(ac===2||ac===12))){this.ace=acessorio(ac,f);if(JUNTA.f)JUNTA.f(this.ace);tr.add(this.ace)}if(crown){const k=coroa(f);if(JUNTA.f)JUNTA.f(k);tr.add(k)}
    /* bracinhos e pés */
    this.br=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*(f===1?.7:.72),.02,.06);const a=CAP(.125,.24,cm,s*.05,-.17,0);p.add(a);p.rotation.z=s*.38;tr.add(p);return p});
    this.pes=[-1,1].map(s=>{const p=E(.2,cd,s*.3,.13,.08,1,.7,1.35,20);this.c.add(p);return p});
    this.c.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=false}});corpo.receiveShadow=true;
  }
  saltar(f=1){this.pulo=1;this.pf=f}
  /* rosto e corpo reagindo. humor: neutro, desconf, medo, susto, inocente; mira: para onde olha (ângulo no mundo) */
  sente(dt,t,tr,rx,rz){
    const h=(!this.humor||this.humor==='neutro')&&this.pose==='festa'?'feliz':this.humor||'neutro',v=this.v,A={neutro:[1,1,0],desconf:[1,.9,1],medo:[1.22,.55,0],susto:[1.62,.42,0],inocente:[1.05,.95,0],feliz:[1.08,1.05,0],mau:[1.06,.72,.62]}[h];
    if(this.hum!==h){this.hum=h;const n=h==='neutro';Object.keys(this.bX).forEach(k=>this.bX[k].visible=k===h);this.boca.visible=n;this.sob.forEach(b=>b.visible=!n);this.lidP.forEach(b=>b.visible=n);if(this.alt){const m=n||h==='feliz';this.alt.forEach(b=>b.visible=m);this.oG.forEach(g=>g.visible=!m)}}
    const q=dt<=.011&&this.ja?1:1-Math.exp(-dt*(h==='susto'?26:12));v.e+=(A[0]-v.e)*q;v.p+=(A[1]-v.p)*q;v.l+=(A[2]-v.l)*q;
    let d=0;if(this.mira!==null&&this.mira!==undefined){d=((this.mira-this.g.rotation.y+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;d=Math.max(-1,Math.min(1,d))}v.y+=(d-v.y)*(1-Math.exp(-dt*(h==='susto'?20:9)));
    this.oG.forEach(g=>{g.scale.setScalar(v.e);g.pu.scale.setScalar(v.p);g.pu.position.z=g.r*.7*(1-v.p);g.li.visible=v.l>.08&&!(this.lidP.length&&this.hum==='neutro');g.li.rotation.set(-1.1+v.l*1.25,0,-Math.sign(g.x0||1)*.16*v.l)});
    const S=this.sob;if(h!=='neutro'){const w=Math.sin(t*(h==='medo'?26:3))*(h==='medo'?.02:.008);[0,1].forEach(i=>{const s=i?1:-1,b=S[i];let y=0,r=0;if(h==='desconf'){const alto=(v.y>=0?1:0)===i;y=alto?.1:-.035;r=alto?s*-.12:s*.42}else if(h==='mau'){y=-.05;r=s*.62}else if(h==='medo'){y=.09;r=-s*.42}else if(h==='susto'){y=.24;r=-s*.2}else{y=.12;r=-s*.1}b.position.y+=(b.y0+y+w-b.position.y)*q;b.rotation.z+=(Math.PI/2+r-b.rotation.z)*q})}
    if(h==='medo'){this.bX.medo.position.x=Math.sin(t*44)*.014;this.bX.medo.scale.y=1+Math.sin(t*38)*.14}if(h==='susto')this.bX.susto.scale.y=1+Math.sin(t*30)*.09;
    const g=this.gota;g.visible=h==='medo';if(g.visible){const k=(t*.8)%1;g.position.y=.46-k*.42;g.scale.y=1.25+k*.4}
    if(this.ace){const ac=this.look[4];let y=0;if(h==='susto')y=ac===2||ac===12?.4:[1,4,9,11,13,15].includes(ac)?.3:0;else if(ac===12)y=h==='desconf'?-.2:h==='medo'?.3:0;v.j+=(y-v.j)*q;this.ace.position.y=v.j}
    const tm=h==='medo'?Math.sin(t*47)*.022:h==='susto'?Math.sin(t*60)*.03:0;tr.position.x=tm;tr.rotation.set(rx+(h==="susto"?-.2:h==="desconf"?.07:h==="medo"?-.05:0),v.y*.62,rz+(h==='desconf'?-v.y*.13:h==='susto'?v.y*.16:0));
  }
  /* vida: respira, pisca, olha, anda gingando, senta, comemora */
  anima(dt,now){
    this.t+=dt;const t=this.t,c=this.c,tr=this.tr,pose=this.pose;
    let sy=1+Math.sin(t*2.1)*.018,y=0,rz=0,rx=0;
    const and=this.vel;this.ama+=((and>.05?1:0)-this.ama)*Math.min(1,dt*10);const a=this.ama,f=t*13;
    y+=Math.abs(Math.sin(f))*.17*a;rz+=Math.sin(f)*.13*a;rx+=.12*a;
    if(pose==='festa'){const q=Math.abs(Math.sin(t*5.2));y+=q*.42;sy*=1+(q-.5)*.12}
    if(pose==='triste')rx+=.16;
    if(this.pulo>0){this.pulo=Math.max(0,this.pulo-dt*2.1);const k=1-this.pulo;y+=Math.sin(Math.min(1,k*1.25)*Math.PI)*.65*(this.pf||1)*(k<.8?1:0);sy*=k<.12?1-.9*k:k>.8?1-.22*Math.sin((k-.8)/.2*Math.PI):1.08}
    c.position.y=y;tr.scale.set(1/Math.sqrt(sy),sy,1/Math.sqrt(sy));this.sente(dt,t,tr,rx,rz);
    const s=pose==='senta';this.poseK+=((s?1:0)-this.poseK)*Math.min(1,dt*8);const k=this.poseK;
    this.pes.forEach((p,i)=>{const d=i?1:-1,q=Math.sin(f+(i?Math.PI:0));p.position.set(d*.3,.13+Math.max(0,q)*.2*a+k*.1,.08+q*.3*a+k*.5);p.rotation.x=-k*1.1+(s?Math.sin(t*1.7+i)*.12:0)});
    const hu=this.hum;this.br.forEach((b,i)=>{const d=i?1:-1;let z=.38+Math.sin(t*2.1+i)*.05,x=Math.sin(f+(i?0:Math.PI))*.9*a;if(pose==='festa'||this.pulo>.25)z=2.3+Math.sin(t*14+i)*.3;if(pose==='triste')z=.12;else if(hu==='susto')z=2.5+Math.sin(t*40+i)*.16;else if(hu==='medo'&&a<.5){z=.1;x=-1.75+Math.sin(t*34+i)*.1}else if(hu==='desconf'&&a<.5&&i===(this.v.y>0?0:1)){z=.2;x=-1.3}b.rotation.set(x,0,d*z)});
    this.pisca-=dt;if(this.pisca<0)this.pisca=2+Math.random()*3.4;this.olhos.scale.y=this.pisca<.13?.12:1;this.olhos.position.y=this.pisca<.13?.17:0;
    const ox=Math.sin(t*.55)*Math.sin(t*.23)*.055+this.olhar*.05;const lk=this.v.y,mi=this.mira!==null&&this.mira!==undefined;this.oG.forEach(g=>{const p=g.pu,m=g.r*.42,tx=mi?Math.max(-m,Math.min(m,lk*.13+(hu==='susto'||hu==='medo'?Math.sin(t*31)*.012:0))):ox,ty=mi?(this.miraY||0)*(hu==='inocente'?1.4:1):0,q=Math.min(1,dt*13);p.position.x+=(tx-p.position.x)*q;p.position.y+=(ty-p.position.y)*q});
  }
}
