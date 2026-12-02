/* Executar offline: /old = volume preservado; /current = artefatos atuais. */
const fs=require('node:fs'),crypto=require('node:crypto');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const original=read('/old/flows.json'),current=read('/current/flows.json');
const merged=structuredClone(original),changes=[];
for(const desired of current){
 const index=merged.findIndex(n=>n.id===desired.id);
 if(index<0){merged.push(desired);changes.push(desired.id);continue;}
 const previous=merged[index];
 if(desired.type==='tab'){
  const configured=new Map((previous.env||[]).map(x=>[x.name,x]));
  merged[index]={...desired,env:(desired.env||[]).map(x=>configured.get(x.name)||x)};
  for(const x of previous.env||[])if(!merged[index].env.some(y=>y.name===x.name))merged[index].env.push(x);
 }else if(desired.type==='postgreSQLConfig'){merged[index]=previous;}
 else{
  merged[index]={...previous,...desired};
  if(previous.credentials)merged[index].credentials=previous.credentials;
  if(desired.type==='link in'&&previous.links)merged[index].links=previous.links;
  if(JSON.stringify(previous)!==JSON.stringify(merged[index]))changes.push(desired.id);
 }
}
const ids=new Set(merged.map(n=>n.id));
for(const n of merged.filter(n=>n.type==='ui-page'))if(!ids.has(n.ui)||!ids.has(n.theme))throw Error('Configuração ausente do dashboard '+n.id);
for(const n of merged.filter(n=>n.type==='function'))new (Object.getPrototypeOf(async function(){}).constructor)('msg','node','context','flow','global','env','RED',n.func);
// Durante a verificação, nenhum envio externo ou relógio de atividade é acionado.
const tab=merged.find(n=>n.id==='bc-full-tab');
const send=tab.env.find(x=>x.name==='SEND_ENABLED');const priorSend=send?.value;
if(send)send.value='false';
const clockState=[];
for(const n of merged)if(n.type==='inject'){
 clockState.push({id:n.id,once:n.once,repeat:n.repeat,crontab:n.crontab});
 n.once=false;n.repeat='';n.crontab='';
}
const stamp=Date.now(),dir='/old/rpg-backups/dashboard-recovery-'+stamp;fs.mkdirSync(dir,{recursive:true,mode:0o700});
fs.writeFileSync(dir+'/flows-before.json',JSON.stringify(original),{mode:0o600});
fs.writeFileSync(dir+'/verification-state.json',JSON.stringify({priorSend,clockState}),{mode:0o600});
fs.writeFileSync('/old/flows.json',JSON.stringify(merged,null,2),{mode:0o600});
fs.writeFileSync('/old/rpg-backups/dashboard-recovery-latest.json',JSON.stringify({backup:dir,changes,source_sha256:crypto.createHash('sha256').update(fs.readFileSync('/current/flows.json')).digest('hex')}),{mode:0o600});
console.log(JSON.stringify({nodes:merged.length,changed:changes,backup:dir,functions_compiled:true,external_sending:false}));
