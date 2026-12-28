/* Dificuldade de quests e masmorras por nível e tamanho do grupo (regra 5e). */
const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),{character}=require('../tools/evaluate_balance'),D=require('../src/catalog.json');
const CFG={DUNGEON_GROUP_JID:'dg',ADVENTURE_GROUP_JID:'dg',RULESET_APPROVED:'true',MEDICAL_ENABLED:'true',BESTIARY_ENABLED:'true',CRITICAL_HITS_ENABLED:'true'};
const motor=(on,sorte=.5)=>{const R=createRules(D,()=>new Date('2027-02-03T15:00:00Z'),()=>sorte);R.combat5e.prepare({},on?{COMBAT_5E_ENABLED:'true'}:{});return R;};
const grupo=(R,niveis,estilo='destruicao')=>niveis.map((n,i)=>character(R,n,estilo,'referencia',i));
const R=motor(true),C=R.combat5e;
// Tabela completa, positiva e do tamanho certo.
for(const [tipo,t] of Object.entries(C.DESAFIO)){if(['tamanhos','niveis'].includes(tipo))continue;assert(t.length===1||t.length===C.DESAFIO.niveis.length,tipo);for(const l of t){assert.equal(l.length,C.DESAFIO.tamanhos.length,tipo);for(const k of l)assert(k>.15&&k<2,tipo+' '+k);}}
// Todo nível e tamanho responde; dificuldade demoníaca sobe de 1 a 4.
for(const n of [1,5,17,42,63,91,100])for(const tam of [1,2,3,5,8]){const g=grupo(R,Array(tam).fill(n)),k=[1,2,3,4].map(x=>C.desafio('demoniaca_'+x,g));assert(k.every(Number.isFinite));assert(k[0]>k[1]&&k[1]>k[2]&&k[2]>k[3],'multiplicador menor porque os demônios de escalão maior já têm ficha mais forte');}
// Grupo de níveis misturados usa a mediana; sozinho, quem defende recebe desafio menor.
assert.equal(C.desafio('quest_normal',grupo(R,[1,50,100])),C.desafio('quest_normal',grupo(R,[50,50,50])));
assert(C.desafio('quest_dificil',grupo(R,[60],'protecao'))<C.desafio('quest_dificil',grupo(R,[60])));
assert.equal(C.desafio('quest_dificil',grupo(R,[60,60],'protecao')),C.desafio('quest_dificil',grupo(R,[60,60])));
// Quest e masmorra marcam o encontro; despertar e ritual seguem com a calibração própria.
const ctx={enabled:true,source:'quest',critical_hits:true},luta=x=>R.encounter(grupo(R,[50]),'normal',null,2,'defense-d20-v1',1,{...ctx,...x});
assert.equal(luta({}).desafio_version,1);assert.equal(luta({awakening:true}).desafio_version,undefined);assert.equal(luta({source:'devil_ritual'}).desafio_version,undefined);assert.equal(luta({source:'adventure'}).desafio_version,1);
// Barreira: teto só nos encontros marcados.
assert.equal(R.barrierLimit({desafio_version:1},500,600),300);assert.equal(R.barrierLimit({desafio_version:1},1000,500),500);assert.equal(R.barrierLimit({},500,600),600);
function porta(on,demonic,nivel=90,tam=1){const M=motor(on,.99),p={};grupo(M,Array(tam).fill(nivel)).forEach((c,i)=>{M.career(c).rank=16;c.squad='touros-negros';p['p'+i]=c;});const antiga=character(M,2,'controle');antiga.element='Neve';
 const s={chars:p,lobby:[],encounter:null,...(demonic?{demonic_vessels:{V1:{id:'V1',devil_id:'DV03',sheet:antiga,created_at:0}}}:{}),dungeons:{runs:{},portal:{id:'DG-T',tier:1,demonic,status:'open',members:Object.keys(p),close_at:0,created_at:0}}};M.dungeon.close(s,CFG);return s.dungeons.encounter;}
// Demoníaca sozinho: chefe inteiro e a cópia de nível 2 na força da sala, sem tomar metade do chefe.
{const e=porta(true,true),[a,b,c]=e.dungeon_waves,chefe=c.enemies[0],copia=c.enemies.at(-1);assert.equal(e.demonic_dungeon.difficulty,4);assert.equal(e.desafio_version,1);assert(chefe.boss);assert(copia.vessel_id);assert.equal(c.enemies.length,2);
 assert(chefe.max_hp>a.enemies[0].max_hp*1.5);assert(copia.level>50,'nível da cópia '+copia.level);assert(copia.damage<chefe.damage&&copia.damage>chefe.damage*.2);assert(b.enemies[0].max_hp>a.enemies[0].max_hp);assert(c.enemies.every(n=>n.companion===undefined));}
// Com a chave desligada, a regra antiga continua igual.
{const e=porta(false,true),c=e.dungeon_waves[2].enemies;assert.equal(e.desafio_version,undefined);assert.equal(c.at(-1).level,2);}
for(const tam of [1,4]){const e=porta(true,false,50,tam);assert.equal(e.dungeon_waves.length,3);assert(e.dungeon_waves.every(w=>w.enemies.length&&w.enemies.every(n=>n.max_hp>0&&n.damage>0)));}
console.log('Desafio: tabela por nível e grupo, chefe solo inteiro, cópia na força da sala, teto da barreira e regra antiga preservada.');
