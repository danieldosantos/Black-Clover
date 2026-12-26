const assert=require('node:assert/strict');
const {test}=require('node:test');
const {createRules}=require('../src/rules');
const D=require('../src/catalog.json');
let date=new Date('2026-12-17T12:00:00Z');
const R=createRules(D,()=>date,()=>.5);
const character=level=>Object.assign(R.create('Teste','Fogo',['D','I','P']),{level});
const total=c=>Array.from({length:c.level-1},(_,i)=>R.xpNeed(i+1)).reduce((a,b)=>a+b,0)+(c.mission_xp||0);
const r5=n=>Math.round(n/5)*5,base=n=>50+5*n;
const quest=q=>({e:{quest_run:'q',difficulty:q.difficulty,phase:q.objective_kind?'objective':'combat'},s:{quest_runs:{q:{rewards:q}}}});

test('missions pay by their minimum level; dungeons follow the personal level',()=>{
 const cases=[
  [quest(D.QUESTS.R09),60,40],
  [quest({...D.QUESTS.Q01,id:'Q01-N000002',template_id:'Q01',repeatable:true}),70,1],
  [quest(D.QUESTS.Q16),100,40],
  ...[1,2,3].map(tier=>[{e:{dungeon_run:'d',dungeon_tier:tier},s:{}},100+50*tier]),
  [{e:{dungeon_run:'d',dungeon_tier:1,demonic_dungeon:{difficulty:4}},s:{}},300]
 ];
 const gap=d=>d<=10?1:d<=20?.6:d<=30?.3:.1;
 for(const [{e,s},percent,minimum]of cases){
  const context=R.rewardContext(e,s);
  assert.equal(context.xp_percent,percent);
  for(const level of [10,50,90]){
   const c=character(level),before=total(c);
   R.reward(c,'normal',1,null,context);
   assert.equal(total(c)-before,r5(base(minimum||level)*percent/100*(minimum?gap(level-minimum):1)));
  }
 }
});

test('surplus XP carries over, partial objectives award half, and level 100 remains the cap',()=>{
 const {e,s}=quest(D.QUESTS.O01),c=character(10);c.mission_xp=80;
 R.reward(c,'normal',2,null,R.rewardContext(e,s));
 assert.equal(c.level,11);assert.equal(c.mission_xp,20);
 const partial=character(10);
 R.reward(partial,'normal',1,null,{...R.rewardContext(e,s),partial:true});
 assert.equal(partial.mission_xp,20);
 const maximum=character(99);maximum.mission_xp=6595;
 R.reward(maximum,'normal',1,null,R.rewardContext({dungeon_run:'d',dungeon_tier:3},{}));
 assert.equal(maximum.level,100);assert.equal(maximum.mission_xp,0);
});

test('weekend multiplier applies once and missions without XP stay at zero',()=>{
 date=new Date('2026-12-19T12:00:00Z');
 const c=character(10),before=total(c),{e,s}=quest(D.QUESTS.R01);
 R.reward(c,'normal',1,null,R.rewardContext(e,s));assert.equal(total(c)-before,70);
 assert.equal(R.rewardContext(quest(D.QUESTS.Q27).e,quest(D.QUESTS.Q27).s).xp_percent,0);
 assert.equal(R.rewardContext({festival_run:'event',difficulty:'normal'},{}).xp_percent,70);
 assert.equal(R.rewardContext({festival_run:'event',difficulty:'dificil'},{}).xp_percent,100);
 date=new Date('2026-12-17T12:00:00Z');
});

test('finishing a normal dungeon grants each surviving member their personal XP once',()=>{
 const chars={u:character(10),v:character(20)},s={chars,lobby:[]};R.ensure(s);
 const e=R.encounter(Object.values(chars),'normal');Object.assign(e,{members:['u','v'],dungeon_run:'D',dungeon_tier:1,outcome:'vitória'});
 s.dungeons={encounter:e,runs:{D:{id:'D',tier:1,status:'active',members:['u','v'],squads:{},rewards:{xp:1,coins:0,merits:0,treasure:'Teste',rarity:'comum'},awards:{}}}};
 const before=Object.fromEntries(Object.entries(chars).map(([id,c])=>[id,total(c)]));
 R.dungeon.finish(s);
 assert.equal(total(chars.u)-before.u,150);assert.equal(total(chars.v)-before.v,225);
 const stable=JSON.stringify(s);R.dungeon.finish(s);assert.equal(JSON.stringify(s),stable);
});

test('level advancement restores current HP and mana, including milestone growth, only once',()=>{
 const c=character(9);c.hp=150;c.mana=0;c.mission_xp=R.xpNeed(9)-1;
 const text=R.reward(c,'normal',1);assert.equal(c.level,10);assert.equal(c.hp,c.max_hp);assert.equal(c.mana,c.max_mana);assert.match(text,/HP e mana restaurados/);
 c.hp=100;c.mana=30;R.reward(c,'normal',1);assert.equal(c.hp,100);assert.equal(c.mana,30);
 R.reward(c,'normal',700);assert(c.level>11);assert.equal(c.hp,c.max_hp);assert.equal(c.mana,c.max_mana);
 const max=character(99);max.hp=1;max.mana=0;max.mission_xp=R.xpNeed(99)-1;R.reward(max,'normal',1);assert.equal(max.level,100);assert.equal(max.hp,max.max_hp);assert.equal(max.mana,max.max_mana);
 max.hp=123;max.mana=0;R.reward(max,'normal',999);assert.equal(max.hp,123);assert.equal(max.mana,0);
});
test('level recovery respects effective HP maximum and clinical admission',()=>{
 const c=character(10);c.exhaustion={level:4};c.hp=1;c.mana=0;c.mission_xp=R.xpNeed(10)-1;R.reward(c,'normal',1);assert.equal(c.hp,Math.floor(c.max_hp/2));assert.equal(c.mana,c.max_mana);
 const patient=character(10);patient.medical={status:'hospitalized',release_at:date.getTime()+3600000};patient.hp=0;patient.mana=0;patient.mission_xp=R.xpNeed(10)-1;
 R.reward(patient,'normal',1);assert.equal(patient.level,11);assert.equal(patient.hp,0);assert.equal(patient.medical.status,'hospitalized');
});
