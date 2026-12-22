/* Seguimiento de voz palabra por palabra. Lo usan laminas.js (oye y avanza) y laminas-tele.html (marca la palabra).
   VOZ.trozos(html)  -> partes del texto: {h:html crudo} o {t:token, k:índice de su primera palabra, c:cuántas palabras}
   VOZ.palabras(L)   -> lista plana [{w,i,s,k}] de todo el guion
   VOZ.busca(W,p,H)  -> índice de la palabra del guion donde va la lectura (o -1) */
(function(){
const UNI=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciseis','diecisiete','dieciocho','diecinueve','veinte'];
const NUM={un:'1',una:'1',treinta:'30',cuarenta:'40',cincuenta:'50',sesenta:'60',setenta:'70',ochenta:'80',noventa:'90',cien:'100',ciento:'100',mil:'1000',doscientos:'200',trescientos:'300',quinientos:'500'};
UNI.forEach((w,i)=>NUM[w]=String(i));['uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve'].forEach((w,i)=>NUM['veinti'+w]=String(21+i));NUM.veintiun=NUM.veintiuno;
const ALIAS={cloud:'claude',clod:'claude',clot:'claude',claud:'claude',clode:'claude',klaus:'claude',claus:'claude',cloude:'claude',kode:'code',cod:'code',coud:'code',coat:'code',cold:'code',chatgpt:'chatgpt',gpt:'chatgpt',droblez:'drobles'};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ñ/g,'n').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean).map(w=>NUM[w]||ALIAS[w]||w);
function trozos(html){const out=[];let k=0;for(const seg of String(html).split(/(<i>.*?<\/i>|<br>)/)){if(!seg)continue;if(seg[0]==='<'){out.push({h:seg});continue}
 for(const t of seg.split(/(\s+)/)){if(!t)continue;if(/^\s+$/.test(t)){out.push({h:t});continue}const c=norm(t).length;out.push({t,k,c});k+=c}}return out}
function palabras(L){const W=[];L.forEach((x,i)=>(x.n||[]).forEach((n,s)=>{let k=0;for(const seg of String(n).replace(/<i>.*?<\/i>|<br>/g,' ').split(/\s+/))for(const w of norm(seg))W.push({w,i,s,k:k++})}));return W}
const lev=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]};
function igual(a,b){if(a===b)return 1;const n=Math.min(a.length,b.length);if(n<4)return 0;if(a.slice(0,5)===b.slice(0,5)&&n>=5)return .9;const d=lev(a,b);return d<=1||(n>=7&&d<=2)?.85:0}
const peso=w=>w.length>=4||/^\d+$/.test(w)?1:.35;
/* alinea las últimas palabras oídas H con el guion terminando en W[j]; la última palabra del guion debe coincidir con una de las 2 últimas oídas */
function puntaje(W,j,H,ext=4){const a=Math.max(0,j-H.length-ext),G=W.slice(a,j+1).map(x=>x.w),n=H.length,m=G.length;
 const D=Array.from({length:n+1},()=>new Float64Array(m+1));for(let x=1;x<=n;x++)for(let y=1;y<=m;y++){const e=igual(H[x-1],G[y-1]);D[x][y]=Math.max(D[x-1][y],D[x][y-1],e?D[x-1][y-1]+e*peso(G[y-1]):0)}
 const ult=G[m-1];let ok=0;for(let x=Math.max(0,n-2);x<n;x++)if(igual(H[x],ult))ok=1;return ok?D[n][m]:0}
function busca(W,p,H){if(!H.length||!W.length)return -1;H=H.slice(-8);let mejor=-1,mp=0;const lo=Math.max(0,p-6),hi=Math.min(W.length-1,p+30);
 const ya=W[Math.max(0,p-1)];for(let j=lo;j<=hi;j++){const cruza=W[j].i!==ya.i||W[j].s!==ya.s,sc=puntaje(W,j,H),lejos=j-p,cerca=cruza&&lejos<=3,necesita=j<p-1?3.2:lejos>14?3:lejos>6||cruza?(cerca?2:2.3):1.6;if(sc<necesita||puntaje(W,j,H.slice(-4),-1)<(cruza?(cerca?1.7:2):1.3))continue;
  const v=sc-Math.abs(lejos)*.02;if(v>mp){mp=v;mejor=j}}return mejor}
/* rescate: solo cerca (hasta 160 palabras adelante o atrás) y con una frase clara y única */
function rescate(W,p,H){H=H.slice(-8);if(H.length<5)return -1;const ua=H[H.length-1],ub=H[H.length-2],lo=Math.max(0,p-160),hi=Math.min(W.length-1,p+160);let mejor=-1,mp=0,seg=0;
 for(let j=lo;j<=hi;j++){if(j>=p-6&&j<=p+30)continue;const u=W[j].w;if(u.length<4||!(igual(ua,u)||igual(ub,u)))continue;const sc=puntaje(W,j,H,2);if(sc<4.2||puntaje(W,j,H.slice(-4),-1)<2.6)continue;const v=sc-Math.abs(j-p)*.004-(j<p?.3:0);if(v>mp){seg=Math.max(seg,mp);mp=v;mejor=j}else seg=Math.max(seg,v)}
 return seg>mp*.9?-1:mejor}
/* vigilantes: el estado E={vp} lleva la posición. Un salto grande solo se acepta cuando la persona sigue leyendo lo que viene después. */
function sigue(E,W,H){let j=busca(W,E.vp,H);
 if(j<0){E.perdido=(E.perdido||0)+1;if(E.perdido<6)return -1;j=rescate(W,E.vp,H);if(j<0)return -1}
 const d=j-E.vp;
 if(d>10||d<-4){if(E.cand!=null&&j>E.cand&&j<=E.cand+16){E.cand=null}else{if(E.cand==null||j<E.cand||j>E.cand+16)E.cand=j;return -1}}else E.cand=null;
 E.perdido=0;E.vp=j+1;return j}
const VOZ={norm,trozos,palabras,busca,rescate,sigue,igual};
if(typeof module!=='undefined')module.exports=VOZ;else window.VOZ=VOZ;
})();
