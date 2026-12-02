const {execFileSync}=require('node:child_process');
async function main(){
 const base='http://127.0.0.1:1880/admin';
 const auth=await fetch(base+'/auth/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:'node-red-admin',grant_type:'password',scope:'*',username:'admin',password:process.env.TUXTECH_EDITOR_PASSWORD||''}),signal:AbortSignal.timeout(10000)});
 if(!auth.ok)throw Error('Autenticação recusada');
 const headers={Authorization:'Bearer '+(await auth.json()).access_token,'Node-RED-API-Version':'v2'};
 const response=await fetch(base+'/flows',{headers});if(!response.ok)throw Error('Leitura recusada');const current=await response.json();
 const saved=JSON.parse(execFileSync('docker',['exec','tuxtech-erp-node_red-1','node','-e',`process.stdout.write(require('fs').readFileSync('/data/rpg-backups/flows-before-session-continuity-1794560407289.json','utf8'))`],{maxBuffer:20000000}));
 const source=(Array.isArray(saved)?saved:saved.flows).find(n=>n.id==='bc-full-tab');
 const tab=current.flows.find(n=>n.id==='bc-full-tab');if(!source||!tab)throw Error('Aba ausente');
 const backup=execFileSync('docker',['exec','tuxtech-erp-node_red-1','node','-e',`const fs=require('fs'),p='/data/rpg-backups/config-repair-'+Date.now()+'.json';fs.copyFileSync('/data/flows.json',p);fs.chmodSync(p,0o600);console.log(p)`],{encoding:'utf8'}).trim();
 const names=[];for(const v of source.env||[]){if(!v.value)continue;const target=tab.env.find(x=>x.name===v.name);if(target){if(JSON.stringify(target)!==JSON.stringify(v)){Object.assign(target,v);names.push(v.name);}}else{tab.env.push(v);names.push(v.name);}}
 current.flows.find(n=>n.type==='ui-base'&&n.id==='bc-full-0338c8ad27694aff').path='/dashboard';
 current.flows.find(n=>n.id==='bc-full-admin-page').path='/clover';
 const result=await fetch(base+'/flows',{method:'POST',headers:{...headers,'Content-Type':'application/json','Node-RED-Deployment-Type':'nodes'},body:JSON.stringify(current),signal:AbortSignal.timeout(30000)});if(!result.ok)throw Error('Deploy HTTP '+result.status);
 console.log(JSON.stringify({backup,restoredVariables:names,nodeCount:current.flows.length}));
 const basic='Basic '+Buffer.from('admin:'+process.env.TUXTECH_EDITOR_PASSWORD).toString('base64');
 for(const path of ['/dashboard/clover','/rpg/admin/overview']){const r=await fetch('http://127.0.0.1:1880'+path,{headers:{Authorization:basic},signal:AbortSignal.timeout(15000)});console.log(JSON.stringify({path,status:r.status}));}
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
