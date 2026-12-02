/* Executar somente após autorização expressa. Usa os membros da auditoria, não uma lista aberta.
 * node add_missing_members.cjs /tmp/clover-membership-raw.json --apply
 * Sem --apply faz apenas leitura. Não envia convites privados nem revoga punições. */
const fs=require('node:fs'),{Client}=require('/data/node_modules/pg');
async function main(){
 throw Error('Operação antiga cancelada pelo usuário. A referência agora é ficha ativa; não reutilize a lista da comunidade.');
 const file=process.argv[2];if(!file)throw Error('Informe o retrato privado da auditoria autorizada.');
 const snapshot=JSON.parse(fs.readFileSync(file)),apply=process.argv.includes('--apply');
 const priorReport=process.argv.includes('--resume')&&fs.existsSync('/tmp/clover-membership-add-report.json')?JSON.parse(fs.readFileSync('/tmp/clover-membership-add-report.json')):null;
 const flows=JSON.parse(fs.readFileSync('/data/flows.json')),cfg=Object.fromEntries(flows.find(n=>n.id==='bc-full-tab').env.map(x=>[x.name,x.value]));
 const db=new Client({connectionString:cfg.DATABASE_URL});await db.connect();try{
 Object.assign(cfg,(await db.query('SELECT settings FROM admin_settings WHERE id=1')).rows[0]?.settings||{});
 const state=()=>db.query('SELECT body FROM state WHERE id=1').then(r=>JSON.parse(r.rows[0].body));const live=await state();
 const base=cfg.EVOLUTION_URL.replace(/\/$/,''),instance=encodeURIComponent(cfg.EVOLUTION_INSTANCE);
 async function api(path,body){const r=await fetch(base+path,{method:body?'POST':'GET',headers:{apikey:cfg.EVOLUTION_API_KEY,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('Evolution HTTP '+r.status);return r.json();}
 if((await api('/instance/connectionState/'+instance)).instance?.state!=='open')throw Error('Evolution desconectada; nenhuma inclusão realizada.');
 const parent=new Map();function norm(x){if(typeof x!=='string')return null;if(/^\d+$/.test(x))return x+'@s.whatsapp.net';return /^\d+(?::\d+)?@(lid|s\.whatsapp\.net)$/.test(x)?x.replace(/:\d+@/,'@'):null;}
 function find(x){x=norm(x);if(!x)return null;if(!parent.has(x))parent.set(x,x);if(parent.get(x)!==x)parent.set(x,find(parent.get(x)));return parent.get(x);}
 function union(a,b){a=find(a);b=find(b);if(a&&b&&a!==b)parent.set(b,a);}
 function learn(g){for(const p of g.participants||[]){const ids=[p.id,p.phoneNumber,p.lid,p.jid].map(norm).filter(Boolean);ids.forEach(find);for(const id of ids)union(ids[0],id);}}
 snapshot.groups.forEach(learn);for(const [key,ids]of Object.entries(live.player_identity_aliases||{})){const all=[key,...(Array.isArray(ids)?ids:[])].map(norm).filter(Boolean);for(const id of all)union(all[0],id);}
 const bot=find(snapshot.bot);if(!bot)throw Error('Bot não identificado.');
 const configured=snapshot.targets.map(t=>{if(cfg[t.key]!==t.jid)throw Error('Configuração mudou desde a auditoria: '+t.key);return t;});
 const initialGroups=snapshot.groups.filter(g=>configured.some(t=>t.jid===g.id)||g.isCommunityAnnounce);
 const people=[...new Set(initialGroups.flatMap(g=>(g.participants||[]).map(p=>find(p.id))).filter(id=>id&&id!==bot))];
 const label=id=>{const names=Object.entries(live.chars||{}).filter(([uid])=>find(uid)===find(id)).map(([,c])=>c.name);if(names.length)return names.join(' / ');const phone=[...parent.keys()].find(x=>find(x)===find(id)&&x.endsWith('@s.whatsapp.net'));return 'Sem ficha · final '+(phone||id).split('@')[0].slice(-4);};
 const sendId=id=>[...parent.keys()].find(x=>find(x)===find(id)&&x.endsWith('@s.whatsapp.net'))||id;
 const banned=(s,id)=>Object.values(s.punishments||{}).some(p=>p.status==='active'&&p.type==='ban'&&(p.identities||[]).some(x=>find(x)===find(id)));
 const metadata=jid=>api('/group/findGroupInfos/'+instance+'?groupJid='+encodeURIComponent(jid));
 const original=[];for(const target of configured){const g=await metadata(target.jid);learn(g);original.push({...target,group:g});}
 fs.mkdirSync('/data/rpg-backups',{recursive:true,mode:0o700});const backup='/data/rpg-backups/membership-before-'+Date.now()+'.json';fs.writeFileSync(backup,JSON.stringify({scope:people,groups:original},null,2),{mode:0o600});
 console.log(JSON.stringify({apply,people:people.length,groups:original.length,backup}));
 const report={date:'2026-11-20',apply,backup,scope:people.map(label),groups:[]};
 for(const target of original){
  const previous=priorReport?.groups.find(x=>x.name===target.group.subject);
  const entry={name:target.group.subject,alreadyPresent:[],added:[...(previous?.added||[])],blocked:[],pending:[],errors:[]};
  let g=await metadata(target.jid);learn(g);const present=new Set((g.participants||[]).map(p=>find(p.id)));const current=await state();
  const missing=[];for(const id of people){if(present.has(find(id))){entry.alreadyPresent.push(label(id));continue;}if(banned(current,id)){entry.blocked.push({name:label(id),reason:'banimento ativo'});continue;}const refused=previous?.pending.find(p=>p.name===label(id)&&String(p.status)==='403');if(refused){entry.pending.push(refused);continue;}missing.push(id);}
  const self=(g.participants||[]).find(p=>find(p.id)===bot);if(missing.length&&!['admin','superadmin'].includes(self?.admin)){entry.errors.push('A Evolution não tem administração neste grupo.');entry.pending=missing.map(id=>({name:label(id),reason:'sem permissão administrativa'}));}
  else if(missing.length&&apply){
   try{const result=await api('/group/updateParticipant/'+instance,{groupJid:target.jid,action:'add',participants:missing.map(sendId)});const rows=result.updateParticipants||[];
    const privatePath='/data/rpg-backups/membership-response-'+Date.now()+'.json';fs.writeFileSync(privatePath,JSON.stringify({group:target.jid,result},null,2),{mode:0o600});
    await new Promise(resolve=>setTimeout(resolve,2000));g=await metadata(target.jid);learn(g);let after=new Set((g.participants||[]).map(p=>find(p.id)));
    if(missing.some(id=>!after.has(find(id)))){await new Promise(resolve=>setTimeout(resolve,2000));g=await metadata(target.jid);learn(g);after=new Set((g.participants||[]).map(p=>find(p.id)));}
    for(const id of missing){if(after.has(find(id)))!entry.added.includes(label(id))&&entry.added.push(label(id));else{const row=rows.find(p=>[p.jid,p.id,p.phoneNumber].some(x=>find(x)===find(id)));entry.pending.push({name:label(id),status:row?.status||null,reason:'inclusão não confirmada; pode exigir privacidade ou aprovação'});}}
   }catch(e){entry.errors.push(e.message);g=await metadata(target.jid);learn(g);const after=new Set((g.participants||[]).map(p=>find(p.id)));for(const id of missing)if(after.has(find(id)))!entry.added.includes(label(id))&&entry.added.push(label(id));else entry.pending.push({name:label(id),reason:e.message});}
  }else if(missing.length)entry.pending=missing.map(id=>({name:label(id),reason:'prévia sem alteração'}));
  const final=await metadata(target.jid);learn(final);entry.totalIncludingBot=final.participants?.length||0;entry.complete=people.filter(id=>!banned(current,id)).every(id=>(final.participants||[]).some(p=>find(p.id)===find(id)));report.groups.push(entry);
  fs.writeFileSync('/tmp/clover-membership-add-report.json',JSON.stringify(report,null,2),{mode:0o600});console.log(JSON.stringify(entry));
  if(apply)await new Promise(resolve=>setTimeout(resolve,2000));
 }
 report.added=report.groups.reduce((n,g)=>n+g.added.length,0);report.pending=report.groups.reduce((n,g)=>n+g.pending.length,0);report.completeGroups=report.groups.filter(g=>g.complete).length;
 fs.writeFileSync('/tmp/clover-membership-add-report.json',JSON.stringify(report,null,2),{mode:0o600});console.log(JSON.stringify({added:report.added,pending:report.pending,completeGroups:report.completeGroups,totalGroups:report.groups.length}));
 }finally{await db.end();}
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
