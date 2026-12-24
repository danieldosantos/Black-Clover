const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
let today='2026-11-10';const R=createRules(D,()=>new Date(today+'T15:00Z'),()=>.99);
const cfg={RULESET_APPROVED:'true',ADMIN_JIDS:'admin',SHEETS_GROUP_JID:'s',GRIMOIRE_GROUP_JID:'g',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',ARENA_GROUP_JID:'r',ARENA_ENABLED:'true'};
const send=(s,t,u='u',g='a')=>R.handle(s,u,g,t,cfg);
function base(){const s={chars:{u:R.create('Akira','Fogo',['P','I','D'])},lobby:[]};R.ensure(s);s.chars.u.level=60;s.chars.u.hp=s.chars.u.max_hp=10000;s.chars.u.mana=s.chars.u.max_mana=3000;return s;}
function fixture(){const s=base();s.chars.u.mana_control={learned:{pele:{},zona:{}}};s.encounter=R.encounter([s.chars.u],'normal');s.encounter.members=['u'];R.begin(s.encounter,s.chars);const e=s.encounter;e.order=['p:u','e:1'];e.cursor=0;e.pending=null;e.turn_action=false;for(const n of e.enemies){n.hp=n.max_hp=10000;n.stats.V=n.stats.I=n.stats.D=0;e.av['e:'+n.id].D.left=e.av['e:'+n.id].I.left=0;}return s;}
function ok(s,t,u='u',g='a'){const r=send(s,t,u,g);assert(r.valid,r.reply);return r.state;}
function no(s,t,u='u',g='a'){const before=JSON.stringify(s),r=send(s,t,u,g);assert(!r.valid,t);assert.equal(JSON.stringify(s),before);assert.deepEqual(r.state,s);}
// Aprendizado automático: três dias distintos e requisitos, sem prova.
const train=k=>`/controle treinar ${k} | Pratico a camada de mana durante uma travessia sob supervisão do mentor.`;
let s=base();no(s,'/controle aprender pele','u','s');no(s,train('zona'),'u','s');
for(let i=10;i<13;i++){today='2026-11-'+i;assert(!s.chars.u.mana_control?.learned?.pele);const r=send(s,train('pele'),'u','s');assert(r.valid,r.reply);assert.equal(r.reply.includes('Pele de Mana aprendida'),i===12);s=r.state;no(s,train('pele'),'u','s');}
assert(s.chars.u.mana_control.learned.pele);assert(!s.chars.u.mana_control.learned.zona);
for(let i=13;i<16;i++){today='2026-11-'+i;s=ok(s,train('zona'),'u','s');}assert(s.chars.u.mana_control.learned.zona);
assert(!R.manaControl.commands.includes('/validar-controle'));assert(!R.officialNpcs.commands.includes('/prova-mentor'));
// Ficha antiga com 3/3 aguardando prova: aprende uma vez, no próximo comando válido do próprio jogador.
const waiting=(level=60,days=['2026-12-20','2026-12-21','2026-12-22'],kind='pele')=>{const x=base();x.chars.u.level=level;x.chars.u.mana_control={learned:{},proofs:{},training:{[kind]:days.map(day=>({day}))}};x.chars.v=R.create('Outro','Fogo',['P','I','D']);return x;};
for(const cmd of ['/controle','/controle aprender pele',train('pele'),'/ficha']){const r=send(waiting(),cmd,'u','s');assert(r.valid,cmd+': '+r.reply);assert(r.state.chars.u.mana_control.learned.pele,cmd);assert.equal(r.state.chars.u.mana_control.training.pele.length,3);const again=send(r.state,'/ficha','u','s');assert(!again.reply.includes('Pele de Mana aprendida'));}
assert(!ok(waiting(),'/ficha','v','s').chars.u.mana_control.learned.pele);
assert(!ok(waiting(9),'/ficha','u','s').chars.u.mana_control.learned.pele);
assert(!ok(waiting(60,['2026-12-20','2026-12-20','2026-12-21']),'/ficha','u','s').chars.u.mana_control.learned.pele);
assert(!ok(waiting(60,undefined,'zona'),'/ficha','u','s').chars.u.mana_control.learned.zona);
// Pele persiste, termina por turno próprio, teto e uso único.
s=fixture();s=ok(s,'/controle usar pele');assert.equal(s.chars.u.mana,2900);no(s,'/controle usar pele');let e=s.encounter;
assert.equal(R.attackRoll(e,e.enemies[0],s.chars.u,'magic','e:1','p:u',s.chars).defense,R.defenses(s.chars.u).magic_defense);
// Pele reduces actual incoming damage, while Ki still only changes the hit defense.
for(const kind of ['físico','mágico']){
 const before=s.chars.u.hp;
 const report=R.applyDamage(e,s.chars,{target:'u',raw:500,kind,intent:'nao-letal'});
 assert.equal(before-s.chars.u.hp,400);
 assert(report.includes('Pele de Mana absorve 100'));
}
s.chars.u.ki_control={learned:{ki:{}}};e.turn_action=false;
s=ok(s,'/ki usar basico');e=s.encounter;
assert.equal(R.attackRoll(e,e.enemies[0],s.chars.u,'magic','e:1','p:u',s.chars).defense,R.defenses(s.chars.u).magic_defense+1);
let hpBefore=s.chars.u.hp;
R.applyDamage(e,s.chars,{target:'u',raw:500,kind:'mágico',intent:'nao-letal'});
assert.equal(hpBefore-s.chars.u.hp,400);
e.wards={u:{amount:100}};hpBefore=s.chars.u.hp;
R.applyDamage(e,s.chars,{target:'u',raw:500,kind:'mágico',intent:'nao-letal'});
assert.equal(hpBefore-s.chars.u.hp,320);
e.item_cover={u:2};assert.equal(R.attackRoll(e,e.enemies[0],s.chars.u,'magic','e:1','p:u',s.chars).defense,R.defenses(s.chars.u).magic_defense+2);
const saved=JSON.parse(JSON.stringify(s));R.manaControl.turn(e,'u',s.chars.u);assert.deepEqual(e.mana_control,saved.encounter.mana_control);
for(let i=0;i<3;i++){e.round++;R.manaControl.turn(e,'u',s.chars.u);assert(e.mana_control.u.pele);}e.round++;R.manaControl.turn(e,'u',s.chars.u);assert(!e.mana_control.u.pele);const expiredHp=s.chars.u.hp;R.applyDamage(e,s.chars,{target:'u',raw:500,kind:'mágico',intent:'nao-letal'});assert.equal(expiredHp-s.chars.u.hp,500);e.turn_action=false;no(s,'/controle usar pele');
// Zona: custos exatos, uma escolha, persistência e parada segura.
s=fixture();s=ok(s,'/controle usar zona');s=ok(s,'/controle modo percepcao');no(s,'/controle modo passo');e=s.encounter;assert.equal(R.manaControl.defense(e,'u'),1);e.round++;R.manaControl.turn(e,'u',s.chars.u);assert.equal(s.chars.u.mana,2700);assert(!e.mana_control.u.zona.mode);R.manaControl.turn(e,'u',s.chars.u);assert.equal(s.chars.u.mana,2700);e.round++;R.manaControl.turn(e,'u',s.chars.u);assert.equal(s.chars.u.mana,2600);e.round++;R.manaControl.turn(e,'u',s.chars.u);assert(!e.mana_control.u.zona);assert.equal(s.chars.u.mana,2600);
s=fixture();s=ok(s,'/controle usar zona');e=s.encounter;s.chars.u.mana=100;e.round++;R.manaControl.turn(e,'u',s.chars.u);assert(!e.mana_control.u.zona);assert.equal(s.chars.u.mana,100);
// Modos: somente técnicas, alcance espacial, movimento limitado e manutenção das reações.
s=fixture();s=ok(s,'/controle usar zona');e=s.encounter;e.round++;R.manaControl.turn(e,'u',s.chars.u);e.turn_action=false;e.turn_moved=false;s=ok(s,'/controle modo amplificacao');e=s.encounter;const hp=e.enemies[0].hp;s=ok(s,'/usar G02 1');assert.equal(hp-s.encounter.enemies[0].hp,Math.floor(R.magic(s.chars.u)*1.1));
s=fixture();s=ok(s,'/controle usar zona');e=s.encounter;e.round++;R.manaControl.turn(e,'u',s.chars.u);e.turn_action=false;s=ok(s,'/controle modo amplificacao');e=s.encounter;const before=e.enemies[0].hp;s=ok(s,'/acao magia 1');assert.equal(before-s.encounter.enemies[0].hp,R.magic(s.chars.u));
s=fixture();s=ok(s,'/controle usar zona');e=s.encounter;e.round++;R.manaControl.turn(e,'u',s.chars.u);e.turn_action=false;s=ok(s,'/controle modo passo');s=ok(s,'/mover 12');no(s,'/mover 13');
s=fixture();s=ok(s,'/controle usar zona');s=ok(s,'/controle modo espacial 6');e=s.encounter;assert(R.manaControl.reach(e,'u','e:1',2,true));e.positions['e:1']=11;assert(!R.manaControl.reach(e,'u','e:1',20,true));
// Legado, grupo, incapacidade, exploração e custos recusados sem mutação.
s=fixture();delete s.encounter.mana_control_version;no(s,'/controle usar pele');s=fixture();s.encounter.phase='exploration';no(s,'/controle usar pele');s=fixture();s.chars.u.mana=100;no(s,'/controle usar pele');no(s,'/controle usar pele','u','s');s=fixture();s=ok(s,'/controle usar pele');s.chars.u.hp=0;R.manaControl.cleanup(s.encounter,s.chars);assert(!s.encounter.mana_control.u.pele);
// Perigos registrados: proteção ambiental só em intensidade suportável.
s=fixture();no(s,'/ambiente-mana calor suportavel 100 nao-letal');s=ok(s,'/ambiente-mana calor suportavel 100 nao-letal','admin');s=ok(s,'/controle usar pele');e=s.encounter;let health=s.chars.u.hp;R.manaControl.environment(e,'u',s.chars.u);assert.equal(health-s.chars.u.hp,50);e.mana_environment.intensity='extremo';health=s.chars.u.hp;R.manaControl.environment(e,'u',s.chars.u);assert.equal(health-s.chars.u.hp,100);
// Arena real: abertura, sustentação no ciclo próprio, ataque com reação e modo.
s=base();s.chars.v=R.create('Breno','Terra',['P','I','D']);for(const c of Object.values(s.chars)){c.mana=3000;c.max_mana=3000;c.hp=c.max_hp=10000;c.level=60;c.mana_control={learned:{pele:{},zona:{}}};}s.chars.u.coins=25;s=ok(s,'/desafiar Breno','u','r');s=ok(s,'/aceitar-duelo '+Object.keys(s.arena.requests)[0],'v','r');let u=R.current(s.arena.encounter).slice(2),v=s.arena.encounter.members.find(x=>x!==u);s=ok(s,'/controle usar zona',u,'r');s=ok(s,'/fim',u,'r');s=ok(s,'/fim',v,'r');assert.equal(s.chars[u].mana,2700);s=ok(s,'/controle modo amplificacao',u,'r');s=ok(s,'/usar G02 1',u,'r');assert(s.arena.encounter.pending);assert.equal(s.arena.encounter.pending.raw,Math.floor(R.magic(s.chars[u])*1.1));s=ok(s,'/reagir aceitar',v,'r');assert.equal(s.chars[v].hp,10000-Math.floor(R.magic(s.chars[u])*1.1));
// Requisitos, bloqueios e execução ambiental no ciclo real (sem dupla aplicação por status).
s=base();s.chars.u.level=9;no(s,'/controle treinar pele | Pratico uma camada estável de mana durante a travessia supervisionada.','u','s');s.chars.u.level=60;no(s,'/controle treinar zona | Pratico o controle da mana ao redor durante a travessia supervisionada.','u','s');
s=fixture();s.encounter.pending={target:'u'};no(s,'/controle usar pele');s=fixture();s=ok(s,'/controle usar pele');s=ok(s,'/controle encerrar pele');assert(!s.encounter.mana_control.u.pele);s.encounter.turn_action=false;no(s,'/controle usar pele');
s=fixture();s.encounter.order=['p:u'];s.encounter.cursor=0;s.encounter.av_limits={'p:u':{D:1,I:1}};s=ok(s,'/ambiente-mana frio suportavel 100 nao-letal','admin');s=ok(s,'/controle usar pele');const initialHp=s.chars.u.hp;s=ok(s,'/fim');assert.equal(initialHp-s.chars.u.hp,50);const afterHazard=JSON.stringify(s);s=ok(s,'/status');const beforeStatus=JSON.parse(afterHazard);assert.deepEqual(s.encounter,beforeStatus.encounter);assert.deepEqual(s.chars,beforeStatus.chars);
s=fixture();s=ok(s,'/controle usar zona');s.encounter.round++;R.manaControl.turn(s.encounter,'u',s.chars.u);s.encounter.turn_action=false;s=ok(s,'/controle modo amplificacao');s.encounter.positions['e:1']=11;const distantHp=s.encounter.enemies[0].hp;s=ok(s,'/usar G02 1');assert.equal(distantHp-s.encounter.enemies[0].hp,R.magic(s.chars.u));
console.log('Controle de mana: aprendizado, autoridade, duração, custos, teto, modos, legado, ambiente, persistência e Arena OK.');
