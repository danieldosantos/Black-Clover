/* Chave COMBAT_5E_ENABLED: desligada por padrão, lida a cada comando e sem vazar para o próximo. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createRules}=require('../src/rules'),{character}=require('../tools/evaluate_balance'),D=require('../src/catalog.json');
const base={RULESET_APPROVED:'true',MEDICAL_ENABLED:'true',BESTIARY_ENABLED:'true',CRITICAL_HITS_ENABLED:'true',COMBAT_VERSION:'2',HIT_SYSTEM:'defense-d20-v1',ADMIN_JIDS:'u',ARENA_ENABLED:'true',MAGIC_SPECIALIZATIONS_ENABLED:'true',SHEETS_GROUP_JID:'s',ADVENTURE_GROUP_JID:'a',ARENA_GROUP_JID:'r',DUNGEON_GROUP_JID:'d',GRIMOIRE_GROUP_JID:'g'};
function aventura(chave){const R=createRules(D,()=>new Date('2027-02-03T15:00:00Z'),()=>.5),c=character(R,20,'fisico');c.squad='touros-negros';let s={chars:{u:c},lobby:[]};R.ensure(s);const cfg={...base,...(chave===undefined?{}:{COMBAT_5E_ENABLED:chave})};
 for(const t of ['/entrar','/iniciar normal']){const r=R.handle(s,'u','a',t,cfg);assert(r.valid,t+': '+r.reply);s=r.state;}return {R,s,cfg,antes:c};}
const semHora=s=>JSON.stringify(s.encounter);
const desligada=aventura(undefined);
for(const chave of ['false','','TRUE'])assert.equal(semHora(aventura(chave).s),semHora(desligada.s),'valor '+JSON.stringify(chave));
assert(!desligada.s.encounter.combate_5e);assert(!desligada.s.encounter.enemies[0].ficha_5e);assert.equal(desligada.s.chars.u.max_hp,desligada.antes.max_hp);
const ligada=aventura('true'),n=ligada.s.encounter.enemies[0];
assert.equal(ligada.s.encounter.combate_5e,1);assert.equal(n.max_hp,Math.ceil(n.ficha_5e.hp*ligada.R.combat5e.desafio("quest_normal",[ligada.antes])));assert(ligada.s.chars.u.max_hp>ligada.antes.max_hp);
// A chave vale só durante o comando, mesmo quando ele é recusado ou falha.
assert.equal(ligada.R.combat5e.on,false);assert(!ligada.R.handle(ligada.s,'x','a','/acao atacar 1',ligada.cfg).valid);assert.equal(ligada.R.combat5e.on,false);
assert.throws(()=>ligada.R.handle(null,'u','a','/status',ligada.cfg));assert.equal(ligada.R.combat5e.on,false);
const c=ligada.antes;assert.equal(ligada.R.defenses(c).physical_defense,10+c.stats.D+ligada.R.training(c)+ligada.R.items.bonuses(c).physical_defense);
// Pacote gerado: módulo presente nas regras e chave ligada na aba; sem a variável, o código assume desligada.
const flow=JSON.parse(fs.readFileSync(path.join(__dirname,'../black-clover-completo.json'))),chave=flow.find(x=>x.id==='bc-full-tab').env.find(x=>x.name==='COMBAT_5E_ENABLED');
assert.equal(chave?.value,'true');const nos=flow.filter(x=>(x.func||'').includes('function createRules('));assert(nos.length>0);for(const x of nos)assert(x.func.includes('function createCombat5e(')&&x.func.includes('const DEFAULT_ON=false;'),x.id);
assert(flow.some(x=>(x.func||'').includes("'COMBAT_5E_ENABLED'")));
console.log('Combate 5e: chave desligada por padrão, ligada por configuração, sem vazamento entre comandos; pacote conferido.');
// Virada: luta aberta termina na regra em que começou; HP converte uma vez e volta ao desligar.
{const on={...base,COMBAT_5E_ENABLED:'true'},R=ligada.R,aberta=desligada.s,hp=aberta.chars.u.max_hp;
 let r=R.handle(aberta,'u','a','/status',on);assert(r.valid,r.reply);assert(!r.state.combat_5e);assert.equal(r.state.chars.u.max_hp,hp);assert.equal(r.state.chars.u.vigor_hp,undefined);
 // Quem está fora da luta também espera, para todos virarem juntos.
 const livre=JSON.parse(JSON.stringify(aberta));livre.encounter.outcome='vitória';livre.chars.u.hp=Math.round(hp/2);livre.chars.u.stats.V=2;
 r=R.handle(livre,'u','s','/ficha',on);assert(r.valid,r.reply);const c=r.state.chars.u;assert.equal(r.state.combat_5e,1);assert.equal(c.max_hp,hp+Math.floor(hp*.2));assert.equal(c.vigor_hp,Math.floor(hp*.2));assert(Math.abs(c.hp/c.max_hp-.5)<.01);assert.match(r.reply,/Traje:/);
 assert.equal(R.handle(r.state,'u','s','/ficha',on).state.chars.u.max_hp,c.max_hp);
 const volta=R.handle(r.state,'u','s','/ficha',base);assert.equal(volta.state.chars.u.max_hp,hp);assert.equal(volta.state.chars.u.vigor_hp,undefined);assert.equal(volta.state.combat_5e,undefined);assert(!/Traje:/.test(volta.reply));
 // Desligar no meio de uma luta nova não troca a regra dela.
 const meio=R.handle(ligada.s,'u','a','/status',base);assert.equal(meio.state.combat_5e,1);assert.equal(meio.state.chars.u.max_hp,ligada.s.chars.u.max_hp);
 // Tarefas automáticas seguem a mesma regra.
 assert.equal(R.handleMedicalSystem(livre,on).state.combat_5e,1);assert.equal(R.handleMedicalSystem(livre,base).state.combat_5e,undefined);
 // Traje.
 let t=r.state;const cmd=(x,g='s',s=t,k=on)=>R.handle(s,'u',g,x,k);assert.match(cmd('/traje').reply,/Leve: física/);
 t.chars.u.stats.F=2;assert(!cmd('/traje pesado').valid);t.chars.u.stats.F=3;r=cmd('/traje pesado');assert(r.valid,r.reply);assert.equal(r.state.chars.u.traje,'pesado');assert.match(cmd('/ficha','s',r.state).reply,/Defesa física: 14/);
 assert(cmd('/traje médio').valid);assert(!cmd('/traje seda').valid);assert(!cmd('/traje leve','a').valid);assert.equal(cmd('/traje automatico','s',r.state).state.chars.u.traje,undefined);
 assert(!R.handle(ligada.s,'u','s','/traje leve',on).valid);assert(!cmd('/traje','s',livre,base).valid);
 // Textos só mudam com a chave ligada.
 const regra=k=>R.handle(livre,'u','s','/regras',k).reply;assert.match(regra(base),/100V/);assert(!/100V|contra 10|10 \+ D \+/.test(regra(on)));assert.match(regra(on),/8 \+ P/);}
console.log('Combate 5e: virada segura, HP reversível, traje e textos conferidos.');
// O golpe preparado é anunciado com o valor que causa.
{const R=createRules(D,()=>new Date('2027-02-03T15:00:00Z'),()=>.6),c=character(R,20,'fisico');c.squad='touros-negros';const s={chars:{u:c},lobby:[]};R.ensure(s);
 for(const [k,p] of [['true','225%'],['false','150%']]){const r=R.handle(s,'u','a','/criatura B01',{...base,COMBAT_5E_ENABLED:k}).reply;assert(r.includes('golpe físico de '+p),r);}
 for(const b of D.BESTIARY.filter(b=>['charge','surge'].includes(b.skill)&&/de 150%/.test(b.ability)))for(const [k,p,x] of [['true','225%','150%'],['false','150%','225%']]){const r=R.handle(s,'u','a','/criatura '+b.id,{...base,COMBAT_5E_ENABLED:k}).reply.replace(b.behavior,'');assert(r.includes(p)&&!r.includes(x),b.id+': '+r);}
 R.combat5e.prepare({},{COMBAT_5E_ENABLED:'true'});const e=R.encounter([c],'normal',null,2,'defense-d20-v1',1,{enabled:true,creature_ids:['B01'],source:'quest'}),n=e.enemies[0];
 assert.equal(R.bestiary.pressureRaw(e,n,c,Math.floor(n.damage*1.5),{prepared:true}),Math.floor(Math.floor(n.damage*1.5)*1.5));R.combat5e.restore(false);}
console.log('Combate 5e: golpe preparado anunciado com 225%.');
