'use strict';
// «Crea la tua pizza» con le foto vere delle pizze. Conti, prezzi, allergeni e carrello sono quelli della pagina (index.html):
// di qui esce la stessa riga di sempre {id,q,via,piu}, quindi per l'app e per la cassa non cambia niente.
{
const DATI={"gruppi":{"formaggi":{"f":[1200,358],"p":{"mozzarella-di-bufala":[[685,0,126,110],[455,0,110,118],[216,176,118,98],[0,176,102,104]],"burratina":[[0,0,179,172]],"burratina-affumicata":[[183,0,158,158]],"stracciatella":[[815,0,139,110],[868,176,68,79],[0,284,84,74]],"provola-affumicata":[[958,0,134,106],[569,0,112,118],[338,176,124,94],[106,176,106,100]],"gorgonzola":[[204,284,66,70],[1124,176,61,75]],"brie":[[746,176,118,80],[576,176,106,88],[88,284,112,74]],"asiago":[[274,284,84,70],[1046,176,74,76],[511,284,92,66],[435,284,72,68]],"grana":[[345,0,106,122],[940,176,102,78],[607,284,78,64],[466,176,58,90],[362,284,69,70],[528,176,44,90],[686,176,56,88],[689,284,56,62]]}},"salumi":{"f":[1200,528],"p":{"prosciutto-cotto":[[716,202,131,110],[252,338,90,106],[76,452,102,74]],"prosciutto-crudo":[[0,202,124,132],[851,202,148,110],[314,202,151,123],[710,0,194,146]],"salame-piccante":[[1003,202,100,110],[464,338,106,102],[346,338,114,106],[469,202,106,116],[0,338,117,110]],"speck":[[0,0,174,198],[386,0,184,172],[128,202,182,126],[908,0,167,143],[178,0,204,176]],"mortadella":[[802,338,98,86],[579,202,133,114],[954,452,78,50]],"bresaola":[[574,0,132,150],[574,338,138,97],[121,338,127,109]],"guanciale":[[268,452,100,72],[671,452,60,60],[1036,452,46,37],[861,452,28,54],[1086,452,44,34]],"salsiccia":[[793,452,64,56],[451,452,57,66],[593,452,74,62],[893,452,57,54],[716,338,82,90],[735,452,54,60],[512,452,77,65]],"wurstel":[[372,452,75,72],[990,338,74,76],[1068,338,80,76],[0,452,72,76],[904,338,82,78],[182,452,82,74]]}},"verdure":{"f":[1200,1129],"p":{"funghi":[[1083,1000,51,58],[390,1000,61,71],[959,1000,54,60],[0,1078,63,51],[533,1000,72,68],[67,1078,58,51],[747,1000,68,66],[129,1078,59,51],[819,1000,75,62]],"carciofi":[[548,654,120,113],[672,654,104,112],[395,479,86,159],[1057,654,122,100]],"zucchine":[[653,804,94,96],[780,654,100,106],[0,804,90,100],[884,654,76,106]],"peperoni":[[394,0,99,232],[751,804,198,92],[0,654,274,146],[113,479,278,162],[580,282,73,189]],"melanzane-grigliate":[[404,654,140,114],[94,804,152,100],[361,804,82,98],[305,908,134,84]],"melanzane-fritte":[[384,282,192,192],[0,282,194,193]],"cipolla":[[623,908,118,80],[899,908,106,76],[447,804,98,98],[104,1000,112,72]],"rucola":[[918,0,214,206],[681,0,233,210],[0,0,192,278],[825,282,284,182],[196,0,194,248],[198,282,182,193]],"cime-di-rapa":[[657,282,164,184],[701,479,264,152],[485,479,212,154],[0,908,140,88],[0,479,109,171],[278,654,122,130]],"pomodorini":[[1069,804,86,90],[227,908,74,85],[455,1000,74,71],[1009,908,90,75],[819,908,76,78],[443,908,88,84]],"datterini-rossi":[[0,1000,100,74],[220,1000,84,72],[609,1000,62,68],[675,1000,68,68]],"datterini-gialli":[[745,908,70,80],[535,908,84,82],[308,1000,78,72],[144,908,79,86]],"chiodini":[[1138,1000,51,58],[192,1078,52,43],[248,1078,48,43],[300,1078,49,43]],"aglio":[[353,1078,52,40],[409,1078,52,40],[465,1078,52,40]],"porcini":[[250,804,107,100],[549,804,100,97],[953,804,112,91],[964,654,89,105]],"olive":[[898,1000,57,62],[1017,1000,62,60]],"capperi":[[521,1078,34,36],[559,1078,36,35]],"basilico":[[497,0,180,214]]}},"altro":{"f":[1200,700],"p":{"tonno":[[1105,0,80,69],[679,0,93,77],[62,538,71,67],[776,0,67,75]],"acciughe":[[871,538,164,54],[114,611,152,50],[530,538,158,56]],"patatine-fritte":[[453,611,164,44],[621,611,156,44],[781,611,152,44],[937,611,142,44]],"patate-al-forno":[[847,0,94,73],[1031,0,70,70],[538,0,69,108],[945,0,82,72],[611,0,64,89],[137,538,81,67]],"crema-di-pistacchio":[[0,0,534,534]],"granella-di-pistacchio":[[75,667,38,31],[40,667,31,32],[0,667,36,33],[117,667,32,31],[1083,611,36,42],[1123,611,36,34]],"noci":[[692,538,64,56],[377,538,74,62],[222,538,77,65]],"tarallo-sbriciolato":[[270,611,62,48],[1109,538,54,52],[1039,538,66,54],[62,611,48,51],[0,611,58,52],[760,538,46,56],[336,611,51,48],[303,538,70,64],[0,538,58,69],[810,538,57,55],[455,538,71,58],[391,611,58,45]]}}},"icone":["mozzarella-di-bufala","burratina","burratina-affumicata","stracciatella","provola-affumicata","gorgonzola","brie","asiago","grana","prosciutto-cotto","prosciutto-crudo","salame-piccante","speck","mortadella","bresaola","guanciale","salsiccia","wurstel","funghi","carciofi","zucchine","peperoni","melanzane-grigliate","melanzane-fritte","cipolla","rucola","cime-di-rapa","pomodorini","datterini-rossi","datterini-gialli","chiodini","aglio","porcini","olive","capperi","basilico","tonno","acciughe","patatine-fritte","patate-al-forno","crema-di-pistacchio","granella-di-pistacchio","noci","tarallo-sbriciolato"],"mini":["la-tua-pizza","margherita","diavola","alessio","la-dalosco","la-fresca","bresaolina","vegetariana","la-contadina-affumicata","capricciosa","parmigiana","prosciutto-e-funghi","pasagosa","viennese","calzone","panuozzo"]};
const RIT={};for(const g in DATI.gruppi)for(const id in DATI.gruppi[g].p)RIT[id]=['tua/ing-'+g+'.webp',DATI.gruppi[g].f,DATI.gruppi[g].p[id]];
// ogni ingrediente: quanti pezzi, quanto larghi si spargono (% della pizza), a che altezza stanno
const SP={'mozzarella-di-bufala':[5,26,2],burratina:[1,0,6],'burratina-affumicata':[1,0,6],stracciatella:[6,25,5],'provola-affumicata':[6,27,2],gorgonzola:[9,31,2],brie:[6,28,2],asiago:[10,31,2],grana:[11,31,4],
'prosciutto-cotto':[6,26,1],'prosciutto-crudo':[5,24,1],'salame-piccante':[7,31,1],speck:[5,24,1],mortadella:[6,27,1],bresaola:[5,25,1],guanciale:[15,32,3],salsiccia:[12,33,3],wurstel:[9,31,3],
funghi:[14,33,3],carciofi:[5,26,3],zucchine:[6,28,2],peperoni:[4,25,2],'melanzane-grigliate':[5,27,2],'melanzane-fritte':[4,22,1],cipolla:[7,29,3],rucola:[6,30,4],'cime-di-rapa':[5,25,2],pomodorini:[9,31,3],'datterini-rossi':[8,31,3],'datterini-gialli':[8,30,3],chiodini:[15,32,3],aglio:[10,30,3],porcini:[6,28,3],olive:[11,32,3],capperi:[16,33,4],basilico:[1,0,7],
tonno:[10,30,3],acciughe:[5,26,3],'patatine-fritte':[10,28,3],'patate-al-forno':[8,30,3],'crema-di-pistacchio':[1,0,5],'granella-di-pistacchio':[26,34,8],noci:[10,31,4],'tarallo-sbriciolato':[16,33,8]};
const RUCOLA=[[22.37,18.59],[46.66,18.39],[56.98,38.72],[33.01,56.73],[19.68,42.56],[38.46,34.29]];
const GIRO=['la-dalosco','alessio','margherita','diavola','la-fresca','bresaolina','vegetariana','la-contadina-affumicata','capricciosa','parmigiana','prosciutto-e-funghi','pasagosa','viennese'];
const ARSO='impasto-al-grano-arso',NIENTE=['pomodoro','fior-di-latte','crema-di-zucca','crema-di-tartufo'];
const GRI={'zucchine grigliate':'zucchine','peperoni grigliati':'peperoni','melanzane grigliate':'melanzane-grigliate'};
const SUOI={pomodoro:[],'fior di latte':[],basilico:['basilico'],'crema e granella di pistacchio':['crema-di-pistacchio','granella-di-pistacchio']};for(const x in GRI)SUOI[x]=[GRI[x]];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,pulito=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),aspetta=ms=>new Promise(r=>setTimeout(r,calmo?0:ms)),grande=s=>s[0].toUpperCase()+s.slice(1),n2=x=>x.toFixed(2);
const piuP=p=>'+'+(p%1?n2(p).replace('.',','):p||0),senzaTasto=n=>n.replace('*','');
const pezziDi=x=>SUOI[x]||(id=>id&&!NIENTE.includes(id)&&(RIT[id]||tuaD(id))?[id]:[])(aggDi(x)?.id),siVede=x=>x==='pomodoro'||x==='fior di latte'||/^crema di (zucca|tartufo)/.test(x)||pezziDi(x).length>0;
// posti sempre uguali per lo stesso ingrediente
const caso=s=>{let x=7;for(const c of s)x=(x*31+c.charCodeAt(0))>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}};
function sparsi(id,n,R,lato=''){const c=caso(id),l=[];let k=lato?1.05:1.5,g=0;while(l.length<n){const a=c()*6.283,r=Math.sqrt(c())*R,x=r*Math.cos(a),y=r*Math.sin(a);if((!lato||(lato==='s'?x<-5.5:x>5.5))&&l.every(p=>(p[0]-x)**2+(p[1]-y)**2>(R*k/Math.sqrt(n))**2))l.push([x,y,c()*360]);if(++g%60===0)k*=.93}return l}
const taglio=([W,H],[x,y,w,a])=>`aspect-ratio:${w}/${a};background-size:${n2(W/w*100)}% ${n2(H/a*100)}%;background-position:${(x/(W-w)*100).toFixed(3)}% ${(y/(H-a)*100).toFixed(3)}%`;
const disegnino=id=>`<svg viewBox="-20 -20 40 40" aria-hidden="true">${tuaPezzo(id,0,0,0,.45)}</svg>`;
// una porzione di un ingrediente sopra la pizza; «-2» è la doppia porzione, che cade in altri posti; lato «s» o «d» = solo su metà
function porzione(chiave,id,cade,lato=''){
 const r=RIT[id],due=chiave.startsWith(id+'-2'),[q0,R0,z]=SP[id]||[Math.min(12,(tuaD(id)||[])[3]||8),30,3],spirale=id==='crema-di-pistacchio',q=lato&&q0>1?Math.ceil(q0*.56):q0,R=(due||lato&&!spirale)&&!R0?19:R0,fisso=id==='rucola'&&!due&&!lato,P=fisso?RUCOLA:sparsi(due?id+'-2':id,q,R,spirale?'':lato);let o='';
 for(let i=0;i<q;i++){let s='aspect-ratio:1',w=10,a=10;if(r){const m=r[2][i%r[2].length];w=m[2]/7.8;a=m[3]/7.8;s=`background-image:url(${r[0]});${taglio(r[1],m)}`}
  const[x,y,g]=P[i];o+=`<i class="tx-i${cade?' cade':''}" style="${s};left:${n2(fisso?x:50+x-w/2)}%;top:${n2(fisso?y:50+y-a/2)}%;width:${n2(w)}%;--r:${fisso||q===1?0:g|0}deg;--t:${i*(q>8?38:62)}ms">${r?'':disegnino(id)}</i>`}
 const e=document.createElement('div');e.className='tx-y';e.dataset.g=chiave;e.style.zIndex=z;if(lato&&spirale)e.style.clipPath=lato==='s'?'inset(-9% 50% -9% -9%)':'inset(-9% -9% -9% 50%)';e.innerHTML=o;return e}
