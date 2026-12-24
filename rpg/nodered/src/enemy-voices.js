/* Seleção sem RNG; memória narrativa separada do estado de combate. */
/* Identidade narrativa: quem o inimigo é e como fala. Nunca altera regras, tática ou recompensas. */
function createEnemyIdentities(){
 const p=(temperament,wants,fears,manner)=>({temperament,wants,fears,manner});
 const pools={
  bandido:[
   p('faminto e impaciente','levar comida para quem o espera no esconderijo','voltar de mãos vazias','frases curtas e secas; reclama da fome e do frio'),
   p('fanfarrão que esconde insegurança','ser temido na estrada','que riam dele diante do bando','conta vantagem, exagera façanhas e se irrita quando duvidam'),
   p('veterano cansado dessa vida','fazer um último roubo e sumir','morrer por uma bolsa vazia','fala baixo, com ironia e pouca paciência para heróis'),
   p('ressentido com a nobreza e os cavaleiros','cobrar o que acha que o reino lhe deve','ser esquecido como o resto da sua aldeia','acusa, compara a vida dele com a dos cavaleiros, usa sarcasmo amargo'),
   p('novato nervoso','provar ao bando que merece ficar','sangue, principalmente o próprio','atropela as palavras, hesita e tenta soar mais duro do que é'),
   p('debochado que ri do perigo','se divertir e sair com histórias para contar','tédio e celas apertadas','faz piada com o que o outro acabou de dizer e inventa apelidos')],
  saqueador:[
   p('orgulhoso de ter aprendido magia sozinho','provar que não precisava da Academia','ser chamado de amador','corrige os outros, fala de magia como ofício e despreza títulos'),
   p('calculista e ganancioso','sair com algo que valha a viagem','gastar mana à toa','trata a luta como negócio: preço, lucro, prejuízo'),
   p('expulso que guarda rancor','humilhar quem veste um manto de esquadrão','rever quem o expulsou','polido na superfície, venenoso no fim da frase'),
   p('curioso e provocador','entender a magia do adversário','encontrar alguém que não consiga decifrar','faz perguntas incômodas e observa em voz alta'),
   p('supersticioso','cumprir o trabalho antes que a sorte vire','maus presságios','cita ditados e agouros da estrada, resmunga')],
  mercenario:[
   p('profissional e seco','receber o pagamento combinado','quebrar a própria palavra','objetivo, sem insultos; fala do contrato e do serviço'),
   p('ex-soldado com senso de honra','terminar o serviço sem crueldade','repetir uma ordem de que se arrepende','respeita coragem, usa termos de quartel, fala pausado'),
   p('cínico e bem-humorado','voltar vivo para gastar o que ganhou','morrer por um patrão pão-duro','reclama do patrão e do salário, humor seco'),
   p('protetor do próprio grupo','levar todos os companheiros de volta','perder mais um dos seus','responde por todos, corta provocação contra os companheiros')],
  cacador:[
   p('paciente e frio','a relíquia que persegue há anos','que outro a encontre primeiro','compara pessoas a presas e rastros, nunca levanta a voz'),
   p('obcecado e falante','provar que a relíquia existe','ter perdido a vida atrás de uma lenda','desvia o assunto para a relíquia, empolga-se e se contém'),
   p('colecionador vaidoso','um troféu que ninguém mais tenha','ser enganado por uma falsificação','avalia o adversário como se fosse uma peça, elogio que ofende')],
  abissal:[
   p('antigo e entediado','sentir algo que ainda o surpreenda','voltar ao silêncio do abismo','calmo, frases longas, trata séculos como dias'),
   p('cruel e curioso','descobrir o que quebra a vontade de um humano','a esperança que não consegue explicar','pergunta sobre laços e perdas, fala quase com doçura'),
   p('feroz e orgulhoso','ser reconhecido como superior','submeter-se a outro demônio','ordens e desprezo, frases que soam como sentença'),
   p('faminto por mana','devorar a magia do adversário','definhar até desaparecer','descreve a mana como cheiro e sabor, fala entrecortado')],
  elfico:[
   p('melancólico e digno','proteger o que restou do seu povo','esquecer os nomes dos que partiram','sereno, lembra o passado, escolhe cada palavra'),
   p('desconfiado dos humanos','impedir que a traição se repita','confiar de novo e errar','formal e cortante, fala da traição sofrida por seu povo sem culpar quem está à frente'),
   p('sábio e severo','testar a intenção de quem chega','violência sem propósito','responde com perguntas e imagens da natureza')],
  nobre:[p('altivo e ofendido','preservar o nome da família','o escândalo','vocabulário refinado, desdém educado')],
  bruxa:[p('astuta e brincalhona','um acordo que a favoreça','dever um favor','insinua mais do que diz, imagens de fios e tramas')],
  construto:[p('literal e sem emoção','cumprir a ordem de guarda','não possui medo; registra falhas','frases impessoais, como registros de um guardião antigo')],
  fera:[p('territorial e instintivo','defender o território','o cheiro de fogo e de armadilhas','poucas palavras, sentidos e instintos')],
  comum:[
   p('desconfiado','proteger o que considera seu','ser enganado','direto, mede as palavras e devolve perguntas'),
   p('teimoso e orgulhoso','não ceder diante de estranhos','parecer fraco','responde atravessado, insiste no próprio ponto'),
   p('contido e observador','entender com quem está lidando','agir cedo demais','fala pouco, comenta detalhes que percebeu')]
 };
 const named={
  B60:p('sádico, paciente e teatral','ver a esperança humana apodrecer diante dele','ser contrariado por quem julga inferior','voz macia, saboreia as palavras e transforma a fala do outro em zombaria'),
  B61:p('fria e metódica','respostas para sua curiosidade sobre os seres vivos','um resultado que não consiga prever','trata pessoas como objeto de estudo, sem levantar a voz'),
  B62:p('absoluto e desdenhoso','submissão completa','não admite temer nada; o silêncio o denuncia','frases curtas e definitivas, como quem não precisa convencer')
 };
 const kinds={B06:'bandido',B07:'saqueador',B08:'mercenario',B09:'saqueador',B10:'cacador',B42:'saqueador'};
 function seed(text){let h=2166136261;for(const c of String(text)){h^=c.codePointAt(0);h=Math.imul(h,16777619)>>>0;}return h;}
 function identity(n,scene,tone){
  const b=n.bestiary_snapshot||{},id=n.bestiary_id||b.id;
  if(n.vessel_voice)return p('consciência humana presa junto de um demônio','recuperar a própria voz','ferir quem veio salvá-lo','oscila entre um apelo sincero e o desprezo do demônio');
  if(named[id])return {...named[id]};
  const pool=pools[kinds[id]]||pools[{hostil:'bandido'}[tone]||tone]||pools.comum;
  // Vizinhos do mesmo confronto recebem identidades diferentes enquanto houver opções.
  const chosen={...pool[(seed(scene+':'+pool.length)+Number(n.id||0))%pool.length]},own=n.personality||b.personality;
  if(typeof own==='string'&&own.trim())chosen.temperament=own.trim().slice(0,240);
  return chosen;
 }
 return {identity,pools,named};
}
function createEnemyVoices(R){
 const identities=createEnemyIdentities();
 const norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(),has=(text,x)=>x&&(' '+text+' ').includes(' '+x+' ');
 const alive=n=>n?.hp>0&&!n.escaped&&!['dead','unconscious','morto','morta','inconsciente','rendido','rendida','incapacitado','incapacitada'].includes(n.condition);
 const visible=e=>R.surprise.visibleEnemies(e).filter(alive).filter(n=>!R.battleConditions.hard(e,'e:'+n.id)&&!R.battleConditions.has(e,'e:'+n.id,'surdo'));
 function speech(n){return n.communication||n.bestiary_snapshot?.communication||{understands_speech:n.bestiary_snapshot?.category==='humano',can_speak:n.bestiary_snapshot?.category==='humano',language:'comum'};}
 const canSpeak=n=>{const c=speech(n);return c.understands_speech&&c.can_speak&&c.language==='comum';};
 function match(e,u,text,chars={}){if(R.battleConditions.hard(e,'p:'+u)||R.battleConditions.has(e,'p:'+u,'silenciado'))return null;if(!e||e.outcome||['exploration','approach','between_waves'].includes(e.phase)||!e.members?.includes(u))return null;const said=norm(text.replace(/^\/cena\s*/i,'')),all=visible(e),ids=[...said.matchAll(/\b(?:alvo|albo|inimigo|oponente)\s+0*(\d+)\b/g)].map(x=>Number(x[1]));if(/\b(penso|imagino|mentalmente|pensamento)\b/.test(said)&&!/\b(digo|falo|grito|pergunto|provoco|desafio|respondo|chamo|sussurro)\b/.test(said))return null;const shorthand=/^\/cena\s+(\d+)(?:\s+|\s*:\s*)\S/i.exec(text);if(shorthand&&!ids.length)ids.push(Number(shorthand[1]));if(ids.length){const found=all.filter(n=>ids.includes(n.id));return found.length===1?found[0]:null;}if(/@\d+/.test(text)||Object.entries(chars).some(([id,c])=>id!==u&&e.members.includes(id)&&norm(c.name).split(' ').some(part=>part.length>=4&&has(said,part))))return null;const exact=(e.enemies||[]).filter(n=>has(said,norm(n.name)));if(exact.length)return exact.length===1&&all.includes(exact[0])?exact[0]:null;const base=all.filter(n=>has(said,norm(n.bestiary_snapshot?.name||n.name.replace(/\s+\d+$/,''))));if(base.length)return base.length===1?base[0]:null;
  const words=said.split(' '),short=all.filter(n=>{const name=norm(n.name+' '+(n.bestiary_snapshot?.name||'')).split(' ').filter(w=>w.length>=4&&!['sala','manifestacao','terrestre','magico','magica','arcano','arcana'].includes(w));return name.some(w=>words.includes(w));});if(short.length)return short.length===1?short[0]:null;
  if(all.length&&/\b(voces|todos)\b/.test(said)&&/\b(provoco|digo|falo|grito|pergunto|desafio)\b/.test(said))return all.find(canSpeak)||all[0];
  if(all.length===1&&(/\b(demonio\w*|monstro|verme|covarde|criatura)\b/.test(said)&&/\b(voce|seu|sua|te|medo|desespero|diria|e|interessante)\b/.test(said)||/\b(voce|seu|sua|te)\b/.test(said)&&/\b(medo|desespero|provoco|desafio|ultimas palavras|vai cair)\b/.test(said)))return all[0];return null;
 }
 function style(n){const b=n.bestiary_snapshot||{};if(b.voice_profile&&Object.hasOwn(banks,b.voice_profile))return b.voice_profile;if(b.demonic||String(b.category).startsWith('demonio'))return 'abissal';if(/bandido|saqueador|mercenario/.test(norm(n.name)))return 'hostil';if(/nobre|aristocrata/.test(norm(n.name)))return 'nobre';if(/bruxa|feiticeira/.test(norm(n.name)))return 'bruxa';if(b.category==='construto')return 'construto';if(['animal','besta_magica'].includes(b.category))return 'fera';if(b.role==='protector'||b.role==='guardian')return 'disciplinado';return 'atento';}
 const banks={
 elfico:{taunt:['Diga a que veio. Estas pedras guardam mais que nomes.'],player_hit:['O selo resistiu. Ainda há memória nestas pedras.'],enemy_miss:['Aprendi a esperar mais do que um instante.'],blocked:['Você conhece a paciência de uma boa defesa.']},
 nobre:{taunt:['Poupe os títulos. Quero saber quem responde pela sua proposta.'],player_hit:['Vou ter de lhe dar a atenção que neguei até agora.'],enemy_hit:['Em minha casa ensinaram a concluir o que se começa.']},
 bruxa:{taunt:['Diga qual é o preço da sua proposta antes de pedir passagem.'],player_hit:['Você aprendeu a ler a abertura. Mostre que foi de propósito.'],enemy_miss:['O primeiro fio não decide a trama inteira.']},
 construto:{taunt:['Identifique a ordem que autoriza sua passagem.'],player_hit:['Dano registrado. Ordem de guarda mantida.'],blocked:['Barreira detectada. Parâmetro de ataque insuficiente.']},
 fera:{taunt:['Este é meu território. Mantenha distância.'],player_hit:['Se quer me afastar daqui, mostre que pode.'],enemy_miss:['Continuo de olho em você.']},
 hostil:{taunt:['Guarde o discurso. Quero ver sua determinação.','Você fala com coragem. Vamos ver se a sustenta.','Não pense que suas provocações me impressionam.'],enemy_hit:['Era melhor levar este confronto a sério.','Você me subestimou.','Essa confiança toda precisa de fundamento.'],enemy_miss:['Não comemore antes da hora.','Ainda não terminamos nossa disputa.','Sua confiança não me distrai.'],player_hit:['Reconheço sua habilidade. Não espere facilidades.','Você tem mais recursos do que aparenta.','Muito bem. Vou levar você mais a sério.'],player_miss:['Vai precisar de mais precisão que isso.','Seu desafio precisa de pontaria melhor.','Coragem sem precisão não me impressiona.'],blocked:['Boa defesa. Ainda não terminamos.','Você se preparou bem. Não conte com minha desistência.']},
 abissal:{taunt:['Sua ousadia é maior que sua prudência.','Fale, mortal. Estou ouvindo seu desafio.','Não confunda minha atenção com respeito.'],enemy_hit:['A arrogância dos mortais é tão previsível.','Você conhece agora o peso de sua ousadia.','Seu desafio exige mais que palavras.'],enemy_miss:['Não tome este instante por superioridade.','Ainda estou diante de você, mortal.','Sua esperança é persistente.'],player_hit:['Interessante. Sua determinação merece atenção.','Existe firmeza em seu desafio.','Você conseguiu despertar meu interesse.'],player_miss:['Só palavras ousadas não sustentam um desafio.','É essa a precisão de sua determinação?','Sua ousadia precisa de mais cuidado.'],blocked:['Sua resistência é digna de atenção.','Você se preparou para este confronto.']},
 disciplinado:{taunt:['Estou ouvindo. Escolha bem o que quer dizer.','Provocações não substituem disciplina.','Minha atenção continua neste confronto.'],enemy_hit:['Disciplina faz diferença.','Não subestime a preparação.'],enemy_miss:['Mantenho meu propósito.','Sua atenção merece respeito.'],player_hit:['Reconheço sua precisão.','Sua técnica merece respeito.'],player_miss:['Concentre-se melhor.','Determinação também exige precisão.'],blocked:['Uma defesa bem preparada.','Reconheço seu preparo.']},
 atento:{taunt:['Estou ouvindo. Diga o que pretende.','Suas palavras não me fazem baixar a guarda.','Você tem minha atenção.'],enemy_hit:['Não subestime quem está diante de você.','Preparação faz diferença.','Seu desafio precisa de atenção.'],enemy_miss:['Não conte com minha distração.','Ainda tenho determinação.','Sua atenção não passou despercebida.'],player_hit:['Reconheço sua habilidade.','Seu preparo merece respeito.','Há determinação em sua técnica.'],player_miss:['Observe melhor antes de tentar.','Sua determinação precisa de precisão.','Não se deixe levar pela pressa.'],blocked:['Boa defesa.','Você se preparou bem.']}
 };
 function quote(n,trigger,seed=0,utterance=''){const words=norm(utterance),tone=style(n);if(trigger==='taunt'){
  if(/\b(por que|porque|motivo)\b/.test(words)&&/\b(passagem|estrada|caminho|rota|bloqueia|bloqueiam)\b/.test(words))return tone==='hostil'?'Não costumo explicar meus motivos a estranhos. Diga o que veio fazer aqui.':'Tenho meus motivos para permanecer aqui. Diga o que procura.';
  if(/\b(quem e|quem sao|seu nome|como se chama)\b/.test(words))return 'Meu nome não é algo que eu entregue a qualquer estranho.';
  if(/\b(acordo|negociar|proposta|conversar|ofereco|oferecer)\b/.test(words))return 'Posso ouvir sua proposta. Não confunda conversa com acordo.';
  if(/\b(renda|rendam|desista|desistam|se entregue)\b/.test(words))return 'Palavras não bastam para me convencer.';
  if(/\b(covarde|medroso|fraco|lixo|inutil)\b/.test(words))return tone==='abissal'?'Sua insolência não me faz perder o propósito, mortal.':'Insultos não tornam seu desafio mais convincente.';
 }if(trigger==='guarded')return {hostil:'Vai precisar de mais que isso para me impressionar.',abissal:'Sua ousadia ainda não me convence.',disciplinado:'Minha preparação exige mais cuidado.',atento:'Seu desafio exige mais precisão.'}[tone]||banks[tone].blocked?.[0]||banks[tone].taunt[0];const rows=banks[tone][trigger]||banks[tone].taunt;return rows[Math.abs(seed)%rows.length];}
 function nonverbal(n,trigger){const category=n.bestiary_snapshot?.category||'';if(category==='construto')return 'Mantém sua postura diante da ameaça.';if(category==='animal'||category==='besta_magica')return trigger==='player_hit'?'Emite um som áspero e mantém a atenção no confronto.':'Emite um som curto de desafio.';return 'Expressa sua oposição sem palavras.';}
 function dialogue(e,u,chars,text,kind){if(kind!=='player_intent')return null;const n=match(e,u,text,chars);if(!n||!canSpeak(n)||R.battleConditions.has(e,'e:'+n.id,'silenciado'))return null;const seed=[...norm(text)].reduce((a,c)=>a+c.charCodeAt(0),n.id+(e.round||0));return {version:2,enemy_id:n.id,enemy_name:n.name,player_name:chars[u]?.name||'Jogador',speaker_state:n.hp/n.max_hp<=.20?'muito ferido':n.hp/n.max_hp<=.50?'ferido':'em condições de lutar',known_techniques:(n.demonic_techniques||[]).map(t=>t.name),utterance:text.replace(/^\/cena\s*/i,'').slice(0,1200),behavior:identityFor(e,n).temperament,identity:identityFor(e,n),situation:situation(e,n),voice:style(n),fallback_quote:quote(n,'taunt',seed,text),limits:'Somente fala em primeira pessoa. Não concede ação, dano, recompensa, rendição, acordo ou mudança de estado.'};}
 // A mesma cena sempre produz a mesma identidade; não usa RNG nem grava estado.
 function identityFor(e,n){return identities.identity(n,identity(e)||e.setting||'',style(n));}
 function situation(e,n){const others=(e.enemies||[]).filter(x=>x.id!==n.id),standing=others.filter(alive).length;return {local:e.setting||'',companheiros:!others.length?'luta sozinho':standing===others.length?'os companheiros continuam de pé':standing?'já viu companheiros caírem':'é o último do grupo ainda de pé'};}
 const identity=e=>e&&(e.quest_run||e.dungeon_run||e.campaign_id||e.id);
 function reactions(e,chars,previous,text,u,kind){if(!e||e.combat_version!==2||e.phase!=='combat'||e.arena_version===1||!e.members?.includes(u)&&u!=='__clock__')return [];if(kind==='player_intent'){const n=match(e,u,text,chars);return n&&(!canSpeak(n)||R.battleConditions.has(e,'e:'+n.id,'silenciado'))?[{enemy_id:n.id,enemy_name:n.name,player_name:chars[u]?.name||'Jogador',trigger:'taunt',mode:'nonverbal',quote:nonverbal(n,'taunt')}]:[];}
  previous=previous&&identity(previous)===identity(e)?previous:null;const changed=(e.attack_log||[]).filter(r=>{if(e.pending?.roll?.id===r.id||!Number.isFinite(r.damage))return false;const old=previous?.attack_log?.find(x=>x.id===r.id);return !old||previous?.pending?.roll?.id===r.id||old.used_die!==r.used_die||old.damage!==r.damage||old.success!==r.success;});const out=[],seen=new Set();for(const r of [...changed].reverse()){const enemyToken=r.actor_token?.startsWith('e:')?r.actor_token:r.target_token?.startsWith('e:')?r.target_token:null,n=enemyToken&&e.enemies.find(n=>'e:'+n.id===enemyToken);if(!alive(n)||seen.has(n.id))continue;const own=r.actor_token===enemyToken,playerToken=own?r.target_token:r.actor_token;if(!playerToken?.startsWith('p:'))continue;const player=chars[playerToken.slice(2)];if(!player)continue;const trigger=r.success?(r.damage>0?own?'enemy_hit':'player_hit':own?'blocked':'guarded'):own?'enemy_miss':'player_miss';out.push({enemy_id:n.id,enemy_name:n.name,player_name:player.name,roll_id:r.id,trigger,mode:canSpeak(n)?'speech':'nonverbal',quote:canSpeak(n)?quote(n,trigger,r.id+(e.round||0)+n.id):nonverbal(n,trigger)});seen.add(n.id);if(out.length===2)break;}return out.reverse();
 }

 const hash=typeof sha256==='function'?sha256:require('./sha256').sha256;
 const canonical=q=>hash(norm(q).replace(/\s+/g,' '));
 function remember(m,line){if(!line)return;const key=canonical(line);if(!m.used.includes(key))m.used.push(key);m.used=m.used.slice(-64);m.recent=m.recent.filter(q=>canonical(q)!==key);m.recent.push(line);m.recent=m.recent.slice(-12);}
 function topic(text){const t=norm(text);if(/\b(ultimas palavras|ultima palavra|ultimos desejos|ultimas vontades)\b/.test(t))return 'last_words';if(/\b(medo|desespero|desesperad\w*|amedrontad\w*)\b/.test(t))return 'fear';if(/\b(mundo dos humanos|mundo humano|protetor|proteger os humanos|proteger clover)\b/.test(t))return 'protect_homeland';if(/\b(feio|feia|aparencia|horroroso|livros de estudo)\b/.test(t))return 'appearance';if(/\b(quantos|quantas|quem mais|quem e seu criador)\b/.test(t))return 'question';if(/\b(mana)\b/.test(t)&&/\b(acabando|acabou|pouca|resta|sem)\b/.test(t))return 'mana';if(/\b(acordo|negociar|proponho|troca|trégua|tregua)\b/.test(t))return 'bargain';if(/\b(sinta|conheca|prove)\b/.test(t)&&/\b(golpe|tecnica|fenix)\b/.test(t)||/\bfenix\b/.test(t)&&/\b(queim|osso)\w*/.test(t))return 'named_attack';if(/\b(distancia|alcance|escapar|fora de alcance)\b/.test(t)&&/\b(golpe|tecnica|ataque|mira|escapar)\b/.test(t))return 'range';if(/\b(clemencia|de joelhos|se renda|se entregue)\b/.test(t))return 'surrender';if(/\b(pegando leve|pego leve|poupando|te poupo|me segurando|estou brincando)\b/.test(t))return 'holding_back';if(/\b(obliter|destruir|destruirei|matar|morr|minhas chamas|te reduzir|te eliminar)\w*/.test(t))return 'threat';if(/\b(coco|bosta|piada|ridiculo|palhaco)\b/.test(t))return 'mockery';if(/\b(covarde|fraco|medroso|inutil|lixo|verme|idiota)\b/.test(t))return 'insult';return 'other';}
 function contextual(n,trigger,m,text,roll){const t=trigger==='taunt'?topic(text):m.topic,rows=[],demon=style(n)==='abissal';
  if(trigger==='taunt'){
   const replies={
    last_words:demon?['Últimas palavras? Que arrogância, mortal. Ainda me resta vontade para enfrentar você.','Se quer ouvir minha despedida, terá de arrancá-la de mim.','Guarde essa pergunta para quando tiver certeza de que pode me vencer.']:['Quer meu testamento agora? Vai ter de esperar.','Ainda tenho muito a dizer, mas não enquanto você brandir essa arma.','Por acaso está tão certo assim de como essa luta vai terminar?'],
    fear:demon?['Medo? Você confunde meu instinto de sobrevivência com submissão.','Não confunda a dor de um demônio com súplica, humano.','É mesmo isso que enxerga em mim? Que interpretação conveniente para um mortal.']:['Medo é o que mantém muita gente viva. Não pense que isso me faz entregar a luta.','Prefiro reconhecer o perigo a fingir coragem. E você?','Se acha que estou desesperado, por que ainda mantém a guarda?'],
    protect_homeland:demon?['Um protetor para todo o mundo humano? Que fardo curioso para colocar nos próprios ombros.','Você fala pelo seu mundo inteiro, mortal? Quero ver até onde essa promessa o leva.','Se eu tiver de lembrar seu nome, será pelo que demonstrar aqui. Não por um título que deu a si mesmo.']:['O reino tem seu defensor? Então espero que também saiba proteger quem veio ao seu lado.','Não basta carregar uma causa tão grande. O que você está disposto a fazer por ela?'],
    appearance:demon?['Então seus livros falam de mim? Espero que tenham ensinado algo além de julgar aparências.','Essa é a impressão que tem de um demônio? Sua escola realmente deixou muito a desejar.','Se a minha aparência é tudo que aprendeu, sua curiosidade ainda é pequena.']:['Não sabia que você vinha a uma luta para avaliar retratos.','Se quer julgar minha aparência, pelo menos mantenha os olhos na minha espada.'],
    question:demon?['Quer arrancar segredos de mim no meio da luta? Sua curiosidade é quase tão ousada quanto sua entrada.','Não vim aqui prestar contas sobre os meus semelhantes.']:['Quer saber quantos somos? Não vou entregar essa informação de graça.','Faça uma proposta que me dê motivo para responder à sua pergunta.'],
    mana:demon?['Ah, então sua reserva está acabando? Quero ver o que um mortal faz quando depende apenas de si mesmo.','Você parece preocupado com o que ainda consegue conjurar. Sua determinação sobreviverá a essa limitação?']:['Está contando o que ainda consegue lançar? Melhor escolher com cuidado.','Se sua magia escasseia, quero ver o que faz com aquilo que ainda tem.'],
    bargain:demon?['O que poderia oferecer a um demônio para justificar essa conversa?','Proponha seus termos, mortal. Ainda não dei minha palavra.']:['Dependendo do que oferece, podemos conversar. Quais são os termos?','Diga o que você quer e o que pretende entregar em troca.']
   };
   rows.push(...(replies[t]||[]));
  }
  if(t==='range'&&trigger==='taunt')rows.push(...(style(n)==='hostil'?['De perto fica mais fácil pra mim também.','Você está contando com essa distância? Eu não vou ficar parado pra descobrir.']:['Você confia no seu alcance. Eu ainda posso mudar a distância.','Se a distância é sua vantagem, vai ter que mantê-la.']));
  if(t==='range'&&trigger==='player_miss')rows.push('Você tinha tanta certeza dessa distância.');
  if(t==='surrender'&&trigger==='taunt')rows.push(...(style(n)==='hostil'?['De joelhos? Vem cá e tenta.','Guarde sua clemência. Não pedi nada a você.']:['Não vou me ajoelhar porque você mandou.','Você fez sua proposta. Minha resposta é não.']));
  if(t==='named_attack')rows.push(...(trigger==='taunt'?['Você dá um nome grandioso ao golpe. Não espere que isso me intimide.','Ouvi o nome da sua técnica. Ainda estou diante de você.','Chame sua técnica como quiser. Seu discurso não me fez ceder.']:trigger==='player_miss'?['Um nome grandioso não corrige a precisão de uma tentativa.']:trigger==='player_hit'?['Reconheço sua técnica. Ainda tenho determinação.']:[]));
  if(t==='holding_back')rows.push(...(trigger==='taunt'?['Então pare de me poupar. Quero ver o que sustenta essa confiança.','Pegar leve foi sua escolha. Não espere a mesma cortesia.','Você diz que está se segurando. Eu prefiro que sustente o desafio.']:trigger==='enemy_hit'?['Ainda está me poupando? Seu discurso está confiante demais.','Vai continuar dizendo que está pegando leve?','Sua promessa de pegar leve não me intimida.']:trigger==='player_hit'?['Você chama isso de pegar leve? Entendi a provocação.','Sua confiança começa a fazer sentido. Ainda assim, não espere facilidades.']:trigger==='player_miss'?['Isso também faz parte de estar pegando leve?','Se está se segurando, sua precisão não me convence.']:[]));
  if(t==='threat')rows.push(...(trigger==='taunt'?['Prometer minha queda é fácil. Sustente esse desafio.','Ouvi sua ameaça. Não espere que eu a aceite em silêncio.','Sua promessa é ousada. Prefiro julgar o que você demonstra.']:trigger==='enemy_hit'?['Sua ameaça não me impediu de enfrentar você.','Vai sustentar aquela promessa com a mesma confiança?']:trigger==='player_hit'?['Sua ameaça merece atenção, mas não conte com minha rendição.','Você sustenta parte do seu discurso. Ainda estou neste confronto.']:trigger==='player_miss'?['Aquela promessa parecia mais precisa que sua tentativa.']:[]));
  if(t==='mockery'&&trigger==='taunt')rows.push('É com esse insulto que pretende me intimidar?','Se era para me irritar, vai precisar de algo melhor que essa piada.','Seu deboche não torna seu desafio mais convincente.');
  if(t==='insult'&&trigger==='taunt')rows.push('Chamar alguém de fraco é fácil. Sustente essa opinião.','Esse insulto não me faz esquecer o confronto.','Já ouvi o insulto. Sua intenção tem mais alguma coisa?');
  if(trigger==='player_hit'&&n.max_hp>0&&n.hp/n.max_hp<=.35)rows.unshift('Você encontrou uma abertura. Não vou fingir que foi pouco.','Estou sob pressão, mas ainda posso ouvir seu desafio.');
  if(roll?.critical_hit&&trigger==='player_hit')rows.unshift('Essa precisão merece respeito. Vou reconhecer isso.','Não vou fingir que essa foi uma tentativa qualquer.');
  if(roll?.critical_hit&&trigger==='player_hit'&&style(n)==='hostil')rows.unshift('Argh. Essa eu senti.','Tá, essa passou. Vai ter que fazer de novo.');
  if(roll?.kind==='magic'&&trigger==='guarded'&&style(n)==='hostil')rows.unshift('Esse truque não passou. Tem outro?');
  if(roll?.critical_failure&&trigger==='player_miss')rows.unshift('A pressa não está ajudando sua precisão.');
  return rows;
 }
 function compose(state,e,g,u,text,kind,previous,history=[],witnesses=[],dungeon=false){let d=dialogue(e,u,state.chars,text,kind),rs=reactions(e,state.chars,previous,text,u,kind);rs=rs.filter(r=>!R.battleConditions.hard(e,'e:'+r.enemy_id)).map(r=>R.battleConditions.has(e,'e:'+r.enemy_id,'silenciado')?{...r,mode:'nonverbal',quote:'Mantém a atenção no confronto, sem emitir palavras.'}:r);if(!d&&!rs.length)return {dialogue:d,reactions:rs};
  const store=state.npc_voice_memory ||= {version:1,order:[],encounters:{}},key=g+':'+(identity(e)||'legacy:'+e.setting);if(!store.encounters[key]){store.encounters[key]={speakers:{}};store.order.push(key);while(store.order.length>6)delete store.encounters[store.order.shift()];}const entry=store.encounters[key],speaker=id=>entry.speakers[id] ||= {used:[],recent:[],topic:'other',count:0};
  // Importa somente falas públicas do mesmo confronto, incluindo variações da IA já entregues.
  const talks=[];for(const h of [...history].reverse()){if(h.session_id!==key)continue;if(h.dialogue){const m=speaker(h.dialogue.enemy_id);remember(m,h.model_speech||h.dialogue.fallback_quote);if(h.dialogue.utterance){m.topic=topic(h.dialogue.utterance);talks.push({enemy_id:h.dialogue.enemy_id,jogador:h.dialogue.utterance.slice(0,200),voce:(h.model_speech||h.dialogue.fallback_quote||'').slice(0,300)});}}for(const r of h.reactions||[])remember(speaker(r.enemy_id),r.quote);}
  const witnessed=n=>(typeof knownAlignment==='function'?knownAlignment:require('./alignment').knownAlignment)(witnesses.filter(record=>!record.group||record.group===g),n.id,key);
  const renownLines=new Set();
  const choose=(n,trigger,m,base,utterance='',roll=null)=>{const context=contextual(n,trigger,m,utterance,roll);
   if(state.chars[u]&&['taunt','enemy_hit','guarded'].includes(trigger)&&(!roll||[roll.actor_token,roll.target_token].includes('p:'+u))){
    const renown=(typeof readRenown==='function'?readRenown:require('./alignment').readRenown)(state,u,witnesses,{group:g,id:n.id,session:key,enemy:true,dungeon});
    const line=(typeof renownSpeech==='function'?renownSpeech:require('./alignment').renownSpeech)(renown,utterance,'hostile');
    if(line&&(trigger==='taunt'||!m.count)){if(topic(utterance)==='bargain')context.unshift(line);else context.push(line);renownLines.add(line);}
   }
   if(trigger==='taunt'){
    const known=witnessed(n);
    if(known.moral==='Bom'&&known.observedProtection)context.push(style(n)==='hostil'?'Já vi você parar para ajudar. Vai fazer isso de novo agora?':'Você se ocupou em proteger alguém. O que está disposto a arriscar por essa escolha?');
    else if(known.moral==='Bom')context.push('Ouvi você falar em proteger os outros. Quanto isso pesa na sua escolha agora?');
    else if(known.order==='Leal')context.push('Você falou em cumprir sua palavra. Diga o que ela vale aqui.');
    else if(known.order==='Caótico')context.push('Você falou em desafiar ordens. Então diga o que quer por conta própria.');
   }
   const pool=[...new Set([...context,base,...(banks[style(n)][trigger]||[])])].filter(Boolean);
   const fresh=pool.filter(q=>!m.used.includes(canonical(q)));
   let available=fresh;if(!available.length&&trigger==='taunt'&&context.length)available=context.filter(q=>!m.recent.slice(-2).some(old=>canonical(old)===canonical(q)));
   if(!available.length&&trigger==='taunt')available=pool.filter(q=>!m.recent.slice(-2).some(old=>canonical(old)===canonical(q)));
   if(!available.length&&trigger==='taunt')available=(style(n)==='abissal'?['O que mais pretende me dizer, mortal?','Você parece decidido a continuar esta conversa.','Há algo mais por trás de suas palavras?']:['Diga o que ainda quer saber.','Continue. O que pretende com essa conversa?','Já ouvi o que disse. Quer acrescentar alguma coisa?']).filter(q=>!m.recent.slice(-2).some(old=>canonical(old)===canonical(q)));
   if(!available.length)return null;const line=context.find(q=>available.includes(q))||available[m.count%available.length];m.count++;return line;};
  if(d){d.conversation=talks.filter(x=>x.enemy_id===d.enemy_id).slice(-3).map(({jogador,voce})=>({jogador,voce}));const n=e.enemies.find(n=>n.id===d.enemy_id),m=speaker(d.enemy_id),recent=[...m.recent],line=choose(n,'taunt',m,d.fallback_quote,text);d.renown=(typeof readRenown==='function'?readRenown:require('./alignment').readRenown)(state,u,witnesses,{group:g,id:n.id,session:key,enemy:true,dungeon});if(line){d={...d,fallback_quote:line,from_renown:renownLines.has(line),recent_quotes:recent,topic:topic(text)};m.topic=d.topic;remember(m,line);}else{d={...d,fallback_quote:'Sustenta o olhar diante da provocação, sem responder em palavras.',fallback_mode:'nonverbal',recent_quotes:recent,topic:topic(text)};m.topic=d.topic;}}
  rs=rs.flatMap(r=>{const n=e.enemies.find(n=>n.id===r.enemy_id),m=speaker(r.enemy_id);if(r.mode!=='speech'){
    if(r.trigger==='taunt'&&witnessed({id:r.enemy_id}).observedProtection)r={...r,quote:'A criatura hesita e divide a atenção entre você e quem ficou sob sua guarda.'};
    if(r.trigger==='taunt'&&m.recent.includes(r.quote)){const category=n.bestiary_snapshot?.category;const variants=category==='construto'?['Ergue a cabeça na direção da voz e permanece em guarda.','Inclina o corpo na direção de quem falou, sem emitir som.']:['Volta a cabeça na direção da voz, atento aos movimentos.','Emite um som grave e observa a origem da provocação.','Mantém o olhar fixo em quem se dirigiu a ele.'];r={...r,quote:variants.find(q=>!m.recent.slice(-2).includes(q))||variants[0]};}else if(r.trigger!=='taunt'&&m.used.includes(canonical(r.quote)))return [];remember(m,r.quote);return [r];}const roll=e.attack_log?.find(x=>x.id===r.roll_id);if(!notable(n,m,r,roll)){m.quiet=(m.quiet||0)+1;const move=m.quiet%3===0&&gesture(n,m,r.trigger);if(!move)return [];remember(m,move);return [{...r,mode:'nonverbal',quote:move}];}m.quiet=0;const line=choose(n,r.trigger,m,r.quote,'',roll);if(!line)return [];remember(m,line);return [{...r,quote:line}];});return {dialogue:d,reactions:rs};
 }
 // Fala em combate é reservada a momentos marcantes; golpes comuns passam em silêncio ou com um gesto.
 function notable(n,m,r,roll){const ratio=n.max_hp>0?n.hp/n.max_hp:1,band=ratio<=.2?2:ratio<=.5?1:0,worse=band>(m.band||0),first=!m.met;m.met=true;m.band=Math.max(m.band||0,band);return first||worse&&r.trigger==='player_hit'||Boolean(roll?.critical_hit||roll?.critical_failure);}
 const gestures={
  player_hit:['Cerra os dentes e segura o gemido.','Cospe para o lado sem tirar os olhos de você.','Leva a mão ao ponto atingido e respira fundo.','Solta um palavrão abafado.'],
  player_miss:['Acompanha o golpe perdido com um sorriso de canto.','Ergue uma sobrancelha.','Solta o ar devagar, aliviado.'],
  guarded:['Balança a cabeça, sem se impressionar.','Bate no peito uma vez, desafiador.'],
  enemy_hit:['Observa sua reação em silêncio.','Deixa escapar uma risada curta.'],
  enemy_miss:['Estala a língua, irritado consigo mesmo.','Resmunga algo que ninguém entende.'],
  blocked:['Franze a testa diante da sua defesa.','Assente de leve, a contragosto.']};
 const abyssal={player_hit:['Inclina a cabeça, mais curioso do que ferido.','Um rosnado grave escapa entre os dentes.'],player_miss:['Observa em silêncio, quase entediado.'],guarded:['Sequer desvia o olhar.'],enemy_hit:['Contempla o resultado sem pressa.'],enemy_miss:['Os olhos se estreitam por um instante.'],blocked:['Um riso baixo ecoa sem alegria.']};
 function gesture(n,m,trigger){const pool=(style(n)==='abissal'?abyssal:['construto','elfico'].includes(style(n))?{}:gestures)[trigger]||[];return pool.find(q=>!m.used.includes(canonical(q)))||null;}
 // Speech between opponents is part of their confirmed turn, not a new action.
 function teamExchange(e,p,n,detail){
  if(e.phase!=='combat'||e.arena_version===1||!n)return '';
  const communicative=enemy=>{
   if(!alive(enemy))return false;
   const lang=speech(enemy),token='e:'+enemy.id;
   return lang.can_speak&&lang.understands_speech&&lang.language==='comum'
    &&!R.battleConditions.hard(e,token)&&!R.battleConditions.has(e,token,'silenciado')&&!R.battleConditions.has(e,token,'surdo')&&!R.surprise.blocked(e,token);
  };
  if(!communicative(n))return '';
  const room=e.dungeon_room||0;
  const memory=e.enemy_team_dialogue ||= {room,round:e.round,speakers:[],recent:[],count:0};
  if(memory.room!==room||memory.round!==e.round)Object.assign(memory,{room,round:e.round,speakers:[]});
  // No máximo uma conversa por rodada e um intervalo entre elas; avisos de preparação continuam.
  if(memory.last?.room===room&&e.round-memory.last.round<3&&detail.action!=='prepare')return '';
  if(memory.speakers.includes(n.id)||memory.speakers.length>=1)return '';
  const partner=e.enemies.filter(a=>a.id!==n.id&&communicative(a)&&Math.abs(e.positions['e:'+a.id]-e.positions['e:'+n.id])<=20)
   .sort((a,b)=>Number(memory.speakers.includes(a.id))-Number(memory.speakers.includes(b.id))||Math.abs(e.positions['e:'+a.id]-e.positions['e:'+n.id])-Math.abs(e.positions['e:'+b.id]-e.positions['e:'+n.id]))[0];
  if(!partner)return '';
  const target=p[detail.target]?.name||'a linha deles',ally=e.enemies.find(a=>a.id===detail.ally)?.name||'nossa formação';
  const action=detail.action;
  const openers=action==='prepare'?[`Vou concentrar o golpe em ${target}. Olhe os flancos.`,`Preciso de tempo para preparar a próxima investida. Observe ${target}.`,`Estou preparando um ataque contra ${target}. Avise se os outros se aproximarem.`,`Minha preparação exige atenção. Fique de olho em ${target}.`]
   :action==='support'?[`Vou usar minha magia para auxiliar ${ally}. Observe a reação deles.`,`Por um instante vou cuidar de ${ally}. Veja se os cavaleiros se aproximam.`,`Vou prestar apoio a ${ally}. Fique atento ao redor.`,`Nossa equipe precisa dessa técnica agora. Observe a posição dos adversários.`]
   :action==='guard'?[`Vou reforçar a defesa de ${ally}. Fique atento a uma abertura.`,`Vamos sustentar nossa posição por enquanto. Observe os movimentos deles.`,`Prepare-se para a próxima troca. Vou cuidar da proteção.`,`Precisamos preservar a formação. Procure onde eles tentam passar.`]
   :action==='control'?[`Vou tentar limitar os movimentos perto de ${target}. Observe a saída.`,`Fique de olho em ${target}. Vou dificultar a passagem.`,`Vou pressionar a área de ${target}. Veja por onde os demais tentam escapar.`,`Se ${target} mudar de posição, observe a rota que escolher.`]
   :detail.kind==='magic'?[`Vou lançar minha magia contra ${target}. Observe os demais.`,`Minha próxima magia é para ${target}. Veja como os aliados reagem.`,`Vou testar a defesa mágica de ${target}. Fique atento à distância.`,`Concentre sua atenção na formação. Vou mirar em ${target}.`]
   :[`Vou atacar ${target}. Procure outra abertura.`,`Veja se os aliados de ${target} tentam intervir. Vou enfrentar esse cavaleiro.`,`Estou de olho em ${target}. Observe o lado oposto.`,`Vou pressionar ${target} de perto. Repare como os outros se posicionam.`];
  const role=partner.bestiary_snapshot?.role,category=String(partner.bestiary_snapshot?.category||''),demon=category.startsWith('demonio')||partner.devil_id;
  const replies=demon?['Que interessante. Quero ver como os mortais respondem.','Faça seu movimento. Vou observar onde a defesa deles cede.','Muito bem. A reação deles revelará quem representa um perigo.','Continue. Estou atento àqueles que tentam interferir.']
   :role==='caster'?['Entendido. Vou observar o fluxo de mana deles.','Estou atento aos conjuradores e à distância entre eles.','Vou avaliar de onde posso lançar minha magia.','Certo. Se mudarem de posição, vou reavaliar o alcance.']
   :role==='hunter'||role==='scout'?['Entendi. Vou procurar quem se afastar da formação.','Vou observar as rotas pelos lados.','Se alguém ficar isolado, vou perceber.','Certo. Estou atento a quem tentar escapar.']
   :role==='sentinel'||role==='guard'?['Entendido. Estou atento à nossa formação.','Vou observar quem tenta passar pela nossa defesa.','Certo. Quero ver de que lado vem a próxima ameaça.','Fique atento também. Eles podem mudar o rumo da luta.']
   :['Entendido. Vou procurar uma abertura nos outros.','Certo. Estou acompanhando a movimentação deles.','Vi. Se protegerem seu companheiro, vou observar o que deixam exposto.','Continue. Estou de olho na próxima reação deles.'];
  const tone=style(n),flavors=tone==='abissal'?['','Mortais tão previsíveis. ','Que curioso. ']:tone==='hostil'?['','Escuta. ','Atenção. ']:[''];
  const flavor=flavors[memory.count%flavors.length];
  const combinations=openers.flatMap(a=>replies.map(b=>({a:flavor+a,b})));
  const options=combinations.filter(x=>!memory.recent.includes(x.a)&&!memory.recent.includes(x.b));
  if(!options.length)return '';
  const selected=options[(memory.count+n.id+partner.id)%options.length];
  memory.count++;memory.last={room,round:e.round};memory.speakers.push(n.id);memory.recent.push(selected.a,selected.b);memory.recent=memory.recent.slice(-6);
  return `${n.name}, para ${partner.name}: “${selected.a}”\n${partner.name} responde: “${selected.b}”`;
 }
 return {match,dialogue,reactions,canSpeak,alive,quote,compose,teamExchange,identityFor};
}
if(typeof module!=='undefined')module.exports={createEnemyVoices};
