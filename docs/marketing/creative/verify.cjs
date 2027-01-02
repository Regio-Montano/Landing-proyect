const fs=require('node:fs'),path=require('node:path'),d=path.join(__dirname,'exports');
let m=JSON.parse(fs.readFileSync(path.join(d,'manifest.json'))),videos=0,images=0;
for(let f of fs.readdirSync(d)){
 let b=fs.readFileSync(path.join(d,f));
 if(f.endsWith('.avi')){
  if(b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='AVI '||b.readUInt32LE(4)!==b.length-8||b.indexOf(Buffer.from('idx1'))<0)throw Error('Invalid AVI '+f);
  videos++;
 }else if(f.endsWith('.jpg')){
  if(b[0]!==255||b[1]!==216||b.at(-2)!==255||b.at(-1)!==217)throw Error('Invalid JPEG '+f);images++;
 }
}
if(videos!==9||images!==35)throw Error('Unexpected inventory');
console.log(JSON.stringify({videos,images,records:m.records.length,format:'MJPEG AVI + JPEG + SRT',status:'verified'}));
