/* Turno dos demônios: escolha de técnica de controle e interceptação entre inimigos. */
const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
const R=createRules(D,()=>new Date('2027-02-03T15:00:00Z'),()=>.5),cfg={MEDICAL_ENABLED:'true',BESTIARY_ENABLED:'true'};
function sala(){const chars={};for(const u of ['a','b','c','d']){const c=R.create('Teste '+u.toUpperCase(),'Fogo',['P','I','M']);Object.assign(c,{level:50,magic_version:2,specialization:'destruicao',hp:9000,max_hp:9000,mana:3000,max_mana:3000,squad:'touros-negros'});R.career(c).rank=16;chars[u]=c;}
 const s={chars,lobby:[],encounter:null,dungeons:{runs:{},portal:{id:'T',tier:2,demonic:true,status:'open',members:Object.keys(chars),close_at:0,created_at:0}}};R.ensure(s);R.dungeon.close(s,cfg);const e=s.dungeons.encounter;if(!e.positions)R.begin(e,chars);return {e,p:chars};}
let avaliadas=0;
for(const t of D.DEVIL_CONTRACTS.entities.flatMap(x=>x.techniques))for(const antes of ['physical','magic']){
 const {e,p}=sala(),n=e.enemies[0];assert(e.demonic_dungeon);e.pending=null;e.outcome=null;
 e.enemy_pressure_version=1;n.demonic_techniques=[JSON.parse(JSON.stringify(t))];n.mana=n.max_mana=9999;n.last_enemy_action=null;
 for(const u in p)e.positions['p:'+u]=12;e.positions['e:'+n.id]=0;
 (e.attack_log ||= []).push(...Object.keys(p).map((u,i)=>({id:900+i,actor_token:'p:'+u,kind:antes,success:true})));
 assert.doesNotThrow(()=>R.tactics.enemyTechnique(e,p,n,Object.keys(p)),t.id||t.name);avaliadas++;
}
const {e,p}=sala(),[alvo,guarda]=e.enemies;assert(guarda);e.positions['e:'+alvo.id]=4;e.positions['e:'+guarda.id]=5;alvo.hp=alvo.max_hp=5000;
const proteger=()=>{e.specialization_effects=[{op:'intercept',source:'e:'+guarda.id,target:'e:'+alvo.id,amount:.5,charges:1,expires_round:99,until:99,duration:9}];};
guarda.hp=guarda.max_hp=1000;proteger();assert.equal(R.tactics.effects(e,'e:'+alvo.id,'intercept').length,1);
assert.equal(R.tactics.mitigate(e,p,'e:'+alvo.id,400,'magic'),200);assert.equal(guarda.hp,800);assert.equal(R.tactics.effects(e,'e:'+alvo.id,'intercept').length,0);
guarda.hp=100;proteger();assert.equal(R.tactics.mitigate(e,p,'e:'+alvo.id,400,'physical'),200);assert.equal(guarda.hp,0);assert.equal(guarda.condition,'incapacitado');
console.log(`OK ${avaliadas} decisões de demônio e interceptação entre inimigos.`);
