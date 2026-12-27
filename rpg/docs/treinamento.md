# Treinamento: onde fazer e para que serve

> Trajes, Vigor, resistências e fichas das criaturas: [Combate no estilo D&D 5e](combate-5e.md).

## Onde usar o comando

Treine no grupo **Clover — Fichas e Esquadrões**, usando o mesmo WhatsApp que criou o personagem. Treinamento é uma atividade de preparação fora de encontros; não é uma ação que você usa para ganhar atributo no meio de uma luta.

Envie o comando, a letra do atributo e uma descrição com pelo menos 40 caracteres, tudo na mesma mensagem:

```text
/treinar P Pratico o controle das chamas contra alvos de pedra, mantendo a concentração e a precisão dos disparos.
```

P é o atributo escolhido. Substitua pela letra que deseja desenvolver. Uma descrição maior ou mais bonita não concede pontos extras.

## Mentor sorteado e confirmação

Ao iniciar `/treinar F`, `D`, `V`, `P`, `I` ou `M`, o sistema sorteia um NPC oficial disponível que ofereça o atributo escolhido. A confirmação identifica o personagem, apresenta sua fala e explica o exercício da sessão. A escolha considera a disponibilidade atual do NPC na campanha.

O mentor e o exercício ficam salvos na sessão de uma hora. `/treino` mostra essas informações; consultas, reinício do serviço ou reentrega do mesmo evento não sorteiam de novo. Um novo treino válido pode sortear outro mentor ou repetir o anterior. Se não houver mentor elegível, o treino não começa e nenhuma vaga diária é consumida.

Exemplo:

```text
/treinar I volto a treinar minha inteligência tática em combate
```

Um dos especialistas disponíveis em Inteligência, como Julius Novachrono ou Nozel Silva, confirma e apresenta um exercício tático. As falas são originais da campanha, não citações da obra. Não é necessário responder ao exercício para alterar o temporizador: a conclusão segue a regra de uma hora já existente.

O comando `/treinar-com BC_ID ATRIBUTO | descrição` mantém o mentor explicitamente escolhido. O anúncio de conclusão também identifica o mentor salvo. Treinos já em andamento antes da melhoria seguem normalmente, sem receber um mentor retroativo.

## O que cada treino dá

Cada treino válido inicia uma sessão de **uma hora real**. Somente ao concluir ela concede **1 ponto de XP de treino ao atributo escolhido**. O ponto do atributo só aumenta quando você completa o custo da faixa. Dois treinos não significam dois pontos de atributo.

São **dois inícios de treino de atributo por dia**, no total do personagem, pela data de São Paulo. Os treinos são sequenciais: não é possível iniciar dois ao mesmo tempo. O limite diário renova ao mudar o dia, não a cada 24 horas desde o último treino. Você pode usar os dois no mesmo atributo ou um em cada atributo. Faltar um dia não acumula treinos para depois.

Se concluir dois treinos de Poder, ganha 2 XP de treino em Poder, após duas horas no total. Se concluir um treino de Poder e outro de Inteligência, ganha 1 XP em cada. Esses pontos ficam guardados separadamente na ficha.

## Quanto custa aumentar um atributo

O custo depende do valor atual. Os dias abaixo consideram começar sem XP naquela faixa e dedicar os dois treinos diários ao mesmo atributo.

| Aumento | XP de treino necessário | Dias mínimos nessa faixa |
|---|---|---|
| 0 → 1 | 3 | 2 |
| 1 → 2 | 5 | 3 |
| 2 → 3 | 10 | 5 |
| 3 → 4 | 15 | 8 |
| 4 → 5 | 25 | 13 |

O máximo é **5 por atributo**. Ao subir, o sistema desconta o custo e conserva o excedente. Cada sessão concluída soma só 1 XP. Iniciar o comando ainda não concede o ponto. Treinar não custa ouro nem mana e não concede XP de missão, nível de personagem, patente ou técnica automaticamente.

## Exemplo: Poder de Trevor de 1 para 2

Considere Trevor com Poder 1 e XP de treino 0/5:

1. Primeiro dia: dois treinos de uma hora em P, concluídos um após o outro, deixam o progresso em 2/5. Poder continua 1.
2. Segundo dia: mais dois treinos concluídos deixam 4/5. Poder continua 1.
3. Terceiro dia: a conclusão de um treino completa 5/5. Poder passa para 2 e o progresso da nova faixa fica 0/10.
4. O segundo treino desse terceiro dia ainda pode ser usado. Se for em P, ao concluir essa nova hora ele ficará com Poder 2 e progresso 1/10.

Nesse exemplo, Trevor não sobe de nível de personagem por treinar. Ele aumentou um atributo. Para o nível de personagem, continua precisando do XP de missão indicado em `/perfil`.

## Qual atributo devo treinar?

