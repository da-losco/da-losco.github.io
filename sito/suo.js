'use strict';
// Quello che Alessio cambia dall'app («Menù e sito», pagina «Sito»): avvisi, chiusure, orari, foto, frasi, tasti, colori.
// La pagina nasce già giusta e si vede subito: qui si cambia solo quello che è diverso. Senza internet resta com'è.
// Con data-solo (menù e ordini, che leggono già da soli) si usano solo le funzioni: comuneSito, chiusoIl, barIl.
{
const io=document.currentScript,API='https://firestore.googleapis.com/v1/projects/haccp-dalosco-1/databases/(default)/documents/locali/dalosco/asportoPubblico/',K='dl_casa';
const $=(q,d=document)=>d.querySelector(q),$$=(q,d=document)=>[...d.querySelectorAll(q)],radice=new URL('.',io.src).href;
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const GG=['lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica'],MM=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
const due=n=>String(n).padStart(2,'0'),chiave=d=>d.getFullYear()+'-'+due(d.getMonth()+1)+'-'+due(d.getDate()),data=k=>{const[y,m,g]=String(k).split('-');return new Date(+y,m-1,+g)},piu=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),sett=d=>(d.getDay()+6)%7+1;
const Su=t=>t?t[0].toUpperCase()+t.slice(1):t,n1=d=>d.getDate()===1?'1°':String(d.getDate()),gm=d=>n1(d)+' '+MM[d.getMonth()],gg=d=>GG[sett(d)-1],eta=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1];
const dentro=(k,f)=>Array.isArray(f)&&f[0]&&f[1]&&k>=f[0]&&k<=f[1];
// le stesse regole dell'app: «aperti lo stesso» vince, poi un giorno chiuso in più, le ferie, il giorno di chiusura
const chiusoIl=(d,G)=>{const k=chiave(d);return !(G.aperti||[]).includes(k)&&((G.chiusi||[]).includes(k)||dentro(k,G.ferie)||(G.settimana||[]).includes(sett(d)))};
const barIl=(d,G)=>{const k=chiave(d),b=G.bar;return !!b?.dal&&k>=b.dal&&(b.giorni||[]).includes(sett(d))&&(!(G.chiusi||[]).includes(k)||(G.soloSera||[]).includes(k))&&!dentro(k,G.ferie)};
self.chiusoIl=(k,G)=>chiusoIl(data(k),G);self.barIl=(k,G)=>barIl(data(k),G);

