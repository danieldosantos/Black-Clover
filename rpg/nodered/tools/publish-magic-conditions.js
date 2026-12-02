const fs=require('node:fs'),{execFileSync}=require('node:child_process');
async function main(){
 const base='http://127.0.0.1:1880/admin',password=process.env.TUXTECH_EDITOR_PASSWORD;
 const a=await fetch(base+'/auth/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:'node-red-admin',grant_type:'password',scope:'*',username:'admin',password}),signal:AbortSignal.timeout(10000)});if(!a.ok)throw Error('Autenticação recusada');
 const headers={Authorization:'Bearer '+(await a.json()).access_token,'Node-RED-API-Version':'v2'};
 const r=await fetch(base+'/flows',{headers});if(!r.ok)throw Error('Falha ao ler fluxo');const current=await r.json();
 const generated=JSON.parse(fs.readFileSync('rpg/nodered/black-clover-completo.json'));
 const ids=['bc-full-rules-fichas','bc-full-rules-mestre','bc-full-rules-quests','bc-full-rules-carreira','bc-full-admin-overview-render'];
 const oldEnv=JSON.stringify(current.flows.find(n=>n.id==='bc-full-tab').env);
 for(const id of ids){const node=current.flows.find(n=>n.id===id),next=generated.find(n=>n.id===id);if(!node||!next||(id.includes('rules-')&&!next.func.includes('function createMagicConditions')))throw Error('Nó ausente: '+id);new Function(next.func);node.func=next.func;}
 if(JSON.stringify(current.flows.find(n=>n.id==='bc-full-tab').env)!==oldEnv)throw Error('Variáveis modificadas');
 const backup=execFileSync('docker',['exec','tuxtech-erp-node_red-1','node','-e',`const fs=require('fs'),p='/data/rpg-backups/before-magic-conditions-'+Date.now()+'.json';fs.copyFileSync('/data/flows.json',p);fs.chmodSync(p,0o600);console.log(p)`],{encoding:'utf8'}).trim();
 const deploy=await fetch(base+'/flows',{method:'POST',headers:{...headers,'Content-Type':'application/json','Node-RED-Deployment-Type':'nodes'},body:JSON.stringify(current),signal:AbortSignal.timeout(30000)});if(!deploy.ok)throw Error('Deploy HTTP '+deploy.status);
 console.log(JSON.stringify({updated:ids,backup,configurationPreserved:true}));
 for(const path of ['/dashboard/clover','/rpg/admin/overview']){const q=await fetch('http://127.0.0.1:1880'+path,{headers:{Authorization:'Basic '+Buffer.from('admin:'+password).toString('base64')},signal:AbortSignal.timeout(15000)});console.log(JSON.stringify({path,status:q.status}));if(q.status!==200)throw Error('Verificação HTTP falhou');}
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
