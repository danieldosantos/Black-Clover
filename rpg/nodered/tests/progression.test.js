const test=require('node:test'),assert=require('node:assert/strict');
const {createProgression}=require('../src/progression'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
const P=createProgression(),R=createRules(D,()=>new Date('2026-12-17T12:00:00Z'),()=>.5),hero=level=>Object.assign(R.create('Teste','Fogo',['D','I','P']),{level});
test('a exigência sempre cresce e respeita a tabela aprovada',()=>{for(let L=2;L<100;L++)assert(P.need(L)>P.need(L-1),String(L));for(const [L,x] of [[1,40],[10,100],[20,270],[50,830],[80,3525],[99,6600]])assert.equal(P.need(L),x);let sum=0;for(let L=1;L<100;L++)sum+=P.need(L);assert.equal(sum,177345);});
test('missão abaixo do nível rende menos e o Q16 deixa de levar ao nível 100',()=>{assert.deepEqual([50,51,60,61,70,71,91].map(level=>P.value({level},100,40)),[250,150,150,75,75,25,25]);assert.equal(P.value({level:30},100,40),250);assert.equal(P.value({level:100},100,40),0);assert.equal(P.value({level:50},0,40),0);});
test('bônus de grupo conta só companheiros que terminaram, até 20%',()=>{
 const s={chars:Object.fromEntries('abcdefg'.split('').map(u=>[u,hero(40)])),quest_runs:{q:{rewards:D.QUESTS.Q16}}},ctx=(members,escaped=[])=>R.rewardContext({quest_run:'q',difficulty:'dificil',members,escaped},s),v=c=>R.experienceValue(s.chars.a,c.xp_percent,c.xp_minimum,c.xp_companions);
 assert.equal(v(ctx(['a'])),250);assert.equal(v(ctx(['a','b','c'])),275);assert.equal(v(ctx(['a','b','c'],['c'])),265);assert.equal(v(ctx('abcdefg'.split(''))),300);s.chars.b.medical={status:'dead'};assert.equal(v(ctx(['a','b'])),250);
 assert.equal(R.rewardContext({dungeon_run:'d',dungeon_tier:1,members:['a','c']},s).xp_companions,0);
});
test('fichas antigas mantêm nível e porcentagem, uma única vez',()=>{
 const s={chars:{a:{level:91,mission_xp:62},b:{level:1,mission_xp:0},c:{level:100,mission_xp:5}}},copy=JSON.stringify(s),out=P.migrate(s);
 assert.equal(JSON.stringify(s),copy);assert.equal(out.chars.a.level,91);assert.equal(out.chars.a.mission_xp,Math.floor(62/273*P.need(91)));assert.equal(out.chars.c.mission_xp,0);assert.equal(P.migrate(out),out);
 const old=hero(50);delete old.xp_curve;old.mission_xp=75;R.reward(old,'normal',1);assert.equal(old.level,50);assert.equal(old.mission_xp,416);
});