// gli ingredienti partono dal tasto che hai toccato e volano sulla pizza, uno dietro l'altro
let mano=null;
function vola(g){const T=tx.getBoundingClientRect(),l=[...g.children],m=mano;l.forEach((e,i)=>{const r=e.getBoundingClientRect(),w=e.offsetWidth,a=e.offsetHeight,cx=r.x+r.width/2,cy=r.y+r.height/2,dx=m.x-cx,dy=m.y-cy,c=caso(g.dataset.g+i),alto=60+c()*70,giro0=parseFloat(e.style.getPropertyValue('--r'))||0,gira=(c()<.5?-1:1)*(140+c()*180),K=[];
  for(let k=0;k<=10;k++){const t=k/10,u=1-t,s=t<.62?.34+1.1*t/.62:1.44-.44*(t-.62)/.38;K.push({translate:`${n2(dx*u)}px ${n2(dy*u-alto*4*t*u)}px`,scale:n2(s),rotate:`${n2(giro0+gira*u*u)}deg`,opacity:t<.05?0:1})}
  const f=e.cloneNode(true);f.classList.remove('cade');f.style.cssText+=`;left:${n2(cx-T.x-w/2)}px;top:${n2(cy-T.y-a/2)}px;width:${w}px;height:${a}px;z-index:15;pointer-events:none`;tx.append(f);e.style.visibility='hidden';
  f.animate(K,{duration:470+c()*130,delay:i*(l.length>9?26:46),easing:'linear',fill:'both'}).finished.catch(()=>{}).then(()=>{e.style.visibility='';f.remove();e.animate([{scale:1.09},{scale:.97,offset:.5},{scale:1}],{duration:170,easing:'ease-out'})})})}
