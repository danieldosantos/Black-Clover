/* Estado público autoritativo: a prosa de combate nasce dos efeitos confirmados. */
function validatedNpcSpeech(ctx,dialogue){
 const d=ctx?.enemy_dialogue||ctx?.npc_dialogue,f=ctx?.combat_facts||{};if(!d||typeof dialogue!=='string')return null;
 const s=dialogue.trim().replace(/^[“”"]|[“”"]$/g,'');
 const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const n=normalize(s),canonical=value=>normalize(value).replace(/[^a-z0-9]+/g,' ').trim();
 // Dialogue can mention narrative threats, resources and intentions. The engine remains responsible for outcomes.
 if(!s||s.length>350||/[\d<>/@\n]|https?:|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(s))return null;
 if(/\b(hp|xp|rodada|turno|reacao pendente|recompensa|meritos|nivel|bonus|rola[rg]em|acerto critico|falha critica)\b/.test(n))return null;
 if(/\b(?:destruiu|destrui|destrui[rd]o|incendiei|incendiou|congelei|congelou|derrotei|derrotou|morreu|matou|matei|paralisei|paralisou|desarmei|desarmou|recuperou|recuperei|curei|curou|concedi|ganhou|perdeu|causou|causei|recuou|avancei|avancou|ativou|ativei|ergueu|criou|criei)\b/.test(n))return null;
 if(/(?:^|[.!?]\s*)(?:eu\s+)?(?:me rendo|desisto|aceito (?:o|a) (?:acordo|troca|proposta)|confirmo (?:o|a) (?:acordo|troca|proposta))\b/.test(n))return null;
 if(/\b(?:voce|tu|ele|ela)\s+(?:esta|estas|ficou|foi)\s+(?:morto|morta|paralisado|paralisada|congelado|congelada|derrotado|derrotada|incapacitado|incapacitada)\b/.test(n))return null;
 const confirmed=normalize([f.narration,...(f.dialogue_references||[]),...(d.public_facts||[]),d.goal,d.utterance].join(' '));
 const newElement=(n.match(/\b(?:escudo|barreira|dano|chamas|fogo|gelo)s?\b/g)||[]).some(term=>!new RegExp('\\b'+term.replace(/s$/,'')+'s?\\b').test(confirmed));
 if(newElement)return null;
 if((d.recent_quotes||[]).some(q=>canonical(q)===canonical(s)))return null;
 const generic=/^(?:voce fala com coragem|sua ousadia e maior que sua prudencia|nao confunda minha atencao com respeito|estou ouvindo|fala mortal|fale mortal|voce me subestimou)[.!? ]*$/;
 if(d.topic&&d.topic!=='other'&&generic.test(n))return null;
 if(d.version!==2){const topicWords={range:/distancia|alcance|perto|longe|passo|mira/,surrender:/ajoelh|clemencia|joelhos|mandou|proposta|ped[iu]/,named_attack:/nome|golpe|tecnic|fenix|desafi|intimid|discurso|ceder/,holding_back:/leve|poup|segur|cortesi|conten/,threat:/ameac|promess|ousad|desafi|susten|amedront|impression/,mockery:/insult|piad|deboch|provoc|humor|intimid|ridicul|chamar/,insult:/insult|fraco|covard|chamar|provoc|opini|desafi/};if(topicWords[d.topic]&&!topicWords[d.topic].test(n))return null;}
 return s;
}
function safeCombatNarration(ctx,dialogue='',includeRecorded=true){
 const f=ctx?.combat_facts;if(f?.version!==1)return null;let text=f.narration;if(ctx.compact_turns&&text==='A ação confirmada foi registrada. O quadro abaixo informa o estado atual.')text='';
 if(ctx.enemy_dialogue&&(includeRecorded||!ctx.enemy_dialogue.recorded_line)){
  const header='\n\n*'+ctx.enemy_dialogue.enemy_name+' → '+ctx.enemy_dialogue.player_name+'*\n';
  if(dialogue.startsWith(text+header))dialogue=dialogue.slice((text+header).length);
  const accepted=validatedNpcSpeech(ctx,dialogue),speech=accepted||ctx.enemy_dialogue.fallback_quote||'Estou atento ao que você diz.';
  text+=(!accepted&&ctx.enemy_dialogue.fallback_mode==='nonverbal'?'\n\n*'+ctx.enemy_dialogue.enemy_name+'*\n':header)+speech;
 }
 for(const r of (ctx.enemy_reactions||[]).slice(0,2)){if(!r.quote||r.enemy_id===ctx.enemy_dialogue?.enemy_id||!includeRecorded&&r.recorded_line)continue;const header=r.mode==='speech'?'\n\n*'+r.enemy_name+' → '+r.player_name+'*\n':'\n\n*'+r.enemy_name+'*\n';text+=header+r.quote;}
 return text;
}
function createCombatNarration(R){
 const copy=x=>JSON.parse(JSON.stringify(x)),key=e=>e&&(e.quest_run||e.dungeon_run||e.campaign_id||e.id);
 const landscapes=[
  [/estrada de hage|bosque de hage/i,'A terra batida da estrada escurece entre as árvores. O som dos passos muda onde o chão passa da terra para as raízes, e o olhar precisa se ajustar à sombra sob as copas.'],
  [/bosque de kikka|floresta/i,'A luz se parte entre as copas e deixa faixas claras no chão de folhas. O vento passa primeiro nos galhos altos, enquanto o som de passos se mistura ao farfalhar sob as árvores.'],
  [/ponte de saussy|ponte/i,'A água corre sob a travessia e ocupa os intervalos de silêncio. Ao entrar na ponte, o espaço à frente fica mais nítido e o som dos passos se destaca sobre a corrente.'],
  [/campos da fronteira|fronteira/i,'O vento dobra a vegetação baixa em ondas e leva para longe o ruído de quem vem pela estrada. O horizonte aberto deixa o caminho exposto à vista.'],
  [/ruínas da colina|ru[ií]nas/i,'O ar tem cheiro de pedra úmida. A claridade desenha as bordas irregulares da alvenaria antiga, e cada voz volta mais baixa entre as paredes quebradas.'],
  [/portão da vila|vila|aldeia/i,'O caminho muda de aspecto junto à entrada do povoado. Marcas de passagem se cruzam no chão e o vento traz o cheiro da madeira das construções.'],
  [/margens da nascente|nascente/i,'O murmúrio da água sobe das margens e cobre os ruídos mais leves. A umidade escurece a terra junto ao curso da nascente, onde os reflexos mudam a cada ondulação.'],
  [/acampamento do vale|acampamento/i,'O ar baixa pelo vale e agita as lonas das tendas. Perto do chão, permanece o cheiro de cinza antiga, e a abertura do terreno deixa o caminho de chegada bem visível.'],
  [/armaz[eé]m|arquivo/i,'A luz entra em feixes estreitos e revela poeira suspensa no ar. As superfícies guardam marcas de manuseio, e o silêncio faz cada som curto parecer mais próximo.'],
 ];
 const dungeonRooms=[
  'O ruído da superfície morre atrás da entrada. O ar fica mais frio sob a primeira abóbada, e os passos retornam em ecos curtos enquanto os olhos se acostumam à penumbra.',
  'A passagem leva a uma câmara mais funda. O eco demora a voltar e a umidade dá um brilho apagado às pedras. À medida que o grupo avança, a abertura da sala anterior desaparece de vista.',
  'A última câmara se abre sob uma abóbada mais alta. O som de cada passo atravessa o espaço antes de voltar, e a luz do percurso anterior já mal alcança o interior.',
 ];
 function scenery(e){
  if(!e||e.outcome)return '';
  if(e.dungeon_run)return dungeonRooms[Math.max(0,Math.min(2,(e.dungeon_room||1)-1))];
  const place=landscapes.find(([pattern])=>pattern.test(e.setting||''));
  if(place)return place[1];
  if(e.objective_state?.kind==='investigation')return 'O ambiente está quieto o bastante para notar o que se repete e o que destoa. Uma leitura cuidadosa da cena ajuda a comparar as pistas antes de tirar conclusões.';
  if(e.objective_state?.kind==='escort')return 'O caminho de saída é o primeiro ponto de referência. A cada mudança de posição, o grupo precisa manter em vista tanto quem ainda espera resgate quanto quem já segue para a saída.';
  if(e.objective_state?.kind==='protection')return 'A movimentação dos civis dá urgência à cena. A formação precisa sustentar a defesa enquanto a passagem fica livre para a evacuação.';
  return 'O grupo toma alguns instantes para reconhecer o terreno. O som dos movimentos muda conforme a distância, e o mapa mostra as posições confirmadas antes da próxima ação.';
 }
 const room=e=>e?.exploration?.room??e?.dungeon_room??e?.room??null;
 const latestRolls=(old,e)=>(e?.attack_log||[]).filter(r=>{
  const previous=old?.attack_log?.find(x=>x.id===r.id);
  return !previous||old.pending?.roll?.id===r.id&&e.pending?.roll?.id!==r.id||
   previous.damage!==r.damage||previous.used_die!==r.used_die||previous.success!==r.success||previous.condition_resolved!==r.condition_resolved;
 });
 function attackName(r,e,chars){
  const actor=r.actor_token?.startsWith('p:')?chars[r.actor_token.slice(2)]:null;
  if(r.devil_technique_name)return 'a técnica “'+r.devil_technique_name+'”';
  if(r.technique&&actor){const name=actor.technique_names?.[r.technique]||R.specializations.find(actor,r.technique,e)?.name;if(name)return 'a técnica “'+name+'”';}
  if(r.weapon_damage?.name)return 'a arma “'+r.weapon_damage.name+'”';
  return r.kind==='magic'?(actor?.element?'a magia de '+actor.element:'a magia'):'o golpe físico';
 }
 function describeRoll(r,e,chars){
  const attack=attackName(r,e,chars);
  if(e.pending?.roll?.id===r.id)return `${r.attacker} dirige ${attack} contra ${r.target}. O impacto ainda depende da reação.`;
  if(!r.success)return `${r.attacker} tenta atingir ${r.target} com ${attack}, mas o ataque não encontra o alvo.`;
  if(r.damage>0)return `${r.attacker} acerta ${r.target} com ${attack}. O impacto retira ${r.damage} HP.`;
  if(r.damage===0&&Number.isFinite(r.critical_raw_base))return `${r.attacker} conecta ${attack} em ${r.target}, mas o impacto não retira HP.`;
  return `${r.attacker} acerta ${r.target} com ${attack}. Os efeitos confirmados aparecem no registro.`;
 }
 function reactionOptions(e,c,u){
  if(!e?.pending||e.pending.target!==u||!c)return [];
  const hit=e.pending,required=Math.max(0,hit.speed-(hit.boosted?0:1)),used=!R.battleConditions.reaction(e,'p:'+u)||R.surprise.blocked(e,'p:'+u)||!R.reactionAvailable(e,'p:'+u),options=[];
  if(!used&&R.items.stat(c,'D')>=required)options.push('/reagir esquiva');
  if(!used&&R.items.stat(c,'I')>=required&&c.mana>=100)options.push('/reagir barreira');
  if(!used&&hit.kind==='mágico'&&R.canAntimagic(e,c,u))options.push('/reagir antimagia');
  return [...options,'/reagir aceitar'];
 }
 function snapshot(e,chars,before,previous,text,u,record){
  if(!e||e.combat_version!==2||e.phase!=='combat')return null;
  const old=previous&&key(previous)===key(e)?previous:null,round=e.round;
  const party=e.members.map(uid=>{const c=chars[uid];return {name:c.name,sex:c.sex||null,hp:c.hp,max_hp:c.max_hp,mana:c.mana,max_mana:c.max_mana,position:e.positions?.['p:'+uid],condition:c.condition||'ativo',action_available:!R.battleConditions.incapacitated(e,'p:'+uid)&&!e.turn_action&&e.order?.[e.cursor]==='p:'+uid&&!e.pending&&!e.outcome,movement_available:R.battleConditions.stride(e,chars,'p:'+uid,6+2*c.stats.D)>0&&!e.turn_moved&&e.order?.[e.cursor]==='p:'+uid&&!e.pending&&!e.outcome,reactions:reactionOptions(e,c,uid)};});
  const tokenName=t=>t?.startsWith('p:')?chars[t.slice(2)]?.name:e.enemies.find(n=>'e:'+n.id===t)?.name;
  const effects=(e.specialization_effects||[]).filter(x=>x.charges>0&&x.until>=round).map(x=>({target:tokenName(x.target),kind:x.op,label:x.label,charges:x.charges,through_round:x.until}));
  for(const uid of e.members){const name=chars[uid].name;const ward=e.wards?.[uid];if(ward?.amount>0)effects.push({target:name,kind:'ward',label:'escudo de item ou técnica legada',amount:ward.amount,charges:1,through_round:null});if(e.defended?.includes(uid))effects.push({target:name,kind:'guard',label:'defender',through_round:null});if(e.item_cover?.[uid]>0)effects.push({target:name,kind:'cover',label:'cobertura de item',through_round:null});}
  const newRolls=latestRolls(old,e);
  const cmd=text.trim().split(/\s/)[0].toLowerCase(),intention=cmd==='/cena'||!cmd.startsWith('/');const lines=[];
  if(intention)lines.push(`${chars[u]?.name||'O participante'} expressa uma intenção. A encenação não alterou posições, recursos ou efeitos do combate.`);
  else if(e.outcome){for(const r of newRolls.slice(-3))lines.push(describeRoll(r,e,chars));lines.push('O confronto terminou: '+e.outcome+'.');}
  else if(!old)lines.push(party.map(p=>p.name).join(', ')+' entra em combate com '+e.enemies.filter(n=>n.hp>0).map(n=>n.name).join(', ')+'.');
  else{
   for(const r of newRolls.slice(-3))lines.push(describeRoll(r,e,chars));
   for(const uid of e.members){const c=chars[uid],p=before.chars?.[uid];if(p&&c.hp>p.hp)lines.push(`${c.name} recupera HP pelo efeito registrado.`);}
   const oldEffects=old.specialization_effects||[];
   for(const x of effects.filter(x=>x.kind==='ward'))if(!oldEffects.some(y=>y.op==='ward'&&tokenName(y.target)===x.target&&y.charges>0&&y.until>=round)&&!e.members.some(uid=>chars[uid].name===x.target&&old.wards?.[uid]?.amount>0))lines.push(`${x.target} recebe o escudo registrado.`);
   if(!newRolls.length&&cmd==='/mover'&&e.positions?.['p:'+u]!==old.positions?.['p:'+u])lines.push(`${chars[u].name} se desloca de ${old.positions?.['p:'+u]} m para ${e.positions?.['p:'+u]} m. A nova posição é a referência para o alcance das próximas ações.`);
   if(cmd==='/acao'&&/^\/acao\s+desengajar(?:\s|$)/i.test(text)&&e.disengaged?.token==='p:'+u)lines.push(`${chars[u].name} desengaja; a retirada está protegida nesta vez.`);
   if(!lines.length)lines.push('A ação confirmada foi registrada. O quadro abaixo informa o estado atual.');
  }
  const addressed=intention&&R.enemyVoices.match(e,u,text,chars);
  const dialogue_references=addressed?(e.attack_log||[]).filter(r=>r.id!==e.pending?.roll?.id&&Number.isFinite(r.damage)&&
   [r.actor_token,r.target_token].includes('p:'+u)&&[r.actor_token,r.target_token].includes('e:'+addressed.id))
   .slice(-2).map(r=>describeRoll(r,e,chars)):[];
  return {version:1,dialogue_references,battle_conditions:R.battleConditions.status(e,chars),devil_contracts:e.devil_contracts_version===1?e.members.map(v=>({name:chars[v]?.name,devil_id:e.devil_state?.pacts?.[v]?.id||null,union:!!e.devil_state?.unions?.[v]})):[],surprise:R.surprise.publicView(e),engagement_version:e.engagement_version||null,engagement:R.engagement.status(e,chars),round,phase:e.phase,outcome:e.outcome||null,intention_only:intention,party,effects,zones:copy((e.specialization_zones||[]).filter(z=>z.until>=round)),pending:e.pending?{target:chars[e.pending.target]?.name,options:reactionOptions(e,chars[e.pending.target],e.pending.target)}:null,enemies:e.enemies.map(n=>({id:n.id,name:n.name,hp:n.hp,position:e.positions?.['e:'+n.id],prepared:!!(n.prepared||n.tactical_preparation),condition:n.condition||null})),narration:lines.slice(0,3).join(' ')};
 }
 function epicCriticals(previous,e,chars){
  if(!e?.attack_log)return [];
  const activity=x=>x&&(x.quest_run||x.dungeon_run||x.campaign_id||x.id),same=previous&&activity(previous)===activity(e),out=[];
  for(const r of e.attack_log){
   if(!r.critical_hit||!r.success||!Number.isFinite(r.damage)||r.damage<0||e.pending?.roll?.id===r.id)continue;
   const old=same?previous.attack_log?.find(x=>x.id===r.id):null,wasPending=same&&previous.pending?.roll?.id===r.id;
   if(old&&!wasPending&&old.damage===r.damage&&old.used_die===r.used_die)continue;
   const entity=t=>t?.startsWith('p:')?chars[t.slice(2)]:e.enemies?.find(n=>'e:'+n.id===t),actor=entity(r.actor_token),weapon=r.weapon_damage?.name,element=actor?.element,spell=r.devil_technique_name||r.technique&&actor&&(actor.technique_names?.[r.technique]||R.specializations.find(actor,r.technique,e)?.name);
   const title=`⚡ *ACERTO CRÍTICO — ${r.attacker} → ${r.target}*`;
   let scene;
   if(!Number.isFinite(r.critical_raw_base))scene=`Num instante de concentração absoluta, ${r.attacker} executa sua técnica contra ${r.target} com precisão excepcional. O efeito registrado se confirma sem dano de HP.`;
   else if(r.damage===0)scene=`O ataque de ${r.attacker} chega com toda a força do acerto crítico. As defesas de ${r.target} suportam toda a pressão: nenhum HP é perdido.`;
   else if(r.kind==='magic')scene=[
    `${r.attacker} concentra ${element?'sua magia de '+element:'energia arcana'}${spell?' em “'+spell+'”':''}. A trajetória se mantém precisa até o impacto contra ${r.target}: ${r.damage} de dano efetivo!`,
    `Por um instante, toda a tensão da batalha cabe ${spell?'na técnica “'+spell+'” de ':'na magia de '}${r.attacker}. ${element?'O poder de '+element:'A energia arcana'} atinge ${r.target} em cheio: ${r.damage} de dano efetivo!`
   ][r.id%2];
   else scene=[
    `O golpe encontra sua abertura no instante exato. ${r.attacker} acerta ${r.target}${weapon?' com a arma “'+weapon+'”':''}. O impacto atravessa a defesa e registra ${r.damage} de dano efetivo!`,
    `${r.attacker} reúne toda a força do golpe num instante decisivo${weapon?', empunhando “'+weapon+'” com precisão implacável':''}! O impacto contra ${r.target} marca o confronto com potência extraordinária: ${r.damage} de dano efetivo!`
   ][r.id%2];
   out.push(title+'\n'+scene);
  }
  return out;
 }
 function decorate(before,result,g,cfg,text=''){
  if(!result.valid||result.ignored||!result.reply)return result;
  const encounter=s=>g===cfg.ADVENTURE_GROUP_JID?s.encounter:g===cfg.DUNGEON_GROUP_JID?s.dungeons?.encounter:g===cfg.ARENA_GROUP_JID?s.arena?.encounter:g===cfg.AWAKENING_GROUP_JID?s.awakening_encounter:null;
  const old=encounter(before),e=encounter(result.state),chars=result.state.chars||{};
  if(!e)return result;
  const same=old&&key(old)===key(e),rolls=latestRolls(same?old:null,e),sections=epicCriticals(old,e,chars);
  if(sections.length)result.epic_criticals=sections.length;
  if(e.demonic_dungeon){
   for(const enemy of R.surprise.visibleEnemies(e)){
    if(!enemy.hp||!enemy.vessel_voice||enemy.vessel_revealed)continue;
    enemy.vessel_revealed=true;
    sections.push('*O receptáculo se revela*\n'+enemy.vessel_voice.introduction);
   }
  }
  for(const r of rolls.filter(x=>x.critical_failure&&!x.success&&e.pending?.roll?.id!==x.id).slice(-3)){
   sections.push('🎲 *FALHA CRÍTICA — '+r.attacker+' → '+r.target+'*\n'+
    (r.kind==='magic'?`${r.attacker} tenta conduzir ${attackName(r,e,chars)} até ${r.target}, mas o ataque perde a precisão no momento decisivo. Nenhum impacto é aplicado.`:
     `${r.attacker} tenta acertar ${r.target} com ${attackName(r,e,chars)}, mas o golpe sai fora da linha e passa sem atingir o alvo.`));
  }
  const command=result.executed_command||text;
  const inspect=/^\/mapa(?:\s|$)/i.test(command);
  if(g!==cfg.ARENA_GROUP_JID&&(!same||room(old)!==room(e)||inspect)){
   const scene=scenery(e);
   if(scene){
    const terrain=e.connected_zones?.version===1?' O mapa divide o percurso em '+e.connected_zones.zones.join(', ')+'. Consulte /mapa para ver as transições.':'';
    const cover=e.phase==='approach'&&typeof e.approach?.policy?.cover==='boolean'?(e.approach.policy.cover?' A aproximação tem cobertura registrada.':' A rota de aproximação está exposta.') : '';
    sections.push('*Ambiente*\n'+scene+terrain+cover);
   }
  }
  if(same&&!result.story_event?.context?.combat_facts){
   const action=rolls.filter(r=>!r.critical_hit&&!r.critical_failure).slice(-2).map(r=>describeRoll(r,e,chars));
   if(/^\/mover(?:\s|$)/i.test(command)){
    for(const uid of e.members){const from=old.positions?.['p:'+uid],to=e.positions?.['p:'+uid];if(Number.isFinite(from)&&Number.isFinite(to)&&from!==to)action.push(chars[uid].name+' se desloca de '+from+' m para '+to+' m.');}
   }
   const previousLog=old.objective_state?.log?.length||0;
   for(const event of (e.objective_state?.log||[]).slice(previousLog)){
    const name=chars[event.actor]?.name||'O participante';
    const verb={ '/investigar':'examina o local em busca de pistas', '/negociar':'tenta chegar a um acordo', '/proteger':'se posiciona para defender o grupo', '/evacuar':'conduz a evacuação', '/socorrer':'presta socorro', '/resgatar':'tenta alcançar quem ficou para trás', '/escoltar':'conduz a escolta' }[event.command];
    if(verb)action.push(name+' '+verb+'. '+(event.success?'A tentativa dá certo.':'A tentativa falha.'));
   }
   if(action.length)sections.push('*Ação em cena*\n'+action.join(' '));
  }
  if(sections.length)result.reply=sections.join('\n\n')+'\n\n'+result.reply;
  return result;
 }
 return {snapshot,reactionOptions,epicCriticals,decorate};
}
if(typeof module!=='undefined')module.exports={createCombatNarration,safeCombatNarration,validatedNpcSpeech};
