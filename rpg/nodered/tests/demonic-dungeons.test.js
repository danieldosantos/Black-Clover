const assert=require('node:assert/strict');
const D=require('../src/catalog.json');
const {createRules}=require('../src/rules');
let now=Date.parse('2026-12-06T16:00:00Z'),roll=.45;
const R=createRules(D,()=>new Date(now),()=>roll);
const cfg={RULESET_APPROVED:'true',DUNGEON_ENABLED:'true',SEND_ENABLED:'true',ADMIN_JIDS:'admin',SHEETS_GROUP_JID:'s',DUNGEON_GROUP_JID:'d',ADVENTURE_GROUP_JID:'a',DEVIL_CONTRACTS_ENABLED:'true',MAGIC_SPECIALIZATIONS_ENABLED:'true'};
let s={chars:{},lobby:[]};
R.ensure(s);
for(const uid of ['u','v']){
 const c=R.create('Pessoa '+uid,'Fogo',['D','I','P']);
 R.specializations.init(c);c.specialization='destruicao';s.chars[uid]=c;
}
function send(text,u='u',meta={}){
 const result=R.handle(s,u,'d',text,cfg,[],meta);s=result.state;
 return result;
}
assert.match(send('/criar-masmorra demoniaca','admin',{event:'portal-test'}).reply,/Enfermaria/);
assert(!send('/start','u',{delivery:{sent:1,sent_at:new Date(now).toISOString()}}).valid);
assert(send('/start aceitar','u',{delivery:{sent:1,sent_at:new Date(now).toISOString()}}).valid);
assert(send('/start aceitar','v').valid);
now+=300000;
s=R.handleSystem(s,cfg,'clock').state;
const run=s.dungeons.runs[s.dungeons.encounter.dungeon_run];
assert(s.dungeons.encounter.demonic_dungeon);
assert(run.rewards.xp>=4*D.DUNGEONS.tiers[0].min_xp);
assert(s.dungeons.encounter.dungeon_waves.every(x=>x.enemies.every(n=>n.devil_id)));
const c=s.chars.u;
const encounter=s.dungeons.encounter;
const hpBefore=c.hp;
c.hp=0;
const medical=R.medical.hit(encounter,c,{target:'u',kind:'mágico',intent:'letal'},hpBefore,hpBefore+c.max_hp+1);
assert.match(medical,/enfermaria/);
const loss=R.dungeon.captureDemonic(s,s.dungeons.encounter);
assert.match(loss,/cópia demoníaca/);
assert.equal(R.dungeon.captureDemonic(s,s.dungeons.encounter),'');
assert.equal(s.chars.u,c);
assert.equal(c.medical.status,'hospitalized');
assert(encounter.medical_removed.includes('u'));
assert(!s.demonic_retirements?.u);
const record=Object.values(s.demonic_vessels)[0];
assert(record.devil_id);
assert.equal(record.sheet.specialization,'destruicao');
assert.equal(Object.values(s.demonic_vessels)[0].sheet.name,'Pessoa u');
const demon=s.dungeons.encounter;
demon.dungeon_room=3;demon.dungeon_rooms_cleared=[1,2];demon.enemies.forEach(n=>n.hp=0);demon.outcome='vitória';
roll=.65;
const done=R.dungeon.finish(s);
assert.match(done,/Relíquia vinculada/);
assert(!s.chars.u.devil_relics);
assert.equal(s.dungeons.runs[demon.dungeon_run].demonic_relic.tier,4);
assert.equal(R.dungeon.finish(s),'');
assert.match(R.medical.discharge(s,'u'),/Alta administrativa/);
assert.equal(s.chars.u.hp,s.chars.u.max_hp);
assert.equal(s.chars.u.name,'Pessoa u');
assert(send('/criar-masmorra demoniaca','admin',{event:'portal-two'}).valid);
assert(send('/start aceitar','v',{delivery:{sent:1,sent_at:new Date(now).toISOString()}}).valid);
now+=300000;s=R.handleSystem(s,cfg,'clock-2').state;
const vessel=s.dungeons.encounter.dungeon_waves[2].enemies.find(x=>x.vessel_id);
assert(vessel.character_techniques.some(x=>x.id==='G01'));
assert.equal(vessel.demonic_techniques.length,2);
console.log('Masmorra demoníaca: aceite, dificuldade, internação e ficha preservada, receptáculo, baú e repetição segura OK.');
{
 const encounter=s.dungeons.encounter,ch=s.chars.v;
 encounter.enemies=[vessel];encounter.members=['v'];encounter.phase='combat';encounter.order=['e:'+vessel.id,'p:v'];encounter.cursor=0;
 encounter.positions={'p:v':2,['e:'+vessel.id]:0};encounter.reactions={};encounter.defended=[];
 encounter.av={'p:v':{D:{left:0},I:{left:0}}};
 ch.hp=ch.max_hp=10000;roll=.97;
 const own=R.tactics.enemyTechnique(encounter,s.chars,vessel,['v'],false);
 assert(own?.text.includes('G01'),own?.text);
 vessel.vessel_cast_index=vessel.character_techniques.length+vessel.demonic_techniques.findIndex(t=>t.program.some(x=>x.op==='attack'));
 const demonic=R.tactics.enemyTechnique(encounter,s.chars,vessel,['v'],false);
 assert(demonic?.text.includes('D01')||demonic?.text.includes('D02'),demonic?.text);
 assert(encounter.attack_log.some(r=>r.devil_technique_name));
 assert(ch.hp<ch.max_hp);
}
{
 const {createDemonicDungeons}=require('../src/demonic-dungeons');
 const demonic=createDemonicDungeons(R,D,()=>new Date(now),()=>roll);
 for(const [ticket,tier] of [[.34,1],[.35,2],[.55,3],[.65,4],[.70,0]]){
  roll=ticket;
  const run={id:'loot-'+tier,eligible_members:['u','v']};
  const players={chars:{u:R.create('Participante A','Fogo',['D','I','P']),v:R.create('Participante B','Fogo',['D','I','P'])}};
  assert.doesNotThrow(()=>demonic.bonus(players,run));
  assert.equal(run.demonic_relic.tier,tier);
  const total=Object.values(players.chars).flatMap(c=>Object.values(c.devil_relics||{})).reduce((n,r)=>n+r.count,0);
  assert.equal(total,tier?1:0);
 }
}
{
 const e=s.dungeons.encounter;
 const n=e.enemies.find(x=>x.vessel_id);
 assert(n.vessel_voice.introduction.includes('Pessoa u'));
 assert(n.vessel_spoken.remembered&&n.vessel_spoken.possessed);
 e.phase='approach';e.approach={policy:{enemy_hidden:true},seen:[]};
 const snapshot=()=>JSON.parse(JSON.stringify(s));
 const show=()=>R.combatNarration.decorate(snapshot(),{state:s,reply:'Registro',valid:true},'d',cfg).reply;
 assert(!show().includes('O receptáculo se revela'));
 e.approach.seen.push(n.id);
 assert(show().includes(n.vessel_voice.introduction));
 assert(!show().includes('O receptáculo se revela'));
}
