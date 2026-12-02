## Falas e reações dos inimigos

Durante o combate, inimigos presentes e conscientes podem responder a cenas dirigidas a eles. Use o nome completo, um nome curto que identifique somente um adversário, ou o número do alvo:

`/cena Aponto para o alvo 1 e digo: sua provocação não me intimida. O que você quer aqui?`

Também são reconhecidas formas como “inimigo 1” ou “alvo #1”. Se houver dois bandidos, somente “bandido” não escolhe um deles; identifique qual. Uma provocação explícita a “vocês” ou “todos” permite que um dos presentes responda, sem gerar um coro de mensagens. Inimigos ainda ocultos na preparação não respondem por uma identificação adivinhada.

A resposta leva em conta a fala, o comportamento público e a natureza do adversário. A IA pode escrever uma variação curta, com uma tentativa de até seis segundos nos provedores externos ou dez segundos no modelo local; se estiver indisponível, retornar vazio ou propor efeitos não confirmados, o sistema usa uma resposta narrativa contextual. Isso evita depender da IA para que o inimigo responda. O modo compacto conserva as falas.

Ataques resolvidos também podem gerar comentários curtos: um inimigo pode reconhecer um golpe recebido, provocar após um erro do jogador, reagir ao próprio acerto ou ao próprio erro. Há no máximo duas reações por mensagem e uma por inimigo nessa mensagem. Ataques pendentes aguardam a reação mecânica do jogador antes de receber comentário de resultado. Um golpe totalmente absorvido recebe uma reação à defesa; não é descrito como dano de HP.

Inimigos sem capacidade de falar podem ter reações não verbais, sem ganharem linguagem humana. Mortos, incapacitados, rendidos ou ausentes não falam. Os personagens dos jogadores na Arena continuam sob controle dos próprios jogadores: o sistema não inventa falas deles.

As falas não gastam ação, mana ou Av; não mudam alvo, posição, iniciativa, HP ou condições. Provocar em uma cena não aplica medo, rendição, ataque, bônus ou penalidade. O próximo passo continua sendo o indicado pelo quadro do combate. Consultas como `/status` e `/masmorra` não geram novas provocações nem repetem resultados anteriores.

Cada inimigo mantém uma memória narrativa das falas recentes no mesmo confronto, preservada na reconexão. A escolha considera a provocação anterior, o resultado confirmado, acertos críticos e a pressão do combate. Respostas já usadas são evitadas; quando não existe uma alternativa pertinente para um comentário automático, o inimigo pode ficar em silêncio em vez de repetir uma frase genérica. Uma provocação direta mantém o pedido de resposta à IA mesmo se as frases de reserva se esgotarem; se a IA falhar nessa situação, aparece uma reação não verbal, sem reciclar uma fala antiga. Variações da IA também são comparadas com falas públicas anteriores. Essa memória não altera atributos, ações ou recursos.
