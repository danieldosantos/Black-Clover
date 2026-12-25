/* Node-RED e PostgreSQL isolados: prévia do painel, nomeação e cerimônia única até a entrega simulada.
 * Uso: DATABASE_URL=...test [FLOW_FILE=...] node este-arquivo (dentro da imagem do Node-RED). */
const fs=require('node:fs'),http=require('node:http'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const RED=require('/usr/src/node-red/node_modules/node-red'),{Client}=require(process.env.PG_MODULE||'pg'),url=process.env.DATABASE_URL;if(!url||!/test/.test(new URL(url).pathname))throw Error('Use um banco exclusivo de teste.');
const wait=ms=>new Promise(r=>setTimeout(r,ms)),hero='100000000000001@lid',adm='100000000000009@lid';
const reply=JSON.stringify({text:'🔥 *A PROMESSA DAS BRASAS* 🔥\n\nO salão emudece. Uma única brasa desce sobre o estandarte e ninguém ousa respirar.\n\nEla veio da fronteira, onde o fogo é a diferença entre a noite e a esperança. Fez dele um abrigo.\n\nAs chamas sobem pelas colunas e a *Lança Rubra* desenha um círculo de luz ao redor do trono vazio.\n\nLevantem os olhos! *Lívia Brasa, [T] dos Reis Leões Carmesins!*\n\n🔥 _Que cada porta do reino encontre esta luz acesa._'});
async function main(){
 let mode='bad';const sent=[],mock=http.createServer((q,r)=>{let b='';q.on('data',x=>b+=x);q.on('end',()=>{r.setHeader('Content-Type','application/json');if(q.url==='/api/ps')return r.end('{"models":[{"name":"m"}]}');if(q.url==='/api/chat'){const t=/Vice-capitã/.test(b)?'Vice-capitã':'Capitã';return r.end(JSON.stringify({message:{content:mode==='ok'?reply.replace('[T]',t):'{"text":"curto"}'}}));}if(q.url.startsWith('/message/'))sent.push(JSON.parse(b));r.end('{"key":{"id":"1"},"instance":{"state":"open"}}');});});await new Promise(r=>mock.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+mock.address().port;
 const values={DATABASE_URL:url,EVOLUTION_URL:base,EVOLUTION_INSTANCE:'i',EVOLUTION_API_KEY:'k',SEND_ENABLED:'true',RULESET_APPROVED:'true',ADMIN_JIDS:adm,SHEETS_GROUP_JID:'1201@g.us',ANNOUNCEMENT_GROUP_JID:'1202@g.us',ADVENTURE_GROUP_JID:'1203@g.us',OLLAMA_ENABLED:'true',OLLAMA_URL:base,OLLAMA_MODEL:'m',LLM_ORDER:'gemini'};
 const db=new Client({connectionString:url});await db.connect();
 const flow=JSON.parse(JSON.stringify(require(process.env.FLOW_FILE||'../black-clover-completo.json'))).filter(n=>!String(n.type).startsWith('ui-')&&n.type!=='rpg-context-cache'&&(n.id==='bc-full-tab'||n.z==='bc-full-tab'||n.type==='postgreSQLConfig'));
 const tab=flow.find(n=>n.id==='bc-full-tab');for(const v of tab.env)v.value=values[v.name]??'';for(const [name,value] of Object.entries(values))if(!tab.env.some(v=>v.name===name))tab.env.push({name,value,type:'str'});
 const u=new URL(url),pgc=flow.find(n=>n.id==='bc-full-pg-config');Object.assign(pgc,{host:u.hostname,port:u.port||'5432',database:u.pathname.slice(1),userFieldType:'str',user:u.username,passwordFieldType:'str',password:u.password||'x',credentials:{user:u.username,password:u.password||'x'}});
 const keep=new Set(['setup','poll','ceremony-clock'].map(x=>'bc-full-'+x));for(const n of flow)if(n.type==='inject'&&!keep.has(n.id)){n.repeat='';n.once=false;}
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'rpg-cer-'));fs.writeFileSync(path.join(dir,'flows.json'),JSON.stringify(flow));
 const server=http.createServer((q,r)=>app(q,r)),express=require('/usr/src/node-red/node_modules/express'),app=express();
 RED.init(server,{userDir:dir,nodesDir:['/data/node_modules'],flowFile:path.join(dir,'flows.json'),credentialSecret:'isolated-test-only',httpAdminRoot:false,httpNodeRoot:'/',httpNodeMiddleware:(q,r,n)=>{if(q.headers['x-test-admin'])q.rpgAdmin={username:'teste'};n();},logging:{console:{level:'error'}}});
 app.use('/',RED.httpNode);await new Promise(r=>server.listen(0,'127.0.0.1',r));await RED.start();
 const api=async(p,body,auth=true)=>{const r=await fetch('http://127.0.0.1:'+server.address().port+'/rpg/admin/'+p,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(auth?{'x-test-admin':'1'}:{})},body:body?JSON.stringify(body):undefined});return {status:r.status,body:await r.json()};};
 const until=async(f,ms=20000)=>{for(const end=Date.now()+ms;Date.now()<end;await wait(150)){const v=await f().catch(()=>null);if(v)return v;}throw Error('Tempo esgotado: '+f);};
 await until(async()=>(await db.query("SELECT 1 FROM state WHERE id=1")).rows.length&&(await db.query("SELECT to_regprocedure('rpg_discard_delivery(bigint,text,text)') r")).rows[0].r,30000);
 const s=JSON.parse((await db.query('SELECT body FROM state WHERE id=1')).rows[0].body);
 s.chars={...s.chars,[hero]:{name:'Lívia Brasa',sex:'feminino',level:80,merits:900,hp:900,max_hp:900,mana:900,max_mana:900,coins:0,squad:'leoes-carmesins',element:'Fogo',history:'Cresceu na fronteira. Prometi proteger cada vila com a minha chama.',technique_names:{G01:'Lança Rubra'},stats:{F:1,D:1,V:1,P:3,I:3,M:3},xp:{},inventory:{},career:{rank:16,stage:9,sagas:{},stage_runs:[],used_runs:[],arcane_days:[],proofs:{}}}};s.squads={...s.squads,'leoes-carmesins':{name:'Reis Leões Carmesins',stars:0,merits:0,fame:0,completed:[]}};s.quest_runs={r1:{id:'r1',status:'completed',eligible_members:[hero],members:[hero],rewards:{min_level:60},completed_at:'2026-12-01T00:00:00Z'}};
 await db.query('UPDATE state SET body=$1 WHERE id=1',[JSON.stringify(s)]);
 RED.nodes.getNode('bc-full-error').on('input',m=>console.error('erro isolado:',m.error?.message,m.error?.source?.name));
 const flowCtx=RED.nodes.getNode('bc-full-ceremony-provider').context().flow;flowCtx.set('rpgLocalControl',{released:true,status:'ready',loaded:true,checked_at:new Date().toISOString()});
 const ask={uid:hero,office:'capitao'};assert.equal((await api('ceremony-preview',ask,false)).status,401);assert.equal((await api('ceremony-preview',{...ask,office:'rei'})).status,400);assert.equal((await api('ceremony-preview',{...ask,uid:'x'})).status,404);
 let r=await api('ceremony-preview',ask);assert.equal(r.status,200);assert.equal(r.body.source,'modelo');mode='ok';r=await api('ceremony-preview',ask);assert.equal(r.body.source,'ia');assert(r.body.text.includes('Capitã dos Reis Leões'));
 assert.equal((await db.query("SELECT count(*)::int n FROM outbox")).rows[0].n,0,'prévia não publica');
 let v=(await api('overview')).body.promotions;assert(v.players[0].posts[0].ready&&v.players[0].posts[1].ready);
 const act=(office,extra={})=>api('action',{request_id:'teste-nomeacao-'+office,group:'SHEETS_GROUP_JID',command:'/nomear Lívia Brasa | '+office+' | r1',...extra});
 r=await act('vice-capitao');assert.equal(r.status,200,JSON.stringify(r.body));
 const news=()=>sent.filter(m=>m.number==='1202@g.us');await until(async()=>news().length===1);assert(news()[0].text.includes('Vice-capitã dos Reis Leões Carmesins'),news()[0].text);assert(news()[0].text.includes('PROMESSA DAS BRASAS'));
 await act('vice-capitao');const edited='👑 *TEXTO DO MESTRE* 👑\n\nHoje o reino inteiro saúda Lívia Brasa, Capitã dos Reis Leões Carmesins, com todas as tochas acesas.';
 r=await act('capitao',{ceremony:edited});assert.equal(r.status,200,JSON.stringify(r.body));await until(async()=>news().length===2);assert.equal(news()[1].text,edited);
 await wait(6500);assert.equal(news().length,2,'sem duplicatas');assert.equal((await db.query("SELECT count(*)::int n FROM outbox WHERE event_id LIKE 'ceremony:%' AND sent=1")).rows[0].n,2);
 v=(await api('overview')).body.promotions;assert.equal(v.vacancies.find(x=>x.id==='leoes-carmesins').captain,'Lívia Brasa');assert.equal(v.vacancies.find(x=>x.id==='leoes-carmesins').vice,null);assert.equal(v.history.filter(h=>h.type==='Cargo').length,2);
 // Redação interrompida: após o prazo, a versão pronta sai sozinha.
 await db.query("INSERT INTO outbox(jid,body,agent,event_id,retry_at) VALUES('1202@g.us','versão pronta','ceremony','ceremony:x:capitao:1',1)");await until(async()=>news().length===3);assert.equal(news()[2].text,'versão pronta');
 console.log('OK cerimônias reais: prévia privada, IA e modelo pronto, texto do mestre, entrega única, histórico e retomada.');process.exit(0);
}
main().catch(e=>{console.error(e);process.exit(1);});
