const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
let dice=[];const R=createRules(D,()=>new Date('2026-11-14T15:00Z'),()=>dice.length?dice.shift():.99);
const cfg={RULESET_APPROVED:'true',ARENA_ENABLED:'true',ADMIN_JIDS:'u',SHEETS_GROUP_JID:'s',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',ARENA_GROUP_JID:'r'};
assert.equal(Object.keys(D.MAGIC_AUTOMATIC_EFFECTS_LEGACY).length,104);
function check(e,actor,target,source,token,effect,beforeMana){
 assert(e.attack_log.at(-1).condition_resolved,effect.name);
 switch(effect.kind){
 case 'purificacao':assert(!R.conditions.active(e,source,'desgaste'));break;
 case 'ressonancia':assert.equal(actor.mana,beforeMana);break;
 case 'dissipacao':assert(!R.conditions.active(e,token,'marca'));break;
 case 'empurrao':assert.equal(Math.abs(e.attack_log.at(-1).automatic_displacement),2);break;
 default:assert(R.conditions.active(e,effect.kind==='protecao'?source:token,effect.kind),effect.name);}
 assert.equal(e.magic_condition_ready[source+':automatic'],e.round+3);
 const saved=JSON.stringify(e);R.conditions.after(e,e.attack_log.at(-1),actor,target);assert.equal(JSON.stringify(e),saved);
}
function seed(e,source,token,effect){e.magic_effects_version=1;e.magic_conditions={};if(effect.kind==='purificacao')e.magic_conditions[source]={desgaste:{remaining:2}};if(effect.kind==='dissipacao')e.magic_conditions[token]={marca:{source:'other',remaining:2}};}
for(const entry of D.MAGIC_CATALOG){const name=entry.name,effect=D.MAGIC_AUTOMATIC_EFFECTS_LEGACY[name];assert(effect&&effect.description&&effect.name,name);assert(R.conditions.info(name).includes('Propriedade exclusiva v2'));
 for(const dungeon of [false,true]){
  const c=R.create('Akira','Fogo',['P','I','D']);c.element=name;c.mana-=100;const s={chars:{u:c},lobby:[]};R.ensure(s);const e=R.encounter([c],'normal',null,2,'defense-d20-v1');e.members=['u'];R.begin(e,s.chars);e.order=['p:u',...e.enemies.map(n=>'e:'+n.id)];e.cursor=0;e.pending=null;e.turn_action=false;e.positions['p:u']=0;
  for(const n of e.enemies){n.hp=n.max_hp=5000;n.stats.V=n.stats.D=n.stats.I=0;e.av['e:'+n.id].D.left=e.av['e:'+n.id].I.left=0;}e.positions['e:1']=2;seed(e,'p:u','e:1',effect);
  if(dungeon){s.dungeons={encounter:e};s.encounter=null;}else s.encounter=e;
  const mana=c.mana;dice=[.99,0];const result=R.handle(s,'u',dungeon?'d':'a','/acao '+(name==='Antimagia'?'atacar-basico':'magia-basica')+' 1',cfg);assert(result.valid,name+': '+result.reply);
  const out=dungeon?result.state.dungeons.encounter:result.state.encounter;check(out,result.state.chars.u,out.enemies[0],'p:u','e:1',effect,effect.kind==='ressonancia'?mana:undefined);
 }
 // Every attribute also uses the PvP resolver, with no effect before acceptance.
 let s={chars:{u:R.create('Akira','Fogo',['P','I','D']),v:R.create('Breno','Terra',['P','I','D'])},lobby:[]};R.ensure(s);s.chars.u.coins=25;
 const send=(text,u)=>{const r=R.handle(s,u,'r',text,cfg);assert(r.valid,name+': '+r.reply);s=r.state;};
 send('/desafiar Breno','u');send('/aceitar-duelo '+Object.keys(s.arena.requests)[0],'v');const e=s.arena.encounter,u=R.current(e).slice(2),v=e.members.find(x=>x!==u);s.chars[u].element=name;s.chars[u].mana-=100;s.chars[v].hp=s.chars[v].max_hp=5000;e.positions['p:'+u]=0;e.positions['p:'+v]=2;seed(e,'p:'+u,'p:'+v,effect);const mana=s.chars[u].mana;
 dice=[.99,0];send('/acao '+(name==='Antimagia'?'atacar-basico':'magia-basica')+' 1',u);if(s.arena.encounter.pending){assert.equal(s.arena.encounter.magic_condition_ready,undefined);send('/reagir aceitar',v);}check(s.arena.encounter,s.chars[u],s.chars[v],'p:'+u,'p:'+v,effect,effect.kind==='ressonancia'?mana:undefined);
}
// Protection consumes one charge only after positive damage; periodic damage has a shared cap.
const e={round:1,cursor:0,magic_conditions:{'p:u':{protecao:{remaining:2},combustao:{remaining:2},desgaste:{remaining:2}}}};
assert.equal(R.conditions.absorb(e,'p:u',0),0);assert(R.conditions.active(e,'p:u','protecao'));assert.equal(R.conditions.absorb(e,'p:u',100),75);assert.equal(R.conditions.absorb(e,'p:u',100),100);
const c=R.create('Akira','Fogo',['P','I','D']);R.conditions.start(e,'p:u',c);assert.equal(c.hp,725);e.round++;R.conditions.start(e,'p:u',c);assert.equal(c.hp,700);
assert.throws(()=>R.create('Asta','Antimagia',['P','I','D']));
console.log('OK: 104 atributos × Aventuras/Masmorras/Arena (312 cenários), nove mecânicas, resistência, reação, acesso bloqueado, deduplicação, proteção e teto periódico.');