const FOGLI={},carica=s=>FOGLI[s]??=new Promise(f=>{const i=new Image();i.onload=i.onerror=()=>f();i.src=s});

// ---- la schermata ----
const SCATOLA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5h18V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 9.5 6 4h12l3 5.5"/><path d="M9.5 13h5" stroke-linecap="round"/></svg>';
const d=document.createElement('dialog');d.id='dT';d.setAttribute('aria-labelledby','txN');
d.innerHTML=`<div class="tx" tabindex="-1"><div class="tx-t"><button type="button" data-f="esci" aria-label="Esci">×</button><button type="button" class="tx-borsa" data-f="borsa">${SCATOLA}<span hidden></span><i class="tx-n" hidden></i></button></div>
<div class="tx-b"><img class="tx-pala" data-s="tua/pala.webp" alt=""><div class="tx-g" tabindex="0" role="group" aria-label="Le pizze: scorri di lato"></div><button type="button" class="tx-f sx" data-f="prima" aria-label="Pizza prima">‹</button><button type="button" class="tx-f dx" data-f="dopo" aria-label="Pizza dopo">›</button>
<div class="tx-lato" role="group" aria-label="Dove va l'ingrediente" hidden><button type="button" data-l="" aria-pressed="true" aria-label="Su tutta la pizza"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/></svg></button><button type="button" data-l="s" aria-pressed="false" aria-label="Solo sulla metà di sinistra"><svg viewBox="0 0 24 24" aria-hidden="true"><circle class="v" cx="12" cy="12" r="9.5"/><path d="M12 2.5a9.5 9.5 0 0 0 0 19z"/></svg></button><button type="button" data-l="d" aria-pressed="false" aria-label="Solo sulla metà di destra"><svg viewBox="0 0 24 24" aria-hidden="true"><circle class="v" cx="12" cy="12" r="9.5"/><path d="M12 2.5a9.5 9.5 0 0 1 0 19z"/></svg></button></div><div class="tx-0" hidden><div><div class="tx-fondo"></div><div class="tx-den"></div><div class="tx-alto"><i></i><i></i><i></i><i></i><div class="tx-cop"><div class="tx-int"></div><div class="tx-fuori"><img data-s="tua/timbro.webp" alt=""><b>Da Losco</b></div></div></div></div></div></div>
<div class="tx-q"><div class="tx-1"><div class="tx-h"><h2 id="txN"></h2><span class="tx-e"></span></div><p class="tx-d"></p><div class="tx-due"><button type="button" class="tx-k pieno" data-f="falla"></button><button type="button" class="tx-k vuoto" data-f="cosi">Prendila così</button></div><p class="tx-l"></p><div class="tx-m" role="group" aria-label="Tutte le pizze"></div></div>
<div class="tx-2"><div class="tx-w"><button type="button" data-f="torna" aria-label="Torna alle pizze">‹</button><h2></h2><span class="tx-e" aria-live="polite"></span></div><div class="tx-j" role="group" aria-label="Impasto"><button type="button" data-a="0">Normale</button><button type="button" data-a="1"></button></div><div class="tx-c" role="group" aria-label="Cosa scegli"></div><div class="tx-s" role="group" aria-label="Ingredienti"></div><button type="button" class="tx-v"><b>${SCATOLA}</b><em>Metti nella scatola</em><u aria-hidden="true">›››</u></button><p class="tx-l"></p></div></div></div>`;
document.body.append(d);
const q=s=>d.querySelector(s),qq=s=>[...d.querySelectorAll(s)],tx=q('.tx'),giro=q('.tx-g'),pala=q('.tx-pala'),sotto=q('.tx-q'),mini=q('.tx-m'),scaf=q('.tx-s'),chip=q('.tx-c'),borsaB=q('.tx-borsa'),scena=q('.tx-0'),scat=scena.firstChild,den=q('.tx-den'),cop=q('.tx-cop');
// L = il giro delle pizze · qui = quella davanti · F = quella che si sta facendo {v,via,piu} · bozza = «La tua pizza» lasciata a metà
let L=[],qui=-1,F=null,bozza=null,occ=false,cat='',volta=0,conta=0,detto='',ultimo=0;
const nuova=v=>({v,via:new Set(),piu:new Set(),meta:new Map()}),pz=i=>giro.children[i]?.querySelector('.tx-z'),soldi=f=>conto(f.v,[...f.via],[...f.piu]);
const righe=f=>({id:f.v.id,q:1,via:[...f.v.i.filter(x=>f.via.has(x)),...[...f.via].filter(x=>!f.v.i.includes(x))],piu:C.agg.map(a=>a.id).filter(i=>f.piu.has(i)),...(M=>M.length?{meta:Object.fromEntries(M)}:{})(C.agg.map(a=>[a.id,f.meta.get(a.id)]).filter(([i,l])=>l&&f.piu.has(i)))});
const allergie=f=>{const al=[...new Set([...f.v.a,...[...f.piu].flatMap(i=>C.agg.find(a=>a.id===i)?.a||[])])].sort((a,b)=>a-b);return`${al.length?`Allergeni: ${al.map(x=>ALLERG[x]||x).join(', ')}. `:''}Se hai un'allergia, chiamaci. ${f.v.n.includes('*')?'* Ingredienti surgelati o congelati all\'origine. ':''}Immagine indicativa.`};

