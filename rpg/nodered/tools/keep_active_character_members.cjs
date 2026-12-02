/* Limpeza autorizada: somente grupos do projeto e sua comunidade.
 * Sem --apply é prévia. Nunca remove a conta da Evolution, nem apaga fichas. */
const fs=require('node:fs'),{Client}=require('/data/node_modules/pg');
async function main(){
 const apply=process.argv.includes('--apply'),f=JSON.parse(fs.readFileSync('/data/flows.json')),cfg=Object.fromEntries(f.find(n=>n.id==='bc-full-tab').env.map(x=>[x.name,x.value]));const db=new Client({connectionString:cfg.DATABASE_URL});await db.connect();
 try{
 Object.assign(cfg,(await db.query('SELECT settings FROM admin_settings WHERE id=1')).rows[0]?.settings||{});
 const state=async()=>JSON.parse((await db.query('SELECT body FROM state WHERE id=1')).rows[0].body);
 const base=cfg.EVOLUTION_URL.replace(/\/$/,''),instance=encodeURIComponent(cfg.EVOLUTION_INSTANCE);
 async function api(path,body){const r=await fetch(base+path,{method:body?'POST':'GET',headers:{apikey:cfg.EVOLUTION_API_KEY,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('Evolution HTTP '+r.status);return r.json();}
 if((await api('/instance/connectionState/'+instance)).instance?.state!=='open')throw Error('Evolution desconectada; nenhuma remoção iniciada.');
 const instances=await api('/instance/fetchInstances');const botId=instances.find(x=>(x.name||x.instance?.instanceName)===cfg.EVOLUTION_INSTANCE)?.ownerJid;if(!botId)throw Error('Conta da Evolution não identificada; operação cancelada.');
 const parent=new Map();function norm(x){if(typeof x!=='string')return null;if(/^\d+$/.test(x))return x+'@s.whatsapp.net';return /^\d+(?::\d+)?@(lid|s\.whatsapp\.net)$/.test(x)?x.replace(/:\d+@/,'@'):null;}
 function find(x){x=norm(x);if(!x)return null;if(!parent.has(x))parent.set(x,x);if(parent.get(x)!==x)parent.set(x,find(parent.get(x)));return parent.get(x);}
 function union(a,b){a=find(a);b=find(b);if(a&&b&&a!==b)parent.set(b,a);}
 function learn(g,s){for(const p of g?.participants||[]){const ids=[p.id,p.phoneNumber,p.lid,p.jid].map(norm).filter(Boolean);ids.forEach(find);ids.forEach(id=>union(ids[0],id));}for(const [key,ids]of Object.entries(s.player_identity_aliases||{})){const all=[key,...(Array.isArray(ids)?ids:[])].map(norm).filter(Boolean);all.forEach(id=>union(all[0],id));}}
 const banned=(s,id)=>Object.values(s.punishments||{}).some(p=>p.status==='active'&&p.type==='ban'&&(p.identities||[]).some(x=>find(x)===find(id)));
 const active=(s,id,c)=>c&&c.active!==false&&!c.deleted&&!c.archived&&!['dead','deleted','inactive','archived'].includes(c.status)&&c.medical?.status!=='dead'&&!banned(s,id);
 const keep=(s,p)=>find(p.id)===find(botId)||Object.entries(s.chars||{}).some(([id,c])=>active(s,id,c)&&[p.id,p.phoneNumber,p.lid,p.jid].some(x=>norm(x)&&find(x)===find(id)));
 const label=(s,p)=>Object.entries(s.chars||{}).filter(([id])=>find(id)===find(p.id)).map(([,c])=>c.name).join(' / ')||'Sem ficha · final '+(norm(p.phoneNumber)||p.id).split('@')[0].slice(-4);
 const metadata=jid=>api('/group/findGroupInfos/'+instance+'?groupJid='+encodeURIComponent(jid));
 const allRaw=await api('/group/fetchAllGroups/'+instance+'?getParticipants=true'),all=Array.isArray(allRaw)?allRaw:allRaw.groups||[];
 const configured=Object.entries(cfg).filter(([k,v])=>k.endsWith('_GROUP_JID')&&v).map(([key,id])=>({key,id}));const parentIds=new Set(all.filter(g=>configured.some(t=>t.id===g.id)).map(g=>g.linkedParent).filter(Boolean));
 let selected=all.filter(g=>configured.some(t=>t.id===g.id)||parentIds.has(g.id)||parentIds.has(g.linkedParent));
 for(const id of parentIds)if(!selected.some(g=>g.id===id))selected.push(await metadata(id));
 for(const t of configured)if(!selected.some(g=>g.id===t.id))throw Error('Grupo configurado ausente: '+t.key);
 selected.sort((a,b)=>(a.isCommunity?2:a.isCommunityAnnounce?1:0)-(b.isCommunity?2:b.isCommunityAnnounce?1:0));
 const initialState=await state(),original=[];for(const target of selected){const g=await metadata(target.id);learn(g,initialState);original.push(g);}
 const roster=Object.entries(initialState.chars||{}).filter(([id,c])=>active(initialState,id,c)).map(([,c])=>c.name);if(!roster.length)throw Error('Nenhuma ficha ativa identificada; cancelado por segurança.');
 fs.mkdirSync('/data/rpg-backups',{recursive:true,mode:0o700});const backup='/data/rpg-backups/active-members-before-'+Date.now()+'.json';fs.writeFileSync(backup,JSON.stringify({roster,groups:original},null,2),{mode:0o600});
 const preview=original.map(g=>({name:g.subject,remove:(g.participants||[]).filter(p=>!keep(initialState,p)).map(p=>label(initialState,p)),keep:(g.participants||[]).filter(p=>keep(initialState,p)).length}));console.log(JSON.stringify({apply,roster,groups:original.length,backup,preview}));
 if(!apply)return;
 const report={date:'2026-11-20',policy:'Somente fichas ativas e conta da Evolution; sem novas inclusões.',roster,backup,groups:[]};
 for(const target of original){
  const entry={name:target.subject,removed:[],pending:[],errors:[]};
  try{
   let g=await metadata(target.id),s=await state();learn(g,s);const remove=(g.participants||[]).filter(p=>!keep(s,p));
   if(remove.length){const me=(g.participants||[]).find(p=>find(p.id)===find(botId));if(!['admin','superadmin'].includes(me?.admin))throw Error('Evolution sem administração; remoção não iniciada neste grupo.');
    try{await api('/group/updateParticipant/'+instance,{groupJid:g.id,action:'remove',participants:remove.map(p=>norm(p.phoneNumber)||norm(p.id))});}catch(e){entry.errors.push(e.message);}
    await new Promise(resolve=>setTimeout(resolve,2000));g=await metadata(target.id);learn(g,s);
    let present=new Set((g.participants||[]).map(p=>find(p.id)));if(remove.some(p=>present.has(find(p.id)))){await new Promise(resolve=>setTimeout(resolve,2500));g=await metadata(target.id);learn(g,s);present=new Set((g.participants||[]).map(p=>find(p.id)));}
    for(const p of remove)if(present.has(find(p.id)))entry.pending.push(label(s,p));else entry.removed.push(label(s,p));
   }
   entry.totalIncludingBot=g.participants?.length||0;entry.onlyActiveAndBot=(g.participants||[]).every(p=>keep(s,p));entry.botPresent=(g.participants||[]).some(p=>find(p.id)===find(botId));
  }catch(e){entry.errors.push(e.message);entry.onlyActiveAndBot=false;}
  report.groups.push(entry);fs.writeFileSync('/tmp/clover-active-members-report.json',JSON.stringify(report,null,2),{mode:0o600});console.log(JSON.stringify(entry));await new Promise(resolve=>setTimeout(resolve,2500));
 }
 report.removals=report.groups.reduce((n,g)=>n+g.removed.length,0);report.verifiedGroups=report.groups.filter(g=>g.onlyActiveAndBot&&g.botPresent).length;report.finished=report.verifiedGroups===report.groups.length;
 fs.writeFileSync('/tmp/clover-active-members-report.json',JSON.stringify(report,null,2),{mode:0o600});console.log(JSON.stringify({removals:report.removals,verifiedGroups:report.verifiedGroups,totalGroups:report.groups.length,finished:report.finished}));if(!report.finished)process.exitCode=1;
 }finally{await db.end();}
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
