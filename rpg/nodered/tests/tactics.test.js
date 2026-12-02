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