function monta(){
 qq('[data-s]').forEach(i=>{if(!i.src)i.src=i.dataset.s});
 const tua=Object.values(voci).find(v=>v.tua&&v.pz),prima=L[qui]?.v.id;
 L=GIRO.filter(i=>voci[i]?.pz).map(i=>({v:voci[i],img:'pizze/'+i}));L.splice(Math.min(2,L.length),0,{v:tua,img:'basi/pomodoro'});
 for(const v of Object.values(voci)){const f=tuaForma(v);if(f&&!L.some(x=>x.f===f))L.push({v,f,img:'pizze/'+f})}
 qui=Math.max(0,prima?L.findIndex(x=>x.v.id===prima):L.findIndex(x=>x.v===tua));
 giro.innerHTML=L.map((x,i)=>`<div class="tx-p"><div class="tx-r"><div class="tx-z${x.f?' lungo':''}"><img class="tx-foto${x.v.tua&&!x.f?' tela':''}" src="tua/${x.img}.webp" alt="${pulito(senzaTasto(x.v.n))}" draggable="false"${Math.abs(i-qui)>1?' loading="lazy"':''}></div></div></div>`).join('');
 mini.innerHTML=L.map((x,i)=>`<button type="button" data-i="${i}" aria-label="${pulito(senzaTasto(x.v.n))}"><i class="tx-u" style="--n:${Math.max(0,DATI.mini.indexOf(x.f||x.v.id))}"></i></button>`).join('');
 if(bozza){bozza=voci[bozza.v.id]?{...bozza,v:voci[bozza.v.id]}:null}
 qui=-1-qui; // così rotola() riscrive i testi
}
function rotola(){const W=giro.clientWidth,c=giro.scrollLeft+W/2,P=[...giro.children];if(!P.length||!W)return;const dia=P[0].firstChild.offsetWidth;let m=9,k=0;
 P.forEach((p,i)=>{const w=p.offsetWidth,r=p.firstChild,x0=(p.offsetLeft+w/2-c)/w,a=Math.abs(x0);if(a<m){m=a;k=i}if(a>1.6){r.style.visibility='hidden';return}
  r.style.visibility='';r.style.transform=`translate(${(x0*(W/2+dia*.12-w)).toFixed(1)}px,${(a*a*dia*.13).toFixed(1)}px) rotate(${(x0*105).toFixed(1)}deg) scale(${(1-.5*Math.min(1,a)).toFixed(3)})`});
 if(k!==qui){qui=k;scrivi()}}
function scrivi(){const x=L[qui],v=x.v,fin=finita(v),f=v.tua&&!x.f&&bozza;
 q('#txN').textContent=v.n;q('.tx-1 .tx-e').textContent=(x.f?'da ':'')+eur(f?soldi(f).p:v.p);
 q('.tx-d').textContent=fin?'Finita per stasera.':x.f?'Impasto, base e ripieno li scegli tu.'+(v.prova?' Prezzo di prova.':''):f?grande(descr(righe(f))||'pomodoro e fior di latte'):v.tua?`Impasto, base e fino a ${TUA_MAX} ingredienti: scegli tu.`:grande(elenco(v.i))+'.';
 q('.tx-1 .tx-l').textContent=x.f?'Immagine indicativa.':allergie(f||nuova(v));
 const uno=!!v.tua,a=q('[data-f=falla]'),b=q('[data-f=cosi]');a.textContent=f?'Continua':uno?'Inizia':'Falla tua';b.hidden=uno;a.disabled=b.disabled=fin;q('.tx-due').classList.toggle('una',uno);
 [...giro.children].forEach((p,i)=>{p.classList.toggle('qui',i===qui);if(Math.abs(i-qui)<2)p.querySelector('.tx-foto').loading='eager'});
 [...mini.children].forEach((b,i)=>b.setAttribute('aria-current',i===qui));const b1=mini.children[qui];mini.scrollTo({left:b1.offsetLeft-mini.clientWidth/2+26,behavior:calmo?'auto':'smooth'})}
const vai=(i,come='smooth')=>{const p=giro.children[Math.max(0,Math.min(L.length-1,i))];giro.scrollTo({left:p.offsetLeft+p.offsetWidth/2-giro.clientWidth/2,behavior:calmo?'auto':come})},daCapo=()=>{vai(qui,'auto');rotola()};
let foglia=0;giro.addEventListener('scroll',()=>{if(!foglia)foglia=requestAnimationFrame(()=>{foglia=0;rotola()})},{passive:true});
giro.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(s){e.preventDefault();vai(qui+s)}});
mini.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!occ)vai(+b.dataset.i,Math.abs(b.dataset.i-qui)>3?'auto':'smooth')});

// ---- falla tua ----
const vivo=id=>C.agg.find(a=>a.id===id&&!aggFinita(a)),ha=(x,f=F)=>f.v.i.includes(x)&&!f.via.has(x);
const base=(f=F)=>f.piu.has('crema-di-zucca')||ha('crema di zucca',f)?'zucca':f.piu.has('crema-di-tartufo')||ha('crema di tartufo',f)?'tartufo':ha('pomodoro',f)||f.piu.has('pomodoro')?'pomodoro':'bianca',mozz=(f=F)=>ha('fior di latte',f)||f.piu.has('fior-di-latte');
const dellaBase=i=>F.v.tua&&(i==='fior-di-latte'||TUA_BASI.some(b=>b[2]===i)),quanti=()=>[...F.piu].filter(i=>!impasto(i)&&i!=='pomodoro'&&!dellaBase(i)).length;
// come deve essere la pizza adesso: la foto con sopra le aggiunte, oppure rifatta da capo se si toglie qualcosa che nella foto si vede
function com(f){
 const v=f.v,p=i=>f.piu.has(i),rifatta=!!v.tua||[...f.via].some(x=>v.i.includes(x)&&siVede(x))||['pomodoro','crema-di-zucca','crema-di-tartufo'].some(p)||(p('fior-di-latte')&&!v.i.includes('fior di latte')),V2=new Map();
 if(rifatta)for(const x of v.i)if(ha(x,f))for(const id of pezziDi(x))V2.set(id,[id,0]);
 for(const i of f.piu)for(const id of MISTI[i]?MISTI[i].filter(x=>!f.via.has(x)).map(x=>GRI[x]).filter(Boolean):impasto(i)||NIENTE.includes(i)||!(RIT[i]||tuaD(i))?[]:[i])V2.set((v.i.some(x=>ha(x,f)&&pezziDi(x).includes(id))?id+'-2':id)+(f.meta.get(i)?'@'+f.meta.get(i):''),[id,1,f.meta.get(i)||'']);
 const velo=!rifatta||(base(f)==='pomodoro'&&mozz(f))?'':base(f)+(mozz(f)?'':'-senza');
 return{rifatta,velo,arso:v.i.some(impasto)||p(ARSO),V2}}
