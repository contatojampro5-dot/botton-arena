import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {brilho} from './cena.js';
/* ===== Fluidez na TV =====
   1. Cenário pronto: o que não se mexe é desenhado uma vez só, com luz e sombra, e guardado como imagem + profundidade.
      A cada quadro a TV só cola essa imagem e desenha os personagens por cima, passando atrás e na frente das coisas certas.
      O cenário é refeito apenas quando a câmera, a luz ou a cena mudam.
   2. As luzinhas que piscam viram um desenho só.
   3. Se ainda faltar fôlego: primeiro trava em 30 quadros constantes, depois baixa a resolução. */
const LARG=[960,1280,1600,1920,2560];
const NULO=new T.Vector2(0,0),V=new T.Vector3(),Q=new T.Quaternion(),E=new T.Vector3();
/* o que está marcado como vivo é desenhado sempre */
export const vivo=o=>{o.userData.vivo=1;return o};
/* sombra macia no chão, no lugar da sombra calculada */
let geoS,matS;export function chao(b,w=1.15,d=.8,y=.04){if(b.som)return;geoS=geoS||new T.PlaneGeometry(2,2).rotateX(-Math.PI/2);matS=matS||new T.MeshBasicMaterial({map:brilho(),color:0x0c0408,transparent:true,opacity:.8,depthWrite:false,toneMapped:false,fog:false});const m=b.som=new T.Mesh(geoS,matS);m.scale.set(w,1,d);m.position.y=y;m.renderOrder=-5;b.g.add(m)}
/* junta malhas paradas de mesmo material em uma só */
export function funde(raiz,fora=new Set()){
  raiz.updateMatrixWorld(true);const inv=raiz.matrixWorld.clone().invert(),G={},tira=[];
  const anda=o=>{if(fora.has(o)||o.userData.vivo||!o.visible)return;if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&!o.children.length){const a=o.geometry.attributes;if(a.position&&a.normal&&a.uv){const k=o.material.uuid+(o.castShadow?1:0)+(o.receiveShadow?1:0)+o.renderOrder;(G[k]=G[k]||[]).push(o)}}o.children.forEach(anda)};raiz.children.forEach(anda);
  Object.keys(G).forEach(k=>{const L=G[k];if(L.length<2)return;const gs=L.map(o=>{let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();Object.keys(g.attributes).forEach(n=>{if(n!=='position'&&n!=='normal'&&n!=='uv')g.deleteAttribute(n)});g.morphAttributes={};const m=inv.clone().multiply(o.matrixWorld);g.applyMatrix4(m);if(m.determinant()<0){const p=g.attributes;for(const n in p){const a=p[n],s=a.itemSize;for(let i=0;i<a.count;i+=3)for(let j=0;j<s;j++){const x=a.array[(i+1)*s+j];a.array[(i+1)*s+j]=a.array[(i+2)*s+j];a.array[(i+2)*s+j]=x}}}return g});
    const g=mergeGeometries(gs,false);if(!g)return;const m=new T.Mesh(g,L[0].material);m.castShadow=L[0].castShadow;m.receiveShadow=L[0].receiveShadow;m.renderOrder=L[0].renderOrder;raiz.add(m);L.forEach(o=>o.parent.remove(o))});return raiz}
