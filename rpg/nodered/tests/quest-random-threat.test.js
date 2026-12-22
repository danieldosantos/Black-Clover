const assert=require('node:assert/strict'),{test}=require('node:test');
const {createRules}=require('../src/rules'),D=require('../src/catalog.json');
let seed=17;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const R=createRules(D,()=>new Date('2026-12-18T12:00:00Z'),random);
test('ordinary missions hide opponents until start and successive editions avoid the preceding category',()=>{
 const c=R.create('Trevor','Fogo',['P','I','D']),s={chars:{u:c},lobby:['u']};R.ensure(s);c.squad='touros-negros';c.level=8;
 const categories=[],histories=[];
 for(let i=0;i<7;i++){
  const q=R.questBoard.current(s,'Q05'),other=R.questBoard.current(s,'Q05');
  assert.deepEqual(q,other);assert(q.random_threat);assert(!q.enemy_categories);assert.match(q.objective,/identidade dos adversários será revelada/);
  assert(!R.questBoard.details(s,q,'u').includes('Construtos descontrolados'));
  const e=R.questStart(s,q.id,2,'defense-d20-v1',1,{enabled:true});
  const run=s.quest_runs[e.quest_run],category=run.rewards.enemy_categories[0];
  assert(e.enemies.every(n=>n.bestiary_snapshot.category===category));assert.match(e.objective,/Ameaça identificada:/);
  categories.push(category);e.outcome='vitória';R.questFinish(s);histories.push({id:run.quest_id,rewards:JSON.stringify(run.rewards)});s.encounter=null;s.lobby=['u'];
 }
 assert(categories.every((category,i)=>i===0||category!==categories[i-1]));assert(new Set(categories).size>=2);
 for(const h of histories)assert.equal(JSON.stringify(R.questBoard.resolve(s,h.id)),h.rewards);
});
test('story objectives and directed demon hunts retain their definitions',()=>{
 const s={chars:{},quest_runs:{},squads:{}};
 for(const id of ['O01','O02','O03','Q23','Q27'])assert(!R.questBoard.current(s,id).random_threat);
 assert.deepEqual(R.questBoard.combatTheme(R.questBoard.current(s,'Q23')),['demonio_inferior']);
});
