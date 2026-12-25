/* Avisos e prazos persistentes dos turnos. */
function createTurnNotifications(R,clock=()=>new Date()){
 const turnDuration=180000;
 const hash=text=>typeof sha256==='function'?sha256(text):require('node:crypto').createHash('sha256').update(text).digest('hex');
 const identities=s=>[[s.encounter,'ADVENTURE'],[s.dungeons?.encounter,'DUNGEON'],[s.arena?.encounter,'ARENA'],[s.awakening_encounter,'AWAKENING']];
 function turn(e,chars){if(!e||e.outcome||e.pending||!['combat','objective',undefined].includes(e.phase))return null;const token=e.phase==='objective'?'p:'+e.members?.[e.cursor]:e.order?.[e.cursor],u=token?.startsWith('p:')?token.slice(2):null,c=chars?.[u];if(!c||!e.members?.includes(u)||c.hp<=0||(e.escaped||[]).includes(u)||R.medical.blocked(c))return null;return {u,c,stamp:JSON.stringify([e.campaign_id,e.quest_run,e.dungeon_run,e.id,e.arena_id,e.room,e.room_index,e.wave,e.round,e.cursor,token])};}
 function waiting(e,chars){
  if(!e||e.outcome||e.continuity?.paused||!['combat','objective',undefined].includes(e.phase))return null;
  const base=[e.campaign_id,e.quest_run,e.dungeon_run,e.id,e.arena_id,e.room,e.room_index,e.wave,e.round,e.cursor];
  if(e.pending?.target)return {u:e.pending.target,command:'/reagir aceitar',kind:'reação',stamp:JSON.stringify([...base,'reaction',e.pending.target])};
  const offer=e.grimoire_bonuses?.luck_offer;
  if(offer)return {u:offer.actor,command:'/sorte manter',kind:'decisão de sorte',stamp:JSON.stringify([...base,'luck',offer.actor])};
  const t=turn(e,chars);
  return t&&{...t,command:'/fim',kind:'turno'};
 }
 function synchronize(s,cfg,at){
  for(const [e,channel] of identities(s)){
   const t=cfg[channel+'_GROUP_JID']&&waiting(e,s.chars);
   const timer=s.turn_deadlines?.[channel];
   if(!t){if(timer)delete s.turn_deadlines[channel];continue;}
   if(timer?.stamp!==t.stamp)(s.turn_deadlines ||= {})[channel]={stamp:t.stamp,deadline:at+turnDuration};
  }
 }
 function expired(s,u,jid,text,cfg){
  if(/^\/(?:status|objetivo|menu|opcoes|ajuda|passos|ficha|perfil|nivel|grimorio|tecnica|sessao|retomar|encerrar|encerrar-duelo)(?:\s|$)/i.test(text.trim()))return false;
  const entry=identities(s).find(([,channel])=>cfg[channel+'_GROUP_JID']===jid);
  if(!entry||!jid)return false;
  const [e,channel]=entry,t=waiting(e,s.chars),timer=s.turn_deadlines?.[channel];
  return t?.u===u&&timer?.stamp===t.stamp&&!timer.paused_at&&timer.deadline<=clock().getTime();
 }
 function tick(state,cfg){
  const now=clock().getTime();
  let s=JSON.parse(JSON.stringify(state));
  const notifications=[],changes=[];
  synchronize(s,cfg,now);
  for(const [,channel] of identities(s)){
   const jid=cfg[channel+'_GROUP_JID'];
   const e=identities(s).find(([,key])=>key===channel)?.[0];
   const t=jid&&waiting(e,s.chars), timer=s.turn_deadlines?.[channel];
   if(!t||!timer)continue;
   // WhatsApp fora do ar: o prazo para e recomeça inteiro quando a conexão volta.
   if(cfg.TURNS_PAUSED===true){timer.paused_at ||= now;continue;}
   if(timer.paused_at){
    const affected=now-timer.paused_at>=60000||timer.deadline<=now,pausedAt=timer.paused_at;
    delete timer.paused_at;timer.deadline=now+turnDuration;
    if(affected)notifications.push({key:'turn-resumed:'+hash(jid+':'+t.stamp+':'+pausedAt),jid,agent:'admin',body:'🔌 A conexão com o WhatsApp voltou. O prazo ficou pausado: '+(s.chars[t.u]?.name||'o participante')+' tem 3 minutos completos para '+(t.kind==='turno'?'agir':t.kind==='reação'?'reagir':'decidir a sorte')+'. /menu mostra as opções.'});
    continue;
   }
   if(timer.deadline>now)continue;
   const result=R.handle(s,t.u,jid,t.command,cfg,[],{automaticTurn:true});
   if(!result.valid||result.ignored)continue;
   const nextEncounter=identities(result.state).find(([,key])=>key===channel)?.[0];
   if(channel==='ARENA'&&nextEncounter&&!nextEncounter.outcome)nextEncounter.last_activity=e.last_activity;
   const name=s.chars[t.u]?.name||'O participante';
   const action=t.kind==='turno'?'teve o turno encerrado automaticamente':t.kind==='reação'?'teve a reação resolvida sem defesa':'teve a rolagem original mantida';
   notifications.push({key:'turn-timeout:'+hash(jid+':'+t.stamp+':'+timer.deadline),jid,agent:'admin',body:'⏱️ '+name+' '+action+' após 3 minutos.\n'+result.reply},...(result.notifications||[]));
   changes.push(...(result.changes||[]));
   s=result.state;
  }
  return {state:s,reply:'',notifications,changes,valid:true};
 }
 function decorate(before,result,cfg){if(!result?.valid||result.ignored||!result.state)return result;const s=result.state;synchronize(s,cfg,clock().getTime());for(const [e,channel]of identities(s)){const jid=cfg[channel+'_GROUP_JID'];if(!jid)continue;const t=turn(e,s.chars),old=identities(before).find(x=>x[1]===channel)?.[0],previous=turn(old,before.chars);if(!t){if(s.turn_notifications?.[jid])s.turn_notifications[jid]=null;continue;}const aliases=R.punishments.ids(s,t.u),mention=aliases.find(x=>/^\d+@s\.whatsapp\.net$/.test(x))||aliases.find(x=>/^\d+@lid$/.test(x));if(!mention)continue;const key='turn-notice:'+hash(jid+':'+t.stamp)+':'+mention;if(previous?.stamp===t.stamp||s.turn_notifications?.[jid]===key)continue;(s.turn_notifications ||= {})[jid]=key;(result.notifications ||= []).push({key,jid,agent:'medical',body:'🔔 @'+mention.split('@')[0]+', é o seu turno! '+t.c.name+' · Rodada '+e.round+'.\nVocê tem 3 minutos. /menu · /fim.'});}return result;}
 return {turn,decorate,tick,expired};
}
if(typeof module!=='undefined')module.exports={createTurnNotifications};
