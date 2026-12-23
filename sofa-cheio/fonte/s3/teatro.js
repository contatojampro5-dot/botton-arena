/* ===== Comédia da desconfiança: quem está lado a lado se encara, disfarça, treme e pula de susto ===== */
const sorte=l=>l[Math.floor(Math.random()*l.length)];
/* direção do rosto, sempre um pouco virada para quem assiste */
export const vira=(b,dx,dz)=>{b.mira=Math.atan2(dx,Math.max(1,dz+2));b.miraY=dz<-1?.05:dz>2?-.04:0};
export class Teatro{
  constructor(){this.m={};this.t=0;this.ui=0}
  /* L: [{n,b,x,z}]  o: {foco: todos olham para ele, medo: hora do aperto} */
  anda(L,dt,o={}){
    this.t+=dt;const t=this.t,D={};L.forEach(q=>D[q.n]=q);
    L.forEach(q=>{const m=this.m[q.n]||(this.m[q.n]={ate:Math.random()*1.2,al:null,h:'neutro',de:t}),out=L.filter(k=>k.n!==q.n);
      if(o.foco!==this.fo||t>m.ate){const era=m.al;m.de=t;m.lado=Math.random()<.5?-1:1;
        if(o.foco!==undefined&&D[o.foco]&&q.n!==o.foco&&Math.random()<.82){m.h=Math.random()<.75?'desconf':'medo';m.al=o.foco;m.ate=t+1.4+Math.random()*1.6}
        else if(q.n===o.foco){m.h=Math.random()<.7?'medo':'inocente';m.al=out.length?sorte(out).n:null;m.ate=t+.7+Math.random()*.7}
        else{const r=Math.random(),me=out.filter(k=>this.m[k.n]&&this.m[k.n].al===q.n&&this.m[k.n].h==='desconf');
          if(out.length&&r<(o.medo?.42:.6)){const p=me.length&&Math.random()<.6?me[0]:Math.random()<.6?out.slice().sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[Math.floor(Math.random()*Math.min(2,out.length))]:sorte(out);m.h='desconf';m.al=p.n;m.ate=t+1.5+Math.random()*2.200}
          else if(r<.76){m.h='inocente';m.al=null;m.ate=t+1.1+Math.random()*1.3}
          else{m.h='medo';m.al=era!==null&&Math.random()<.5?era:null;m.ate=t+1+Math.random()*1.400}}}});
    this.fo=o.foco;
    /* olho no olho: a câmera chega, o silêncio pesa... e os dois pulam e disfarçam */
    L.forEach(q=>{const m=this.m[q.n],a=D[m.al],ma=a&&this.m[a.n];
      if(a&&q.n<a.n&&m.h==='desconf'&&ma.h==='desconf'&&ma.al===q.n&&o.foco===undefined){
        if(!m.du&&t>this.ui){m.du=ma.du=t;m.ate=ma.ate=t+3;this.ui=t+3.4;if(t>(this.zo||3)){this.zo=t+7.5;this.par={x:(q.x+a.x)/2,z:(q.z+a.z)/2,l:Math.abs(q.x-a.x),t}}}
        if(m.du&&t-m.du>1.7){[[m,q,a],[ma,a,q]].forEach(k=>{k[0].h='susto';k[0].de=t;k[0].du=0;k[0].ate=t+.85;k[0].al=k[2].n;k[0].dep=1;k[1].b.saltar(.7)});if(this.som)this.som()}}
      else if(m.du&&(!ma||m.h!=='desconf'))m.du=0;
      if(m.dep&&m.h!=='susto'){m.dep=0;m.h='inocente';m.ate=t+1.3;m.lado=a&&a.x>q.x?-1:1;m.al=null}});
    L.forEach(q=>{const m=this.m[q.n],a=D[m.al];q.b.humor=m.h;if(a)vira(q.b,a.x-q.x,a.z-q.z);else if(m.h==='inocente'){q.b.mira=q.b.g.rotation.y+m.lado*.55;q.b.miraY=.06}else{q.b.mira=q.b.g.rotation.y+(Math.floor(t*2.6+q.x)%2?.6:-.6);q.b.miraY=0}});
  }
  /* par em close agora, ou nada */
  close(){const p=this.par;return p&&this.t-p.t<3.1?p:null}
  larga(L){L.forEach(b=>{b.humor='neutro';b.mira=null})}
}
