const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),{announcementPolicy}=require('../tools/update_flow');
assert.throws(()=>announcementPolicy({}));assert.throws(()=>announcementPolicy({announcement_exemption:{reason:'silêncio'}}));
const exemption={reason:'O usuário dispensou explicitamente o aviso no Boletim para esta atualização.'};
assert(announcementPolicy({announcement_exemption:exemption}).exempt);
assert.throws(()=>announcementPolicy({announcement:{},announcement_exemption:exemption}));
assert(!announcementPolicy({announcement:{key:'test-update-v1',body:'Resumo público validado da atualização para todos os jogadores afetados.'}}).exempt);
async function run(input,conflict=false){const baseline=[{id:'bc-full-tab',type:'tab',env:[]},{id:'n',type:'function',func:'return 1;'}],updated=[baseline[0],{...baseline[1],func:'return 2;'}],writes=[],calls=[],logs=[],module={exports:{}};
 const fakeFs={readFileSync:()=>JSON.stringify({...input,baseline,updated}),mkdirSync(){},writeFileSync:(...args)=>writes.push(args)};
 const require=name=>{if(name==='node:fs')return fakeFs;throw Error('Não deve acessar PostgreSQL ou outro módulo: '+name);};
 const context={require,module,process:{argv:['node','script','/input.json'],env:{},stdin:[]},URLSearchParams,console:{log:x=>logs.push(JSON.parse(x)),error:x=>{throw Error(x);}},fetch:async(url,opts={})=>{calls.push({url,opts});return {ok:true,status:200,json:async()=>url.endsWith('/auth/token')?{access_token:'test'}:{rev:'revision',flows:[baseline[0],{...baseline[1],...(conflict?{func:'edição local'}:{})}]}};}};
 vm.runInNewContext(fs.readFileSync(requirePath(),'utf8')+'\nglobalThis.result=main();',context);await context.result;return {writes,calls,logs};}
function requirePath(){return __dirname+'/../tools/update_flow.js';}
(async()=>{const r=await run({announcement_exemption:exemption});assert.equal(r.logs[0].announcement.status,'exempt');assert.equal(r.writes.length,1,'backup obrigatório');assert(r.calls.some(x=>x.url.endsWith('/flows')&&x.opts.method==='POST'));await assert.rejects(()=>run({announcement_exemption:exemption},true),/Conflito/);await assert.rejects(()=>run({}),/announcement/);console.log('OK deploy: anúncio obrigatório por padrão; dispensa explícita sem PostgreSQL/outbox, com backup e proteção contra conflitos.');})().catch(e=>{console.error(e.stack);process.exitCode=1});
