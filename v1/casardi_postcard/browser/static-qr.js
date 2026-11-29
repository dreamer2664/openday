/* Static QR sender. Original code, MIT. No network or visitor persistence. */
globalThis.CasardiStaticQR=(()=>{
 'use strict';
 const $=s=>document.querySelector(s);let revision=0;
 function base(value){const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.port||u.search||u.hash||!u.pathname.endsWith('/v1/')||u.href.length>127)throw new Error('Indirizzo del ricevitore non valido.');if(!u.hostname.endsWith('.github.io')&&!u.hostname.endsWith('.netlify.app'))throw new Error('Hosting non previsto.');return u.href;}
 function qr(url,label){
  if(url.length>350)throw new Error('Collegamento troppo lungo: non mostro un QR troppo denso.');
  const q=qrcode(0,'Q');q.addData(url,'Byte');q.make();const n=q.getModuleCount(),side=n+8,svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 '+side+' '+side);svg.setAttribute('role','img');svg.setAttribute('aria-label',label);svg.setAttribute('shape-rendering','crispEdges');svg.dataset.modules=String(n);svg.dataset.version=String((n-17)/4);
  const white=document.createElementNS(svg.namespaceURI,'rect');white.setAttribute('width',String(side));white.setAttribute('height',String(side));white.setAttribute('fill','#fff');svg.append(white);let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+='M'+(x+4)+','+(y+4)+'h1v1h-1z';const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',d);path.setAttribute('fill','#000');svg.append(path);return svg;
 }
 function clear(){++revision;$('#static-qr-box').hidden=true;for(const id of ['#static-primary-qr','#static-backup-qr','#static-zoom-image'])$(id).replaceChildren();for(const id of ['#static-primary-link','#static-backup-link'])$(id).removeAttribute('href');$('#static-qr-status').textContent='';$('#static-qr-size').textContent='';$('#static-qr-error').textContent='';$('#static-backup-card').hidden=true;$('#static-qr-zoom')?.close();}
 async function publish(job){
  clear();const ticket=revision;$('#static-qr-box').hidden=false;$('#static-qr-status').textContent='Creo il QR personale sul dispositivo…';
  try{
   await new Promise(r=>setTimeout(r,0));if(ticket!==revision)return;
   const token=CasardiWire.encode(job),primary=base(CASARDI_STATIC_CONFIG.primary)+'#'+token,first=qr(primary,'QR principale: ricostruisci e scarica la cartolina');
   const backup=CASARDI_STATIC_CONFIG.backup?base(CASARDI_STATIC_CONFIG.backup)+'#'+token:null,second=backup?qr(backup,'QR di riserva indipendente'):null;if(ticket!==revision)return;
   $('#static-primary-qr').replaceChildren(first);$('#static-primary-link').href=primary;$('#static-backup-card').hidden=!backup;$('#static-backup-pending').hidden=!!backup;
   if(backup){$('#static-backup-qr').replaceChildren(second);$('#static-backup-link').href=backup;}
   $('#static-qr-status').textContent='Scansiona con il telefono, poi scegli Scarica PNG. Funziona con Internet sul telefono, anche dopo la chiusura del PC.';
   $('#static-qr-size').textContent='QR Q · '+primary.length+' caratteri · versione '+first.dataset.version+' · nessuna foto inviata dal PC';
  }catch(e){if(ticket!==revision)return;$('#static-qr-status').textContent='QR non disponibile. Il PNG locale rimane scaricabile.';$('#static-qr-error').textContent=e.message||'Non riesco a generare il codice.';}
 }
 function init(){
  // The old Go launcher can still serve this file. Its injected owner key is
  // deliberately unused and removed: this edition calls no bridge endpoints.
  document.getElementById('local-service-config')?.remove();
  for(const id of ['#transfer-box','#service-controls','#transfer-local-only'])if($(id))$(id).hidden=true;
  for(const [button,image] of [['#static-enlarge','#static-primary-qr svg'],['#static-backup-enlarge','#static-backup-qr svg']])$(button).addEventListener('click',()=>{const s=$(image);if(!s)return;$('#static-zoom-image').replaceChildren(s.cloneNode(true));$('#static-qr-zoom').showModal();});
  $('#static-zoom-close').addEventListener('click',()=>$('#static-qr-zoom').close());
 }
 return{init,publish,clear};
})();
// Compatibility surface for unchanged reset calls in the existing creator.
// No listener, fetch, polling, upload, Cloudflare, LAN or owner API is used.
globalThis.CasardiBridge={clear:()=>Promise.resolve(),available:()=>false,init(){},publish(){}};
