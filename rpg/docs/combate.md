# Combate da campanha — versão 2

> Trajes, Vigor, resistências e fichas das criaturas: [Combate no estilo D&D 5e](combate-5e.md).

Estas regras são adaptações autorizadas da campanha, inspiradas nos atributos e no conceito de Av/Desc do site e do PDF. Não são a tabela oficial completa. Novos encontros usam a versão 2; encontros ativos anteriores continuam na versão 1 até o encerramento. As fichas, esquadrões e recompensas anteriores permanecem válidos.

## Iniciativa

Personagens e inimigos rolam d20 + Destreza + Inteligência para a iniciativa. O maior total age primeiro; os empates são sorteados uma única vez no início do combate ou da nova sala. A ordem fica salva no PostgreSQL e não muda ao reiniciar ou consultar `/status`. O mestre executa automaticamente o turno dos inimigos até chegar a um jogador ou abrir uma reação. Mortos, inconscientes e personagens que fugiram são ignorados pela ordem. Mana zero não incapacita nem provoca retirada: ataques físicos, movimento, defesa e itens sem custo de mana continuam disponíveis na própria vez. Nos novos encontros clínicos, queda a zero HP por dano causa internação ou morte por dano massivo, conforme a regra da Enfermaria; encontros anteriores mantêm sua versão.

Com o bestiário habilitado, a criatura recebe o perfil e os ajustes do planejador descritos em [Bestiário](bestiario.md), congelados na abertura. O cálculo genérico de mediana é a base legada/alternativa, não uma ficha universal de todos os monstros. Não se reajusta a criatura durante o combate para forçar um resultado. Encontros anteriores conservam a versão registrada.

## Seu turno

Você dispõe de **uma ação principal** e **uma movimentação**. Pode mover antes ou depois da ação. Não existe ação bônus nesta versão. Usar `/fim` encerra seu turno e abre mão do que não usou; o mestre não presume uma ação para você. Atacar não encerra automaticamente o turno, pois você ainda pode se mover. O turno individual tem até **3 minutos**. Se o prazo acabar, o jogo passa a vez automaticamente e preserva as ações já registradas. Consultas como `/status` não renovam o prazo.

| Comando | Efeito |
|---|---|
| `/acao atacar 1 descrição` | Golpe físico contra o alvo 1, alcance 2 m |
| `/acao magia 1 descrição` | Feitiço inicial, alcance 20 m e custo 100 mana |
| `/acao atacar-av 1 descrição` | Ataque físico acelerado; consome um Av de D |
| `/acao magia-av 1 descrição` | Feitiço acelerado; consome um Av de I e 100 mana |
| `/acao defender` | Reduz pela metade o dano sofrido até o início do próximo turno |
| `/acao fugir` | Retirada garantida; sai do encontro e perde suas recompensas individuais |
| `/mover 4` | Vai à coordenada 4 m, dentro do limite de movimento |
| `/fim` | Encerra seu turno, com ou sem ação realizada |
| `/status` | Mostra ordem, vez atual, recursos, Av e posições |

O alcance é calculado a partir das posições, não da descrição. `/cena` permite interpretação, mas não altera posição, dano ou recursos. Um comando fora da sua vez ou sem recursos é recusado sem consumir sua ação. Novos encontros usam d20 contra a defesa física ou mágica. Leia [Defesa de Combate e ficha](defesas-e-ficha.md) para as fórmulas. Av não aumenta o dano nem o alcance. O ataque acelerado impede o alvo de usar Av no próximo ataque dele, uma única vez; não acumula. É uma adaptação local de pressão de velocidade. NPCs agora podem reagir automaticamente com esquiva ou barreira após um acerto do jogador, usando seus próprios Av e mana.

## Movimento e distâncias

O mapa é uma linha de **-30 a 30 metros**. Os personagens começam na coordenada 0 e os inimigos na 6. As coordenadas são posições absolutas: `/mover 4` significa ir à posição 4, não avançar 4 metros.

