const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
function setup(tier){let time=new Date('2026-11-15T12:00:00Z');const R=createRules(D,()=>time,()=>.5),cfg={ADMIN_JIDS:'u',RULESET_APPROVED:'true',DUNGEON_ENABLED:'true',SEND_ENABLED:'true',DUNGEON_GROUP_JID:'d',ADVENTURE_GROUP_JID:'a',SHEETS_GROUP_JID:'s',BESTIARY_ENABLED:'true',NARRATIVE_ENABLED:'true',DUNGEON_EXPLORATION_ENABLED:'true'},s={chars:{u:R.create('Ana','Fogo',['D','P','I']),v:R.create('Bia','Vento',['F','D','P'])},lobby:[]};R.ensure(s);for(const c of Object.values(s.chars)){c.level=71;R.career(c).rank=16;c.stats.D=5;c.stats.I=5;}let state=R.handle(s,'u','d','/criar-masmorra '+tier,cfg,[],{event:'manual'}).state;const send=(text,u='u')=>{const r=R.handle(state,u,'d',text,cfg,[],{delivery:{sent:1,sent_at:time.toISOString()}});state=r.state;return r;};assert(send('/start').valid);assert(send('/start','v').valid);time=new Date(+time+300000);const opening=R.handleSystem(state,cfg,'close');state=opening.state;return {R,cfg,get s(){return state},set s(v){state=v},send,opening};}
function clear(f){const e=f.s.dungeons.encounter;for(const n of e.enemies)n.hp=0;assert(f.R.ended(e,Object.fromEntries(e.members.map(u=>[u,f.s.chars[u]]))));return f.R.dungeon.finish(f.s);}
for(const tier of [1,2,3]){
 const f=setup(tier);let e=f.s.dungeons.encounter,r=f.s.dungeons.runs[e.dungeon_run];assert.equal(e.material_reward_plan.version,2);assert.equal(e.material_reward_plan.tier,tier);assert.deepEqual(r.material_reward_plan,e.material_reward_plan);assert.equal(e.dungeon_waves.length,3);assert.equal(e.phase,'combat');assert(!e.exploration);assert(!e.dungeon_waves[0].enemies.some(n=>n.boss));assert(!e.dungeon_waves[1].enemies.some(n=>n.boss));assert.equal(e.dungeon_waves[2].enemies.filter(n=>n.boss).length,1);assert(e.dungeon_waves[2].enemies.length>=2);assert(!f.opening.reply.includes(r.rewards.treasure));assert(!f.send('/avancar').valid);e=f.s.dungeons.encounter;r=f.s.dungeons.runs[e.dungeon_run];
 const coins=f.s.chars.u.coins;f.s.chars.u.hp-=123;f.s.chars.u.mana-=77;const hp=f.s.chars.u.hp,mana=f.s.chars.u.mana;
 for(const room of [1,2]){const av=JSON.stringify(e.av['p:u']);e.arcane_ready={u:99};e.conditions_test={u:'persist'};const report=clear(f);assert(report.includes('/avancar'));assert.equal(e.phase,'between_waves');assert(!e.outcome);assert(!r.awarded);assert.equal(f.s.chars.u.coins,coins);assert.equal(f.s.chars.u.inventory[r.rewards.treasure],undefined);for(const id of Object.keys(e.material_reward_plan.items))assert.equal(f.s.chars.u.inventory[id]||0,0,'sem materiais entre ondas');assert(!f.send('/avancar','v').valid);assert(!f.send('/acao defender').valid);assert(!f.send('/fim').valid);assert(f.send('/status').reply.includes('concluída'));f.s=JSON.parse(JSON.stringify(f.s));const before=JSON.stringify(f.s.dungeons.encounter.dungeon_waves);assert(f.send('/avancar').valid);e=f.s.dungeons.encounter;r=f.s.dungeons.runs[e.dungeon_run];assert.equal(e.dungeon_room,room+1);assert.equal(JSON.stringify(e.dungeon_waves),before);assert.equal(f.s.chars.u.hp,hp);assert.equal(f.s.chars.u.mana,mana);assert.equal(JSON.stringify(e.av['p:u']),av);assert.equal(e.arcane_ready.u,99);assert.equal(e.conditions_test.u,'persist');}
 const boss=e.enemies.find(n=>n.hp>0&&n.boss);boss.hp=0;assert.equal(f.R.ended(e,Object.fromEntries(e.members.map(u=>[u,f.s.chars[u]]))),false);assert.equal(f.R.dungeon.finish(f.s),'');assert(!r.awarded);const report=clear(f);assert(report.includes('Tesouro revelado'));assert(report.includes(r.rewards.treasure));assert(r.awarded);assert.equal(f.s.chars.u.inventory[r.rewards.treasure],1);for(const [id,q]of Object.entries(e.material_reward_plan.items))assert.equal(f.s.chars.u.inventory[id],q);const done=JSON.stringify(f.s);assert.equal(f.R.dungeon.finish(f.s),'');assert.equal(JSON.stringify(f.s),done);console.log('OK nível',tier,'três ondas, boss + guardas, persistência, recursos, bloqueios e recompensa única');
}
for(const outcome of ['retirada ou derrota','encerrado pelo administrador, sem recompensa']){const f=setup(1);f.s.dungeons.encounter.outcome=outcome;f.R.dungeon.finish(f.s);assert(!Object.values(f.s.dungeons.runs)[0].awarded);assert.equal(Object.values(f.s.dungeons.runs)[0].status,'failed');}
{const f=setup(1),e=f.s.dungeons.encounter;clear(f);e.escaped=['u'];assert(f.send('/avancar','v').valid);assert(!f.send('/avancar').valid);console.log('OK liderança passa ao participante consciente que não fugiu');}
{const f=setup(1),e=f.s.dungeons.encounter;delete e.dungeon_waves_version;e.outcome='vitória';assert(f.R.dungeon.finish(f.s).includes('Tesouro revelado'));assert(Object.values(f.s.dungeons.runs)[0].awarded);console.log('OK encontro antigo preserva vitória de um combate');}

