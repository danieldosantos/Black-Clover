const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
let seed=3;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);const R=createRules(D,()=>new Date('2026-11-07T15:00:00Z'),rand);
function party(level=1,size=2){return Object.fromEntries(Array.from({length:size},(_,i)=>{const c=R.create('Mago'+i,'Fogo',['P','I','M']);c.level=level;return ['u'+i,c];}));}
assert.equal(new Set(D.BESTIARY.map(b=>b.id)).size,251);
for(const level of [1,10,25,50,75,100])for(let i=0;i<30;i++){const p=party(level),e=R.encounter(Object.values(p),'normal',null,2,'defense-d20-v1',1,{enabled:true,biome:i%2?'floresta':'ruinas'});assert.equal(e.bestiary_version,1);assert.equal(e.enemies.length,2);assert(e.enemies.every(n=>n.bestiary_snapshot.min_level<=level&&n.bestiary_snapshot.max_level>=level));assert(e.enemies.every(n=>n.bestiary_id!=='B25'));assert(e.enemies.every(n=>n.hp>0&&n.damage>0&&n.stats.V===0));assert(e.plan.bestiary.base_total_hp>0);assert.equal(e.plan.bestiary.reward_policy.includes('sem XP/ouro extra'),true);}
const p=party(),e=R.encounter(Object.values(p),'normal',null,2,'defense-d20-v1',1,{enabled:true,biome:'rural'});e.members=Object.keys(p);const n=e.enemies[0];delete n.tactic;Object.assign(n,{nonmagical:true,mana:0,attack_kind:'physical',ability:'charge',bestiary_snapshot:D.BESTIARY[0]});R.begin(e,p);assert(!e.outcome);assert(n.hp>0);assert.equal(n.mana,0);
e.positions['e:'+n.id]=2;e.positions['p:u0']=0;let lines=[];assert(R.bestiary.prepare(e,n,'u0',lines));assert(n.prepared);assert(lines[0].includes('150%'));e.positions['p:u0']=-5;assert(R.bestiary.turn(e,n,['u0','u1'],[]).skip);assert(!n.prepared);
e.positions['p:u0']=0;assert(R.bestiary.prepare(e,n,'u0',[]));const burst=R.bestiary.turn(e,n,['u0','u1'],[]);assert.equal(burst.scale,1.5);assert.equal(n.ability_ready,e.round+4);
n.ability='guard';n.ability_ready=0;assert(R.bestiary.turn(e,n,['u0'],[]).skip);assert.equal(R.bestiary.mitigate(n,101),50);R.bestiary.turn(e,n,['u0'],[]);assert.equal(R.bestiary.mitigate(n,101),101);
n.boss=true;n.hp=Math.floor(n.max_hp/2);n.boss_phase=undefined;lines=[];R.bestiary.turn(e,n,['u0'],lines);assert.equal(n.boss_phase,2);assert(lines[0].includes('segunda fase'));
const snapshot=JSON.stringify(e.enemies);p.u0.level=100;assert.equal(JSON.stringify(e.enemies),snapshot);assert(!R.encounter(Object.values(p),'normal').bestiary_version);
assert(R.bestiary.command('/criatura B01').includes('Adaptação'));assert(R.bestiary.command('/bestiario').includes('251 perfis'));
console.log('OK bestiário: 251 fichas, faixas 1–100, habitats, orçamento, mana zero, preparação, evasão, guarda, fase de chefe e valores congelados.');

const training=R.encounter(Object.values(p),'normal',null,2,'defense-d20-v1',1,{enabled:true,training:true,creature_ids:['B25']});assert(training.enemies.every(n=>n.bestiary_id==='B25'));

// Low-level magical beasts have several distinct eligible profiles.
const novice=party(1,3),context={enabled:true,biome:'ruinas',enemy_categories:['besta_magica']};
const first=R.encounter(Object.values(novice),'normal',null,2,'defense-d20-v1',1,context);
assert.equal(new Set(first.plan.bestiary.enemy_ids).size,3);
assert(first.enemies.every(n=>n.bestiary_snapshot.category==='besta_magica'&&n.bestiary_snapshot.min_level===1));
const solo=party(1,1);
const next=R.encounter(Object.values(solo),'normal',null,2,'defense-d20-v1',1,{...context,recent_enemy_ids:[first.enemies[0].bestiary_id]});
assert.notEqual(next.enemies[0].bestiary_id,first.enemies[0].bestiary_id);
