const assert=require('node:assert/strict');
const {createRules}=require('../src/rules');
const D=require('../src/catalog.json');
let roll=.5;
const R=createRules(D,()=>new Date('2026-12-06T13:00:00Z'),()=>roll);
const c=R.create('Trevor','Fogo',['P','I','M']);
for(const [tier,draw,expected] of [
 [1,.249,'incomum'],[1,.25,null],
 [2,.299,'incomum'],[2,.30,'raro'],[2,.38,null],
 [3,.299,'incomum'],[3,.30,'raro'],[3,.45,'lendario'],[3,.48,null],
]){
 roll=draw;
 const drop=R.items.rollJewel(c,tier);
 assert.equal(drop?R.items.byId(drop.item_id).rarity:null,expected);
}
const s={chars:{u:c},lobby:[]};
R.ensure(s);
const cfg={RULESET_APPROVED:'true',SHEETS_GROUP_JID:'s'};
const baseMana=c.max_mana;
const find=a=>D.ITEMS.find(i=>i.slot==='jewel'&&i.rarity==='incomum'&&i.attributes[a]===1);
const stats={...c.stats};
for(const a of D.ATTRS){
 const i=find(a);c.inventory[i.id]=1;
 R.items.command(s,'u','s','/equipar '+i.id,cfg);
 assert.equal(R.items.stat(c,a),stats[a]+1);
 assert.equal(Object.keys(c.equipment).length,1);
 assert.deepEqual(c.stats,stats);
 assert.equal(c.max_mana,baseMana+(a==='M'?100:0));
 assert.match(R.sheet(c),/\+1 joia/);
}
R.items.command(s,'u','s','/desequipar joia',cfg);
assert.deepEqual(c.stats,stats);assert.equal(c.max_mana,baseMana);assert.equal(c.equipment.jewel,undefined);
const attack=R.defenses(c).magic_attack;
const p=find('P');R.items.command(s,'u','s','/equipar '+p.id,cfg);
assert.equal(R.defenses(c).magic_attack,attack+1);
roll=.46;
const e=R.encounter([c],'normal',null,2);
e.members=['u'];e.dungeon_run='TEST';e.outcome='vitória';
s.dungeons={encounter:e,runs:{TEST:{id:'TEST',tier:3,status:'active',members:['u'],squads:{},rewards:{xp:1,coins:1,merits:1,treasure:'M01',rarity:'comum'}}}};
const reply=R.dungeon.finish(s);
assert.match(reply,/lendario/);
assert.equal(R.items.byId(s.dungeons.runs.TEST.jewel_loot.u.item_id).rarity,'lendario');
assert.equal(R.dungeon.finish(s),'');
console.log('Joias de masmorra: chances, seis atributos, espaço único, mana, drop final e idempotência OK.');
