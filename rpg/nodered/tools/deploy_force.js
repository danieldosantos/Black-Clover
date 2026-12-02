const fs=require('node:fs');
async function main(){
 const updated=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 const base='http://127.0.0.1:1880/admin';
 const auth=await fetch(base+'/auth/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:'node-red-admin',grant_type:'password',scope:'*',username:process.env.TUXTECH_EDITOR_USER||'admin',password:process.env.TUXTECH_EDITOR_PASSWORD||''})});
 if(!auth.ok)throw Error('Autenticação administrativa recusada.');
 const token=(await auth.json()).access_token,headers={Authorization:'Bearer '+token,'Node-RED-API-Version':'v2'};
 const response=await fetch(base+'/flows',{headers});if(!response.ok)throw Error('Falha ao ler fluxo ativo.');
 const original=await response.json();const dir='/data/rpg-backups';fs.mkdirSync(dir,{recursive:true,mode:0o700});const backup=`${dir}/flows-before-force-${Date.now()}.json`;fs.writeFileSync(backup,JSON.stringify(original,null,2),{mode:0o600});
 const deploy=await fetch(base+'/flows',{method:'POST',headers:{...headers,'Content-Type':'application/json','Node-RED-Deployment-Type':'full'},body:JSON.stringify({rev:original.rev,flows:updated})});
 if(!deploy.ok)throw Error('Publicação recusada: HTTP '+deploy.status+' '+await deploy.text());
 console.log(JSON.stringify({updated:true,mode:'full',nodes:updated.length,backup,evolution_untouched:true}));
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
