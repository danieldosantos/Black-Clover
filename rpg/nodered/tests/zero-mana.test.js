const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
const R=createRules(D,()=>new Date('2026-11-14T15:00Z'),()=>.99),cfg={RULESET_APPROVED:'true',ADMIN_JIDS:'u',SHEETS_GROUP_JID:'s',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',ARENA_GROUP_JID:'r',ARENA_ENABLED:'true',GRIMOIRE_GROUP_JID:'g',NARRATIVE_ENABLED:'true',GUIDANCE_ENABLED:'true'};
function fixture(dungeon=false){const c=R.create('Akira','Fogo',['P','I','D']),s={chars:{u:c},lobby:[]};R.ensure(s);const e=R.encounter([c],'normal',null,2,'defense-d20-v1');e.members=['u'];R.begin(e,s.chars);e.order=['p:u',...e.enemies.map(n=>'e:'+n.id)];e.cursor=0;e.pending=null;e.turn_action=false;e.positions['p:u']=0;for(const n of e.enemies){n.hp=n.max_hp=5000;n.damage=0;e.positions['e:'+n.id]=2;e.av['e:'+n.id].D.left=e.av['e:'+n.id].I.left=0;}c.inventory={P02:3};if(dungeon){s.dungeons={encounter:e};s.encounter=null;}else s.encounter=e;return s;}
const get=(s,d)=>d?s.dungeons.encounter:s.encounter;
for(const d of [false,true]){
 let s=fixture(d),g=d?'d':'a';s.chars.u.mana=25;
 let r=R.handle(s,'u',g,'/acao magia-basica 1',cfg);assert(r.valid,r.reply);s=r.state;assert.equal(s.chars.u.mana,0);assert(get(s,d).turn_action);assert(!get(s,d).outcome);assert(!get(s,d).escaped?.includes('u'));
 // Recover immediately after the last spell, keeping principal action spent.
 r=R.handle(s,'u',g,'/acao-bonus P02',cfg);assert(r.valid,r.reply);assert.equal(r.state.chars.u.mana,100);assert(get(r.state,d).turn_action);assert.equal(r.state.chars.u.inventory.P02,2);
 // Zero mana cannot spend mana or skip the rest of a player's turn.
 s=fixture(d);s.chars.u.mana=0;assert(R.active(get(s,d),s.chars,'u'));assert(!R.ended(get(s,d),s.chars));
 r=R.handle(s,'u',g,'/acao magia 1',cfg);assert(!r.valid);assert.equal(r.state.chars.u.mana,0);assert(!get(r.state,d).turn_action);
 r=R.handle(s,'u',g,'/acao atacar-basico 1',cfg);assert(r.valid,r.reply);assert.equal(r.state.chars.u.mana,0);assert(get(r.state,d).enemies[0].hp<5000);assert(!get(r.state,d).outcome);
 // /usar-item is also available at zero mana and costs the main action.
 r=R.handle(s,'u',g,'/usar-item P02',cfg);assert(r.valid,r.reply);assert.equal(r.state.chars.u.mana,100);assert(get(r.state,d).turn_action);
  r=R.handle(s,'u',g,'/mover 1',cfg);assert(r.valid,r.reply);r=R.handle(s,'u',g,'/acao defender',cfg);assert(r.valid,r.reply);
  get(s,d).av['p:u'].D.left=get(s,d).av['p:u'].I.left=0;
  const endedTurn=R.handle(s,'u',g,'/fim',cfg);assert(endedTurn.valid,endedTurn.reply);assert(!get(endedTurn.state,d).outcome);assert.equal(R.current(get(endedTurn.state,d)),'p:u');assert.equal(endedTurn.state.chars.u.mana,0);
 // No automatic loss/escape, and narration still recognizes the member.
 const scene=R.handle(s,'u',g,'/cena Continuo lutando com meus próprios punhos.',cfg);assert(scene.valid,scene.reply);
 const natural=R.story.handle(s,'u',g,'Eu me defendo com os braços.',cfg,{natural:true});assert(!natural?.quiet);
 // HP and actual clinical state continue governing incapacity.
 s.chars.u.hp=0;assert(!R.active(get(s,d),s.chars,'u'));assert(!R.handle(s,'u',g,'/acao-bonus P02',cfg).valid);
}
// Effects do not disappear simply because the target exhausted mana.
let s=fixture(),e=get(s,false),c=s.chars.u;c.mana=0;e.magic_effects_version=1;e.round++;e.magic_conditions={'p:u':{combustao:{remaining:2}}};const before=c.hp;R.conditions.start(e,'p:u',c);assert.equal(c.hp,before-25);
c.mana_control={learned:{pele:true,zona:true}};e.mana_control_version=1;e.mana_control={u:{turns:0,used:{},pele:{until:9},zona:{until:9}}};e.mana_environment={kind:'calor',intensity:'suportavel',raw:20,intent:'nao-letal'};assert(R.manaControl.turn(e,'u',c));assert(!e.mana_control.u.pele);assert(!e.mana_control.u.zona);const hp=c.hp;R.manaControl.environment(e,'u',c);assert.equal(c.hp,hp-20);assert(R.active(e,s.chars,'u'));
// Zero-cost Ki remains possible without mana.
s=fixture();s.chars.u.level=20;s.chars.u.mana=0;s.chars.u.ki_control={learned:{ki:true}};e=get(s,false);e.ki_control_version=1;R.kiControl.turn(e,'u',s.chars.u);let r=R.handle(s,'u','a','/ki usar basico',cfg);assert(r.valid,r.reply);assert.equal(r.state.chars.u.mana,0);
// PvP: neither spending the last mana nor accepting damage ends participation.
s={chars:{u:R.create('Akira','Fogo',['P','I','D']),v:R.create('Breno','Terra',['P','I','D'])},lobby:[]};R.ensure(s);s.chars.u.coins=25;
function send(t,u){const r=R.handle(s,u,'r',t,cfg);assert(r.valid,r.reply);s=r.state;return r;}
send('/desafiar Breno','u');send('/aceitar-duelo '+Object.keys(s.arena.requests)[0],'v');e=s.arena.encounter;const u=R.current(e).slice(2),v=e.members.find(x=>x!==u);e.positions['p:'+u]=0;e.positions['p:'+v]=2;s.chars[u].mana=25;s.chars[v].hp=s.chars[v].max_hp=5000;send('/acao magia-basica 1',u);if(s.arena.encounter.pending)send('/reagir aceitar',v);assert(!s.arena.encounter.outcome);assert.equal(s.chars[u].mana,0);send('/fim',u);send('/fim',v);assert.equal(R.current(s.arena.encounter),'p:'+u);send('/acao atacar-basico 1',u);if(s.arena.encounter.pending)send('/reagir aceitar',v);assert(!s.arena.encounter.outcome);assert(!s.chars[u].medical);
// Zero-cost mana affinity is a conscious action, not resurrection.
s=fixture();s.chars.u.element='Água';s.chars.u.mana=0;e=get(s,false);e.magic_family_catalog['Água']=R.families.lookup(s.chars.u);r=R.handle(s,'u','a','/afinidade usar eu',cfg);assert(r.valid,r.reply);assert.equal(r.state.chars.u.mana,50);assert(r.state.encounter.turn_action);
console.log('OK mana zero: último feitiço, físico, defesa, movimento, fim, poção principal/bônus, HP zero, condições, ambiente, Ki, afinidade, narrativa, Aventuras/Masmorras/Arena; sem retirada automática.');
