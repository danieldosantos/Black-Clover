const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');const R=createRules(D,()=>new Date(),()=>.5);
function setup(){const a=R.create('Ana','Fogo',['P','I','M']),b=R.create('Bia','Terra',['F','D','V']);const n={id:1,name:'Mago',hp:500,max_hp:500,damage:200,mana:100,stats:{F:1,D:1,V:0,P:2,I:2,M:1},attack_kind:'magic',ability:'basic',bestiary_snapshot:{role:'caster'}};return {p:{a,b},n,e:{round:1,members:['a','b'],positions:{'e:1':6,'p:a':0,'p:b':-8},enemies:[n],defended:[]}};}
let {p,n,e}=setup();let choice=R.bestiary.decide(e,p,n,['a','b']);assert.equal(choice.kind,'physical');assert.equal(choice.position,2);assert.equal(choice.target,'a');assert(Math.abs(choice.position-6)<=8);
n.mana=500;choice=R.bestiary.decide(e,p,n,['a','b']);assert.equal(choice.kind,'magic');assert.equal(choice.position,6);assert.equal(n.mana,500);
p.a.stats.I=5;p.b.stats.I=0;p.b.stats.V=0;choice=R.bestiary.decide(e,p,n,['a','b']);assert.equal(choice.target,'b');
choice=R.bestiary.decide(e,p,n,['a','b'],{rooted:true});assert.equal(choice.position,6);
n.ability='guard';n.ability_ready=0;assert(!R.bestiary.turn(e,n,['a','b'],[],p).skip);assert(!n.bestiary_guard);
n.hp=100;assert(R.bestiary.turn(e,n,['a','b'],[],p).skip);assert(n.bestiary_guard);
({p,n,e}=setup());n.mana=500;n.ability='surge';p.a.hp=50;assert(!R.bestiary.prepare(e,n,'a',[],p));assert(!n.prepared);
p.a.hp=750;p.a.stats.V=1;assert(R.bestiary.prepare(e,n,'a',[],p));assert(n.prepared);
const snap=JSON.stringify({stats:n.stats,hp:n.hp,max_hp:n.max_hp,damage:n.damage,mana:n.mana});R.bestiary.decide(e,p,n,['a','b']);assert.equal(JSON.stringify({stats:n.stats,hp:n.hp,max_hp:n.max_hp,damage:n.damage,mana:n.mana}),snap);
R.bestiary.record(e,n,{target:'a',kind:'magic',reason:'alvo ao alcance'});assert.equal(e.tactical_log[0].target_token,'p:a');
console.log('OK tática: conjurador sem mana se aproxima, escolhe defesa favorável, respeita imobilização, evita guarda/prepare inúteis e preserva estatísticas.');

// A single vulnerable character must not absorb every attack when the other
// participants are within reach. Retaliation and observed threats still matter.
{
 const weak=R.create('Vulnerável','Fogo',['P','I','M']);
 const striker=R.create('Ofensivo','Fogo',['P','I','M']);striker.stats.V=2;
 const helper=R.create('Suporte','Água',['P','I','M']);helper.stats.V=2;
 const p={weak,striker,helper};
 const enemies=Array.from({length:3},(_,i)=>({id:i+1,name:'Saqueador '+(i+1),hp:2000,max_hp:2000,damage:410,mana:1000,stats:{F:1,D:1,V:0,P:2,I:2,M:1},attack_kind:'magic',bestiary_snapshot:{role:'caster',category:'humano'}}));
 const e={round:1,bestiary_version:1,members:Object.keys(p),positions:{'p:weak':0,'p:striker':0,'p:helper':0,'e:1':6,'e:2':6,'e:3':6},enemies,defended:[],attack_log:[]};
 const targets=Object.keys(p);
 assert.equal(R.bestiary.decide(e,p,enemies[0],targets).target,'weak');
 e.attack_log.push({id:1,round:1,actor_token:'e:1',target_token:'p:weak',damage:410});weak.hp-=410;
 const second=R.bestiary.decide(e,p,enemies[1],targets);assert.notEqual(second.target,'weak');
 e.attack_log.push({id:2,round:1,actor_token:'e:2',target_token:'p:'+second.target,damage:0});
 const third=R.bestiary.decide(e,p,enemies[2],targets);assert(!['weak',second.target].includes(third.target));
 assert.notEqual(R.bestiary.rankTargets(e,p,enemies[1],targets)[0],'weak');
 e.round=2;e.attack_log=[{id:3,round:2,actor_token:'p:striker',target_token:'e:1',damage:900}];
 assert.equal(R.bestiary.decide(e,p,enemies[0],targets).target,'striker');
 enemies[0].bestiary_snapshot={role:'bruiser',category:'animal'};
 assert.equal(R.bestiary.decide(e,p,enemies[0],targets).target,'striker');
 assert.equal(R.bestiary.decide(e,p,enemies[0],['weak']).target,'weak');
 assert.equal(R.bestiary.decide(e,p,enemies[0],targets,{forced:{target:'weak',kind:'magic',scale:1.5}}).target,'weak');
 e.attack_log=[];e.round=3;enemies[0].bestiary_snapshot={role:'caster',category:'humano'};R.bestiary.noteSupport(e,'helper');
 assert.equal(R.bestiary.decide(e,p,enemies[0],targets).target,'helper');
 enemies[1].prepared={target:'weak',kind:'magic'};
 assert.notEqual(R.bestiary.rankTargets(e,p,enemies[0],targets)[0],'weak');
 console.log('OK seleção de alvos: distribuição, ameaça ofensiva, retaliação, suporte, reserva de ataque preparado e combate solo.');
}
{
 const p=partyForScene(),e=R.encounter(Object.values(p),'normal',null,2,'defense-d20-v1',1,{enabled:true,creature_ids:['B06']});
 function partyForScene(){return {u:R.create('Provocador','Fogo',['P','I','M']),v:R.create('Aliado','Água',['P','I','M'])};}
 e.members=Object.keys(p);R.begin(e,p);e.phase='combat';e.positions['p:u']=0;e.positions['e:1']=6;
 const state={chars:p,lobby:[],encounter:e},cfg={ADMIN_JIDS:'admin',RULESET_APPROVED:'true',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d'};
 const r=R.handle(state,'u','a','/cena alvo 1 "Covarde, lute comigo!"',cfg);
 assert(r.valid,r.reply);assert.match(r.reply,/provocação foi percebida/i);const saved=r.state.encounter.enemies[0].target_provocations.u;
 assert.equal(saved.round,e.round);
 assert.equal(r.state.chars.u.mana,state.chars.u.mana);
 const repeat=R.handle(r.state,'u','a','/cena alvo 1 "Covarde, lute comigo!"',cfg);assert.deepEqual(repeat.state.encounter.enemies[0].target_provocations.u,saved);
 console.log('OK provocação explícita registrada sem gastar ação ou acumular bônus por repetição.');
}
