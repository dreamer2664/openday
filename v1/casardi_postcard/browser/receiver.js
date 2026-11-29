/* Read-only static postcard receiver. Original code, MIT.
 * All resources are local to this hosting origin; personal state stays in #.
 * No backend, visitor account, analytics, cookies or app persistence.
 */
(()=>{
 'use strict';
 const $=s=>document.querySelector(s),R=CasardiRender;let file=null,imageURL=null,creditsURL=null;
 const message=text=>{$('#status').textContent=text;};
 function fail(text){window.CASARDI_RECEIVER_FINISHED=true;$('#loading').hidden=true;$('#result').hidden=true;$('#failure').hidden=false;$('#recovery').hidden=false;message(text);}
 function routeBase(value){const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.port||u.search||u.hash||!u.pathname.endsWith('/v1/')||u.href.length>127||(!u.hostname.endsWith('.github.io')&&!u.hostname.endsWith('.netlify.app')))throw new Error('Riserva non valida');return u.href;}
 async function routing(token){try{const r=await fetch('../routing.json',{cache:'no-cache',credentials:'omit'});if(!r.ok)return;const cfg=await r.json(),here=location.href.split('#')[0];for(const value of [cfg.primary,cfg.backup]){if(!value)continue;const next=routeBase(value);if(next!==here){$('#other-host').href=next+'#'+token;$('#other-host').hidden=false;break;}}}catch(_){/* Routing is optional; never blocks rendering or PNG export. */}}
 async function start(){
  let canvas=null,timer=null;const ctl=new AbortController();try{
   const token=location.hash.slice(1);if(!token){fail('Manca il codice della cartolina. Scansiona il QR personale mostrato sul PC dello stand.');return;}
   const job=CasardiWire.decode(token);routing(token);
   if(!HTMLCanvasElement.prototype.toBlob||!window.TextEncoder||!window.TextDecoder||!window.File)throw new Error('Browser non compatibile. Apri il collegamento in un browser aggiornato.');
   const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>{ctl.abort();reject(new Error('Caricamento troppo lento. Controlla Internet e premi Riprova: il tuo codice rimane nel link.'));},90000);});
   const render=async()=>{
    message('Carico i font e lo sfondo della tua cartolina…');const loaded=await R.fontsReady();if(loaded.some(f=>!f.length))throw new Error('Non riesco a caricare tutti i font. Controlla Internet e premi Riprova: non genero una copia con font sostitutivi.');
    return R.compose(job,3000,{signal:ctl.signal,onProgress:p=>{if(ctl.signal.aborted)return;$('#progress').value=p;message(p<.5?'Preparo lo sfondo originale…':'Ricostruisco personaggio, targhetta e decorazioni…');}});
   };
   canvas=await Promise.race([render(),timeout]);const blob=await R.pngBlob(canvas,job,ctl.signal);R.dispose(canvas);canvas=null;
   const name='cartolina-casardi-'+job.scene+'-'+(job.mode==='nes'?'pixel':'foto')+'.png';file=new File([blob],name,{type:'image/png'});imageURL=URL.createObjectURL(blob);creditsURL=URL.createObjectURL(new Blob([R.credit(job).text],{type:'text/plain;charset=utf-8'}));
   $('#postcard').src=imageURL;$('#postcard').classList.toggle('pixel',job.mode==='nes');await $('#postcard').decode();$('#save').href=imageURL;$('#save').download=name;$('#open-image').href=imageURL;$('#credits-download').href=creditsURL;
   let share=false;try{share=!!navigator.share&&!!navigator.canShare?.({files:[file]});}catch(_){}$('#share').hidden=!share;
   $('#file-details').textContent='PNG · 3000 × 2000 px · '+(blob.size/1048576).toLocaleString('it-IT',{maximumFractionDigits:1})+' MB · crediti inclusi';$('#progress').value=1;$('#loading').hidden=true;$('#failure').hidden=true;$('#recovery').hidden=true;$('#result').hidden=false;message('La tua cartolina è pronta.');window.CASARDI_RECEIVER_FINISHED=true;
  }catch(e){let text=e.message||'Caricamento incompleto. Controlla Internet e premi Riprova. Il codice della cartolina rimane nel collegamento.';if(/incorporat|font.*could not|network.*error/i.test(text))text='Non riesco a caricare una risorsa originale (font, sfondo o decorazione). Controlla Internet e premi Riprova: non genero una copia incompleta.';fail(text);}
  finally{clearTimeout(timer);R.dispose(canvas);R.clear();}
 }
 $('#share').addEventListener('click',async()=>{if(!file)return;try{await navigator.share({files:[file],title:'Cartolina Casardi · Open Day 2026/27'});}catch(e){if(e.name!=='AbortError')$('#save-help').textContent='Condivisione non disponibile qui. Usa Scarica PNG oppure Apri immagine e il menu del browser.';}});
 const sources=$('#sources');for(const s of PORTABLE.catalogue.scenes){const m=PORTABLE.metadata[s.id],p=document.createElement('p');p.textContent=s.label+' — '+m.artist+' — '+m.lic+' ';for(const [label,url]of [['Fonte',m.page],['Licenza',m.licurl]]){const a=document.createElement('a');a.href=url;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';p.append(a,' ');}sources.append(p);}
 $('#lpc-credits').textContent=PORTABLE.lpcCredits;for(const [name,text]of Object.entries(PORTABLE.licenses)){const d=document.createElement('details'),s=document.createElement('summary'),pre=document.createElement('pre');s.textContent=name;pre.textContent=text;d.append(s,pre);$('#licenses').append(d);}
 // A newly scanned token in a reused tab must never leave the previous PNG.
 addEventListener('hashchange',()=>location.reload());
 addEventListener('pagehide',()=>{if(imageURL)URL.revokeObjectURL(imageURL);if(creditsURL)URL.revokeObjectURL(creditsURL);});
 start();
})();