class Pronto{
  constructor(r){
    this.r=r;this.ok=r.capabilities.isWebGL2;this.key='';this.sol=[];
    this.q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{c:{value:null},d:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:'uniform sampler2D c;uniform highp sampler2D d;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(c,u).rgb,1.);gl_FragDepth=texture2D(d,u).r;}',depthFunc:T.AlwaysDepth,toneMapped:false}));
    this.q.frustumCulled=false;this.q.renderOrder=-1e6;
    this.lz=new T.Points(new T.BufferGeometry(),new T.ShaderMaterial({uniforms:{t:{value:0},f:{value:1},k:{value:1},m:{value:brilho()}},vertexShader:'attribute vec3 cor;attribute vec2 a;uniform float t;uniform float f;uniform float k;varying vec4 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(480.,a.x*projectionMatrix[1][1]*k/-p.z);v=vec4(cor,(.35+.5*(.5+.5*sin(t*2.6+a.y)))*f);}',fragmentShader:'uniform sampler2D m;varying vec4 v;void main(){gl_FragColor=vec4(v.rgb,v.a*texture2D(m,gl_PointCoord).a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
    this.lz.frustumCulled=false;this.lz.renderOrder=5;this.so=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide});this.pd=new T.Matrix4()}
  tam(L,H){if(this.L===L&&this.H===H)return;this.L=L;this.H=H;[this.tc,this.rt].forEach(x=>x&&x.dispose());const t=this.tc=new T.FramebufferTexture(L,H);t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;const p=new T.DepthTexture(L,H,T.UnsignedIntType);p.minFilter=p.magFilter=T.NearestFilter;this.rt=new T.WebGLRenderTarget(L,H,{depthTexture:p,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});this.q.material.uniforms.c.value=t;this.q.material.uniforms.d.value=p;this.key=''}
  larga(){this.sol.forEach(o=>o.matrixWorldAutoUpdate=true);this.sol=[];if(this.cena){this.cena.remove(this.q);this.cena.remove(this.lz);if(this.fundo!==undefined){this.cena.background=this.fundo;this.fundo=undefined}}this.cena=null;this.key=''}
  assa(c,cam){
    const r=this.r;this.larga();this.cena=c;this.fundo=c.background;const luz=[],lz=[];
    const marca=(o,v)=>{v=v||!!o.userData.vivo;let tem=v;if(o.isLight)o.layers.enableAll();else if(!v&&o.isSprite&&o.userData.f!==undefined){o.layers.set(4);lz.push(o)}else o.layers.set(v?0:o.material&&o.material.transparent?2:1);o.children.forEach(k=>{if(marca(k,v))tem=true});return tem};
    c.children.forEach(o=>marca(o,false));
    cam.layers.set(1);cam.layers.enable(2);r.shadowMap.needsUpdate=true;r.render(c,cam);r.copyFramebufferToTexture(NULO,this.tc);
    /* profundidade do cenário, só do que é sólido */
    c.background=null;cam.layers.set(1);c.overrideMaterial=this.so;const am=r.shadowMap.enabled;r.setRenderTarget(this.rt);r.clear();r.render(c,cam);r.setRenderTarget(null);c.overrideMaterial=null;r.shadowMap.enabled=am;
    const n=lz.length,p=new Float32Array(n*3),k=new Float32Array(n*3),a=new Float32Array(n*2);let i=0;lz.forEach(o=>{let v=true;for(let q=o;q;q=q.parent)if(!q.visible)v=false;o.matrixWorld.decompose(V,Q,E);p.set([V.x,V.y,V.z],i*3);const m=o.material.color;k.set([m.r,m.g,m.b],i*3);a.set([v?E.x:0,o.userData.f],i*2);i++});const g=this.lz.geometry;g.dispose();const G=this.lz.geometry=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(p,3));G.setAttribute('cor',new T.BufferAttribute(k,3));G.setAttribute('a',new T.BufferAttribute(a,2));this.lz.visible=n>0;
    /* o que está parado nem é recalculado */
    const solta=(o,v)=>{v=v||!!o.userData.vivo;if(v)return true;let tem=false;o.children.forEach(q=>{if(solta(q,v))tem=true});if(!tem){o.matrixWorldAutoUpdate=false;this.sol.push(o)}return tem};c.children.forEach(o=>{if(!o.isLight)solta(o,false)});
    c.add(this.q,this.lz);if(this.erro===undefined){const g=r.getContext();let e=0,x;while((x=g.getError())&&e<9)e++;this.erro=e;if(e){this.ok=false;this.larga()}}
  }
  pinta(c,cam,ch,luz,t){
    const r=this.r,m=cam.matrixWorld.elements,s=r.domElement;this.tam(s.width,s.height);let k=ch+'|'+r.toneMappingExposure.toFixed(2)+cam.projectionMatrix.elements[0].toFixed(3)+cam.near;for(let i=0;i<16;i++)k+=','+m[i].toFixed(3);
    if(k!==this.key||c!==this.cena){this.assa(c,cam);if(!this.ok)return false;this.key=k;this.vez=(this.vez||0)+1}
    this.lz.material.uniforms.t.value=t;this.lz.material.uniforms.f.value=luz;this.lz.material.uniforms.k.value=s.height;cam.layers.set(0);c.background=null;r.render(c,cam);return true}
}
export class Regente{
  constructor(r){this.r=r;this.w=0;this.h=0;this.L=0;this.k=0;this.modo=0;this.v=[];this.u=0;this.pausa=0;this.pre=null;this.cena=null;this.fps=0;this.meio=false;this.teto=9999;this.p=new Pronto(r);r.shadowMap.autoUpdate=false;this.max=Math.min(3840,r.capabilities.maxTextureSize||4096)}
  /* a cena pode ser guardada pronta? */
  get fixo(){return this.p.ok&&!window.SEM_PRONTO}
  tam(w,h){this.w=w;this.h=h;this.real=Math.round(w*(window.devicePixelRatio||1));this.alvo=Math.min(this.max,Math.max(1920,Math.min(2560,this.real)));this.L=this.L?Math.min(this.L,this.alvo):1920;this.por(this.L)}
  por(L){this.L=L;this.px=0;this.zera(900)}
  aplica(L){if(this.px===L)return;this.px=L;this.r.setPixelRatio(1);this.r.setSize(L,Math.round(L*this.h/this.w),false)}
  zera(ms){this.v.length=0;this.u=0;this.pausa=performance.now()+ms}
  escolhe(m){if(m===this.modo)return;this.modo=m;this.teto=9999;this.pre=null;this.meio=m===2;this.por(m===1?Math.min(this.max,Math.max(1920,this.real)):m===2?1280:1920)}
  /* TV sem fôlego para 60: pula um quadro sim, um não, e fica em 30 constantes */
  pula(){return this.meio&&(this.alt=!this.alt)}
  pinta(c,cam,o){
    const f=o.fixo&&this.fixo;this.aplica(f?this.L:Math.min(this.L,this.mov||(this.meio?960:1280)));
    if(c!==this.cena||f!==this.f){if(!f)this.p.larga();this.cena=c;this.f=f;this.k=0;/* cena nova: tenta 60 de novo, poucas vezes */if(this.meio&&!this.modo&&(this.tent=(this.tent||0)+1)<4)this.meio=false;this.zera(1800)}
    const vez=this.p.vez;if(!f||!this.p.pinta(c,cam,o.ch||'',o.luz===undefined?1:o.luz,o.t||0)){cam.layers.enableAll();if(this.k++%3===0)this.r.shadowMap.needsUpdate=true;this.r.render(c,cam)}
    if(vez!==this.p.vez)this.u=0;this.mede()}
  mede(){
    const t=performance.now(),d=t-this.u,ok=this.u&&t>this.pausa&&d<500;this.u=t;if(!ok)return;const v=this.v;v.push(d);if(v.length<30&&!(v.length>=8&&d>70))return;
    v.sort((a,b)=>a-b);const m=v[v.length>>1];v.length=0;this.fps=Math.round(1000/m);if(window.SEM_AJUSTE||this.modo===1||document.hidden)return;
    if(!this.f){/* câmera em movimento */if(m>40)this.mov=960;return}
    if(!this.meio&&m>21){this.meio=true;this.zera(300);return}
    if(this.meio&&m>38){const n=LARG.filter(x=>x<this.L).pop();if(n&&(n>=1280||m>60)){this.teto=this.L;this.por(n)}return}
    if(!this.meio&&m<17.8&&!this.modo){const n=LARG.concat(this.alvo).find(x=>x>this.L&&x<=this.alvo);if(n&&n<this.teto){this.teto=9999;this.por(n)}}
  }
  estado(){const s=this.r.domElement;return s.width+"×"+s.height+(this.fps?", "+this.fps+" quadros/s":"")}
}