Movimento por turno: **6 + 2 × Destreza metros**, usado uma vez. Com D=1, pode percorrer até 8 m. Da posição 0 à 4, um inimigo na 6 fica a 2 m, permitindo golpe físico. Terreno, cobertura, altura e colisão ainda não são calculados. Novos encontros usam [engajamento e ataques de oportunidade](engajamento.md). Esquiva é uma reação e não desloca a coordenada.

Inimigos seguem o mesmo limite de deslocamento, aproximam-se do personagem ativo mais próximo e escolhem aleatoriamente entre alvos empatados. Atacam fisicamente até 2 m, ou usam magia até 20 m; preferem magia se I for maior que D. Se ninguém estiver no alcance após mover, gastam o turno se aproximando. A escolha de alvo e o ataque pendente são salvos, sem novo sorteio quando o jogador reage.

## Reações antes do dano

Cada jogador dispõe de **uma reação, renovada no início do próprio turno**, compartilhada entre esquiva e barreira. Se o ataque acertar a defesa, houver uma reação elegível e ela estiver disponível, o mestre anuncia o atacante, alvo, tipo, velocidade, Av e dano bruto, e pausa antes de alterar o HP. Apenas o alvo pode responder.

| Resposta | Custo | Efeito |
|---|---|---|
| `/reagir esquiva` | 1 reação | Rola outro d20 para o ataque e usa o pior resultado; evita dano se ele errar a defesa |
| `/reagir barreira` | 1 reação e 100 mana | Absorve 100 + 100 × P de dano. Contra criaturas em quests, masmorras e aventuras, segura no máximo 60% do golpe. |
| `/reagir aceitar` | Nenhum recurso de reação | Recebe o ataque; a defesa principal continua valendo |

Defesa por velocidade: contra ataque acelerado, o atributo da reação precisa ser igual ou superior ao atributo de velocidade anunciado. Sem Av no ataque, a reação admite até um nível inferior. Uma reação impossível é recusada sem gasto; o jogador pode tentar outra opção ou aceitar. Se faltar velocidade, mana para a única opção ou a reação já tiver sido usada, o mestre aplica o dano automaticamente.

Ordem do dano: máximo de zero entre dano bruto menos barreira, e depois metade se o personagem estiver defendendo, arredondada para baixo. Não existe dano negativo ou cura por excesso de defesa. Uma barreira que gaste a última mana pode impedir o golpe, mas deixa o personagem inconsciente. Ao aceitar um ataque, a reação não é gasta; isso não concede uma segunda reação caso já tenha usado uma antes.

Uma reação pendente tem **3 minutos** para ser escolhida. Ao vencer o prazo, o jogo resolve o ataque como `/reagir aceitar`, sem gastar recursos de esquiva ou barreira, e avisa o grupo. Uma sessão pausada suspende o relógio. O administrador pode cancelar o encontro com `/encerrar`, sem recompensas.

## Av e descanso

| Nível do atributo | Usos Av D | Desc D (rodadas completas) | Usos Av I | Desc I (rodadas completas) |
|---|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 3 | 1 | 3 |
| 2 | 2 | 7 | 1 | 5 |
| 3 | 2 | 6 | 2 | 4 |
| 4 | 3 | 5 | 2 | 3 |
| 5 | 3 | 4 | 3 | 3 |

Av D é usado para ataques físicos acelerados. Av I é usado para feitiços acelerados. O descanso começa quando os usos da reserva chegam a zero. Ao terminar, todos os usos daquela reserva retornam. Exemplo: o último Av de D=1 gasto na rodada 1 exige esperar as rodadas 2, 3 e 4 completas; volta na rodada 5. Os Avs são recursos do encontro e são reiniciados no começo de uma nova missão; HP e mana não são restaurados por isso.

