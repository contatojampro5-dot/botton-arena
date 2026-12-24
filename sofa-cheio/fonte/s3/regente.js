/* ===== Quem cuida da nitidez na TV =====
   Numa tela de 65" borrão aparece muito mais do que uma animação um pouco menos fluida.
   Por isso, quando a TV sofre, a ordem é: sombras com menos frequência, depois só um pouco de resolução
   (nunca abaixo de 1600 pontos numa cena calma), e se baixar não ajudou, volta. Só conta quadro normal:
   engasgo de carregamento não derruba a qualidade. */
const LARG=[1280,1600,1920,2560,3200,3840];
export class Regente{
  constructor(r){this.r=r;this.w=0;this.h=0;this.L=0;this.sb=1;this.k=0;this.modo=0;this.v=[];this.u=0;this.pausa=0;this.teto=9999;this.pre=null;this.cena=null;this.fps=0;this.trava=0;r.shadowMap.autoUpdate=false;const g=r.capabilities.maxTextureSize||4096;this.max=Math.min(3840,g)}
  /* quantos pontos a tela tem de verdade; em tela comum desenha 1,33x e reduz, o que alisa as bordas */
  tam(w,h){this.w=w;this.h=h;const d=window.devicePixelRatio||1;this.real=Math.round(w*d);this.alvo=Math.min(this.max,this.real>=2500?this.real:Math.max(1920,Math.round(this.real*1.334)));if(!this.L)this.L=this.ini();this.por(Math.min(this.L,this.alvo))}
  por(L){this.L=L;this.r.setPixelRatio(1);this.r.setSize(L,Math.round(L*this.h/this.w),false);this.zera(700)}
  zera(ms){this.v.length=0;this.u=0;this.pausa=performance.now()+ms}
  escolhe(m){if(m===this.modo)return;this.modo=m;this.teto=9999;this.pre=null;this.trava=0;this.sb=1;if(m===1)this.por(this.alvo);else if(m===2){this.sb=4;this.por(Math.min(this.real,1280))}else this.por(this.ini())}
  ini(){return Math.min(this.alvo,this.real>=2500?2560:Math.max(1920,this.real))}
  degrau(s){const l=LARG.filter(x=>x<this.alvo).concat(this.alvo);if(s>0)return l.find(x=>x>this.L*1.02)||this.L;const m=l.filter(x=>x<this.L*.98);return m.length?m[m.length-1]:this.L}
  pinta(c,cam,acao){
    if(c!==this.cena||acao!==this.acao){this.cena=c;this.acao=acao;this.k=0;this.zera(2500)}
    if(this.k++%this.sb===0)this.r.shadowMap.needsUpdate=true;this.r.render(c,cam);this.mede()}
  mede(){
    const t=performance.now(),d=t-this.u;const ok=this.u&&t>this.pausa&&d<400;this.u=t;if(!ok)return;const v=this.v;v.push(d);if(v.length<45&&!(v.length>=14&&d>90))return;
    v.sort((a,b)=>a-b);const m=v[v.length>>1];v.length=0;this.fps=Math.round(1000/m);if(window.SEM_AJUSTE||this.modo||document.hidden)return;
    const lim=this.acao?38:62,p=this.pre;
    if(p){this.pre=null;
      if(p.s<0&&m>p.m*.88){/* baixar não adiantou: o gargalo não é a imagem */this.trava=t+60000;this.por(p.L);return}
      if(p.s>0&&(m>lim||m>p.m*1.45&&m>30)){this.teto=this.L;this.por(p.L);return}}
    if(m>lim*.7&&this.sb<3){this.sb=3;return}
    if(m>lim&&t>this.trava){const n=this.degrau(-1),ch=this.acao?1280:Math.min(1600,this.alvo);if(n<this.L&&n>=ch){this.pre={s:-1,m:m,L:this.L};this.teto=Math.min(this.teto,this.L);this.por(n)}else if(this.sb<8)this.sb=8;return}
    if(m<24){const n=this.degrau(1);if(n>this.L&&n<this.teto){this.pre={s:1,m:m,L:this.L};this.por(n)}}
  }
  estado(){return this.r.domElement.width+"×"+this.r.domElement.height+(this.fps?", "+this.fps+" quadros/s":"")}
}
