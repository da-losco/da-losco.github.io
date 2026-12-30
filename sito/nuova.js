'use strict';
// Una pagina rimasta aperta sul telefono si accorge da sola che il sito è cambiato e si ricarica.
// (il telefono riapre le schede dalla sua memoria, anche dopo giorni; Alessio, 30/12/2026: «il sito non l'hai aggiornato?»)
// Non disturba chi sta scegliendo o scrivendo, a meno che non sia stato via mezz'ora. La scatola dell'ordine resta salvata.
if(window===top){
 const mia=Date.parse(document.lastModified),K='dl_fresca';let ultimo=0,via=0,lontano=false;
 const occupato=()=>!lontano&&(!!document.querySelector('dialog[open]')||!!document.activeElement?.matches('input,textarea,select'));
 const guarda=async()=>{
  if(document.hidden||!mia||Date.now()-ultimo<30000)return;ultimo=Date.now();
  try{
   const r=await fetch(location.pathname,{method:'HEAD',cache:'no-store'}),s=Date.parse(r.headers.get('last-modified'));
   if(!r.ok||!(s>mia+5000))return;
   const p=JSON.parse(sessionStorage.getItem(K)||'{}');
   if(p.s===s&&Date.now()-p.t<900000)return; // già ricaricata per questa: il server non la dà ancora dappertutto
   if(occupato()){ultimo=0;return}
   sessionStorage.setItem(K,JSON.stringify({s,t:Date.now()}));location.reload();
  }catch(e){}
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)via=Date.now();else{lontano=!!via&&Date.now()-via>1800000;guarda()}});
 addEventListener('pageshow',e=>{if(e.persisted)guarda()});
 document.addEventListener('close',()=>setTimeout(guarda,400),true); // chiusa la finestra si riprova
 guarda();
}
