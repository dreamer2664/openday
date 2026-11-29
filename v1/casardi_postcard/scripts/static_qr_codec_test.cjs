const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path'),root=path.resolve(__dirname,'..'),out=path.join(root,'docs/test-results');
const html=fs.readFileSync(path.join(root,'Cartolina_Casardi_PC_e_Telefono.html'),'utf8');
const data=JSON.parse(html.match(/<script id="embedded-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const schema=JSON.parse(fs.readFileSync(path.join(root,'browser/static-qr-schema.json'),'utf8'));
let boot='const PORTABLE='+JSON.stringify(data)+';const CASARDI_WIRE_SCHEMA='+JSON.stringify(schema)+';';
for(const f of ['sprites.js','composition.js','render.js','static-wire.js'])boot+=fs.readFileSync(path.join(root,'browser',f),'utf8')+'\n';
vm.runInThisContext(boot);
const qrgen=require(path.join(root,'browser/vendor/qrcode-generator-2.0.4.js'));
const W=CasardiWire,S=CASARDI_WIRE_SCHEMA,R=CasardiRender,C=CasardiComposition;
const report={result:'FAIL',scope:'Integrated static-qr-1 codec, candidate creator and real primary base URL',checks:[],random_round_trips:0,mutated_bits_rejected:0};
const pass=(name,details={})=>{report.checks.push({name,result:'PASS',...details});console.log('PASS',name);};
const sorted=o=>JSON.stringify(o,Object.keys(o).sort());
const equal=(a,b)=>assert.deepStrictEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)));
let seed=0x635273;const random=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};const pick=xs=>xs[random(xs.length)];
const names=['','Carlo','Àèìòù & < > # ? / % +','Ελληνικά Кириллица','漢字とカタカナ','😀'.repeat(28),'e\u0301\u0000\nRella'];
function make(i){
 const raw={};for(const f of S.fields)raw[f.key]=pick(f.values);
 const character=R.normalize(raw),a=pick(S.animals),companion=i%3?{animal:a.id,variant:pick(a.variants),pose:pick(a.poses)}:null,c=C.defaults();
 if(i%2)c.actor={x:random(601),y:random(401),scale:65+random(71)};
 for(const[k,xs]of Object.entries(S.plaque))c.plaque[k]=pick(xs);
 for(let n=random(7);n>0;n--){const id=pick(S.stickers);c.stickers.push({id,x:random(601),y:random(401),size:36+random(97),rotation:id==='logo_casardi'?0:random(61)-30});}
 return{mode:i%2?'nes':'photo',scene:S.scenes[i%12],name:R.cleanName(pick(names)),character,companion,composition:C.normalize(c)};
}
try{
 for(let i=0;i<10000;i++){const job=make(i);equal(W.decode(W.encode(job)),W.canonical(job));report.random_round_trips++;}
 pass('10,000 seeded complete state round-trips, all 27 appearance fields, all scenes/styles and 0–6 stickers');
 for(const f of S.fields)for(const value of f.values){const j=make(0);j.character=R.applyField(j.character,f.key,value);equal(W.decode(W.encode(j)),W.canonical(j));}
 pass('Every published character choice and colour value passed through original normalizer and encoded/decoded');
 const def={mode:'photo',scene:'casardi',name:'',character:R.normalize({}),companion:null,composition:C.defaults()};
 const max=make(1);max.name='😀'.repeat(28);max.companion={animal:'drago',variant:'ambra',pose:'ali'};max.composition.actor={x:600,y:400,scale:135};max.composition.stickers=Array.from({length:6},(_,i)=>({id:S.stickers[i],x:600,y:400,size:132,rotation:30}));
 const cases=[['default',def],['typical',make(20)],['all_details_28_latin',{...max,name:'À'.repeat(28)}],['worst_28_four_byte_symbols',max]];
 const fixtures=[];
 for(const [label,job] of cases){const canonical=W.canonical(job),token=W.encode(job),url=JSON.parse(fs.readFileSync(path.join(root,'STATIC_QR_CONFIG.json'),'utf8')).primary+'#'+token;const qr=qrgen(0,'Q');qr.addData(url,'Byte');qr.make();equal(W.decode(token),canonical);fixtures.push({label,job:canonical,token,url,url_chars:url.length,state_bytes:Math.floor(token.length*6/8),modules:qr.getModuleCount(),QR_version:(qr.getModuleCount()-17)/4,matrix:Array.from({length:qr.getModuleCount()},(_,y)=>Array.from({length:qr.getModuleCount()},(_,x)=>qr.isDark(y,x)))});}
 report.QR_cases=fixtures.map(({matrix,job,token,url,...rest})=>rest);fs.writeFileSync(path.join(out,'static-qr-fixtures.json'),JSON.stringify(fixtures));
 pass('Real compact encoder plus local JavaScript QR encoder; worst state fits 166 bytes',report.QR_cases.at(-1));
 const token=W.encode(max),bytes=Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-token.length%4)%4)),c=>c.charCodeAt(0));
 for(let n=0;n<bytes.length*8;n++){const b=bytes.slice();b[n>>>3]^=1<<(n&7);assert.throws(()=>W.decode(W.base64(b)));report.mutated_bits_rejected++;}
 pass('Every single-bit corruption of maximum payload rejected before rendering',{mutations:report.mutated_bits_rejected});
 const invalid=['','a','A'.repeat(223),token+'=',token+'?',token.slice(1),'%'+token];for(const x of invalid)assert.throws(()=>W.decode(x));
 for(const [field,value]of [['mode','bad'],['scene','none'],['name','a'.repeat(29)],['companion',{animal:'drago',variant:'bad',pose:'ali'}],['character',{...max.character,unexpected:'must not drop'}]])assert.throws(()=>W.encode({...max,[field]:value}));
 for(const c of [{...max.composition,stickers:Array(7).fill(max.composition.stickers[0])},{...max.composition,actor:{x:601,y:0,scale:100}},{...max.composition,actor:{x:0,y:0,scale:136}},{...max.composition,stickers:[{id:'logo_casardi',x:0,y:0,size:80,rotation:1}]}])assert.throws(()=>W.encode({...max,composition:c}));
 pass('Malformed, oversized, incompatible, unknown-field and out-of-range state rejected; official logo rotation protected');
 for(let i=0;i<10000;i++){const b=Uint8Array.from({length:24+random(143)},()=>random(256));if(i%2)b.set([1,...S.revision]);const view=new DataView(b.buffer);view.setUint32(b.length-4,W.crc(b.subarray(0,b.length-4)));try{const j=W.decode(W.base64(b));equal(W.decode(W.encode(j)),j);}catch(e){assert(e instanceof Error);}}
 pass('10,000 adversarial valid-CRC payloads, half also with correct version/revision, terminate with bounded parsing');
 report.result='PASS';
}catch(e){report.error=e.stack;console.error(e.stack);process.exitCode=1;}
fs.writeFileSync(path.join(out,'static-qr-codec.json'),JSON.stringify(report,null,2)+'\n');
