// Todo comando que um grupo aceita precisa estar no /menu dele: no catálogo por assunto ou nas opções da vez.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),D=require('../src/catalog.json'),{createRules}=require('../src/rules'),{createGuidance}=require('../src/guidance'),{createChoiceMenus}=require('../src/choice-menus');
const src=path.join(__dirname,'../src'),groups=['SHEETS','GRIMOIRE','ADVENTURE','DUNGEON','SHOP','CHURCH','ARENA','AWAKENING','BANK'];
const cfg={ADMIN_JIDS:'admin',RULESET_APPROVED:'true',GUIDANCE_ENABLED:'true',MAGIC_SPECIALIZATIONS_ENABLED:'true',DEVIL_CONTRACTS_ENABLED:'true',ARENA_ENABLED:'true',TIMED_TRAINING_ENABLED:'true',MEDICAL_ENABLED:'true',FESTIVALS_ENABLED:'true',COMBAT_VERSION:'2',HIT_SYSTEM:'defense-d20-v1'};
for(const k of groups)cfg[k+'_GROUP_JID']=k.toLowerCase();
const R=createRules(D,()=>new Date('2026-12-24T15:00:00Z'),()=>.5),{catalogs,fields}=createChoiceMenus(R,D),{routes}=createGuidance(D),verb=t=>t.split(' ')[0];
// Opções da vez: aparecem no menu quando a situação permite, com alvo, custo e alcance já conferidos.
const turn='/acao /usar /mover /fim /reagir /sorte /transgressao /levantar /apagar /estancar /escapar /romper-gelo /tratar /combinar /aceitar-combinacao /cancelar-combinacao /usar-demonio /uniao-demonica'.split(' ');
const contextual={ADVENTURE:[...turn,'/observar','/abordagem','/desarmar-alarme','/acao-bonus','/usar-item','/usar-espirito','/mergulho','/objetivo','/proteger','/evacuar','/socorrer','/resgatar','/escoltar','/investigar','/negociar','/passar'],DUNGEON:[...turn,'/observar','/abordagem','/desarmar-alarme','/acao-bonus','/usar-item','/usar-espirito','/mergulho','/explorar','/conversar','/avancar','/escolher'],ARENA:turn,AWAKENING:[...turn.filter(c=>!/combina/.test(c)),'/acao-bonus','/usar-item','/usar-espirito','/mergulho','/objetivo','/passar']};
// Fora do menu de propósito, com o motivo.
const outside={
 '/aprovar-arco':'substituído pelos despertares automáticos','/validar-marco':'substituído pelos despertares automáticos',
 '/npc-criar':'só no painel','/npc-editar':'só no painel','/npc-nota':'só no painel','/npc-revelar':'só no painel','/npc-vincular':'só no painel','/npc-fugitivo':'só no painel','/resolver-promessa':'só no painel',
 '/descansarr':'grafia alternativa de /descansar','/usar-ki':'atalho de /ki usar','/treinar-ki':'atalho de /ki treinar','/aprender-ki':'atalho de /ki aprender','/set-faction':'nunca é aceito pelo motor',
 '/menu':'é o próprio menu','/opcoes':'é o próprio menu','/cancelar-menu':'fecha o menu','/responder':'responde ao menu'};
