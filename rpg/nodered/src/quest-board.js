/* Edições públicas derivadas do histórico; a definição executada é congelada no run. */
function createQuestBoard(R,D,clock=()=>new Date(),random=Math.random){
 const clone=x=>JSON.parse(JSON.stringify(x)),closed=r=>['completed','partial'].includes(r.status)&&r.awarded,baseId=r=>r.rewards?.template_id||r.rewards?.renewal?.template_id||r.quest_id;
 const places=['Estrada de Hage','Bosque de Kikka','Ponte de Saussy','Campos da Fronteira','Ruínas da Colina','Portão da Vila','Margens da Nascente','Acampamento do Vale'];
 const threats=[['Saqueadores na rota','Uma patrulha de saqueadores interrompeu a passagem; neutralize os hostis e assegure a rota.','Saqueador regional'],['Feras junto ao povoado','Feras de mana cercam a região; afaste a ameaça derrotando as criaturas hostis.','Fera de mana'],['Construtos descontrolados','Construtos bloqueiam o caminho; desative os guardiões hostis antes de reabrir a passagem.','Construto descontrolado'],['Posto sob ataque','Invasores mágicos atacam um posto local; derrote a força hostil que impede a retomada.','Mago invasor']];
 const stamp=r=>{const v=r.completed_at||r.created_at;return typeof v==='number'?v:Date.parse(v||'')||0;};
 const ordered=list=>[...list].sort((a,b)=>stamp(a)-stamp(b)||String(a.id).localeCompare(String(b.id)));
 function runs(s,id){return Object.values(s.quest_runs||{}).filter(r=>baseId(r)===id&&!r.rewards?.festival);}
 function edition(s,id){return 1+Math.max(s.quest_board_state?.[id]?.last_closed||0,Object.values(s.squads||{}).some(g=>(g.completed||[]).includes(id))?1:0,...runs(s,id).filter(closed).map(r=>r.rewards?.renewal?.edition||1));}

 function combatTheme(q){
  if(q.objective_kind||q.festival&&!q.enemy_categories)return null;
  if(Array.isArray(q.enemy_categories)&&q.enemy_categories.length)return [...q.enemy_categories];
  if(q.renewal?.scenario){if(q.renewal.scenario==='Feras junto ao povoado')return ['besta_magica'];if(q.renewal.scenario==='Construtos descontrolados')return ['construto'];if(['Saqueadores na rota','Posto sob ataque'].includes(q.renewal.scenario))return ['humano'];}
  const text=String(q.objective||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  if(/construt|sentinela|guardioes arcanos|guardiao arcano/.test(text))return ['construto'];
  if(/demonio/.test(text))return ['demonio_inferior','demonio_intermediario'];
  if(/feras de mana|bestas magicas|criaturas de mana/.test(text))return ['besta_magica'];
  if(/\bferas\b|\banimais\b/.test(text))return ['animal','besta_magica'];
  if(/bandido|saqueador|saqueadores|assaltante|mercenario|invasor|guarnicao|\bmagos\b|destacamento/.test(text))return ['humano'];
  return null;
 }
 const ordinary=base=>!base.objective_kind&&!base.refinement_encounter&&!base.devil_relic_tier&&!base.festival&&!base.personal_awakening&&!base.enemy_categories?.length;
 const threatNames={animal:['Animais hostis','Fera selvagem'],humano:['Invasores ou saqueadores','Hostil humano'],besta_magica:['Feras mágicas','Fera de mana'],construto:['Construtos hostis','Construto'],criatura_magica:['Criaturas mágicas','Criatura mágica'],morto_vivo:['Mortos-vivos','Morto-vivo'],planta:['Plantas hostis','Planta desperta'],dragao:['Dragões e serpes','Dragão']};
 const hash=typeof sha256==='function'?sha256:require('./sha256').sha256;
 function editionChoice(base,n,label,list){
  const cycle=Math.floor((n-2)/list.length),index=(n-2)%list.length;
  const shuffled=round=>[...list].sort((a,b)=>hash(base.id+':'+label+':'+round+':'+a).localeCompare(hash(base.id+':'+label+':'+round+':'+b)));
  const order=shuffled(cycle);
  if(cycle>0&&order[0]===shuffled(cycle-1).at(-1))[order[0],order[1]]=[order[1],order[0]];
  return order[index];
 }
 function unknownThreat(base,q,n){
  const location=q.renewal?.location||base.briefing_location||'local designado';
  q.random_threat=true;
  if(n>1)q.title=base.title+' — '+location+' · edição '+n;
  const purpose=n===1&&base.briefing?base.briefing.replace(/\bferas\b/gi,'ameaças'):'Em '+location+', moradores relataram atividade hostil. Investigue o local, proteja a população e assegure o objetivo do contrato '+base.title+'.';
  q.objective=purpose+' A identidade dos adversários será revelada no início da missão.';
  delete q.briefing;
  if(q.renewal){q.renewal.scenario='Ameaça não identificada';q.renewal.enemy_name='Hostil regional';}
  return q;
 }
 function revealThreat(s,q,chars,context={}){
  if(!q.random_threat||context.creature_ids)return combatTheme(q);
  const available=[...new Set(R.bestiary.eligibleProfiles(chars,{...context,source:'quest',enemy_categories:Object.keys(threatNames)}).map(b=>b.category))];
  if(!available.length)throw new R.RuleError('Não há criatura compatível com a formação nesta missão.');
  const prior=runs(s,q.template_id||q.id).filter(closed).sort((a,b)=>(a.rewards?.renewal?.edition||1)-(b.rewards?.renewal?.edition||1)||stamp(a)-stamp(b)).at(-1);
  const previous=prior?combatTheme(prior.rewards)||[]:s.encounter?.plan?.bestiary?.enemy_categories||[];
  const different=available.filter(category=>!previous.includes(category));
  const choices=different.length?different:available;
  const category=choices[Math.floor(random()*choices.length)],theme=threatNames[category];
  q.enemy_categories=[category];
  q.objective=q.objective.replace(' A identidade dos adversários será revelada no início da missão.','')+' Ameaça identificada: '+theme[0]+'.';
  q.revealed_threat=theme[0];
  if(q.renewal){q.renewal.scenario=theme[0];q.renewal.enemy_name=theme[1];}
  return q.enemy_categories;
 }
 function generate(base,n){if(n===1){const q=clone(base);q.stars=R.questStarAward(q);return ordinary(base)?unknownThreat(base,q,n):q;}const k=n-2,location=ordinary(base)?editionChoice(base,n,'local',places):places[k%places.length],scenario=threats[Math.floor(k/places.length)%threats.length],people=['mensageiros','caravaneiros','artesãos','peregrinos'][Math.floor(k/(places.length*threats.length))%4],q=clone(base);delete q.briefing;delete q.briefing_location;q.id=base.id+'-N'+String(n).padStart(6,'0');q.template_id=base.id;q.daily_key=base.id;q.repeatable=true;q.stars=R.questStarAward(q,0);q.renewal={version:1,template_id:base.id,edition:n,location,scenario:scenario[0],enemy_name:scenario[2],people};
  if(base.refinement_encounter){q.title=base.title+' · edição '+n;q.briefing=base.briefing;q.briefing_location=base.briefing_location;q.renewal.location=base.briefing_location;q.renewal.scenario='Expedição de alto nível';}
  else if(base.devil_relic_tier){q.title=base.title+' — '+location+' · edição '+n;q.objective=base.objective+' Local desta edição: '+location+'.';q.renewal.scenario='Vestígio demoníaco';q.renewal.enemy_name='Manifestação demoníaca';}
  else if(base.objective_kind==='protection'){q.title=`Abrigo dos ${people} — ${location} · edição ${n}`;q.objective=`Proteja o abrigo de ${people} em ${location} por quatro rodadas e evacue todos os civis enquanto a ameaça é contida. Situação: ${scenario[0]}.`;}
  else if(base.objective_kind==='investigation'){const people=['mensageiros','caravaneiros','artesãos','peregrinos'][Math.floor(k/places.length)%4];q.renewal.people=people;q.title=`Desaparecimento de ${people} — ${location} · edição ${n}`;q.objective=`Investigue o desaparecimento de ${people} em ${location} e negocie a libertação dos reféns com provas verificadas.`;q.renewal.sites={arquivo:`O registro de viagem identifica os ${people} desaparecidos em ${location}.`,ponte:`Rastros e testemunhos apontam para o armazém onde os ${people} foram levados.`,armazem:`Os ${people} estão vivos; o intermediário admite negociar uma saída.`};}
  else if(base.objective_kind==='escort'){q.title=`Resgate dos ${people} — ${location} · edição ${n}`;q.objective=`Resgate os ${people} presos em ${location} e escolte a caravana até a saída em seis rodadas. Situação: ${scenario[0]}.`;}
  else if(ordinary(base))return unknownThreat(base,q,n);
  else{q.title=`${base.title} — ${location}: ${scenario[0]} · edição ${n}`;q.objective=`${location}: ${scenario[1]} O grupo protege a passagem dos ${people}.`;}
  return q;
 }
 function current(s,id){return generate(D.QUESTS[id],edition(s,id));}
 function resolve(s,input,start=false){const key=String(input||'').toUpperCase(),base=D.QUESTS[key];if(base){if(base.repeatable)return current(s,key);const prior=runs(s,key).find(r=>r.quest_id===key&&(closed(r)||r.status==='active'));return prior?clone(prior.rewards):generate(base,1);}const match=key.match(/^([QRO]\d{2})-N(\d{6,})$/);if(!match||!D.QUESTS[match[1]])return null;const id=match[1],n=Number(match[2]);if(!Number.isSafeInteger(n)||n<2||key!==id+'-N'+String(n).padStart(6,'0'))return null;const old=runs(s,id).find(r=>r.quest_id===key&&(closed(r)||r.status==='active'));if(old)return clone(old.rewards);return n===edition(s,id)||n===s.quest_board_state?.[id]?.last_closed?generate(D.QUESTS[id],n):null;}
 function status(s,q,u){const id=q.template_id||q.id,history=runs(s,id),active=history.find(r=>r.status==='active'&&r.quest_id===q.id);if(active)return 'EM ANDAMENTO';const last=[...history].reverse().find(r=>r.quest_id===q.id&&closed(r));if(last)return last.status==='partial'?'FINALIZADA — sucesso parcial':'FINALIZADA — concluída';if(s.quest_board_state?.[id]?.last_offer_id===q.id||q.id===id&&Object.values(s.squads||{}).some(g=>(g.completed||[]).includes(id)))return 'FINALIZADA — registro coletivo preservado';const latest=[...history].reverse().find(r=>r.quest_id===q.id);return latest?.status==='failed'?'REABERTA — tentativa anterior sem sucesso':'DISPONÍVEL';}
 function assertOpen(s,q){if(q.festival)return;const id=q.template_id||q.id;if(!D.QUESTS[id])return;const n=q.renewal?.edition||1;if(n<edition(s,id))throw new R.RuleError(`Um esquadrão já concluiu esse contrato (${q.id}). Edição finalizada. Consulte /quest ${current(s,id).id} para a nova missão.`);}
 function details(s,q,u){if(!q)return 'Missão desconhecida. Consulte /quests ou /quests diarias.';const id=q.template_id||q.id,n=q.renewal?.edition||1,next=current(s,id);return `${q.id} — ${q.title}\nEstado: ${status(s,q,u)} | Edição ${n}\n${q.objective}\n${q.briefing?q.briefing_location+" · "+q.briefing+"\n":""}NV${q.min_level}, ${R.partyText(q)}${q.open_party?' (desafio ajustado ao grupo)':''}, ${q.difficulty}; patente ${D.RANKS[q.min_rank][0]}.\n${q.refinement_encounter?"Desfecho narrativo: "+q.refinement_encounter.narrative_reward+" | "+q.stars+" estrelas":`${q.fame} fama, ${q.merits} méritos, ${q.stars} estrelas; ${R.questXpText(s.chars?.[u],q)}.`}\n`+(q.repeatable?'Sem limite diário de conclusões por jogador ou esquadrão; cada edição é premiada uma vez.':'Edição original; recompensa prevista uma única vez.')+(q.renewal?' Cada nova edição concluída concede suas próprias estrelas.':'')+(next.id!==q.id?'\nNova edição publicada: /quest '+next.id:'')+(q.objective_kind?'\nUse /objetivo durante a missão. Sucesso parcial consome a edição, com recompensa reduzida; opcional mantém sua regra.':'');}
 function history(s,id=null){const list=ordered(Object.values(s.quest_runs||{}).filter(r=>!r.rewards?.festival&&D.QUESTS[baseId(r)]&&(!id||baseId(r)===id))).slice(-20).reverse();return list.length?'Histórico de contratos (20 mais recentes):\n'+list.map(r=>`${r.quest_id} — ${r.rewards?.title||r.quest_id}: ${r.status==='completed'?'FINALIZADA — concluída':r.status==='partial'?'FINALIZADA — parcial':r.status==='active'?'EM ANDAMENTO':'ENCERRADA — sem sucesso'} | execução ${r.id}`).join('\n'):'Nenhuma execução registrada.';}
 function board(s,u,mode=''){if(mode.toLowerCase()==='historico')return history(s);if(!['','diarias'].includes(mode.toLowerCase()))return 'Use /quests, /quests diarias ou /quests historico.';const templates=Object.values(D.QUESTS).filter(q=>q.repeatable===(mode.toLowerCase()==='diarias')),recent=ordered(Object.values(s.quest_runs||{}).filter(r=>closed(r)&&templates.some(q=>q.id===baseId(r)))).slice(-3).reverse(),active=s.encounter&&!s.encounter.outcome;return 'MURAL DE QUESTS'+(active?' — há uma missão em andamento; outras aguardam sua conclusão.':'')+'\n'+(recent.length?'Últimas finalizadas:\n'+recent.map(r=>`✅ ${r.quest_id} — ${r.rewards.title}: ${r.status==='partial'?'sucesso parcial':'concluída'}`).join('\n')+'\n\n':'')+'Edições atuais:\n'+templates.map(base=>{const inProgress=runs(s,base.id).find(r=>r.status==='active'),q=inProgress?inProgress.rewards:current(s,base.id);return `[${status(s,q,u)}] ${q.id} — ${q.title} | NV${q.min_level} | ${q.open_party?'grupo livre':q.min_party+'–8'} | ${q.fame} fama/${q.merits} méritos/${q.stars} estrelas${q.renewal?' [RENOVADA — edição anterior FINALIZADA; sem limite diário]':''}`;}).join('\n')+'\n/quest ID mostra a definição atual; /quests historico preserva os resultados anteriores.';}
 function preserve(before,s){for(const r of Object.values(before.quest_runs||{})){const id=baseId(r);if(!closed(r)||r.rewards?.festival||!D.QUESTS[id])continue;const n=r.rewards?.renewal?.edition||1;if(n>=(s.quest_board_state?.[id]?.last_closed||0)){s.quest_board_state ||= {};s.quest_board_state[id]={last_closed:n,last_offer_id:r.quest_id,result:r.status,completed_at:r.completed_at||null};}}}
 function completed(before,s){let out='';for(const [rid,r]of Object.entries(s.quest_runs||{})){if(!closed(r)||closed(before.quest_runs?.[rid]||{})||r.rewards?.festival||!D.QUESTS[baseId(r)])continue;r.completed_at ||= clock().toISOString();preserve({quest_runs:{[rid]:r}},s);const next=current(s,baseId(r));out+=`\n\n✅ Quest ${r.quest_id} FINALIZADA — ${r.status==='partial'?'sucesso parcial':'concluída'}.\n🆕 Nova edição: ${next.id} — ${next.title}. Consulte /quest ${next.id}. Sem limite diário nas renovações; estrelas não se repetem.`;}return out;}
 return {resolve,current,status,assertOpen,details,history,board,completed,preserve,createMissionChain,combatTheme,revealThreat};
function createMissionChain(R,D,clock=()=>new Date()){
  const clone=x=>JSON.parse(JSON.stringify(x));
  const mentors=[{id:'N01',name:'Marta',faction:'Régia',goal:'Manter a paz no Reino',missions:['Q01'],rank:'Júnior'},{id:'N02',name:'Vargo',faction:'Saqueadores',goal:'Negociar rotas',missions:['Q02','Q03'],rank:'Intermediário'},{id:'N03',name:'Lia',faction:'Caravaneiros',goal:'Proteger viajantes',missions:['Q04','Q05'],rank:'Sênior'}];
  const chains={};
  function createChain(mentorId){
    const m=mentors.find(x=>x.id===mentorId);
    if(!m)return null;
    const chain={id:`CH-${m.faction}-${m.rank}`,mentor:m,mentor_id:m.id,faction:m.faction,goal:m.goal,missions:[],sequence:0};
    for(const questId of m.missions){
      chain.missions.push({id:questId,version:1,status:'disponivel',edition:edition(questId),completed:false,previous:null,next:null});
    }
    chains[m.faction]=chain;
    return clone(chain);
  }
  function startChain(s,mentorId,questId,player,u){
    const m=mentors.find(x=>x.id===mentorId);
    if(!m)return 'Mentor não encontrado.';
    if(!s.chars[player])return 'Crie sua ficha primeiro.';
    if(!s.quest_runs[questId])return 'Contrato não encontrado. Consulte /quests.';
    const chain=chains[m.faction];
    if(!chain)return createChain(mentorId);
    return {chain,mentor:m,questId};
  }
  function endChain(s,questId,result,player,u){
    const chain=Object.values(chains).find(c=>c.missions.some(ms=>ms.id===questId));
    if(!chain)return null;
    const mission=chain.missions.find(ms=>ms.id===questId);
    if(!mission)return null;
    mission.status=result;
    mission.completed=true;
    if(result==='completed'){s.quest_board_state[questId]={last_closed:mission.version};}
    return chain;
  }
  return {createChain,endChain,startChain,chains};
}
}
if(typeof module!=='undefined')module.exports={createQuestBoard};
