/* Atualização conservadora: preserva configurações, posições e edições do editor.
 * stdin: {baseline: flow público anterior, updated: flow público novo, announcement: {key,body}, ou announcement_exemption:{reason} por dispensa explícita do usuário}. */
const fs=require('node:fs');

function validateAnnouncement(a){
 if(!a||typeof a.key!=='string'||!/^[a-z0-9][a-z0-9._:-]{5,119}$/.test(a.key)||typeof a.body!=='string'||a.body.trim().length<40||a.body.length>3000)throw Error('Informe announcement:{key,body}: chave única e resumo público de 40–3000 caracteres para o Boletim do Reino.');
 return {key:a.key,body:a.body.trim()};
}
function announcementPolicy(input){
 if(input.announcement_exemption!==undefined){
  const reason=input.announcement_exemption?.reason;
  if(input.announcement!==undefined||typeof reason!=='string'||reason.trim().length<20||reason.length>1000)throw Error('Dispensa exige announcement_exemption:{reason}, sem announcement, registrando a instrução explícita do usuário.');
  return {exempt:true,reason:reason.trim()};
 }
 validateAnnouncement(input.announcement);return {exempt:false};
}
async function enqueueAnnouncement(flows,announcement,preflight=false){
 const a=validateAnnouncement(announcement),cfg=Object.fromEntries((flows.find(n=>n.id==='bc-full-tab')?.env||[]).map(x=>[x.name,x.value]));
 const {Client}=require('/data/node_modules/pg');const db=new Client({connectionString:cfg.DATABASE_URL});await db.connect();
 try{
  Object.assign(cfg,(await db.query('SELECT settings FROM admin_settings WHERE id=1')).rows[0]?.settings||{});
  if(!cfg.ANNOUNCEMENT_GROUP_JID||String(cfg.SEND_ENABLED)!=='true')throw Error('Boletim indisponível ou envios desabilitados. Atualização requer destino de anúncio válido.');
  const event='project-update:'+a.key,old=(await db.query('SELECT id,jid,body,sent FROM outbox WHERE event_id=$1',[event])).rows[0];
  if(old&&(old.jid!==cfg.ANNOUNCEMENT_GROUP_JID||old.body!==a.body))throw Error('Chave de atualização já usada para outro conteúdo ou destino.');
  if(preflight)return {ready:true,event_id:event};
  const result=await db.query("INSERT INTO outbox(jid,body,agent,event_id) VALUES($1,$2,'admin',$3) ON CONFLICT DO NOTHING RETURNING id",[cfg.ANNOUNCEMENT_GROUP_JID,a.body,event]);
  return {event_id:event,job_id:result.rows[0]?.id||old?.id,status:result.rows.length?'queued':old?.sent===1?'already_sent':'already_queued'};
 }finally{await db.end();}
}
async function main(){
 const chunks=[];for await(const b of process.stdin)chunks.push(b);const supplied=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],'utf8')):null;const input=supplied||JSON.parse(Buffer.concat(chunks).toString('utf8'));let {baseline,updated,label="update"}=input;
 const base='http://127.0.0.1:1880/admin';const auth=await fetch(base+'/auth/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:'node-red-admin',grant_type:'password',scope:'*',username:process.env.TUXTECH_EDITOR_USER||'admin',password:process.env.TUXTECH_EDITOR_PASSWORD||''})});
 if(!auth.ok)throw Error('Autenticação administrativa recusada.');const token=(await auth.json()).access_token,headers={Authorization:'Bearer '+token,'Node-RED-API-Version':'v2'};
 const response=await fetch(base+'/flows',{headers});if(!response.ok)throw Error('Falha ao ler revisão.');const original=await response.json();baseline ||= original.flows;updated ||= original.flows;const flows=JSON.parse(JSON.stringify(original.flows));
 const old=new Map(baseline.map(n=>[n.id,n])),changes=[];
 for(const desired of updated){const prior=old.get(desired.id),index=flows.findIndex(n=>n.id===desired.id);
  if(!prior){if(index>=0)throw Error('ID de novo nó já existe: '+desired.id);flows.push(desired);changes.push(desired.id);continue;}
  if(index<0)throw Error('Nó anterior foi removido no editor: '+desired.id);
  const current=flows[index];if(desired.type==='tab'){current.env ||= [];for(const v of desired.env||[])if(!current.env.some(x=>x.name===v.name)){current.env.push(v);if(!changes.includes(desired.id))changes.push(desired.id);}continue;}
  // Só altera os campos de execução que mudaram no pacote. Não sobrescreve layout.
  for(const field of ['func','wires','outputs','scope','once','onceDelay','repeat','format','height','width','senderr']){
   if(JSON.stringify(prior[field])===JSON.stringify(desired[field]))continue;
   if(JSON.stringify(current[field])!==JSON.stringify(prior[field]))throw Error('Conflito com edição local em '+current.name+' ('+field+'). Nenhum deploy efetuado.');
   current[field]=desired[field];if(!changes.includes(desired.id))changes.push(desired.id);
  }
 }
 if(!changes.length){console.log(JSON.stringify({updated:false,changed_nodes:0}));return;}
 const policy=announcementPolicy(input);if(!policy.exempt)await enqueueAnnouncement(flows,input.announcement,true);
 const dir='/data/rpg-backups';fs.mkdirSync(dir,{recursive:true,mode:0o700});const backup=dir+'/flows-before-'+String(label).replace(/[^a-z-]/g,'')+'-'+Date.now()+'.json';fs.writeFileSync(backup,JSON.stringify(original,null,2),{mode:0o600});
 const deploy=await fetch(base+'/flows',{method:'POST',headers:{...headers,'Content-Type':'application/json','Node-RED-Deployment-Type':'nodes'},body:JSON.stringify({rev:original.rev,flows})});if(!deploy.ok)throw Error('Revisão recusada: HTTP '+deploy.status);
 let setup;for(let attempt=0;attempt<10;attempt++){setup=await fetch(base+'/inject/bc-full-setup',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:'{}'});if(setup.ok)break;await new Promise(resolve=>setTimeout(resolve,500));}if(!setup.ok)throw Error('Flow atualizado, mas inicialização do SQL precisa ser acionada no editor.');
 const announcement=policy.exempt?{status:'exempt',reason:policy.reason}:await enqueueAnnouncement(flows,input.announcement);
 const tab=flows.find(n=>n.id==='bc-full-tab');console.log(JSON.stringify({updated:true,changed_nodes:changes.length,announcement,existing_variables_preserved:true,weekly_enabled:tab.env.find(v=>v.name==='WEEKLY_ANNOUNCEMENTS_ENABLED')?.value,send_enabled:tab.env.find(v=>v.name==='SEND_ENABLED')?.value,backup}));
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1;});
module.exports={validateAnnouncement,announcementPolicy,enqueueAnnouncement};
