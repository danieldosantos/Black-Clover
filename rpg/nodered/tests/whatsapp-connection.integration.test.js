/* Node-RED real e isolado: Evolution simulada cai na subida e só volta com /instance/connect. */
const fs=require('node:fs'),http=require('node:http'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const RED=require('/usr/src/node-red/node_modules/node-red');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function main(){
 let state='close',calls=[];
 const mock=http.createServer((q,r)=>{assert.equal(q.headers.apikey,'k');calls.push(q.url);if(q.url==='/instance/connect/i')state='open';r.setHeader('Content-Type','application/json');r.end(JSON.stringify(q.url.startsWith('/instance/connect/')?{count:0}:{instance:{instanceName:'i',state}}));});
 await new Promise(r=>mock.listen(0,'127.0.0.1',r));
 const values={DATABASE_URL:'x',EVOLUTION_URL:'http://127.0.0.1:'+mock.address().port,EVOLUTION_INSTANCE:'i',EVOLUTION_API_KEY:'k'};
 const source=require('../black-clover-completo.json'),flow=JSON.parse(JSON.stringify(source.filter(n=>n.id==='bc-full-tab'||n.id.startsWith('bc-full-whatsapp-'))));
 for(const v of flow[0].env)v.value=values[v.name]??'';
 flow.find(n=>n.id==='bc-full-whatsapp-clock').repeat='.3';
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'rpg-wa-'));fs.writeFileSync(path.join(dir,'flows.json'),JSON.stringify(flow));
 const server=http.createServer();RED.init(server,{userDir:dir,flowFile:path.join(dir,'flows.json'),credentialSecret:'isolated-test-only',httpAdminRoot:false,httpNodeRoot:'/',logging:{console:{level:'warn'}}});
 await RED.start();const ctx=()=>RED.nodes.getNode('bc-full-whatsapp-observe')?.context().flow.get('rpgWhatsapp');
 for(let i=0;i<60&&!ctx()?.online;i++)await wait(200);
 assert.equal(ctx()?.online,true);assert.deepEqual(calls.slice(0,3),['/instance/connectionState/i','/instance/connectionState/i','/instance/connect/i']);
 await wait(900);assert.equal(calls.filter(x=>x.includes('/connect/')).length,1);
 mock.close();mock.closeAllConnections();for(let i=0;i<30&&ctx().online;i++)await wait(200);
 assert.equal(ctx().state,'unavailable');console.log('Reconexão validada em Node-RED real.');process.exit(0);
}
main().catch(e=>{console.error(e);process.exit(1);});
