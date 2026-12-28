/* Compara o motor atual com o de teste 5e. Personagens sintéticos, sementes fixas; sem banco, WhatsApp ou Node-RED.
 * O mesmo robô joga nas duas versões. Uso: node simular.js [amostras] */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {montar,copiarAtual,indexar,raiz}=require('./montar');
const D=require('../../src/catalog.json'),{character,rng,profiles}=require('../../tools/evaluate_balance');
const relogio=()=>new Date('2027-02-03T15:00:00Z');
let copia=null,copiaAtual=null;const base5e=()=>copia||=process.env.COMBATE_5E_DIR||indexar(montar()),baseAtual=()=>copiaAtual||=process.env.COMBATE_ATUAL_DIR||copiarAtual();
const motor=v=>require(path.join(v==='5e'?base5e():v==='original'?raiz:baseAtual(),'src/rules.js')).createRules;
const pct=x=>Math.round(x*1000)/10,media=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function reagir(R,e,p){const h=e.pending,c=p[h.target];for(const k of ['esquiva','barreira']){const a=k==='esquiva'?'D':'I';if(R.items.stat(c,a)<Math.max(0,h.speed-(h.boosted?0:1))||k==='barreira'&&c.mana<200)continue;try{return R.react(e,p,h.target,k);}catch(x){if(!(x instanceof R.RuleError))throw x;}}return R.react(e,p,h.target,'aceitar');}
// Outra medição pode decidir a jogada antes do robô (ver ../afinidades).
// barreira: no duelo, o robô desconta a barreira do oponente ao comparar golpes; sem isso, insiste em golpes que ela zera.
const politica={preparar:null,antes:null,duelo:null,barreira:false};
function jogar(R,e,p,erros){
 if(politica.antes?.(R,e,p))return;
 const u=R.current(e).slice(2),c=p[u],tenta=f=>{try{f();return true;}catch(x){if(!(x instanceof R.RuleError))throw x;erros[x.message.slice(0,60)]=(erros[x.message.slice(0,60)]||0)+1;return false;}};
 const tecnicas=R.specializations.known(c,e),pos=()=>e.positions['p:'+u];
 // Cura e escudo em quem está abaixo de 50%.
 for(const kind of ['heal','ward'])for(const t of tecnicas.filter(t=>t.kind===kind&&t.target_mode==='ally'&&(e.specialization_ready?.[u]?.[t.id]||0)<=e.round&&c.mana>=t.mana+100)){const a=e.members.filter(id=>R.active(e,p,id)&&p[id].hp<p[id].max_hp*.5&&Math.abs(pos()-e.positions['p:'+id])<=t.reach).sort((x,y)=>p[x].hp/p[x].max_hp-p[y].hp/p[y].max_hp)[0];if(a!==undefined&&tenta(()=>R.useTechnique(e,p,u,t.id,a===u?'eu':'a'+(e.members.indexOf(a)+1)))&&(e.turn_action||e.outcome||R.current(e)!=='p:'+u))return;}
 const vivos=e.enemies.filter(n=>n.hp>0),fisico=R.items.damage(c,'physical',R.physical(c))>=R.items.damage(c,'magic',R.magic(c));
 const opcoes=[];
 for(const n of vivos){const d=R.defenses(c),dn=R.defenses(n);for(const [acao,kind,raw,custo] of [['atacar','physical',R.physical(c),0],['magia','magic',R.magic(c),100],['magia-basica','magic',R.basicMagic(c),25]])if(c.mana>custo)opcoes.push({acao,n,alcance:kind==='physical'?2:20,nota:Math.min(n.hp,R.items.damage(c,kind,raw))*R.hitChance(d[kind+'_attack'],dn[kind+'_defense'])/(1+custo/Math.max(200,c.mana))});
  for(const t of tecnicas.filter(t=>t.kind==='strike'&&t.target_mode==='enemy'&&!t.uses_movement&&(e.specialization_ready?.[u]?.[t.id]||0)<=e.round&&c.mana>t.mana))opcoes.push({tecnica:t.id,n,alcance:t.reach,nota:Math.min(n.hp,R.magic(c)*(t.program.find(x=>x.op==='attack')?.scale||0))*R.hitChance(d.magic_attack,dn.magic_defense)/(1+t.mana/Math.max(200,c.mana))});}
 opcoes.sort((a,b)=>b.nota-a.nota);
 for(const o of opcoes.slice(0,8)){const alvo=e.positions['e:'+o.n.id];if(Math.abs(pos()-alvo)>o.alcance&&!e.turn_moved){const passo=6+2*R.items.stat(c,'D'),falta=Math.abs(pos()-alvo)-o.alcance;for(let m=Math.min(passo,falta);m>0;m-=2)if(tenta(()=>R.move(e,p,u,Math.round(pos()+Math.sign(alvo-pos())*m))))break;if(e.outcome||e.pending||R.current(e)!=='p:'+u)return;}
  if(Math.abs(pos()-alvo)>o.alcance)continue;if(tenta(()=>o.tecnica?R.useTechnique(e,p,u,o.tecnica,String(o.n.id)):R.act(e,p,u,o.acao,o.n.id)))return;}
 if(!e.turn_action)tenta(()=>R.act(e,p,u,'defender',0));
}
function grupo(R,cenario){const p={};politica.preparar?.(R,cenario);
 cenario.niveis.forEach((nv,i)=>{const perfil=cenario.perfis?cenario.perfis[i]:cenario.perfil==='misto'?['destruicao','fisico','recuperacao','protecao','controle','mobilidade'][i%6]:cenario.perfil,c=character(R,nv,perfil,cenario.treino||'referencia',i);for(const [a,v]of Object.entries(cenario.stats||{}))c.stats[a]=v;for(const id of cenario.itens||[]){const it=R.items.byId(id);c.inventory[id]=1;c.equipment={...c.equipment,[it.slot==='accessory'?(c.equipment?.accessory1?'accessory2':'accessory1'):it.slot]:id};}if(cenario.trajes?.[i])c.traje=cenario.trajes[i];if(cenario.elementos)c.element=cenario.elementos[i%cenario.elementos.length];p['p'+i]=c;});return p;}
