const fs=require('node:fs');
async function main(){
 const flows=JSON.parse(fs.readFileSync('/data/flows.json')),cfg=Object.fromEntries(flows.find(n=>n.id==='bc-full-tab').env.map(x=>[x.name,x.value]));
 const adminHeaders={Authorization:'Basic '+Buffer.from((process.env.TUXTECH_EDITOR_USER||'admin')+':'+process.env.TUXTECH_EDITOR_PASSWORD).toString('base64')};
 const res=await fetch('http://127.0.0.1:1880/rpg/admin/overview',{headers:adminHeaders});if(!res.ok)throw Error('Painel indisponível');const overview=await res.json();
 async function api(path,body){const r=await fetch(cfg.EVOLUTION_URL+path,{method:body?'POST':'GET',headers:{apikey:cfg.EVOLUTION_API_KEY,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(20000)});if(!r.ok){let j;try{j=await r.json();}catch{}throw Error('HTTP '+r.status+' '+JSON.stringify(j?.response?.message||j?.message||j?.error||'').slice(0,250));}return r.json();}
 const instance=encodeURIComponent(cfg.EVOLUTION_INSTANCE);
 const state=await api('/instance/connectionState/'+instance);if(state.instance?.state!=='open')throw Error('Aguarde reconexão da Evolution');
 const original=[];for(const [key,jid] of Object.entries(overview.groups)){if(!jid)continue;const g=await api('/group/findGroupInfos/'+instance+'?groupJid='+encodeURIComponent(jid));original.push({key,jid,name:g.subject,memberAddMode:g.memberAddMode,joinApprovalMode:g.joinApprovalMode});}
 const backup='/data/rpg-backups/group-entry-policy-'+Date.now()+'.json';fs.writeFileSync(backup,JSON.stringify(original,null,2),{mode:0o600});console.log(JSON.stringify({backup,groups:original.length}));
 const pause=()=>new Promise(resolve=>setTimeout(resolve,5500));
 let failed=0;for(const g of original){try{
  let actual=await api('/group/findGroupInfos/'+instance+'?groupJid='+encodeURIComponent(g.jid));
  if(actual.memberAddMode!==false){await pause();await api('/group/updateMemberAddMode/'+instance,{groupJid:g.jid,mode:'admin_add'});}
  if(actual.joinApprovalMode!==true){await pause();await api('/group/updateJoinApprovalMode/'+instance,{groupJid:g.jid,mode:'on'});}
  await pause();actual=await api('/group/findGroupInfos/'+instance+'?groupJid='+encodeURIComponent(g.jid));
  const verified=actual.memberAddMode===false&&actual.joinApprovalMode===true;
  console.log(JSON.stringify({name:g.name,adminsOnly:actual.memberAddMode===false,approvalRequired:actual.joinApprovalMode===true,verified}));if(!verified)failed++;
 }catch(e){failed++;console.log(JSON.stringify({name:g.name,error:e.message}));await pause();}}

 if(failed)process.exitCode=1;
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
