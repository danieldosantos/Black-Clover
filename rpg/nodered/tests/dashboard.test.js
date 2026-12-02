const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {adminRequest}=require('../dashboard/api');
const cfg={ADMIN_JIDS:'admin@lid',SHEETS_GROUP_JID:'100@g.us'};
const req={rpgAdmin:{username:'admin'}},body={request_id:'test-dashboard-operation-1',group:'SHEETS_GROUP_JID',command:'/delete Trevor Galhart'};
assert.equal(adminRequest({req:{},payload:body},cfg).error.statusCode,401);
assert.equal(adminRequest({req,payload:{...body,group:'DATABASE_URL'}},cfg).error.statusCode,400);
assert.equal(adminRequest({req,payload:{...body,command:'/criar Outro | masculino | Fogo | P I M'}},cfg).error.statusCode,400);
const result=adminRequest({req,payload:body},cfg);assert.equal(result.rpg.uid,'admin@lid');assert.equal(result.rpg.agent,'fichas');assert.equal(result.rpg.adminRequest.username,'admin');
const {parse,compileTemplate}=require('/data/node_modules/@vue/compiler-sfc');const source=fs.readFileSync(path.join(__dirname,'../dashboard/panel.vue'),'utf8'),{descriptor,errors}=parse(source);assert.deepEqual(errors,[]);const compiled=compileTemplate({source:descriptor.template.content,filename:'panel.vue',id:'clover'});assert.deepEqual(compiled.errors,[]);new Function(descriptor.script.content.replace('export default','return'));
// Dashboard usa DOMParser antes do compilador Vue: < seguido de letra vira tag HTML.
for(const m of descriptor.template.content.matchAll(/{{[\s\S]*?}}/g))assert(!/<[a-z]/i.test(m[0]),'Escape comparações HTML em interpolações: '+m[0]);
assert(!source.includes('v-html'));assert(!source.includes('this.send('));
async function main(){const bcrypt=require('/data/node_modules/bcryptjs'),guard=require('../runtime/rpg-admin-auth').create({username:'admin',hash:bcrypt.hashSync('test-password',4),bcrypt});
 async function invoke(url,headers={},method='GET'){const out={headers:{},statusCode:200},res=Object.assign(out,{setHeader:(k,v)=>out.headers[k]=v,end:t=>out.body=t});await guard({url,headers,method},res,()=>out.next=true);return out;}
 assert((await invoke('/dashboard/tuxtech')).next);assert.equal((await invoke('/rpg/admin/overview')).statusCode,401);assert.equal((await invoke('/dashboard/clover')).statusCode,401);
 const headers={authorization:'Basic '+Buffer.from('admin:test-password').toString('base64'),host:'localhost:1880'};
 assert((await invoke('/rpg/admin/overview',headers)).next);assert.equal((await invoke('/rpg/admin/action',headers,'POST')).statusCode,403);assert.equal((await invoke('/rpg/admin/action',{...headers,'x-rpg-admin':'1',origin:'https://evil.example'},'POST')).statusCode,403);assert((await invoke('/rpg/admin/action',{...headers,'x-rpg-admin':'1',origin:'http://localhost:1880'},'POST')).next);
 console.log('OK dashboard: Vue compilado, comandos permitidos, identidade do servidor, login HTTP, escrita protegida e ERP preservado.');}
main().catch(e=>{console.error(e);process.exitCode=1;});
// Campaign authorization is available only through authenticated admin actions and the sheets channel.
for(const verb of ['/autorizar-afinidade','/revogar-afinidade']){const command=verb+' Nome | AF091 | Regra especial | Evidência do evento';assert.equal(adminRequest({req:{},payload:{...body,command}},cfg).error.statusCode,401);assert.equal(adminRequest({req,payload:{...body,command}},cfg).rpg.uid,'admin@lid');assert.equal(adminRequest({req,payload:{...body,command,group:'ADVENTURE_GROUP_JID'}},{...cfg,ADVENTURE_GROUP_JID:'200@g.us'}).error.statusCode,400);}
