// Generates subtitles and the local creative inventory; never publishes.
const fs=require('node:fs'),path=require('node:path'),dir=path.join(__dirname,'exports');
const scenes=[
 ['Um único ativo concentra a exposição.','Diversificar pode reduzir riscos específicos.','Diversificar não elimina todos os riscos.','Conheça o tema com a MarketCorp.'],
 ['Qual é o objetivo do seu planejamento?','Considere prazo, custos e liquidez.','Revise o plano conforme suas necessidades.','Veja o processo na MarketCorp.'],
 ['Uma notícia não conta toda a história.','Compare fontes e observe o contexto.','Considere riscos antes de decidir.','Explore o conteúdo da MarketCorp.']
];
const stamp=s=>'00:00:'+String(Math.floor(s)).padStart(2,'0')+',000';
const records=[];
for(const [type,count] of [['REEL',6],['YOUTUBE',3]])for(let i=0;i<count;i++){
 const id='BR-'+type+'-'+(i+1),duration=type==='REEL'&&i>=3?20:15,n=i%3;
 const cues=scenes[n].map((s,k)=>`${k+1}\n${stamp(Math.ceil(k*duration/4))} --> ${stamp(Math.ceil((k+1)*duration/4))}\n${s}\n`).join('\n');
 fs.writeFileSync(path.join(dir,id+'.srt'),cues);
 records.push({id,concept:['risk','plan','signals'][n],format:type==='REEL'?'9:16':'16:9',duration_seconds:duration,video:id+'.avi',subtitles:id+'.srt',audio:'none',status:'local_draft'});
}
for(let i=1;i<=8;i++)records.push({id:'BR-STATIC-'+i,file:'BR-STATIC-'+i+'.jpg',status:'local_draft'});
for(let i=1;i<=4;i++)records.push({id:'BR-CAROUSEL-'+i,files:Array.from({length:6},(_,k)=>`BR-CAROUSEL-${i}-${k+1}.jpg`),status:'local_draft'});
for(let i=1;i<=3;i++)records.push({id:'BR-THUMB-'+i,file:'BR-THUMB-'+i+'.jpg',status:'local_draft'});
for(const r of records)for(const file of r.files||[r.file||r.video])if(!fs.existsSync(path.join(dir,file)))throw Error('Missing '+file);
fs.writeFileSync(path.join(dir,'manifest.json'),JSON.stringify({language:'pt-BR',records},null,2));