O par D=2 com 2 usos/7 descansos e I=2 com 1 uso/5 descansos segue os exemplos das fontes. Os demais números são adaptações, e não há conversão de km/h nesta versão. As habilidades especiais de atributo 5 continuam sem implementação.

## Exemplo

O mestre informa: **Ana → Invasor → Bruno**. Ana está na posição 0 e o invasor na 6.

```text
Ana: /mover 4
Ana: /acao atacar 1 Avanço com meu golpe.
Ana: /fim
```

O invasor anuncia ataque contra Ana. Antes de perder HP, ela decide:

```text
Ana: /reagir esquiva
```

Se a esquiva cumprir os requisitos, Ana consome sua reação disponível e o ataque usa o menor de dois dados. Ela evita o dano somente se esse resultado errar sua defesa. O mestre continua até a vez de Bruno. Se outro inimigo atacar Ana antes do próximo turno dela, ela não terá uma segunda reação. `/status` mostra o estado atualizado.

## Persistência e validação

Ordem, coordenadas, movimento/ação usados, reservas de Av, rodada de retorno, reação gasta e ataque pendente ficam no snapshot transacional `state` do PostgreSQL. Mensagens repetidas não repetem gasto, dano, troca de turno ou recompensas. O histórico individual registra as alterações de HP e mana; o snapshot registra a fase atual do combate. A camada de IA continua sem autoridade para modificar os números.

Os testes verificam iniciativa e restauração, ações fora do turno, alcance, movimento antes/depois, Av/Desc, defesa, barreira, continuidade com mana zero, reações pendentes, deduplicação e contratos conjuntos. Há simulações solo e em grupos de 2, 4 e 8, nas duas dificuldades; não equivalem a uma garantia de equilíbrio para toda combinação de atributos e estratégia.

## Grafia da reação e canal

`/reagir esquiva` e `/reagir esquivar` executam a mesma reação quando elegível, tanto em Aventuras e Masmorras quanto na Arena. Use as opções oferecidas pelo sistema. `/fim` deve vir sozinho; registre a fala separadamente com `/cena`. Consulte `/grimorio` e `/tecnica ID` no próprio grupo do encontro; escolhas e batismos são feitos fora das atividades.

## Controle de mana

Consulte [Pele e Zona de Mana](controle-de-mana.md): aprendizado por treino e prova, efeitos nos novos encontros e teto defensivo combinado +2. A ferramenta I10 não ensina Pele.

## Coerência da narração e orientação

A prosa de combate usa resultados confirmados pelo motor. Proteções consumidas ou expiradas não permanecem ativas na descrição. Frases livres recebem orientação de comandos; não executam movimento ou ataque. Uma coordenada explícita pode gerar proposta com confirmação. Durante ataque pendente, aparecem somente as reações disponíveis pelos atributos, Av e mana; sem reação legal, o motor explica e resolve o golpe.

## Engajamento

Novos encontros têm engajamento automático a 2 m. Sair andando pode provocar um golpe físico automático que gasta a reação disponível, compartilhada com esquiva/barreira, sem Av ou mana. `/acao desengajar` gasta a ação para proteger o movimento dessa vez. Deslocamentos de técnicas e deslocamentos forçados não provocam. [Regra completa e exemplos](engajamento.md).

## Críticos

Nos novos combates habilitados, 20 natural aumenta o dano bruto em 50% antes das reduções; 1 natural erra mantendo os custos normais, sem punição adicional. Na esquiva vale o menor dado. [Regra completa, exemplos e compatibilidade](acertos-criticos.md).

## Descrição da cena

Ao entrar numa missão ou mudar de sala, o grupo recebe uma descrição do ambiente. O mapa e os registros de cobertura, alcance e posições continuam definindo o que pode mudar a ação. Resultados de ataques e testes aparecem junto da cena. Acertos e falhas críticas são narrados quando o resultado fica confirmado; uma reação pendente mantém o impacto em aberto.
