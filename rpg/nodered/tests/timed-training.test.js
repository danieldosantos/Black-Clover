const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');let now=new Date('2026-11-09T15:00:00Z');const R=createRules(D,()=>now,()=>.5),cfg={TIMED_TRAINING_ENABLED:'true',GUIDANCE_ENABLED:'true',RULESET_APPROVED:'true',MEDICAL_ENABLED:'true',ADMIN_JIDS:'admin',SHEETS_GROUP_JID:'s',GRIMOIRE_GROUP_JID:'g',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',SHOP_GROUP_JID:'m',CHURCH_GROUP_JID:'c'};let s={chars:{u:R.create('Trevor','Fogo',['P','I','M'])},lobby:[],encounter:null};const text='/treinar P Pratico minhas chamas contra alvos resistentes mantendo controle e concentração.';function send(t,g='s',u='u'){const r=R.handle(s,u,g,t,cfg);s=r.state;return r;}
assert(!send('/treinar P curto').valid);assert(!s.chars.u.attribute_training);let r=send(text);assert(r.valid);assert.equal(s.chars.u.xp.P,0);assert.equal(s.chars.u.training['2026-11-09'],1);const ends=s.chars.u.attribute_training.ends_at;assert.equal(ends-now.getTime(),3600000);assert(!send(text).valid);for(const g of ['g','a','d','m','c'])assert(send('/perfil',g).reply.includes('está treinando'));assert(send('/perfil').reply.includes('Atividade atual: treino'));assert(send('/treino').reply.includes('Término:'));assert(!send('/entrar','a').valid);assert(!send('/descansar').valid);
s.lobby=['u'];assert(!send('/iniciar normal','a','admin').valid);s.lobby=[];now=new Date(ends-1);r=R.handleMedicalSystem(s,cfg);s=r.state;assert.equal(s.chars.u.xp.P,0);assert.equal(r.notifications.length,0);
now=new Date(ends);const saved=JSON.parse(JSON.stringify(s));const restarted=createRules(D,()=>now,()=>.5);r=restarted.handleMedicalSystem(saved,cfg);s=r.state;assert.equal(s.chars.u.xp.P,1);assert.equal(s.chars.u.attribute_training.status,'completed');assert.equal(r.notifications.length,1);assert(r.notifications[0].body.includes('Treino concluído'));r=restarted.handleMedicalSystem(s,cfg);assert.equal(r.notifications.length,0);assert.equal(r.state.chars.u.xp.P,1);
r=send(text);assert(r.valid);now=new Date(s.chars.u.attribute_training.ends_at);r=send('/perfil','g');assert(r.valid);assert.equal(s.chars.u.xp.P,2);assert.equal(r.notifications.length,1);assert(!send(text).valid);
now=new Date('2026-11-10T02:30:00Z');r=send(text);assert(!r.valid);now=new Date('2026-11-10T03:30:00Z');r=send(text);assert(r.valid);now=new Date(s.chars.u.attribute_training.ends_at);r=send(text);assert(r.valid);assert.equal(r.notifications.length,1);assert.equal(s.chars.u.xp.P,3);assert.equal(s.chars.u.training['2026-11-10'],2);
const c=R.create('Mana','Fogo',['P','I','M']);c.xp.M=4;s={chars:{u:c},lobby:[],encounter:null};assert(send('/treinar M Pratico o fluxo da reserva de mana durante exercícios contínuos de concentração.').valid);assert.equal(c.max_mana,950);now=new Date(s.chars.u.attribute_training.ends_at);r=R.handleMedicalSystem(s,cfg);assert.equal(r.state.chars.u.stats.M,2);assert.equal(r.state.chars.u.max_mana,1050);assert.equal(r.state.chars.u.mana,1050);
console.log('OK treino de uma hora: XP adiado, bloqueio entre canais, consultas em Fichas, limite diário, virada de dia, reinício, notificação única, segundo treino e evolução de Mana.');
for(const [start,expected] of [
 ['2026-12-11T03:00:00Z',true],
 ['2026-12-13T23:55:00-03:00',true],
 ['2026-12-14T03:00:00Z',false],
 ['2026-04-21T12:00:00-03:00',true],
 ['2026-06-04T12:00:00-03:00',false]
]){
 const at=new Date(start),rules=createRules(D,()=>at,()=>.5);
 const c=rules.create('Treino','Fogo',['P','I','M']);
 c.training={[rules.day()]:2};
 const state={chars:{u:c},lobby:[]};rules.ensure(state);
 for(const command of ['/treinar V Testo a resistência mantendo a guarda durante todas as repetições.', '/treinar-com BC_MEREOLEONA V | Testo a resistência mantendo a guarda durante todas as repetições.']){
  const r=rules.handle(state,'u',cfg.SHEETS_GROUP_JID,command,cfg);
  assert.equal(r.valid,expected,r.reply);
  if(expected)assert.equal(r.state.chars.u.attribute_training.ends_at-at,3600000);
 }
}

// A next mentor session must settle the previous one even if the timer has not run.
{
 let at=new Date('2026-12-20T12:00:00Z');
 const rules=createRules(D,()=>at,()=>.5);
 let state={chars:{u:rules.create('Treino','Fogo',['P','I','M'])},lobby:[]};
 rules.ensure(state);
 const command='/treinar-com BC_MEREOLEONA V | Testo a resistência mantendo a guarda durante todas as repetições.';
 let r=rules.handle(state,'u','s',command,cfg);
 assert(r.valid,r.reply);
 state=r.state;
 const first=state.chars.u.attribute_training;
 at=new Date(first.ends_at);
 r=rules.handle(state,'u','s',command,cfg);
 assert(r.valid,r.reply);
 assert.equal(r.state.chars.u.xp.V,1);
 assert.equal(r.state.chars.u.attribute_training.id,'TR-2');
 assert.deepEqual(r.notifications.map(n=>n.key),['training:u:TR-1:finished']);
 assert.equal(rules.handleMedicalSystem(r.state,cfg).notifications.length,0);
 state=r.state;
 at=new Date(state.chars.u.attribute_training.ends_at);
 r=rules.handle(state,'u','s','/treinar-com BC_MEREOLEONA V | curto',cfg);
 assert.equal(r.valid,false);
 assert.equal(r.state.chars.u.xp.V,2);
 assert.equal(r.state.chars.u.attribute_training.status,'completed');
 assert.deepEqual(r.notifications.map(n=>n.key),['training:u:TR-2:finished']);
}
