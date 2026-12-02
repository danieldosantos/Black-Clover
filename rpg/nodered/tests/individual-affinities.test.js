// Compatibilidade: as 104 afinidades individuais v2 permanecem em encontros anteriores às naturezas v1.
const assert=require('node:assert/strict'),D=require('../src/catalog.json'),{createRules}=require('../src/rules');
let randomValue=0;const R=createRules(D,()=>new Date('2026-11-22T12:00Z'),()=>randomValue);
const cfg={ADMIN_JIDS:'admin',RULESET_APPROVED:'true',SHEETS_GROUP_JID:'s',GRIMOIRE_GROUP_JID:'g',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',ARENA_GROUP_JID:'r',ARENA_ENABLED:'true'};
function fixture(element='Fogo'){
 const s={chars:{u:R.create('Heroi',D.ELEMENTS.includes(element)?element:'Fogo',['P','I','D']),v:R.create('Aliada','Água',['P','I','D'])},lobby:[]};R.ensure(s);s.chars.u.element=element;
 for(const c of Object.values(s.chars)){c.level=35;c.stats={F:3,D:3,I:3,P:3,V:3,M:3};c.hp=1200;c.max_hp=3000;c.mana=1500;c.max_mana=3000;}
 const e=s.encounter=R.encounter(Object.values(s.chars),'normal');delete e.nature_affinity_version;delete e.nature_catalog;delete e.nature;e.members=['u','v'];e.enemies.forEach(n=>{n.hp=n.max_hp=5000;n.stats={F:1,D:0,I:0,P:1,V:0,M:1};n.mana=2500;});R.begin(e,s.chars);Object.assign(e,{order:['p:u','p:v',...e.enemies.map(n=>'e:'+n.id)],cursor:0,pending:null,turn_action:false,turn_moved:false});e.positions['p:u']=0;e.positions['p:v']=2;e.positions['e:1']=6;e.enemies[0].hp=2000;e.round=3;
 return s;
}
function use(s,arg='eu',g='a'){return R.handle(s,'u',g,'/afinidade usar '+arg,cfg);}
function setup(s){const e=s.encounter,U=R.conditions.unique,n=e.enemies[0];U.record(e,'p:u',{op:'shield',kind:'physical',amount:100,element:'fixture',name:'Escudo real',source:'p:u',duration:2});U.record(e,'p:u',{op:'slow',amount:2,element:'fixture',source:'e:1'});U.record(e,'p:u',{op:'weaken',kind:'magic',element:'fixture',source:'e:1'});U.record(e,'p:u',{op:'expose',kind:'magic',element:'fixture',source:'e:1'});U.record(e,'p:u',{op:'anchor',element:'fixture',source:'p:u'});
 U.record(e,'e:1',{op:'shield',kind:'magic',amount:100,element:'fixture',source:'e:1'});U.record(e,'e:1',{op:'blur',kind:'magic',element:'fixture',source:'e:1'});U.record(e,'e:1',{op:'mark',kind:'physical',element:'fixture',source:'e:1'});U.record(e,'e:1',{op:'tag',tag:'wet',element:'fixture',source:'e:1'});U.record(e,'p:v',{op:'slow',amount:1,element:'fixture',source:'e:1'});U.record(e,'p:v',{op:'seal',element:'fixture',source:'e:1'});
 e.unique_turn_origins['p:u']=-2;e.unique_turn_origins['e:1']=4;e.tech_ready={u:{G01:6},v:{G01:6}};e.av['p:u'].D={left:0,ready:6};e.av['p:u'].I={left:0,ready:6};e.av['p:v'].I={left:0,ready:6};n.prepared={target:'u'};e.attack_log=[{id:1,actor_token:'e:1',target_token:'p:u',kind:'magic',mana_cost:200,round:3},{id:2,actor_token:'p:u',target_token:'e:1',kind:'magic',round:3}];
 e.enemies.push({...JSON.parse(JSON.stringify(n)),id:99,hp:0});e.roll_sequence=2;
}
// Structural uniqueness ignores numbers, prose, IDs and costs. Typed targets and gates are actual mechanics.
function structure(x){if(typeof x==='number')return '#';if(Array.isArray(x))return x.map(structure);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).filter(([k])=>!['amount','duration','bonus'].includes(k)).map(([k,v])=>[k,structure(v)]));return x;}
assert.equal(Object.keys(D.INDIVIDUAL_AFFINITIES).length,104);assert.equal(new Set(Object.values(D.INDIVIDUAL_AFFINITIES).map(x=>JSON.stringify(structure(x.program)))).size,104);
const names=new Set(D.MAGIC_CATALOG.map(x=>x.name));assert.deepEqual(new Set(Object.keys(D.INDIVIDUAL_AFFINITIES)),names);
let actual=0;const exercised=new Set();
for(const entry of D.MAGIC_CATALOG){let s=fixture(entry.name);setup(s);const e=s.encounter,a=D.INDIVIDUAL_AFFINITIES[entry.name];
 // References may be inspected but remain unavailable through the real command.
 if(entry.availability!=='initial'){assert(!use(s,a.target==='enemy'?'1':a.target==='ally'?'a2':a.target==='position'?'3':'eu').valid,entry.name+' unlocked');e.magic_family_catalog[entry.name].available=true;}
 if(['Vento','Asas','Vento Verdadeiros'].includes(entry.name))R.conditions.unique.remove(e,'p:u',x=>x.op==='anchor');
 if(['Mercúrio','Cabelos','Bolhas'].includes(entry.name))R.conditions.unique.remove(e,'p:u',x=>x.op==='anchor');
 if(['Ferro','Ossos','Espelhos','Imitação','Memória','Cadáveres de Alma'].includes(entry.name))R.conditions.unique.remove(e,'p:u',x=>x.op==='shield');
 if(entry.name==='Ar')e.positions['e:1']=4;
 if(['Vidro'].includes(entry.name))e.positions['p:v']=20;
 if(['Bússola','Estrelas','Sombras'].includes(entry.name))e.positions['e:1']=9;
 if(entry.name==='Sombras')for(const n of e.enemies.filter(n=>n.id!==1))e.positions['e:'+n.id]=20;
 if(entry.name==='Papel')e.attack_log.at(-1).target_token='e:2';
 if(['Ferro','Comida','Ossos','Catalisador','Corpo'].includes(entry.name)){e.av['p:u'].D={left:1,ready:0};e.av['p:u'].I={left:1,ready:0};if(entry.name==='Corpo')e.av['p:u'].D.left=0;}
 if(entry.name==='Espadas'){const weapon=D.ITEMS.find(i=>i.weapon&&i.source==='shop');assert(weapon);s.chars.u.equipment={weapon:weapon.id};s.chars.u.inventory={[weapon.id]:1};}
 const arg=a.target==='enemy'?'1':a.target==='ally'?'a2':a.target==='position'?'3':'eu',before=JSON.stringify(s),r=use(s,arg);assert(r.valid,entry.name+': '+r.reply);assert.equal(JSON.stringify(s),before,'input mutated');assert(r.state.encounter.family_used.u);assert.equal(r.state.encounter.magic_family_log.length,1);const log=r.state.encounter.magic_family_log[0];assert(log.operations.some(x=>x.applied),entry.name+' did nothing');for(const o of log.operations)if(o.applied)exercised.add(o.op);assert.equal(r.state.encounter.turn_action,a.economy==='action',entry.name+' economy');assert(r.state.chars.u.mana>=1);assert(r.state.chars.u.hp>=1);assert.equal(R.battleConditions.list(r.state.encounter,'e:1').length,0);assert(!use(r.state,arg).valid,'second use accepted');actual++;
}
// Full command resolution: heat scales with real paid mana and is not consumed by utility rolls.
let s=fixture(),r=use(s);assert(r.valid,r.reply);s=r.state;R.attackRoll(s.encounter,s.chars.u,s.encounter.enemies[0],'magic','p:u','e:1',s.chars);assert(R.conditions.unique.usable(s.encounter,'p:u').some(x=>x.op==='paidBurst'));randomValue=.75;r=R.handle(s,'u','a','/acao magia-basica 1',cfg);assert(r.valid,r.reply);assert.equal(r.state.encounter.attack_log.at(-1).affinity_raw,12);assert(!R.conditions.unique.usable(r.state.encounter,'p:u').some(x=>x.op==='paidBurst'));assert(!r.state.encounter.attack_log.at(-1).unique_effect,'automatic property fired');
// Rejected conversion is atomic, including mana, use, and random checks recorded in state.
s=fixture('Gelo');const before=JSON.stringify(s);assert(!use(s).valid);assert.equal(JSON.stringify(s),before);
// Resource conservation: dividing protection, giving mana, blood conversion.
s=fixture('Cristal');R.conditions.unique.record(s.encounter,'p:u',{op:'shield',kind:'physical',amount:101,element:'Teste'});r=use(s,'a2');assert(r.valid,r.reply);assert.equal(R.conditions.unique.usable(r.state.encounter,'p:u').find(x=>x.op==='shield').amount,51);assert.equal(R.conditions.unique.usable(r.state.encounter,'p:v').find(x=>x.op==='shield').amount,50);
s=fixture('Água');const sum=s.chars.u.mana+s.chars.v.mana;r=use(s,'a2');assert(r.valid);assert.equal(r.state.chars.u.mana+r.state.chars.v.mana,sum-25);
s=fixture('Sangue');s.chars.u.hp=2;r=use(s);assert(r.valid);assert.equal(r.state.chars.u.hp,1);assert.equal(r.state.chars.u.mana,1501);
// Movement uses normal budget and restrictions, without producing an extra movement slot.
s=fixture('Vento');r=use(s,'6');assert(r.valid,r.reply);assert(r.state.encounter.turn_moved);assert(!r.state.encounter.turn_action);assert(!R.handle(r.state,'u','a','/mover 7',cfg).valid);s.encounter.turn_moved=true;assert(!use(s,'3').valid);
s=fixture('Vento');R.battleConditions.apply(s.encounter,s.chars,'p:u','contido',{source:'e:1',saved:true,duration:2});assert(!use(s,'3').valid);
// A successful save still costs the hostile activation, but never imposes its effects.
s=fixture('Selamento');randomValue=.99;r=use(s,'1');assert(r.valid);assert(r.state.encounter.magic_family_log[0].resistance.saved);assert.equal(R.conditions.unique.usable(r.state.encounter,'e:1').length,0);
// Attack correction is deterministic, does not invent a natural 20, and is recalculated on dodge.
s=fixture('Dados');r=use(s);assert(r.valid);s=r.state;const fake={used_die:8,total:12,defense:13,success:false,affinity_correction:2};R.families.reconcile(s.encounter,fake);assert(fake.success);assert(fake.affinity_corrected);fake.used_die=1;fake.total=5;fake.success=false;R.families.reconcile(s.encounter,fake);assert(!fake.success);
// Existing encounters and catalog snapshots retain their old semantics.
s=fixture();s.encounter.magic_family_version=1;s.encounter.magic_family_catalog=R.families.snapshot(Object.values(s.chars),1);const oldMana=s.chars.u.mana;r=use(s);assert(r.valid,r.reply);assert(r.state.encounter.turn_action);assert.equal(r.state.chars.u.mana,oldMana-75);assert.equal(r.state.encounter.family_buffs['p:u'].raw,50);
console.log(JSON.stringify({ok:true,attributes:actual,distinctPrograms:104,operations:[...exercised].sort(),checks:'real commands, rollback, resource conservation, saves, no conditions/automatic duplication, movement, attack hooks, legacy'}));
// Same public activation and attack hooks in dungeon and Arena; no automatic effect after hit.
for(const channel of ['d','r']){randomValue=.75;s=fixture();if(channel==='d'){s.dungeons={encounter:s.encounter};delete s.encounter;}else{s.arena={version:1,requests:{},encounter:s.encounter};delete s.encounter;s.arena.encounter.arena_version=1;s.arena.encounter.enemies=[];s.arena.encounter.positions['p:v']=6;s.chars.v.stats.I=0;s.chars.v.stats.V=0;s.arena.encounter.av['p:v'].D.left=s.arena.encounter.av['p:v'].I.left=0;}
 r=use(s,'eu',channel);assert(r.valid,channel+': '+r.reply);s=r.state;r=R.handle(s,'u',channel,'/acao magia-basica 1',cfg);assert(r.valid,channel+': '+r.reply);s=r.state;let e=channel==='d'?s.dungeons.encounter:s.arena.encounter;if(channel==='r'&&e.pending){r=R.handle(s,'v','r','/reagir aceitar',cfg);assert(r.valid,r.reply);s=r.state;e=s.arena.encounter;}assert.equal(e.magic_family_version,2);assert.equal(e.attack_log.at(-1).affinity_raw,12);assert(!e.attack_log.at(-1).unique_effect);assert(e.turn_action);}
