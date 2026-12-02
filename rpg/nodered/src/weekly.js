/* Boletim factual: não chama IA, não concede recompensas e não altera fichas. */
function weeklyMessages(report) {
  if(!report)return [];
  const format=iso=>new Date(iso).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  const result=[];
  for(const squad of report.squads){
    const header=`*Boletim semanal de Clover*\n${format(report.period_start)} a ${format(report.period_end)} (São Paulo)\n\n*${squad.name}*`;
    const lines=[`Capitão: ${squad.captain||'não cadastrado'}`,`Vice-capitão: ${squad.vice||'não cadastrado'}`,`Estrelas totais: ${squad.stars}`,`Méritos coletivos totais: ${squad.squad_merits}`,`Méritos pessoais conquistados na semana: ${squad.weekly_personal_merits}`,`Membros: ${squad.member_count}`,'','*Feitos registrados na semana*'];
    if(!squad.achievements.length)lines.push('Sem feitos registrados neste período.');
    for(const a of squad.achievements){
      const feats=[];if(a.victories)feats.push(`${a.victories} vitória(s)`);if(a.trainings)feats.push(`${a.trainings} treino(s)`);if(a.levels)feats.push(`+${a.levels} nível(is)`);if(a.promotions)feats.push(`${a.promotions} promoção(ões)`);if(a.arcane)feats.push('despertou o poder arcano');if(a.offices?.length)feats.push('nomeação: '+a.offices.join(', '));feats.push(`+${a.merits} méritos pessoais`);
      lines.push(`• ${a.name}: ${feats.join('; ')}.`);
      if(a.quests?.length)lines.push('  Contratos: '+a.quests.map(q=>`${q.id} — ${q.title}`).join('; ')+'.');
    }
    // Divide sem descartar feitos ou membros. Toda parte repete identificação e período.
    const parts=[];let body=header+'\n';
    for(const line of lines){const chunks=line.match(/[\s\S]{1,2800}/g)||[''];for(const chunk of chunks){if(body.length+chunk.length+1>3400){parts.push(body);body=header+'\n';}body+='\n'+chunk;}}
    parts.push(body);parts.forEach((body,i)=>result.push({squad_id:squad.id,part:i+1,body:body+(parts.length>1?`\n\nParte ${i+1}/${parts.length}`:'')}));
  }
  if(report.mvp){
    const m=report.mvp,header=`*🏅 MVP da Semana*\n${format(m.period_start)} até ${format(m.period_end)} (fim exclusivo; São Paulo)\nSemana de segunda a domingo já encerrada.`,lines=[];
    if(!m.winners?.length)lines.push('Nenhum jogador pontuou com registros confirmados nesta semana.');
    for(const w of m.winners||[]){const squad=report.squads.find(s=>s.id===w.squad_id)?.name||'Sem esquadrão';lines.push(`${w.name} — ${squad}: ${w.score} pontos.\nMéritos: ${w.merits} × 5; quests: ${w.quests} × 10; masmorras NV1: ${w.dungeon1} × 10, NV2: ${w.dungeon2} × 25, NV3: ${w.dungeon3} × 50.`);}
    lines.push('Empates compartilham o título. Reconhecimento honorífico, sem recompensas automáticas.');
    let body=header;const parts=[];for(const line of lines){for(const chunk of line.match(/[\s\S]{1,2700}/g)||['']){if(body.length+chunk.length+2>3400){parts.push(body);body=header;}body+='\n\n'+chunk;}}parts.push(body);parts.forEach((body,i)=>result.push({squad_id:'__mvp__',part:i+1,body}));
  }
  return result;
}
if(typeof module!=='undefined')module.exports={weeklyMessages};
