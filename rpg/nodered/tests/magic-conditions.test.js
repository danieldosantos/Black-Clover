const assert=require('node:assert/strict');
const {createRules}=require('../src/rules'),D=require('../src/catalog.json');
let dice=[];const random=()=>dice.length?dice.shift():.99;
const R=createRules(D,()=>new Date('2026-11-14T15:00Z'),random);
const cfg={RULESET_APPROVED:'true',SHEETS_GROUP_JID:'s',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',ARENA_GROUP_JID:'r',ARENA_ENABLED:'true',ADMIN_JIDS:'u'};
function fixture(element){const c=R.create('Akira',element,['P','I','D']),s={chars:{u:c},lobby:[]};R.ensure(s);const e=R.encounter([c],'normal',null,2,'defense-d20-v1');e.magic_effects_version=1;e.members=['u'];R.begin(e,s.chars);e.order=['p:u',...e.enemies.map(n=>'e:'+n.id)];e.cursor=0;e.pending=null;e.turn_action=false;e.positions['p:u']=0;for(const n of e.enemies){n.hp=n.max_hp=5000;n.stats.V=0;n.stats.D=0;n.stats.I=0;n.stats.P=0;e.av['e:'+n.id].D.left=e.av['e:'+n.id].I.left=0;}s.encounter=e;return s;}
for(const [element,type]of [['Fogo','combustao'],['Gelo','movimento_reduzido'],['Plantas','movimento_reduzido'],['Luz','marca'],['Raio','marca']]){
 for(const dungeon of [false,true]){let s=fixture(element);if(dungeon){s.dungeons={encounter:s.encounter};s.encounter=null;}dice=[.99,0];const r=R.handle(s,'u',dungeon?'d':'a','/acao magia-basica 1',cfg);assert(r.valid,r.reply);const e=dungeon?r.state.dungeons.encounter:r.state.encounter;assert(e.magic_conditions?.['e:1']?.[type],element);const n=e.enemies[0],roll=e.attack_log.at(-1);const before=JSON.stringify(e.magic_conditions);R.conditions.after(e,roll,r.state.chars.u,n);assert.equal(JSON.stringify(e.magic_conditions),before);const restored=JSON.parse(JSON.stringify(e));assert(restored.magic_conditions['e:1'][type]);}
}
let s=fixture('Fogo');dice=[.99,.99];let r=R.handle(s,'u','a','/acao magia 1',cfg);assert(!r.state.encounter.magic_conditions?.['e:1']);
// Miss and fully absorbed damage cannot apply conditions.
const actor=s.chars.u,target=s.encounter.enemies[0],e={round:1,cursor:0};
for(const roll of [{success:false,damage:100},{success:true,damage:0}]){R.conditions.after(e,{...roll,kind:'magic',actor_token:'p:u',target_token:'e:1'},actor,target);assert(!e.magic_conditions);}
e.magic_conditions={'p:u':{combustao:{remaining:2,source:'e:1'}}};actor.hp=30;
R.conditions.start(e,'p:u',actor);assert.equal(actor.hp,5);R.conditions.start(e,'p:u',actor);assert.equal(actor.hp,5);e.round++;R.conditions.start(e,'p:u',actor);assert.equal(actor.hp,1);assert(!e.magic_conditions['p:u'].combustao);
e.pending={};e.magic_conditions['p:u'].combustao={remaining:2};e.round++;R.conditions.start(e,'p:u',actor);assert.equal(e.magic_conditions['p:u'].combustao.remaining,2);e.pending=null;
R.conditions.clear(e,'p:u');assert(!e.magic_conditions['p:u']);
// Marca is restricted to the author and consumed exactly once.
e.magic_conditions={'e:1':{marca:{remaining:2,source:'p:u'},movimento_reduzido:{remaining:2}}};assert.equal(R.conditions.accuracy(e,'p:v','e:1'),0);assert.equal(R.conditions.accuracy(e,'p:u','e:1'),1);assert.equal(R.conditions.accuracy(e,'p:u','e:1'),0);assert.equal(R.conditions.stride(e,'e:1'),-2);
// Arena: no condition before the pending reaction is resolved.
s={chars:{u:R.create('Akira','Fogo',['P','I','D']),v:R.create('Breno','Terra',['P','I','D'])},lobby:[]};R.ensure(s);s.chars.u.coins=25;
function send(text,u){const r=R.handle(s,u,'r',text,cfg);assert(r.valid,r.reply);s=r.state;return r;}
send('/desafiar Breno','u');send('/aceitar-duelo '+Object.keys(s.arena.requests)[0],'v');let arena=s.arena.encounter;arena.magic_effects_version=1;let u=R.current(arena).slice(2),v=arena.members.find(x=>x!==u);s.chars[u].element='Fogo';s.chars[v].hp=s.chars[v].max_hp=5000;
dice=[.99];send('/acao magia 1',u);assert(s.arena.encounter.pending);assert(!s.arena.encounter.magic_conditions);dice=[0];send('/reagir aceitar',v);assert(s.arena.encounter.magic_conditions['p:'+v].combustao);send('/fim',u);const hp=s.chars[v].hp;send('/acao limpar',v);assert(!s.arena.encounter.magic_conditions['p:'+v]);assert.equal(s.chars[v].hp,hp);
console.log('OK condições: Aventuras, Masmorras, Arena, reação, resistência, dano zero, persistência, deduplicação, expiração, remoção, marcas e limite não letal.');
