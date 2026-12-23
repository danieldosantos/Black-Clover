/* Apenas apresentação: nunca altera estado, iniciativa, recursos ou recompensas. */
function compactTurnRecord(result,group,text,cfg){
 if(cfg.COMPACT_TURNS!=='true'||!result.reply||!result.valid)return result;
 const cmd=text.trim().split(/\s/)[0].toLowerCase(),e=group===cfg.DUNGEON_GROUP_JID?result.state.dungeons?.encounter:group===cfg.ADVENTURE_GROUP_JID?result.state.encounter:group===cfg.AWAKENING_GROUP_JID?result.state.awakening_encounter:null;
 if(!e)return result;if(cmd==='/status'){result.administrative=true;return result;}
 if(['approach','exploration','between_waves'].includes(e.phase)||e.combat_version!==2)return result;
 const chars=result.state.chars||{},name=t=>t?.startsWith('p:')?chars[t.slice(2)]?.name:e.enemies?.find(n=>'e:'+n.id===t)?.name;
 if(!e.outcome){
  const token=e.pending?'p:'+e.pending.target:e.order?.[e.cursor],uid=token?.startsWith('p:')?token.slice(2):null,c=chars[uid];
  const opening=['/iniciar','/iniciar-quest','/iniciar-despertar','/start','/avancar','/abordagem'].includes(cmd);
  const parts=[`*Rodada ${e.round} · ${e.pending?'reação pendente':'vez de '+(name(token)||'aguarde')}*`];
  const playerLine=(u)=>{const p=chars[u];if(!p)return '';return `${p.name} — HP ${p.hp}/${p.max_hp} | Mana ${p.mana}/${p.max_mana} | ${e.positions?.['p:'+u]??'?'} m`+(e.mana_control?.[u]?.pele?' | Pele ativa':'')+(e.mana_control?.[u]?.zona?' | Zona ativa':'')+(e.ki_control?.[u]?.ki?' | Ki':'')+(e.ki_control?.[u]?.zetten?' | Zetten':'');};
  if(opening&&!e.pending&&e.members.length>1)parts.push(...e.members.map(playerLine).filter(Boolean));
  else if(c)parts.push(playerLine(uid));
  if(!e.pending){
   if(!opening){const injured=e.members.filter(u=>u!==uid&&chars[u]?.hp<chars[u]?.max_hp);if(injured.length)parts.push('Aliados feridos: '+injured.map(u=>`${chars[u].name} ${chars[u].hp}/${chars[u].max_hp} HP @ ${e.positions?.['p:'+u]??'?'} m`).join(' · '));}
   const enemies=e.enemies.filter(n=>n.hp>0);
   if(enemies.length)parts.push('*Alvos*',...enemies.map(n=>`${n.id} — ${n.name} | HP ${n.hp}/${n.max_hp} | ${e.positions?.['e:'+n.id]??'?'} m`));
  }
  const conditions=Object.entries(e.battle_conditions||{}).flatMap(([target,states])=>(states||[]).filter(x=>x.until_countered||x.remaining>0||x.active_turn===`${e.dungeon_room||0}:${e.round}:${e.cursor}`).map(x=>`${name(target)||'Participante'}: ${e.battle_condition_catalog?.[x.id]?.name||x.id}${x.until_countered?'':' ('+x.remaining+' t)'}`));
  if(conditions.length)parts.push('Condições: '+conditions.join(' · '));
  if(uid&&e.wards?.[uid]?.amount)parts.push('Proteção de '+c.name+': '+e.wards[uid].amount+'.');
  if(e.specialization_tactics_version===2){const fx=(e.specialization_effects||[]).filter(x=>x.charges>0&&x.until>=e.round),zones=(e.specialization_zones||[]).filter(x=>x.until>=e.round);if(fx.length||zones.length)parts.push('\n*Táticas ativas*',...fx.map(x=>`${name(x.target)||'Participante'}: ${x.label||x.op}; ${x.charges} uso(s), até R${x.until}.`),...zones.map(z=>`Zona em ${z.position} m; raio ${z.radius} m, até R${z.until}.`));}
  if(e.creature_tactics_version===1&&e.enemies.some(n=>n.hp>0&&(n.tactical_preparation||n.control_zone||n.boss_anchor?.active||n.tactical_ward||n.summoned_by)))parts.push('\n*Ameaças especiais*',...e.enemies.filter(n=>n.hp>0).flatMap(n=>[n.tactical_preparation?'Alvo '+n.id+': '+e.creature_tactics_catalog[n.tactical_preparation.kind].warning+' Alvo a'+(e.members.indexOf(n.tactical_preparation.target)+1)+' em '+n.tactical_preparation.focus+' m.':null,n.control_zone?'Lentidão do alvo '+n.id+' em '+n.control_zone.position+' m; /interagir foco '+n.id+' a até 2 m.':null,n.boss_anchor?.active?'Núcleo do alvo '+n.id+' em '+n.boss_anchor.position+' m; /interagir nucleo '+n.id+' a até 2 m.':null,n.tactical_ward?'Alvo '+n.id+': proteção '+n.tactical_ward.amount+'.':null,n.summoned_by?'Alvo '+n.id+': compartilha turno com '+n.summoned_by+'.':null]).filter(Boolean),'/ameacas: respostas e detalhes.');
  if(e.surprise_version===1){const pending=Object.keys(e.surprise?.pending||{}).map(name).filter(Boolean);if(pending.length)parts.push('Surpreendidos: '+pending.join(', ')+'.');if(e.surprise?.alert)parts.push('Alerta das próximas salas ativo.');}
  if(!e.pending&&uid&&e.engagement_version===1){const position=e.positions?.[token],engaged=e.enemies.filter(n=>n.hp>0&&Number.isFinite(position)&&Math.abs(position-e.positions?.['e:'+n.id])<=2);if(engaged.length)parts.push('Engajado: '+engaged.map(n=>n.name).join(', ')+'. /acao desengajar para retirada segura.');}
  if(e.pending)parts.push(`*Próximo:* ${c?.name||'Alvo'}, escolha uma reação no menu. /reagir aceitar resolve o ataque.`);
  else parts.push(`Ação: ${e.turn_action?'usada':'livre'} | Movimento: ${e.turn_moved?'usado':'livre'}`,e.turn_action?'Use /fim para encerrar a vez.':'Escolha sua ação no /menu.');
  parts.push('/status: quadro completo.');const short=parts.join('\n');const board=/Rodada [^\n]*\nIniciativa:[\s\S]*?(?:Aguardando reação de[^\n]*|Vez de[^\n]*(?:\nAção:[^\n]*)?)/;
  if(board.test(result.reply))result.reply=result.reply.replace(board,'\n'+short);else if(cmd==='/cena')result.reply+='\nEncenação registrada; nenhuma ação de combate foi executada.\n'+short;
 }
 if(result.story_event?.context)result.story_event.context.compact_turns=true;
 return result;
}
if(typeof module!=='undefined')module.exports={compactTurnRecord};
