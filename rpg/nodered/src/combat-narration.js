/* Estado público autoritativo: a prosa de combate nasce dos efeitos confirmados. */
function safeCombatNarration(ctx,dialogue=''){
 const f=ctx?.combat_facts;if(f?.version!==1)return null;let text=f.narration;
 if(ctx.enemy_dialogue){
  const header='\n\n*'+ctx.enemy_dialogue.enemy_name+' → '+ctx.enemy_dialogue.player_name+'*\n';
  if(dialogue.startsWith(text+header))dialogue=dialogue.slice((text+header).length);
  const s=String(dialogue||'').trim(),n=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  // Diálogo pode expressar atitude, mas não publicar regras, estado ou ações novas.
  const blocked=/[\d<>/\n]|\b(hp|mana|vida|rodada|turno|escudo|barreira|protecao|cura|curou|dano|acert|errou|pendente|reacao|moveu|avancou|recuou|morreu|morto|derrotado|paralis|teleport|congel|queim|chamas|fogo|gelo|recompensa|ouro|moeda|merito|fama|nivel|venceu|desist|rendeu|guerreira|guerreiro|critico|critica|quebr|desarm)\w*/i.test(n);
  const names=(ctx.party||[]).flatMap(p=>String(p.name).split(/\s+/)).filter(x=>x.length>=4);
  const near=(a,b)=>{a=a.toLowerCase();b=b.toLowerCase();if(Math.abs(a.length-b.length)>2)return false;let prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const row=[i];for(let j=1;j<=b.length;j++)row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+Number(a[i-1]!==b[j-1]));prev=row;}return prev[b.length]<=2;};
  const nameDrift=(s.match(/[\p{L}]+/gu)||[]).some(word=>names.some(name=>word.toLowerCase()!==name.toLowerCase()&&near(word,name)));
  const repeated=(ctx.enemy_dialogue.recent_quotes||[]).some(q=>String(q).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()===n.replace(/[^a-z0-9]+/g,' ').trim());
  const topicWords={named_attack:/nome|golpe|tecnic|fenix|desafi|intimid|discurso|ceder/,holding_back:/leve|poup|segur|cortesi|conten/,threat:/ameac|promess|ousad|desafi|susten|amedront|impression/,mockery:/insult|piad|deboch|provoc|humor|intimid|ridicul|chamar/,insult:/insult|fraco|covard|chamar|provoc|opini|desafi/},relevant=!topicWords[ctx.enemy_dialogue.topic]||topicWords[ctx.enemy_dialogue.topic].test(n);
  const accepted=s&&s.length<=350&&!blocked&&!nameDrift&&!repeated&&relevant,speech=accepted?s:ctx.enemy_dialogue.fallback_quote||'Estou atento ao que você diz.';
  text+=(!accepted&&ctx.enemy_dialogue.fallback_mode==='nonverbal'?'\n\n*'+ctx.enemy_dialogue.enemy_name+'*\n':header)+speech;
 }
 for(const r of (ctx.enemy_reactions||[]).slice(0,2)){if(!r.quote||r.enemy_id===ctx.enemy_dialogue?.enemy_id)continue;const header=r.mode==='speech'?'\n\n*'+r.enemy_name+' → '+r.player_name+'*\n':'\n\n*'+r.enemy_name+'*\n';text+=header+r.quote;}
 return text;
}
function createCombatNarration(R){
 const copy=x=>JSON.parse(JSON.stringify(x)),key=e=>e&&(e.quest_run||e.dungeon_run||e.campaign_id);
 function reactionOptions(e,c,u){
  if(!e?.pending||e.pending.target!==u||!c)return [];
  const hit=e.pending,required=Math.max(0,hit.speed-(hit.boosted?0:1)),av=e.av?.['p:'+u],used=!R.battleConditions.reaction(e,'p:'+u)||R.surprise.blocked(e,'p:'+u)||e.reactions?.[u]===e.round,options=[];
  if(!used&&(c.stats?.D||0)>=required&&av?.D?.left>0)options.push('/reagir esquiva');
  if(!used&&(c.stats?.I||0)>=required&&av?.I?.left>0&&c.mana>=100)options.push('/reagir barreira');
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
  const newRolls=(e.attack_log||[]).filter(r=>{const p=old?.attack_log?.find(p=>p.id===r.id);return !p||old?.pending?.roll?.id===r.id&&e.pending?.roll?.id!==r.id||p.damage!==r.damage||p.used_die!==r.used_die||p.condition_resolved!==r.condition_resolved;});
  const cmd=text.trim().split(/\s/)[0].toLowerCase(),intention=cmd==='/cena'||!cmd.startsWith('/');const lines=[];
  if(intention)lines.push(`${chars[u]?.name||'O participante'} expressa uma intenção. A encenação não alterou posições, recursos ou efeitos do combate.`);
  else if(e.outcome)lines.push('O confronto terminou: '+e.outcome+'.');
  else if(!old)lines.push(party.map(p=>p.name).join(', ')+' entra em combate com '+e.enemies.filter(n=>n.hp>0).map(n=>n.name).join(', ')+'.');
  else{
   for(const r of newRolls.slice(-3)){
    if(e.pending?.roll?.id===r.id)lines.push(`${r.attacker} ameaça ${r.target}; o impacto aguarda a reação solicitada.`);
    else if(!r.success)lines.push(`${r.attacker} ${r.critical_failure?'tem uma falha crítica no ataque':'erra o ataque'} contra ${r.target}.`);
    else if(r.damage>0)lines.push(`${r.attacker} ${r.critical_hit?'confirma um acerto crítico contra':'acerta'} ${r.target}; o dano foi aplicado.`);
    else lines.push(`${r.attacker} acerta ${r.target}, mas o golpe não retira HP.`);
   }
   for(const uid of e.members){const c=chars[uid],p=before.chars?.[uid];if(p&&c.hp>p.hp)lines.push(`${c.name} recupera HP pelo efeito registrado.`);}
   const oldEffects=old.specialization_effects||[];
   for(const x of effects.filter(x=>x.kind==='ward'))if(!oldEffects.some(y=>y.op==='ward'&&tokenName(y.target)===x.target&&y.charges>0&&y.until>=round)&&!e.members.some(uid=>chars[uid].name===x.target&&old.wards?.[uid]?.amount>0))lines.push(`${x.target} recebe o escudo registrado.`);
   if(!newRolls.length&&cmd==='/mover'&&e.positions?.['p:'+u]!==old.positions?.['p:'+u])lines.push(`${chars[u].name} muda de posição no mapa.`);
   if(cmd==='/acao'&&/^\/acao\s+desengajar(?:\s|$)/i.test(text)&&e.disengaged?.token==='p:'+u)lines.push(`${chars[u].name} desengaja; a retirada está protegida nesta vez.`);
   if(!lines.length)lines.push('A ação confirmada foi registrada. O quadro abaixo informa o estado atual.');
  }
  return {version:1,battle_conditions:R.battleConditions.status(e,chars),devil_contracts:e.devil_contracts_version===1?e.members.map(v=>({name:chars[v]?.name,devil_id:e.devil_state?.pacts?.[v]?.id||null,union:!!e.devil_state?.unions?.[v]})):[],surprise:R.surprise.publicView(e),engagement_version:e.engagement_version||null,engagement:R.engagement.status(e,chars),round,phase:e.phase,outcome:e.outcome||null,intention_only:intention,party,effects,zones:copy((e.specialization_zones||[]).filter(z=>z.until>=round)),pending:e.pending?{target:chars[e.pending.target]?.name,options:reactionOptions(e,chars[e.pending.target],e.pending.target)}:null,enemies:e.enemies.map(n=>({id:n.id,name:n.name,hp:n.hp,position:e.positions?.['e:'+n.id],prepared:!!(n.prepared||n.tactical_preparation),condition:n.condition||null})),narration:lines.slice(0,3).join(' ')};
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
   if(!Number.isFinite(r.critical_raw_base))scene=`Num instante de concentração absoluta, ${r.attacker} executa sua técnica contra ${r.target} com precisão excepcional! É um momento digno das grandes batalhas do Reino, com o acerto confirmado sem dano de HP.`;
   else if(r.damage===0)scene=`O ataque de ${r.attacker} irrompe com potência extraordinária, num instante digno das grandes batalhas do Reino! Mas as defesas de ${r.target} suportam toda a pressão: nenhum HP é perdido.`;
   else if(r.kind==='magic')scene=[
    `${r.attacker} concentra ${element?'sua magia de '+element:'energia arcana'}${spell?' em “'+spell+'”':''} num ataque de precisão avassaladora! O instante parece suspender a respiração antes do impacto contra ${r.target}: ${r.damage} de dano efetivo!`,
    `Por um instante, toda a tensão da batalha cabe ${spell?'na técnica “'+spell+'” de ':'na magia de '}${r.attacker}. ${element?'O poder de '+element:'A energia arcana'} ganha intensidade e atinge ${r.target} num clarão de força excepcional: ${r.damage} de dano efetivo!`
   ][r.id%2];
   else scene=[
    `Foco e determinação se encontram num golpe de precisão excepcional! ${r.attacker} acerta ${r.target}${weapon?' com a arma “'+weapon+'”':''}, transformando aquele instante num feito digno das grandes batalhas do Reino: ${r.damage} de dano efetivo!`,
    `${r.attacker} reúne toda a força do golpe num instante decisivo${weapon?', empunhando “'+weapon+'” com precisão implacável':''}! O impacto contra ${r.target} marca o confronto com potência extraordinária: ${r.damage} de dano efetivo!`
   ][r.id%2];
   out.push(title+'\n'+scene);
  }
  return out;
 }
 function decorate(before,result,g,cfg){
  if(!result.valid||result.ignored||!result.reply)return result;
  const encounter=s=>g===cfg.ADVENTURE_GROUP_JID?s.encounter:g===cfg.DUNGEON_GROUP_JID?s.dungeons?.encounter:g===cfg.ARENA_GROUP_JID?s.arena?.encounter:null;
  const epic=epicCriticals(encounter(before),encounter(result.state),result.state.chars||{});
  if(epic.length){result.reply=epic.join('\n\n')+'\n\n'+result.reply;result.epic_criticals=epic.length;}
  return result;
 }
 return {snapshot,reactionOptions,epicCriticals,decorate};
}
if(typeof module!=='undefined')module.exports={createCombatNarration,safeCombatNarration};
