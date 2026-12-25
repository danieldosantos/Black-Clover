const assert=require('node:assert/strict'),test=require('node:test');
const {createRules}=require('../src/rules'),D=require('../src/catalog.json'),C=require('../src/ceremonies').createCeremonies(),{promotionsView}=require('../dashboard/promotions'),{adminRequest}=require('../dashboard/api');
const cfg={RULESET_APPROVED:'true',ADMIN_JIDS:'adm@lid',SHEETS_GROUP_JID:'s@g.us',ANNOUNCEMENT_GROUP_JID:'b@g.us'};
const hero=(x={})=>({name:'Lívia Brasa',sex:'feminino',level:100,merits:2000,hp:10,max_hp:10,mana:10,max_mana:10,coins:0,squad:'leoes-carmesins',element:'Fogo',history:'Cresceu na fronteira. Prometi proteger cada vila do reino com a minha chama.',technique_names:{G01:'Lança Rubra'},stats:{F:1,D:1,V:1,P:3,I:3,M:3},career:{rank:16,stage:9,sagas:{},stage_runs:[],used_runs:[],arcane_days:[],proofs:{}},...x});
const state=(x)=>({chars:{'h@lid':hero(x)},squads:{'leoes-carmesins':{name:'Reis Leões Carmesins'}},quest_runs:Object.fromEntries([1,2,3].map(i=>['r'+i,{id:'r'+i,status:'completed',eligible_members:['h@lid'],rewards:{min_level:90},completed_at:'2026-12-0'+i}])),lobby:[]});
const R=createRules(D),nomear=(s,post,meta={})=>R.handle(s,'adm@lid','s@g.us','/nomear Lívia Brasa | '+post+' | r1',cfg,[],meta);
const good=f=>JSON.stringify({text:'🔥 *A CHAMA JURADA* 🔥\n\n'+'O salão se cala diante da chama que desce sobre o estandarte. '.repeat(3)+'\n\n'+'Ela veio da fronteira e fez do fogo um abrigo. '.repeat(4)+'\n\n*'+f.name+', '+f.title+(f.squad?' dos '+f.squad:'')+'!*\n\n🔥 _Que esta chama guarde cada porta do reino._'});
test('cada cargo gera uma única cerimônia, com título, esquadrão e histórico',()=>{
 let s=state();s.chars['h@lid'].career.sagas.sucessao='r2';
 for(const [post,title] of [['vice-capitao','Vice-capitã'],['capitao','Capitã'],['rei-mago','REI MAGO']]){
  const r=nomear(s,post),n=r.notifications.filter(n=>n.key.startsWith('ceremony:'));assert.equal(r.valid,true,r.reply);assert.equal(n.length,1);assert.equal(n[0].jid,'b@g.us');assert.equal(n[0].agent,'ceremony');assert(n[0].body.includes(title));assert.deepEqual(C.eventTarget(n[0].key),{uid:'h@lid',office:post});assert(!/\d|méritos|missões|nível/i.test(n[0].body),n[0].body);s=r.state;
  const again=nomear(s,post);assert(!again.notifications?.some(n=>n.key.startsWith('ceremony:')));
 }
 assert.deepEqual(s.chars['h@lid'].career.office_history.map(h=>h.office),['vice-capitao','capitao','rei-mago']);
});
test('requisito não cumprido não anuncia; texto aprovado no painel sai como está',()=>{
 const no=nomear(state({merits:1}),'capitao');assert(!no.notifications?.some(n=>n.key.startsWith('ceremony:')));
 const text='Texto revisado para Lívia Brasa. '.repeat(5),n=nomear(state(),'capitao',{ceremony:text}).notifications.find(n=>n.key.startsWith('ceremony:'));assert.equal(n.agent,'admin');assert.equal(n.body,text.trim());
});
test('a IA só passa com nome, título, esquadrão e sem números ou terceiros',()=>{
 const f=C.facts(state(),'h@lid','capitao'),ok=good(f);assert(C.accept(ok,f,['Fuegoleon Vermillion']));
 for(const bad of ['','{}',ok.replace('Lívia Brasa','Alguém'),ok.replace('Capitã','Líder'),ok.replace('O salão','As 95 missões'),ok.replace('O salão','Seus méritos'),ok.replace('O salão','Fuegoleon'),ok.replace('O salão','Yami'),ok.replace('CHAMA JURADA','Chama JURADA'),ok.replace('O salão se cala','Os sinos da capital tocam. O salão se cala').replace('Ela veio da fronteira','Todos ali conhecem essa sombra. Ela veio'),ok.replace(', Capitã',', Vice-capitã')])assert.equal(C.accept(bad,f,['Fuegoleon Vermillion','Yami']),null,bad.slice(0,80));
 assert(!JSON.stringify(f).includes('2000'));assert(!('uid' in f));
});
test('provedores em ordem, sem repetir, e resposta inválida vira vazio',()=>{
 const job={tried:[],facts:C.facts(state(),'h@lid','capitao')},c={LLM_ORDER:'groq,gemini',GROQ_API_KEY:'k',GROQ_MODEL:'m',GEMINI_API_KEY:'k',GEMINI_MODEL:'g'};assert(C.request(job,c).url.includes('groq'));assert(C.request(job,c).url.includes('google'));assert.equal(C.request(job,c),null);assert.equal(C.answer('groq',500,{}),'');assert.equal(C.answer('groq',200,'<html>'),'');
});
test('painel concorda com as regras de nomeação',()=>{
 for(const x of [{},{level:70},{merits:600},{level:64},{career:{...hero().career,rank:15}},{level:71,merits:700},{level:65,merits:550,career:{...hero().career,rank:15}},{squad:null}])for(const post of Object.keys(C.OFFICES)){
  const s=state(x),v=promotionsView(s,D.RANKS,C.OFFICES).players[0].posts.find(p=>p.id===post),r=R.handle(s,'adm@lid','s@g.us','/nomear Lívia Brasa | '+post+' | r3',cfg,[],{});assert.equal(v.ready,r.state.chars['h@lid'].office===post,JSON.stringify([x,post,v,r.reply]));}
 const s=state();s.offices={'capitao:leoes-carmesins':'outro'};assert(promotionsView(s,D.RANKS,C.OFFICES).players[0].posts[1].missing[0].startsWith('Vaga ocupada'));
});
test('a API só aceita cerimônia em /nomear e com o nome do personagem',()=>{
 const req={rpgAdmin:{username:'admin'}},b={request_id:'teste-cerimonia-0001',group:'SHEETS_GROUP_JID',command:'/nomear Lívia Brasa | capitao | r1',ceremony:'Hoje o reino saúda Lívia Brasa. '.repeat(4)},go=x=>adminRequest({req,payload:{...b,...x}},cfg);
 assert(go({}).rpg.adminRequest.ceremony);assert.equal(go({command:'/iniciar'}).error.statusCode,400);assert.equal(go({ceremony:'x'.repeat(100)}).error.statusCode,400);assert.equal(go({ceremony:undefined}).rpg.adminRequest.ceremony,undefined);
});
