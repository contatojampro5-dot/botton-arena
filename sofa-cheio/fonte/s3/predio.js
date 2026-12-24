import * as T from 'three';
import {funde} from './regente.js';
import {Boneco,M,COR} from './boneco.js';
import {cx,cil,esf,tela,brilho,luzinha,arvore,floco,COLUZ} from './cena.js';
import {Fagulha} from './cobra.js';
import {VOOS,RV,selo} from './cenas.js';
/* ===== O prédio visto da rua: o expulso sai voando pela sacada, de paraquedas ===== */
const AN=5.4,NA=9,YF=AN*6,LG=23,rnd=(a,b)=>a+Math.random()*(b-a),sua=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};
export const TP={corte:3,lanca:5,abre:6.15,chao:10.4};
export class Predio{
  constructor(env,natal){
    const c=this.c=new T.Scene();c.environment=env;this.n=natal;
    c.background=tela(16,512,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);[[0,'#0a1236'],[.45,'#1c2c66'],[.75,'#40508f'],[1,'#8a7aa8']].forEach(k=>g.addColorStop(k[0],k[1]));q.fillStyle=g;q.fillRect(0,0,w,h)});c.fog=new T.Fog(0x33457f,75,190);
    this.cam=new T.PerspectiveCamera(32,16/9,1,260);this.o=new T.Vector3();this.p=new T.Vector3();
    c.add(new T.HemisphereLight(0xbcd0ff,0x6a5a70,1.05));const s=this.sol=new T.DirectionalLight(0xdfe8ff,1.9);s.castShadow=true;s.shadow.mapSize.set(1536,1536);s.shadow.normalBias=.04;s.shadow.bias=-.0005;Object.assign(s.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:120});c.add(s,s.target);
    const pa=M(0xd9c3a0,{roughness:.95}),pb=M(0xb9694a,{roughness:.95}),la=M(0xf3ead9,{roughness:.8}),ca=M(0x8a8f9c,{roughness:.6,metalness:.3}),nv=M(0xf6faff,{roughness:.95,envMapIntensity:.4}),vd=new T.MeshStandardMaterial({color:0xa9d8f0,transparent:true,opacity:.2,roughness:.05,depthWrite:false});
    /* corpo do prédio */
    const H=AN*NA;c.add(cx(LG,H,14,pa,0,H/2,-7.6,.1));[-1,1].forEach(k=>c.add(cx(2.2,H+1.6,15,pb,k*(LG/2+.9),H/2+.6,-7.3,.12)));c.add(cx(LG+5,.9,16,la,0,H+.5,-7.2,.15),cx(LG+4.4,.6,15.4,nv,0,H+1.15,-7.2,.25));
    const cz=cx(6,4.4,6,pb,-5,H+3,-8,.1);c.add(cz,cx(6.6,.6,6.6,nv,-5,H+5.4,-8,.25),cil(2,2,4,M(0x6f86a8,{roughness:.6}),6,H+3.2,-8),cil(2.15,1.9,.6,nv,6,H+5.3,-8));for(let i=0;i<26;i++){const k=esf(rnd(.4,.8),nv,-LG/2-1.6+i*1.03,H+1.4,.1,10);k.scale.set(1.3,.5,.8);c.add(k)}
    /* janelas: cada apartamento com a sua luz */
    const sala=(a,b,k)=>tela(512,256,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);q.fillStyle=g;q.fillRect(0,0,w,h);if(k!==9){q.fillStyle='rgba(70,30,20,.5)';if(k%3===0){q.fillRect(300,120,120,80);q.fillRect(330,80,60,40)}if(k%3===1){q.fillRect(150,150,170,55);q.fillRect(150,120,22,60);q.fillRect(298,120,22,60)}if(k%3===2){q.beginPath();q.moveTo(350,60);q.lineTo(400,205);q.lineTo(300,205);q.fill();q.fillStyle='rgba(255,220,90,.9)';q.fillRect(343,50,14,14)}q.fillStyle='rgba(255,250,235,.8)';q.beginPath();q.moveTo(230,0);q.lineTo(282,0);q.lineTo(272,34);q.lineTo(240,34);q.fill()}q.fillStyle=k===9?'rgba(120,140,190,.5)':'rgba(255,240,215,.62)';[0,1].forEach(z=>{for(let i=0;i<5;i++)q.fillRect(z?w-14-i*17:i*17,0,12,h)});q.fillStyle='#efe6d6';[0,170,341,506].forEach(x=>q.fillRect(x,0,7,h));q.fillRect(0,0,w,8);q.fillRect(0,h-8,w,8)}),mb=t=>new T.MeshBasicMaterial({map:t});
    const V=[mb(sala('#ffdc8f','#ff9f4a',0)),mb(sala('#ffe9b8','#ffb765',1)),mb(sala('#ffd0a0','#f08a5a',2)),mb(sala('#1a2448','#0f1631',9)),mb(sala('#9fd8ff','#5a86d8',1))],qual=[1,3,0,4,2,1,0,3,2];
    const pp=[],cor=[];this.pis=[0,1,2,3].map(i=>new T.MeshBasicMaterial({color:COLUZ[i],toneMapped:false}));
    for(let i=0;i<NA;i++){const y=i*AN;const w=new T.Mesh(new T.PlaneGeometry(LG-4,3.7),V[i===6?1:qual[i]]);w.position.set(0,y+2.35,-.56);c.add(w);
      if(i){c.add(cx(LG,.5,4.2,la,0,y+.05,1.6,.08),cx(LG,.16,.2,ca,0,y+1.17,3.6,.05),cx(LG-.6,.12,.36,nv,0,y+1.29,3.58,.05));const g=cx(LG-.2,.85,.08,vd,0,y+.72,3.6,.02);g.castShadow=false;c.add(g);[-1,1].forEach(k=>c.add(cx(.22,1.05,4,ca,k*(LG/2-.12),y+.72,1.6,.05)));
        /* luzinhas de Natal na borda */
        if(natal)for(let k=0;k<=30;k++)pp.push([-LG/2+.4+k*(LG-.8)/30,y+.02-.42*Math.abs(Math.sin(k/30*Math.PI*6)),3.85,(k+i)%4])}}
    this.lz=[0,1,2,3].map(k=>{const L=pp.filter(p=>p[3]===k),m=new T.InstancedMesh(new T.SphereGeometry(.15,8,6),this.pis[k],Math.max(1,L.length)),o=new T.Object3D();L.forEach((p,i)=>{o.position.set(p[0],p[1],p[2]);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.frustumCulled=false;c.add(m);return m});
    /* a nossa sacada, toda enfeitada */
    if(natal){const a=arvore(3.1);a.position.set(-9.2,YF+.3,1.4);c.add(a);[-10.9,10.9].forEach(x=>{for(let i=0;i<6;i++)c.add(luzinha(COLUZ[i%4],1.5,x,YF+.9+i*.75,3.4,.7))});c.add(luzinha(0xffc060,13,0,YF+3,1.5,.34))}
    /* portaria e rua */
    const as=M(0x4a5266,{roughness:.9});c.add(cx(9,.7,5.4,la,0,4.6,2.200,.12),cx(9.4,.4,5.8,nv,0,5.05,2.2,.18));[-1,1].forEach(k=>c.add(cil(.28,.28,4.4,la,k*3.9,2.2,4.2,14)));const pt=cx(4.4,3.8,.2,M(0x7a4a2a,{roughness:.5}),0,1.9,-.35,.06);c.add(pt,luzinha(0xffd890,9,0,3.4,3,.5));
    const ch=new T.Mesh(new T.PlaneGeometry(260,120),nv);ch.rotation.x=-Math.PI/2;ch.position.set(0,0,30);ch.receiveShadow=true;c.add(ch);const ru=cx(260,.1,9,as,0,.0,27,.03);ru.castShadow=false;c.add(ru);for(let i=-14;i<15;i++){const f=cx(3.2,.04,.34,nv,i*7,.08,27,.01);f.castShadow=false;c.add(f)}
    [-24,29,44].forEach((x,i)=>{const g=new T.Group();g.add(cil(.16,.22,7.5,M(0x2b3142),0,3.75,0,10),cx(1.7,.22,.3,M(0x2b3142),.7,7.4,0,.05),luzinha(0xffd890,7,1.4,7,0,.75));g.position.set(x,0,20.5);c.add(g)});
    [[-15,0xd8433a],[15.5,0x3a86c8]].forEach(q=>{const g=new T.Group(),m=M(q[1],{roughness:.3}),v=M(0x1c2536,{roughness:.1}),r=M(0x14161c);g.add(cx(6,1.25,2.700,m,0,1.1,0,.35),cx(3.3,1.1,2.4,v,-.2,2.1,0,.35),cx(3.1,.45,2.4,nv,-.2,2.75,0,.2),cx(1.4,.25,2.4,nv,2.2,1.8,0,.12));[-1.9,1.9].forEach(x=>[-1.2,1.2].forEach(z=>{const w=cil(.6,.6,.4,r,x,.6,z,18);w.rotation.x=Math.PI/2;g.add(w)}));g.position.set(q[0],0,20);c.add(g)});
    const pin=(x,z,e)=>{const g=arvore(6);g.scale.setScalar(e);g.position.set(x,0,z);c.add(g);return g};pin(-10.5,9,1.1);this.pinA=pin(20.5,8,1.35);pin(-22,10,1.5);
    /* monte de neve: o alvo */
    this.mt=new T.Group();[[0,0,3.2,.62],[2.2,.5,1.9,.5],[-2.3,.3,2.1,.45],[.4,1.6,2,.4]].forEach(q=>{const e=esf(q[2],nv,q[0],0,q[1],22);e.scale.y=q[3];e.receiveShadow=true;this.mt.add(e)});this.mt.position.set(4,0,13.5);c.add(this.mt);
    /* vizinhança */
    const jan=(a,k)=>tela(128,256,(q,w,h)=>{q.fillStyle=a;q.fillRect(0,0,w,h);for(let y=0;y<14;y++)for(let x=0;x<6;x++){const r=(x*7+y*13+k*5+x*y)%5;q.fillStyle=r<2?'#ffd587':r===2?'#8fb4ea':'#1d2850';q.fillRect(9+x*19.5,9+y*17.6,11,10)}});
    [[-38,46,-24,20,0],[-19,34,-40,17,1],[36,40,-22,19,2],[60,54,-36,24,3],[-64,58,-38,24,4],[20,60,-60,22,5],[84,38,-30,20,6],[-88,40,-30,20,7]].forEach(q=>{const m=new T.Mesh(new T.BoxGeometry(q[3],q[1],14),new T.MeshStandardMaterial({map:jan(['#46517f','#59507a','#3f5a80'][q[4]%3],q[4]),roughness:1,emissive:0xffffff,emissiveMap:jan('#0a0d18',q[4]),emissiveIntensity:.55}));m.position.set(q[0],q[1]/2,q[2]);c.add(m);const n=cx(q[3]+.6,1,14.6,nv,q[0],q[1]+.4,q[2],.3);n.castShadow=false;c.add(n)});
    const lu=new T.Mesh(new T.CircleGeometry(7,48),new T.MeshBasicMaterial({color:0xfff3cf,fog:false,toneMapped:false}));lu.position.set(-46,82,-110);c.add(lu);const hl=luzinha(0xffeec0,46,-46,82,-109,.4);hl.material.fog=false;c.add(hl);
    const es=new Float32Array(180*3);for(let i=0;i<180;i++){es[i*3]=rnd(-150,150);es[i*3+1]=rnd(35,130);es[i*3+2]=-120}const eg=new T.BufferGeometry();eg.setAttribute('position',new T.BufferAttribute(es,3));c.add(new T.Points(eg,new T.PointsMaterial({color:0xffffff,size:1.1,map:brilho(),transparent:true,depthWrite:false,fog:false})));
    if(natal){this.nev=floco(520,90,62,60);this.nev.position.set(0,0,18);c.add(this.nev)}
    /* vizinhos curiosos */
    this.viz=[[4,5,[3,9,1,1,2]],[7.400,5,[1,11,0,0,8]],[-3.5,4,[5,7,2,5,12]],[8.200,3,[4,4,5,4,11]],[5.200,3,[0,2,3,3,6]],[-6,2,[2,6,0,2,3]],[7,1,[3,3,4,1,1]]].map(q=>{const b=new Boneco(q[2]);b.g.position.set(q[0],q[1]*AN+.3,2);b.g.scale.setScalar(1.12);b.y=q[1]*AN;c.add(b.g);return b});
    /* paraquedas */
    this.pq=new T.Group();this.cp=new T.Mesh(new T.SphereGeometry(3.7,40,14,0,Math.PI*2,0,1.3),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.75}));this.cp.scale.y=.78;this.cp.position.y=3.6;this.cp.castShadow=true;this.pq.add(this.cp);this.txs=[this.pano(true),this.pano(false)];this.cb=new T.Group();for(let i=0;i<10;i++){const a=i/10*6.2832,p=new T.Vector3(Math.cos(a)*3.55,4.35,Math.sin(a)*3.55),l=p.length()-.4,m=cil(.03,.03,l,M(0xf7f1e4));m.castShadow=false;m.position.copy(p).multiplyScalar(.5).add(new T.Vector3(0,.4,0));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(p.x,p.y-.8,p.z).normalize());this.cb.add(m)}this.pq.add(this.cb);c.add(this.pq);
    this.fg=new Fagulha(150);c.add(this.fg.m);this.gt={};
    {const ex=new Set();Object.keys(this).forEach(k=>{const v=this[k];(Array.isArray(v)?v:[v]).forEach(o=>o&&o.isObject3D&&o!==c&&ex.add(o))});funde(c,ex)}
  }
  /* o próprio paraquedas conta quem era: gelo ou inocente */
  pano(mau){return tela(1024,256,(q,w,h)=>{const A=mau?['#1d5fae','#e9f6ff']:['#fff6e0','#ffc93c'];for(let i=0;i<16;i++){q.fillStyle=A[i%2];q.fillRect(i*w/16,0,w/16+1,h)}q.fillStyle=mau?'#0d3a78':'#e0263b';q.fillRect(0,h-26,w,26);for(let k=0;k<4;k++){const x=k*w/4+w/4*0+0,y=h*.6;q.save();q.translate((x+w/4)%w,y);q.scale(1.15,.72);q.beginPath();q.arc(0,0,74,0,7);q.fillStyle=mau?'#0d3a78':'#fff';q.fill();if(mau){q.strokeStyle='#dff4ff';q.lineWidth=11;q.lineCap='round';for(let i=0;i<6;i++){q.save();q.rotate(i*Math.PI/3);q.beginPath();q.moveTo(0,0);q.lineTo(0,-56);q.moveTo(-16,-46);q.lineTo(0,-31);q.lineTo(16,-46);q.stroke();q.restore()}}else{q.fillStyle='#e0263b';q.beginPath();q.moveTo(0,48);q.bezierCurveTo(-78,-6,-42,-58,0,-22);q.bezierCurveTo(42,-58,78,-6,0,48);q.fill();q.strokeStyle='#ffc93c';q.lineWidth=9;q.beginPath();q.ellipse(0,-54,36,10,0,0,7);q.stroke()}q.restore()}})}
  poe(ids,quem,fora,cn){this.cn=cn||0;[1,2,3,4].forEach(k=>{const o=this['o'+k];if(o){o.visible=false;if(o.k)o.k.visible=false;if(o.b&&o.b.isGroup)o.b.visible=false}});this.mt.visible=true;this.pinA.rotation.z=0;Object.keys(this.gt).forEach(n=>this.c.remove(this.gt[n].g));this.gt={};const L=ids.filter(n=>n!==fora);const N=L.length,e=Math.min(2.200,19/Math.max(1,N));[...L,fora].forEach((n,i)=>{const b=new Boneco(quem(n).look);b.x0=n===fora?0:(i-(N-1)/2)*e+(i<N/2?-.9:.9);b.g.position.set(b.x0,YF+.3,2.1);b.g.scale.setScalar(1.15);this.gt[n]=b;this.c.add(b.g)});this.fora=fora;this.fx={}}
  uma(k,f){if(!this.fx[k]){this.fx[k]=1;f()}}
  /* te: segundos desde o resultado; mau: era o traidor? */
  quadro(t,dt,te,mau,toca){
    const s=t/1000,F=this.gt[this.fora],g=F.g,P=g.position;let ab=0,cy=1,cam=null;const L=TP.lanca,A=TP.abre,C=TP.chao,u=te-L;
    const vx=2.6,vz=9.2,vy=8.5,G=20,ya=YF+1.9,ta=A-L,xa=vx*ta,yq=ya+vy*ta-G*ta*ta/2,za=2.6+vz*ta;F.pose='pe';F.vel=0;F.dir=0;
    if(te<L){/* balança: um, dois... */const b=Math.max(0,te-L+1.5),k=Math.sin(b*8.4)*Math.min(1,b);P.set(0,YF+1.75+Math.abs(k)*.15,2.4+k*.75);g.rotation.set(k*.32,0,0);F.humor='medo';F.mira=Math.floor(s*3)%2?.7:-.7;F.pose='festa'}
    else if(this.cn){const cai=G2=>{this.uma('v',()=>{toca('grito');this.fg.solta(0,YF+1.5,3,[0xffffff,0xffc93c],22,7,1.2)});P.set(vx*u,ya+vy*u-G2*u*u/2,2.6+vz*u);g.rotation.set(-u*7.5,0,u*2.2);F.humor='susto';F.mira=0;F.pose='festa'},neve=q=>{const e=te-q;this.uma('c',()=>{toca('poff');this.fg.solta(4,1.4,14.5,0xffffff,60,10,2.300)});P.set(4,4.05-Math.min(.6,e*4)+Math.sin(s*7)*.03,14.3);g.rotation.set(Math.PI,0,Math.sin(s*9)*.07);F.pose='pe';F.vel=1.9;F.humor='susto';F.mira=null};
      cam=VOOS[this.cn].call(this,{te,t,dt,mau,toca,F,P,g,s,cai,neve})||{ap:[1+(te-11)*.6,4.6,34-(te-11)*3],ao:[5.2,3.300,12],r:3.6}}
    else if(te<A){this.uma('v',()=>{toca('grito');this.fg.solta(0,YF+1.5,3,[0xffffff,0xffc93c],22,7,1.2)});P.set(vx*u,ya+vy*u-G*u*u/2,2.6+vz*u);g.rotation.set(-u*7.5,0,u*2.2);F.humor='susto';F.mira=0;F.pose='festa'}
    else if(te<C){this.uma('a',()=>{toca('pano');this.fg.solta(P.x,P.y+3,P.z,mau?[0xbfeaff,0xffffff,0x3a86ff]:[0xffc93c,0xffffff,0xff5a5f],46,11,1.5)});const v=(te-A)/(C-A),e=te-A;ab=e<.16?e/.16*1.22:1+.22*Math.exp(-(e-.16)*6)*Math.cos((e-.16)*16);const y1=1.1,k=v;P.y=yq+(y1-yq)*k+Math.exp(-e*4)*Math.sin(e*14)*.8;const bal=Math.sin(e*2.1)*Math.min(1,e);P.x=xa+(4-xa)*sua(v)+bal*2.1*(1-v*v);P.z=za+(13.7-za)*v;g.rotation.set(0,0,Math.cos(e*2.1)*.24*(1-v*.6));F.pose='festa';F.humor=e<.7?'susto':mau?'desconf':'medo';F.mira=e<.7?0:Math.floor(e*1.3)%2?.6:-.6;F.pulo=0}
    else{const e=te-C;this.uma('c',()=>{toca('poff');this.fg.solta(4,1.4,14.5,0xffffff,60,10,2.300)});ab=1;cy=Math.max(.34,1-e*1.1);P.set(4,4.05-Math.min(.6,e*4)+Math.sin(s*7)*.03,14.3);g.rotation.set(Math.PI,0,Math.sin(s*9)*.07);F.pose='pe';F.vel=1.9;F.humor='susto';F.mira=null}
    F.anima(dt,t);
    this.pq.visible=ab>0;if(ab>0){this.cp.material.map=this.txs[mau?0:1];if(this.mp!==mau){this.mp=mau;this.cp.material.needsUpdate=true}if(te<C){this.pq.position.set(P.x,P.y+1.2,P.z);this.pq.rotation.copy(g.rotation);this.pq.scale.set(ab,ab,ab);this.cb.visible=true;this.cp.position.y=3.6}else{const e=te-C;this.cb.visible=false;this.pq.rotation.set(.1*Math.min(1,e*2),e<1?e*.4:.4,-.1*Math.min(1,e*1.5));this.pq.position.set(4+Math.min(6.4,e*6),Math.max(.1,3.4-e*3.600),13.4);this.pq.scale.set(1+Math.min(.12,e*.2),cy,1+Math.min(.12,e*.2));this.cp.position.y=-.7}}
    /* a família na grade */
    const solto=te>=RV[this.cn];Object.keys(this.gt).forEach((n,i)=>{if(+n===this.fora)return;const b=this.gt[n],emp=te<L&&te>L-1.5;b.g.position.x=b.x0+(emp?-Math.sign(b.x0)*.25:0);b.g.position.z=2.1+(emp?Math.sin((te-L+1.5)*8.4)*.35:0)+(te>L?.35:0);b.pose=te>L&&te<L+.8?'festa':solto?(mau?'festa':'triste'):'pe';b.humor=te<L?'desconf':!solto?'susto':mau?'neutro':te<RV[this.cn]+1.6?'susto':'medo';b.mira=te<L?(b.x0<0?.8:-.8):solto&&!mau?(Math.floor(s*2+i)%2?.6:-.6):null;b.anima(dt,t)});
    /* vizinhos: ninguém esperava por isso */
    this.viz.forEach((b,i)=>{const d=P.y-b.y,perto=te>L&&d<7&&d>-9;if(perto){if(!b.vi){b.vi=1;b.saltar(.7)}b.humor=d>-3?'susto':'desconf';b.mira=Math.atan2(P.x-b.g.position.x,Math.max(2,P.z-4));b.miraY=d>1?.05:-.05}else{b.humor=d<=-9&&te>L?'inocente':'neutro';b.mira=null;if(te<L)b.vi=0}b.pose='pe';b.anima(dt,t)});
    this.pis.forEach((m,i)=>m.color.setHex(COLUZ[i]).multiplyScalar(.45+.75*(.5+.5*Math.sin(s*3+i*1.6))));if(this.nev)this.nev.anima(dt*1.6);this.fg.anima(dt);
    /* câmera: o prédio inteiro, chega na sacada, desce junto e termina na neve */
    const p=this.p,o=this.o;let ap,ao;const w=sua((te-TP.corte-.5)/1.2);
    if(te<L+.35){ap=[24-17*w,YF-7+8.5*w,78-56.5*w];ao=[1-.8*w,YF-7+8.9*w,1.500*w]}
    else if(cam){ap=cam.ap;ao=cam.ao}
    else if(te<C-.35){ap=[P.x*.5-3,P.y+3.2,45];ao=[P.x*.72,P.y+2.500,6]}
    else{const e=te-C;ap=[1+e*.6,4.6,34-e*3];ao=[5.2,3.300,12]}
    const r=te<L+.35||!this.ini?1:1-Math.exp(-dt*(cam?cam.r||5:te<C-.35?4.6:3.6));p.x+=(ap[0]-p.x)*r;p.y+=(ap[1]-p.y)*r;p.z+=(ap[2]-p.z)*r;o.x+=(ao[0]-o.x)*r;o.y+=(ao[1]-o.y)*r;o.z+=(ao[2]-o.z)*r;this.ini=true;this.cam.position.copy(p);if(!cam&&te>C&&te<C+.35)this.cam.position.y+=(Math.random()-.5)*.5;this.cam.lookAt(o);
    this.sol.target.position.set(0,o.y,4);this.sol.position.set(-16,o.y+30,38);
  }
}
