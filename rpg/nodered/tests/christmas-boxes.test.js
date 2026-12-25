const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json'),{CHRISTMAS_BOXES}=require('../src/holiday-rewards');
let time=Date.parse('2026-12-26T15:00:00Z'),rnd=()=>.5;
const cfg={TIMED_TRAINING_ENABLED:'true',FESTIVALS_ENABLED:'true',RULESET_APPROVED:'true',SHEETS_GROUP_JID:'s',ADVENTURE_GROUP_JID:'a',GRIMOIRE_GROUP_JID:'g',SHOP_GROUP_JID:'m',DUNGEON_GROUP_JID:'d',ANNOUNCEMENT_GROUP_JID:'b',ADMIN_JIDS:'x'};
const R=createRules(D,()=>new Date(time),()=>rnd()),at=t=>{time=Date.parse(t);};
const fresh=(level=20)=>{const s={chars:{u:R.create('Aprendiz','Fogo',['P','I','M']),v:R.create('Outro','Fogo',['P','I','M'])},lobby:[]};R.ensure(s);for(const c of Object.values(s.chars)){c.level=level;c.squad='touros-negros';}return s;};
const run=(s,text,g='s',u='u')=>R.handle(s,u,g,text,cfg);
for(const b of Object.values(CHRISTMAS_BOXES))assert.equal(Object.values(b.chances).reduce((a,c)=>a+c),1000);
// Período exato em São Paulo.
for(const [t,active,open] of [['2026-12-24T02:59:59Z',false,false],['2026-12-24T03:00:00Z',true,true],['2027-01-01T02:59:59Z',true,true],['2027-01-01T03:00:00Z',false,true],['2027-01-08T02:59:59Z',false,true],['2027-01-08T03:00:00Z',false,false],['2027-12-24T03:00:00Z',true,true]]){const p=R.holidayRewards.boxes(new Date(t));assert.deepEqual([p.active,p.openable],[active,open],t);}
assert.equal(R.holidayRewards.boxes(new Date('2027-01-03T12:00:00Z')).id,'caixas-natal-2026');
// Conclusões pelas mesmas funções do jogo: missão, vitória parcial, derrota, fuga, repetição e masmorra.
at('2026-12-26T15:00:00Z');
function quest(id,change=()=>{}){const s=fresh(40);for(const c of Object.values(s.chars))c.career={...(c.career||{}),rank:6};s.lobby=['u','v'];R.questStart(s,id);const e=s.encounter;e.outcome='vitória';e.escaped=['v'];change(e);const text=R.questFinish(s);return {s,text,u:s.chars.u.christmas_boxes,v:s.chars.v.christmas_boxes};}
for(const [id,kind] of [['Q01','facil'],['R04','missao'],['R05','missao']]){const q=quest(id);assert.deepEqual(q.u.pending.map(b=>b.kind),[kind],id);assert(!q.v,'quem fugiu não ganha');assert.match(q.text,/ganhou 1 Caixa de Natal/);R.questFinish(q.s);assert.equal(q.u.pending.length,1);}
assert(!quest('Q01',e=>{e.outcome='retirada ou derrota';}).u);
assert(!quest('Q01',e=>{e.objective_state={result:'partial',contributions:{u:{actions:1}}};}).u,'parcial não ganha');
{
 const s=fresh(),e=R.encounter(Object.values(s.chars),'normal');Object.assign(e,{members:['u','v'],escaped:['v'],dungeon_run:'DG-T',dungeon_tier:1,outcome:'vitória'});
 s.dungeons={encounter:e,runs:{'DG-T':{id:'DG-T',tier:1,status:'active',members:['u','v'],eligible_members:[],squads:{'touros-negros':{members:['u','v'],fame:1,merits:1,stars:0}},rewards:{treasure:'Relíquia de teste',rarity:'raro',coins:1,merits:1,fame:1,stars:0,xp:1},awards:{}}}};
 const text=R.dungeon.finish(s);assert.deepEqual(s.chars.u.christmas_boxes.pending.map(b=>b.kind),['masmorra'],text);assert(!s.chars.v.christmas_boxes);R.dungeon.finish(s);assert.equal(s.chars.u.christmas_boxes.pending.length,1);
}
// Sem limite diário; repetição da mesma vitória, virada do dia e comandos.
at('2026-12-26T15:00:00Z');let s=fresh();
for(let i=0;i<7;i++)R.christmasBoxes.grant(s,['u'],'quest:'+i,'missao');R.christmasBoxes.grant(s,['u'],'quest:1','missao');
assert.equal(s.chars.u.christmas_boxes.pending.length,7);
at('2026-12-27T15:00:00Z');R.christmasBoxes.grant(s,['u'],'quest:1','missao');assert.equal(s.chars.u.christmas_boxes.pending.length,7);R.christmasBoxes.grant(s,['u'],'dungeon:9','masmorra');assert.equal(s.chars.u.christmas_boxes.pending.length,8);
let r=run(s,'/caixas');assert(r.valid);assert.match(r.reply,/7 × Caixa de Natal Rara/);assert.match(r.reply,/Ganhas hoje: 1\./);assert(!run(s,'/abrir-caixa','m').valid);
assert(!run(s,'/abrir-caixa','s','v').valid);
r=run(s,'/abrir-caixa','a');assert(r.valid,r.reply);assert.equal(r.state.chars.u.christmas_boxes.pending.length,7);assert.equal(Object.values(r.state.chars.u.inventory).reduce((a,b)=>a+b,0)-Object.values(s.chars.u.inventory||{}).reduce((a,b)=>a+b,0),1);assert.equal(r.state.chars.u.item_events.at(-1).action,'christmas_box');
assert(run(s,'/menu').reply.includes('Caixa de Natal'));
r=run(r.state,'/abrir-caixa todas');assert(r.valid,r.reply);assert.equal(r.state.chars.u.christmas_boxes.pending.length,0);assert(!run(r.state,'/abrir-caixa').valid);assert(!run(r.state,'/menu').reply.includes('Caixa de Natal'));
// Prazo.
at('2027-01-05T15:00:00Z');assert(run(s,'/abrir-caixa').valid);assert.equal(R.christmasBoxes.grant(s,['v'],'quest:z','missao'),'');
at('2027-01-09T15:00:00Z');assert(!run(s,'/abrir-caixa').valid);
at('2026-12-26T15:00:00Z');for(const g of ['s','a'])assert.match(run(fresh(),'/evento natal',g).reply,/lendário 0,5%/);assert.match(run(fresh(),'/eventos','a').reply,/caixas de natal/);
// Conjunto de prêmios e distribuição.
const banned=new Set(D.ITEMS.filter(i=>['reserved','ranking'].includes(i.source)).map(i=>i.id));
for(const lv of [1,20,70])for(const k of ['consumivel','comum','incomum','raro','epico','lendario']){const p=R.christmasBoxes.pool({level:lv,inventory:{}},k);assert(p.length,k+lv);assert(p.every(i=>!banned.has(i.id)&&i.rarity!=='especial'));if(p.some(i=>i.level<=lv))assert(p.every(i=>i.level<=lv));}
rnd=Math.random;const n=20000,hit={};s=fresh(70);s.chars.u.christmas_boxes={event:'caixas-natal-2026',sequence:0,pending:Array.from({length:n},(_,i)=>({id:'CX'+i,kind:'masmorra',run:'r'+i})),opened:[],runs:[],day:'2026-12-26',today:0};
const c=s.chars.u;for(let i=0;i<n/10;i++){c.inventory={};c.item_events=[];const out=R.items.command(s,'u','s','/abrir-caixa todas',cfg);assert(out);}
for(const o of c.christmas_boxes.opened)hit[o.category]=(hit[o.category]||0)+1;
for(const [k,w] of Object.entries(CHRISTMAS_BOXES.masmorra.chances))assert(Math.abs(hit[k]/n-w/1000)<.015,k+' '+hit[k]/n);
// Avisos anuais: um único aviso de início, junto com o Natal em Dobro, e um de encerramento.
const tick=(st,t)=>{at(t);return R.holidayRewards.tick(st,cfg);},keys=x=>x.map(n=>n.key);
let a={};let first=tick(a,'2026-12-24T03:01:00Z');assert.deepEqual(keys(first),['natal-2026:open']);assert(first[0].body.includes('Caixas de Natal'));
assert.equal(tick(a,'2026-12-24T23:00:00Z').length,0);tick(a,'2026-12-25T22:00:00Z');tick(a,'2026-12-31T04:00:00Z');
assert.deepEqual(keys(tick(a,'2027-01-01T03:01:00Z')),['caixas-natal-2026:close']);assert.equal(tick(a,'2027-01-01T04:01:00Z').length,0);
assert.deepEqual(keys(tick(a,'2027-12-24T03:01:00Z')),['natal-2027:open']);assert(!keys(tick({},'2027-01-02T12:00:00Z')).some(k=>k.startsWith('caixas')));
console.log('Caixas de Natal: período, limite, sem duplicar, abertura, prazo, prêmios e chances OK.',hit);