async function aspetto(f=F){
 const n=++volta,z=pz(qui),v=f.v,tua=!!v.tua,A=com(f),arsa=A.arso&&(A.rifatta||!v.i.some(impasto))?`tua/pizze/${A.rifatta?'margherita':v.id}-arso.webp`:'';
 await Promise.all([A.rifatta&&!tua&&carica('tua/basi/pomodoro.webp'),A.velo&&carica(`tua/basi/${A.velo}.webp`),arsa&&carica(arsa),...[...A.V2.values()].map(([id])=>RIT[id]&&carica(RIT[id][0]))]);
 if(n!==volta)return;
 const era=z.classList.contains('rifatta'),img=(s,c)=>{const i=new Image();i.className=c;i.alt='';i.src=s;return i};
 if(!z.querySelector('.tx-a')){const a=document.createElement('div');a.className='tx-a';const c=document.createElement('div');c.className='tx-comp';if(!tua)c.append(img('tua/basi/pomodoro.webp',''));z.append(c,a)}
 const c=z.querySelector('.tx-comp'),a=z.querySelector('.tx-a');
 if(A.velo&&!c.querySelector(`[data-b="${A.velo}"]`)){const i=img(`tua/basi/${A.velo}.webp`,'tx-base');i.dataset.b=A.velo;const k=c.querySelector('.tx-corona');k?k.before(i):c.append(i);i.offsetWidth}
 if(arsa){const dove=A.rifatta?c:z;if(!dove.querySelector(':scope>.tx-corona')){const i=img(arsa,'tx-corona');dove===z?c.before(i):c.append(i);i.offsetWidth}}
 c.querySelectorAll('.tx-base').forEach(i=>i.classList.toggle('si',i.dataset.b===A.velo));z.classList.toggle('arso',A.arso);z.classList.toggle('rifatta',A.rifatta);
 for(const g of[...a.children])if(!A.V2.has(g.dataset.g)&&!g.dataset.via){g.dataset.via=1;g.querySelectorAll('.tx-i').forEach(i=>{i.classList.remove('cade');i.offsetWidth;i.classList.add('via')});setTimeout(()=>g.remove(),calmo?0:240)}
 let caduti=false;const dito=!calmo&&mano&&performance.now()-mano.t<1600&&z.closest('.tx-p.qui');for(const[k,[id,daFuori,lato]]of A.V2){if([...a.children].some(g=>g.dataset.g===k&&!g.dataset.via))continue;const cade=!calmo&&!!(daFuori||era);caduti||=cade;const g=porzione(k,id,cade&&!(dito&&daFuori),lato||'');a.append(g);if(cade&&dito&&daFuori)vola(g)}
 if(caduti){const m=++ultimo;for(const t of[420,640,860])setTimeout(()=>{if(m!==ultimo)return;z.classList.remove('botta');z.offsetWidth;z.classList.add('botta')},t)}
}
function pulisciPizza(i){const z=pz(i);if(!z)return;z.classList.remove('arso','rifatta','botta');z.querySelectorAll('.tx-corona,.tx-comp,.tx-a').forEach(x=>x.remove())}
// lo scaffale: ogni voce ha chiave, figura, nome, prezzo e se è accesa
const icoBase=n=>`<em class="base" style="background-position:${n*100/3}% 0"></em>`,ico=id=>{const i=DATI.icone.indexOf(id);return i<0?`<em style="background:none">${tuaD(id)?disegnino(id):`<svg viewBox="-20 -20 40 40"><path d="M-11 10C-13-6 0-13 12-12C13 1 5 13-8 11M-11 14C-6 4 1-2 7-6" fill="none" stroke="#5C7F3B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`}</em>`:`<em style="background-position:${i%11*10}% ${n2((i/11|0)*100/3)}%"></em>`};
const icoSua=x=>x==='pomodoro'?icoBase(0):x==='fior di latte'?ico('mozzarella-di-bufala'):x==='crema di zucca'?icoBase(2):x==='crema di tartufo'?icoBase(3):ico(pezziDi(x)[0]||x);
function voceS(){const v=F.v;
 if(cat==='Base')return[...TUA_BASI.map((b,i)=>[b,i]).filter(([b])=>b[2]?vivo(b[2]):b[0]!=='pomodoro'||v.i.includes('pomodoro')||vivo('pomodoro')).map(([b,i])=>({k:'b:'+b[0],i:icoBase(i),n:b[1],p:b[2]?piuP(vivo(b[2]).p):'',on:base()===b[0]})),{k:'m:',i:ico('mozzarella-di-bufala'),n:'Fior di latte',p:v.i.includes('fior di latte')?'':piuP(vivo('fior-di-latte')?.p),on:mozz(),via:!mozz()}];
 if(cat==='Togli')return[...v.i.filter(x=>!impasto(x)).map(x=>({k:'t:'+x,i:icoSua(x),n:grande(x),p:'',on:ha(x),via:!ha(x)})),...(!v.i.includes('pomodoro')&&vivo('pomodoro')?[{k:'r:',i:icoBase(0),n:'Falla rossa',p:'+0',on:F.piu.has('pomodoro')}]:[])];
 const l=[];for(const a of C.agg){if((a.g||'Altro')!==cat||aggFinita(a)||impasto(a.id)||a.id==='pomodoro'||dellaBase(a.id))continue;const M=MISTI[a.id];
  if(M){if(!M.some(x=>v.i.includes(x)))for(const x of M)l.push({k:`x:${a.id}:${x}`,i:ico(GRI[x]||a.id),n:grande(x),p:F.piu.has(a.id)&&F.via.has(x)?'+0':piuP(a.p),on:F.piu.has(a.id)&&!F.via.has(x)});continue}
  const sua=v.i.find(x=>aggDi(x)?.id===a.id);l.push({k:'a:'+a.id,i:ico(a.id),n:a.n+(sua&&ha(sua)?', doppia':'')+(F.piu.has(a.id)&&F.meta.get(a.id)?', metà':''),p:sua&&!ha(sua)?'+0':piuP(a.p),on:F.piu.has(a.id)})}
 return l}
function scaffale(){const l=voceS();if(scaf.dataset.c!==F.v.id+cat||scaf.children.length!==l.length){scaf.dataset.c=F.v.id+cat;scaf.innerHTML=l.map(x=>`<button type="button" data-k="${pulito(x.k)}"><span>${x.i}<i></i></span><small></small></button>`).join('');scaf.scrollLeft=0}
 l.forEach((x,i)=>{const b=scaf.children[i],p=b.querySelector('i');b.setAttribute('aria-pressed',!!x.on);b.classList.toggle('tolto',!!x.via);b.querySelector('small').textContent=x.n;p.textContent=x.p;p.hidden=!x.p})}
function tocco(k){const v=F.v,i=k.indexOf(':'),t=k.slice(0,i),x=k.slice(i+1),pieno=()=>quanti()>=TUA_MAX&&(dico(`Al massimo ${TUA_MAX} aggiunte, così cuoce bene. Togline una per cambiare.`),true);
 if(t==='b'){for(const b of TUA_BASI)if(b[2])F.piu.delete(b[2]);F.piu.delete('pomodoro');F.via.delete('pomodoro');const rossa=v.i.includes('pomodoro');if(x==='pomodoro'){if(!rossa)F.piu.add('pomodoro')}else{if(rossa)F.via.add('pomodoro');const c=TUA_BASI.find(b=>b[0]===x)[2];if(c)F.piu.add(c)}}
 if(t==='m'){const c=v.i.includes('fior di latte');if(mozz())c?F.via.add('fior di latte'):F.piu.delete('fior-di-latte');else c?F.via.delete('fior di latte'):F.piu.add('fior-di-latte')}
 if(t==='t'){if(F.via.has(x))F.via.delete(x);else{F.via.add(x);const a=aggDi(x)?.id;if(a&&!MISTI[a])F.piu.delete(a)}}
 if(t==='r')F.piu.has('pomodoro')?F.piu.delete('pomodoro'):F.piu.add('pomodoro');
 if(t==='a'){const sua=v.i.find(y=>F.via.has(y)&&aggDi(y)?.id===x);if(sua)F.via.delete(sua);else if(F.piu.has(x)&&(F.meta.get(x)||'')===lato()){F.piu.delete(x);F.meta.delete(x)}else{if(!F.piu.has(x)&&pieno())return;F.piu.add(x);lato()?F.meta.set(x,lato()):F.meta.delete(x)}}
 if(t==='x'){const j=x.indexOf(':'),a=x.slice(0,j),y=x.slice(j+1),M=MISTI[a],su=M.filter(o=>F.piu.has(a)&&!F.via.has(o)),w=su.indexOf(y);if(w<0&&!F.piu.has(a)&&pieno())return;w<0?su.push(y):su.splice(w,1);M.forEach(o=>F.via.delete(o));if(su.length){F.piu.add(a);M.forEach(o=>su.includes(o)||F.via.add(o))}else{F.piu.delete(a);F.meta.delete(a)}}
 navigator.vibrate?.(12);mia()}
function mia(subito){const c=soldi(F);latoB.hidden=!SU_WA||cat==='Base'||cat==='Togli';scaffale();prezzoSu(c.p,subito);q('.tx-2 .tx-l').textContent=allergie(F);
 const suo=F.v.i.some(impasto),A=vivo(ARSO);qq('.tx-j button').forEach(b=>{const uno=b.dataset.a==='1';b.setAttribute('aria-pressed',uno===(suo||F.piu.has(ARSO)));b.disabled=suo?!uno:uno&&!A;if(uno)b.textContent=suo?'È già al grano arso':A?`Grano arso, + ${eur(A.p)}`:'Grano arso, finito'});
 [...chip.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cat));
 const t=c.come?`Così è la nostra ${c.come}: costa come sul menù.`:c.parte?`Parte dalla nostra ${c.parte}: paghi il prezzo del menù.`:c.cambio?`Con il cambio risparmi ${eur(c.cambio)}.`:c.tolto?`Al posto di quello che hai tolto puoi mettere un ingrediente fino a ${eur(c.tolto)} senza pagare di più.`:'';if(t&&t!==detto)dico(t,4200,1);else if(!t)q('.tx-detto[data-conto]')?.remove();detto=t;aspetto()}
