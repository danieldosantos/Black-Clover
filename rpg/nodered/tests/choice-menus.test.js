const assert=require('node:assert/strict'),D=require('../src/catalog.json'),{createRules}=require('../src/rules');
const cfg={ADMIN_JIDS:'admin',RULESET_APPROVED:'true',GUIDANCE_ENABLED:'true',MAGIC_SPECIALIZATIONS_ENABLED:'true',COMPACT_TURNS:'true',ARENA_ENABLED:'true',SHEETS_GROUP_JID:'s',GRIMOIRE_GROUP_JID:'g',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',SHOP_GROUP_JID:'m',CHURCH_GROUP_JID:'c',ARENA_GROUP_JID:'ar',AWAKENING_GROUP_JID:'w',ANNOUNCEMENT_GROUP_JID:'b',PUNISHMENT_GROUP_JID:'p',INFIRMARY_GROUP_JID:'i'};
function fixture(combat=false){let at=new Date('2026-11-20T21:00:00Z'),draws=0;const R=createRules(D,()=>at,()=>{draws++;return .99;}),c=R.create('Trevor','Gelo',['F','D','M']);Object.assign(c,{magic_version:2,specialization:'mobilidade',magic_choices:{},sex:'masculino',history:'História de teste com origem e propósito.',squad:'touros-negros',coins:1000});let s={chars:{u:c,v:R.create('Outro','Fogo',['P','I','M'])},lobby:[]};R.ensure(s);if(combat){const e=R.encounter([c],'normal');e.members=['u'];R.begin(e,{u:c});e.cursor=e.order.indexOf('p:u');s.encounter=e;}return {R,get s(){return s;},set s(x){s=x;},get draws(){return draws;},advance:()=>at=new Date(at.getTime()+300001)};}
function send(f,text,u='u',g='a',extra={}){const r=f.R.handle(f.s,u,g,text,cfg,[],extra);f.s=r.state;return r;}
function menu(f,u='u',g='a'){return f.s.choice_menus?.[g+'\n'+u];}
function choose(f,label,u='u',g='a'){let m=menu(f,u,g),i=m.entries.findIndex(x=>x.label.includes(label));while(i<0&&m.entries.some(x=>x.route.kind==='page'&&x.label==='Mais opções')){const n=m.entries.findIndex(x=>x.label==='Mais opções')+1;assert(send(f,String(n),u,g).valid);m=menu(f,u,g);i=m.entries.findIndex(x=>x.label.includes(label));}assert(i>=0,label+' in '+JSON.stringify(m));return send(f,String(i+1),u,g);}
{const f=fixture(true),before=JSON.stringify(f.s.chars),draws=f.draws;let r=send(f,'/menu');assert(r.valid);assert(r.reply.includes('Escolhas de Trevor'));assert(!r.reply.includes('1 — Atacar fisicamente'));assert(r.reply.includes('aproxime-se'));assert.equal(JSON.stringify(f.s.chars),before);assert.equal(f.draws,draws);r=choose(f,'Magias e técnicas');assert(r.valid);assert(r.reply.includes('Pulso'));choose(f,'Pulso');assert(menu(f).entries.length);const target=menu(f).entries[0].label;choose(f,target);assert.equal(menu(f).descriptor.kind,'confirm');assert.equal(f.s.chars.u.mana,950);assert.equal(f.draws,draws);r=choose(f,'Confirmar');assert(r.valid,r.reply);assert.equal(f.s.chars.u.mana,925);assert(f.s.encounter.turn_action);assert(f.draws>draws);const hp=f.s.encounter.enemies[0].hp;r=send(f,'1','v');assert(!r.valid);assert.equal(f.s.encounter.enemies[0].hp,hp);}
{const f=fixture(true);send(f,'/menu');choose(f,'Defender');const old=menu(f).id;f.s.encounter.round++;const r=send(f,'/escolher '+old+' 1');assert(r.reply.includes('situação mudou'));assert(!f.s.encounter.turn_action);}
{const f=fixture(true);send(f,'/menu');choose(f,'Defender');delete f.s.turn_deadlines;f.advance();const r=send(f,'1');assert(r.reply.includes('expirou'));assert(!f.s.encounter.turn_action);}
{const f=fixture(true);send(f,'/menu');choose(f,'Defender');const r=send(f,'/escolher M999999 1');assert(r.reply.includes('código'));assert(!f.s.encounter.turn_action);send(f,'0');assert.equal(menu(f).descriptor.kind,'root');send(f,'cancelar');assert(!menu(f));}
{const f=fixture(true);f.s.encounter.positions['e:1']=2;send(f,'/menu');choose(f,'Mover pelo mapa');let m=menu(f),i=m.entries.findIndex(x=>x.route.command?.startsWith('/mover -'));assert(i>=0);send(f,String(i+1));assert(menu(f).note.includes('oportunidade'));assert.equal(f.s.encounter.positions['p:u'],0);}
{const f=fixture(true),e=f.s.encounter;e.cursor=e.order.indexOf('e:1');e.pending={enemy:1,target:'u',speed:0,boosted:false,raw:80,kind:'físico',roll:f.R.attackRoll(e,e.enemies[0],f.s.chars.u,'physical','e:1','p:u',f.s.chars)};e.av['p:u'].D.left=0;e.av['p:u'].I.left=0;send(f,'/menu');assert(menu(f).entries.some(x=>x.label.includes('Aceitar')));assert(menu(f).entries.some(x=>x.label.includes('Esquivar')));assert(menu(f).entries.some(x=>x.label.includes('barreira')));f.R.spendReaction(f.s.encounter,'p:u');send(f,'/menu');assert(!menu(f).entries.some(x=>x.label.includes('Esquivar')||x.label.includes('barreira')));}
{const f=fixture();for(const g of ['s','g','a','d','m','c','ar','w']){const r=send(f,'/menu','u',g);assert(r.valid,g+': '+r.reply);assert(menu(f,'u',g));}const r=send(f,'2','u','other');assert(!r.choice_menu);}
{const f=fixture();send(f,'/menu','u','m');choose(f,'Comprar na loja','u','m');const item=menu(f,'u','m').entries.find(x=>x.route.command?.startsWith('/comprar'));const id=item.route.command.split(' ')[1],price=D.ITEMS.find(x=>x.id===id).price;choose(f,item.label,'u','m');assert.equal(f.s.chars.u.inventory[id]||0,0);choose(f,'Confirmar','u','m');assert.equal(f.s.chars.u.inventory[id],1);assert.equal(f.s.chars.u.coins,1000-price);send(f,'1','u','m');assert.equal(f.s.chars.u.inventory[id],1,'repeated 1 cannot purchase twice');}
{const f=fixture();send(f,'/menu','u','s');choose(f,'Treinar atributo','u','s');choose(f,'F —','u','s');let r=send(f,'Descrição muito curta','u','s');assert(r.reply.includes('40–1000'));r=send(f,'Eu treino minha força executando golpes controlados contra os alvos resistentes do pátio.','u','s');assert(r.valid);assert.equal(menu(f,'u','s').descriptor.kind,'confirm');assert(!f.s.chars.u.training_job);}
{const f=fixture();delete f.s.chars.u;send(f,'/menu','u','s');choose(f,'Criar personagem','u','s');send(f,'Novo Personagem','u','s');choose(f,'masculino','u','s');choose(f,'Sortear','u','s');choose(f,'F','u','s');choose(f,'D','u','s');choose(f,'M','u','s');assert(!f.s.chars.u);choose(f,'Confirmar','u','s');assert(f.s.chars.u);assert.equal(f.s.chars.u.name,'Novo Personagem');}
{const f=fixture(true);const r=send(f,'/acao defender');assert(r.valid);assert(menu(f));assert(r.reply.includes('Escolhas de Trevor'));assert(!menu(f).entries.some(x=>x.label==='Defender'));}
{const f=fixture(true);send(f,'/menu');choose(f,'Defender');f.s.encounter.continuity={paused:true};const r=send(f,'1');assert(!f.s.encounter.turn_action);assert(r.reply.includes('pausada')||r.reply.includes('situação mudou'));}
// Movimento digitado continua dependendo de uma confirmação explícita.
{const f=fixture(true);f.s.encounter.positions['e:1']=2;send(f,'/menu');choose(f,'Mover pelo mapa');choose(f,'Digitar uma posição');send(f,'-4');assert.equal(menu(f).descriptor.kind,'confirm');assert(menu(f).note.includes('oportunidade'));assert.equal(f.s.encounter.positions['p:u'],0);const r=choose(f,'Confirmar');assert(r.valid);assert.equal(f.s.encounter.positions['p:u'],-4);assert.equal(r.executed_command,'/mover -4');}
// Punição inserida após abrir a confirmação não é contornada pelo menu.
{const f=fixture(true);send(f,'/menu');choose(f,'Defender');f.R.punishments.automaticSuspension(f.s,'u',cfg,'Teste de bloqueio','test-menu-penalty',[]);const r=send(f,'1');assert(!r.valid||r.ignored);assert(!f.s.encounter.turn_action);assert(!r.reply.includes('1 — Confirmar'));}
// Mensagens comuns continuam quietas e passam pela moderação.
{const f=fixture();const r=send(f,'Conversa comum','u','s');assert(r.ignored);assert.equal(r.reply,'');}
// Habilidades que recebem posição nunca são apresentadas como se atacassem um inimigo.
{const f=fixture(true),c=f.s.chars.u,e=f.s.encounter,wind=D.SPIRITS.entities.find(x=>x.style==='wind');c.level=25;c.mana=c.max_mana=5000;c.spirit={id:wind.id,level:2};c.element=wind.element;e.magic_family_catalog=f.R.families.snapshot([c]);send(f,'/menu');choose(f,'Outras habilidades');let entries=menu(f).entries;while(entries.some(x=>x.label==='Mais opções')){const i=entries.findIndex(x=>x.label==='Mais opções');send(f,String(i+1));entries=entries.concat(menu(f).entries.filter(x=>x.label!=='Página anterior'&&x.label!=='Mais opções'));if(!menu(f).entries.some(x=>x.label==='Mais opções'))break;entries=menu(f).entries;}const text=JSON.stringify(f.s.choice_menus);assert(!text.includes('Espírito E01 → '+e.enemies[0].name));}
console.log('OK menus pessoais: 8 canais, custos/confirmar, RNG isolado, alcance, mana, reação, expiração, código, proprietário, movimento, compras, criação, treino e menus automáticos.');
{
 cfg.DEVIL_CONTRACTS_ENABLED='true';
 const f=fixture();
 f.s.chars.v.squad='touros-negros';
 f.s.chars.v.specialization='destruicao';
 assert(send(f,'/selecionar Q01','v').valid);
 send(f,'/menu');choose(f,'Estudos Proibidos');
 assert.match(menu(f).note,/\/selecionar O02/);
 assert(!menu(f).entries.some(e=>e.route.command==='/selecionar O03'));
 choose(f,'Selecionar O02');choose(f,'Confirmar');
 send(f,'/menu');choose(f,'Estudos Proibidos');
 assert.match(menu(f).note,/E002 confirmada · 2ª na fila/);
 assert(!menu(f).entries.some(e=>e.route.command==='/iniciar E002'));
 assert(send(f,'/sair','v').valid);
 send(f,'/menu');choose(f,'Estudos Proibidos');
 assert(menu(f).entries.some(e=>e.route.command==='/iniciar E002'));
 choose(f,'Iniciar E002');const started=choose(f,'Confirmar');
 assert(started.valid,started.reply);
 assert.equal(f.s.encounter.expedition_id,'E002');
 delete cfg.DEVIL_CONTRACTS_ENABLED;
 console.log('Estudos Proibidos: seleção, posição na fila, confirmação e início pelo menu OK.');
}
{
 cfg.DEVIL_CONTRACTS_ENABLED='true';
 cfg.NARRATIVE_ENABLED='true';
 const f=fixture();
 const old=f.R.questBoard.current(f.s,'O02');
 f.s.quest_runs.old={id:'old',quest_id:old.id,rewards:old,members:['u'],eligible_members:['u'],status:'partial',awarded:true,created_at:'2026-11-20T20:00:00Z'};
 assert.equal(f.R.devils.studies(f.s,'u').investigation,null);
 send(f,'/menu');choose(f,'Estudos Proibidos');
 assert.match(menu(f).note,/\/selecionar O02-N000002/);
 const status=choose(f,'Ver meu progresso');
 assert(status.factual);
 assert(!status.story_event);
 assert(send(f,'/selecionar O02').valid);
 assert.equal(f.s.quest_expeditions.entries[0].quest.id,'O02-N000002');
 delete cfg.DEVIL_CONTRACTS_ENABLED;
 delete cfg.NARRATIVE_ENABLED;
 console.log('Nova edição de investigação após resultado parcial e consulta factual OK.');
}

{
 const f=fixture();delete f.s.chars.u;
 let r=send(f,'/criar','u','s');assert(r.valid,r.reply);assert.equal(menu(f,'u','s').descriptor.kind,'create-name');assert.equal(menu(f,'u','s').duration_minutes,15);
 const native=require('../src/button-menus').attachChoiceInteractive(r,'s');assert(native.interactive?.buttons?.some(b=>b.id.endsWith(':0')));
 send(f,'/responder Cavaleiro Guiado','u','s');assert.equal(menu(f,'u','s').descriptor.kind,'create-sex');
 f.s.chars.v.coins=321;choose(f,'masculino','u','s');assert.equal(menu(f,'u','s').descriptor.kind,'create-element');
 choose(f,'Fogo','u','s');choose(f,'F —','u','s');choose(f,'D —','u','s');
 send(f,'/escolher '+menu(f,'u','s').id+' 0','u','s');assert.deepEqual(menu(f,'u','s').descriptor.attrs,['F']);
 choose(f,'D —','u','s');choose(f,'V —','u','s');assert(!f.s.chars.u);assert(menu(f,'u','s').note.includes('Cavaleiro Guiado'));
 r=send(f,'/criar','u','s');assert(r.reply.includes('revisar ficha'));choose(f,'Confirmar','u','s');assert(f.s.chars.u);assert.equal(f.s.chars.u.element,'Fogo');assert.equal(f.s.chars.u.stats.V,1);assert.equal(menu(f,'u','s').descriptor.kind,'setup');
 choose(f,'Registrar história','u','s');send(f,'/responder Cresci em uma aldeia distante e quero proteger meus companheiros.','u','s');choose(f,'Confirmar','u','s');assert(f.s.chars.u.history.includes('aldeia'));assert.equal(menu(f,'u','s').descriptor.kind,'setup');
 choose(f,'Escolher especialização','u','s');choose(f,'Destruição','u','s');choose(f,'Confirmar','u','s');assert.equal(f.s.chars.u.specialization,'destruicao');assert.equal(menu(f,'u','s').descriptor.kind,'setup');
 choose(f,'Solicitar esquadrão','u','s');choose(f,'Leões Carmesins','u','s');choose(f,'Confirmar','u','s');assert.equal(f.s.chars.u.squad_request,'leoes-carmesins');assert(!f.s.chars.u.squad);assert.equal(menu(f,'u','s').descriptor.kind,'setup');
}
{
 const f=fixture();delete f.s.chars.u;send(f,'/start','u','s');send(f,'/responder Cadastro Cancelado','u','s');send(f,'/cancelar-menu','u','s');assert(!f.s.chars.u);assert(!menu(f,'u','s'));
}
console.log('Criação guiada: início direto, nome, botões, magia, 3 atributos, voltar, confirmação atômica, retomada e pós-criação com história, especialização e pedido de esquadrão OK.');
