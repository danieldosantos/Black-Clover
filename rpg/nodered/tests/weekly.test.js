const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {Client}=require('/data/node_modules/pg');
const {weeklyMessages}=require('../src/weekly');
const {createRules}=require('../src/rules');const D=require('../src/catalog.json'),snippets=require('../src/nodes.json');
const R=createRules(D),end='2026-11-08T13:00:00.000Z',start='2026-11-01T13:00:00.000Z';
async function main(){
 const schema='test_weekly_'+Date.now(),admin=new Client({connectionString:process.env.DATABASE_URL});await admin.connect();await admin.query('CREATE SCHEMA '+schema);
 const uri=new URL(process.env.DATABASE_URL);uri.searchParams.set('options','-csearch_path='+schema);const db=new Client({connectionString:uri.toString()}),other=new Client({connectionString:uri.toString()});await db.connect();await other.connect();
 try{
  await db.query(fs.readFileSync(path.join(__dirname,'../bootstrap.sql'),'utf8'));
  await db.query('UPDATE weekly_schedule SET next_due=$1',[end]);
  const u='ana@s.whatsapp.net',v='bruno@s.whatsapp.net',w='clara@s.whatsapp.net',s={chars:{},lobby:[],encounter:null};R.ensure(s);
  for(const [uid,name,sid]of [[u,'Ana','touros-negros'],[v,'Bruno','touros-negros'],[w,'Clara','rosa-azul']]){s.chars[uid]=R.create(name,'Fogo',['F','D','P']);s.chars[uid].squad=sid;}
  s.offices={'capitao:touros-negros':u,'vice-capitao:touros-negros':v};s.squads['touros-negros'].stars=7;s.squads['touros-negros'].merits=50;
  await db.query('UPDATE state SET body=$1 WHERE id=1',[JSON.stringify(s)]);await db.query('SELECT rpg_flow_project($1::jsonb,$2::jsonb)',[JSON.stringify(s),JSON.stringify(D.RANKS.map(r=>r[0]))]);
  let seq=0;async function event(uid,when,summary,delta){await db.query('INSERT INTO character_events(event_id,player_jid,created,summary,changes) VALUES($1,$2,$3,$4,$5)',['fixture-'+(++seq),uid,Date.parse(when)/1000,summary,JSON.stringify(delta)]);}
  await event(u,'2026-11-01T12:59:59Z','/acao',{merits:{before:0,after:99}});
  await event(u,start,'/acao',{merits:{before:0,after:2}});
  await event(u,'2026-11-07T12:00:00Z','/acao',{merits:{before:5,after:11},missions:{before:1,after:3},level:{before:2,after:3}});
  await event(u,'2026-11-06T12:00:00Z','/treinar',{xp:{before:{F:0},after:{F:1}}});
  await event(u,'2026-11-06T13:00:00Z','/validar-saga',{career:{before:{rank:1,arcane:false},after:{rank:2,arcane:true}}});
  await event(u,end,'/acao',{merits:{before:0,after:500}});
  await event(w,'2026-11-03T12:00:00Z','/acao',{merits:{before:0,after:33}});
  await event(w,'2026-11-04T12:00:00Z','/aprovar-esquadrao',{squad:{before:null,after:'rosa-azul'}});
  await event(w,'2026-11-05T12:00:00Z','/acao',{merits:{before:33,after:38}});
  const prepare=async(now)=> (await db.query('SELECT rpg_weekly_prepare($1,$2) AS report',['a@g.us',now])).rows[0].report;
  assert.equal(await prepare('2026-11-08T12:59:59Z'),null);
  const report=await prepare(end);assert.equal(report.squads.length,9);assert.equal(new Date(report.period_start).toISOString(),start);
  const bull=report.squads.find(x=>x.id==='touros-negros'),rose=report.squads.find(x=>x.id==='rosa-azul');
  assert.equal(bull.captain,'Ana');assert.equal(bull.vice,'Bruno');assert.equal(bull.stars,7);assert.equal(bull.weekly_personal_merits,8);assert.equal(rose.weekly_personal_merits,5);
  assert.equal(bull.achievements[0].victories,2);assert.equal(bull.achievements[0].trainings,1);assert.equal(bull.achievements[0].levels,1);assert.equal(bull.achievements[0].promotions,1);assert.equal(bull.achievements[0].arcane,true);
  console.log('OK semana: domingo 10h SP, limites de datas, nomes, estrelas e méritos sem duplicação coletiva');
  // Vitória real do motor e trigger com o mesmo instante da auditoria.
  s.lobby=[u];R.questStart(s,'Q01',2,'legacy-auto');R.board(s.encounter,{[u]:s.chars[u]});s.encounter.enemies[0].hp=1;
  const old=JSON.stringify(s);await db.query('UPDATE state SET body=$1 WHERE id=1',[old]);
  const result=R.handle(s,u,'a@g.us','/acao magia 1',{RULESET_APPROVED:'true',ADMIN_JIDS:u,SHEETS_GROUP_JID:'s@g.us',ADVENTURE_GROUP_JID:'a@g.us'});
  assert.equal(result.state.encounter.outcome,'vitória');
  await db.query('SELECT rpg_flow_commit($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9::jsonb)',[old,JSON.stringify(result.state),'real-victory',u,'a@g.us',result.reply,'mestre',JSON.stringify(result.changes),JSON.stringify(D.RANKS.map(r=>r[0]))]);
  const logs=await db.query('SELECT * FROM weekly_quest_completions');assert.equal(logs.rows.length,1);assert.equal(logs.rows[0].details.title,'Patrulha de Hage');assert.equal(logs.rows[0].details.members[0].name,'Ana');
  assert.deepEqual(await prepare(end),report);console.log('OK semana: contratos capturados e snapshot congelado para repetição segura');
  const messages=weeklyMessages(report);assert.equal(messages.length,10);assert(messages.every(x=>x.body.length<=3900&&!x.body.includes('@s.whatsapp.net')));assert(messages.some(x=>x.body.includes('Capitão: Ana')));assert(messages.some(x=>x.body.includes('Sem feitos registrados')));
  const enqueue=client=>client.query('SELECT rpg_weekly_enqueue($1,$2::jsonb) AS status',[end,JSON.stringify(messages)]);
  const both=await Promise.all([enqueue(db),enqueue(other)]);assert.deepEqual(both.map(x=>x.rows[0].status).sort(),['duplicate','queued']);
  assert.equal(Number((await db.query("SELECT count(*) n FROM outbox WHERE agent='weekly'")).rows[0].n),10);
  assert.equal((await db.query('SELECT next_due FROM weekly_schedule')).rows[0].next_due.toISOString(),'2026-11-15T13:00:00.000Z');
  await db.query(fs.readFileSync(path.join(__dirname,'../bootstrap.sql'),'utf8'));assert.equal(await prepare('2026-11-10T13:00:00Z'),null);
  console.log('OK semana: enfileiramento atômico e único, inclusive concorrência e reinício');
  const late=await prepare('2026-11-24T15:00:00Z');assert.equal(new Date(late.period_end).toISOString(),'2026-11-22T13:00:00.000Z');
  console.log('OK semana: retomada após indisponibilidade produz só o período mais recente');
  const huge=JSON.parse(JSON.stringify(report));huge.squads[0].achievements=Array.from({length:200},(_,i)=>({name:'Personagem '+i,victories:3,merits:6,levels:1,trainings:2,promotions:0,arcane:false,offices:[],quests:[]}));const chunks=weeklyMessages(huge);assert(chunks.length>9);assert(chunks.every(x=>x.body.length<=3900));assert(chunks.some(x=>x.body.includes('Personagem 199')));
  const delivery=new Function('msg',snippets.delivery),job={id:1,jid:'boletim@g.us',body:'boletim',agent:'weekly'},cfg={SHEETS_GROUP_JID:'s@g.us',ADVENTURE_GROUP_JID:'a@g.us',ANNOUNCEMENT_GROUP_JID:'boletim@g.us',EVOLUTION_INSTANCE:'test',EVOLUTION_API_KEY:'test'};assert.equal(delivery({payload:[job],_rpgCfg:cfg})[5].rpgDelivery.job.agent,'weekly');
  console.log('OK semana: mensagens longas preservam todos os feitos e boletim não passa por IA');
  console.log('5 grupos de verificações semanais passaram. Banco real isolado; nenhum envio ao WhatsApp.');
 }finally{await other.end();await db.end();await admin.query('DROP SCHEMA '+schema+' CASCADE');await admin.end();}
}
main().catch(e=>{console.error('FAIL semanal:',e.stack);process.exitCode=1;});