function prezzoSu(v,subito){const el=q('.tx-2 .tx-e'),da=+el.dataset.v||v,t0=performance.now();el.dataset.v=v;cancelAnimationFrame(conta);if(calmo||subito||da===v){el.textContent=eur(v);return}
 const f=t=>{const k=Math.min(1,(t-t0)/320);el.textContent=eur(da+(v-da)*(1-(1-k)**3));if(k<1)conta=requestAnimationFrame(f)};conta=requestAnimationFrame(f)}
function falla(){if(occ)return;const x=L[qui],v=x.v;if(finita(v))return;if(x.f){apriVoce(Object.values(voci).find(o=>o.tua&&!tuaForma(o)),x.f);return}
 daCapo();F=v.tua&&bozza||nuova(v);bozza=null;detto='';const gr=[...new Set(C.agg.filter(a=>!aggFinita(a)&&!impasto(a.id)&&a.id!=='pomodoro'&&!dellaBase(a.id)&&!MISTI[a.id]?.some(y=>v.i.includes(y))).map(a=>a.g||'Altro'))].filter(g=>g!=='Impasto e base'),pr=v.tua?'Base':'Togli';
 cat=pr;chip.innerHTML=[pr,...gr].map(g=>`<button type="button" data-c="${pulito(g)}">${pulito(g.split(' ')[0])}</button>`).join('');chip.scrollLeft=0;scaf.dataset.c='';q('.tx-2 h2').textContent=v.n;mettiLato('');mia(true);tx.classList.add('mia');
 for(const g in DATI.gruppi)carica('tua/ing-'+g+'.webp');if(v.tua)for(const b of['bianca','pomodoro-senza','zucca','tartufo'])carica(`tua/basi/${b}.webp`)}
function chiudi(fatta){if(!F)return;const f=F;F=null;volta++;latoB.hidden=true;tx.classList.remove('mia');if(f.v.tua&&!fatta&&(f.via.size||f.piu.size))bozza=f;else pulisciPizza(qui);scrivi()}
chip.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!F||occ)return;cat=b.dataset.c;mia();b.scrollIntoView({inline:'center',block:'nearest',behavior:calmo?'auto':'smooth'})});
scaf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!F||occ)return;const r=b.querySelector('span').getBoundingClientRect();mano={x:r.x+r.width/2,y:r.y+r.height/2,t:performance.now()};tocco(b.dataset.k)});
// dove va il prossimo ingrediente: tutta la pizza o solo metà. Solo con gli ordini su WhatsApp: lì la metà si legge scritta
const latoB=q('.tx-lato'),lato=()=>latoB.hidden?'':latoB.dataset.l||'',mettiLato=l=>{latoB.dataset.l=l;latoB.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l))};
latoB.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mettiLato(b.dataset.l);if(b.dataset.l&&!mem.get('dl_meta')){mem.set('dl_meta',1);dico('Adesso tocca gli ingredienti: vanno solo su questa metà.',3200)}});
q('.tx-j').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!F||occ||F.v.i.some(impasto))return;b.dataset.a==='1'?F.piu.add(ARSO):F.piu.delete(ARSO);mia()});

