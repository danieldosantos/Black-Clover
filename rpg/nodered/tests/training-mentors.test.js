const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
let time=Date.parse('2026-11-14T18:00:00Z');const cfg={TIMED_TRAINING_ENABLED:'true',GUIDANCE_ENABLED:'true',RULESET_APPROVED:'true',SHEETS_GROUP_JID:'s',GRIMOIRE_GROUP_JID:'g',ADVENTURE_GROUP_JID:'a',ADMIN_JIDS:'admin'};
const description='volto a treinar minha inteligência tática em combate';
function fixture(R){const s={chars:{u:R.create('Aprendiz','Fogo',['P','I','M'])},lobby:[]};R.ensure(s);return s;}
for(const attribute of ['F','D','V','P','I','M'])for(const seed of [0,.999999]){
 const R=createRules(D,()=>new Date(time),()=>seed),s=fixture(R),r=R.handle(s,'u','s',`/treinar ${attribute} Pratico este atributo com disciplina e atenção durante todo o exercício.`,cfg);assert(r.valid,r.reply);const t=r.state.chars.u.attribute_training,n=D.OFFICIAL_NPCS.entries.find(n=>n.id===t.mentor_id);assert(n.attributes.includes(attribute));assert.equal(n.status,'disponivel');assert.equal(t.mentor_name,n.name);assert.equal(t.mentor_selection,'random');assert(r.reply.includes(t.mentor_name)&&r.reply.includes('Treino confirmado')&&r.reply.includes(t.exercise_plan));assert(t.exercise_plan.length>50);assert.equal(t.ends_at-t.started_at,3600000);assert.equal(r.state.chars.u.xp[attribute],0);
}
let draws=0;const R=createRules(D,()=>new Date(time),()=>{draws++;return .5;}),s=fixture(R);for(const n of Object.values(s.official_npcs.npcs))if(n.id!=='BC_JULIUS')n.status='restrito';let r=R.handle(s,'u','s','/treinar I '+description,cfg);assert(r.valid);assert.equal(r.state.chars.u.attribute_training.mentor_id,'BC_JULIUS');assert(r.reply.includes('Julius Novachrono'));const saved=JSON.parse(JSON.stringify(r.state)),training=JSON.stringify(saved.chars.u.attribute_training),beforeQueries=draws;
r=R.handle(saved,'u','s','/treino',cfg);assert.equal(draws,beforeQueries);assert.equal(JSON.stringify(r.state.chars.u.attribute_training),training);r=R.handle(saved,'u','s','/treinar I '+description,cfg);assert(!r.valid);assert.equal(draws,beforeQueries);assert.equal(JSON.stringify(r.state.chars.u.attribute_training),training);
const restarted=createRules(D,()=>new Date(time),()=>.99);assert(restarted.handle(saved,'u','s','/treino',cfg).reply.includes('Julius Novachrono'));time=saved.chars.u.attribute_training.ends_at;r=restarted.handleMedicalSystem(saved,cfg);assert.equal(r.state.chars.u.xp.I,1);assert.equal(r.notifications.length,1);assert(r.notifications[0].body.includes('Julius Novachrono'));assert.equal(restarted.handleMedicalSystem(r.state,cfg).notifications.length,0);
const explicit=createRules(D,()=>new Date(time),()=>.99),e=fixture(explicit);r=explicit.handle(e,'u','s','/treinar-com BC_JULIUS I | '+description,cfg);assert(r.valid,r.reply);assert.equal(r.state.chars.u.attribute_training.mentor_id,'BC_JULIUS');assert.equal(r.state.chars.u.attribute_training.mentor_selection,'explicit');assert(r.reply.includes('Julius Novachrono'));assert(!r.reply.includes('Valtos'));
const unavailable=fixture(explicit);for(const n of Object.values(unavailable.official_npcs.npcs))n.status='restrito';r=explicit.handle(unavailable,'u','s','/treinar I '+description,cfg);assert(!r.valid);assert(!r.state.chars.u.attribute_training);assert(!r.state.chars.u.training?.[explicit.day()]);
console.log('Mentores: sorteio compatível para F/D/V/P/I/M, disponibilidade atual, confirmação/exercício, persistência, consultas/repetição sem novo sorteio, 1h e XP únicos, mentor explícito e ausência sem cobrança OK.');
{
 const rules=createRules(D,()=>new Date(time),()=>.5);
 const mentors=D.OFFICIAL_NPCS.entries.filter(mentor=>mentor.attributes.length);
 const speeches=new Set();
 for(const mentor of mentors){
  const attribute=mentor.attributes[0];
  const training={id:'TR-1',mentor_id:mentor.id,mentor_name:mentor.name,attribute,ends_at:Date.parse('2026-11-15T13:00:00Z')};
  const before={chars:{u:{attribute_training:{...training,status:'active'}}}};
  const character={name:'Aprendiz',stats:{[attribute]:1},xp:{[attribute]:1}};
  const after={chars:{u:{...character,attribute_training:{...training,status:'completed',xp_awarded:1}}}};
  const [notice]=rules.timedTraining.notifications(before,after,cfg);
  const speech=notice.body.match(/“([^”]+)”/)?.[1];
  assert(speech,mentor.id);
  assert(!speeches.has(speech),mentor.id);
  speeches.add(speech);
  assert(notice.body.includes('+1 XP de treino'));
  assert.equal(rules.timedTraining.notifications(after,after,cfg).length,0);
  after.chars.u.attribute_training.status='interrupted';
  assert(!rules.timedTraining.notifications(before,after,cfg)[0].body.includes(speech));
 }
 console.log('Falas de encerramento distintas e recibos verificados para '+speeches.size+' mentores.');
}