{const f=setup(1),e=f.s.dungeons.encounter;for(const c of Object.values(f.s.chars))c.hp=0;clear(f);assert.equal(Object.values(f.s.dungeons.runs)[0].status,'failed');assert(e.outcome.includes('ninguém pode avançar'));console.log('OK incapacidade de todo o grupo encerra sem travar entre salas');}
{const f=setup(1);f.s.chars.u.stats.F=5;let e=f.s.dungeons.encounter;for(const n of e.enemies){n.hp=1;n.stats.V=0;n.mana=0;for(const a of ['D','I'])e.av['e:'+n.id][a].left=0;}e.cursor=e.order.indexOf('p:u');e.positions['p:u']=6;for(const n of [...e.enemies]){e=f.s.dungeons.encounter;e.turn_action=false;const result=f.send('/acao atacar '+n.id);assert(result.valid,result.reply);}e=f.s.dungeons.encounter;assert.equal(e.phase,'between_waves');assert(!e.outcome);assert(!f.s.dungeons.runs[e.dungeon_run].awarded);console.log('OK ataques reais passam pelo motor e liberam a próxima sala sem premiar');}
{
 const f=setup(1);clear(f);
 const c=f.s.chars.v;c.hp-=300;c.mana-=180;c.inventory={P01:2,P02:2};
 const e=f.s.dungeons.encounter,turn=[e.cursor,e.turn_action,e.round];
 for(const command of ['/usar-item P01','/usar-item P01','/acao-bonus P02','/acao-bonus P02']){
  const r=f.send(command,'v');assert(r.valid,r.reply);
 }
 assert.equal(f.s.chars.v.hp,c.max_hp);assert.equal(f.s.chars.v.mana,c.max_mana);
 assert.equal(f.s.chars.v.inventory.P01,0);assert.equal(f.s.chars.v.inventory.P02,0);
 const after=f.s.dungeons.encounter;
 assert.deepEqual([after.cursor,after.turn_action,after.round],turn);
 assert.equal(after.item_used?.v?.potion,undefined);
 const r=f.send('/avancar');assert(r.valid,r.reply);
 assert.equal(f.s.dungeons.encounter.dungeon_room,2);
}
{
 const f=setup(1),e=f.s.dungeons.encounter;
 e.yami_visit={room:1,turns:0};
 e.cursor=e.order.indexOf('p:u');
 for(const enemy of e.enemies){
  enemy.hp=enemy.max_hp=1000;enemy.level=1;enemy.stats.I=0;enemy.stats.V=0;
  e.positions['e:'+enemy.id]=6;
 }
 e.positions['p:u']=0;
 f.s.chars.u.hp=500;
 const party={u:f.s.chars.u,v:f.s.chars.v};
 e.yami_turn_ready=true;
 const first=f.R.advance(e,party);
 assert.match(first,/Yami Sukehiro entra na batalha/);
 assert.match(first,/Yami usa Corte de Trevas/);
 assert.equal(e.yami_visit.turns,1);
 assert(e.enemies.some(enemy=>enemy.hp<1000));
 assert.deepEqual(e.members,['u','v']);
 e.yami_turn_ready=true;
 assert.doesNotMatch(f.R.advance(e,party),/Yami usa/);
 e.round++;e.yami_turn_ready=true;
 assert.match(f.R.advance(e,party),/Yami usa/);
 e.round++;e.yami_turn_ready=true;
 assert.match(f.R.advance(e,party),/Yami baixa a espada/);
 assert.equal(e.yami_visit.turns,3);
 e.round++;e.yami_turn_ready=true;
 assert.doesNotMatch(f.R.advance(e,party),/Yami usa/);
}
for(const demonic of [false,true]){
 const f=setup(1);
 if(demonic)f.s.dungeons.encounter.demonic_dungeon={difficulty:1};
 f.s.chars.u.hp-=100;f.s.chars.u.mana-=100;
 assert(!f.send('/descansar').valid);
 clear(f);
 const result=f.send(demonic?'/descansarr':'/descansar');
 assert(result.valid,result.reply);
 const c=f.s.chars.u;
 assert.equal(c.hp,c.max_hp);assert.equal(c.mana,c.max_mana);assert.equal(c.rest_usage.count,1);
 assert.equal(f.s.dungeons.encounter.phase,'between_waves');
 c.rest_usage.count=4;c.hp-=80;
 const exhausted=f.send('/descansar');
 assert(!exhausted.valid);assert.match(exhausted.reply,/quatro descansos/);
 }

