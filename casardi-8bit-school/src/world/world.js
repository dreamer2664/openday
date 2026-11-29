import * as T from 'three';
import {Batch,materials} from './materials.js';
import {landscape,signPainter,sky} from './decor.js';
import {shell} from './building.js';
import {collection} from './exhibition.js';
import {furniture} from './furnish.js';
import {H,EYE,rooms,ST,where} from './layout.js';
import {doorSegment} from '../game/physics.js';
import archiveURL from '../assets/archivio.jpg';
export function makeWorld(canvas,sim){
 const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'low-power'});renderer.outputColorSpace=T.SRGBColorSpace;renderer.setPixelRatio(1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;const scene=new T.Scene();scene.background=new T.Color('#a3cdd1');scene.fog=new T.Fog('#b9c9bf',34,81);
 const cam=new T.PerspectiveCamera(66,1,.055,155);cam.rotation.order='YXZ';const hemi=new T.HemisphereLight(0xdceaff,0xe6ccbe,2.32);scene.add(hemi);const sun=new T.DirectionalLight(0xffe5bc,2.22);sun.position.set(-28,43,25);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-25,right:25,top:24,bottom:-24,near:1,far:110});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.036;sun.shadow.bias=-.00015;scene.add(sun);
 const mats=materials(),batch=new Batch(scene,mats),sign=signPainter(scene);sky(scene);landscape(scene,batch,sim);
 const targets=[],hitmat=new T.MeshBasicMaterial({visible:false});
 function hit(id,x,y,z,w,h,d,parent=scene){const m=new T.Mesh(new T.BoxGeometry(w,h,d),hitmat);m.position.set(x,y,z);m.userData.id=id;parent.add(m);targets.push(m);return m;}
 shell(scene,batch,sim,sign);furniture(batch,sim,sign,hit);collection(scene,batch,sim,sign);batch.finish();
 const photo=new T.TextureLoader().load(archiveURL);photo.colorSpace=T.SRGBColorSpace;photo.magFilter=T.NearestFilter;sign.panel(new T.MeshLambertMaterial({map:photo}),4.684,H+2.07,2.12,3.14,2.18,Math.PI/2);sign.plate('ARCHIVIO / 1936',4.684,H+.79,2.12,2.42,.30,Math.PI/2);
 const models=new Map();for(const d of sim.doorStates){const [x,z]=doorSegment(d,0),g=new T.Group();g.position.set(x,d.floor*H,z);scene.add(g);const b=new Batch(g,mats),w=d.w,h=d.h,t=d.id==='d-fronte',col=t?'#385e58':rooms.find(r=>r.id===d.room).accent;
  b.box('ink',w/2,h/2,0,w-.035,h,.105,col);for(const s of [-1,1]){const z=s*.066;b.box('ink',w/2,h*.73,z,w*.73,h*.3,.026,'#8cafac');for(let j=1;j<=2;j++)b.box('ink',w*(.13+j*.24),h*.73,z+s*.026,.048,h*.30,.025,'#4b6965');b.box('ink',w/2,h*.41,z,w*.72,h*.21,.036,t?'#527567':'#b7a085');b.box('brass',w*.84,.99,z+s*.035,.22,.062,.056);b.box('ink',w/2,.14,z,w*.81,.14,.024,'#c99e65')}
  b.finish();g.traverse(m=>{m.castShadow=false});hit(d.id,w/2,h/2,0,w,h,.18,g);hit(d.id,d.x,d.floor*H+h/2,d.z,d.base===0?w:.26,h,d.base===0?.26:w);
  const ring=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w-.025,h,.15)),new T.LineBasicMaterial({color:0xffd369}));ring.position.set(w/2,h/2,0);ring.visible=false;g.add(ring);models.set(d.id,{g,ring});
 }
 hit('scala',0,1.10,ST.start-.28,ST.half*1.9,1.9,.62);
 const ray=new T.Raycaster();let scale=540;
 function resize(w=canvas.clientWidth||900,h=canvas.clientHeight||560,newScale=scale){scale=newScale;cam.aspect=w/h;cam.updateProjectionMatrix();const factor=Math.min(1,scale/Math.max(1,w),420/Math.max(1,h));renderer.setSize(Math.max(1,Math.round(w*factor)),Math.max(1,Math.round(h*factor)),false)}
 function sync(sel=null){for(const d of sim.doorStates){const{g,ring}=models.get(d.id);g.rotation.y=d.base+d.swing*d.amount*Math.PI/2;ring.visible=sel===d.id}scene.updateMatrixWorld(true)}
 function playerCamera(){const p=sim.p;cam.position.set(p.x,p.y+EYE,p.z);cam.rotation.set(p.pitch,p.yaw,0,'YXZ');cam.updateMatrixWorld()}
 function pick(px=0,py=0){ray.setFromCamera({x:px,y:py},cam);ray.far=3.35;for(const h of ray.intersectObjects(targets,false)){
  const id=h.object.userData.id;if(sim.sight(sim.p.x,sim.p.z,h.point.x,h.point.z,sim.p.y,id))return id;
 }return null}
 function render(){renderer.render(scene,cam)}
 function aim(pos,to){cam.position.set(...pos);cam.lookAt(...to);cam.updateMatrixWorld();render()}
 function pose(){return {position:cam.position.toArray(),rotation:cam.rotation.toArray().slice(0,3),room:where(sim.p).name,scale,triangles:renderer.info.render.triangles,drawCalls:renderer.info.render.calls,width:canvas.width,height:canvas.height}}
 resize();sync();playerCamera();render();return {renderer,scene,cam,resize,sync,playerCamera,pick,render,aim,pose,canvas};
}
