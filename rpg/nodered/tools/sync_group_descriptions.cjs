/* Sincroniza somente descrições de destinos configurados; preserva nomes e fotos. */
const fs=require('node:fs'),{Client}=require('/data/node_modules/pg');
async function main(){
 const input=process.argv[2];if(!input)throw Error('Informe o catálogo JSON de descrições.');const texts=JSON.parse(fs.readFileSync(input,'utf8'));
 const flows=JSON.parse(fs.readFileSync('/data/flows.json','utf8')),cfg=Object.fromEntries(flows.find(n=>n.id==='bc-full-tab').env.map(x=>[x.name,x.value]));
 const db=new Client({connectionString:cfg.DATABASE_URL});await db.connect();try{Object.assign(cfg,(await db.query('SELECT settings FROM admin_settings WHERE id=1')).rows[0]?.settings||{});}finally{await db.end();}
 const instance=encodeURIComponent(cfg.EVOLUTION_INSTANCE),base=cfg.EVOLUTION_URL.replace(/\/$/,'');
 async function api(path,body){const r=await fetch(base+path,{method:body?'POST':'GET',headers:{apikey:cfg.EVOLUTION_API_KEY,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('Evolution HTTP '+r.status);return r.json();}
 const state=await api('/instance/connectionState/'+instance);if(state.instance?.state!=='open')throw Error('Evolution não está conectada; nenhuma descrição alterada.');
 const targets=[];for(const [key,description]of Object.entries(texts)){if(typeof description!=='string'||!description.trim()||description.length>2048)throw Error('Descrição inválida: '+key);const jid=cfg[key+'_GROUP_JID'];if(!jid)throw Error('Destino não configurado: '+key);const current=await api('/group/findGroupInfos/'+instance+'?groupJid='+encodeURIComponent(jid));targets.push({key,jid,subject:current.subject,description:current.desc||'',desired:description});}
 fs.mkdirSync('/data/rpg-backups',{recursive:true,mode:0o700});const backup='/data/rpg-backups/group-descriptions-before-'+Date.now()+'.json';fs.writeFileSync(backup,JSON.stringify(targets,null,2),{mode:0o600});console.log(JSON.stringify({backup,groups:targets.length}));
 const results=[];for(const t of targets){try{
  const changed=t.description!==t.desired;if(changed){await api('/group/updateGroupDescription/'+instance,{groupJid:t.jid,description:t.desired});await new Promise(resolve=>setTimeout(resolve,1400));}
  let current=await api('/group/findGroupInfos/'+instance+'?groupJid='+encodeURIComponent(t.jid));
  if((current.desc||'')!==t.desired){await new Promise(resolve=>setTimeout(resolve,2000));current=await api('/group/findGroupInfos/'+instance+'?groupJid='+encodeURIComponent(t.jid));}
  const verified=(current.desc||'')===t.desired&&current.subject===t.subject;const row={key:t.key,name:t.subject,changed,verified,characters:t.desired.length};results.push(row);console.log(JSON.stringify(row));
 }catch(e){const row={key:t.key,name:t.subject,verified:false,error:e.message};results.push(row);console.log(JSON.stringify(row));}}
 const report={date:'2026-11-20',backup,groups:results.length,verified:results.filter(r=>r.verified).length,changed:results.filter(r=>r.changed).length,results};fs.writeFileSync('/tmp/clover-group-description-report.json',JSON.stringify(report,null,2));if(results.some(r=>!r.verified))process.exitCode=1;
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