// ---- nella scatola ----
const mv=(el,k,o)=>calmo?{finished:Promise.resolve(Object.assign(el.style,k.at(-1)))}:el.animate(k,{fill:'forwards',easing:'cubic-bezier(.4,0,.2,1)',...o});
async function impacchetta(){
 if(occ||finita(L[qui].v)||L[qui].f)return;occ=true;daCapo();const z=pz(qui),posto=giro.children[qui],r=righe(F||nuova(L[qui].v)),copia=z.cloneNode(true);copia.classList.remove('botta');copia.querySelectorAll('.cade').forEach(x=>x.classList.remove('cade'));
 const anim=[],m=(...a)=>{const x=mv(...a);anim.push(x);return x.finished};den.replaceChildren(copia);scena.hidden=false;posto.style.visibility='hidden';sotto.style.transform='translateY(104%)';
 const giu=q('.tx-b').clientHeight;cop.style.visibility='hidden';const R=scena.getBoundingClientRect(),T=tx.getBoundingClientRect(),dy=Math.max(giu*.1,(T.y+T.height/2-R.y-R.height/2)*.86);
 for(const e of['.tx-fondo','.tx-alto']){const f=e==='.tx-alto'?' translateZ(32px)':'';m(q(e),[{transform:`translateY(${giu}px)${f}`},{transform:`translateY(0)${f}`}],{duration:520,delay:60,fill:'both',easing:'cubic-bezier(.15,.8,.25,1)'})}
 m(pala,[{transform:'none'},{transform:`translateY(${-giu*1.3}px)`}],{duration:560,delay:330,easing:'cubic-bezier(.5,0,.85,.4)'});
 m(den,[{transform:'translateZ(26px) scale(1)'},{transform:'translateZ(26px) scale(1.03)',offset:.5},{transform:'translateZ(9px) scale(.95)'}],{duration:620,delay:200,fill:'both'});
 await m(scat,[{transform:'translateY(0) rotateX(0)'},{transform:`translateY(${dy}px) rotateX(27deg)`}],{duration:620,delay:360,fill:'both'});await aspetta(200);cop.style.visibility='';
 await m(cop,[{transform:'rotateX(172deg)'},{transform:'rotateX(0)',offset:.84,easing:'ease-out'},{transform:'rotateX(4deg)',offset:.93,easing:'ease-in'},{transform:'rotateX(0)'}],{duration:760,easing:'cubic-bezier(.5,0,.75,.4)'});navigator.vibrate?.(25);
 await m(scat,[{transform:`translateY(${dy}px) rotateX(27deg)`},{transform:`translateY(${dy*.94}px) rotateX(6deg)`}],{duration:420});await aspetta(520);
 const a=scena.getBoundingClientRect(),b=borsaB.getBoundingClientRect(),X=b.x+b.width/2-a.x-a.width/2,Y=b.y+b.height/2-a.y-a.height/2;
 await m(scena,[{transform:'none'},{transform:`translate(${X*.55}px,${Y*.35}px) scale(.55) rotate(-5deg)`,offset:.5},{transform:`translate(${X}px,${Y-dy*.075}px) scale(.08) rotate(9deg)`}],{duration:620,easing:'cubic-bezier(.45,0,.75,.6)'});
 const chi=x=>JSON.stringify([x.id,x.o||'',[...x.via].sort(),[...x.piu].sort(),Object.entries(x.meta||{}).sort()]),u=carrello.find(x=>chi(x)===chi(r)),primo=!carrello.length;u?u.q=Math.min(20,u.q+1):carrello.push(r);barra();
 scena.hidden=true;anim.forEach(x=>x.cancel?.());if(calmo)for(const e of[scena,scat,cop,q('.tx-fondo'),q('.tx-alto'),pala,den])e.style.transform='';den.replaceChildren();
 F?chiudi(true):0;posto.style.visibility='';sotto.style.transform='';
 if(!calmo){const o={duration:480,easing:'cubic-bezier(.2,.9,.3,1)'},g=giro.animate([{transform:`translateY(${-giu*.5}px)`,opacity:0},{transform:'none',opacity:1}],o),p=pala.animate([{transform:`translateY(${-giu*.5}px)`},{transform:'none'}],o);await Promise.all([g.finished,p.finished])}
 occ=false;if(primo)dico('È nella scatola. Quando hai finito, tocca «Ordina» qui sopra.',3600)}
function segna(){const n=carrello.reduce((s,r)=>s+r.q,0),i=q('.tx-n'),s=borsaB.querySelector('span'),era=i.textContent;i.textContent=n;i.hidden=!n;s.hidden=!n;s.textContent='Ordina';borsaB.classList.toggle('piena',!!n);borsaB.setAttribute('aria-label',n?`Ordina: ${n} ${n===1?'prodotto':'prodotti'}, ${eur(totale())}`:'La tua scatola, vuota');if(era!==String(n)){i.classList.remove('su');i.offsetWidth;i.classList.add('su')}}
// la barra: si trascina oppure basta un tocco
{const B=q('.tx-v'),k=B.querySelector('b'),t=B.querySelector('em');let x0=null,dx=0,mosso=false,finito=0;const fine=()=>B.clientWidth-56,metti=x=>{k.style.transform=`translateX(${x}px)`;t.style.opacity=1-x/fine()},molle=()=>{k.style.transition=t.style.transition='transform .22s,opacity .22s'};
 const parti=async()=>{if(occ||!F)return;molle();metti(fine());await aspetta(200);await impacchetta();metti(0)};
 B.addEventListener('pointerdown',e=>{if(occ)return;x0=e.clientX;dx=0;mosso=false;k.style.transition=t.style.transition='none';try{B.setPointerCapture(e.pointerId)}catch{}});
 B.addEventListener('pointermove',e=>{if(x0===null)return;dx=Math.max(0,Math.min(fine(),e.clientX-x0));if(dx>6)mosso=true;metti(dx)});
 // dopo un trascinamento il telefono non manda il «click»: si parte da qui, e il click del mouse che arriva subito dopo non conta
 B.addEventListener('pointerup',()=>{if(x0===null)return;x0=null;molle();if(!mosso)return;finito=performance.now();dx>=fine()*.45?parti():metti(0)});
 B.addEventListener('pointercancel',()=>{if(x0===null)return;x0=null;molle();metti(0)});
 B.addEventListener('click',()=>{if(performance.now()-finito>350)parti()})}

