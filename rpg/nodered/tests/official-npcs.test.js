const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
let date='2026-11-12';const R=createRules(D,()=>new Date(date+'T15:00Z'),()=>.99);
const cfg={RULESET_APPROVED:'true',ADMIN_JIDS:'admin',SHEETS_GROUP_JID:'s',GRIMOIRE_GROUP_JID:'g',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',ARENA_GROUP_JID:'r',TIMED_TRAINING_ENABLED:'true',BESTIARY_ENABLED:'true'};
function base(){let s={chars:{u:R.create('Mago','Fogo',['P','I','D'])},lobby:[]};R.ensure(s);s.chars.u.level=60;return s;}
const send=(s,t,u='u',g='s')=>R.handle(s,u,g,t,cfg);
function ok(s,t,u='u',g='s'){const r=send(s,t,u,g);assert(r.valid,r.reply);return r.state;}
function no(s,t,u='u',g='s'){const r=send(s,t,u,g);assert(!r.valid,t);assert.deepEqual(r.state,s);}
assert.equal(D.OFFICIAL_NPCS.entries.length,87);assert.equal(new Set(D.OFFICIAL_NPCS.entries.map(n=>n.id)).size,87);
let s=base();assert.equal(Object.keys(s.official_npcs.npcs).length,87);s.offices={'capitao:touros-negros':'u'};R.ensure(s);assert.equal(s.offices['capitao:touros-negros'],'u');assert(s.squads['touros-negros'].official_npc_ids.length>10);
for(const n of D.OFFICIAL_NPCS.entries){assert(!n.squad_id||D.SQUADS.some(([id])=>id===n.squad_id));assert(send(s,'/formacao '+n.id).valid);if(n.status!=='disponivel')no(s,'/treinar-com '+n.id+' P | Treinamento prolongado sob a supervisão do mentor selecionado.');}
const mentor=D.OFFICIAL_NPCS.entries.find(n=>n.status==='disponivel'&&n.advanced.includes('pele')&&n.mission_template);
for(let day=12;day<=14;day++){date='2026-11-'+day;s=ok(s,`/treinar-com ${mentor.id} pele | Pratico o controle da camada de mana durante uma travessia supervisionada.`);no(s,`/treinar-com ${mentor.id} pele | Repito o controle de mana durante outra travessia supervisionada.`);}
no(s,`/prova-mentor Mago | ${mentor.id} | pele | absent`,'admin');
s.quest_runs.proof={status:'completed',awarded:true,eligible_members:['u'],quest_id:'Q01',rewards:{official_npc_id:mentor.id}};
s=ok(s,`/prova-mentor Mago | ${mentor.id} | pele | proof`,'admin');s=ok(s,'/controle aprender pele');assert(s.chars.u.mana_control.learned.pele);assert.equal(s.chars.u.mentorship.records.length,3);
const old=base(),after=JSON.parse(JSON.stringify(old));after.quest_runs.test={status:'completed',eligible_members:['u'],rewards:{official_npc_id:mentor.id}};R.officialNpcs.completed(old,after);assert.equal(after.official_npcs.npcs[mentor.id].relations.u.trust,2);R.officialNpcs.completed(old,after);assert.equal(after.official_npcs.npcs[mentor.id].relations.u.trust,2);
for(const b of D.BESTIARY.slice(25)){const c=R.create('Teste','Fogo',['P','I','M']);c.level=b.min_level;const e=R.encounter([c],'normal',null,2,'defense-d20-v1',0,{enabled:true,creature_ids:[b.id]});assert(e.enemies.every(n=>n.bestiary_id===b.id&&n.hp>0&&n.damage>0));assert(['basic','guard','charge','surge'].includes(b.skill));assert(b.habitats.every(h=>['rural','agua','montanha','ruinas','caverna','floresta','pantano','qualquer'].includes(h)),b.id+': '+b.habitats);}
console.log('NPCs oficiais: 87 cadastros, esquadrões, serviços, restrições, mentoria, prova e idempotência; 14 criaturas geradas em combate OK.');
s=base();s.chars.u.squad='touros-negros';s.chars.v=R.create('Companheiro','Agua',['P','I','D']);s.chars.v.squad='touros-negros';s.chars.v.level=60;s.lobby=['u','v'];const issuer=D.OFFICIAL_NPCS.entries.find(n=>n.mission_template==='Q01'&&n.status==='disponivel');no(s,'/iniciar-missao-npc '+issuer.id,'u','a');s=ok(s,'/iniciar-missao-npc '+issuer.id,'admin','a');assert.equal(s.quest_runs[s.encounter.quest_run].rewards.official_npc_id,issuer.id);assert(R.npcs.visible(s,'a',s.encounter,'u').some(n=>n.id===issuer.id));assert(s.encounter.order.length>0);
console.log('Missão oficial: autoridade, iniciativa e contexto público do solicitante OK.');
