const assert=require('node:assert/strict');
const {createRules}=require('../src/rules'),D=require('../src/catalog.json');
let draws=[];
const R=createRules(D,()=>new Date('2026-12-19T15:00:00Z'),()=>draws.shift()??.5);
const a=R.create('Cavaleiro','Fogo',['D','I','P']),b=R.create('Aliado','Água',['D','I','P']);
a.stats.D=a.stats.I=5;const p={a,b};
const e=R.encounter(Object.values(p),'normal',null,2,'defense-d20-v1',1,{enabled:true,creature_ids:['B06']});e.members=Object.keys(p);
for(const n of e.enemies){n.stats.D=n.stats.I=0;n.hp=n.max_hp=1000;}
const tokens=['p:a','p:b','e:1','e:2'];
draws=[0,.7,.95,.4,.1,.2,.3];e.order=R.rollInitiative(e,p,tokens);
assert.equal(e.order[0],'e:1');assert.equal(new Set(e.order).size,tokens.length);
assert.equal(e.initiative_rolls.find(r=>r.token==='p:a').total,11);
assert.equal(e.initiative_rolls.find(r=>r.token==='e:1').total,20);
draws=[.95,.4,0,.2,.1,.2,.3];e.order=R.rollInitiative(e,p,tokens);assert.equal(e.order[0],'p:a');
// Real opening retains its roll across subsequent turns and status reads.
delete e.order;draws=[];R.begin(e,p);const order=[...e.order],rolls=JSON.stringify(e.initiative_rolls);R.board(e,p);R.begin(e,p);assert.deepEqual(e.order,order);assert.equal(JSON.stringify(e.initiative_rolls),rolls);
assert.match(R.board(e,p),/Iniciativa: .*\(\d+\+\d+=\d+\)/);
const n=e.enemies[0];e.phase='combat';e.round=2;e.positions['e:1']=6;e.positions['e:2']=6;delete e.enemy_team_dialogue;
const hp=n.hp,mana=n.mana;
const dialogue=R.enemyVoices.teamExchange(e,p,n,{action:'attack',target:'a',kind:'physical'});
assert.match(dialogue,/para Bandido da estrada 2/);assert.match(dialogue,/Cavaleiro/);assert.match(dialogue,/responde:/);assert.equal(n.hp,hp);assert.equal(n.mana,mana);
assert.equal(R.enemyVoices.teamExchange(e,p,n,{action:'attack',target:'a',kind:'physical'}),'');
e.round++;assert.equal(R.enemyVoices.teamExchange(e,p,n,{action:'attack',target:'a',kind:'physical'}),'');assert(R.enemyVoices.teamExchange(JSON.parse(JSON.stringify(e)),p,n,{action:'prepare',target:'a'}));e.round+=2;const next=R.enemyVoices.teamExchange(e,p,n,{action:'attack',target:'a',kind:'physical'});assert(next);assert.notEqual(next,dialogue);
e.round++;e.enemies[1].hp=0;assert.equal(R.enemyVoices.teamExchange(e,p,n,{action:'attack',target:'a'}),'');e.enemies[1].hp=1000;
e.enemies[1].bestiary_snapshot=D.BESTIARY.find(x=>x.id==='B01');assert.equal(R.enemyVoices.teamExchange(e,p,n,{action:'attack',target:'a'}),'');
// Drive the normal PvE turn loop so the exchange is actually present in the reply.
e.enemies[1].bestiary_snapshot=D.BESTIARY.find(x=>x.id==='B06');e.order=['e:1','p:a','p:b','e:2'];e.cursor=0;e.pending=null;e.round+=3;e.positions['p:a']=4;e.positions['p:b']=4;e.outcome=null;n.attack_kind='physical';n.damage=10;n.ability='basic';delete n.tactic;delete n.tactical_preparation;delete n.prepared;
const reply=R.advance(e,p);assert.match(reply,/responde:/);
console.log('OK iniciativa aleatória com D/I, persistência e fala coordenada durante o turno real; sem recursos extras ou animais falando.');
