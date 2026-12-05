/* Uma hora real, persistida no personagem. Nenhum temporizador depende da memória do processo. */
function createTimedTraining(R,D,clock=()=>new Date(),random=Math.random){
 const now=()=>clock().getTime(),stamp=t=>new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(t),fail=t=>{throw new R.RuleError(t);};
 const busy=c=>c?.attribute_training?.status==='active'&&c.attribute_training.ends_at>now();
 const attributes={F:'Força',D:'Destreza',V:'Vigor',P:'Poder',I:'Inteligência',M:'Mana'};
 const exercises={
  F:['Vamos trabalhar postura e aplicação de força em golpes controlados contra alvos resistentes. Você alternará as sequências, corrigindo a base antes de aumentar a intensidade.','Seu exercício será vencer resistências graduais sem perder o equilíbrio. Quero movimentos firmes, controle do impacto e uma postura consistente do começo ao fim.'],
  D:['Vamos treinar deslocamento entre obstáculos e precisão contra alvos móveis. Observe o caminho, controle os passos e ajuste o tempo de cada movimento.','Seu exercício será mudar de direção ao meu sinal e alcançar os alvos na ordem indicada. Precisão e equilíbrio vêm antes da velocidade.'],
  V:['Vamos trabalhar resistência com circuitos progressivos e pausas orientadas. Mantenha o ritmo e a postura; quero consistência ao longo das etapas.','Seu exercício será sustentar a movimentação e a postura defensiva em séries controladas. Observe o próprio ritmo e retome cada sequência com disciplina.'],
  P:['Vamos treinar intensidade e precisão da sua magia contra alvos de resistência diferente. Concentre o poder antes de liberar cada ataque e evite desperdiçar energia.','Seu exercício será alternar a intensidade de manifestações da sua magia mantendo o alvo e a direção. Quero domínio do poder, sem criar efeitos além do seu repertório.'],
  I:['Vou apresentar três situações: um inimigo escondendo sua intenção, um aliado cercado e uma retirada comprometida. Observe os sinais, escolha a prioridade e justifique sua estratégia antes de agir.','Vamos analisar cenários de combate com informações incompletas. Identifique as ameaças, compare as alternativas e explique quando avançar, proteger um aliado ou recuar.'],
  M:['Vamos trabalhar o fluxo da sua mana em exercícios contínuos de concentração. Alterne a circulação e a estabilização da energia, observando onde acontece o desperdício.','Seu exercício será manter um fluxo estável de mana e ajustá-lo entre ciclos de concentração. Quero regularidade e controle da reserva, sem gasto mecânico adicional.']
 };
 const completionLines={
  BC_ASTA:"Terminamos! Amanhã eu quero ver você voltar com a mesma vontade, mesmo que o corpo inteiro reclame!",
  BC_YAMI:"Chega por hoje. Guarda o que funcionou e resolve o resto quando voltar.",
  BC_NACHT:"Pode ir. Na próxima, quero ver o mesmo controle sem que eu precise corrigir cada passo.",
  BC_NOELLE:"Por hoje basta. Na próxima vez, tente manter a postura desde o começo. Eu vou reparar.",
  BC_FINRAL:"Vamos parar por aqui. Descansa, tá? Quero todo mundo inteiro quando a gente voltar.",
  BC_MAGNA:"Fechou! Quando voltar, me mostra que essa garra dura até o último exercício!",
  BC_LUCK:"Já acabou? Que pena! Na próxima eu vou tentar te fazer perder o ritmo.",
  BC_GAUCHE:"Terminamos. Memorize a correção para eu não ter de tirar mais um minuto do meu dia repetindo.",
  BC_VANESSA:"Pode relaxar os ombros. Guarda um pouco dessa teimosia para a próxima rodada, querido.",
  BC_CHARMY:"Hora de comer! Quero ver você repetir o exercício depois de abastecer essa barriga direito.",
  BC_GORDON:"Fiquei feliz por treinarmos juntos… se quiser voltar, eu vou estar aqui.",
  BC_GREY:"A-ah, já terminamos. Se você quiser, na próxima podemos repetir aquela parte bem devagar.",
  BC_ZORA:"Acabou. Da próxima vez que achar que acertou tudo, procura primeiro onde eu poderia te pegar.",
  BC_HENRY:"Vá… descansar. Na próxima… traga o mesmo cuidado do começo ao fim.",
  BC_SECRE:"Basta. Lembre do erro que quase passou despercebido.",
  BC_WILLIAM:"Descanse. A disciplina que cultivou aqui também pode dar firmeza à sua equipe em campo.",
  BC_YUNO:"Terminamos. Quando voltar, repita o exercício sem hesitar no ponto mais difícil.",
  BC_LANGRIS:"Por hoje, chega. Na próxima sessão, quero precisão desde a primeira tentativa.",
  BC_MIMOSA:"Muito bem, encerramos aqui. Respire com calma e me avise se sentir dor ao se levantar.",
  BC_KLAUS:"Treino encerrado. Revise a sequência na ordem correta antes da próxima sessão.",
  BC_LETOILE:"Vamos encerrar. Na próxima, observe em que momento sua percepção começa a se desviar.",
  BC_NOZEL:"Está dispensado. Quero a mesma atenção ao procedimento mesmo quando ninguém estiver fiscalizando.",
  BC_NEBRA:"Chega. Na próxima vez, quero ver se você percebe a falha antes que alguém precise apontá-la.",
  BC_SOLID:"Pode descansar. Quando voltar, espero que consiga repetir o exercício com toda a pressão em cima.",
  BC_FUEGOLEON:"Encerramos por hoje. Na próxima missão, aplique essa disciplina onde ela puder proteger alguém.",
  BC_MEREOLEONA:"Acabou por hoje! Quando voltar, quero ver se mantém a postura quando as pernas começarem a tremer!",
  BC_LEOPOLD:"Treino encerrado! Na próxima eu vou aumentar o ritmo junto com você. Quero ver quem cansa primeiro!",
  BC_RANDALL:"Dispensado. Antes de voltar, repasse a correção que ajudaria você a manter sua posição na formação.",
  BC_CHARLOTTE:"Encerramos. Na próxima sessão, mantenha o controle do primeiro movimento até o último.",
  BC_SOL:"Chega por hoje. Vai descansar e volta com os pés firmes. Quero ver essa base aguentar pressão de verdade.",
  BC_PULI:"Pronto, acabou! Leva contigo aquela sensação de encontrar o ritmo. A próxima começa por aí.",
  BC_JACK:"Acabou. Quando voltar, quero ver se você acha a menor brecha sem que eu precise mostrar onde cortar.",
  BC_SEKKE:"Bah-ha! Aula encerrada. É claro que um trabalho desses merece uma pausa… para o mentor também!",
  BC_EN:"Terminamos. Anote o que ajudou hoje. Numa situação difícil, lembrar de um detalhe pode ajudar todo o grupo.",
  BC_RILL:"Chega por hoje! Já estou imaginando as cores do próximo exercício. Você traz uma ideia também?",
  BC_WALTER:"Encerramos. Recolha o material e verifique se a área está em ordem antes de sair.",
  BC_DOROTHY:"O treino acabou! Se sonhar com ele, experimente mudar só um detalhe e veja aonde isso leva.",
  BC_KIRSCH:"Por hoje basta. Na próxima, quero ver sua execução tão elegante quanto a primeira impressão.",
  BC_RICK:"Encerramos aqui. Repasse o percurso na cabeça e marque o ponto em que precisou parar para pensar.",
  BC_KAISER:"Treino encerrado. Quando voltar, lembre de manter a defesa firme enquanto recupera o fôlego.",
  BC_XERX:"Por hoje, basta. Na próxima sessão, espero que execute a instrução inteira antes de pedir outra.",
  BC_JULIUS:"Já acabou? Justo quando eu ia perguntar por que você escolheu aquele movimento! Quero ouvir na próxima.",
  BC_MARX:"Treino encerrado. Registre o procedimento e volte no horário marcado. Eu tenho outros compromissos para organizar.",
  BC_OWEN:"Pode parar. Antes de sair, confira a respiração e me diga se algum movimento deixou dor.",
  BC_DAMNATIO:"Sessão encerrada. Na próxima, esteja preparado para justificar cada escolha que fez sob pressão.",
  BC_LILY:"Chega por hoje. Beba água, descanse e tenha paciência com o que ainda está aprendendo.",
  BC_ORSI:"Está bom por hoje! Agora venha comer. Eu quero você de pé e alimentado quando voltar a treinar.",
  BC_THERESA:"Pode descansar, criança. Amanhã vamos repetir a parte mais difícil até que você possa fazê-la com calma.",
  BC_FANZELL:"Encerramos! Guarda bem o movimento que resolveu o problema e, por favor, me lembra onde deixei meu casaco.",
  BC_DOMINANTE:"Acabou. Antes de mexer no equipamento de novo, anote o ajuste e guarde cada peça no lugar.",
  BC_MARIELLA:"Terminamos. Refaça o trajeto na memória e descubra qual movimento teria denunciado sua presença.",
  BC_LOROPECHIKA:"Terminamos… ah, espere, eu quase esqueci! Descanse antes de tentar repetir tudo de uma vez, por favor.",
  BC_GADJAH:"Treino encerrado. Quando retornar, execute a mesma sequência com a respiração estável até o fim.",
  BC_FLOGA:"Chega por hoje! Na próxima, quero que você aguente a pressão e ainda tenha fôlego para a última tentativa.",
  BC_POTROF:"Vamos encerrar. Descanse até recuperar o ritmo da respiração. Retomaremos a partir daí.",
  BC_SMURIK:"Por hoje basta. Na próxima sessão, observe o entorno antes de escolher para onde vai se mover.",
  BC_SARADO:"Treino encerrado. Observe como sua energia se distribuiu e volte com uma ideia de como poupar esforço.",
  BC_WITCH_QUEEN:"Está dispensado. Na próxima sessão, traga uma execução digna da minha atenção.",
  BC_KAHONO:"Fim do ensaio! Vai descansar e guarda o ritmo. Quero te ouvir voltar com energia na próxima.",
  BC_KIATO:"Acabou por hoje! Na próxima, quero ver se seus pés acompanham a mudança de ritmo sem você olhar para baixo.",
  BC_GIFSO:"Ora, acabou a rodada! Volte na próxima e vamos ver se você percebe o truque antes dos outros.",
  BC_MARS:"Por hoje, chega. Quando voltar, pense em quem você quer proteger com a força que está construindo.",
  BC_FANA_HUMANA:"Vamos descansar agora. Amanhã você pode retomar no seu ritmo. Eu estarei aqui.",
  BC_LADROS:"Treino encerrado! Na próxima eu quero ver quanto esforço você ainda tem guardado quando achar que acabou.",
  BC_LOTUS:"Vamos por hoje, antes que alguém invente mais trabalho. Até a retirada merece um pouco de prática, sabe?",
  BC_PATRY:"Terminamos. Pense em quem confia no seu julgamento antes de decidir onde empregar essa força.",
  BC_RHYA:"Chega por hoje. Se na próxima encontrar um jeito de fazer a mesma coisa com metade do trabalho, me conta.",
  BC_VETTO:"Acabou por hoje. Volte quando estiver pronto para encarar a parte que quase fez você ceder.",
  BC_FANA_ELFA:"Por hoje basta. Da próxima vez, conserve a calma quando sentir o impulso de aumentar a intensidade.",
  BC_SALLY:"Acabou! Na próxima, quero repetir mudando só uma coisa. Vai ser muito mais fácil descobrir o que fez diferença!",
  BC_RADES:"Está dispensado. Memorize a sequência. Quando eu pedir de novo, quero que você saiba exatamente onde parou.",
  BC_VALTOS:"Encerramos. Antes de voltar, planeje por onde sair se a posição que você escolheu deixar de ser segura.",
 };
 const styleExamples={
  BC_ASTA:"Errou? Outra vez! Eu fico do seu lado até conseguir repetir o movimento inteiro.",
  BC_YAMI:"Respira. Lê o que está na sua frente. Agora me mostra como resolve isso quando ninguém avisa.",
  BC_NACHT:"Repita sem denunciar sua intenção. Se eu adivinhar seu próximo movimento, a tentativa ainda está incompleta.",
  BC_NOELLE:"Naturalmente, eu percebi onde você perdeu o controle. Respire e tente de novo. Eu espero.",
  BC_FINRAL:"Antes de se apressar, veja por onde você volta. Alguém precisa trazer todo mundo de volta inteiro.",
  BC_MAGNA:"Ei, olha pra cá! Se vai mostrar serviço, faz direito e me dá um motivo pra pedir revanche!",
  BC_LUCK:{"D":"Hehe! Foi rápido, mas eu vi pra onde você ia. Troca de direção no meu sinal. Quero ver se dessa vez você me engana!","P":"Essa foi a sua força de verdade? Acerte o mesmo ponto outra vez, só que mais forte. Quero ver se sua mira acompanha!"},
  BC_GAUCHE:"Poupe meu tempo. Repita e aponte exatamente onde você se entregou. Eu já vi.",
  BC_VANESSA:"Relaxa esses ombros. Se você puxar o fio errado, a confusão toda vem junto. Vamos achar o ponto certo.",
  BC_CHARMY:"Repete no mesmo ritmo, como massa que precisa crescer. Se queimar tudo de uma vez, eu não vou servir!",
  BC_GORDON:"Eu posso esperar aqui com você. Vamos tentar mais devagar até você perceber onde começa a perder o controle.",
  BC_GREY:"E-eu também fico nervosa quando me olham. Posso virar para o lado, se ajudar. Tente só mais uma vez.",
  BC_ZORA:"Que bonito. Agora faça de novo e me diga onde alguém esperto aproveitaria o seu erro.",
  BC_HENRY:"Va… mos… manter o ritmo. A casa inteira sente quando você força mais do que precisa.",
  BC_SECRE:"Menos barulho. Observe o instante antes da falha e corrija só aquilo.",
  BC_WILLIAM:"Pense numa raiz buscando água. Dê direção ao esforço e deixe o restante crescer a partir daí.",
  BC_YUNO:"Já vi a primeira tentativa. Na próxima, mantenha o controle até o fim.",
  BC_LANGRIS:"Se a primeira escolha já fosse suficiente, eu não teria chamado você aqui. Mostre uma resposta mais precisa.",
  BC_MIMOSA:"Tudo bem recomeçar. Quero que você perceba o erro antes que ele alcance alguém que está contando com você.",
  BC_KLAUS:"Prepare-se. Quero que explique a sua escolha com a mesma clareza com que executa o exercício.",
  BC_LETOILE:"Você começou fora do eixo. Encontre seu ponto de referência antes de repetir.",
  BC_NOZEL:"Ajuste uma coisa de cada vez. Espero que a segunda tentativa corrija o erro da primeira.",
  BC_NEBRA:"Essa abertura estava tão evidente assim ou você só viu o que eu deixei à mostra? Examine de novo.",
  BC_SOLID:"Já acabou? Eu esperava mais firmeza. Refaça a tentativa e sustente sua decisão até o fim.",
  BC_FUEGOLEON:"Faça cada repetição com um propósito. Quando souber o que corrigiu, estará pronto para aumentar a exigência.",
  BC_MEREOLEONA:"Já cansou? Ótimo. Agora quero ver se ainda consegue fazer direito quando o corpo pede descanso.",
  BC_LEOPOLD:"Vou tentar junto! Quando terminar, me conta qual parte deu mais trabalho. A próxima série é minha!",
  BC_RANDALL:"Mantenha a distância e leia o sinal. Quero que reconheça a mudança antes que a formação precise reagir.",
  BC_CHARLOTTE:"Endireite a postura. Sua equipe precisa saber o que esperar de você quando o espaço aperta.",
  BC_SOL:"Firmou a base? Então sustenta. Quero um movimento em que a capitã pudesse confiar.",
  BC_PULI:"Mude o ângulo e confira a abertura. Quero que você tire a mesma conclusão olhando de dois lugares.",
  BC_JACK:"Essa parte sobrou. Corta. Repita o movimento até só restar o que precisa para acertar.",
  BC_SEKKE:"Bah-ha! Eu faria com os olhos fechados. Quer dizer, comece olhando bem. Assim também conta.",
  BC_EN:"Pare onde os demais não olhariam. Viu alguma coisa diferente? Use isso para corrigir o exercício.",
  BC_RILL:"Gostei do começo! Agora experimenta outro ritmo. Quero ver que forma sai quando você muda um detalhe.",
  BC_WALTER:"Por gentileza, repita o exercício com calma. O preparo faz parte do serviço, mesmo quando ninguém o vê.",
  BC_DOROTHY:"Ah, já começou? Então sonhe com outra saída por um instante. Acorde e me diga qual você consegue repetir aqui.",
  BC_KIRSCH:"O início teve alguma graça. O fim, nem tanto. Repita de modo que até a última etapa mereça ser vista.",
  BC_RICK:"Observe o sinal, confira a resposta e volte ao ponto inicial. Vamos repetir só o trecho em que perdeu o ritmo.",
  BC_KAISER:"Sustente o centro quando o exercício apertar. É ali que você ganha tempo para se recompor.",
  BC_XERX:"Poupe a exibição. Termine o exercício com a mesma firmeza com que começou, e eu considero que valeu.",
  BC_JULIUS:"Espere! O que mudou naquela tentativa? Quero ver de novo, prestando atenção só nesse detalhe.",
  BC_MARX:"Organize o que observou primeiro. Depois me diga qual lembrança sustenta sua conclusão.",
  BC_OWEN:"Pare um instante e confira como está. Aprender a perceber o desgaste faz parte do exercício.",
  BC_DAMNATIO:"Pese os indícios e apresente uma conclusão que ainda se sustente quando eu questionar sua primeira suposição.",
  BC_LILY:"Com calma. Retome a respiração e recomece pelo trecho que você consegue fazer com segurança.",
  BC_ORSI:"De novo, mas no seu ritmo. Quero que termine com fôlego para voltar e ajudar os outros.",
  BC_THERESA:"Já vi muita gente se apressar e ter de recomeçar. Mostre que consegue observar antes de corrigir.",
  BC_FANZELL:"Vamos por partes. Se você não consegue ensinar o movimento de volta para mim, ainda há um detalhe faltando.",
  BC_DOMINANTE:"Separe o que funcionou do que só parecia funcionar. Quero uma conclusão que você consiga conferir.",
  BC_MARIELLA:"O movimento te denunciou antes de você notar. Repita com uma saída preparada e menos aviso.",
  BC_LOROPECHIKA:"Ah, quase me perdi junto com você! Vamos observar a mudança no fluxo e retomar dali.",
  BC_GADJAH:"Repita no mesmo ponto. Quando perceber exatamente onde perdeu a precisão, corrija apenas esse trecho.",
  BC_FLOGA:"Aumente o esforço aos poucos. Quero constância até o final da série.",
  BC_POTROF:"Dê tempo para o fluxo se estabelecer. Observe o que muda antes de tentar puxá-lo de novo.",
  BC_SMURIK:"Mude o ritmo antes do próximo sinal. Quero que você perceba a abertura enquanto ainda dá para aproveitá-la.",
  BC_SARADO:"Repare no primeiro sinal, como faria perto da água. A resposta certa fica mais difícil quando você espera demais.",
  BC_WITCH_QUEEN:"Refaça. Quero que encontre o erro sem que eu tenha de apontá-lo outra vez.",
  BC_KAHONO:"Escute o ritmo. Se perder uma batida, encontre a próxima e continue sem atropelar o restante.",
  BC_KIATO:"Mude de direção sem quebrar o ritmo. Se os pés hesitam, o resto do movimento entrega você.",
  BC_GIFSO:"Vamos fazer disso um jogo! Você me diz qual pista vale e eu digo se compraria essa aposta.",
  BC_MARS:"Repita sem exceder o necessário. Quando enxergar a abertura, use a força apenas onde for preciso.",
  BC_FANA_HUMANA:"Eu fico aqui enquanto você tenta outra vez. Mude só o que saiu do controle.",
  BC_LADROS:"Dá para puxar mais, hein? Mas só se conseguir dizer onde a energia está indo. Me mostra.",
  BC_LOTUS:"Eu deixaria uma saída preparada, só por precaução. Você vai agradecer se o exercício mudar no meio.",
  BC_PATRY:"Mostre que sua convicção sobrevive a uma segunda tentativa. Um gesto bonito é fácil de repetir sem pensar.",
  BC_RHYA:"Faça de novo, se não der muito trabalho. Na segunda vez, talvez você note o detalhe que resolveu ignorar.",
  BC_VETTO:"Ainda consegue sustentar a postura quando o corpo pesa? Então mostre. É aí que começa a série.",
  BC_FANA_ELFA:"Você sentiu onde a energia se espalhou? Junte o fluxo antes de tentar outra vez.",
  BC_SALLY:"Ah, interessante! Repete mudando só um detalhe. Quero descobrir qual dos dois resultados se mantém.",
  BC_RADES:"Olha direito antes de me dar uma resposta. Quero ver se você consegue descobrir o que moveu o resto da cena.",
  BC_VALTOS:"Considere a posição que ninguém está vigiando. A próxima escolha começa por ali."
 };
 const choose=list=>list[Math.min(list.length-1,Math.max(0,Math.floor(random()*list.length)))];
 function assignMentor(s,a,selected){
  const entries=D.OFFICIAL_NPCS?.entries||[],available=n=>(R.officialNpcs?.get(s,n.id)?.status||n.status)==='disponivel';
  const candidates=entries.filter(n=>n.attributes.includes(a)&&available(n));
  const mentor=selected?candidates.find(n=>n.id===selected):choose(candidates);
  if(!mentor)fail(selected?'O mentor escolhido não está disponível para este atributo.':'Nenhum mentor especialista disponível para este atributo.');
  const plans=exercises[a],plan=choose(plans);
  return {mentor_id:mentor.id,mentor_name:mentor.name,mentor_role:mentor.campaign_role,mentor_selection:selected?'explicit':'random',exercise_id:a+'-'+(plans.indexOf(plan)+1),exercise_plan:plan};
 }
 function mentorStatus(t){return t.mentor_name?`\nMentor: ${t.mentor_name}\nExercício: ${t.exercise_plan}`:'';}
 function confirmation(t){
  return `📖 ${t.mentor_name} — ${attributes[t.attribute]}\n\nTreino confirmado. Treino iniciado: duração de uma hora. Nenhum XP foi concedido ainda.\n`;
 }
 function status(c){const t=c?.attribute_training;if(!t)return 'Nenhum treino de atributo registrado. Use /treinar LETRA descrição no grupo Fichas.';if(t.status!=='active')return `Último treino ${t.attribute}: ${t.status==='completed'?'concluído; +'+(t.xp_awarded||1)+' XP de treino aplicado':'interrompido; sem XP'}. Término: ${stamp(t.ends_at)} (São Paulo).${mentorStatus(t)}`;
 return `⏳ ${c.name} está treinando ${t.attribute}.${mentorStatus(t)}\nInício: ${stamp(t.started_at)}.\nTérmino: ${stamp(t.ends_at)} (São Paulo).\nFaltam ${Math.max(1,Math.ceil((t.ends_at-now())/60000))} minuto(s). O XP só será aplicado ao concluir uma hora.\nOutras atividades do RPG estão bloqueadas até lá. Consulte /treino, /perfil ou /ficha em Fichas e Esquadrões.`;}
 function start(s,u,text,cfg,selectedMentor=null){if(cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');const c=s.chars[u];if(!c)fail('Crie sua ficha primeiro.');if(R.items.busy(s,u))fail('Aguarde encerrar o encontro, inscrição ou treino atual.');const match=text.trim().match(/^\/treinar\s+([FDVPIM])\s+([\s\S]+)$/i);if(!match||match[2].trim().length<40)fail('Use /treinar P descrição com pelo menos 40 caracteres.');const a=match[1].toUpperCase();if(c.stats[a]>=5)fail('Atributo no limite 5.');const day=R.day(),used=c.training?.[day]||0;if(used>=2)fail('Você já iniciou os dois treinos de atributo de hoje.');const mentor=assignMentor(s,a,selectedMentor),startedAt=now();c.training={[day]:used+1};c.training_sequence=(c.training_sequence||0)+1;c.attribute_training={id:'TR-'+c.training_sequence,attribute:a,status:'active',started_at:startedAt,ends_at:startedAt+3600000,day,description:match[2].trim().slice(0,1500),...mentor};return confirmation(c.attribute_training)+status(c);}
 function dialogueEvent(result,before,u,g,text,cfg){
  if(cfg.NARRATIVE_ENABLED!=='true'||g!==cfg.SHEETS_GROUP_JID||!result.valid||result.ignored||!/^\/(?:treinar|treinar-com)\s/i.test(text))return null;
  const sheet=result.state.chars?.[u],t=sheet?.attribute_training;
  if(t?.status!=='active'||t.id===before.chars?.[u]?.attribute_training?.id)return null;
  const mentor=D.OFFICIAL_NPCS.entries.find(n=>n.id===t.mentor_id);
  if(!mentor)return null;
  const example=styleExamples[mentor.id];
  const clean=(value,max)=>String(value||'').replace(/https?:\/\/\S+|\d{7,}(?:@[\w.]+)?/gi,'[omitido]').slice(0,max);
  const learned=R.specializations.known(sheet).filter(t=>sheet.technique_names?.[t.id]).slice(0,3);
  return {
   session_id:g+':training:'+u,group_jid:g,actor_name:sheet.name,kind:'mechanical',input:'Treino de atributo',text:result.reply,
   context:{title:'Mentoria de atributo',mentor_training:{
    mentor:{name:mentor.name,role:mentor.campaign_role,personality:mentor.id==='BC_LUCK'?'Entusiasmado com adversários fortes, competitivo, brincalhão. Transforma correções em pequenos desafios.':mentor.dialogue_traits,style_example:typeof example==='string'?example:example?.[t.attribute]},
    attribute:attributes[t.attribute],exercise:t.exercise_plan,description:clean(t.description,500),
    player:{name:clean(sheet.name,60),magic:sheet.element,specialization:sheet.specialization,named_techniques:learned.map(t=>clean(sheet.technique_names[t.id],70))}
   }}
  };
 }
 function advance(s){for(const c of Object.values(s.chars||{})){const t=c.attribute_training;if(t?.status!=='active'||t.ends_at>now())continue;if(['dead','hospitalized'].includes(c.medical?.status)||c.stats[t.attribute]>=5){t.status='interrupted';t.completed_at=t.ends_at;continue;}const a=t.attribute;const holiday=R.holidayRewards.receipt(t.ends_at);t.holiday_reward=holiday;t.xp_awarded=holiday.multiplier;c.xp[a]=(c.xp[a]||0)+t.xp_awarded;if(c.xp[a]>=D.XP[c.stats[a]]){c.xp[a]-=D.XP[c.stats[a]];c.stats[a]++;if(a==='M'){c.max_mana+=100;c.mana+=100;}}t.status='completed';t.completed_at=t.ends_at;}}
 function notifications(before,after,cfg){const notices=[];if(!cfg.SHEETS_GROUP_JID)return notices;for(const [u,c]of Object.entries(after.chars||{})){const t=c.attribute_training,old=before.chars?.[u]?.attribute_training;if(!t||!old||old.id!==t.id||old.status!=='active'||!['completed','interrupted'].includes(t.status))continue;const farewell=completionLines[t.mentor_id];notices.push({key:`training:${u}:${t.id}:finished`,jid:cfg.SHEETS_GROUP_JID,agent:'admin',body:t.status==='completed'?`✅ Treino concluído — ${c.name}\n${t.mentor_name?'Mentor: '+t.mentor_name+'\n':''}${farewell?'“'+farewell+'”\n\n':''}Atributo ${t.attribute}: +${t.xp_awarded||1} XP de treino. Valor atual ${c.stats[t.attribute]}/5${c.stats[t.attribute]<5?'; progresso '+c.xp[t.attribute]+'/'+D.XP[c.stats[t.attribute]]:''}.\nTérmino: ${stamp(t.ends_at)} (São Paulo).\nVocê pode voltar às atividades nos outros grupos. Use /perfil para conferir.`:`Treino de ${c.name} interrompido por condição incompatível. Nenhum XP concedido.`});}return notices;}
 return {busy,status,start,advance,notifications,dialogueEvent};
}
if(typeof module!=='undefined')module.exports={createTimedTraining};
