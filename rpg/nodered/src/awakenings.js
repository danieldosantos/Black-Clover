/* Três despertares: narrativa proposta pela IA, mecânica e recompensa fixadas pelo sistema. */
function createAwakenings(R,D,clock=()=>new Date(),random=Math.random){
 const levels=[30,60,90],bonuses={30:{refinamento:50,vitalidade:100,mana:100},60:{refinamento:100,vitalidade:200,mana:150},90:{refinamento:150,vitalidade:300,mana:200}},commands=['/arco-pessoal','/despertar','/iniciar-despertar','/aprovar-arco','/validar-marco'],fail=t=>{throw new R.RuleError(t);};
 function next(c){return levels.find(l=>c?.awakenings?.stages?.[l]?.status!=='rewarded');}
 const labels={awaiting_evidence:'aguardando novas experiências registradas',needs_generation:'aguardando geração válida',generating:'agente preparando missão',available:'missão disponível',active:'missão em andamento',ready:'vitória confirmada; escolha seu bônus',rewarded:'concluído'};
 function status(c){const rows=levels.map(l=>{const stage=c?.awakenings?.stages?.[l];return `NV${l}: ${labels[stage?.status]|| (c.level<l?'bloqueado pelo nível':'aguardando análise do histórico')} — ${stage?.mission?.title||'missão ainda não gerada'}${stage?.reward?' | escolha: '+stage.reward:''}`;});return `Despertares pessoais de ${c.name}\nNível atual: ${c.level}\n`+rows.join('\n')+'\nA IA analisa registros de ações e cenas de pelo menos três quests/masmorras concluídas, incluindo duas ações mecânicas e uma encenação. Falas são evidências de interpretação, não fatos automáticos.\n/despertar missao consulta sua missão; /iniciar-despertar inicia a etapa disponível, sozinho em Clover - Desperta. É uma batalha: NV30 tem duas fases; NV60 e NV90 têm três. Entre as fases, /avancar. Derrota não mata nem interna, e você pode tentar de novo. Depois da vitória: /despertar refinamento, vitalidade ou mana no grupo de despertar.\nBônus por etapa 30/60/90: dano mágico +50/+100/+150; HP máximo +100/+200/+300; mana máxima +100/+150/+200. Uma escolha por etapa; etapas em ordem. Folhas, Arcano e contratos não são concedidos.'+(c.personal_arc?.reward?'\nBenefício do arco antigo preservado; não substitui as novas etapas.':'');}
 function mission(c){const l=next(c),st=c?.awakenings?.stages?.[l];if(!st?.mission)return status(c);return `Missão pessoal NV${l} — ${st.mission.id}\n${st.mission.title}\n${st.mission.premise}\nLeitura narrativa do personagem (hipótese fundamentada): ${st.mission.personality}\n${rivalOf(st.mission,c).name} — ${rivalOf(st.mission,c).motive}\nBatalha individual em ${phaseCount(l)} fases. Dono: ${c.name}.\nEvidências utilizadas: ${st.mission.evidence_ids.join(', ')}\nEstado: ${labels[st.status]||st.status}. /iniciar-despertar em Clover - Desperta quando estiver livre.`;}

 // Batalha em fases: a história vem da missão; criaturas, HP e dano vêm somente do sistema.
 const clone=x=>JSON.parse(JSON.stringify(x)),phaseCount=level=>level===30?2:3,titles=['Provação','Rival','Despertar'];
 const recovery=.35;
 // Duração fixa por fase; a força dos golpes acompanha a ficha para manter o mesmo risco em estilos diferentes.
 const balance={loss:{30:.7,60:.8,90:.8},absorb:1,magic:.4,step:.19,support:.8,physical:.95,low:.4,high:2.2},turns={30:[2.5,4.5],60:[2,3.5,4.5],90:[2,3.5,4.5]};
 function ranged(c){return R.items.damage(c,'magic',R.magic(c))>=R.items.damage(c,'physical',R.physical(c));}
 function measure(c,level,phase,enemies,attempts){
  // Regra 5e: força fixa por etapa e fase, em vez de calculada pela ficha do jogador.
  if(R.combat5e.on&&enemies[0]?.ficha_5e){const f=R.combat5e.DESPERTAR[level][phase-1];for(const n of enemies){const b=R.combat5e.fichaDespertar(n.bestiary_snapshot,level);n.ficha_5e=b;n.level=b.nivel;n.stats={...b.stats};n.hp=n.max_hp=b.hp;n.damage=b.dano;}return {hp:f.hp*(R.combat5e.DESPERTAR.apoio[c.specialization]||1)*Math.max(.6,1-.1*attempts),dano:f.dano,threat:1};}
  const top=phase===phaseCount(level),base=top?.325:.175,d=R.defenses(c),rounds=turns[level][phase-1],share=rounds/turns[level].reduce((a,b)=>a+b,0);
  // Barreira protege só enquanto houver mana para mantê-la junto dos ataques.
  const upkeep=Math.min(1,c.max_mana/(turns[level].reduce((a,b)=>a+b,0)*250)),block=(100+100*R.items.stat(c,'P'))/c.max_hp*balance.absorb*upkeep;let chances=0,covered=0;
  enemies.forEach((n,i)=>{const magic=n.attack_kind==='magic'&&n.mana>100,kind=magic?'magic':'physical',chance=R.hitChance(R.defenses(n)[kind+'_attack']+(top?2:0),d[kind+'_defense']);chances+=chance;if(i===0&&R.items.stat(c,'I')>=Math.max(0,(n.stats[magic?'I':'D']||0)-1))covered+=chance*block;});
  // Cada derrota na mesma etapa reduz a resistência em 10%, até o limite de 40%.
  const relief=Math.max(.6,1-.1*attempts),threat=Math.min(balance.high,Math.max(balance.low,(share*balance.loss[level]/rounds+covered)/(chances*base)));
  return {hp:rounds/4*(ranged(c)?balance.magic+balance.step*['P','I','V'].reduce((v,k)=>v+R.items.stat(c,k),0)/2:balance.physical)*(ranged(c)&&['protecao','recuperacao'].includes(c.specialization)?balance.support:1)*relief,threat:Number(threat.toFixed(3))};
 }
 const fallback={name:'Cavaleiro das Cinzas',motive:'Alguém marcado pelas batalhas deste personagem, que voltou para provar que seu ideal não resiste à dor.',entrance:'Você chegou até aqui sem entender o que deixou pelo caminho.',final:'Então mostre. Mostre do que esse seu grimório é feito!'};
 function rivalOf(m){const r=m?.rival;return r&&r.name?{...fallback,...r}:fallback;}
 function weaker(c){const d=R.defenses(c);return d.physical_defense<d.magic_defense?'physical':'magic';}
 function humans(c){return D.BESTIARY.filter(b=>b.category==='humano'&&!b.quest_only&&!b.festival_only&&!b.dungeon_boss_only&&c.level>=b.min_level&&c.level<=b.max_level);}
 function pick(list){return list[Math.floor(random()*list.length)];}
 function foes(c,level,phase,mission,ctx,recent,attempts){
  const total=phaseCount(level),rival=rivalOf(mission).name;let ids=null;
  if(phase>1){const people=humans(c),aimed=level>30?people.filter(b=>b.attack===weaker(c)):[];ids=[pick(aimed.length?aimed:people)?.id].filter(Boolean);
   if(level===90&&phase===3){const bosses=D.BESTIARY.filter(b=>b.dungeon_boss_only&&!b.quest_only&&c.level>=b.min_level&&c.level<=b.max_level);if(bosses.length)ids=[pick(bosses).id];}}
  // A fase inicial usa duas criaturas comuns; o chefe fica reservado às fases do rival.
  const plain=D.BESTIARY.filter(b=>b.category!=='humano'&&!/^demonio_(intermediario|superior|supremo)$/.test(b.category)&&!b.quest_only&&!b.festival_only&&!b.dungeon_boss_only&&b.role!=='elite'&&c.level>=b.min_level&&c.level<=b.max_level).map(b=>b.id);
  if(phase===1&&plain.length)ids=plain;
  const room=R.encounter([{...c,hp:c.max_hp,mana:Math.max(1,c.mana)}],'normal',null,2,'defense-d20-v1',0,{...ctx,title:mission.title+' '+mission.premise,recent_enemy_ids:recent,...(ids?.length?{creature_ids:ids}:{}),...(phase===1?{extra_enemy:true}:{})});
  for(const n of room.enemies){n.intent='nao-letal';if(n.bestiary_id)recent.push(n.bestiary_id);
   if(phase>1){const form=n.bestiary_snapshot?.name;n.name=phase===2?rival:level===90&&form?rival+' — '+form:rival+' — poder liberado';if(level>30&&phase===2&&!n.nonmagical)n.attack_kind=weaker(c);n.awakening_rival=true;}}
  const m=measure(c,level,phase,room.enemies,attempts);for(const n of room.enemies){n.hp=n.max_hp=Math.max(1,Math.ceil(n.max_hp*m.hp));if(m.dano)n.damage=Math.max(1,Math.ceil(n.damage*m.dano));}
  return {phase,title:titles[phase-1],threat:m.threat,enemies:room.enemies,biome:room.plan?.bestiary?.biome||null,room};
 }
 function startBattle(s,u,g,level,stage,cfg){
  const c=R.vigorHp(s.chars[u]),m=stage.mission,day=R.day(),on=k=>cfg[k]==='true';
  const ctx={enabled:true,source:'quest',awakening:true,devil_contracts:on('DEVIL_CONTRACTS_ENABLED'),grimoire_bonuses:on('GRIMOIRE_BONUSES_ENABLED'),critical_hits:on('CRITICAL_HITS_ENABLED')};
  if(c.hp<=c.max_hp*.35||c.mana<=0)fail('Recupere-se antes do despertar: HP acima de 35% e mana positiva.');
  const losses=(stage.history||[]).filter(h=>h.source==='personal_mission_result'&&h.result==='failed'&&h.battle).length,recent=[],phases=Array.from({length:phaseCount(level)},(_,i)=>foes(c,level,i+1,m,ctx,recent,losses));
  const q={id:m.id,title:m.title,objective:m.premise,min_level:level,min_rank:0,min_party:1,difficulty:'normal',fame:0,merits:0,stars:0,mission_xp:0,repeatable:false,personal_awakening:{owner:u,level,mission_id:m.id}};
  s.lobby=[u];const e=R.questStart(s,q.id,2,'defense-d20-v1',0,ctx,q);
  e.personal_awakening={owner:u,level};e.group_jid=g;e.festival_nonlethal=true;delete e.devil_relic_plan;e.dungeon_room=1;e.enemies=clone(phases[0].enemies);delete e.plan.risk;e.party_scale={damage:phases[0].threat};
  e.awakening_battle={version:1,level,phase:1,total:phases.length,cleared:[],rival:rivalOf(m),phases:phases.map(({room,...x})=>x),start:{hp:c.hp,mana:c.mana}};
  R.bestiary.assess(e,{[u]:c});Object.assign(s.quest_runs[e.quest_run],{enemy_ids:recent,awakening_battle:true});
  stage.attempts_today=(stage.attempt_day===day?stage.attempts_today||0:0)+1;stage.attempt_day=day;stage.status='active';stage.active_run=e.quest_run;
  return `*${m.title}*\n${m.premise}\n\n*Fase 1/${phases.length} — ${titles[0]}*\nAs ameaças chegam primeiro. ${e.awakening_battle.rival.name} observa de longe.\nDerrota não mata nem interna.\n\n`+R.board(e,{[u]:c});
 }
 function nextPhase(s,u){
  const e=s.encounter,b=e.awakening_battle,c=s.chars[u];if(!e.members.includes(u))fail('Este despertar pertence a outro personagem.');
  const wave=b.phases[b.phase];if(!wave)fail('Não há outra fase.');const p={[u]:c};
  R.nature.enterRoom(e);b.phase++;e.dungeon_room=b.phase;e.party_scale={damage:wave.threat};delete e.disengaged;e.phase='combat';if(s.story_pending)delete s.story_pending[u];
  let id=Math.max(...e.enemies.map(n=>n.id));const enemies=clone(wave.enemies);for(const n of enemies)n.id=++id;if(b.phase===b.total)enemies[0].boss=true;e.enemies.push(...enemies);
  e.order=R.rollInitiative(e,p,['p:'+u,...enemies.map(n=>'e:'+n.id)]);e.cursor=0;R.resetReaction(e,R.current(e));e.pending=null;e.turn_action=false;e.turn_moved=false;e.positions['p:'+u]=0;
  for(const n of enemies){const t='e:'+n.id;e.positions[t]=6;const av=a=>D.AV[a][Math.min(D.AV[a].length-1,n.stats[a]||0)][0];e.av[t]=Object.fromEntries(['D','I'].map(a=>[a,{left:av(a),ready:0}]));e.av_limits[t]=Object.fromEntries(['D','I'].map(a=>[a,av(a)]));}
  delete e.summon_reserved;R.tactics.enterRoom(e);R.battleConditions.enterRoom(e,p);R.bestiary.assess(e,p);
  const line=b.phase===2?b.rival.entrance:b.rival.final;
  return `*Fase ${b.phase}/${b.total} — ${titles[b.phase-1]}*\n*${b.rival.name}*: “${line}”\n\n`+R.advance(e,p)+R.board(e,p)+finishBattle(s);
 }
 // Encerra ou troca de fase. Nunca concede XP, ouro, fama ou itens.
 function finishBattle(s){
  const e=s.encounter,b=e?.awakening_battle,r=s.quest_runs?.[e?.quest_run];if(!b||!e.outcome||r?.status!=='active')return '';const u=e.personal_awakening.owner,c=s.chars[u];
  if(e.outcome==='vitória'){
   if(e.enemies.some(n=>n.hp>0)){e.outcome=null;return '';}
   if(b.phase<b.total&&c.hp>0){
    if(!b.cleared.includes(b.phase))b.cleared.push(b.phase);e.outcome=null;e.pending=null;e.phase='between_waves';let text=`\n\n*Fase ${b.phase}/${b.total} vencida!*`;
    if(b.phase+1===b.total&&b.total===3){const hp=Math.min(c.max_hp-c.hp,Math.ceil(c.max_hp*recovery)),mana=Math.min(c.max_mana-c.mana,Math.ceil(c.max_mana*recovery));c.hp+=Math.max(0,hp);c.mana+=Math.max(0,mana);text+=`\n${b.rival.name} se levanta outra vez. O grimório de ${c.name} responde: +${Math.max(0,hp)} HP e +${Math.max(0,mana)} de mana.`;}
    else text+=`\n${b.rival.name} deixa as sombras e caminha até ${c.name}.`;
    return text+'\nQuando estiver pronto, use /avancar.';
   }
   if(b.phase===b.total){b.cleared.push(b.phase);r.status='completed';r.awarded=true;r.eligible_members=[u];r.awards={};r.completed_at=clock().toISOString();return `\n\n*Despertar conquistado!*\n${c.name} venceu ${b.rival.name}.\nEscolha seu bônus permanente: /despertar refinamento, /despertar vitalidade ou /despertar mana.\nDesfecho da história, opcional: /despertar poupar ou /despertar finalizar.`;}
   e.outcome='retirada ou derrota; o personagem caiu junto com o inimigo';
  }
  r.status='failed';r.completed_at=clock().toISOString();c.hp=Math.max(c.hp,Math.min(b.start.hp,c.max_hp));c.mana=Math.max(c.mana,Math.min(b.start.mana,c.max_mana));delete c.condition;delete c.defeat_intent;
  return `\n\n*O despertar ainda não veio.*\n${c.name} volta a si com o HP e a mana que tinha no início. Sem morte e sem internação. Use /iniciar-despertar para tentar de novo.`;
 }
 function fate(s,u,c,choice,g,cfg){
  if(cfg.AWAKENING_GROUP_JID&&g!==cfg.AWAKENING_GROUP_JID)fail('O desfecho é decidido em Clover - Desperta.');if(cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');
  const level=[...levels].reverse().find(l=>['ready','rewarded'].includes(c.awakenings?.stages?.[l]?.status)),st=c.awakenings?.stages?.[level],run=s.quest_runs?.[st?.completed_run];
  if(!run?.awakening_battle||run?.status!=='completed')fail('Vença o rival do seu despertar antes de decidir o desfecho.');if(st.fate)fail('O desfecho desta etapa já foi decidido.');
  st.fate=choice;(st.history ||= []).push({at:clock().toISOString(),source:'rival_fate',run:st.completed_run,choice});const name=rivalOf(st.mission).name;
  return choice==='poupar'?`${c.name} abaixa o grimório. ${name} continua vivo e carrega a lembrança dessa escolha.\nDesfecho registrado: rival poupado. Sem mudança no bônus.`:`${c.name} encerra a luta de uma vez. A história de ${name} termina ali.\nDesfecho registrado: rival finalizado. Sem mudança no bônus.`;
 }
 function command(s,u,g,text,cfg){const [v,...tail]=text.trim().split(/\s+/),cmd=v.toLowerCase(),arg=tail.join(' ').toLowerCase();if(!commands.includes(cmd))return null;const c=s.chars[u];if(!c)fail('Crie sua ficha primeiro.');if(['/aprovar-arco','/validar-marco'].includes(cmd))fail('O arco antigo foi substituído por missões geradas pelos agentes nos níveis 30, 60 e 90. Consulte /despertar.');if(cmd==='/iniciar-despertar'){if(g!==(cfg.AWAKENING_GROUP_JID||cfg.ADVENTURE_GROUP_JID))fail('Inicie a missão pessoal exclusivamente em Clover - Desperta.');}else if(![cfg.SHEETS_GROUP_JID,cfg.AWAKENING_GROUP_JID].filter(Boolean).includes(g))fail('Consulte /despertar em Fichas ou Clover - Desperta.');
  if(cmd==='/arco-pessoal')return !arg?status(c):'Use /historia para registrar sua origem e propósito. Os novos despertares usam os atos e cenas registrados durante quests/masmorras; /despertar mostra o progresso.';
  if(cmd==='/despertar'&&(!arg||arg==='missao'))return arg==='missao'?mission(c):status(c);
  if(cmd==='/iniciar-despertar'&&!arg&&s.encounter?.awakening_battle&&!s.encounter.outcome&&s.encounter.phase==='between_waves'){if(cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');return nextPhase(s,u);}
  if(cmd==='/despertar'&&['poupar','finalizar'].includes(arg))return fate(s,u,c,arg,g,cfg);
  if(cfg.AWAKENING_GROUP_JID&&g!==cfg.AWAKENING_GROUP_JID)fail('A missão e a escolha de recompensa são exclusivas do grupo Clover - Desperta.');if(cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');if(R.medical.blocked(c)||R.items.busy(s,u)||(s.lobby||[]).length)fail('Aguarde concluir a atividade ou liberar a formação antes do despertar.');const level=next(c),stage=c.awakenings?.stages?.[level];if(!level)fail('Os três despertares já foram concluídos.');if(c.level<level)fail(`Esta etapa exige nível ${level}.`);
  if(cmd==='/iniciar-despertar'){if(arg)fail('Use /iniciar-despertar sozinho.');if(stage?.status!=='available'||!stage.mission)fail('Sua missão ainda não foi gerada. Consulte /despertar missao e aguarde a análise automática.');if(s.encounter&&!s.encounter.outcome)fail('Há outra aventura em andamento neste grupo.');if(cfg.MAGIC_SPECIALIZATIONS_ENABLED==='true'&&!c.specialization)fail('Escolha /especializar antes do despertar.');return startBattle(s,u,g,level,stage,cfg);}
  if(cmd==='/despertar'){if(!['refinamento','vitalidade','mana'].includes(arg))fail('Use /despertar, /despertar missao ou escolha refinamento, vitalidade ou mana após sua missão.');if(stage?.status!=='ready')fail('Conclua sua missão pessoal com sucesso completo antes de escolher.');const run=s.quest_runs?.[stage.completed_run];if(!run||run.status!=='completed'||!run.eligible_members?.includes(u)||run.rewards?.personal_awakening?.owner!==u||run.rewards.personal_awakening.level!==level)fail('Prova pessoal inválida; solicite revisão administrativa.');const amount=bonuses[level][arg];if(arg==='refinamento')c.spell_bonus=(c.spell_bonus||0)+amount;else if(arg==='vitalidade'){c.max_hp+=amount;if(c.hp>0)c.hp=Math.min(c.max_hp,c.hp+amount);}else{c.max_mana+=amount;if(c.mana>0)c.mana=Math.min(c.max_mana,c.mana+amount);}stage.reward=arg;stage.amount=amount;stage.status='rewarded';stage.rewarded_at=clock().toISOString();(stage.history ||= []).push({at:stage.rewarded_at,source:'reward_claimed',run:stage.completed_run,reward:arg,amount});return `Despertar NV${level} concluído: ${arg}, +${amount} ${arg==='refinamento'?'dano mágico':arg==='vitalidade'?'HP máximo':'mana máxima'}. Escolha permanente e única nesta etapa. /despertar consulta seu progresso.`;}
 }
 function completed(before,s){for(const [rid,r]of Object.entries(s.quest_runs||{})){const p=r.rewards?.personal_awakening;if(!p||r.status==='active'||before.quest_runs?.[rid]?.status===r.status)continue;const st=s.chars[p.owner]?.awakenings?.stages?.[p.level];if(!st||st.active_run!==rid)continue;if(r.status==='completed'&&r.eligible_members?.includes(p.owner)){st.status='ready';st.completed_run=rid;}else st.status='available';(st.history ||= []).push({at:clock().toISOString(),source:'personal_mission_result',run:rid,result:r.status,...(r.awakening_battle?{battle:true}:{})});}}
 function publicContext(c){if(!c)return null;const l=next(c),st=c?.awakenings?.stages?.[l];return st?.mission?{character:c.name,level:l,status:st.status,goal:st.mission.premise,personality_hypothesis:st.mission.personality,rival:st.mission.rival?{name:st.mission.rival.name,motive:st.mission.rival.motive}:null}:null;}
 return {commands,command,status,publicContext,completed,bonuses,finishBattle};
}
if(typeof module!=='undefined')module.exports={createAwakenings};
