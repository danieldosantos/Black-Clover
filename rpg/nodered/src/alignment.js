function readAlignment(records){
 const normalize=text=>String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const protection={proteger:'proteção',evacuar:'evacuação',socorrer:'socorro',resgatar:'resgate',escoltar:'escolta'};
 const episodes=new Map();
 for(const record of records||[]){
  if(!record.session)continue;
  const input=normalize(record.input).trim();
  const signals=[];
  const command=input.match(/^\/([a-z]+)(?:\s|$)/)?.[1];
  if(record.kind==='mechanical'&&Object.hasOwn(protection,command)&&
    new RegExp('^.+: /'+command+'\\s+— d20','im').test(String(record.body||''))){
   signals.push(['moral',2,'Empenhou-se em '+protection[command]+' durante a missão.']);
  }
  if(record.kind==='player_intent'&&/^\/cena\s/.test(input)){
   const scene=input.replace(/^\/cena\s+/,'').replace(/^(?:alvo|inimigo)\s+#?\d+\s*:?\s*/,'').replace(/^npc\s+[a-z0-9_-]+\s*[:|]\s*/,'').replace(/^["“]/,'');
   if(/^(?:eu )?(?:protejo|socorro|resgato|evacuo|escolto|poupo)\s+(?:os? |as? |uma? )?(?:civis|feridos|inocentes|viajantes|refens|rendido|prisioneiro)\b/.test(scene))
    signals.push(['moral',1,'Interpretou uma ação de proteção ou clemência.']);
   if(/\b(?:nao encoste no meu novato|nao quero ver meus novatos serem derrotados|vou cuidar .{0,45} para voces|voce nao esta sozinho|nao desanime|prote(?:jo|ger) (?:os meus|meus|os|meu) aliados)\b/.test(scene))
    signals.push(['moral',1,'Expressou proteção, apoio ou cuidado com um aliado.']);
   if(/\b(?:que tal voce se entregar|e melhor voce se render|e melhor voce se mandar|a hora de voltar pra ela|e agora sua chance)\b/.test(scene))
    signals.push(['moral',1,'Ofereceu ao adversário a oportunidade de se render ou deixar o confronto.']);
   if(/^(?:eu )?(?:ataco|abandono|roubo|executo)\s+(?:os? |as? |uma? )?(?:civis|feridos|inocentes|refens|prisioneiro rendido)\b/.test(scene))
    signals.push(['moral',-1,'Interpretou uma ação de prejuízo contra pessoas vulneráveis.']);
   if(/^(?:eu )?(?:cumpro|mantenho|honro)\s+(?:a |o |minha |meu )?(?:promessa|juramento|ordem|pacto|compromisso)\b/.test(scene))
    signals.push(['order',1,'Interpretou o cumprimento de uma ordem ou compromisso.']);
   if(/^(?:eu )?(?:desobedeco|desafio|desrespeito|ignoro)\s+(?:a |as |uma )?(?:ordem|ordens|autoridade|leis|lei)\b/.test(scene))
    signals.push(['order',-1,'Interpretou uma decisão de desafiar uma ordem ou autoridade.']);
  }
  if(!signals.length)continue;
  const episode=episodes.get(record.session)||{title:record.title,axes:{}};
  for(const [axis,value,reason] of signals){
   const side=Math.sign(value);
   const previous=episode.axes[axis]?.[side];
   if(!previous||Math.abs(previous.value)<Math.abs(value)){
    (episode.axes[axis] ||= {})[side]={value,reason};
   }
  }
  episodes.delete(record.session);
  episodes.set(record.session,episode);
 }
 const recent=[...episodes.values()].reverse();
 function axis(key,labels){
  const entries=recent.filter(e=>e.axes[key]).slice(0,12);
  const scores=entries.map(e=>Object.values(e.axes[key]).reduce((sum,f)=>sum+f.value,0));
  const total=scores.reduce((sum,v,i)=>sum+v*(i<4?2:1),0);
  const enough=entries.length>=2;
  return {label:enough?labels[total>=3?0:total<=-3?2:1]:'Em formação',count:entries.length,strong:enough&&entries.length>=4&&Math.abs(total)>=6};
 }
 const order=axis('order',['Leal','Neutro','Caótico']),moral=axis('moral',['Bom','Neutro','Mau']);
 return {order,moral,recent};
}
function resolveAlignment(records,assessment=null){
 const measured=readAlignment(records);
 const orderLabels=['Leal','Neutro','Caótico'],moralLabels=['Bom','Neutro','Mau'];
 const choose=(axis,prior,labels)=>axis.count>=2?axis:{...axis,label:labels.includes(prior)?prior:axis.label,provisional:labels.includes(prior)};
 const order=choose(measured.order,assessment?.order,orderLabels),moral=choose(measured.moral,assessment?.moral,moralLabels);
 const formed=order.label!=='Em formação'&&moral.label!=='Em formação';
 const label=formed?(order.label==='Neutro'&&moral.label==='Neutro'?'Neutro Puro':order.label+' e '+moral.label):'Em formação';
 const confidence=!formed?'insuficiente':!order.provisional&&!moral.provisional?(order.strong&&moral.strong?'alta':'moderada'):assessment?.confidence==='moderada'?'moderada, parcialmente provisória':'provisória';
 return {order,moral,recent:measured.recent,formed,label,confidence};
}
function explainAlignment(records,assessment=null){
 const {order,moral,recent,formed,label,confidence}=resolveAlignment(records,assessment);
 const evidence=recent.slice(0,4).map(e=>{
  const title=String(e.title||'Cena da campanha').replace(/[\r\n<>]/g,' ').slice(0,90);
  return '• '+title+' — '+Object.values(e.axes).flatMap(Object.values).map(x=>x.reason).join(' ');
 });
 const axis=(name,value)=>name+' — '+value.label+' · '+value.count+' episódio(s)'+(value.provisional?' · avaliação provisória':'');
 return [`Tendência atual — ${label}`,axis('Ordem',order),axis('Moral',moral),
  formed?'Confiança '+confidence+'.':'O alinhamento completo surge quando há evidência nos dois eixos.',
  assessment?.reason?'Avaliação de referência: '+assessment.reason:'',
  evidence.length?'\nEpisódios registrados\n'+evidence.join('\n'):'\nAinda há poucas escolhas registradas para uma leitura.',
  assessment?'O alinhamento evolui conforme novas experiências e decisões são registradas.':''].filter(Boolean).join('\n');
}
function knownAlignment(records,witness,session){
 const seen=(records||[]).filter(r=>session?
  r.session===session&&r.enemies?.some(id=>String(id)===String(witness)):
  r.npcs?.some(id=>id===witness));
 const {order,moral,recent}=readAlignment(seen);
 const last=key=>Object.values(recent.find(episode=>episode.axes[key])?.axes[key]||{}).reduce((sum,x)=>sum+x.value,0);
 return {order:order.count>=2?order.label:last('order')>0?'Leal':last('order')<0?'Caótico':null,
  moral:moral.count>=2?moral.label:last('moral')>0?'Bom':last('moral')<0?'Mau':null,
  observedProtection:recent.some(episode=>episode.axes.moral?.[1]?.value===2)};
}
// Renown is derived from confirmed participation and recorded public scenes.
function readRenown(state, uid, records = [], scope = {}) {
 const credited = run => ['completed','partial'].includes(run.status) && run.eligible_members?.includes(uid);
 const quests = Object.values(state.quest_runs || {}).filter(run => credited(run) && !run.rewards?.personal_awakening);
 const dungeons = Object.values(state.dungeons?.runs || {}).filter(credited);
 const sameGroup = records.filter(record => !record.group || record.group === scope.group);
 const direct = scope.enemy
  ? sameGroup.filter(record => record.session === scope.session && record.enemies?.some(id => String(id) === String(scope.id)))
  : sameGroup.filter(record => record.npcs?.includes(scope.id));
 const alignment = resolveAlignment(records,state.chars?.[uid]?.alignment_assessment);
 const visibleScenes = new Set(records.filter(record => record.kind === 'player_intent').map(record => record.session)).size;
 const witnessed = readAlignment(direct);
 const preferred = scope.dungeon ? dungeons : quests, other = scope.dungeon ? quests : dungeons;
 const latest = preferred.at(-1) || other.at(-1);
 return { known: Boolean(latest || visibleScenes >= 2), established: quests.length+dungeons.length+visibleScenes>=4, partial: latest?.status==='partial', mission: latest && (latest.rewards?.title || (dungeons.includes(latest) ? 'uma masmorra' : latest.quest_id)),
  protection: alignment.moral.label === 'Bom', dangerous: alignment.moral.label === 'Mau',
  keepsWord: alignment.order.label === 'Leal', defiant: alignment.order.label === 'Caótico',
  sawProtection: witnessed.recent.some(episode => episode.axes.moral?.[1]),
  sawScene: direct.some(record => record.kind === 'player_intent') };
}

function renownSpeech(renown, text, role) {
 const bargaining = /\b(?:acordo|barganh\w*|negoci\w*|troca|trégua|tregua|se renda)\b/i.test(text);
 if (role === 'hostile') {
  if (bargaining && (renown.sawProtection || renown.protection && renown.known))
   return 'Se quer tirar os seus daqui em segurança, proponha uma troca. Diga o que oferece e quem fica sob sua proteção.';
  if (bargaining && renown.known)
   return 'Seu nome já chegou até mim. Antes de abrir passagem, quero ouvir o que você oferece.';
  if (renown.sawProtection)
   return 'Eu vi por quem você tomou partido. Quanto está disposto a arriscar por eles agora?';
  if (renown.known && renown.protection)
   return 'Dizem que você sempre volta pelos seus. Essa coragem vale o mesmo quando é você quem precisa de ajuda?';
  if (renown.known && renown.defiant)
   return 'Dizem que ordem nenhuma segura você. Então me diga o que veio buscar em seu próprio nome.';
  if (renown.known && renown.dangerous)
   return 'Seu nome vem acompanhado de avisos. Dê um passo a mais e vou tomar isso como ameaça.';
  if (renown.known && renown.keepsWord)
   return 'Dizem que sua palavra vale alguma coisa. Vai empenhá-la no que acabou de dizer?';
  if (renown.partial && renown.mission)
   return 'Dizem que você saiu de '+renown.mission+' com parte da missão cumprida. O que vai fazer quando tiver de escolher de novo?';
  if (renown.known && renown.mission)
   return (renown.established?'Seu nome aparece em vários relatos, inclusive no de ':'Ouvi falar de você e de ' )+renown.mission+'. Quero ver de perto como conquistou essa fama.';
  if (renown.known)
   return 'Seu nome corre de boca em boca. Quero ouvir da sua boca o que procura aqui.';
  return null;
 }
 if (bargaining && (renown.sawScene || renown.known))
  return 'Podemos negociar. Diga o que precisa e o que pode oferecer para manter as pessoas daqui seguras.';
 if (renown.sawProtection)
  return 'Eu vi você se colocar à frente de quem precisava. Quer ajudar a preparar uma saída segura aqui também?';
 if (renown.known && renown.dangerous)
  return 'As histórias que chegaram aqui me deixaram cauteloso. Quem fica em risco se eu aceitar ajudar você?';
 if (renown.known && renown.keepsWord)
  return 'Ouvi dizer que você cumpre o que promete. Diga com o que pode se comprometer aqui.';
 if (renown.known && renown.defiant)
  return 'Dizem que você costuma agir por conta própria. Quero saber o que pretende fazer antes de oferecer ajuda.';
 if (renown.known && renown.protection)
  return 'Seu nome chegou com histórias de gente que você ajudou. Quer ouvir quem precisa de proteção aqui?';
 if (renown.partial && renown.mission)
  return 'Ouvi que parte do trabalho em '+renown.mission+' ficou por fazer. O que aconteceu lá?';
 if (renown.known && renown.mission)
  return 'Ouvi falar da sua participação em '+renown.mission+'. O que trouxe você até aqui desta vez?';
 if (renown.known)
  return 'Já ouvi seu nome por aqui. Conte o que veio fazer, para eu ouvir de você mesmo.';
 return null;
}

if(typeof module!=='undefined')module.exports={explainAlignment,knownAlignment,readRenown,renownSpeech,resolveAlignment};