// ---- avvisi, scatola e ordine ----
let tDetto=0;const velo=()=>q('.tx-velo');
function dico(t,ms=2600,conto=0){clearTimeout(tDetto);q('.tx-detto')?.remove();const e=document.createElement('div');e.className='tx-detto';e.setAttribute('role','status');if(conto)e.dataset.conto=1;e.textContent=t;tx.append(e);tDetto=setTimeout(()=>e.remove(),ms)}
function foglio(h){velo()?.remove();const v=document.createElement('div');v.className='tx-velo';v.innerHTML=`<div class="tx-foglio" role="dialog" aria-modal="true" tabindex="-1">${h}</div>`;tx.append(v);const f=v.firstChild;f.focus({preventScroll:true});v.addEventListener('click',e=>{if(e.target===v||e.target.closest('[data-via]'))v.remove()});return f}
let ora='';
function ordina(){
 if(!carrello.length){foglio('<h2>La tua scatola</h2><p>È vuota. Scegli una pizza e mettila dentro.</p><button type="button" class="tx-k pieno" data-via>Scegli una pizza</button>');return}
 const no=SU_WA&&chiuso();if(no){foglio(`<h2>${no[0]}</h2><p>${no[1]}</p><a class="tx-k pieno" href="tel:${C.tel||'+393278921023'}">Chiama il ristorante</a><button type="button" class="tx-k vuoto" data-via>Torna alle pizze</button>`);return}
 const dentro=!SU_WA&&!chiuso(),R=ritiro();if(!dentro&&!R.l.includes(ora))ora=R.l.find(x=>x>='19:30')||R.l[0];
 const f=foglio(`<h2>La tua scatola</h2>${carrello.map((r,i)=>{const v=voci[r.id],n=DATI.mini.indexOf(tuaForma(v)||v.id);return`<div class="tx-x">${n<0?'':`<i class="tx-u" style="--n:${n}"></i>`}<div><b>${pulito(v.n)}</b><small>${pulito(descr(r)||(v.pz?'così com\'è':''))}</small><strong>${eur(prezzo(r))}</strong></div><button type="button" data-meno="${i}" aria-label="Togline una">−</button><b>${r.q}</b><button type="button" data-piu="${i}" aria-label="Aggiungine una">+</button></div>`}).join('')}<div class="tx-piu"><button type="button" class="tx-k vuoto" data-via>+ Altra pizza</button><button type="button" class="tx-k vuoto" data-resto>+ ${S.noCucina?'Bibite':'Cucina e bibite'}</button></div><div class="tx-tot"><span>Totale</span><span>${eur(totale())}</span></div>`
 +(dentro?'<button type="button" class="tx-k pieno" data-online>Scegli l\'orario</button>':`<p><b>La ritiro ${R.quando} alle</b></p><div class="tx-o" role="group" aria-label="Orario">${R.l.map(o=>`<button type="button" data-ora="${o}" aria-pressed="${o===ora}">${o}</button>`).join('')}</div><label class="tx-nome">Nome<input autocomplete="name" maxlength="40" enterkeyhint="done"></label><p class="tx-err" role="alert" hidden>Scrivi il tuo nome.</p><a class="tx-k wa" target="_blank" rel="noopener">Manda su WhatsApp</a><p class="tx-l">Si apre WhatsApp con l'ordine già scritto: premi invio. Ti rispondiamo lì per confermare. Paghi al ritiro, in Via Ugo Foscolo 35/37.</p>`)
);
 const nome=f.querySelector('input'),a=f.querySelector('.wa');
 if(a){nome.value=mem.get('dl_chi')?.n||'';
  a.addEventListener('click',e=>{if(nome.value.trim().length<2){e.preventDefault();f.querySelector('.tx-err').hidden=false;nome.focus();return}mem.set('dl_chi',{...mem.get('dl_chi'),n:nome.value.trim()});a.href=indirizzoWA(testoWA(ora,nome.value.trim()));setTimeout(mandato,900)});a.href=indirizzoWA('');nome.addEventListener('input',()=>f.querySelector('.tx-err').hidden=true);setTimeout(()=>f.querySelector('[aria-pressed=true]')?.scrollIntoView({inline:'center',block:'nearest'}),0)}
 f.addEventListener('click',e=>{const o=e.target.closest('[data-ora]'),m=e.target.closest('[data-meno]'),p=e.target.closest('[data-piu]');
  if(o){ora=o.dataset.ora;f.querySelectorAll('[data-ora]').forEach(b=>b.setAttribute('aria-pressed',b===o))}
  if(m||p){const i=+(m||p).dataset[m?'meno':'piu'],r=carrello[i],giu=f.scrollTop;if(nome)mem.set('dl_chi',{...mem.get('dl_chi'),n:nome.value.trim()});if(p)r.q=Math.min(20,r.q+1);else if(--r.q<(voci[r.id].m||1))carrello.splice(i,1);barra();ordina();if(velo())velo().firstChild.scrollTop=giu}
  if(e.target.closest('[data-online]')){d.close();$('vedi').click()}
  // il resto del menù: si chiude la pizza e la pagina sotto parte dal primo piatto che non è una pizza; la scatola resta piena
  if(e.target.closest('[data-resto]')){const k=C.cat.find(k=>k.voci.some(v=>!v.pz&&!cucinaVia(v))),dove=()=>document.getElementById(k?.n.toLowerCase().replace(/[^a-z]+/g,'-'))?.scrollIntoView();d.addEventListener('close',()=>setTimeout(dove,30),{once:true});d.close()}})}
function mandato(){const f=foglio('<h2>L\'hai mandato?</h2><p>L\'ordine parte solo se premi invio su WhatsApp. Poi ti rispondiamo lì per confermare.</p><button type="button" class="tx-k pieno" data-si>Sì, mandato</button><button type="button" class="tx-k vuoto" data-no>No, torna all\'ordine</button>');
 f.querySelector('[data-si]').onclick=()=>{carrello=[];barra();velo()?.remove();dico('Grazie! Ti rispondiamo su WhatsApp.',4000)};f.querySelector('[data-no]').onclick=ordina}

d.addEventListener('click',e=>{if(occ)return;if(e.target===d){d.close();return}const f=e.target.closest('[data-f]')?.dataset.f;if(!f)return;({esci:()=>d.close(),borsa:ordina,prima:()=>vai(qui-1),dopo:()=>vai(qui+1),falla,cosi:impacchetta,torna:()=>chiudi()})[f]()});
// «indietro» del telefono: prima chiude il foglio, poi torna alle pizze, poi esce
d.addEventListener('cancel',e=>{if(e.target!==d)return;if(occ)e.preventDefault();else if(velo()){e.preventDefault();velo().remove()}else if(F){e.preventDefault();chiudi()}});
d.addEventListener('close',()=>{if(F)chiudi();velo()?.remove();document.documentElement.style.cssText='';barra()});
new ResizeObserver(()=>{if(d.open&&!occ&&L.length)daCapo()}).observe(giro);
window.TUA={puo:()=>CSS.supports('width','1cqw')&&'animate'in d,segna,apri(){if(d.open)return;monta();document.documentElement.style.cssText='overflow:hidden;overscroll-behavior:none';d.showModal();segna();const da=-1-qui;giro.scrollLeft=0;vai(da,'auto');rotola();if(bozza&&L[qui].v.tua)aspetto(bozza);tx.focus({preventScroll:true})}};
}
