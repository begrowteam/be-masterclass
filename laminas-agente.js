/* Agente de cambios: texto, dictado por voz y adjuntos (imágenes, PDF, Word, texto). Nada se aplica aquí:
   el pedido va al buzón y lo atiende agente_masterclass.py, que solo toca la parte de quien pide. */
const AS=(()=>{
{const k=location.hash.match(/[#&]k=([^&]+)/);if(k){localStorage.lamCod=decodeURIComponent(k[1]);history.replaceState(null,'',location.pathname+location.search+'#1.0')}}
const IC={clip:'<svg viewBox="0 0 24 24"><path d="M21 12.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8L13.5 4.4a3.7 3.7 0 0 1 5.2 5.2l-8.9 8.9a1.8 1.8 0 0 1-2.6-2.6l8.2-8.2"/></svg>',doc:'<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5"/></svg>'};
document.body.insertAdjacentHTML('beforeend',`<div id="as"><div class="ah"><img src="img/be.svg" alt="">Pedir un cambio<button id="asx" title="Cerrar">×</button></div><div id="asm"></div><div id="asf"></div><div class="ae"><button id="asad" title="Adjuntar imagen o documento">${IC.clip}</button><textarea id="ast" rows="1" placeholder="Escriba, hable o adjunte…"></textarea><button id="asmi" title="Hablar">${ico('mic')}</button><button id="asen" title="Enviar">${ico('send')}</button></div><div class="nota">Imágenes, PDF, Word o texto · máximo 3, de 4 MB</div><input id="asin" type="file" multiple hidden accept="image/*,.pdf,.doc,.docx,.rtf,.txt,.md,.csv"></div>`);
const as=$('#as'),m=$('#asm'),ta=$('#ast'),K='lamChat_'+P,esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const DOC=['pdf','doc','docx','rtf','txt','md','csv'];let ad=[],oyeR=null,ocu=false,pend=null,pideCod=false;
const lee=()=>{try{return JSON.parse(localStorage[K]||'[]')}catch{return[]}};
const bu=(q,h)=>{const d=document.createElement('div');d.className='bu '+q;d.innerHTML=h;m.appendChild(d);m.scrollTop=m.scrollHeight;return d};
const di=(q,t,g=true)=>{bu(q,esc(t));if(g)localStorage[K]=JSON.stringify([...lee(),{q,t}].slice(-30))};
const tit=()=>{const x=L[I],v=x.h||x.lead||x.pill||x.a?.[0]||'';return[].concat(v).join(' ').replace(/[*]/g,'')||'lámina '+(I+1)};
function abre(si){const on=si??!as.classList.contains('on');as.classList.toggle('on',on);$('#ba')?.classList.toggle('on',on);ajuste();if(!on){calla();return}
 if(!m.children.length){lee().forEach(x=>bu(x.q,esc(x.t)));bu('ag',`Hola, ${esc(D.nombre.split(' ')[0])}. Vaya a la lámina que quiere cambiar y dígame qué le ponemos, qué le quitamos o qué dice distinto.<small>También cambio lo que se lee en el teleprompter. Para devolver el último cambio, escriba «deshacer».</small>`)}
 m.scrollTop=m.scrollHeight}
/* voz */
function calla(){const r=oyeR;oyeR=null;if(r){r.onend=null;try{r.stop()}catch{}}as.classList.remove('oye');ta.placeholder='Escriba, hable o adjunte…'}
function habla(){if(oyeR)return calla();if(ocu)return;const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){bu('ag','El audio funciona en Google Chrome o Safari.');return}
 if(rec)voz();const r=new R(),base=ta.value.trim()?ta.value.trim()+' ':'';let fijo='';r.lang='es-CO';r.continuous=true;r.interimResults=true;
 r.onresult=e=>{let p='';for(let n=e.resultIndex;n<e.results.length;n++){const t=e.results[n][0].transcript;if(e.results[n].isFinal)fijo+=t.trim()+' ';else p+=t}ta.value=base+fijo+p;alto()};
 r.onerror=e=>{if(e.error==='not-allowed'||e.error==='audio-capture'){calla();bu('ag','Falta permitir el micrófono: es el ícono junto a la dirección de la página.')}};r.onend=()=>{if(oyeR===r)calla()};
 oyeR=r;try{r.start();as.classList.add('oye');ta.placeholder='Lo escucho… toque el micrófono al terminar'}catch{calla()}}
const alto=()=>{ta.style.height='auto';ta.style.height=Math.min(140,ta.scrollHeight)+'px'};
/* adjuntos */
const b64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(f)});
async function suma(fs){for(const f of fs){if(ad.length>=3){bu('ag','Son máximo 3 archivos por pedido.');break}const ext=f.name.split('.').pop().toLowerCase();
 try{if(f.type.startsWith('image/')){const im=await createImageBitmap(f),k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);const u=c.toDataURL('image/jpeg',.84);ad.push({nombre:f.name.slice(0,80),tipo:'jpg',datos:u.split(',')[1]})}
 else if(DOC.includes(ext)){if(f.size>4e6){bu('ag',esc(f.name)+' pesa más de 4 MB.');continue}if(!f.size){bu('ag',esc(f.name)+' está vacío.');continue}ad.push({nombre:f.name.slice(0,80),tipo:ext,datos:await b64(f)})}
 else bu('ag','No leo archivos .'+esc(ext)+'. Mándelo como imagen, PDF, Word o texto.')}catch{bu('ag','No pude leer '+esc(f.name)+'.')}}pinta()}
const ficha=a=>a.tipo==='jpg'?`<img src="data:image/jpeg;base64,${a.datos}" alt="">`:`${IC.doc}<span>${esc(a.nombre)}</span>`;
function pinta(){$('#asf').innerHTML=ad.map((a,i)=>`<div class="${a.tipo==='jpg'?'im':''}">${ficha(a)}<button data-q="${i}" title="Quitar">×</button></div>`).join('')}
$('#asf').onclick=e=>{const b=e.target.closest('[data-q]');if(b){ad.splice(+b.dataset.q,1);pinta()}};
$('#asad').onclick=()=>$('#asin').click();$('#asin').onchange=e=>{const f=[...e.target.files];e.target.value='';suma(f)};
as.ondragover=e=>{e.preventDefault();as.classList.add('arr')};as.ondragleave=()=>as.classList.remove('arr');as.ondrop=e=>{e.preventDefault();as.classList.remove('arr');suma([...e.dataTransfer.files])};
ta.onpaste=e=>{const f=[...e.clipboardData.files];if(f.length){e.preventDefault();suma(f)}};
/* envío */
const rpc=async(fn,b)=>{const c=window.PETICIONES,r=await fetch(c.url+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:c.key,Authorization:'Bearer '+c.key,'content-type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw Error(fn);return r.json()};
const esp=t=>new Promise(r=>setTimeout(r,t));
async function envia(){if(ocu)return;calla();const t=ta.value.trim();if(!t&&!ad.length)return;
 if(pideCod){pideCod=false;localStorage.lamCod=t;ta.value='';alto();bu('yo','••••••');return manda()}
 if(!t){bu('ag','Recibí el archivo. Dígame qué hago con él: ¿en qué lámina va o qué texto saco de ahí?');return}
 bu('yo',esc(t)+ad.map(a=>a.tipo==='jpg'?ficha(a):`<span class="ar">${esc(a.nombre)}</span>`).join(''));localStorage[K]=JSON.stringify([...lee(),{q:'yo',t}].slice(-30));
 if(!window.PETICIONES){di('ag','Todavía no estoy conectado, así que este pedido no se envió. Deibys me activa pronto.');return}
 pend={p_id:crypto.randomUUID(),p_quien:P,p_lamina:I+1,p_titulo:tit(),p_peticion:t.slice(0,3000),p_archivos:ad};ta.value='';alto();ad=[];pinta();
 if(!localStorage.lamCod){pideCod=true;di('ag','Abra la página desde el enlace que le pasó Deibys y vuelva a enviar su pedido.',false);return}
 return manda()}
async function manda(){const q=pend;if(!q)return;ocu=true;as.classList.add('ocu');const c=bu('ag ca','<i></i><span>Enviando…</span>'),d=t=>c.lastChild.textContent=t,fin=()=>{ocu=false;as.classList.remove('ocu');c.remove()};
 try{const r=await rpc('peticion_crear',{...q,p_codigo:localStorage.lamCod});
  if(r==='codigo'){fin();localStorage.removeItem('lamCod');pideCod=true;di('ag','Ese código no es. Escríbalo otra vez.',false);return}
  if(r!=='ok'){fin();pend=null;di('ag',r==='limite'?'Van muchos pedidos en esta hora. Intente en un rato.':'Los archivos pesan demasiado. Pruebe con menos.');return}
  const t0=Date.now(),ps=['Leyendo su lámina…','Aplicando el cambio…','Revisando que todo quepa…','Publicando…'];let e=null,k=0;
  while(Date.now()-t0<15*6e4){await esp(4000);let x;try{x=await rpc('peticion_estado',{p_id:q.p_id})}catch{continue}
   if(x.estado==='nueva')d(Date.now()-t0>6e4?'El computador de Deibys está apagado u ocupado. Su pedido quedó guardado y se aplica apenas esté disponible.':'En cola…');else if(x.estado==='trabajando')d(ps[Math.min(3,k++/6|0)]);else{e=x;break}}
  fin();pend=null;if(!e)di('ag','Sigue en proceso. Recargue la página en unos minutos.');
  else{di('ag',e.respuesta||(e.estado==='hecha'?'Listo.':'No pude aplicarlo. Explíquemelo de otra forma.'));if(e.estado==='hecha')bu('ag','<button class="ver">Ver el cambio</button>').firstChild.onclick=()=>{location.href=`laminas.html?p=${P}&cambios=1&r=${Date.now()}#${(e.respuesta||'').match(/l[aá]mina (\d+)/i)?.[1]||q.p_lamina}.0`}}
 }catch{fin();di('ag','No se pudo enviar. Revise su internet e intente otra vez.',false);ta.value=q.p_peticion;ad=q.p_archivos;alto();pinta()}}
$('#asen').onclick=envia;$('#asmi').onclick=habla;$('#asx').onclick=()=>abre(false);ta.oninput=alto;
as.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')abre(false);if(e.key==='Enter'&&!e.shiftKey&&e.target===ta){e.preventDefault();envia()}});
if(U.get('cambios'))abre(true);return{abre}})();