| Letra | Atributo | Onde o valor é usado |
|---|---|---|
| F | Força | Bônus de acerto e dano dos ataques físicos. |
| D | Destreza | Defesa física, iniciativa, movimento e recursos ligados à esquiva. |
| V | Vigor | +10% de HP máximo por ponto e resistências que usam Vigor. |
| P | Poder mágico | Bônus de acerto e dano mágico; também entra nas fórmulas de certas proteções, curas e controles aprendidos. Não libera essas técnicas sozinho. |
| I | Inteligência | Defesa mágica, investigação na exploração e recursos ligados à barreira. Também é requisito do despertar arcano. |
| M | Mana | Reserva de mana: cada ponto de M acrescenta 100 à mana máxima e atual. Não aumenta o dano diretamente. |

Para um mago ofensivo, P pode ser uma escolha útil; I melhora a defesa mágica e M amplia a reserva. Isso é uma escolha do jogador. A especialização não obriga todos a treinar os mesmos atributos.

## Uma hora ocupado: o que fica bloqueado?

A confirmação mostra o início e o término no horário de São Paulo. Durante essa hora, o personagem fica ocupado: não pode participar de quests ou masmorras, comprar, trocar, descansar, mudar a ficha ou executar outras atividades do RPG. Um administrador também não consegue iniciar um encontro com um personagem em treino na formação.

No grupo de Fichas, você pode consultar `/treino`, `/perfil`, `/nivel` e `/ficha`. Nos outros grupos, o sistema informa que o personagem está treinando e não executa a ação. Isso bloqueia atividades do jogo, não o aplicativo WhatsApp ou conversas entre pessoas.

Após uma hora, o sistema aplica o XP uma única vez e anuncia a conclusão em Fichas e Esquadrões. O relógio automático verifica a cada 30 segundos; se você mandar uma ação após o horário, ela também verifica a conclusão antes de processar. Reiniciar o serviço não apaga o prazo. Se o serviço estiver desligado no término, a conclusão é processada quando ele voltar, sem conceder XP duplicado.

O limite diário considera a data de início. Um treino iniciado às 23h30 termina às 00h30 e usa uma vaga do dia anterior. Não existe comando de encerrar mais cedo para receber o XP. A regra de uma hora é dos treinos de atributo; os treinos arcano e espiritual mantêm suas próprias regras.

## O que muda no combate?

O sistema usa os novos valores automaticamente; não existe um comando para ativar o atributo treinado. Por exemplo, com os demais dados iguais, P de 1 para 2 acrescenta +1 ao bônus de ataque mágico, +100 ao dano bruto do projétil comum e +50 ao básico mágico. Técnicas próprias usam seus multiplicadores e limites normais.

Ganhar 1 XP de treino sem completar a faixa ainda não muda esses valores. Treino também não ignora a defesa do inimigo, a recarga, o custo de mana ou a regra de uma ação principal por turno.

## Outros exemplos de comando

Envie apenas o treino que escolheu, respeitando o total de dois por dia. Os exemplos abaixo não são uma sequência para executar inteira no mesmo dia.

```text
/treinar F Pratico golpes controlados contra um alvo resistente, ajustando a postura e a força aplicada em cada movimento.
```

```text
/treinar I Estudo padrões de circulação de mana e pratico a leitura dos sinais mágicos para reconhecer ameaças com cuidado.
```

```text
/treinar M Pratico a circulação estável da minha mana em exercícios prolongados, buscando sustentar a reserva sem perder o controle.
```

## Como conferir o progresso

Use **`/perfil`** ou **`/nivel`**: a seção de atributos mostra o valor atual, o XP de treino, o custo e quanto falta para o próximo ponto. `/ficha` também mostra o XP de cada atributo. `/atributos` explica as funções gerais.

Não confunda XP de treino com XP de missão. Uma ficha pode ter XP de missão 10/40 para o próximo nível e, ao mesmo tempo, Poder 1 com treino 4/5 para o próximo ponto de Poder.

## Quando não posso treinar?

Treinos são bloqueados durante participação em encontro ativo e depois da inscrição em uma masmorra, inclusive enquanto o portal ainda reúne jogadores. Estar morto ou internado também impede o uso, conforme o bloqueio clínico. Enviar treino em outro grupo, ultrapassar o limite diário, usar descrição curta ou escolher atributo já em 5 não concede XP.

## Quatro usos diferentes da palavra treino

| Nome | Comando ou origem | O que faz |
|---|---|---|
| Treino de atributo | `/treinar LETRA descrição`, em Fichas | Uma hora ocupado; +1 XP ao concluir; dois inícios diários. |
| Bônus de treinamento por nível | Automático, sem comando | Bônus derivado do nível: +2 nos níveis 1–20, +3 em 21–40, +4 em 41–60, +5 em 61–80 e +6 em 81–100. Entra nos testes previstos. |
| Treino arcano | `/treino-arcano descrição`, em Fichas | Após descoberta validada, registra um dos três dias distintos necessários à saga arcana. Não concede XP de atributo. |
| Treino espiritual | `/treino-espiritual descrição`, em Fichas | Exige contrato; soma até +1 de sintonia por dia, sujeito aos limites de sintonia. Não concede XP de atributo. |

São contadores diferentes. Fazer `/treinar P` não conta como um dia de treino arcano, não desenvolve o contrato espiritual e não aumenta o bônus automático de treinamento. Os treinos especiais conservam seus próprios requisitos e validações; consulte as seções de Arcano e Espíritos.