const menuText=fs.readFileSync(path.join(src,'choice-menus.js'),'utf8').split('const catalogs={')[0]+fs.readFileSync(path.join(src,'choice-menus.js'),'utf8').split('const catalogs={')[1].split(' };\n').slice(1).join('');
const objectives=fs.readFileSync(path.join(src,'objectives.js'),'utf8');
let covered=0;
for(const k of groups){const listed=new Set(catalogs[k].flatMap(([,xs])=>xs.map(x=>verb(x[1]))));
 for(const [command,allowed]of Object.entries(routes))if(allowed.includes(k)&&!outside[command]&&!(k==='ARENA'&&/combina/.test(command)&&command!=='/combinacoes')){assert(listed.has(command)||contextual[k]?.includes(command),`${command} é aceito em ${k} e não está no /menu`);covered++;}
 for(const command of listed)assert(!routes[command]||routes[command].includes(k),`${command} está no /menu de ${k}, mas o grupo recusa`);
 for(const command of contextual[k]||[])assert(menuText.includes(command)||menuText.includes("'"+command)||objectives.includes(command),`${command} não é oferecido na vez em ${k}`);
 for(const [label,entries]of catalogs[k]){assert(entries.length,label);assert.equal(new Set(entries.map(x=>x[0])).size,entries.length,'rótulo repetido em '+k+': '+label);for(const [name,template,mode]of entries){assert(['q','a'].includes(mode),name);for(const [,f]of template.matchAll(/\{(\w+)\}/g))assert(fields[f],`${template}: campo ${f} sem pergunta`);}}
}
// Todo comando citado no motor tem grupo definido ou motivo para ficar fora.
const everywhere=['/ajuda','/passos','/canais','/regras','/start','/restfull','/sessao','/retomar','/despertar'];
const known=new Set(fs.readdirSync(src).filter(f=>/\.js$/.test(f)&&!/choice-menus|button-menus|guidance/.test(f)).flatMap(f=>[...fs.readFileSync(path.join(src,f),'utf8').matchAll(/['"`](\/[a-z][a-z0-9-]*[a-z0-9])['"`]/g)].map(m=>m[1])));
assert.deepEqual([...known].filter(c=>!routes[c]&&!outside[c]&&!everywhere.includes(c)),[],'comando do motor sem grupo definido');
// As descrições do WhatsApp citam todos os assuntos do menu e só comandos que o grupo aceita.
const texts=JSON.parse(fs.readFileSync(path.join(__dirname,'../../docs/grupos/descricoes-whatsapp.json'),'utf8'));
for(const [k,body]of Object.entries(texts))assert(body.length<=2048,k+' passa do limite do WhatsApp');
for(const k of groups){for(const [label,,flags]of catalogs[k])if(!flags?.admin)assert(texts[k].includes(label),`descrição de ${k} sem o assunto ${label}`);
 for(const [,command]of texts[k].matchAll(/(?<![a-zà-ú])(\/[a-z][a-z-]*[a-z])/g))assert(outside[command]||everywhere.includes(command)||routes[command]?.includes(k)||/em Fichas ou no Mercado/.test(texts[k])&&command==='/recolher-materiais',`descrição de ${k} cita ${command}, que o grupo não aceita`);}
// Execução real do menu.
function fixture(){const make=(n,e)=>Object.assign(R.create(n,e,['F','D','M']),{magic_version:2,specialization:'mobilidade',magic_choices:{},sex:'masculino',history:'História de teste com origem e propósito.',squad:'touros-negros',coins:5000});const s={chars:{u:make('Trevor','Gelo'),v:make('Outro','Fogo'),admin:make('Mestre','Vento')},lobby:[]};R.ensure(s);return {s};}
const send=(f,text,g,u='u')=>{const r=R.handle(f.s,u,g.toLowerCase(),text,cfg);f.s=r.state;return r;},current=(f,g,u='u')=>f.s.choice_menus?.[g.toLowerCase()+'\n'+u];
function choose(f,label,g,u='u'){for(let n=0;n<40;n++){const m=current(f,g,u),i=m.entries.findIndex(x=>x.label===label);if(i>=0)return send(f,String(i+1),g,u);const next=m.entries.findIndex(x=>x.label==='Mais opções');assert(next>=0,label+' ausente em '+m.title);send(f,String(next+1),g,u);}}
const open=(f,g,section,entry,u='u')=>{send(f,'/menu',g,u);assert(current(f,g,u).entries.some(x=>x.label==='📚 Todos os comandos'),g+' sem atalho na primeira página');choose(f,'📚 Todos os comandos',g,u);choose(f,section,g,u);return choose(f,entry,g,u);};
for(const k of groups){const f=fixture(),seen=u=>{send(f,'/menu',k,u);choose(f,'📚 Todos os comandos',k,u);const out=[];for(;;){const m=current(f,k,u);out.push(...m.entries.map(x=>x.label));const n=m.entries.findIndex(x=>x.label==='Mais opções');if(n<0)return out;send(f,String(n+1),k,u);}};
 assert(!seen('u').some(x=>x.startsWith('Admin:')),k+': jogador vê opção de administrador');assert.equal(seen('admin').some(x=>x.startsWith('Admin:')),catalogs[k].some(x=>x[2]?.admin));}
{const f=fixture();let r=open(f,'SHOP','Trocas e presentes','Enviar ouro');assert(r.valid);choose(f,'Outro','SHOP');r=send(f,'0,5','SHOP');assert(r.reply.includes('número inteiro'));r=send(f,'100','SHOP');assert(r.reply.includes('/enviar-ouro Outro | 100'),r.reply);assert.equal(f.s.chars.u.coins,5000);r=choose(f,'Confirmar','SHOP');assert(r.valid,r.reply);assert.equal(f.s.chars.u.coins,4900);assert.equal(f.s.chars.v.coins,5095);}
{const f=fixture(),r=open(f,'SHEETS','Carreira e esquadrão','Tesouro do Reino');assert(r.valid&&r.reply.includes('Tesouro do Reino'));}
{const f=fixture();open(f,'SHEETS','Treinos e mentores','Treinar com mentor');const m=current(f,'SHEETS');assert.equal(m.note,'Escolha o bloco.');send(f,'1','SHEETS');send(f,'1','SHEETS');send(f,'1','SHEETS');let r=send(f,'curto','SHEETS');assert(r.reply.includes('40 a 1000'));r=send(f,'Corro pela floresta carregando pedras até o corpo aprender a não ceder.','SHEETS');assert(r.reply.includes('Confirmar'),r.reply);assert(!f.s.chars.u.attribute_training);r=choose(f,'Confirmar','SHEETS');assert(r.valid,r.reply);assert(f.s.chars.u.attribute_training);}
{const f=fixture();open(f,'SHEETS','Admin: punições','Suspender jogador','admin');choose(f,'Outro','SHEETS','admin');send(f,'2','SHEETS','admin');const r=send(f,'Motivo de teste, sem valor real','SHEETS','admin');assert(r.reply.includes('/punir Outro | 2 |')||r.reply.includes('Indisponível agora'),r.reply);assert(!Object.keys(f.s.punishments||{}).length);}
{const f=fixture(),r=open(f,'SHEETS','Pactos demoníacos','Romper o pacto');assert(r.reply.includes('Indisponível agora'));}
{const f=fixture();for(const k of ['SHEETS','SHOP'])for(const c of ['/tesouro','/gastos'])assert(send(f,c,k).valid,c+' '+k);assert(send(f,'/canais','SHEETS').reply.includes('Banco'));}
console.log(`OK cobertura do /menu: ${covered} pares comando/grupo, formulários, confirmação, blocos longos e opções de administrador.`);
