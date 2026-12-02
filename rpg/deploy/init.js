/* Inicialização exclusiva da instalação independente. Não toca na instalação ERP. */
const fs=require('fs'),crypto=require('crypto'),{Client}=require('/opt/clover-runtime/node_modules/pg');
async function main(){
 for(const k of ['RPG_DB_PASSWORD','TUXTECH_EDITOR_PASSWORD','NODE_RED_CREDENTIAL_SECRET','WEBHOOK_SECRET','EVOLUTION_API_KEY'])if(!process.env[k])throw Error('Variável obrigatória ausente: '+k);
 fs.mkdirSync('/data/nodes',{recursive:true});fs.mkdirSync('/data/tuxtech-v11',{recursive:true});
 if(!fs.existsSync('/data/node_modules'))fs.symlinkSync('/opt/clover-runtime/node_modules','/data/node_modules','dir');
 if(!fs.existsSync('/data/package.json'))fs.copyFileSync('/opt/clover-runtime/package.json','/data/package.json');
 for(const name of ['rpg-context-cache.js','rpg-context-cache.html','rpg-admin-http.js','rpg-admin-http.html'])fs.copyFileSync('/opt/clover/runtime/'+name,'/data/nodes/'+name);
 fs.copyFileSync('/opt/clover/runtime/rpg-admin-auth.js','/data/tuxtech-v11/rpg-admin-auth.js');
 const connection=process.env.DATABASE_URL||'postgresql://clover_rpg:'+encodeURIComponent(process.env.RPG_DB_PASSWORD)+'@postgres:5432/black_clover_rpg';
 const sql=fs.readFileSync('/opt/clover/bootstrap.sql','utf8'),digest=crypto.createHash('sha256').update(sql).digest('hex'),marker='/data/.clover-bootstrap.sha256';
 if(!fs.existsSync(marker)||fs.readFileSync(marker,'utf8')!==digest){const db=new Client({connectionString:connection});await db.connect();try{await db.query(sql);fs.writeFileSync(marker,digest,{mode:0o600});}finally{await db.end();}}
 if(!fs.existsSync('/data/flows.json')){
  const flow=JSON.parse(fs.readFileSync('/opt/clover/flows.public.json')),tab=flow.find(n=>n.id==='bc-full-tab'),ids=new Set(flow.map(n=>n.id));
  for(const v of tab.env||[])if(Object.hasOwn(process.env,v.name))v.value=process.env[v.name];
  tab.env.find(v=>v.name==='DATABASE_URL').value=connection;
  tab.env.find(v=>v.name==='REDIS_URL').value=process.env.REDIS_URL||'redis://redis:6379/0';
  for(const n of flow){if(n.type==='ui-page'&&n.theme&&!ids.has(n.theme))n.theme='';if(n.type==='link in')n.links=(n.links||[]).filter(id=>ids.has(id));}
  fs.writeFileSync('/data/flows.json',JSON.stringify(flow),{mode:0o600});
  console.log('Clover: banco inicializado e primeira aba configurada.');
 }else console.log('Clover: flows existentes preservados; configuração da aba permanece vigente.');
}
main().catch(e=>{console.error('Inicialização Clover recusada: '+e.message);process.exitCode=1;});
