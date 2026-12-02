/* Executado no container Node-RED. Recebe o flow privado pelo stdin.
 * Usa credenciais locais sem imprimi-las e faz deploy só dos nós alterados. */
const fs=require('node:fs');
async function main(){
 let input='';for await(const chunk of process.stdin)input+=chunk;
 const incoming=JSON.parse(input),base='http://127.0.0.1:1880/admin';
 const username=process.env.TUXTECH_EDITOR_USER||'admin',password=process.env.TUXTECH_EDITOR_PASSWORD;
 if(!password)throw Error('Credencial local de administração indisponível; importe o arquivo no editor.');
 const auth=await fetch(base+'/auth/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:'node-red-admin',grant_type:'password',scope:'*',username,password})});
 if(!auth.ok)throw Error('Autenticação administrativa recusada.');const token=(await auth.json()).access_token;
 const headers={Authorization:'Bearer '+token,'Node-RED-API-Version':'v2'};
 const response=await fetch(base+'/flows',{headers});if(!response.ok)throw Error('Não foi possível ler a revisão atual dos flows.');const original=await response.json();
 const tab=incoming.find(n=>n.type==='tab');const vars=Object.fromEntries(tab.env.map(v=>[v.name,v.value]));
 if(original.flows.some(n=>n.id===tab.id))throw Error('A aba RPG já existe; atualização automática recusada para preservar edições no editor.');
 // A configuração upstream só é lida. Não substitui o webhook existente.
 const hook=await fetch(vars.EVOLUTION_URL.replace(/\/$/,'')+'/webhook/find/'+encodeURIComponent(vars.EVOLUTION_INSTANCE),{headers:{apikey:vars.EVOLUTION_API_KEY}});
 if(!hook.ok)throw Error('Não foi possível verificar a autenticação do webhook existente.');const hd=await hook.json(),w=hd.webhook||hd;
 const upstreamHeaders=typeof w.headers==='string'?JSON.parse(w.headers):w.headers||{};
 const secure=Object.fromEntries(Object.entries(upstreamHeaders).filter(([k])=>/auth|api.?key|webhook.?key|secret|token/i.test(k)));
 if(!Object.keys(secure).length)throw Error('Webhook upstream não possui cabeçalho secreto verificável; não será ligado automaticamente.');
 tab.env.find(v=>v.name==='UPSTREAM_WEBHOOK_HEADERS_JSON').value=JSON.stringify(secure);
 tab.env.find(v=>v.name==='SEND_ENABLED').value='false';
 // Só adiciona a nova aba e os fios paralelos nas duas entradas existentes.
 const ids=new Set(incoming.map(n=>n.id));const flows=JSON.parse(JSON.stringify(original.flows)).filter(n=>!ids.has(n.id)&&n.id!=='bc-full-erp-link-out');
 const inputs=flows.filter(n=>n.type==='http in'&&['/webhook/whatsapp','/webhook/whatsapp/messages-upsert'].includes(n.url));
 if(!inputs.length)throw Error('Entradas existentes da Evolution não encontradas; nenhum deploy efetuado.');
 const first=inputs[0];for(const n of inputs){n.wires ||= [[]];n.wires[0] ||= [];if(!n.wires[0].includes('bc-full-erp-link-out'))n.wires[0].push('bc-full-erp-link-out');}
 const link={id:'bc-full-erp-link-out',type:'link out',z:first.z,name:'Cópia autenticada para Black Clover RPG',mode:'link',links:['bc-full-link-in'],x:first.x+120,y:first.y+60,wires:[]};
 incoming.find(n=>n.id==='bc-full-link-in').links=['bc-full-erp-link-out'];
 const backupDir='/data/rpg-backups';fs.mkdirSync(backupDir,{recursive:true,mode:0o700});const backup=backupDir+'/flows-before-rpg-'+Date.now()+'.json';fs.writeFileSync(backup,JSON.stringify(original,null,2),{mode:0o600});
 const deploy=await fetch(base+'/flows',{method:'POST',headers:{...headers,'Content-Type':'application/json','Node-RED-Deployment-Type':'nodes'},body:JSON.stringify({rev:original.rev,flows:[...flows,link,...incoming]})});
 if(!deploy.ok)throw Error('Deploy recusado (HTTP '+deploy.status+'); a revisão anterior não será sobrescrita.');
 const afterResponse=await fetch(base+'/flows',{headers});const after=await afterResponse.json();
 if(!after.flows.some(n=>n.id===tab.id))throw Error('A nova aba não apareceu na revisão publicada.');
 // Teste de entrada real: instância inexistente deve ser ignorada sem criar evento.
 await new Promise(r=>setTimeout(r,1500));const check=await fetch('http://127.0.0.1:1880/rpg/evolution',{method:'POST',headers:{'Content-Type':'application/json','x-webhook-secret':vars.WEBHOOK_SECRET},body:JSON.stringify({instance:'rpg-validation-only',event:'messages.upsert',data:{}})});
 console.log(JSON.stringify({installed:true,tab:tab.label,nodes:incoming.length,upstream_inputs:inputs.length,send_enabled:false,http_probe:check.status,backup}));
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
