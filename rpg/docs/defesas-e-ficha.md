# Defesa de Combate e criação da ficha

Adaptação da campanha: novos encontros usam **d20 contra Defesa de Combate**. Não é uma transcrição integral das regras de D&D. As regras são executadas no Node-RED; a IA não escolhe os dados nem altera resultados.

## Fórmulas

| Tipo | Ataque | Defesa do alvo |
|---|---|---|
| Físico | d20 + Força + treinamento | 10 + Destreza + treinamento |
| Mágico | d20 + Poder + treinamento | 10 + Inteligência + treinamento |

Igualar ou superar a defesa acerta. O dado considerado sendo **1** sempre erra; sendo **20**, sempre acerta. Novos encontros com críticos aumentam o dano bruto em 50% no 20 natural, antes das proteções. No 1 natural, o ataque erra mantendo apenas os custos normais. Encontros anteriores não recebem o aumento. Na esquiva, o dado considerado é o menor dos dois: um 20 descartado não garante acerto.

| Nível | Treinamento |
|---|---:|
| 1–20 | +2 |
| 21–40 | +3 |
| 41–60 | +4 |
| 61–80 | +5 |
| 81–100 | +6 |

Treinamento é o bônus por nível; não é a quantidade de treinos diários. Os treinos continuam desenvolvendo atributos e, quando o atributo sobe, os valores derivados se atualizam. Poder, aqui, é o atributo P da campanha; não deve ser somado uma segunda vez como outro bônus de D&D.

Exemplo: Ana tem P=1 e treinamento +2, portanto ataca com d20+3. Bruno tem I=2 e treinamento +2: defesa mágica 14. Um dado 11 resulta em 14 e acerta; um 8 resulta em 11 e erra.

## A ficha e as escolhas iniciais

O personagem continua começando no **nível 1**, com **três atributos diferentes em 1** e os outros em 0. HP base 750 e mana 850 +100/M permanecem. Não foi concedido ponto extra nem redistribuído automaticamente o personagem de ninguém.

`/ficha` mostra treinamento, ataque físico/mágico e defesa física/mágica. Esses valores são calculados a partir dos atributos e nível, e não campos que o jogador pode preencher arbitrariamente.

| Atributo | Impacto |
|---|---|
| F — Força | Bônus para acertar e dano físico |
| D — Destreza | Defesa física, iniciativa, movimento e Av de esquiva/ataque |
| V — Vigor | Redução do dano recebido após um acerto; não soma à Defesa de Combate |
| P — Poder | Bônus para acertar e dano mágico; potência da barreira |
| I — Inteligência | Defesa mágica, desempate de iniciativa, velocidade mágica e Av de barreira/magia |
| M — Mana | Reserva para magias e barreiras, inclusive tentativas que erram |

Comandos novos:

```text
/modelos
/atributos
/criar Ana | masculino | P I M
```

| Modelo sugerido | Escolha | Ataques físico/mágico | Defesas física/mágica | Mana inicial |
|---|---|---|---|---:|
| Físico | F D V | +3 / +2 | 13 / 12 | 850 |
| Mágico | P I M | +2 / +3 | 12 / 13 | 950 |
| Híbrido | D P I | +2 / +3 | 13 / 13 | 850 |

São sugestões, não classes obrigatórias. O físico tem redução por Vigor e golpe físico mais forte; o mago tem maior reserva; o híbrido tem as duas defesas melhores, mas reserva menor que o mago. Escolher apenas ataque deixa uma defesa mais baixa. Erros passam a consumir mana, tornando M e a gestão das reações relevantes.

### Redistribuição inicial

`/redistribuir P I M` permite **uma única mudança** se o personagem ainda estiver no nível 1, sem vitórias, sem treinos ou XP de atributo, com apenas os três pontos iniciais e HP/mana completos, fora de encontro ativo. Também funciona para uma ficha antiga que satisfaça esses critérios sem ambiguidade.

Nome, grimório, história, inventário, vínculo e demais dados são preservados. A mana máxima/atual é ajustada pela diferença de M. Não há cura durante uma aventura, repetição da redistribuição ou perda de XP treinado. Personagens que já avançaram conservam os atributos e recebem as defesas derivadas automaticamente.

## Ataque, custo e reação

