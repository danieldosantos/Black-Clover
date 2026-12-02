const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
const R=createRules(D,()=>new Date('2026-11-08T15:00:00Z'),()=>.5),cfg={GUIDANCE_ENABLED:'true',MAGIC_SPECIALIZATIONS_ENABLED:'true',RULESET_APPROVED:'true',ADMIN_JIDS:'admin',SHEETS_GROUP_JID:'s',GRIMOIRE_GROUP_JID:'g',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',SHOP_GROUP_JID:'m',CHURCH_GROUP_JID:'c',GROUP_LINKS_JSON:JSON.stringify({GRIMOIRE:'https://chat.whatsapp.com/RealInvite123',SHOP:'javascript:bad'})};let s={chars:{},lobby:[],encounter:null};
function send(t,g='s'){const r=R.handle(s,'u',g,t,cfg);s=r.state;return r;}
assert(send('/ajuda','g').reply.includes('/batizar'));assert(!send('/ajuda','m').reply.includes('/criar Nome'));
assert(send('/passos').reply.includes('/criar Nome'));const initial=JSON.stringify(s);let r=send('/criar Ana | feminino | Fogo | P I M','g');assert(!r.valid);assert.equal(JSON.stringify(s),initial);assert(r.reply.includes('Fichas e Esquadrões'));
r=send('/criar Ana | feminino | Fogo | P I M');assert(r.valid);assert(r.administrative);assert(r.reply.includes('/historia'));
r=send('/historia Nasci numa aldeia, sou leal e quero proteger minha família.');assert(r.valid);assert(r.reply.includes('https://chat.whatsapp.com/RealInvite123'));
r=send('/especializar destruicao','g');assert(r.valid);assert(r.reply.includes('/batizar ID'));
r=send('/batizar G12 | Sol Rubro','s');assert(!r.valid);assert(!s.chars.u.technique_names?.G12);assert(r.reply.includes('RealInvite123'));
r=send('/batizar G12 | Sol Rubro','g');assert(r.valid);assert(r.reply.includes('/batizar ID'));send('/batizar G01 | Centelha','g');r=send('/batizar G02 | Rajada Rubra','g');assert(r.reply.includes('/esquadrao identificador'));
r=send('/comprar I01','a');assert(!r.valid);assert(r.reply.includes('Mercado'));assert(!r.reply.includes('javascript:'));
assert(send('/canais','g').reply.includes('RealInvite123'));assert(!send('/canais').reply.includes('javascript:'));assert(send('/start','g').reply.includes('Guia deste grupo'));assert(!send('/start','d').reply.includes('Guia deste grupo'));
assert(send('/nomear','g').reply.includes('Fichas'));assert.equal(s.chars.u.office,undefined);
console.log('OK orientação: ajuda por canal, próxima etapa, links validados, grupo errado sem mutação, nomes reais, /start da masmorra preservado e comandos administrativos sem execução indevida.');
assert(send('/quets','a').reply.includes('/quests'));
assert(send('/quest Q01','a').reply.includes('/entrar'));
const snippets=require('../src/nodes.json'),msg={rpgDelivery:{job:{jid:'group@g.us',body:'https://chat.whatsapp.com/MockInvite123'}},_rpgCfg:{EVOLUTION_URL:'http://mock',EVOLUTION_INSTANCE:'test',EVOLUTION_API_KEY:'mock'}};
const sent=new Function('msg',snippets.send)(msg);assert.equal(sent.payload.linkPreview,false);assert.equal(sent.payload.number,'group@g.us');assert.equal(sent.payload.text,msg.rpgDelivery.job.body);
console.log('OK entrega: links sem prévia, destino/texto preservados, correção de /quets e orientação para /entrar.');

assert(send('fim','a').reply.includes('com a barra'));