// Bound prey benefits survive attacks against another enemy and are consumed only by the selected one.
s=fixture('Bestas');randomValue=.75;r=use(s,'1');assert(r.valid,r.reply);s=r.state;const u=R.conditions.unique;assert.equal(R.attackRoll(s.encounter,s.chars.u,s.encounter.enemies[1],'physical','p:u','e:2',s.chars,{damaging:true}).unique_raw,undefined);assert(u.usable(s.encounter,'p:u').some(x=>x.op==='raw'));assert.equal(R.attackRoll(s.encounter,s.chars.u,s.encounter.enemies[0],'physical','p:u','e:1',s.chars,{damaging:true}).unique_raw,50);
// Two own turns expire unused preparations, and moving breaks fixed shields.
s=fixture('Fogo');r=use(s);s=r.state;s.encounter.round++;u.start(s.encounter,'p:u',s.chars.u);s.encounter.round++;u.start(s.encounter,'p:u',s.chars.u);s.encounter.round++;u.start(s.encounter,'p:u',s.chars.u);assert(!u.usable(s.encounter,'p:u').some(x=>x.op==='paidBurst'));
s=fixture('Terra');r=use(s);s=r.state;assert(u.usable(s.encounter,'p:u').some(x=>x.op==='shield'));s.encounter.positions['p:u']=1;R.conditions.onMove(s.encounter,'p:u');assert(!u.usable(s.encounter,'p:u').some(x=>x.op==='shield'));
// Auxiliary affinity remains usable after the main action and does not spend the potion action.
s=fixture();s.encounter.turn_action=true;s.encounter.bonus_action_used={u:'3:0'};r=use(s);assert(r.valid,r.reply);assert(r.state.encounter.turn_action);assert.equal(r.state.encounter.bonus_action_used.u,'3:0');
// No RNG or mechanics consumed by affinity query or menu generation.
s=fixture();const queried=JSON.stringify(s);randomValue=.5;r=R.handle(s,'u','g','/afinidade',cfg);assert(r.valid);assert.equal(JSON.stringify(r.state),queried);assert(r.reply.includes('AF001'));
console.log('OK integração pura: Aventuras/Masmorras/Arena, alvo vinculado, duração, escudo fixo, economia auxiliar e consulta sem mutação.');

// Transferring/dividing protection preserves its remaining duration, including one-turn remnants.
s=fixture('Plantas');u.record(s.encounter,'p:u',{op:'shield',kind:'magic',amount:80,remaining:1,element:'duration-fixture'});r=use(s,'a2');assert(r.valid,r.reply);assert.equal(u.usable(r.state.encounter,'p:v').find(x=>x.op==='shield').remaining,1);assert(!u.usable(r.state.encounter,'p:u').some(x=>x.op==='shield'));

// NPC traits remain battle sources, making dispels/cleanses/seals useful against creatures too.
s=fixture('Selamento');randomValue=0;r=use(s,'1');assert(r.valid,r.reply);s=r.state;const npc=s.encounter.enemies[0];npc.element='Ferro';const npcRoll={kind:'magic',success:true,damage:20,actor_token:'e:1',target_token:'p:u',mana_cost:100,round:s.encounter.round};R.conditions.after(s.encounter,npcRoll,npc,s.chars.u,s.chars);assert(npcRoll.unique_effect.blocked);assert(!u.usable(s.encounter,'e:1').some(x=>x.op==='shield'));assert.equal(R.battleConditions.list(s.encounter,'p:u').length,0);
