const assert=require('node:assert/strict'),{test}=require('node:test'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
const R=createRules(D,()=>new Date('2026-12-18T15:00:00Z'),()=>.5);
const cfg={RULESET_APPROVED:'true',ADMIN_JIDS:'admin',ANNOUNCEMENT_GROUP_JID:'b@g.us',SHEETS_GROUP_JID:'s@g.us'};
function make(name,level,merits,squad='touros-negros'){
 return Object.assign(R.create(name,'Fogo',['P','I','D']),{level,merits,squad});
}
test('the scheduled check promotes eligible characters once without a mission proof',()=>{
 const state={chars:{a:make('Trevor',11,127),b:make('Raiyami',7,74),c:make('Claus',2,3),d:make('Amon',1,0),e:make('Sem esquadrão',100,999,null),f:make('Falecido',100,999)},lobby:[]};R.ensure(state);
 R.career(state.chars.a).rank=2;R.career(state.chars.b).rank=1;state.chars.f.medical={status:'dead'};
 const result=R.handleMedicalSystem(state,cfg);
 assert.deepEqual(['a','b','c','d','e','f'].map(id=>result.state.chars[id].career?.rank||0),[3,2,1,0,0,0]);
 assert.equal(result.notifications.length,3);assert(result.notifications.every(n=>n.jid===cfg.ANNOUNCEMENT_GROUP_JID));
 assert.equal(result.changes.filter(c=>c.changes.career).length,3);
 const next=R.handleMedicalSystem(result.state,cfg);assert(!next.notifications.some(n=>n.key.startsWith('promotion:')));
});
test('a normal successful action promotes a character and keeps existing career proofs',()=>{
 const state={chars:{u:make('Cavaleiro',6,10)},lobby:[]};R.ensure(state);R.career(state.chars.u).proofs[1]='historical';
 const r=R.handle(state,'u',cfg.SHEETS_GROUP_JID,'/promover',cfg);
 assert(r.valid);assert.equal(r.state.chars.u.career.rank,2);assert.equal(r.state.chars.u.career.proofs[1],'historical');assert.match(r.reply,/promovido/);
 assert.equal(r.state.chars.u.career.promotion_history.length,2);
 assert.equal(r.notifications.length,1);
});
