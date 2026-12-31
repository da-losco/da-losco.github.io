// Ordinare dal tavolo. Si carica solo se l'indirizzo ha il tavolo (…/menu/?t=7.codice, il QR sul tavolo).
// Finché nell'app «Si ordina dal tavolo» è spento, qui non cambia niente: resta il menù e basta (Alessio, 31/12/2026).
(()=>{
const m=(new URLSearchParams(location.search).get('t')||'').match(/^(\d{1,3})\.([A-Za-z0-9]{3,20})$/);if(!m)return;
const TAV=m[1],COD=m[2],q1=(s,e=document)=>e.querySelector(s),qq=(s,e=document)=>[...e.querySelectorAll(s)],su1=s=>s?s[0].toUpperCase()+s.slice(1):'';
let C=null,S={},voci={},su=false,fermo=false,arsoT=false;
const tuaForma=()=>false;
const AL={crudo:'prosciutto-crudo','guanciale croccante':'guanciale','olive nere':'olive','burrata fuori cottura':'burratina','crema e granella di pistacchio':'crema-di-pistacchio','zucchine grigliate':'verdure-grigliate','peperoni grigliati':'verdure-grigliate','melanzane grigliate':'verdure-grigliate'};
// un'aggiunta mista: la sua casella accende tutti gli ingredienti insieme, e se ne puo' togliere uno
const MISTI={'verdure-grigliate':['zucchine grigliate','peperoni grigliati','melanzane grigliate']},corto=x=>x.split(' ')[0];
const lista=l=>l.length>1?l.slice(0,-1).join(', ')+' e '+l.at(-1):l[0]||'';
const aggDi=x=>C.agg.find(a=>a.id===(C.al?.[x]||AL[x])||a.n.toLowerCase()===x),impasto=i=>/^impasto/.test(i),calzoni=k=>/calzon/i.test(k.n);
const valore=x=>impasto(x)||x==='pomodoro'||x==='fior di latte'?0:aggDi(x)?.p||0;
function comeNelMenu(v,via,piu){
 const messi=piu.filter(i=>!impasto(i)&&i!=='pomodoro');
 if(!messi.length||C.cat.some(k=>calzoni(k)&&k.voci.some(x=>x.id===v.id)))return null;
 const di=l=>new Set(l.map(x=>aggDi(x)?.id).filter(Boolean)),pizza=di(v.i.filter(x=>!via.includes(x)));
 if(messi.some(i=>pizza.has(i)))return null; // doppia porzione
 piu.forEach(i=>pizza.add(i));
 const arso=[...pizza].some(impasto),senza=l=>[...l].filter(i=>!impasto(i)).sort().join();
 for(const k of C.cat)if(!calzoni(k))for(const t of k.voci){
  if(!t.pz||t.tua||t.id===v.id)continue;
  const sua=di(t.i),suo=[...sua].some(impasto);
  if(senza(sua)===senza(pizza)&&(arso||!suo))return{n:t.n.replace('*',''),p:t.p+(arso&&!suo?C.agg.find(a=>impasto(a.id))?.p||0:0)};
 }
 return null;
}
// Stessa pizza, stesso prezzo (Alessio, 30/12): si parte dalla pizza del menu' che ci sta tutta dentro e si paga solo quello che c'e' in piu'.
// Salame, olive e funghi su «La tua pizza» costano come la Diavola piu' i funghi. Vince sempre la strada piu' bassa.
function daMenu(v,via,piu){
 // una pizza del menu' com'e', o da cui si toglie qualcosa: il prezzo resta il suo (chi toglie e basta paga uguale)
 if(!v.pz||!v.tua&&(via.length||!piu.some(i=>!impasto(i)))||tuaForma(v)||C.cat.some(k=>calzoni(k)&&k.voci.some(x=>x.id===v.id)))return null;
 const p=i=>C.agg.find(a=>a.id===i)?.p||0,resta=v.i.filter(x=>!via.includes(x)),di=l=>new Set(l.map(x=>aggDi(x)?.id).filter(Boolean)),pizza=di(resta),doppie=piu.filter(i=>!impasto(i)&&pizza.has(i));
 piu.forEach(i=>pizza.add(i));const arso=[...pizza].some(impasto),parti=(m,l)=>MISTI[m].filter(x=>l.includes(x)),sue=m=>[...new Set([...parti(m,resta),...(piu.includes(m)?MISTI[m].filter(x=>!via.includes(x)):[])])];
 let meglio=null;
 for(const k of C.cat)if(!calzoni(k))for(const t of k.voci){
  if(!t.pz||t.tua||t.id===v.id)continue;const sua=di(t.i),suo=[...sua].some(impasto);
  if(suo&&!arso||[...sua].some(i=>!impasto(i)&&!pizza.has(i))||Object.keys(MISTI).some(m=>sua.has(m)&&parti(m,t.i).some(x=>!sue(m).includes(x))))continue;
  const altro=[...pizza].filter(i=>!impasto(i)&&!sua.has(i)),q=Math.round((t.p+(arso&&!suo?p(C.agg.find(a=>impasto(a.id))?.id):0)+[...altro,...doppie].reduce((n,i)=>n+p(i),0))*100)/100;
  if(!meglio||q<meglio.p||q===meglio.p&&sua.size>meglio.n)meglio={p:q,n:sua.size,parte:t.n.replace('*','')};
 }
 return meglio;
}
function conto(v,via,piu,pari){
 via=via.filter(x=>v.i.includes(x)); // quello tolto dentro un'aggiunta mista non e' della pizza
 const p=i=>C.agg.find(a=>a.id===i)?.p||0,tutto=v.p+piu.reduce((s,i)=>s+p(i),0);
 if(!v.pz||C.cambio==='aggiunta'&&!v.tua&&!pari)return{p:tutto}; // «aggiunta»: paga il piatto più quello che mette, come in cassa (si sceglie dall'app)
 const tolto=Math.max(0,...via.map(valore)),cambio=Math.min(tolto,Math.max(0,...piu.filter(i=>!impasto(i)).map(p))),base=tutto-cambio;
 const u=comeNelMenu(v,via,piu);if(u)return{p:u.p,come:u.n};
 const m=daMenu(v,via,piu);if(m&&m.p<base-.001)return{p:m.p,parte:v.tua?m.parte:''};
 return{p:base,tolto,cambio};
}
const GRUPPI={Dolci:'Dolci',Bibite:'Bibite'},BARG={vini:'Vini',birre:'Birre',amari:'Caffè e amari'};
const chiave='dl_tavolo_'+TAV,mem={get(k,d){try{return JSON.parse(sessionStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let st=mem.get(chiave,{cesta:[],nota:'',mandati:[]});const salva=()=>mem.set(chiave,st);
const siOrdina=g=>typeof C?.tavoli?.g?.[g]==='boolean'?C.tavoli.g[g]:g!=='Vini'&&g!=='Birre';
const nomeV=v=>v.n.replace('*','').replace(/, (antipasto|secondo)$/,''),impA=()=>C.agg.find(a=>impasto(a.id)),giaArso=v=>(v.i||[]).some(x=>/grano arso/.test(x)),pizzaX=v=>v.pz===1&&!giaArso(v)&&!C.cat.some(k=>calzoni(k)&&k.voci.some(x=>x.id===v.id))&&!!impA();
// come in cassa: il piatto più quello che aggiungi, chi toglie paga uguale (Alessio, 31/12: diavola senza salame con burrata = 8,50 + 2). «La differenza» si accende dall'app
const unita=r=>{const v=voci[r.id];return v.due?v.due[r.o]||0:C.tavoli?.cambio==='differenza'?conto(v,r.via,r.piu,1).p:v.p+r.piu.reduce((s,i)=>s+(C.agg.find(a=>a.id===i)?.p||0),0)},somma=l=>Math.round(l.reduce((s,r)=>s+r.q*unita(r),0)*100)/100,quanti=l=>l.reduce((s,r)=>s+r.q,0);
const det=r=>[r.o&&r.o.toLowerCase(),...r.piu.filter(impasto).map(()=>'al grano arso'),...r.via.map(x=>'senza '+x),...r.piu.filter(i=>!impasto(i)).map(i=>'+ '+(C.agg.find(a=>a.id===i)?.n||i).toLowerCase())].filter(Boolean);
const firma=r=>[r.id,r.o||'',[...r.via].sort(),[...r.piu].sort()].join('~');
const vuota=(id,o)=>{const v=voci[id];return{id,q:v.m||1,via:[],piu:arsoT&&pizzaX(v)?[impA().id]:[],o:o||''}};
function metti(r){const g=st.cesta.find(x=>firma(x)===firma(r));g?g.q+=r.q:st.cesta.push(r);salva();segna()}

// ---------- i dati ----------
function leggiMenu(){
 C=self.MENU;S=self.STATO||{};if(!C)return;voci={};
 for(const k of C.cat)for(const v of k.voci){if(v.tua)continue;v.i=(v.i||[]).flatMap(x=>x==='verdure grigliate'?MISTI['verdure-grigliate']:x);voci[v.id]={...v,g:v.pz||calzoni(k)?'Pizze':GRUPPI[k.n]||'Cucina'}}
 for(const b of C.bar||BAR)for(const p of b.parti)for(const v of p.voci){const l=p.l;voci[v.id]={id:v.id,n:v.c||v.n,i:[],p:l?0:v.p,g:BARG[b.id]||'Bibite',...(l?{due:Object.fromEntries(l.map((x,i)=>[x,v.p[i]]).filter(x=>x[1]>0))}:{})}}
 const o=C.tavoli?.su===true,vivo=Date.now()-(+S.vivo||0)<290000;fermo=o&&(!vivo||S.pausa===true||S.tavoliFermi===oggiQui());su=o&&!fermo;
 st.cesta=st.cesta.filter(r=>{const v=voci[r.id];return v&&siOrdina(v.g)&&!manca(v,S)&&(!v.due||v.due[r.o])});salva()}

// ---------- quello che si aggiunge alla pagina ----------
const stile=document.createElement('style');stile.textContent=`
.tP{position:relative;flex:none;width:46px;height:46px;border-radius:50%;background:#6E1C2A;color:#fff;box-shadow:0 2px 8px rgba(58,28,16,.35);transition:scale .15s}.tP:active{scale:.88}
.tP::before,.tP::after{content:"";position:absolute;top:50%;left:50%;width:18px;height:2.6px;margin:-1.3px 0 0 -9px;border-radius:2px;background:currentColor}.tP::after{rotate:90deg}
.tP b,.tD b{position:absolute!important;top:-7px;right:-7px;z-index:1;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:#E0B65E;color:#2A1F1A!important;font:700 14px/24px Inter,sans-serif!important;text-align:center}.tP b:empty,.tD b:empty{display:none!important}
#carta li.tS{grid-template-columns:1fr auto 46px;column-gap:12px;align-items:center;cursor:pointer}#carta li.tS small{grid-column:1/3}#carta li.tS .tP{grid-column:3;grid-row:1/3}#carta li.c.tS{align-items:stretch}
#carta li.c.tS>div{position:relative;padding-right:54px;min-height:50px}#carta li.c.tS .tP{position:absolute;right:0;bottom:0}
#carta .due li.tL{grid-template-columns:1fr 78px 78px}.tD{position:relative;min-height:44px;border-radius:11px;border:1.5px solid #D9C4A2;text-align:center;font-weight:700;font-size:15.5px;color:#6E1C2A;white-space:nowrap}
.tB{position:fixed;inset:auto 0 0;z-index:6;background:#fff;border-top:1px solid #EBDFCB;padding:9px 14px calc(12px + env(safe-area-inset-bottom));box-shadow:0 -6px 20px rgba(58,28,16,.1);color:#2A1F1A}
.tB p{margin:0 0 8px;text-align:center;font-size:14.5px;line-height:1.3;color:#6F5A50;font-weight:500}.tB>div{display:grid;grid-template-columns:auto 1fr;gap:10px;max-width:560px;margin:0 auto}
.tK{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:54px;padding:6px 18px;border-radius:13px;border:1.5px solid #6E1C2A;background:#6E1C2A;color:#fff;font-weight:600;font-size:16.5px;line-height:1.2;text-align:center}.tK.ch{background:none;color:#6E1C2A}.tK:disabled{opacity:.42}
.tB .or{justify-content:space-between}.tB i{font-style:normal;min-width:28px;height:28px;padding:0 7px;border-radius:14px;background:#E0B65E;color:#2A1F1A;line-height:28px;font-weight:700}
body.tO footer{padding-bottom:150px}
#tF{width:100%;max-width:520px;max-height:none;margin:auto auto 0;border:0;padding:0;background:#FFFCF6;color:#2A1F1A;border-radius:26px 26px 0 0}#tF::backdrop{background:rgba(42,20,16,.55)}
#tC{max-height:88dvh;overflow-y:auto;overscroll-behavior:contain;padding:24px 20px calc(18px + env(safe-area-inset-bottom))}
#tX{position:absolute;right:12px;top:12px;z-index:2;width:46px;height:46px;border-radius:50%;background:#F8EFE0;color:#6E1C2A;display:grid;place-items:center}
#tC h2{font-size:31px;padding-right:50px}#tC h3{font-size:20px;margin:20px 0 9px}#tC .nt{margin:8px 0 0;color:#6F5A50;font-size:15.5px}#tC img{display:block;width:min(64%,250px);margin:-6px auto 6px}
.tc{display:flex;flex-wrap:wrap;gap:8px}.tc button{min-height:44px;padding:6px 14px;border-radius:22px;border:1.5px solid #D9C4A2;font-weight:500;font-size:15.5px;background:#fff}.tc [aria-pressed=true]{background:#6E1C2A;border-color:#6E1C2A;color:#fff}
.tc.via [aria-pressed=false]{text-decoration:line-through;color:#8d7a70;background:none}.tc.via [aria-pressed=true]{background:#fff;color:#2A1F1A;border-color:#6E1C2A}
.tl{color:#6E1C2A;font-weight:600;text-decoration:underline;text-underline-offset:4px;min-height:46px}
.tq{display:inline-grid;grid-template-columns:46px 34px 46px;align-items:center;text-align:center;font-weight:700;font-size:18px}.tq button{height:46px;border-radius:50%;background:#F8EFE0;color:#6E1C2A;font-size:24px;line-height:1}
.tz{position:sticky;bottom:-18px;display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;background:#FFFCF6;padding:14px 0 18px;margin-top:14px}
.tr{list-style:none;margin:12px 0 0;padding:0}.tr li{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;padding:12px 0;border-bottom:1px solid #EBDFCB}.tr button.n{text-align:left}.tr b{font-weight:600;font-size:17px}.tr small{display:block;color:#6F5A50;font-size:14.5px;line-height:1.35}
#tC textarea{width:100%;min-height:74px;border:1.5px solid #D9C4A2;border-radius:13px;padding:11px 13px;font:inherit;background:#fff;color:inherit}
.tt{display:flex;justify-content:space-between;font-weight:700;font-size:18px;margin-top:16px}.ta{margin:12px 0 0;padding:11px 14px;border-radius:12px;background:#FBEBCB;font-size:15.5px}
#tA{position:fixed;left:50%;translate:-50% 0;bottom:150px;z-index:2147483000;max-width:calc(100vw - 32px);padding:12px 18px;border-radius:14px;background:#2A1F1A;color:#FFF7EA;font-weight:500;font-size:15.5px;opacity:0;pointer-events:none;transition:opacity .25s}#tA.si{opacity:1}`;
let D2,B2,orol=0,che='',P=null,pronta=false;
function prepara(){if(pronta)return;pronta=true;document.head.append(stile);
 B2=document.createElement('div');B2.className='tB';B2.hidden=true;B2.innerHTML='<p id="tI" role="status"></p><div><button type="button" class="tK ch" data-t="chiama">Chiama</button><button type="button" class="tK or" data-t="cesta"></button></div>';
 D2=document.createElement('dialog');D2.id='tF';D2.setAttribute('aria-label','Il vostro ordine');D2.innerHTML='<button type="button" id="tX" aria-label="Chiudi"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button><div id="tC"></div>';
 const a=document.createElement('div');a.id='tA';a.setAttribute('role','status');document.body.append(B2,D2,a);
 q1('#tX').onclick=()=>D2.close();D2.addEventListener('close',()=>{che=''});D2.addEventListener('click',e=>{if(e.target===D2&&e.clientY<D2.getBoundingClientRect().top)D2.close()});
 D2.addEventListener('click',tocco);B2.addEventListener('click',tocco);D2.addEventListener('input',e=>{if(e.target.id==='tN'){st.nota=e.target.value;salva()}})}
let ta;function dico(t){const a=q1('#tA');a.textContent=t;a.classList.add('si');clearTimeout(ta);ta=setTimeout(()=>a.classList.remove('si'),2600);if(D2.open)D2.append(a);else document.body.append(a)}
// i tasti + accanto ai piatti che si possono ordinare
function tasti(){
 for(const e of qq('.tP,.tD'))if(e.classList.contains('tD')){const s=document.createElement('span');s.className='p';s.textContent=e.dataset.p;e.replaceWith(s)}else e.remove();
 for(const l of qq('#carta .tS,#carta .tL'))l.classList.remove('tS','tL');
 if(!su)return;
 for(const l of qq('#carta li[data-k]')){const v=voci[l.dataset.k];if(!v||!siOrdina(v.g))continue;
  if(v.due){l.classList.add('tL');qq('.p',l).forEach((s,i)=>{const o=Object.keys(v.due).find((x,j)=>eu(v.due[x])===s.textContent&&(Object.keys(v.due).length===1||j===i||!s.textContent));if(!o||!s.textContent)return;const b=document.createElement('button');b.type='button';b.className='tD';b.dataset.k=v.id;b.dataset.o=o;b.dataset.p=s.textContent;b.setAttribute('aria-label','Aggiungi '+v.n+', '+o);b.innerHTML=ES(s.textContent)+'<b></b>';s.replaceWith(b)});continue}
  l.classList.add('tS');const b=document.createElement('button');b.type='button';b.className='tP';b.dataset.k=v.id;b.setAttribute('aria-label','Aggiungi '+nomeV(v));b.innerHTML='<b></b>';(l.classList.contains('c')?q1('div',l):l).append(b)}
 segna()}
function segna(){if(!su||!pronta)return;const n=quanti(st.cesta),A=st.mandati.filter(o=>o.stato==='attesa').length,ult=st.mandati.at(-1);
 for(const b of qq('.tP,.tD')){const x=quanti(st.cesta.filter(r=>r.id===b.dataset.k&&(!b.dataset.o||r.o===b.dataset.o)));q1('b',b).textContent=x||''}
 q1('#tI').textContent=A?'Aspettiamo l’ok del cameriere.':ult?.stato==='no'?'Il cameriere passa da voi un attimo.':ult?.stato==='si'?'Ordine in cucina. Volete altro?':n?'Quando avete finito, mandate tutto insieme.':'Toccate il + sui piatti che volete.';
 q1('[data-t=cesta]',B2).innerHTML=n?'<span>Ordine</span><i>'+n+'</i><span>'+eu(somma(st.cesta))+'</span>':'<span>Il vostro ordine</span><span>'+(st.mandati.length?'guarda':'vuoto')+'</span>'}

// ---------- il piatto, con le modifiche ----------
function apriP(id,r){const v=voci[id];P={r:r?structuredClone(r):vuota(id),era:r,altro:!!r?.piu.some(i=>!impasto(i))};if(v.o&&!P.r.o)P.r.o='';che='piatto';disegnaP();if(!D2.open){D2.showModal();q1('#tX').blur()}q1('#tC').scrollTop=0}
function disegnaP(){const r=P.r,v=voci[r.id],l=q1('#carta li[data-k="'+CSS.escape(r.id)+'"]'),im=l&&q1('.v img',l),ing=(v.i||[]).filter(x=>!impasto(x)),a=C.agg.filter(x=>!impasto(x.id)&&x.p>0&&!x.sola&&!manca(x,S)&&!ing.includes(x.n.toLowerCase())&&!MISTI[x.id]?.some(y=>ing.includes(y))),ma=v.o&&!r.o,y=q1('#tC').scrollTop,A=impA(),u=v.o&&!r.o?v.p:unita(r);
 const nomi=(self.piuAl?.(v)||v.a||[]).map(n=>self.ALN?.[n]).filter(Boolean).join(', ');
 q1('#tC').innerHTML=(im?'<img src="'+(im.currentSrc||im.src)+'" alt="">':'')+'<h2>'+ES(nomeV(v))+'</h2>'+(v.d?'<p class="nt">'+ES(v.d)+'</p>':'')
 +(pizzaX(v)?'<h3>L’impasto</h3><div class="tc"><button type="button" data-t="arso" data-v="0" aria-pressed="'+!r.piu.includes(A.id)+'">Classico</button><button type="button" data-t="arso" data-v="1" aria-pressed="'+r.piu.includes(A.id)+'">Grano arso, + '+eu(A.p)+'</button></div>':'')
 +(v.o?'<h3>Come la volete?</h3><div class="tc">'+v.o.map(x=>'<button type="button" data-t="o" data-v="'+ES(x)+'" aria-pressed="'+(r.o===x)+'">'+ES(x)+'</button>').join('')+'</div>':'')
 +(ing.length?'<h3>Toccate quello che non volete</h3><div class="tc via">'+ing.map(x=>'<button type="button" data-t="via" data-v="'+ES(x)+'" aria-pressed="'+!r.via.includes(x)+'">'+ES(su1(x))+'</button>').join('')+'</div>':'')
 +(v.pz?'<button type="button" class="tl" data-t="altro" aria-expanded="'+P.altro+'">Aggiungere qualcosa</button>'+(P.altro?'<div class="tc">'+a.map(x=>'<button type="button" data-t="piu" data-v="'+ES(x.id)+'" aria-pressed="'+r.piu.includes(x.id)+'">'+ES(x.n)+' '+eu(x.p)+'</button>').join('')+'</div>':''):'')
 +(nomi?'<p class="nt">Allergeni: '+nomi+'.</p>':'')
 +'<div class="tz"><span class="tq"><button type="button" data-t="q" data-v="-1" aria-label="Uno in meno">−</button><span>'+r.q+'</span><button type="button" data-t="q" data-v="1" aria-label="Uno in più">+</button></span><button type="button" class="tK" data-t="metti"'+(ma?' disabled':'')+'>'+(ma?'Prima scegliete come':(P.era?'Salva ':'Aggiungi ')+eu(r.q*u))+'</button></div>';q1('#tC').scrollTop=y}
// ---------- l'ordine ----------
function apriC(){che='cesta';disegnaC();if(!D2.open){D2.showModal();q1('#tX').blur()}}
function disegnaC(){const L=st.cesta,y=che==='cesta'?q1('#tC').scrollTop:0,M2=st.mandati.filter(o=>!o.che);
 q1('#tC').innerHTML='<h2>Il vostro ordine</h2><p class="nt">Tavolo '+TAV+'.'+(L.length?'':' '+(M2.length?'Volete altro? Toccate il + sui piatti.':'Ancora vuoto: toccate il + sui piatti.'))+'</p>'
 +(L.length?'<ul class="tr">'+L.map((r,i)=>'<li><button type="button" class="n" data-t="mod" data-v="'+i+'"><b>'+ES(nomeV(voci[r.id]))+'</b><small>'+ES(det(r).join(', '))+'</small><span class="p">'+eu(r.q*unita(r))+'</span></button><span class="tq"><button type="button" data-t="cq" data-i="'+i+'" data-v="-1" aria-label="Uno in meno">−</button><span>'+r.q+'</span><button type="button" data-t="cq" data-i="'+i+'" data-v="1" aria-label="Uno in più">+</button></span></li>').join('')+'</ul><h3><label for="tN">Allergie o richieste</label></h3><textarea id="tN" maxlength="180" placeholder="Per esempio: celiaco al tavolo">'+ES(st.nota)+'</textarea><div class="tt"><span>Totale</span><span>'+eu(somma(L))+'</span></div><div class="tz" style="grid-template-columns:1fr"><button type="button" class="tK" data-t="manda">Manda in cucina</button></div>':'')
 +(M2.length?'<h3>Già mandato</h3>'+M2.map(o=>'<p class="nt"><b>'+ES(o.testo)+'</b><br>'+(o.stato==='attesa'?'Aspetta l’ok del cameriere':o.stato==='no'?'Il cameriere passa da voi':'In cucina dalle '+o.ore)+'</p>').join('')+'<div class="tt"><span>Fino a qui</span><span>'+eu(M2.filter(o=>o.stato!=='no').reduce((s,o)=>s+o.tot,0))+'</span></div><p class="nt">Il coperto è a parte.</p><p><button type="button" class="tK ch" style="width:100%" data-t="conto"'+(st.conto?' disabled':'')+'>'+(st.conto?'Il conto arriva':'Chiedi il conto')+'</button></p>':'');q1('#tC').scrollTop=y}
async function tocco(e){const b=e.target.closest('[data-t]');if(!b)return;const t=b.dataset.t,v=b.dataset.v,r=P?.r;
 if(t==='cesta')return apriC();
 if(t==='chiama'){b.disabled=true;const ok=await spedisci([],'!chiama',0,'chiama');b.disabled=false;return dico(ok?'Il cameriere arriva':'Non è partita: chiamatelo a voce')}
 if(t==='conto'){b.disabled=true;const ok=await spedisci([],'!conto',0,'conto');if(ok){st.conto=true;salva()}disegnaC();return dico(ok?'Il conto arriva':'Non è partita: chiedetelo a voce')}
 if(t==='mod'){const x=st.cesta[+v];return apriP(x.id,x)}
 if(t==='cq'){const x=st.cesta[+b.dataset.i],mi=voci[x.id].m||1;x.q+=+v;if(x.q<mi)st.cesta.splice(+b.dataset.i,1);salva();segna();return disegnaC()}
 if(t==='manda')return manda(b);
 if(t==='arso'){const A=impA().id;r.piu=r.piu.filter(x=>x!==A);if(v==='1')r.piu.unshift(A)}
 if(t==='o')r.o=v;
 if(t==='via')r.via=r.via.includes(v)?r.via.filter(x=>x!==v):[...r.via,v];
 if(t==='piu')r.piu=r.piu.includes(v)?r.piu.filter(x=>x!==v):[...r.piu,v];
 if(t==='altro')P.altro=!P.altro;
 if(t==='q')r.q=Math.min(20,Math.max(voci[r.id].m||1,r.q+ +v));
 if(t==='metti'){if(P.era)st.cesta.splice(st.cesta.findIndex(x=>firma(x)===firma(P.era)),1);metti(r);const era=!!P.era;D2.close();dico(nomeV(voci[r.id])+(era?' cambiata':' aggiunta'));if(era)apriC();return}
 disegnaP()}

// ---------- mandare, e sapere com'è andata ----------
let codice='';
async function spedisci(righe,nota,tot,che2){
 codice=codice||Array.from(crypto.getRandomValues(new Uint8Array(20)),b=>'abcdefghijkmnpqrstuvwxyz23456789'[b&31]).join('');const id=codice,ore=new Date().toLocaleTimeString('it-IT',{timeZone:'Europe/Rome',hour:'2-digit',minute:'2-digit'}),L='projects/haccp-dalosco-1/databases/(default)/documents/locali/dalosco/',s=x=>({stringValue:x});
 const f={nome:s('Tavolo '+TAV),tel:s('00000000'),giorno:s(oggiQui()),ora:s(ore),righe:s(JSON.stringify(righe)),nota:s(('#'+COD+'|'+nota).slice(0,200)),totale:{doubleValue:tot},stato:s('nuovo')};
 try{const r=await fetch('https://firestore.googleapis.com/v1/projects/haccp-dalosco-1/databases/(default)/documents:commit',{method:'POST',body:JSON.stringify({writes:[{update:{name:L+'asportoOrdini/'+id,fields:f},updateTransforms:[{fieldPath:'creato',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}}]})});
  if(!r.ok&&r.status!==409)return false;codice='';st.mandati.push({id,ore,tot,testo:righe.map(x=>x.q+' '+nomeV(voci[x.id])).join(', '),stato:'attesa',che:che2||''});salva();guarda2();return true}catch(e){return false}}
async function manda(b){b.disabled=true;b.textContent='Lo sto mandando…';self.rileggiOra&&await self.rileggiOra();
 if(!su||!st.cesta.length){D2.close();return dico(su?'Qualcosa è appena finito: guardate l’ordine':'Adesso si ordina a voce: chiamate il cameriere')}
 const righe=st.cesta.map(({id,q,via,piu,o})=>({id,q,via,piu,...(o?{o}:{})})),ok=await spedisci(righe,st.nota.trim(),somma(st.cesta));
 if(ok){st.cesta=[];st.nota='';st.conto=false;salva();segna();D2.close();dico('Mandato!')}else{b.disabled=false;b.textContent='Manda in cucina';dico('Non è partito. Riprovate, o chiamate il cameriere')}}
async function guarda2(){clearTimeout(orol);const A=st.mandati.filter(o=>o.stato==='attesa');if(!A.length||document.hidden)return;
 for(const o of A)try{const j=await(await fetch(API.replace('asportoPubblico/','asportoStato/')+o.id)).json(),x=campi(j);if(x.stato)o.stato=x.stato==='accettato'?'si':'no'}catch(e){}
 salva();segna();if(che==='cesta')disegnaC();orol=setTimeout(guarda2,7000)}

// ---------- partenza ----------
self.apriPiatto=c=>{const v=voci[c.dataset.k];su&&v&&siOrdina(v.g)?apriP(v.id):apri(c)};
M.addEventListener('click',e=>{const p=e.target.closest('.tP,.tD');if(p){e.stopPropagation();const v=voci[p.dataset.k];if(v.o||v.m)return apriP(v.id);metti({...vuota(v.id,p.dataset.o),q:1});return}
 const l=e.target.closest('li.tS:not(.c)');if(l&&!e.target.closest('.al'))apriP(l.dataset.k);
 const b=e.target.closest('.base button');if(b)arsoT=b.dataset.b==='1'},true);
self.dopoMenu=()=>{leggiMenu();q1('.top span').textContent='Tavolo '+TAV;if(!su&&!pronta)return;prepara();B2.hidden=!su;document.body.classList.toggle('tO',su);tasti();guarda2()};
self.dopoMenu();
setInterval(()=>{if(!document.hidden&&C?.tavoli?.su&&!D2?.open)self.rileggiOra?.()},45000);
})();
