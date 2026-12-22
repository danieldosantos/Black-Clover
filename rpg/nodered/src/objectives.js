/* Cenas de objetivos: apenas comandos validados alteram progresso ou recompensas. */
function createObjectives(R,D,clock=()=>new Date(),random=Math.random){
 const commands=['/objetivo','/proteger','/evacuar','/socorrer','/resgatar','/escoltar','/investigar','/negociar','/passar'];
 const fail=t=>{throw new R.RuleError(t);};
 const sites={arquivo:'O manifesto identifica uma caravana desviada.',ponte:'Marcas recentes apontam para o armazém.',armazem:'Os reféns estão vivos; o chefe aceita uma saída negociada.'};
 const sceneSites=e=>e.objective_sites||sites,siteKeys=['arquivo','ponte','armazem'];
 function create(members,q){return {phase:'objective',objective_version:1,objective_sites:q.renewal?.sites?JSON.parse(JSON.stringify(q.renewal.sites)):null,difficulty:q.difficulty,enemies:[],members:[...members],order:members.map(u=>'p:'+u),cursor:0,round:1,escaped:[],objective_state:{kind:q.objective_kind,limit:q.objective_kind==='escort'?6:4,integrity:100,target:members.length,evacuated:0,rescued:0,escorted:0,guard:0,clues:[],attempts:{},alert:0,negotiated:false,contributions:{},log:[],rewarded:false}};}
 function allowed(e,u){if(e.outcome||e.members[e.cursor]!==u)return ['/objetivo'];const x=e.objective_state,out=['/objetivo','/passar'];if(x.kind==='investigation'){siteKeys.forEach((k,i)=>{if(e.round>=i+1&&!x.clues.includes(k)&&!x.attempts[u+':'+k])out.push('/investigar '+k);});if(x.clues.length>=2)out.push('/negociar');}else {out.push('/proteger');if(x.integrity<100)out.push('/socorrer');if(x.kind==='protection'&&x.evacuated<x.target)out.push('/evacuar');if(x.kind==='escort'){if(x.rescued<x.target)out.push('/resgatar');else if(x.escorted<x.target)out.push('/escoltar');}}return out;}
 function board(e,p){const x=e.objective_state;return R.leadership(e,p)+'\n'+`${e.setting}\n${e.objective}\nRodada ${e.round}/${x.limit} | Vez: ${p[e.members[e.cursor]]?.name||'encerrada'}\n${x.kind==='investigation'?`Pistas ${x.clues.length}/3 | Alerta ${x.alert}/${3+2*x.target} | Acordo ${x.negotiated?'obtido':'pendente'}\n${x.clues.map(k=>sceneSites(e)[k]).join('\n')}\n/investigar arquivo, /investigar ponte (rodada 2+), /investigar armazem (rodada 3+), /negociar (2 pistas).`:`Integridade ${x.integrity}/100 | ${x.kind==='protection'?`Evacuados ${x.evacuated}/${x.target}\n/proteger, /evacuar, /socorrer.`:`Resgatados ${x.rescued}/${x.target} | Escolta ${x.escorted}/${x.target}\n/resgatar, /escoltar (após todos os resgates), /proteger, /socorrer.`}`}\n${x.kind==='protection'?'Completo: sobreviver 4 rodadas e evacuar todos; parcial: sobreviver e evacuar ao menos um.':x.kind==='escort'?'Completo: resgatar e escoltar todos; parcial no prazo: ao menos um resgate com integridade positiva.':'Completo: acordo com 3 pistas; parcial: acordo com 2, ou relatório com 2 pistas ao fim do prazo.'}\nOpcional completo: integridade 70+ ou, na investigação, alerta até 1.\nCada ação válida encerra sua vez. /fim ou /passar passa sem contribuição. /objetivo consulta.\nResultado: ${e.outcome||'em andamento'}.`;
 }
 function finish(s,result){const e=s.encounter,x=e.objective_state,r=s.quest_runs[e.quest_run];if(x.rewarded||r.status!=='active')return '';x.result=result;x.finished_at=clock().toISOString();x.rewarded=true;r.objective_result=result;r.objective_state=x;
  if(result==='failed'){e.outcome='fracasso';return R.questFinish(s);}
  const partial=result==='partial';if(partial){for(const share of Object.values(r.squads))for(const k of ['fame','merits','stars'])share[k]=k==='stars'?0:Math.floor(share[k]/2);r.rewards={...r.rewards,merits:r.rewards.personal_awakening?0:1,mission_xp:r.rewards.personal_awakening?0:1};}
  e.outcome='vitória';let text=R.questFinish(s);const bonus=!r.rewards.personal_awakening&&!partial&&(x.kind==='investigation'?x.clues.length===3&&x.alert<=1:x.integrity>=70);r.optional_completed=bonus;
  for(const u of r.eligible_members){if(r.rewards.personal_awakening)continue;text+='\n'+R.reward(s.chars[u],'normal',partial?1:2,{coins:(partial?10:25)+(bonus?5:0),crystal:false,label:partial?'sucesso parcial':'objetivo concluído'},{...R.rewardContext(e,s),source:e.festival_run?'festival':'objective',partial});if(bonus)s.chars[u].merits+=R.holidayRewards.factor();}
  if(partial){r.status='partial';e.outcome='sucesso parcial';}else e.outcome='vitória';
  r.completed_at=clock().toISOString();text+=bonus?`\nObjetivo opcional: +${5*R.holidayRewards.factor()} ouro e +${R.holidayRewards.factor()} mérito(s) pessoal(is) por participante elegível.`:'';
  return text+'\nParticipação: '+Object.entries(x.contributions).map(([u,c])=>`${s.chars[u]?.name}: ${c.actions} ações, ${c.successes} sucessos`).join('; ');
 }
 function command(s,u,g,text,cfg){if(g!==cfg.ADVENTURE_GROUP_JID)fail('Use os comandos de objetivos em Aventuras e Quests.');const e=s.encounter;if(e?.phase!=='objective')fail('Não há missão de objetivos. Consulte /quests e /quest O01.');const x=e.objective_state,[cmd,...parts]=text.trim().split(/\s+/),arg=parts.join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  if(['/objetivo','/status'].includes(cmd)){if(arg)fail('Envie /objetivo sozinho.');return board(e,s.chars);}
  if(cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');if(e.outcome)fail('Missão encerrada. Consulte /objetivo.');if(!e.members.includes(u))fail('Você não participa desta missão.');if(e.members[e.cursor]!==u)fail('Aguarde sua vez. Consulte /objetivo.');if(!R.active(e,s.chars,u))fail('Personagem indisponível. O administrador pode encerrar a missão.');
  const skip=['/fim','/passar'].includes(cmd),allowed=x.kind==='investigation'?['/investigar','/negociar']:x.kind==='protection'?['/proteger','/evacuar','/socorrer']:['/resgatar','/escoltar','/proteger','/socorrer'];if(!skip&&!allowed.includes(cmd))fail('Esta é uma cena de objetivos, sem ataques. Consulte /objetivo para as ações.');if(cmd!=='/investigar'&&arg)fail('Envie este comando sozinho. Falas usam /cena texto.');
  if(cmd==='/investigar'){const index=siteKeys.indexOf(arg);if(index<0)fail('Locais: arquivo, ponte, armazem.');if(e.round<index+1)fail('Este local ainda não foi alcançado.');if(x.clues.includes(arg)||x.attempts[u+':'+arg])fail('Pista já obtida ou tentativa deste jogador já realizada.');}
  if(cmd==='/negociar'&&x.clues.length<2)fail('Reúna pelo menos duas pistas antes de negociar.');if(cmd==='/escoltar'&&x.rescued<x.target)fail('Resgate todos antes de escoltar.');if((cmd==='/evacuar'&&x.evacuated>=x.target)||(cmd==='/resgatar'&&x.rescued>=x.target)||(cmd==='/escoltar'&&x.escorted>=x.target))fail('Etapa já concluída. Escolha proteção ou apoio.');if(cmd==='/socorrer'&&x.integrity>=100)fail('A integridade já está completa.');
  let textResult='Vez passada.';
  if(!skip){const c=s.chars[u],attrs=cmd==='/investigar'||cmd==='/negociar'?['I']:cmd==='/proteger'?['V','P']:cmd==='/socorrer'?['I','P']:['D','F'],firstDie=1+Math.floor(random()*20),die=R.battleConditions.exhaustion(c)>=1?Math.min(firstDie,1+Math.floor(random()*20)):firstDie,modifier=Math.max(...attrs.map(a=>Number(R.items.stat(c,a)||0)))+R.training(c),dc=(x.check_dc||11)+(cmd==='/negociar'?1:0),ok=die+modifier>=dc;
   const credit=x.contributions[u] ||= {actions:0,successes:0,by_action:{}};credit.actions++;credit.successes+=Number(ok);credit.by_action[cmd]=(credit.by_action[cmd]||0)+1;textResult=`${c.name}: ${cmd} — d20 ${die} + ${modifier} = ${die+modifier}; CD ${dc}: ${ok?'sucesso':'falha'}.`;
   if(cmd==='/proteger')x.guard+= (ok?24:12)/(e.personal_awakening?1:x.target);
   if(cmd==='/socorrer'&&ok)x.integrity=Math.min(100,x.integrity+10/x.target);
   if(cmd==='/evacuar'&&ok)x.evacuated++;
   if(cmd==='/resgatar'&&ok)x.rescued++;
   if(cmd==='/escoltar'&&ok)x.escorted++;
   if(cmd==='/investigar'){x.attempts[u+':'+arg]=true;if(ok)x.clues.push(arg);else x.alert++;}
   if(cmd==='/negociar'){if(ok)x.negotiated=true;else x.alert+=2;}
   x.log.push({round:e.round,actor:u,command:cmd,argument:arg,die,modifier,dc,success:ok});
  }
  let result=null;if(x.kind==='investigation'&&x.negotiated)result=x.clues.length===3?'full':'partial';if(x.kind==='investigation'&&x.alert>=3+2*x.target)result='failed';if(x.kind==='escort'&&x.escorted>=x.target)result='full';
  e.cursor++;while(e.cursor<e.members.length&&!R.active(e,s.chars,e.members[e.cursor]))e.cursor++;
  if(!result&&e.cursor>=e.members.length){if(x.kind!=='investigation'){const hazard=(x.kind==='protection'?22:12)+1+Math.floor(random()*6),damage=Math.max(0,Math.ceil(hazard-x.guard));x.integrity=Math.max(0,x.integrity-damage);textResult+=`\nPerigo da rodada: ${hazard}; proteção ${Math.floor(x.guard)}; integridade -${damage}.`;x.guard=0;if(x.integrity===0)result='failed';}
   if(!result&&e.round>=x.limit){result=x.kind==='investigation'?(x.clues.length>=2?'partial':'failed'):x.kind==='protection'?(x.evacuated===x.target?'full':x.evacuated>0?'partial':'failed'):(x.rescued>0?'partial':'failed');}if(!result){e.round++;e.cursor=e.members.findIndex(w=>R.active(e,s.chars,w));if(e.cursor<0)result='failed';}}
  if(result)textResult+=finish(s,result);return textResult+'\n\n'+board(e,s.chars);
 }
 return {commands,create,board,command,allowed};
}
if(typeof module!=='undefined')module.exports={createObjectives};