Primeiro são validados turno, ação disponível, alvo, alcance e recursos. Um comando inválido não consome dados, ação, mana ou Av.

Uma tentativa válida consome a ação, a mana da magia e o Av do ataque acelerado, mesmo se errar. Ataque físico alcança 2 m; magia, 20 m. Falhar não concede uma segunda ação no turno. `/fim` continua encerrando o turno.

O mestre publica a conta do ataque. Se um inimigo errar, não causa dano e não abre uma reação. Se acertar e o jogador tiver recursos para reagir, o ataque fica pendente antes de perder HP:

- `/reagir esquiva`: gasta Av D e a reação da rodada; rola outro d20 para o mesmo ataque e usa o **menor** dos dois. Só evita dano se o novo resultado errar a defesa. Não é uma esquiva garantida.
- `/reagir barreira`: gasta Av I, 100 mana e a reação; absorve 100 +100/P após um acerto.
- `/reagir aceitar`: recebe o golpe, aplicando Vigor e eventual defesa principal.

Os requisitos de velocidade de Av e o limite de uma reação por rodada continuam valendo. Vigor subtrai 100/V; a ação defender reduz pela metade o dano restante. Mana zero não incapacita: o personagem consciente mantém combate físico, defesa, movimento e itens permitidos. Barreiras e magias exigem o custo indicado.

Os inimigos também têm nível, bônus, defesas, Av e reserva de mana. Após um acerto do jogador, podem gastar uma reação automática: esquiva válida primeiro; na ausência dela, barreira compatível se houver recursos. Eles não esquivam de um ataque que já errou. A barreira dos NPCs consome mana e Av; a IA tática preserva uma reserva mínima em vez de gastar a última mana. Não há recursos defensivos infinitos.

Ataques acelerados mantêm seu efeito de impedir Av no próximo ataque do alvo, mas só quando acertam. O **Selo Arcano também faz teste mágico** e pode sofrer esquiva; uma barreira de absorção não neutraliza o selo, pois ele não causa dano. Mesmo errando, o selo gasta seus 250 de mana, a ação e a recarga pessoal. A resistência temporária do alvo só começa se o selo entrar.

## Balanceamento e compatibilidade

O planejador calcula dano esperado por chance de acerto, em vez de manter o HP que pressupunha acerto automático. No normal, D/I dos inimigos ficam uma unidade abaixo das medianas do grupo, com mínimo zero; no difícil usam as medianas. Força e Poder usam as medianas; o Vigor desses NPCs é zero nesta tabela. O nível do NPC é a mediana arredondada do grupo. HP e dano são fixados ao iniciar o encontro.

As metas são quatro rodadas de dano esperado no normal e seis no difícil; a duração real depende dos dados, defesas e escolhas. A pressão estimada é 10%/14% do HP do grupo por rodada, corrigida pela chance de acerto inimiga e pelo Vigor mediano. É calibração de geração de adversários, não aumento oculto durante a luta. NPCs dispõem de uma reserva de mana de aproximadamente 60% da mediana do grupo e alternam para ataque físico quando necessário.

Foram simulados 9.600 encontros em 96 cenários: grupos de 1, 2, 4 e 8; níveis 1,25,65,100; modelos físicos, mágicos e híbridos; normal/difícil. A estratégia simulada escolhe o ataque com melhor dano esperado e usa reações disponíveis. Os resultados estão em `nodered/tests/defense-balance-results.json`, ligados ao hash das regras. Eles não garantem equilíbrio para toda estratégia, composição mista ou encontro narrativo. Os pilotos reais ainda devem orientar ajustes.

Encontros já iniciados, sem o marcador `hit_system`, permanecem com a regra anterior até terminar. Não há reinício de HP, mana, Av, iniciativa ou ações. Novos encontros recebem `hit_system=defense-d20-v1`.

Os resultados ficam no snapshot do PostgreSQL: dado inicial, eventual segundo dado, bônus, defesa, total e dano, além do ataque pendente. As 200 rolagens mais recentes ficam no encontro; as respostas completas permanecem no outbox. Duplicar webhook ou consultar `/status` não repete a rolagem nem o custo. A visão SQL `character_combat_stats` expõe os valores derivados sem alterar as fichas antigas.