// telefono, prenotazioni e colori: uguali in tutte le pagine
const T0='393278921023',PR='reservation.dish.co',rgb=x=>/^#[0-9a-f]{6}$/i.test(x||'')?[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)):null,scuro=(x,q)=>{const c=rgb(x);return'#'+c.map(v=>due(Math.round(v*q).toString(16))).join('').replace(/ /g,'0')};
let C=null;
function comune(){const s=C?.sito||{},l=s.tasti?.prenota?.l,t=String(C?.tel||'').replace(/\D/g,'');
 if(/^https:\/\//.test(l||''))for(const a of $$('a[href*="'+PR+'"],a[data-pr]')){a.dataset.pr='1';if(a.href!==l)a.href=l}
 if(t.length>8&&t!==T0)for(const a of $$('a[href*="'+T0+'"]')){a.href=a.href.replace(T0,t);if(/^[\d ]{9,}$/.test(a.textContent.trim()))a.textContent=s.testi?.tel||t.replace(/^39/,'').replace(/(\d{3})(\d{3})(\d+)/,'$1 $2 $3')}
}
function colori(){const c=C?.sito?.colori||{},r=document.documentElement.style,m=(l,v)=>{for(const x of l)v?r.setProperty(x,v):r.removeProperty(x)};
 const f=rgb(c.fondo)?c.fondo:'',o=rgb(c.oro)?c.oro:'',p=rgb(c.carta)?c.carta:'',ld=(a,b)=>`light-dark(${a},${b})`;
 m(['--hero'],f&&ld(f,scuro(f,.8)));m(['--acc'],(f||o)&&ld(f||'#6E1C2A',o||'#E0B65E'));m(['--bor'],f);m(['--oro'],o);m(['--crema'],p);m(['--panna'],p);
 if($('#sera'))m(['--bg'],p&&ld(p,'#1B1411'));if(f){const t=$('meta[name=theme-color]');if(t)t.content=f}}
// il 1° gennaio 2027 è chiuso comunque: stava scritto a mano nella pagina, e nell'app potrebbe non esserci.
// Giovedì 7 gennaio è chiusa solo la sera: il bar la mattina c'è (Alessio, 1/1/2027). Dalla 1.85 lo dice l'app con «soloSera»
const capodanno=x=>{const g=x?.sito?.giorni;if(g){if(!(g.chiusi||[]).includes('2027-01-01'))g.chiusi=[...(g.chiusi||[]),'2027-01-01'].sort();if(!g.soloSera&&g.chiusi.includes('2027-01-07'))g.soloSera=['2027-01-07']}return x};
self.comuneSito=x=>{C=capodanno(x);comune();colori()};
if(io.dataset.solo==null){

// ---------- la pagina iniziale ----------
const casa=$('#sera'),NATI=casa?Object.fromEntries($$('[data-s]').map(e=>[e.dataset.s,[...e.childNodes].map(n=>n.cloneNode(true))])):{};
// una foto messa dall'app: una lettura sola, poi resta nel telefono
async function sua(i){try{const k='/f/'+i.dataset.app+'@'+i.dataset.v;let m=null,b=null;try{m=await caches.open('dl-foto');b=await(await m.match(k))?.blob()}catch(e){}
 if(!b){const s=(await(await fetch(API+'f_'+i.dataset.app)).json()).fields.b.stringValue;b=new Blob([Uint8Array.from(atob(s),c=>c.charCodeAt(0))],{type:'image/jpeg'});m?.put(k,new Response(b)).catch(()=>{})}
 i.removeAttribute('srcset');i.src=URL.createObjectURL(b)}catch(e){i.dataset.senza='1'}}
const occhio='IntersectionObserver'in self?new IntersectionObserver(l=>{for(const x of l)if(x.isIntersecting){occhio.unobserve(x.target);sua(x.target)}},{rootMargin:'600px'}):{observe:sua,unobserve(){}};
const frase=(k,v)=>{for(const e of $$('[data-s="'+k+'"]')){if(!v){if(e.dataset.mio){delete e.dataset.mio;e.replaceChildren(...NATI[k].map(n=>n.cloneNode(true)))}continue}
 if(e.dataset.mio===v)continue;e.dataset.mio=v;
 if(e.hasAttribute('data-par'))e.replaceChildren(...v.split(/\n+/).filter(x=>x.trim()).map(x=>h('p','',x.trim())));
 else e.replaceChildren(...v.split('\n').flatMap((x,i)=>i?[document.createElement('br'),x.trim()]:[x.trim()]))}};
// il foglio di calendario: verde aperti, rosso chiusi
const foglio=(d,no)=>{const f=h('span','foglio'+(no?' no':''));f.setAttribute('aria-hidden','true');f.append(h('b','',MM[d.getMonth()]),String(d.getDate()));return f};
// «6:30 – 13:00» resta intero, non si spezza a fine riga
const intere=x=>x.split(/(\d[\d:]*\s*–\s*\d[\d:]*)/).map((y,i)=>i%2?h('span','ore',y):y);
const riga=(testo,sotto,d,no,tazza)=>{const p=h('p'),s=h('span','',testo);if(sotto){const m=h('small');m.append(...intere(sotto));s.append(m)}if(d)p.append(foglio(d,no));else if(tazza&&TAZZA)p.append(TAZZA.cloneNode(true));p.append(s);return p};
const AUGURI={'01-01':'Buon anno da tutti noi!','12-25':'Buon Natale da tutti noi!'};
const TAZZA=$('#avviso .tazza')?.cloneNode(true)||null;
function avvisi(oggi){const s=C.sito,G=s.giorni||{},a=$('#avviso'),l=[],prima=+(s.prima??7),k0=chiave(oggi),note=s.note||{},via=s.zitti||[],or=(s.orari?.bar?.da||'6:30')+' – '+(s.orari?.bar?.a||'13:00'),sera=k=>barIl(data(k),G),sotto=(k,x)=>note[k]?sera(k)?Su(note[k].replace(/^(anche|solo) la sera: */i,'')):note[k]:x;if(!a)return;
 if(s.auto!==false){
  if(Array.isArray(G.ferie)&&G.ferie[1]>=k0&&chiave(piu(oggi,Math.max(prima,14)))>=G.ferie[0]&&!via.includes(G.ferie[0])){const x=data(G.ferie[0]),y=data(G.ferie[1]);let t=piu(y,1);for(let i=0;i<9&&chiusoIl(t,G);i++)t=piu(t,1);
   l.push([G.ferie[0],riga(`Siamo in ferie dal ${x.getMonth()===y.getMonth()?n1(x):gm(x)} al ${gm(y)}`,note[G.ferie[0]]||`Torniamo ${gg(t)} ${gm(t)}`,k0<G.ferie[0]?x:null,true)])}
  // giorni chiusi in più, uno dopo l'altro = una riga sola; quelli in cui si è già chiusi sempre non serve dirli
  const strani=(G.chiusi||[]).filter(k=>k>=k0&&!(G.aperti||[]).includes(k)&&!via.includes(k)&&!dentro(k,G.ferie)&&(!(G.settimana||[]).includes(sett(data(k)))||barIl(data(k),{...G,chiusi:[]}))).sort();
  for(let i=0;i<strani.length;){let j=i;while(j+1<strani.length&&chiave(piu(data(strani[j]),1))===strani[j+1]&&sera(strani[j+1])===sera(strani[i]))j++;const la=sera(strani[i]),no=la?'chiusi la sera':'siamo chiusi';const x=data(strani[i]),y=data(strani[j]);
   if(strani[i]<=chiave(piu(oggi,prima)))l.push([strani[i],riga(i===j?`${Su(gg(x))} ${gm(x)} ${no}`:`Da ${gg(x)} ${x.getMonth()===y.getMonth()?n1(x):gm(x)} a ${gg(y)} ${gm(y)} ${no}`,sotto(strani[i],la?'La mattina il bar è aperto, '+or:AUGURI[strani[i].slice(5)]||''),x,true)]);i=j+1}
  for(const k of(G.aperti||[]).filter(k=>k>=k0&&k<=chiave(piu(oggi,prima))&&!via.includes(k)&&((G.settimana||[]).includes(sett(data(k)))||dentro(k,G.ferie)))){const x=data(k);l.push([k,riga(`${Su(gg(x))} ${gm(x)} ${sera(k)?'aperti anche la sera':'siamo aperti'}`,sotto(k,sera(k)?`Bar ${or}, ristorante dalle ${s.orari?.sera?.da||'18:00'}`:''),x,false)])}
  const b=G.bar,qg=giorni(b?.giorni||[]);
  if(b?.dal&&(b.giorni||[]).length&&!via.includes('bar')){if(b.dal>k0&&b.dal<=chiave(piu(oggi,prima)))l.push([b.dal,riga(`Dal ${gm(data(b.dal))} apriamo anche la mattina: bar e colazioni`,Su(qg)+', '+or,data(b.dal),false)]);
   else if(b.dal<=k0&&k0<chiave(piu(data(b.dal),28)))l.push(['9',riga('Siamo aperti anche la mattina: bar e colazioni',Su(qg)+', '+or,null,false,true)])}
 }
 for(const x of s.avvisi||[])if(x&&x.t&&(!x.da||x.da<=k0)&&(!x.a||x.a>=k0))l.push([x.g||'5',riga(x.t,x.s||'',x.g?data(x.g):null,x.c==='no')]);
 l.sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);const w=h('div','w av');w.append(...l.slice(0,4).map(x=>x[1]));a.replaceChildren(w);a.hidden=!l.length}
const giorni=l=>{const g=[...l].sort((a,b)=>a-b);return g.length>2&&g[g.length-1]-g[0]===g.length-1?`da ${GG[g[0]-1]} a ${GG[g[g.length-1]-1]}`:eta(g.map(x=>GG[x-1]))};
function orari(oggi){const s=C.sito,G=s.giorni,o=s.orari||{};if(!G)return;const lun=piu(oggi,1-sett(oggi)),sette=[0,1,2,3,4,5,6].map(i=>piu(lun,i));
 const giro=(q,aperto,no,presto)=>{const u=$(q+' .days');if(!u)return;u.classList.toggle('presto',!!presto);[...u.children].forEach((li,i)=>{li.classList.toggle('off',!aperto(sette[i]));const e=chiave(sette[i])===chiave(oggi)&&!presto;li.classList.toggle('oggi',e);e?(li.setAttribute('aria-current','date'),li.title='Oggi'):(li.removeAttribute('aria-current'),li.removeAttribute('title'))});u.setAttribute('aria-label',no+': aperti '+(eta(sette.filter(aperto).map(gg))||'nessun giorno'))};
 const ore=(q,x,da,a)=>{const e=$(q+' h3 span:last-child');if(e)e.textContent=(x?.da||da)+' – '+(x?.a||a)};
 ore('#sera',o.sera,'18:00','24:00');ore('#bar',o.bar,'6:30','13:00');
 giro('#sera',d=>!chiusoIl(d,G),'La sera, questa settimana');
 const sempre=d=>(G.settimana||[]).includes(sett(d)),n=$('#sera .nota'),ap=sette.filter(d=>sempre(d)&&!chiusoIl(d,G)),ch=sette.filter(d=>!sempre(d)&&chiusoIl(d,G)),nome=d=>gg(d)+' '+gm(d);
 n.textContent=ch.length>4?'Questa settimana siamo chiusi.':ap.length||ch.length?'Questa settimana '+[ap.length?'aperti '+eta(ap.map(nome)):'',ch.length?'chiusi '+eta(ch.map(nome)):''].filter(Boolean).join(' e ')+'.':o.sera?.nota||((G.settimana||[]).length?Su(eta([...G.settimana].sort((a,b)=>a-b).map(x=>(x===7?'la ':'il ')+GG[x-1])))+' siamo chiusi.':'Aperti tutti i giorni.');
 const b=G.bar,B=$('#bar');if(B){B.hidden=!b?.dal||!(b.giorni||[]).length;if(!B.hidden){const presto=b.dal>chiave(oggi);giro('#bar',d=>presto?(b.giorni||[]).includes(sett(d)):barIl(d,G),'La mattina, bar e colazioni',presto);$('#bar .nota').textContent=o.bar?.nota||(presto?`Bar e colazioni, dal ${gm(data(b.dal))}.`:'Bar e colazioni.')}}
}
function tasti(){const t=C.sito.tasti||{};for(const a of $$('[data-b]')){const k=a.dataset.b,x=t[k]||{},su=x.su??!a.hasAttribute('data-spento');a.hidden=!su||(k==='crea'&&C.crea?.su===false);const e=[...a.childNodes].reverse().find(n=>n.nodeType===3&&n.data.trim());if(e){a.dataset.nato??=e.data;const n=x.t||a.dataset.nato;if(e.data!==n)e.data=n}
  if(k!=='prenota'&&/^https:\/\//.test(x.l||''))a.href=x.l}
 for(const r of $$('.row'))if(r.querySelector('[data-b]'))r.hidden=!r.querySelector('[data-b]:not([hidden])');
 const A=$('.azioni');if(A){const n=A.querySelectorAll('.ghost:not([hidden])').length;A.style.gridTemplateColumns=n&&n<3?`repeat(${n},minmax(0,1fr))`:''}
 const v=$('.top .btn');if(v)v.hidden=t.prenota?.su===false}
let strisciaNata=null,strisciaMia='';
function piatti(){const s=$('.striscia'),l=C.sito.piatti;if(!s)return;strisciaNata??=[...s.children];const f=JSON.stringify(l||'');if(f===strisciaMia)return;if(!strisciaMia&&!Array.isArray(l))return;strisciaMia=f;
 if(!Array.isArray(l)){s.replaceChildren(...strisciaNata)}else{const visti=new Set();s.replaceChildren(...l.map(x=>{const e=h('figure',x.l?'largo':''),i=h('img');i.width=x.l?1500:720;i.height=x.l?1000:720;i.loading='lazy';i.alt=x.n||'';if(x.f){i.dataset.app=x.f;i.dataset.v=x.ms||0;occhio.observe(i)}else i.src='piatti/'+encodeURIComponent(x.s||'');
   i.tabIndex=0;i.setAttribute('role','button');i.setAttribute('aria-label','Ingrandisci la foto: '+i.alt);if(!visti.has(x.g)){visti.add(x.g);e.id='p-'+x.g}e.append(i,h('figcaption','',x.n||''));return e}))}
 for(const b of $$('[data-vai]'))b.hidden=!document.getElementById(b.dataset.vai);$('#piatti').hidden=!s.children.length;s.dispatchEvent(new Event('scroll'))}
function carattere(){const x=C.stile?.tel?.s,n=Array.isArray(x)&&/^[A-Za-z ]+$/.test(x[0])&&x[0]!=='Fraunces'?x[0]:'';let e=$('#suoi');if(!n){e?.remove();return}if(!e){e=h('style');e.id='suoi';document.head.append(e)}
 const t=`@font-face{font-family:"M ${n}";src:url(menu/font/${n.toLowerCase().replace(/ /g,'_')}.woff) format("woff");font-display:swap}:root{--tit:"M ${n}",Georgia,serif}h1,h2,h3,.logo,.addr,.num,.av p{font-weight:400}`;if(e.textContent!==t)e.textContent=t}
function vesti(){if(!C)return;comune();colori();if(!casa||!C.sito)return;const s=C.sito,t={...s.testi},oggi=new Date();oggi.setHours(0,0,0,0);
 const w=C.scritte||{};if(w.gancio||w.storia)t.storia=(w.gancio||'Arso vuol dire bruciato. Il bello comincia lì.')+'\n'+(w.storia||NATI.storia.slice(-2).map(n=>n.textContent).join('\n')); // la stessa del menù
 for(const k in NATI)frase(k,typeof t[k]==='string'?t[k].trim():'');
 tasti();orari(oggi);if(s.giorni)avvisi(oggi);piatti();carattere();
 const L=$('#lavora');if(L){L.hidden=s.lavoro===false;const a=L.querySelector('a');if(a&&t.lavoroWa)a.href=a.href.replace(/text=.*$/,'text='+encodeURIComponent(t.lavoroWa))}
 const S=$('.storia');if(S)S.hidden=s.storia===false;
 const I=$('[data-insta]');if(I){if(t.insta)I.href='https://www.instagram.com/'+encodeURIComponent(t.insta.replace(/^@/,''))+'/';I.hidden=t.insta===''}
 const M=$('[data-mappa]');if(M&&t.indirizzo)M.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Da Losco, '+t.indirizzo.replace(/\n+/g,', '));
 const R=$('.ritratto'),g=s.foto?.grande;if(R&&g&&R.dataset.v!==String(g)){R.dataset.app='sito-grande';R.dataset.v=g;R.alt=t.fotoAlt||'Da Losco';sua(R)}}
// com'era l'ultima volta si vede subito, poi arriva quello di adesso
try{C=capodanno(JSON.parse(localStorage.getItem(K)||'null'));vesti()}catch(e){C=null}
let letto=0;
async function leggi(){if(document.hidden||Date.now()-letto<20000)return;letto=Date.now();
 try{const t=(await(await fetch(API+'config')).json()).fields.json.stringValue,x=JSON.parse(t),mio={sito:x.sito,tel:x.tel,crea:x.crea,stile:x.stile,scritte:x.scritte&&{gancio:x.scritte.gancio,storia:x.scritte.storia}},j=JSON.stringify(mio);C=capodanno(mio);vesti();try{localStorage.setItem(K,j)}catch(e){}}catch(e){}}
leggi();document.addEventListener('visibilitychange',()=>{if(!document.hidden){vesti();leggi()}});
// le pagine che si disegnano da sole (la tessera) aggiungono i tasti dopo
if(!casa)new MutationObserver(()=>{clearTimeout(self._suo);self._suo=setTimeout(comune,60)}).observe(document.body,{childList:true,subtree:true});
}
}