// The production routing guide must allow both forms during the intermission.
for(const verb of ['/descansar','/descansarr']){
 const f=setup(1);
 f.cfg.GUIDANCE_ENABLED='true';
 clear(f);
 const player=f.s.dungeons.encounter.members.find(u=>u!==f.R.partyLeader(f.s.dungeons.encounter,f.s.chars));
 f.s.chars[player].hp-=100;
 f.s.chars[player].mana-=50;
 const menu=f.send('/menu',player);
 assert(menu.valid,menu.reply);
 assert.match(menu.reply,/Descansar/);
 const result=f.send(verb,player);
 assert(result.valid,result.reply);
 assert.equal(f.s.chars[player].hp,f.s.chars[player].max_hp);
 assert.equal(f.s.chars[player].mana,f.s.chars[player].max_mana);
 assert.equal(f.s.chars[player].rest_usage.count,1);
}

// Ordinary rooms are independently drawn rather than cloned from the entrance.
{
 const f=setup(1),waves=f.s.dungeons.encounter.dungeon_waves;
 const signatures=waves.map(w=>w.enemies.map(n=>n.bestiary_id).join(','));
 assert.notEqual(signatures[0],signatures[1]);
 assert(waves.every(w=>new Set(w.enemies.map(n=>n.id)).size===w.enemies.length));
 assert.equal(waves[2].enemies.length,waves[0].enemies.length+1);
 assert.equal(waves[2].enemies.filter(n=>n.boss).length,1);
}
