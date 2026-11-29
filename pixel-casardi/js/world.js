import * as THREE from '../vendor/three.module.js';
const C={wall:0xe8d7b3,trim:0xf3e8cf,red:0xb94b3b,floor:0xb5a17b,wood:0x59372d,glass:0x5f9eaa,green:0x4d7950,navy:0x25394a,gold:0xf4b84a};
export class World{
 constructor(scene){this.scene=scene;this.mats={};for(const [k,v] of Object.entries(C))this.mats[k]=new THREE.MeshLambertMaterial({color:v});this.objects=[];this.interact=[];this.colliders=[];this.geometries=new Map();this.floorLevel=0;this.build();}
 box(parent,x,y,z,w,h,d,mat,key){const m=typeof mat==='string'?this.mats[mat]:typeof mat==='number'?new THREE.MeshLambertMaterial({color:mat}):mat;const geometryKey=`${w}|${h}|${d}`;if(!this.geometries.has(geometryKey))this.geometries.set(geometryKey,new THREE.BoxGeometry(w,h,d));const o=new THREE.Mesh(this.geometries.get(geometryKey),m);o.position.set(x,y,z);o.castShadow=false;o.receiveShadow=false;o.userData.key=key||'';parent.add(o);return o}
 wall(x,y,z,w,h,d,mat='wall'){const o=this.box(this.scene,x,y,z,w,h,d,mat);this.colliders.push({x,z,w,d});return o}
 floor(x,y,z,w,d,color='floor'){this.box(this.scene,x,y,z,w,.18,d,color)}
 door(x,y,z,rot=0,name='Porta',target=null){let g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;this.scene.add(g);this.box(g,0,1.02,0,1.25,2.04,.13,'wood');this.box(g,-.51,1.02,.08,.08,2.25,.15,'trim');this.box(g,.51,1.02,.08,.08,2.25,.15,'trim');this.box(g,0,2.18,.08,1.1,.12,.14,'red');let leaf=new THREE.Group();leaf.position.set(-.58,.04,0);g.add(leaf);let slab=this.box(leaf,.58,.98,0,1.13,1.9,.12,'wood');this.box(leaf,.58,.98,.075,.72,1.36,.025,'red');let knob=this.box(leaf,1.02,.92,.11,.07,.07,.07,'gold');this.interact.push({object:g,leaf,open:false,name,target,type:'door',x,z,rot});return g}
 build(){const s=this.scene; s.background=new THREE.Color(0x8bc7da);s.fog=new THREE.Fog(0x8bc7da,50,115);const sun=new THREE.DirectionalLight(0xffe4b0,2.2);sun.position.set(-16,26,-18);sun.castShadow=false;s.add(sun);s.add(new THREE.HemisphereLight(0xb6e3ff,0x6c5334,1.7));
 // Streetscape / exterior, school front faces south (negative z)
 this.floor(0,-.12,0,70,55,0x677c71);this.floor(0,-.02,-11,50,9,0x616b72);for(let x=-22;x<=22;x+=2.4)this.box(s,x,.01,-6.7,.12,.04,.9,'trim');
 // Building mass two stories; deliberately modular stylization based on verified front evidence
 // Piano basso con varco centrale reale nel prospetto, invece di una facciata massiva attraversata via script.
 this.box(s,-7.375,2.15,-8.1,13.25,4.3,.3,'wall');this.box(s,7.375,2.15,-8.1,13.25,4.3,.3,'wall');this.box(s,0,3.62,-8.1,1.5,1.36,.3,'wall');
 this.box(s,0,5.75,-8.1,28,2.9,.3,'wall');
 // Guscio laterale e retro a parete sottile: lascia l'interno realmente visibile e attraversabile.
 this.wall(-13.85,4.3,1.9,.3,8.6,20,'wall');this.wall(13.85,4.3,1.9,.3,8.6,20,'wall');this.wall(0,4.3,11.85,28,8.6,.3,'wall');this.box(s,0,7.36,1.9,29,.3,20,'red');
 // facade wings piers and central recessed entry
 this.box(s,-1.05,3.6,-8.22,1.1,7.2,.5,'trim');this.box(s,1.05,3.6,-8.22,1.1,7.2,.5,'trim');this.box(s,-1.05,7.65,-8.22,1.3,.6,.55,'trim');this.box(s,1.05,7.65,-8.22,1.3,.6,.55,'trim');
 this.box(s,0,1.7,-8.04,1.42,3.4,.12,'navy');this.box(s,0,5.5,-8.6,2,.12,.2,'trim');this.box(s,0,1.7,-9.3,3.4,.26,1.4,'trim');this.box(s,0,1.36,-9.8,4.4,.28,1.8,'trim');
 // centered balcony, flag poles and legible window rhythm
 this.box(s,0,6.45,-8.45,2.15,.18,.55,'trim');this.box(s,0,6.88,-8.65,2.2,.09,.08,'wood');for(let i=0;i<8;i++)this.box(s,-1.02+i*.29,6.63,-8.64,.035,.42,.04,'wood');
 for(const side of [-1,1])for(const level of [2.35,5.15])for(let i=0;i<5;i++){let x=side*(3.05+i*2.25);this.box(s,x,level,-8.18,1.15,1.32,.13,'glass');this.box(s,x,level,-8.28,1.3,.1,.17,'trim');this.box(s,x,level,-8.28,.1,1.45,.17,'trim');this.box(s,x,level,-8.08,.045,1.25,.04,'wood')}
 // interior floor slabs and plan: a connected corridor plus rooms, with inferred layout explicitly documented
 for(const level of [0,4.2]){let y=level+.06;if(level===0){this.floor(0,y,1.7,25,17,'floor');this.floor(0,level+3.9,1.7,25,17,'trim')}else{this.floor(-5.3,y,1.7,14.4,17,'floor');this.floor(8.6,y,1.7,7.8,17,'floor');this.floor(3.3,y,-5.65,2.9,2,'floor');this.floor(3.3,y,7.2,2.9,5.8,'floor');this.floor(-5.3,level+3.9,1.7,14.4,17,'trim');this.floor(8.6,level+3.9,1.7,7.8,17,'trim');}}
 // boundary walls floor 0 & 1, side and back
 for(const y of [1.5,5.7]){this.wall(0,y,10.1,25,3,.3);this.wall(-12.35,y,1.7,.3,3,17);this.wall(12.35,y,1.7,.3,3,17);this.wall(-8,y,-6.65,8,3,.3);this.wall(8,y,-6.65,8,3,.3);}
 // Central hall corridor spanning front-back, room wings to sides; partitions with door openings
 for(const level of [0,4.2]){
  let cy=level+1.5; // wing walls parallel to corridor, with gaps for three doorways
  for(const side of [-1,1]){const x=side*4.7;for(const [z,d] of [[-6.02,.86],[-2.2,2.82],[2.6,2.82],[7.845,3.71]])this.wall(x,cy,z,.28,3,d)
   // generic teaching rooms on each wing
   for(const z of [-4.6,.2,5]){let rx=side*8.55;this.floor(rx,level+.06,z,6.3,4.45,'floor');this.box(s,rx,level+2.82,z,6.3,.18,4.45,'trim');this.wall(rx,level+1.45,z-2.15,6.3,2.9,.2,'wall');this.wall(rx,level+1.45,z+2.15,6.3,2.9,.2,'wall');this.wall(side*11.58,level+1.45,z,.18,2.9,4.3,'wall');
    // simple desk rows
    for(let r=0;r<2;r++)for(let c=0;c<3;c++){let dx=rx+(c-1)*1.65,dz=z+(r-.5)*1.2;this.wall(dx,level+.78,dz,.95,.13,.55,'wood');for(const legX of [-.38,.38])for(const legZ of [-.2,.2])this.wall(dx+legX,level+.43,dz+legZ,.09,.75,.09,'wood');this.wall(dx,level+.48,dz+.48,.55,.45,.5,'navy')}
   }
  }
  // corridor pillars, noticeboards, vestibule -> hall
  for(const x of [-4.25,4.25])for(const z of [-2.2,2.6,7.8]){this.wall(x,level+1.6,z,.18,3,.18,'red')}
  // Vestibolo lasciato aperto verso il corridoio: niente parete cieca davanti all'atrio.
 }
 // Il portone principale è una soglia contestuale; la camera passa al vestibolo adiacente dopo l'interazione.
 this.door(0,0,-8.6,0,'Ingresso principale','enter'); // door portal positioned on front approach, swing visual
 // signage
 const signMat=new THREE.MeshLambertMaterial({color:0xffd782});this.box(s,0,4.45,-8.35,3.1,.45,.12,signMat);const labelCanvas=document.createElement('canvas');labelCanvas.width=256;labelCanvas.height=40;const labelCtx=labelCanvas.getContext('2d');labelCtx.fillStyle='#243548';labelCtx.fillRect(0,0,256,40);labelCtx.fillStyle='#ffe6a6';labelCtx.font='bold 14px monospace';labelCtx.textAlign='center';labelCtx.fillText('ALFREDO CASARDI · BARLETTA',128,25);const labelTexture=new THREE.CanvasTexture(labelCanvas);labelTexture.magFilter=THREE.NearestFilter;labelTexture.minFilter=THREE.NearestFilter;const label=new THREE.Mesh(new THREE.PlaneGeometry(2.9,.37),new THREE.MeshBasicMaterial({map:labelTexture}));label.position.set(0,4.45,-8.425);s.add(label);
 // stairs as traversable inclined ramp within central landing; continuous slope and a decorative stripe
 for(let i=0;i<12;i++){let z=-3.6+i*.65, y=.18+i*.35;this.box(s,3.3,y,z,2.7,.16,.68,i%2?'trim':'wood')}
 // Corrimano inclinati seguono l'alzata e non intralciano i gradini.
 for(const x of [1.95,4.65]){const rail=this.box(s,x,2.35,-.02,.12,.14,8.1,'wood');rail.rotation.x=-Math.atan(4.2/7.2)}
 this.interact.push({type:'stairs',name:'Scala per il piano superiore',x:3.3,z:-.2});
 // room doors on each floor, accessible from corridor gap section; open leaf pivots
 for(const lev of [0,4.2])for(const side of [-1,1])for(const z of [-4.6,.2,5])this.door(side*4.7,lev,z,Math.PI/2,lev?'Aula del piano superiore':'Aula',null);
 // project name/object list and exterior trees, lamps
 for(const x of [-19,-14,14,19]){this.box(s,x,1,-3,.4,2,.4,'wood');let crown=this.box(s,x,3,-3,2.4,2.2,2.4,'green');crown.position.y=3.1;}
 for(const x of [-18,18]){this.box(s,x,1.7,-7,.18,3,.18,'navy');this.box(s,x,3.3,-7,.8,.18,.8,'gold')}
 // exterior access point; front entrance trigger and level connections


 }
 closest(x,z,max=2.5){let best=null,dist=max;for(const it of this.interact){let d=Math.hypot(x-it.x,z-it.z);if(d<dist){best=it;dist=d}}return best}
 update(dt){for(const it of this.interact)if(it.type==='door'&&it.leaf){let target=it.open?-Math.PI/2:0;it.leaf.rotation.y+=(target-it.leaf.rotation.y)*Math.min(1,dt*8)}}
}
