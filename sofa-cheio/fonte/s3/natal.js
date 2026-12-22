/* Enfeites de Natal da casa: tudo agrupado em poucas peças para rodar em TV simples */
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {M} from './boneco.js';
import {cx,cil,esf,arvore,presente,tela,brilho} from './cena.js';
const VERM=0xd8232f,VERD=0x1f8a4c,OURO=0xffc93c,BRAN=0xffffff,NEVE=0xe4eeff,LUZ=[0xffb300,0xff2229,0x1f9dff,0x2fe04e];
const mat=(c,r=.7,o={})=>M(c,Object.assign({roughness:r},o));
/* junta todas as peças paradas de um grupo em uma malha por acabamento, com a cor gravada nos vértices */
export function junta(g){
  g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),L={},fica=[];
  g.traverse(m=>{if(!m.isMesh||m.isInstancedMesh)return;const a=m.material;let e=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
    if(a.map||a.transparent){const q=new T.Mesh(e,a);q.applyMatrix4(inv.clone().multiply(m.matrixWorld));q.receiveShadow=true;fica.push(q);return}
    Object.keys(e.attributes).forEach(k=>{if(k!=='position'&&k!=='normal')e.deleteAttribute(k)});e.applyMatrix4(inv.clone().multiply(m.matrixWorld));
    const n=e.attributes.position.count,v=new Float32Array(n*3);for(let i=0;i<n;i++){v[i*3]=a.color.r;v[i*3+1]=a.color.g;v[i*3+2]=a.color.b}e.setAttribute('color',new T.BufferAttribute(v,3));
    const k=a.metalness>.2?'m':a.roughness<.45?'l':'f';(L[k]||(L[k]=[])).push(e)});
  const r=new T.Group();Object.keys(L).forEach(k=>{const q=new T.Mesh(mergeGeometries(L[k]),new T.MeshStandardMaterial({vertexColors:true,roughness:k==='f'?.85:.28,metalness:k==='m'?.4:0,envMapIntensity:k==='f'?.5:1.1}));q.castShadow=q.receiveShadow=true;r.add(q)});fica.forEach(q=>r.add(q));return r;
}
/* festão: tufos de pinheiro ao longo de um caminho, com lâmpadas, bolas e laços */
class Festao{
  constructor(){this.tu=[];this.lu=[[],[],[],[]];this.bo=[];this.k=0}
  fio(pts,q={}){
    const c=new T.CatmullRomCurve3(pts),L=c.getLength(),e=q.e||.2,n=Math.max(2,Math.round(L/(e*.62)));
    if(!q.so)for(let i=0;i<=n;i++){const p=c.getPointAt(i/n);for(let j=0;j<2;j++){const a=(i*2.4+j*3.1);this.tu.push([p.x+Math.cos(a)*e*.34,p.y+Math.sin(a)*e*.34,p.z+Math.sin(a*1.7)*e*.3,e*(1+((i*7+j*3)%5)*.09),a])}}
    const m=Math.round(L/(q.l||.85));for(let i=0;i<=m;i++){const p=c.getPointAt(i/m);this.luz(p.x,p.y+(q.dy||0),p.z+(q.dz===undefined?e*.95:q.dz),q.t||.13)}
    if(q.b){const w=Math.round(L/q.b);for(let i=0;i<w;i++){const p=c.getPointAt((i+.5)/w);this.bo.push([p.x,p.y-e*1.1,p.z+e*.7,.17,i%2?VERM:OURO])}}
  }
  luz(x,y,z,t=.13){this.lu[this.k++%4].push([x,y,z,t])}
  monta(){
    const g=new T.Group(),O=new T.Object3D(),C=new T.Color();O.rotation.order='ZXY';
    if(this.tu.length){const im=new T.InstancedMesh(new T.OctahedronGeometry(1.12,0),new T.MeshStandardMaterial({roughness:.95,flatShading:true,envMapIntensity:.4}),this.tu.length);this.tu.forEach((q,i)=>{O.position.set(q[0],q[1],q[2]);O.rotation.set(q[4],q[4]*1.3,q[4]*.7);O.scale.set(q[3]*1.25,q[3]*.62,q[3]*.8);O.updateMatrix();im.setMatrixAt(i,O.matrix);im.setColorAt(i,C.setHex([0x1c7a42,0x2a9a55,0x14663a][i%3]))});im.castShadow=true;im.frustumCulled=false;g.add(im)}
    O.rotation.set(0,0,0);
    if(this.bo.length){const im=new T.InstancedMesh(new T.SphereGeometry(1,14,10),new T.MeshStandardMaterial({roughness:.16,metalness:.4,envMapIntensity:1.4}),this.bo.length);this.bo.forEach((q,i)=>{O.position.set(q[0],q[1],q[2]);O.scale.setScalar(q[3]);O.updateMatrix();im.setMatrixAt(i,O.matrix);im.setColorAt(i,C.setHex(q[4]))});im.castShadow=true;im.frustumCulled=false;g.add(im)}
    this.pi=[];this.lu.forEach((L,c)=>{if(!L.length)return;const m=new T.MeshStandardMaterial({color:LUZ[c],emissive:LUZ[c],emissiveIntensity:1,roughness:.3}),im=new T.InstancedMesh(new T.SphereGeometry(1,7,5),m,L.length),P=new Float32Array(L.length*3);
      L.forEach((q,i)=>{O.position.set(q[0],q[1],q[2]);O.scale.set(q[3],q[3]*1.3,q[3]);O.updateMatrix();im.setMatrixAt(i,O.matrix);P[i*3]=q[0];P[i*3+1]=q[1]+.05;P[i*3+2]=q[2]+.12});im.frustumCulled=false;g.add(im);
      const e=new T.BufferGeometry();e.setAttribute('position',new T.BufferAttribute(P,3));const pm=new T.PointsMaterial({map:brilho(),color:LUZ[c],size:2.3,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}),pt=new T.Points(e,pm);pt.frustumCulled=false;g.add(pt);this.pi.push([m,pm,c])});
    return g;
  }
  /* no apagão tudo desliga; aceso, as cores se revezam */
  pisca(s,esc){this.pi.forEach(q=>{const a=esc?0:.5+.5*Math.sin(s*2.4+q[2]*1.571);q[0].emissiveIntensity=esc?0:.5+a*.9;q[0].color.setHex(LUZ[q[2]]).multiplyScalar(esc?.12:1);q[1].opacity=esc?0:.3+a*.7})}
}
const v=(x,y,z)=>new T.Vector3(x,y,z);
const laco=(x,y,z,s=1)=>{const g=new T.Group(),m=mat(VERM,.4);[-1,1].forEach(k=>{const t=new T.Mesh(new T.TorusGeometry(.26,.1,8,16),m);t.position.set(k*.28,.05,0);t.scale.set(1.2,.8,.9);t.rotation.z=k*.35;g.add(t);const f=cx(.17,.62,.07,m,k*.2,-.38,0,.03);f.rotation.z=k*.35;g.add(f)});g.add(esf(.14,m,0,.03,.06,10));g.position.set(x,y,z);g.scale.setScalar(s);return g};
const bengala=(x,y,z,h=1.5,vira=1)=>{const g=new T.Group(),a=mat(BRAN,.25),b=mat(VERM,.25),c=new T.CatmullRomCurve3([v(0,0,0),v(0,h*.4,0),v(0,h*.72,0),v(.1*vira,h*.92,0),v(.34*vira,h,0),v(.58*vira,h*.9,0),v(.62*vira,h*.72,0)]),N=12;for(let i=0;i<N;i++){const p=c.getPointAt(i/N),q=c.getPointAt(Math.min(1,(i+1.08)/N)),d=q.clone().sub(p),m=new T.Mesh(new T.CylinderGeometry(.13,.13,d.length(),10),i%2?a:b);m.position.copy(p).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());g.add(m)}g.position.set(x,y,z);return g};
const gorro=(s=1)=>{const g=new T.Group(),r=mat(VERM,.9),b=mat(BRAN,1);const c=new T.Mesh(new T.ConeGeometry(.42,.8,16),r);c.position.y=.42;c.rotation.z=-.22;g.add(c,esf(.15,b,.17,.84,0,10));const a=new T.Mesh(new T.TorusGeometry(.4,.12,8,20),b);a.rotation.x=Math.PI/2;a.position.y=.06;g.add(a);g.scale.setScalar(s);return g};
export function enfeita(X,Z,PAREDES){
  const F=new Festao(),B=new Festao(),fixo=new T.Group(),fren=new T.Group(),jd=new T.Group(),Z0=Z(0),BR=mat(BRAN,.95);
  /* festões com laços e bengalas doces nas paredes baixas */
  PAREDES.forEach(w=>{if(w[2]<2)return;const fr=w[1]>42,f=fr?B:F,g=fr?fren:fixo,a=X(w[0])+.25,b=X(w[0]+w[2])-.25,z=Z(w[1]+w[3])+.14,n=Math.max(1,Math.round(w[2]/5)),p=[];for(let i=0;i<=n*8;i++){const u=i/(n*8);p.push(v(a+(b-a)*u,2.16-.72*Math.abs(Math.sin(u*n*Math.PI)),z))}f.fio(p,{e:.19,l:.8,b:0});
    for(let i=0;i<=n;i++)g.add(laco(a+(b-a)*i/n,2.12,z+.24,i%n?.72:.86));
  });
  [[8.9,24,-1],[13.7,24,1],[15.9,24,-1],[20.9,24,1],[9.9,30.8,-1],[14.700,30.8,1],[26.7,43.2,-1],[39.3,43.2,1]].forEach(q=>(q[1]>42?fren:fixo).add(bengala(X(q[0]),2.2,Z(q[1]+.4),1.7,q[2])));
  /* luzes no alto da parede do fundo */
  {const p=[];for(let i=0;i<=96;i++){const u=i/96;p.push(v(-21.6+43.2*u,6.2-.62*Math.abs(Math.sin(u*11*Math.PI)),Z0+.14))}F.fio(p,{e:.17,l:.72});for(let i=1;i<11;i++)fixo.add(laco(-21.6+43.2*i/11,6.15,Z0+.42,.7))}
  /* guirlandas */
  const guir=(x,y,z,r=.85)=>{const p=[];for(let i=0;i<=20;i++){const a=i/20*Math.PI*2;p.push(v(x+Math.cos(a)*r,y+Math.sin(a)*r,z))}F.fio(p,{e:.24,l:.75,t:.1});for(let i=0;i<6;i++){const a=i*1.047+.5;F.bo.push([x+Math.cos(a)*r,y+Math.sin(a)*r,z+.24,.14,i%2?VERM:OURO])}fixo.add(laco(x,y-r,z+.3,1.05))};
  guir(X(20.3),4.35,Z0+.2);guir(X(35.4),4.3,Z0+.2,.95);
  /* presépio num aparador da sala */
  {const g=new T.Group(),m=mat(0x8a5a34,.9),pe=mat(0xf0c39a,.8);g.add(cx(3.3,.12,1.1,mat(0xe0b45a,1),0,.06,0,.04),cx(3,1.5,.1,mat(0x5f3b20,.95),0,.8,-.45,.03));[-1.45,1.45].forEach(x=>g.add(cx(.16,1.6,.16,m,x,.8,.3,.04)));[-1,1].forEach(s=>{const t=cx(2,.14,1.25,mat(0xc08a42,1),s*.84,1.95,0,.04);t.rotation.z=-s*.42;g.add(t)});
    [[-.62,0x3f7fe0,0xffffff,.8],[.62,0x8a5a2e,0xc79a5a,.95]].forEach(q=>{const c=new T.Mesh(new T.ConeGeometry(.3,q[3],14),mat(q[1],.9));c.position.set(q[0],.12+q[3]/2,.1);g.add(c,esf(.2,mat(q[2],.9),q[0],.2+q[3],.06,14),esf(.16,pe,q[0]-Math.sign(q[0])*.03,.19+q[3],.14,12))});
    g.add(cx(.62,.24,.4,m,0,.26,.25,.05),cx(.5,.12,.3,mat(0xfff6e0,1),0,.42,.25,.05),esf(.13,pe,-.14,.52,.27,12));[[-1.12,.3],[1.12,.32]].forEach(q=>{g.add(esf(.2,BR,q[0],.32,q[1],12),esf(.11,mat(0x3a302a),q[0]-Math.sign(q[0])*.18,.4,q[1]+.06,10))});
    const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.17:.4;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const e=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false}),mat(OURO,.2,{metalness:.4}));e.position.set(0,2.48,.4);g.add(e);F.lu[0].push([0,2.48,.4+Z0+.65,.1]);F.lu[0][F.lu[0].length-1][1]+=1.62;F.lu[0][F.lu[0].length-1][0]=X(28.6);
    g.add(cx(3.5,1.55,1.3,mat(0xa9683a,.6),0,-.78,0,.08));g.position.set(X(28.6),1.62,Z0+.8);fixo.add(g)}
  /* cozinha: casinha de biscoito, panetone e centro de mesa */
  {const g=new T.Group(),bi=mat(0xb86a30,.85);g.add(cx(1.5,.95,1.05,bi,0,.5,0,.05),cx(2,.08,1.5,BR,0,.03,0,.03),cx(.36,.6,.08,mat(0x6b3416,.8),0,.36,.54,.05));[-1,1].forEach(s=>{const t=cx(1.25,.13,1.35,BR,s*.45,1.24,0,.05);t.rotation.z=-s*.72;g.add(t);g.add(cx(.3,.3,.06,mat(0xffe27a,.4),s*.47,.6,.54,.04))});for(let i=0;i<5;i++)[-1,1].forEach(s=>g.add(esf(.1,mat([VERM,OURO,0x4fb8ff,VERD,0xff7ab8][i],.2),s*(.12+i*.17),1.58-i*.15,.68,10)));g.add(cx(.24,.5,.24,bi,.45,1.6,-.2,.03),cx(.3,.1,.3,BR,.45,1.86,-.2,.04));g.position.set(X(8.6),1.93,Z0+1);g.scale.setScalar(.9);fixo.add(g);
    const p=new T.Group();p.add(cil(.5,.42,.6,mat(VERM,.5),0,.3,0,18),esf(.54,mat(0xa8622c,.7),0,.62,0,16),cil(.51,.51,.1,mat(OURO,.3,{metalness:.4}),0,.42,0,18));for(let i=0;i<7;i++)p.add(esf(.06,mat([VERM,0x7ccf4a,OURO][i%3],.3),Math.cos(i*2.4)*.32,1.02-(i%3)*.05,Math.sin(i*2.4)*.3,8));p.position.set(X(24.6),4.15,Z0+1);fixo.add(p);
    [-1.45,-.95].forEach((x,i)=>{fixo.add(cil(.13,.13,.7-i*.2,BR,X(18)+x,2-i*.1,Z(7.8)-.55,12),esf(.1,mat(0xffa52e,.3),X(18)+x,2.45-i*.2,Z(7.8)-.55,8));F.lu[0].push([X(18)+x,2.47-i*.2,Z(7.8)-.55,.08])})}
  /* sala: mais presentes no pé da árvore */
  [[42.6,1.3,1.1,.9,VERD,OURO],[38.5,2.9,.8,.6,OURO,VERM],[41.6,3.7,1,.75,VERM,BRAN],[42.8,2.9,.8,1.2,0x3d86ff,OURO]].forEach(q=>{const p=presente(q[2],q[3],q[4],q[5]);p.position.set(X(q[0]),0,Z(q[1]));p.rotation.y=q[0];fixo.add(p)});
  /* quarto: arvorezinha e meias na cama */
  {const a=arvore(3);a.children.filter(c=>c.isSprite).forEach(c=>a.remove(c));a.position.set(X(12.4),0,Z(13.6));fixo.add(a);for(let c=0;c<4;c++)for(let i=0;i<4;i++){const q=i*1.1+c*.6,r=(1.45-c*.27)*.66;if(Math.sin(q)>-.2)F.luz(X(12.4)+Math.cos(q)*r,.62+c*.45,Z(13.6)+Math.sin(q)*r,.07)}
    [0,1,2].forEach(i=>{const m=mat([VERM,VERD,VERM][i],.95),x=X(4.4)-1+i*1.4,z=Z(13.9)+1.3;fixo.add(cx(.34,.62,.16,m,x,.75,z,.08),cx(.56,.28,.17,m,x+.1,.45,z,.1),cx(.42,.18,.2,BR,x,1.05,z,.06))})}
  /* garagem: rena puxando o trenó e saco de presentes */
  {const g=new T.Group(),m=mat(0xa56a3a,.85),e=mat(0x6b4020,.8);const c=esf(.75,m,0,1.35,0,18);c.scale.set(1.35,.95,.85);g.add(c);[[-.6,-.35],[-.6,.35],[.6,-.35],[.6,.35]].forEach(q=>g.add(cil(.13,.11,.95,m,q[0],.5,q[1],10),cil(.14,.14,.16,e,q[0],.09,q[1],10)));const n=cil(.28,.36,.8,m,.95,1.95,0,12);n.rotation.z=-.45;g.add(n);const h=esf(.46,m,1.28,2.45,0,16);h.scale.set(1.2,.9,.9);g.add(h,esf(.2,mat(0xff2030,.15),1.85,2.42,0,12),esf(.16,BR,-1.02,1.55,0,10));[-1,1].forEach(s=>{g.add(esf(.09,mat(0x14100e,.15),1.55,2.62,s*.29,8));const o=esf(.17,m,1.02,2.68,s*.42,10);o.scale.set(.7,.6,1.4);g.add(o);const a=cil(.06,.07,.95,e,1.1,3.15,s*.34,8);a.rotation.x=s*.42;g.add(a);[[.18,3.2,.36,-.8],[-.12,3.45,.48,.7]].forEach(q=>{const b=cil(.045,.05,.5,e,1.1+q[0],q[1],s*q[2],8);b.rotation.z=q[3];g.add(b)})});const co=new T.Mesh(new T.TorusGeometry(.38,.09,8,18),mat(VERM,.5));co.position.set(.93,1.85,0);co.rotation.set(Math.PI/2,-.45,0);g.add(co,esf(.12,mat(OURO,.2,{metalness:.4}),1.28,1.68,0,10));
    g.position.set(X(10.4),0,Z(46));fixo.add(g);F.lu[1].push([X(10.4)+1.95,2.42,Z(46)+.05,.12]);
    const s=new T.Group(),sm=mat(0xb8202c,.95);const b=esf(.85,sm,0,.7,0,18);b.scale.set(1,1.05,.85);s.add(b,cil(.36,.55,.4,sm,0,1.5,0,14));const k=presente(.55,.5,OURO,VERM);k.position.set(.1,1.6,.1);k.rotation.z=.3;s.add(k);const k2=presente(.45,.6,0x3d86ff,BRAN);k2.position.set(-.35,1.5,0);k2.rotation.z=-.3;s.add(k2);s.position.set(X(5.4)-.6,1.35,Z(46));s.scale.setScalar(.9);fixo.add(s)}
  /* banheiro: patinho de gorro e globo de neve */
  {const g=new T.Group();g.add(cil(.5,.62,.34,mat(VERM,.5),0,.17,0,20),cil(.56,.56,.08,mat(OURO,.3,{metalness:.4}),0,.34,0,20));const p=new T.Mesh(new T.ConeGeometry(.24,.55,12),mat(VERD,.9));p.position.y=.72;g.add(p,cil(.44,.44,.06,BR,0,.42,0,18));const b=new T.Mesh(new T.SphereGeometry(.56,20,14),new T.MeshStandardMaterial({color:0xd8f2ff,transparent:true,opacity:.3,roughness:.03,envMapIntensity:2,depthWrite:false}));b.position.y=.8;g.add(b);g.position.set(X(13.3),1.9,Z0+.1);g.scale.setScalar(.85);fixo.add(g)}
  /* quintal: boneco de neve, luzes na árvore e montes de neve */
  {const g=new T.Group(),e=mat(0x2b2320,.6);g.add(esf(1.15,BR,0,.95,0,22),esf(.85,BR,0,2.35,0,20),esf(.62,BR,0,3.45,0,20));[-1,1].forEach(s=>{g.add(esf(.085,e,s*.21,3.6,.56,8));const b=cil(.05,.07,1.15,mat(0x6b4423,.9),s*1.15,2.7,.05,7);b.rotation.z=-s*1.05;g.add(b)});const n=new T.Mesh(new T.ConeGeometry(.11,.62,10),mat(0xff8a2a,.6));n.rotation.x=Math.PI/2;n.position.set(0,3.44,.85);g.add(n);for(let i=0;i<5;i++)g.add(esf(.05,e,-.24+i*.12,3.24-(i%4?.06:0)-(i===2?.03:0),.58,6));for(let i=0;i<3;i++)g.add(esf(.09,e,0,2.75-i*.34,.76+(i?.08:0),8));
    const c=new T.Mesh(new T.TorusGeometry(.56,.17,10,22),mat(VERM,.9));c.rotation.x=Math.PI/2;c.position.y=2.98;g.add(c,cx(.3,.95,.16,mat(VERM,.9),.38,2.5,.68,.07),cx(.32,.14,.18,BR,.38,2.12,.7,.04));g.add(cil(.72,.72,.09,e,0,3.93,0,22),cil(.44,.47,.72,e,0,4.3,0,20),cil(.48,.48,.16,mat(VERM,.6),0,4.05,0,20));g.position.set(X(34),0,Z(55.4));g.scale.setScalar(.92);g.rotation.y=-.2;fren.add(g);
    [[0,3.4,0,1.72],[-1.2,2.8,.3,1.17],[1.2,2.9,.2,1.22],[.3,4.5,-.1,1.12]].forEach((q,k)=>{for(let i=0;i<9;i++){const a=i*.7+k,y=-.55+i*.13,r=Math.sqrt(1-y*y)*q[3];if(Math.sin(a)>-.35)B.luz(X(40.4)+q[0]+Math.cos(a)*r,q[1]+y*q[3],Z(47.2)+q[2]+Math.sin(a)*r+.05,.1)}});
    [[2,57,1.2],[14.5,57.2,1.4],[28.6,57.1,1.6],[42.600,57,1.1]].forEach(q=>{const m=esf(q[2],BR,X(q[0]),0,Z(q[1]),18);m.scale.set(1.25,.3,.5);fren.add(m)})}
  /* neve no telhado, na borda e do lado de fora */
  const NV=mat(NEVE,.95);jd.add(cx(45.8,.42,1.25,NV,0,6.82,Z0-.3,.2));[[-22.3,-7.2,43.6],[22.3,-26,5.8],[22.3,-1.6,32.6]].forEach(q=>jd.add(cx(.95,.3,q[2],NV,q[0],2.86,q[1],.14)));for(let i=0;i<17;i++){const m=esf(.6+i%3*.18,NV,-21.2+i*2.65,6.92,Z0-.3,12);m.scale.set(1.5,.42,.8);jd.add(m)}
  jd.add(cx(49,.7,63,NV,0,-1.08,0,.34));
  for(let i=0;i<9;i++){const m=esf(3+i*7%5*.5,NV,-23+i*5.8,-1.25,32+(i%3)*.5,18);m.scale.set(1.5,.17,.5);jd.add(m)}
  const pin=(x,z,h)=>{const g=new T.Group();g.add(cil(.3,.36,1.2,mat(0x5a3a22,.95),0,.5,0,8));for(let i=0;i<4;i++){const r=1.75-i*.38,y=1.7+i*1.05;const c=new T.Mesh(new T.ConeGeometry(r,1.7,12),mat(i%2?0x1c6a4a:0x175a40,.95));c.position.y=y;const n=new T.Mesh(new T.ConeGeometry(r*.74,1.1,12),NV);n.position.y=y+.36;g.add(c,n)}g.position.set(x,-1.1,z);g.scale.setScalar(h/6);g.rotation.y=x;jd.add(g)};
  for(let i=0;i<17;i++)pin(-46+i*5.8+(i%2)*.9,-35-(i*5%4)*2.1,6.5+(i*3%4)*.9);[-1,1].forEach(s=>{for(let i=0;i<7;i++)pin(s*(30+(i%2)*4.6+(i%3)*.8),-24+i*8,5+(i*3%3)*.8)});
  {const p=[];for(let i=0;i<=96;i++){const u=i/96;p.push(v(-22.1+44.2*u,.42-.38*Math.abs(Math.sin(u*11*Math.PI)),Z(58)+.45))}B.fio(p,{so:1,l:.95,t:.16,dz:0})}
  const fora=tela(512,512,q=>{q.fillStyle='#dbe7fb';q.fillRect(0,0,512,512);for(let i=0;i<90;i++){const x=i*197%512,y=i*331%512,r=30+i%5*16,g=q.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,i%2?'rgba(255,255,255,.34)':'rgba(130,162,220,.3)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,512,512)}},7,5);
  const tr=B.monta(),fu=F.monta(),jf=junta(jd);const f2=junta(fren);f2.add(tr);const f1=junta(fixo);f1.add(fu);
  return{fundo:f1,frente:f2,jardim:jf,neve:fora,pi:()=>F.pi.concat(B.pi),gorro:junta((()=>{const q=new T.Group();q.add(gorro(.62));return q})()),pisca(s,esc){F.pisca(s,esc);B.pisca(s,esc)}};
}
/* tapete do corredor */
export const tapete=()=>tela(1024,320,(q,W,H)=>{q.fillStyle='#b8202f';q.fillRect(0,0,W,H);const el=(k,c,l)=>{q.beginPath();q.ellipse(W/2,H/2,W/2*k,H/2*k,0,0,7);q.strokeStyle=c;q.lineWidth=l;q.stroke()};el(.96,'#fff3d8',16);el(.87,'#1f7a48',14);
  const fl=(x,y,r)=>{q.save();q.translate(x,y);q.strokeStyle='#fff3d8';q.lineWidth=r*.13;q.lineCap='round';for(let i=0;i<6;i++){q.rotate(Math.PI/3);q.beginPath();q.moveTo(0,0);q.lineTo(0,-r);[.5,.78].forEach(k=>{q.moveTo(0,-r*k);q.lineTo(r*.24,-r*(k+.22));q.moveTo(0,-r*k);q.lineTo(-r*.24,-r*(k+.22))});q.stroke()}q.restore()};fl(150,H/2,48);fl(W-150,H/2,48);
  q.fillStyle='#fff3d8';q.font='400 104px Lil,Impact,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('Feliz Natal',W/2,H/2+6)});