const EXPEDICOES={};(function acha(x){if(Array.isArray(x))x.forEach(acha);else if(x&&typeof x==='object'){if(x.refinement_encounter)EXPEDICOES[x.id]=x;else Object.values(x).forEach(acha);}})(D.QUESTS);
function combate(versao,cenario,semente){
 const R=motor(versao)(D,relogio,rng(semente)),p=grupo(R,cenario);
 const e=R.encounter(Object.values(p),cenario.dificuldade,null,2,'defense-d20-v1',1,{enabled:true,source:'quest',open_party:true,critical_hits:true,...(cenario.expedicao?{refinement_encounter:EXPEDICOES[cenario.expedicao].refinement_encounter,title:EXPEDICOES[cenario.expedicao].title+' '+EXPEDICOES[cenario.expedicao].objective}:{})});
 e.members=Object.keys(p);return lutar(R,e,p,cenario,()=>false);
}
function lutar(R,e,p,cenario,avancar){
 const inimigos=e.enemies.map(n=>({hp:n.max_hp,dano:n.damage}));if(!e.order)R.begin(e,p);
 const rol=new Map(),erros={},hp0=Object.fromEntries(Object.entries(p).map(([u,c])=>[u,c.max_hp]));let passos=0;const ver=()=>{for(const r of e.attack_log||[])rol.set(r.id,{...r});};ver();
 while(!e.outcome&&e.round<=(cenario.masmorra||cenario.despertar?120:40)&&passos++<9000){if(e.phase==='between_waves'){avancar();ver();continue;}if(e.pending)reagir(R,e,p);else{const t=R.current(e),u=t.slice(2);if(!e.turn_action)jogar(R,e,p,erros);if(!e.outcome&&!e.pending&&R.current(e)===t&&(e.turn_action||passos%2===0))R.endTurn(e,p,u);}avancar(true);ver();}
 const r=[...rol.values()],j=r.filter(x=>x.actor_token.startsWith('p:')),n=r.filter(x=>x.actor_token.startsWith('e:'));
 return {vitoria:e.outcome==='vitória',preso:!e.outcome,rodadas:e.round,quedas:Object.values(p).filter(c=>c.hp===0).length/cenario.niveis.length,mortes:Object.values(p).filter(c=>c.medical?.status==='dead').length/cenario.niveis.length,hp:media(Object.values(p).map(c=>c.hp/c.max_hp)),mana:media(Object.values(p).map(c=>c.mana/c.max_mana)),aj:j.length,hj:j.filter(x=>x.success).length,an:n.length,hn:n.filter(x=>x.success).length,golpe:n.filter(x=>x.success&&x.damage>0).map(x=>x.damage/hp0[x.target_token.slice(2)]),inimigo_hp:media(inimigos.map(x=>x.hp)),inimigo_dano:media(inimigos.map(x=>x.dano)),erros};
}
const DG={DUNGEON_GROUP_JID:'dg',ADVENTURE_GROUP_JID:'dg',RULESET_APPROVED:'true',MEDICAL_ENABLED:'true',BESTIARY_ENABLED:'true',CRITICAL_HITS_ENABLED:'true',DUNGEONS_ENABLED:'true'};
// Três salas pelo módulo real. Entre salas, quem está abaixo de 70% de HP ou 50% de mana gasta um dos quatro descansos.
function masmorra(versao,cenario,semente){
 const R=motor(versao)(D,relogio,rng(semente)),p=grupo(R,cenario);for(const c of Object.values(p)){R.career(c).rank=16;c.squad='touros-negros';}
 const s={chars:p,lobby:[],encounter:null,dungeons:{runs:{},portal:{id:'DG-SIM',tier:cenario.masmorra,...(cenario.demoniaca?{demonic:true}:{}),status:'open',members:Object.keys(p),close_at:0,created_at:0}}};
 R.dungeon.close(s,DG);const e=s.dungeons.encounter;let sala=1;
 const r=lutar(R,e,p,cenario,fim=>{if(fim){if(e.outcome)R.dungeon.finish(s);return;}
  for(const [u,c]of Object.entries(p))if(R.active(e,p,u)&&!cenario.sem_descanso&&(c.hp<c.max_hp*.7||c.mana<c.max_mana*.5))try{R.rest(c,'');}catch(x){if(!(x instanceof R.RuleError))throw x;}
  sala++;R.dungeon.command(s,R.partyLeader(e,p),'dg','/avancar',DG);});
 return {...r,vitoria:/^vit/.test(e.outcome||''),sala};
}
// Despertar completo pelo módulo real, sozinho; as fases se sucedem sem descanso.
const DP={RULESET_APPROVED:'true',MEDICAL_ENABLED:'true',BESTIARY_ENABLED:'true',CRITICAL_HITS_ENABLED:'true',COMBAT_VERSION:'2',ADMIN_JIDS:'adm',AWAKENING_GROUP_JID:'w',SHEETS_GROUP_JID:'s',ADVENTURE_GROUP_JID:'a'};
function despertar(versao,cenario,semente){
 const R=motor(versao)(D,relogio,rng(semente)),p=grupo(R,cenario),c=p.p0,stages={};c.squad='touros-negros';for(const l of [30,60,90])if(l<cenario.despertar)stages[l]={status:'rewarded'};
 stages[cenario.despertar]={status:'available',history:Array.from({length:cenario.derrotas||0},()=>({source:'personal_mission_result',result:'failed',battle:true})),mission:{id:'DP-SIM',title:'Prova da estrada',premise:'Saqueadores atacam a vila jurada.',personality:'x',kind:'battle',evidence_ids:[]}};c.awakenings={version:2,stages};
 const s={chars:p,lobby:[]};R.ensure(s);const manda=()=>R.awakenings.command(s,'p0','w','/iniciar-despertar',DP);manda();const e=s.encounter;
 const r=lutar(R,e,p,cenario,fim=>{if(fim)R.awakenings.finishBattle(s);else manda();}),venceu=e.outcome==='vitória';
 return {...r,vitoria:venceu,quedas:venceu?0:1,sala:e.awakening_battle.phase};
}
const AR={ARENA_ENABLED:'true',ARENA_GROUP_JID:'arena',RULESET_APPROVED:'true',MAGIC_SPECIALIZATIONS_ENABLED:'true',CRITICAL_HITS_ENABLED:'true'};
function duelo(versao,cenario,semente){
 const R=motor(versao)(D,relogio,rng(semente)),s={chars:{},lobby:[],encounter:null},p=s.chars;Object.assign(p,grupo(R,cenario));R.ensure(s);p.p0.coins=25;p.p0.name='Alfa';p.p1.name='Beta';
 const manda=(u,t)=>{try{R.arena.command(s,u,'arena',t,AR);return true;}catch(x){if(!(x instanceof R.RuleError))throw x;return false;}};
 R.arena.command(s,'p0','arena','/desafiar Beta',AR);R.arena.command(s,'p1','arena','/aceitar-duelo DU-000001',AR);const e=s.arena.encounter,primeiro=R.current(e).slice(2);let passos=0;const rol=new Map();
 while(!e.outcome&&e.round<=40&&passos++<1500){
  if(e.pending){const u=e.pending.target;manda(u,'/reagir esquivar')||p[u].mana>200&&manda(u,'/reagir barreira')||manda(u,'/reagir aceitar');}
  else{const u=R.current(e).slice(2),v=u==='p0'?'p1':'p0',c=p[u],a='p:'+u,b='p:'+v,d=R.defenses(c),dv=R.defenses(p[v]);
   if(!e.turn_action&&!politica.duelo?.(R,s,u)){const o=[['/acao atacar 1',2,'physical',R.physical(c),0],['/acao magia 1',20,'magic',R.magic(c),100],['/acao magia-basica 1',20,'magic',R.basicMagic(c),25]];
    for(const t of R.specializations.known(c,e).filter(t=>t.kind==='strike'&&t.target_mode==='enemy'&&!t.uses_movement&&(e.specialization_ready?.[u]?.[t.id]||0)<=e.round))o.push([`/usar ${t.id} 1`,t.reach,'magic',R.magic(c)*(t.program.find(x=>x.op==='attack')?.scale||0),t.mana]);
    const passo=6+2*R.items.stat(c,'D'),dist=()=>Math.abs(e.positions[a]-e.positions[b]);let feito=false;
    const barra=politica.barreira&&p[v].mana>=100&&R.reactionAvailable(e,b)?100+100*R.items.stat(p[v],'P'):0,liquido=x=>politica.barreira?Math.max(1,x[3]*R.combat5e.ARENA[x[2]==='physical'?'fisico':'magico']-(R.items.stat(p[v],'I')>=R.items.stat(c,x[2]==='physical'?'D':'I')?barra:0)):x[3];
    for(const [cmd,reach]of o.filter(x=>c.mana>x[4]).map(x=>[...x,Math.min(p[v].hp,liquido(x))*R.hitChance(d[x[2]+'_attack'],dv[x[2]+'_defense'])/(1+x[4]/Math.max(200,c.mana))]).sort((x,y)=>y[5]-x[5])){
     if(dist()>reach&&!e.turn_moved)for(let m=Math.min(passo,dist()-reach);m>0;m-=2)if(manda(u,'/mover '+Math.round(e.positions[a]+Math.sign(e.positions[b]-e.positions[a])*m)))break;
     if(e.outcome||e.pending||R.current(e)!==a){feito=true;break;}if(dist()<=reach&&manda(u,cmd)){feito=true;break;}}
    if(!feito)manda(u,'/acao defender');}
   if(!e.outcome&&!e.pending&&R.current(e)===a&&(e.turn_action||passos%2===0))manda(u,'/fim');}
  for(const r of e.attack_log||[])rol.set(r.id,{...r});}
 const r=[...rol.values()].filter(x=>['p:p0','p:p1'].includes(x.actor_token)),de=u=>r.filter(x=>x.actor_token==='p:'+u);
 return {vitoria:e.winner==='p0',primeiro:e.winner===primeiro,preso:!e.outcome,rodadas:e.round,quedas:0,mortes:Object.values(p).filter(c=>c.medical?.status==='dead').length,hp:0,mana:0,aj:de('p0').length,hj:de('p0').filter(x=>x.success).length,an:de('p1').length,hn:de('p1').filter(x=>x.success).length,golpe:[],inimigo_hp:0,inimigo_dano:0,erros:{}};
}
// Falha interna do motor vira contagem com a semente, em vez de derrubar a medição.
const falhas={};
function executar(v,c,s){try{return (c.despertar?despertar:c.masmorra?masmorra:c.duelo?duelo:combate)(v,c,s);}catch(x){(falhas[v+'|'+c.nome+'|'+c.dificuldade] ||= []).push({semente:s,erro:String(x.stack).split('\n').slice(0,2).join(' ').replace(/\/tmp\/[^/]+\//,'')});return null;}}
function medir(versao,cenario,amostras,semente0){const pedidas=amostras,x=Array.from({length:amostras},(_,i)=>executar(versao,cenario,semente0+i)).filter(Boolean);amostras=x.length;const s=k=>x.reduce((n,r)=>n+r[k],0);return {falhas:pedidas-amostras,...(pedidas>amostras?{exemplo:falhas[versao+'|'+cenario.nome+'|'+cenario.dificuldade][0]}:{}),vitoria:pct(s('vitoria')/amostras),presos:s('preso'),rodadas:Math.round(s('rodadas')/amostras*10)/10,quedas:pct(s('quedas')/amostras),mortes:pct(s('mortes')/amostras),hp_final:pct(s('hp')/amostras),mana_final:pct(s('mana')/amostras),acerto_jogador:pct(s('hj')/s('aj')),acerto_inimigo:pct(s('hn')/s('an')),...(cenario.duelo?{primeiro:pct(s('primeiro')/amostras)}:{}),...(cenario.masmorra||cenario.despertar?{sala:Math.round(s('sala')/amostras*10)/10}:{}),golpe_pct_hp:pct(media(x.flatMap(r=>r.golpe))),inimigo_hp:Math.round(s('inimigo_hp')/amostras),inimigo_dano:Math.round(s('inimigo_dano')/amostras),erros:x.reduce((a,r)=>{for(const [k,v]of Object.entries(r.erros))a[k]=(a[k]||0)+v;return a;},{})};}
function cenarios(){const l=[];
 for(const nv of [1,20,50,100])for(const tam of [1,4,8])for(const dificuldade of ['normal','dificil'])for(const perfil of tam===1?['destruicao','fisico']:['misto'])l.push({grupo:'geral',nome:`NV${nv} x${tam} ${perfil}`,niveis:Array(tam).fill(nv),perfil,dificuldade});
 for(const nv of [20,50,100])for(const [nome,stats]of [['V0',{V:0}],['V3',{V:3}],['V5',{V:5}],['D0 I0',{D:0,I:0}],['D3 I3',{D:3,I:3}],['D5 I5',{D:5,I:5}]])l.push({grupo:'atributo',nome:`NV${nv} x4 ${nome}`,niveis:Array(4).fill(nv),perfil:'misto',dificuldade:'normal',stats:{F:3,D:2,V:1,P:3,I:2,M:2,...stats}});
 for(const [nome,itens]of [['sem proteção',[]],['com C25 (+2/+2)',['C25']]])l.push({grupo:'equipamento',nome:`NV50 x4 ${nome}`,niveis:Array(4).fill(50),perfil:'misto',dificuldade:'normal',itens});
 for(const niveis of [[1,20,20,20],[20,50,50,50]])l.push({grupo:'desigual',nome:'Níveis '+niveis.join(', '),niveis,perfil:'misto',dificuldade:'normal'});
 for(const [tier,nv]of [[1,20],[1,50],[2,50],[2,75],[3,75],[3,100]])for(const tam of [1,4,8])l.push({grupo:'masmorra',nome:`Portal ${tier} NV${nv} x${tam}`,masmorra:tier,niveis:Array(tam).fill(nv),perfil:tam===1?'destruicao':'misto',dificuldade:tier===1?'normal':'dificil'});
 for(const nv of [50,100])l.push({grupo:'demoniaca',nome:`Demoníaca NV${nv} x4`,masmorra:2,demoniaca:true,niveis:Array(4).fill(nv),perfil:'misto',dificuldade:'dificil'});
 for(const nv of [1,20,50,100])for(const perfis of [['destruicao','destruicao'],['fisico','fisico'],['destruicao','fisico']])l.push({grupo:'arena',nome:`NV${nv} ${perfis.join(' × ')}`,duelo:true,niveis:[nv,nv],perfis,dificuldade:'duelo'});
 for(const niveis of [[20,25],[50,60],[20,50]])l.push({grupo:'arena',nome:`NV${niveis.join(' × NV')} destruicao`,duelo:true,niveis,perfis:['destruicao','destruicao'],dificuldade:'duelo'});
 for(const [etapa,nv]of [[30,30],[30,42],[60,60],[60,72],[90,90],[90,97]])for(const perfil of ['destruicao','fisico','recuperacao','protecao','controle','mobilidade'])l.push({grupo:'despertar',nome:`Despertar ${etapa} NV${nv} ${perfil}`,despertar:etapa,niveis:[nv],perfil,dificuldade:'normal'});
 for(const [q,nv,tams]of [['Q27',60,[1,4,8]],['Q27',80,[1,4,8]],['Q28',70,[1,4,8]],['Q28',90,[1,4,8]],['Q29',75,[3,5,8]],['Q30',85,[3,5,8]],['Q31',95,[4,6,8]]])for(const tam of tams)l.push({grupo:'expedicao',nome:`${q} NV${nv} x${tam}`,expedicao:q,niveis:Array(tam).fill(nv),perfil:tam===1?'destruicao':'misto',dificuldade:'dificil'});
 for(const q of [['Q27',60],['Q28',70]])l.push({grupo:'expedicao',nome:`${q[0]} NV${q[1]} x1 fisico`,expedicao:q[0],niveis:[q[1]],perfil:'fisico',dificuldade:'dificil'});
 return l;}
// Encontro com criatura definida: rituais demoníacos e treino de festival.
function ritual(R,cenario){const p=grupo(R,cenario),e=R.encounter(Object.values(p),cenario.dificuldade,null,2,'defense-d20-v1',1,{enabled:true,creature_ids:[cenario.criatura],source:cenario.fonte||'quest',training:!!cenario.treino_,critical_hits:true,grimoire_bonuses:true,devil_contracts:true});e.members=Object.keys(p);return lutar(R,e,p,cenario,()=>false);}
module.exports={politica,ritual,lutar,combate,masmorra,duelo,executar,medir,cenarios,motor,D,relogio,character,rng,base5e,baseAtual};
if(process.env.SIM_TAREFAS){for(const [i,versao,amostras,semente]of JSON.parse(process.env.SIM_TAREFAS))process.send([i,versao,medir(versao,cenarios()[i],amostras,semente)]);process.disconnect();}
else if(require.main===module)principal().catch(x=>{console.error(x);process.exitCode=1;});
// Divide os cenários entre processos; as sementes são por cenário, então o resultado não depende da divisão.
function peso(c){return c.niveis.length*(c.masmorra?4:1);}
async function principal(){
 const amostras=Number(process.argv[2]||100),saida=process.argv[3],filtro=process.argv[4];if(!Number.isInteger(amostras)||amostras<1)throw Error('Amostras inválidas');
 const {fork}=require('node:child_process'),processos=Math.max(1,Math.min(Number(process.env.PROCESSOS||6),require('node:os').cpus().length-2)),dir=base5e(),dirAtual=baseAtual();
 const linhas=cenarios(),tarefas=linhas.flatMap((c,i)=>filtro&&!filtro.split(',').includes(c.grupo)?[]:(process.env.SO_TESTE?['5e']:process.env.SO_ATUAL?['atual']:['atual','5e']).map(v=>[i,v,amostras,Number(process.env.SEMENTE||20270101)+i*10000])).sort((a,b)=>peso(linhas[b[0]])-peso(linhas[a[0]]));
 await Promise.all(Array.from({length:processos},(_,k)=>new Promise((ok,falha)=>{const f=fork(__filename,[],{env:{...process.env,COMBATE_5E_DIR:dir,COMBATE_ATUAL_DIR:dirAtual,SIM_TAREFAS:JSON.stringify(tarefas.filter((_,i)=>i%processos===k))}});f.on('message',([i,v,r])=>{linhas[i][v==='5e'?'teste':'atual']=r;});f.on('exit',c=>c?falha(Error('Processo de simulação falhou')):ok());})));
 const feitas=linhas.filter(l=>l.teste||l.atual),f=x=>`vit ${x.vitoria}% rod ${x.rodadas} queda ${x.quedas}% morte ${x.mortes}% ac ${x.acerto_jogador}/${x.acerto_inimigo}% golpe ${x.golpe_pct_hp}% HP ${x.inimigo_hp} dn ${x.inimigo_dano}${x.primeiro!==undefined?' 1º '+x.primeiro+'%':''}${x.sala?' sala '+x.sala:''}${x.falhas?' FALHA '+x.falhas+' '+JSON.stringify(x.exemplo):''}${x.presos?' PRESO '+x.presos:''}`;
 for(const l of feitas)console.log(`${l.nome} ${l.dificuldade}${l.atual?'\n   atual '+f(l.atual):''}${l.teste?'\n   5e    '+f(l.teste):''}`);
 const hash=x=>crypto.createHash('sha256').update(fs.readFileSync(x)).digest('hex');
 if(saida)fs.writeFileSync(saida,JSON.stringify({amostras,combates:amostras*feitas.length*2,hashes:Object.fromEntries(['rules.js','bestiary.js','battle-conditions.js','catalog.json'].map(x=>[x,hash(path.join(raiz,'src',x))])),perfis:hash(path.join(raiz,'src/combat-5e.js')),linhas:feitas},null,1)+'\n');
 for(const d of [dir,dirAtual])fs.rmSync(d,{recursive:true,force:true});
}
