const assert=require('node:assert/strict');
const {createRules}=require('../src/rules');
const catalog=require('../src/catalog.json');
const u='111@lid',v='222@lid';
const cfg={RULESET_APPROVED:'true',ADMIN_JIDS:u,ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',COMBAT_VERSION:'2'};
function fixture(quest='Q01'){
  let now=Date.parse('2026-12-05T19:00:00Z');
  const R=createRules(catalog,()=>new Date(now),()=>.9);
  let s={chars:{[u]:R.create('Ana','Fogo',['D','P','I']),[v]:R.create('Bia','Vento',['D','P','I'])},lobby:[u,v]};
  R.ensure(s);
  for(const c of Object.values(s.chars))c.squad='touros-negros';
  R.questStart(s,quest,2,'defense-d20-v1');
  if(s.encounter.phase==='approach'){
    const result=R.handle(s,u,'a','/abordagem frontal',cfg);
    assert(result.valid,result.reply);
    s=result.state;
  }
  if(s.encounter.phase!=='objective'&&!s.encounter.order)R.board(s.encounter,s.chars);
  return {R,s,tick:state=>R.handleTurnClock(state,cfg),time:ms=>{now+=ms;}};
}
for(const channel of ['ADVENTURE','DUNGEON']){
  const f=fixture(),e=f.s.encounter;
  Object.assign(e,{order:['p:'+u,'p:'+v,...e.order.filter(t=>t.startsWith('e:'))],cursor:0,turn_action:true});
  if(channel==='DUNGEON'){f.s.dungeons={encounter:e,runs:{},attempts:{}};f.s.encounter=null;}
  const first=f.tick(f.s).state;
  f.time(179999);
  const saved=JSON.parse(JSON.stringify(first));
  const query=f.R.handle(saved,u,cfg[channel+'_GROUP_JID'],'/status',cfg);
  assert.equal(query.state.turn_deadlines[channel].deadline,first.turn_deadlines[channel].deadline);
  assert.equal(f.tick(query.state).notifications.length,0);
  f.time(1);
  assert.match(f.R.handle(saved,u,cfg[channel+'_GROUP_JID'],'/fim',cfg).reply,/prazo de 3 minutos/);
  const advanced=f.tick(saved);
  const next=channel==='DUNGEON'?advanced.state.dungeons.encounter:advanced.state.encounter;
  assert.equal(next.order[next.cursor],'p:'+v);
  assert.equal(next.round,e.round);
  assert.equal(advanced.notifications.filter(n=>n.key.startsWith('turn-timeout:')).length,1);
  assert.equal(f.tick(advanced.state).notifications.length,0);
}
{
  const f=fixture('O01');
  const first=f.tick(f.s).state;
  f.time(180000);
  const r=f.tick(first);
  assert.equal(r.state.encounter.cursor,1);
  assert.equal(r.state.encounter.objective_state.log.length,0);
}
{
  const f=fixture();
  f.s.encounter.continuity={paused:{at:0}};
  const first=f.tick(f.s).state;
  f.time(181000);
  assert.equal(f.tick(first).notifications.length,0);
  assert.equal(first.turn_deadlines,undefined);
}
{
  const f=fixture(),e=f.s.encounter,enemy=e.enemies[0];
  e.cursor=e.order.indexOf('e:'+enemy.id);
  e.pending={enemy:enemy.id,target:u,raw:1,speed:0,boosted:false,kind:'físico',intent:'nao-letal'};
  const first=f.tick(f.s).state;
  f.time(180000);
  const r=f.tick(first);
  assert(r.notifications.some(n=>n.body.includes('reação resolvida sem defesa')));
  assert.notDeepEqual(r.state.encounter.pending,e.pending);
}
console.log('Prazo de turno validado em quest, masmorra e objetivos, sem reset por consulta ou duplicação.');
