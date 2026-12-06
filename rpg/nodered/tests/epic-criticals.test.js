const assert=require('node:assert/strict'),D=require('../src/catalog.json'),{createRules}=require('../src/rules');
const cfg={CRITICAL_HITS_ENABLED:'true',RULESET_APPROVED:'true',ADMIN_JIDS:'admin',SHEETS_GROUP_JID:'s',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',ARENA_GROUP_JID:'ar',SHOP_GROUP_JID:'m',GUIDANCE_ENABLED:'true',ARENA_ENABLED:'true',NARRATIVE_ENABLED:'true'};
const copy=x=>JSON.parse(JSON.stringify(x));
let draws=0,die=.99;const R=createRules(D,()=>new Date('2026-11-21T12:00:00Z'),()=>{draws++;return die;});
function fixture(){const c=R.create('Trevor','Gelo',['F','D','P']);c.hp=c.max_hp=10000;const s={chars:{u:c},lobby:[]},e=R.encounter([c],'normal',null,2,'defense-d20-v1',0,{critical_hits:true});e.members=['u'];e.campaign_id='EPIC';R.begin(e,s.chars);e.cursor=e.order.indexOf('p:u');e.pending=null;e.positions={'p:u':4,'e:1':6};e.npc_reactions={'e:1':e.round};e.enemies[0].hp=e.enemies[0].max_hp=10000;e.enemies[0].stats.D=e.enemies[0].stats.I=0;e.enemies[0].damage=80;e.enemies[0].mana=0;s.encounter=e;return s;}
for(const action of ['atacar','magia']){const s=fixture(),r=R.handle(s,'u','a','/acao '+action+' 1',cfg);assert(r.valid,r.reply);assert.equal(r.epic_criticals,1);assert(r.reply.startsWith('⚡ *ACERTO CRÍTICO'));assert(r.reply.includes('Trevor → '+s.encounter.enemies[0].name));assert(r.reply.includes(r.state.encounter.attack_log[0].damage+' de dano efetivo'));if(action==='magia')assert(r.reply.includes('Gelo'));const n=draws,stable=JSON.stringify(r.state);R.combatNarration.epicCriticals(s.encounter,r.state.encounter,r.state.chars);assert.equal(draws,n);assert.equal(JSON.stringify(r.state),stable);const query=R.handle(r.state,'u','a','/status',cfg);assert(!query.epic_criticals,'queries do not repeat celebration');const scene=R.handle(r.state,'u','a','/cena Observo.',cfg);assert(!scene.epic_criticals);}
{const s=fixture(),w=D.ITEMS.find(i=>i.weapon&&i.level===1);s.chars.u.inventory[w.id]=1;s.chars.u.equipment={weapon:w.id};const r=R.handle(s,'u','a','/acao atacar 1',cfg);assert(r.reply.includes(w.name));assert.equal(r.state.chars.u.inventory[w.id],1);}
{const s=fixture();Object.assign(s.chars.u,{magic_version:2,specialization:'destruicao',magic_choices:{},technique_names:{G01:'Estilhaço da Aurora'}});const r=R.handle(s,'u','a','/usar G01 1',cfg);assert(r.valid,r.reply);assert.equal(r.epic_criticals,1);assert(r.reply.includes('Estilhaço da Aurora'));assert(r.reply.includes('Gelo'));}
// Pending critical has no impact prose; final dodge recalculates the result.
for(const reaction of ['aceitar','esquiva']){const s=fixture();delete s.encounter.npc_reactions;const pending=R.handle(s,'u','a','/fim',cfg);assert(pending.state.encounter.pending);assert(!pending.epic_criticals);assert(!pending.reply.startsWith('⚡'));if(reaction==='esquiva')die=0;const result=R.handle(copy(pending.state),'u','a','/reagir '+reaction,cfg);die=.99;assert(result.valid,result.reply);if(reaction==='aceitar'){assert.equal(result.epic_criticals,1);assert(result.reply.includes(s.encounter.enemies[0].name+' → Trevor'));}else assert(!result.epic_criticals);}
{const s=fixture();s.encounter.enemies[0].stats.V=5;const r=R.handle(s,'u','a','/acao atacar 1',cfg);assert.equal(r.epic_criticals,1);assert(r.reply.includes('nenhum HP é perdido'));assert.equal(r.state.encounter.enemies[0].hp,10000);}
{const s=fixture();s.encounter.enemies[0].hp=1;const r=R.handle(s,'u','a','/acao atacar 1',cfg);assert.equal(r.state.encounter.outcome,'vitória');assert.equal(r.epic_criticals,1);assert(r.reply.includes('1 de dano efetivo'));assert(!r.reply.includes('morreu'));}
{const s=fixture();die=.5;const normal=R.handle(s,'u','a','/acao atacar 1',cfg);assert(!normal.epic_criticals);die=0;const failure=R.handle(s,'u','a','/acao atacar 1',cfg);assert(!failure.epic_criticals);die=.99;}
// Non-damage controls do not invent HP loss or extra potency.
{const s=fixture();s.chars.u.career={arcane:true};const r=R.handle(s,'u','a','/acao arcana 1',cfg);assert(r.valid,r.reply);assert.equal(r.epic_criticals,1);assert(r.reply.includes('sem dano de HP'));assert.equal(r.state.encounter.enemies[0].hp,10000);assert(r.state.encounter.enemies[0].sealed);}
// Same numeric roll ID in a different activity still gets its own prose.
{const s=fixture(),r=R.handle(s,'u','a','/acao atacar 1',cfg),old=copy(r.state.encounter);old.campaign_id='OLDER';assert(R.combatNarration.epicCriticals(old,r.state.encounter,r.state.chars).length);}
// Arena has no model narration: its public body still receives the epic description.
{const s=fixture();s.encounter=null;s.chars.v=R.create('Outro','Fogo',['F','D','P']);s.chars.u.coins=s.chars.v.coins=25;R.ensure(s);R.arena.command(s,'u','ar','/desafiar Outro',cfg);R.arena.command(s,'v','ar','/aceitar-duelo DU-000001',cfg);const e=s.arena.encounter,u=R.current(e).slice(2),v=e.members.find(v=>v!==u);e.positions['p:'+u]=4;e.positions['p:'+v]=6;for(const r of Object.values(e.av['p:'+v]))r.left=0;const result=R.handle(s,u,'ar','/acao atacar 1',cfg);assert(result.valid,result.reply);assert.equal(result.epic_criticals,1);assert(result.reply.startsWith('⚡'));assert.notEqual(result.state.chars[v].medical?.status,'dead');}
console.log('OK narração épica: jogador, inimigo, física/magia/arma, reação pendente e esquiva, absorção total, vitória, controle, consulta sem repetição, RNG/estado preservados e Arena.');
{
 const s=fixture();
 die=0;
 const failure=R.handle(s,'u','a','/acao atacar 1',cfg);
 die=.99;
 assert.match(failure.reply,/FALHA CRÍTICA[\s\S]*passa sem atingir/);
 assert(!R.handle(failure.state,'u','a','/status',cfg).reply.includes('FALHA CRÍTICA —'));
}
{
 const s=fixture();s.encounter.setting='Bosque de Kikka';s.encounter.approach={policy:{cover:true}};s.encounter.phase='approach';
 const initial=R.combatNarration.decorate({chars:s.chars},{state:s,reply:'Registro',valid:true},'a',cfg);
 assert.match(initial.reply,/Ambiente[\s\S]*copas[\s\S]*cobertura registrada/);
 const next=copy(s);next.encounter.dungeon_run='D1';next.encounter.dungeon_room=2;
 const old=copy(next);old.encounter.dungeon_room=1;
 const transition=R.combatNarration.decorate({dungeons:{encounter:old.encounter}},{state:{chars:s.chars,dungeons:{encounter:next.encounter}},reply:'Registro',valid:true},'d',cfg);
 assert.match(transition.reply,/Ambiente[\s\S]*câmara mais funda/);
}
