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
 function notifications(before,after,cfg){const notices=[];if(!cfg.SHEETS_GROUP_JID)return notices;for(const [u,c]of Object.entries(after.chars||{})){const t=c.attribute_training,old=before.chars?.[u]?.attribute_training;if(!t||!old||old.id!==t.id||old.status!=='active'||!['completed','interrupted'].includes(t.status))continue;notices.push({key:`training:${u}:${t.id}:finished`,jid:cfg.SHEETS_GROUP_JID,agent:'admin',body:t.status==='completed'?`✅ Treino concluído — ${c.name}\n${t.mentor_name?'Mentor: '+t.mentor_name+'\n':''}Atributo ${t.attribute}: +${t.xp_awarded||1} XP de treino. Valor atual ${c.stats[t.attribute]}/5${c.stats[t.attribute]<5?'; progresso '+c.xp[t.attribute]+'/'+D.XP[c.stats[t.attribute]]:''}.\nTérmino: ${stamp(t.ends_at)} (São Paulo).\nVocê pode voltar às atividades nos outros grupos. Use /perfil para conferir.`:`Treino de ${c.name} interrompido por condição incompatível. Nenhum XP concedido.`});}return notices;}
 return {busy,status,start,advance,notifications,dialogueEvent};
}
if(typeof module!=='undefined')module.exports={createTimedTraining};
