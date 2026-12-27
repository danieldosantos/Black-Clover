# Acerto crítico e falha crítica

> Trajes, Vigor, resistências e fichas das criaturas: [Combate no estilo D&D 5e](combate-5e.md).

## Rolagens de ataque

Nos novos combates com esta regra, vale o **dado considerado**, antes dos bônus:

| Dado considerado | Resultado |
|---|---|
| 20 natural | Acerto crítico: acerta e causa **+50% de dano bruto**, arredondado para baixo. |
| 1 natural | Falha crítica: erra, mesmo com bônus altos; conserva os custos normais da tentativa. |
| 2–19 | Resolve normalmente d20 + bônus contra a defesa. |

Crítico não significa que o total da jogada chegou a 20. Por exemplo, um dado 17 com +3 é um acerto comum se superar a defesa. O 20 natural é um evento do dado, não da soma.

O aumento ocorre depois de formar o dano bruto do ataque, incluindo seus modificadores válidos e o dado da arma quando houver, **antes de barreira, escudos, guarda e demais proteções**. Não rola outro ataque nem outra quantidade de dados da arma. Aplica o aumento uma vez, sem acumular ao consultar ou retomar a reação.

Exemplo: um ataque com 300 de dano bruto passa para **450** no crítico. As proteções são descontadas depois. O HP perdido continua limitado ao HP que o alvo possui.

## Reações e persistência

A esquiva conserva a regra do menor de dois dados. Um 20 inicial seguido de 15 passa a usar 15: deixa de ser crítico e precisa superar a defesa normalmente. Dois dados 20 mantêm o crítico. Se o menor for 1, o resultado é falha crítica. A barreira não muda o dado, mas reduz o dano normalmente.

O ataque pendente ainda aguarda a reação: anunciar um crítico não aplica o dano antes da resposta. Reinícios e reentregas não repetem o aumento. O histórico guarda os dados, classificação, dano bruto base, dano bruto com crítico quando calculado e HP efetivamente retirado.

## O que a falha crítica custa

O ataque perde a ação que já utilizaria. Mana, Av, item consumido e recarga seguem as regras da tentativa normal; um ataque de oportunidade usa sua reação mesmo ao errar. Não há custo adicional, quebra de arma, golpe em aliado, queda automática, perda do próximo turno ou punição inventada pela narração. Uma área pode falhar contra um alvo e acertar outro; o custo da técnica continua único.

## Onde se aplica

Vale para ataques físicos, mágicos, básicos, técnicas ofensivas, itens ofensivos, espíritos, combinações e oportunidades, tanto de jogadores quanto de inimigos. Em áreas, cada alvo tem sua própria jogada. Combinações usam o único dado do executor; o bônus é aplicado uma vez ao dano conjunto.

Cura, escudo, absorção de mana, duração, empurrão, Selo Arcano e outros efeitos de controle não recebem potência extra pelo 20. Um ataque de controle que também causar HP de dano pode aumentar somente essa parcela. Testes de investigação, exploração e resistências mantêm suas regras próprias; não recebem o multiplicador de dano.

A Arena continua sempre não letal. Fora dela, a intenção e as regras de ferimentos continuam valendo: crítico não declara morte automática. Recompensas não são multiplicadas por crítico.

## Compatibilidade

A configuração habilita a regra na formação de novos combates, registrada como `critical_version: 1`. Encontros anteriores conservam o acerto/erro natural sem aumento de dano, inclusive suas próximas salas e ataques pendentes. Não é necessário outro comando: os registros mostram **ACERTO CRÍTICO** ou **FALHA CRÍTICA** automaticamente.
