/* Executar dentro do contêiner Evolution. Adiciona uma rota autenticada para
 * a operação groupJoinApprovalMode já disponível no Baileys instalado.
 * Aborta se a versão não tiver as âncoras esperadas; mantém backup e é idempotente. */
const fs=require('node:fs'),vm=require('node:vm');
function patch(source){
 const routeInstalled=source.includes('this.routerPath("updateJoinApprovalMode")');
 const edits=[
  ['async updateMemberAddMode(s,e){return await this.waMonitor.waInstances[s.instanceName].updateMemberAddMode(e)}',
   'async updateJoinApprovalMode(s,e){return await this.waMonitor.waInstances[s.instanceName].updateJoinApprovalMode(e)}'],
  ['async updateMemberAddMode(e){try{return await this.client.groupMemberAddMode(e.groupJid,e.mode),{update:"success",mode:e.mode}}catch(t){throw new f("Error updating member add mode",t.toString())}}',
   'async updateJoinApprovalMode(e){try{return await this.client.groupJoinApprovalMode(e.groupJid,e.mode),{update:"success",mode:e.mode}}catch(t){throw new f("Error updating join approval mode",t.toString())}}'],
  ['.post(this.routerPath("updateMemberAddMode"),...e,async(t,o)=>{let i=await this.groupValidate({request:t,schema:Ip,ClassRef:si,execute:(n,r)=>se.updateMemberAddMode(n,r)});o.status(201).json(i)})',
   '.post(this.routerPath("updateJoinApprovalMode"),...e,async(t,o)=>{let i=await this.groupValidate({request:t,schema:{type:"object",properties:{groupJid:{type:"string",pattern:"^[0-9]+@g[.]us$"},mode:{type:"string",enum:["on","off"]}},required:["groupJid","mode"]},ClassRef:si,execute:(n,r)=>se.updateJoinApprovalMode(n,r)});o.status(201).json(i)})']
 ];
 if(!routeInstalled)for(const [anchor,addition] of edits){if(source.split(anchor).length!==2)throw Error('Versão incompatível: âncora ausente ou ambígua. Nenhum arquivo alterado.');source=source.replace(anchor,anchor+addition);}
 for(const [anchor,replacement] of [
  ['restrict:o.restrict,announce:o.announce,participants:o.participants','restrict:o.restrict,announce:o.announce,memberAddMode:o.memberAddMode,joinApprovalMode:o.joinApprovalMode,participants:o.participants'],
  ['restrict:i.restrict,announce:i.announce,isCommunity:i.isCommunity','restrict:i.restrict,announce:i.announce,memberAddMode:i.memberAddMode,joinApprovalMode:i.joinApprovalMode,isCommunity:i.isCommunity']
 ]){if(source.includes(replacement))continue;if(source.split(anchor).length!==2)throw Error('Versão incompatível: metadados de grupo não encontrados.');source=source.replace(anchor,replacement);}
 new vm.Script(source);return source;
}
function main(){const file='/evolution/dist/main.js',source=fs.readFileSync(file,'utf8'),updated=patch(source);if(updated===source){console.log(JSON.stringify({alreadyInstalled:true}));return;}const backup=file+'.before-join-approval-'+Date.now()+'.bak';fs.writeFileSync(backup,source,{mode:0o600});fs.writeFileSync(file,updated);console.log(JSON.stringify({installed:true,backup,authenticationPreserved:true}));}
if(require.main===module||process.argv[1]==='-')main();
module.exports={patch};
