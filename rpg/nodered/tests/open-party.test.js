// Missões diárias: qualquer número de jogadores, com desafio congelado no início conforme o grupo.
const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
const {character}=require('../tools/evaluate_balance');
const cfg={RULESET_APPROVED:'true',ADVENTURE_GROUP_JID:'a',SHEETS_GROUP_JID:'s',COMBAT_VERSION:'2',HIT_SYSTEM:'defense-d20-v1',BESTIARY_ENABLED:'true',MEDICAL_ENABLED:'true',ADMIN_JIDS:'admin'};
const make=()=>createRules(D,()=>new Date('2026-12-02T15:00:00Z'),()=>.42);
function party(R,size,level=60){const s={chars:{},lobby:[],encounter:null};for(let i=0;i<size;i++){const c=character(R,level,'destruicao','referencia',i);c.name='Jogador '+(i+1);R.career(c).rank=16;c.squad='touros-negros';s.chars['p'+i]=c;}s.squads=Object.fromEntries(D.SQUADS.map(x=>{const id=Array.isArray(x)?x[0]:x.id;return [id,{name:Array.isArray(x)?x[1]:x.name,fame:0,merits:0,stars:0,completed:[]}];}));s.lobby=Object.keys(s.chars);return s;}
const start=(R,size,id='R13',level=60)=>{const s=party(R,size,level);return {s,e:R.questStart(s,id,2,'defense-d20-v1',1,{enabled:true})};};

{const daily=Object.values(D.QUESTS).filter(q=>q.repeatable);assert.equal(daily.length,25);for(const q of daily)assert(q.open_party===true&&q.min_party===1,q.id);
 const closed=Object.values(D.QUESTS).filter(q=>!q.open_party).map(q=>q.id).sort();assert.deepEqual(closed,['O01','O02','O03','Q29','Q30','Q31']);for(const q of Object.values(D.QUESTS).filter(q=>q.open_party))assert.equal(q.min_party,1,q.id);
 console.log('OK diárias, Q01–Q22, Q27 e Q28 aceitam grupo livre; objetivos O e raids não mudam');}

{for(const [size,foes]of [[1,1],[2,2],[4,4],[8,8],[12,8],[15,10],[20,14]]){const R=make(),{e}=start(R,size);assert.equal(e.enemies.length,foes,'grupo '+size);assert.equal(e.members.length,size);assert.equal(e.party_scale.size,size);assert(e.enemies.every(n=>n.hp===n.max_hp&&n.hp>0));}
 console.log('OK quantidade de inimigos acompanha o grupo, com teto entre 8 e 12 jogadores');}

{const R=make(),s=party(R,12);s.lobby=[];const send=(u,t)=>R.questSelection.command(s,u,'a',t,cfg);send('p0','/selecionar R13');const id=s.quest_expeditions.entries[0].id;for(let i=1;i<12;i++)send('p'+i,'/entrar '+id);
 assert.equal(s.quest_expeditions.entries[0].members.length,12);assert(send('p0','/fila').includes('Participantes (12)'));assert(send('p0','/quest R13').includes('qualquer número de jogadores'));
 send('p0','/iniciar');assert.equal(s.encounter.members.length,12);assert.throws(()=>send('p0','/entrar '+id));
 console.log('OK doze jogadores entram pela fila e ninguém entra depois do início');}

{const R=make(),s=party(R,9,75);assert.throws(()=>R.questStart(s,'Q29',2,'defense-d20-v1',1,{enabled:true}),/3–8 jogadores/);
 const t=party(R,1,75);assert.throws(()=>R.questStart(t,'Q29',2,'defense-d20-v1',1,{enabled:true}),/3–8 jogadores/);
 const lower=party(R,1,40);assert.throws(()=>R.questStart(lower,'R13',2,'defense-d20-v1',1,{enabled:true}),/nível 60/);
 console.log('OK raids mantêm 3–8 e o nível mínimo continua valendo');}

{const R=make(),{s,e}=start(R,4);for(const n of e.enemies)for(const c of Object.values(s.chars)){const armor=R.items.stat(c,'V')*100;assert(R.bestiary.pressureRaw(e,n,c,1e6)-armor<=Math.ceil(c.max_hp*.50));assert(R.bestiary.pressureRaw(e,n,c,1e6,{prepared:true})-armor<=Math.ceil(c.max_hp*.75));}
 console.log('OK golpe comum até 50% e preparado até 75% da vida máxima, antes de crítico');}

{const R=make(),weak=party(R,1);for(const a of Object.keys(weak.chars.p0.stats))weak.chars.p0.stats[a]=Math.min(1,weak.chars.p0.stats[a]);const low=R.questStart(weak,'R13',2,'defense-d20-v1',1,{enabled:true}),{e}=start(R,1);assert(low.party_scale.damage<e.party_scale.damage);
 console.log('OK grupo menos treinado recebe pressão menor');}

{const R=make(),s=party(R,2),plain=R.encounter(Object.values(s.chars),'dificil',null,2,'defense-d20-v1',1,{enabled:true,source:'quest'});assert.equal(plain.party_scale,undefined);assert.equal(plain.enemies.length,2);
 assert.throws(()=>R.encounter(Object.values(party(R,9).chars),'dificil',null,2,'defense-d20-v1',1,{enabled:true}),/1 a 8/);
 console.log('OK encontros fora das diárias não recebem a escala');}

{const R=make(),s=party(R,12),healer=character(R,60,'recuperacao','referencia',0);Object.assign(healer,{name:'Curandeiro',squad:'touros-negros'});R.career(healer).rank=16;s.chars.p0=healer;const e=R.questStart(s,'R13',2,'defense-d20-v1',1,{enabled:true});R.begin(e,s.chars);assert.equal(e.order.length,20);e.cursor=e.order.indexOf('p:p0');e.pending=null;e.turn_action=false;e.turn_moved=false;
 const heal=R.specializations.known(healer,e).find(t=>t.kind==='heal'&&t.target_mode==='ally');assert(heal);s.chars.p11.hp=100;e.positions['p:p11']=e.positions['p:p0'];R.useTechnique(e,s.chars,'p0',heal.id,'a12');assert(s.chars.p11.hp>100);console.log('OK aliados a9 em diante podem ser alvo');}

{const R=make();for(const [id,level]of [['Q01',1],['Q06',2],['Q12',5],['Q18',60],['Q22',100],['Q27',60],['Q28',70]])for(const size of [1,12]){const {e}=start(R,size,id,level);assert.equal(e.members.length,size);assert.equal(e.enemies.length,size===1?1:8,id);assert.equal(e.party_scale.size,size);}
 const low=start(R,1,'Q06',2).e,high=start(R,1,'Q14',20).e;assert(low.party_scale.damage<1&&high.party_scale.damage>1);
 console.log('OK missões únicas liberadas começam com 1 e com 12 jogadores');}

{const R=make(),s=party(R,1);s.lobby=[];const send=(u,t)=>R.questSelection.command(s,u,'a',t,cfg);send('p0','/selecionar Q27');const x=s.quest_expeditions.entries[0];x.quest.min_party=2;delete x.quest.open_party;
 const text=send('p0','/fila');assert(text.includes('Participantes (1)')&&!text.includes('Faltam'));send('p0','/iniciar');assert.equal(s.encounter.members.length,1);
 console.log('OK expedição criada antes da mudança usa a regra atual');}
