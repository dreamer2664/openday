import {rooms,H,ST,exhibits} from './layout.js';
import {seed} from './art.js';
export function furniture(b,sim,sign,hit){const r=seed(174), ink='#374951',paper='#f7e6bd',wood='#a47758';
 const box=(...args)=>b.box(...args);
 function desk(x,z,y,w,d,tint=wood){box('ink',x,y+.76,z,w,.13,d,tint);for(const s of [-1,1])for(const t of [-1,1])box('ink',x+s*(w/2-.1),y+.37,z+t*(d/2-.10),.09,.73,.09,ink);sim.box(x,z,w,d,y,y+.83,'tavolo')}
 function chair(x,z,y,c){box('ink',x,y+.43,z,.56,.09,.55,c);box('ink',x,y+.72,z-.24,.52,.45,.075,c);for(const s of [-1,1])for(const t of [-1,1])box('ink',x+s*.2,y+.22,z+t*.2,.06,.43,.06,ink);sim.box(x,z,.55,.55,y,y+.96,'sedia')}
 function shelf(x,z,y,w,rot=0){const cs=Math.cos(rot),sn=Math.sin(rot);const f=(mat,dx,dy,dz,wi,h,d,cl)=>box(mat,x+dx*cs+dz*sn,y+dy,z-dx*sn+dz*cs,wi,h,d,cl,rot);f('wood',0,1.02,0,w,2.04,.42);for(let j=0;j<4;j++){const base=.10+j*.48;f('ink',0,base+.2,.221,w-.12,.40,.045,'#514049');let v=-w/2+.13;for(let i=0;v<w/2-.18;i++){const d=.10+r()*.095,h=.22+r()*.15;f('ink',v+d/2,base+h/2,.26,d,h,.16,['#bb775c','#d7b77e','#6c9d91','#72718c','#a36658'][i%5]);v+=d+.039;}f('trim',0,base-.018,.23,w,.065,.19)}sim.box(x,z,rot?.8:w,rot?w:.8,y,y+2.04,'libreria')}
 // Classico: small seminar tables, a peristyle motif, bookcases and a slate.
 shelf(-4.99,-4.82,0,4.55,-Math.PI/2);for(const x of [-10.65,-7.5]){desk(x,-3.6,0,1.52,.9);chair(x,-4.42,0,'#805b4c');box('ink',x+.18,.85,-3.60,.36,.045,.29,paper)}
 for(const x of [-11.05,-6.7]){box('trim',x,.16,6.06,.71,.32,.71);box('stone',x,.83,6.06,.4,1.1,.4);box('trim',x,1.44,6.06,.68,.18,.68);sim.box(x,6.06,.70,.70,0,1.6,'colonna')}
 sign.plate('ALFA / BETA|PAROLE IN VIAGGIO',-4.682,2.09,.23,3.4,1.15,-Math.PI/2,'#375f59','#fff0bd');
 // Scienze umane: conversation table, colour-coded chairs and dialogue mural.
 desk(9.0,-4.35,0,3.3,1.30,'#c7976b');for(const x of [7.8,9.0,10.2])for(const z of [-5.29,-3.42])chair(x,z,0,z<-4?'#477e77':'#a26350');for(const x of [8.15,9.8])box('ink',x,.85,-4.33,.34,.027,.28,paper);
 sign.poster('voices','DIALOGO','ASCOLTO / 02','#86b7a1',4.683,2.04,6.07,1.45,1.93,Math.PI/2);
 // Music: baby grand silhouette, individual ivory/ebony keys and independent music stands.
 box('ink',-9.45,H+.99,-4.8,2.6,.31,1.75,'#343749');box('ink',-9.83,H+1.01,-5.75,1.85,.30,.92,'#343749');box('ink',-10.04,H+1.02,-6.32,1.22,.30,.53,'#343749');for(const [x,z]of[[-10.48,-4.34],[-8.44,-4.34],[-9.96,-6.20]])box('wood',x,H+.46,z,.16,.92,.16);
 for(let i=0;i<21;i++){let x=-10.62+i*.115;box('ink',x,H+1.03,-3.82,.108,.08,.37,'#fff1ce');if(![2,6].includes(i%7))box('ink',x+.057,H+1.09,-3.91,.066,.08,.20,'#29283a')}
 sim.box(-9.45,-5.09,2.65,3.05,H,H+1.23,'piano');desk(-9.43,-2.83,H,1.12,.58,'#805e65');
 for(const x of [-11.5,-9.6,-7.7]){box('ink',x,H+.13,4.5,.53,.08,.54,ink);box('ink',x,H+.68,4.5,.078,1.16,.078,ink);box('ink',x,H+1.32,4.5,.78,.61,.09,'#766c70');box('ink',x,H+1.34,4.557,.57,.43,.031,paper);for(let j=0;j<4;j++)box('ink',x,H+1.22+j*.068,4.579,.44,.017,.009,ink);sim.box(x,4.5,.72,.53,H,H+1.65,'leggio')}
 for(const z of [-3.78,.04,3.86]){box('ink',-12.70,H+2.42,z,.16,1.41,.84,'#ac949e');for(let j=0;j<4;j++)box('ink',-12.607,H+2.42,z-.32+j*.21,.042,1.25,.055,'#877c90')}
 // Archive: print racks, a long reading bench, a framed original historical photograph.
 shelf(5.0,5.66,H,2.8,Math.PI/2);for(const x of [7,11])desk(x,4.95,H,1.85,.84,'#b68e65');for(const x of [7,11]){box('ink',x,H+.846,4.95,.61,.023,.45,paper);box('ink',x,H+.861,4.95,.45,.018,.29,'#9f9888')}
 for(const rm of rooms){const y=rm.floor*H,face=rm.side<0?Math.PI/2:-Math.PI/2, x=rm.side*4.5-rm.side*.212,z=rm.doorZ;
  sign.plate(`${String(rm.number).padStart(2,'0')}  ${rm.short.toUpperCase()}`,x,y+2.89,z,2.65,.42,face,rm.accent,paper);
  sign.poster(rm.symbol,rm.short.toUpperCase(),'OFFICINA / 0'+rm.number,rm.accent,rm.side*4.5-rm.side*.211,y+1.72,z+2.05,.94,1.23,face);
  const e=exhibits.find(e=>e.id===rm.id);box('ink',e.x,y+.12,e.z,1.12,.24,.89,ink);box('plaster',e.x,y+.64,e.z,.90,.84,.70);box('brass',e.x,y+1.13,e.z,1.13,.14,.89);
  // The freestanding double-sided exhibit card can be read from both approaches.
  box('ink',e.x,y+1.63,e.z,.88,.99,.1,ink);for(const [dz,ang] of [[.056,0],[-.056,Math.PI]])sign.poster(rm.symbol,rm.short.toUpperCase(),'TIMBRO / 0'+rm.number,rm.accent,e.x,y+1.63,e.z+dz,.83,.93,ang);
  sim.box(e.x,e.z,1.13,.89,y,y+2.15,e.id);hit(e.id,e.x,y+1.37,e.z,1.13,1.63,.91);
 }
 // Atrium print runner and gallery plaques.
 box('ink',0,.016,5.68,2.7,.027,2.48,'#547f78');for(const s of [-1,1])box('ink',s*1.22,.034,5.68,.07,.014,2.32,'#e8cc8d');
 sign.plate('LIVELLO 01|MUSICA + ARCHIVIO',0,H+.64,ST.start+.125,2.37,.42,0,'#405861','#ffe6ab');
}
