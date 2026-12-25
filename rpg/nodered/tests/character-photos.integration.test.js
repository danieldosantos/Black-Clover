/* Node-RED e PostgreSQL isolados: cadastro por /foto, aprovação no painel e envio com volta para texto.
 * Uso: DATABASE_URL=...test [FLOW_FILE=...] node este-arquivo (dentro da imagem do Node-RED). */
const fs=require('node:fs'),http=require('node:http'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const RED=require('/usr/src/node-red/node_modules/node-red'),{Client}=require(process.env.PG_MODULE||'pg'),url=process.env.DATABASE_URL;if(!url||!/test/.test(new URL(url).pathname))throw Error('Use um banco exclusivo de teste.');
const wait=ms=>new Promise(r=>setTimeout(r,ms)),hero='100000000000001@lid',adm='100000000000009@lid';
const JPG=Buffer.concat([Buffer.from([255,216,255,224]),Buffer.alloc(900,7)]).toString('base64');
async function main(){
 let mode='ok';const sent=[],mock=http.createServer((q,r)=>{let b='';q.on('data',x=>b+=x);q.on('end',()=>{r.setHeader('Content-Type','application/json');if(q.url.startsWith('/chat/getBase64'))return r.end(JSON.stringify({base64:mode==='text-file'?Buffer.alloc(900,65).toString('base64'):JPG,mimetype:'image/jpeg'}));if(q.url.startsWith('/message/')){const m=JSON.parse(b);sent.push({...m,kind:q.url.split('/')[2]});if(q.url.includes('sendMedia')){if(mode==='refuse'){r.statusCode=400;return r.end('{}');}if(mode==='drop')return q.socket.destroy();}}r.end('{"key":{"id":"1"},"instance":{"state":"open"}}');});});await new Promise(r=>mock.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+mock.address().port;
 const values={DATABASE_URL:url,EVOLUTION_URL:base,EVOLUTION_INSTANCE:'i',EVOLUTION_API_KEY:'k',SEND_ENABLED:'true',RULESET_APPROVED:'true',ADMIN_JIDS:adm,SHEETS_GROUP_JID:'1201@g.us',ANNOUNCEMENT_GROUP_JID:'1202@g.us',ADVENTURE_GROUP_JID:'1203@g.us',OLLAMA_ENABLED:'false',WEBHOOK_SECRET:'s'.repeat(32),OLLAMA_URL:base,OLLAMA_MODEL:'m',LLM_ORDER:'gemini'};
 const db=new Client({connectionString:url});await db.connect();
 const flow=JSON.parse(JSON.stringify(require(process.env.FLOW_FILE||'../black-clover-completo.json'))).filter(n=>!String(n.type).startsWith('ui-')&&n.type!=='rpg-context-cache'&&(n.id==='bc-full-tab'||n.z==='bc-full-tab'||n.type==='postgreSQLConfig'));
 const tab=flow.find(n=>n.id==='bc-full-tab');for(const v of tab.env)v.value=values[v.name]??'';for(const [name,value] of Object.entries(values))if(!tab.env.some(v=>v.name===name))tab.env.push({name,value,type:'str'});
 const u=new URL(url),pgc=flow.find(n=>n.id==='bc-full-pg-config');Object.assign(pgc,{host:u.hostname,port:u.port||'5432',database:u.pathname.slice(1),userFieldType:'str',user:u.username,passwordFieldType:'str',password:u.password||'x',credentials:{user:u.username,password:u.password||'x'}});
 const keep=new Set(['setup','poll','ceremony-clock'].map(x=>'bc-full-'+x));for(const n of flow)if(n.type==='inject'&&!keep.has(n.id)){n.repeat='';n.once=false;}
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'rpg-foto-'));fs.writeFileSync(path.join(dir,'flows.json'),JSON.stringify(flow));
 const server=http.createServer((q,r)=>app(q,r)),express=require('/usr/src/node-red/node_modules/express'),app=express();
 RED.init(server,{userDir:dir,nodesDir:['/data/node_modules'],flowFile:path.join(dir,'flows.json'),credentialSecret:'isolated-test-only',httpAdminRoot:false,httpNodeRoot:'/',httpNodeMiddleware:(q,r,n)=>{if(q.headers['x-test-admin'])q.rpgAdmin={username:'teste'};n();},logging:{console:{level:'error'}}});
 app.use('/',RED.httpNode);await new Promise(r=>server.listen(0,'127.0.0.1',r));await RED.start();
 const api=async(p,body,auth=true)=>{const r=await fetch('http://127.0.0.1:'+server.address().port+'/rpg/admin/'+p,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(auth?{'x-test-admin':'1'}:{})},body:body?JSON.stringify(body):undefined});return {status:r.status,body:await r.json()};};
 const until=async(f,ms=20000)=>{for(const end=Date.now()+ms;Date.now()<end;await wait(150)){const v=await f().catch(()=>null);if(v)return v;}throw Error('Tempo esgotado: '+f);};
 await until(async()=>(await db.query("SELECT 1 FROM state WHERE id=1")).rows.length&&(await db.query("SELECT to_regprocedure('rpg_photo_for(text,bigint,text)') r")).rows[0].r,30000);
 const s=JSON.parse((await db.query('SELECT body FROM state WHERE id=1')).rows[0].body);s.chars={...s.chars,[hero]:{name:'Lívia Brasa',level:20,hp:9,max_hp:9,mana:9,max_mana:9,coins:0,xp:{},inventory:{},stats:{F:1,D:1,V:1,P:3,I:3,M:3}}};s.player_identity_aliases={[hero]:[hero,'5511900000000@s.whatsapp.net']};await db.query('UPDATE state SET body=$1 WHERE id=1',[JSON.stringify(s)]);
 RED.nodes.getNode('bc-full-error').on('input',m=>console.error('erro isolado:',m.error?.message,m.error?.source?.name));
 const origin='http://127.0.0.1:'+server.address().port;let seq=0;
 const hook=async(message,{jid='1201@g.us',id='m'+(++seq),uid=hero}={})=>{const r=await fetch(origin+'/rpg/evolution',{method:'POST',headers:{'Content-Type':'application/json','x-webhook-secret':'s'.repeat(32)},body:JSON.stringify({event:'messages.upsert',instance:'i',data:{key:{remoteJid:jid,participant:uid,id},message,messageTimestamp:Math.floor(Date.now()/1000)}})});assert.equal(r.status,200);return id;};
 const image={imageMessage:{caption:'/foto',fileLength:{low:900}}},q=async(sql,p)=>(await db.query(sql,p)).rows,photos=()=>q('SELECT * FROM character_photos ORDER BY id'),said=t=>until(async()=>sent.find(m=>m.text?.includes(t)));
 await hook({conversation:'/foto'});await said('Envie uma imagem neste grupo');
 await hook(image,{jid:'1203@g.us'});await said('no grupo de *Fichas*');await hook(image,{uid:'100000000000077@lid'});await said('Crie sua ficha');
 mode='text-file';await hook(image);await said('Formato não aceito');assert.equal((await photos()).length,0);mode='ok';
 const id=await hook(image,{uid:'5511900000000@s.whatsapp.net'});await said('aguarda a aprovação');await hook(image,{id,uid:hero});await wait(1500);assert.equal((await photos()).length,1,'reentrega não duplica');assert.equal((await photos())[0].player_jid,hero);
 let n=0;const job=async(body,o={})=>{const ev='ev'+(++n);await db.query("INSERT INTO campaign_sessions(id,group_jid,title) VALUES($1,'1203@g.us','t') ON CONFLICT DO NOTHING",[o.sess||'s1']);await db.query("INSERT INTO campaign_events(event_id,session_id,group_jid,actor,kind,input,body) VALUES($1,$2,'1203@g.us',$3,'mechanical','/usar',$4)",[ev,o.sess||'s1',hero,body]);const row=(await q("INSERT INTO outbox(jid,body,agent,event_id,actor_jid) VALUES('1203@g.us',$1,'admin',$2,$3) RETURNING id",[body,ev,hero]))[0].id;const from=sent.length;await until(async()=>(await q('SELECT 1 FROM outbox WHERE id=$1 AND sent=1',[row])).length);await wait(400);return sent.slice(from).filter(m=>m.number==='1203@g.us');};
 const hit='Lívia Brasa usa Brasa (G02): 9 mana.\nLívia Brasa → Lobo 1: acertou.';
 let m=await job(hit);assert.deepEqual(m.map(x=>x.kind),['sendText'],'sem aprovação, só texto');
 assert.equal((await api('photos',undefined,false)).status,401);let list=(await api('photos')).body;assert.equal(list.mode,'special');assert.equal(list.photos[0].status,'pending');assert(!JSON.stringify(list).includes(JPG));
 const pic=await fetch(origin+'/rpg/admin/photos?id='+list.photos[0].id,{headers:{'x-test-admin':'1'}});assert.equal(pic.headers.get('content-type').split(';')[0],'image/jpeg');assert.equal(Buffer.from(await pic.arrayBuffer()).toString('base64'),JPG);assert.equal((await fetch(origin+'/rpg/admin/photos?id=1')).status,401);
 const act=(action,x={})=>api('photos',{action,request_id:'pedido-foto-000'+(++seq),...x});assert.equal((await act('mode',{value:'x'})).status,400);
 assert.equal((await act('approve',{id:Number(list.photos[0].id)})).status,200);await said('foi aprovada');assert.equal((await act('approve',{id:Number(list.photos[0].id)})).status,409);
 m=await job(hit);assert.deepEqual(m.map(x=>x.kind),['sendMedia'],JSON.stringify(m).slice(0,400));assert(m[0].caption.includes('acertou'));assert.equal(m[0].media,JPG);
 m=await job(hit);assert.deepEqual(m.map(x=>x.kind),['sendText'],'segunda ação do combate sem foto');
 m=await job(hit+'\n'+'Detalhe. '.repeat(150),{sess:'s2'});assert.deepEqual(m.map(x=>x.kind),['sendMedia','sendText']);assert(m[0].caption.length<100&&m[1].text.includes('Detalhe'));
 mode='refuse';m=await job(hit,{sess:'s3'});assert.deepEqual(m.map(x=>x.kind),['sendMedia','sendText'],'foto recusada vira texto');
 mode='drop';m=await job(hit,{sess:'s4'});assert.deepEqual(m.map(x=>x.kind),['sendMedia','sendText'],'queda de conexão: um único texto');mode='ok';
 await act('mode',{value:'all'});m=await job(hit);assert.deepEqual(m.map(x=>x.kind),['sendMedia']);await act('mode',{value:'off'});m=await job(hit,{sess:'s5'});assert.deepEqual(m.map(x=>x.kind),['sendText']);await act('mode',{value:'special'});
 await db.query('ALTER FUNCTION rpg_photo_for(text,bigint,text) RENAME TO rpg_photo_off');m=await job(hit,{sess:'s6'});assert.deepEqual(m.map(x=>x.kind),['sendText'],'falha no banco mantém o texto');await db.query('ALTER FUNCTION rpg_photo_off(text,bigint,text) RENAME TO rpg_photo_for');
 await hook(image);await until(async()=>(await photos()).some(p=>p.status==='pending'));const p2=(await photos()).find(p=>p.status==='pending');await act('reject',{id:Number(p2.id),value:'Imagem de outra pessoa'});await said('Motivo: Imagem de outra pessoa');m=await job(hit,{sess:'s7'});assert.equal(m[0].kind,'sendMedia','recusa preserva a aprovada');
 await hook({conversation:'/foto remover'});await said('removida');assert((await photos()).every(p=>p.data===null));m=await job(hit,{sess:'s8'});assert.deepEqual(m.map(x=>x.kind),['sendText']);
 console.log('OK fotos reais: cadastro, aprovação, momentos, legenda longa, falhas sem duplicar e remoção.');process.exit(0);
}
main().catch(e=>{console.error(e);process.exit(1);});
