const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{Client}=require('/data/node_modules/pg');
const {arcPreviewRequest}=require('../dashboard/arc-previews-read'),{buildArcPreviews}=require('../dashboard/arc-previews');
async function main(){
 const db=new Client({connectionString:process.env.DATABASE_URL});await db.connect();
 try{await db.query('BEGIN');const schema='test_arc_preview_'+Date.now();await db.query('CREATE SCHEMA '+schema);await db.query('SET LOCAL search_path TO '+schema);
 await db.query('CREATE TABLE state(id int primary key,body text);CREATE TABLE campaign_events(id bigserial,event_id text,session_id text,group_jid text,actor text,kind text,input text,body text,created_at timestamptz default now());CREATE TABLE outbox(id int);CREATE TABLE characters(player_jid text primary key);CREATE TABLE character_events(id bigserial,player_jid text,created bigint,summary text,changes text)');
 await db.query(fs.readFileSync(path.join(__dirname,'../src/admin-arc-analyses.sql'),'utf8'));
 const evidenceSql=fs.readFileSync(path.join(__dirname,'../src/awakening-generation.sql'),'utf8').split('CREATE OR REPLACE FUNCTION rpg_awakening_tick')[0];await db.query(evidenceSql);
 const s={chars:{u:{name:'Ana',level:12,history:'Uma aprendiz.'},v:{name:'Beto',level:4}},quest_runs:{R1:{status:'completed',eligible_members:['u'],rewards:{}},R2:{status:'completed',eligible_members:['u'],rewards:{}},R3:{status:'completed',eligible_members:['u'],rewards:{}},Rprivate:{status:'completed',eligible_members:['u'],rewards:{personal_awakening:{level:30}}}},dungeons:{runs:{}}};
 await db.query('INSERT INTO state VALUES(1,$1)',[JSON.stringify(s)]);
 const rows=[['EV1','a:R1','a','u','mechanical','/proteger'],['EV2','a:R2','a','u','mechanical','/acao defender'],['EV3','a:R3','a','u','player_intent','/cena Eu guardo o caminho.'],['EVongoing','d:active','d','u','mechanical','/explorar'],['EVprivate','a:Rprivate','a','u','mechanical','/proteger'],['EVshop','shop:market','shop','u','player_intent','/cena Eu compro.'],['EVv','a:active','a','v','mechanical','/investigar']];
 for(const r of rows)await db.query('INSERT INTO campaign_events(event_id,session_id,group_jid,actor,kind,input,body) VALUES($1,$2,$3,$4,$5,$6,$7)',[...r,'Registro confirmado.']);
 const prepared=arcPreviewRequest({req:{rpgAdmin:{username:'admin'}}},{ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d'}),result=buildArcPreviews((await db.query(prepared.query,prepared.params)).rows);
 const u=result.players.find(p=>p.uid==='u'),v=result.players.find(p=>p.uid==='v');assert.equal(u.eligible_sessions,3);assert.equal(u.recorded_events,4);assert(u.preview.evidence.some(e=>e.id==='EVongoing'&&!e.eligible));assert(!u.preview.evidence.some(e=>['EVprivate','EVshop','EVv'].includes(e.id)));assert.equal(v.recorded_events,1);assert.deepEqual(v.preview.evidence.map(e=>e.id),['EVv']);
 assert.equal((await db.query('SELECT body FROM state WHERE id=1')).rows[0].body,JSON.stringify(s));assert.equal((await db.query('SELECT count(*)::int n FROM outbox')).rows[0].n,0);
 console.log('OK SQL: históricos próprios, sessões concluídas e em andamento separadas, exclusão de despertares/mercado, sem mutação da campanha ou fila.');
 }finally{await db.query('ROLLBACK');await db.end();}}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
