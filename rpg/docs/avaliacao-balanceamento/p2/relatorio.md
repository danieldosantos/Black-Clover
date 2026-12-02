# P2 — equilíbrio por ação, mana e composição

**Referência: 13/11/2026. Avaliação concluída; nenhum percentual, personagem, encontro ou serviço de produção foi alterado.** A Evolution permaneceu ligada. Os contêineres de teste rodaram com rede desativada, fontes montadas somente para leitura e sem volumes de produção.

## Principais resultados

- **Vitória coletiva mascara dano ao iniciante:** no normal, NV1/20/50/100 venceu 100/100 vezes, mas o NV1 foi internado em 94/100. No difícil, a equipe venceu 99/100, com 100/100 internações do NV1.
- **Preparação ofensiva tem custo real:** no ensaio de 400 bruto e Vigor zero, dois ataques somaram cerca de 523 de dano esperado; Zetten + ataque, 328; afinidade de Fogo + ataque, 295. Isso inclui acertos e erros, sem ataque inimigo entre as ações.
- **Ativar tudo imediatamente não é uma política boa por padrão:** no difícil NV60, a base venceu 84%, Zetten 63%, afinidade 63%, Pele 78% e C01 78%. Diferenças próximas de dez pontos exigem mais amostras; estas são estratégias específicas, não um ranking universal.
- **Combinar pode falhar antes do ataque:** C01 foi interrompida em 38% das preparações no normal e 42% no difícil. O preparador já havia pago uma ação e 100 mana.
- **Equipamento e poção não têm ganho universal no gerador adaptativo:** na elite NV75, base venceu 61%, equipado 33%, poções 29% e completo 40%. O dano bruto inimigo médio subiu de 795 para 843 ao equipar o grupo; o gerador compensa parte da defesa reduzindo a chance estimada de acerto e aumentando o dano por golpe. Isso não prova que o equipamento seja ruim contra uma ameaça fixa.
- **HP atual cria incentivo mensurável:** NV20 difícil, começando com metade do HP, venceu 67% quando o inimigo foi dimensionado pelo HP reduzido, contra 19% com a ameaça congelada em HP completo. A parcela de dano médio passou de 312 para 156. A cura posterior pode explorar essa diferença, mas entrar ferido continua arriscado.

## Método e escopo

Foram executados **7,600 combates completos em 76 cenários**, 100 sementes por célula, e **48,000 ensaios controlados de ações**. Há também enumeração dos 20 resultados do d20 em dez condições defensivas, execução das dez afinidades e quatro verificações de interrupção. Números com vírgula nesta frase são separadores de milhar.

- As 76 células contêm 73 configurações distintas. Três repetem exatamente parâmetros e sementes (24/56, 28/59 e 71/75); não são 300 amostras independentes adicionais. Não houve combate censurado nesta execução.
- Motor real de regras; relógio fixo e personagens sintéticos. Sementes `20261113 + índice`, compartilhadas entre células. Estratégias diferentes consomem quantidades diferentes de sorteios: não é pareamento perfeito de cada ataque.
- Níveis 20, 60 e 100 em equipes de quatro, grupo misto 1/20/50/100, mentoria 1/100 e 20/50/50/50, elite com quatro NV75 e patente 16. Limite de 60 rodadas/3000 decisões; censura é publicada separadamente.
- Perfil ofensivo P/I/M, com protetor na quarta posição e recuperador na segunda quando indicado. Atributos selecionados em 3 no NV20–49 e 5 a partir do NV50, demais em zero; isso é uma premissa, não progressão automática. Magias aprendidas alternam escolhas de especialização. Habilidades avançadas são previamente aprendidas nos testes elegíveis; custo de treinamento/provas não foi simulado.
- Bot-base estima dano e mana, move legalmente, cura abaixo de 60% e protege abaixo de 50%. Reage com esquiva elegível, depois barreira, preservando mana. As políticas avançadas ativam a preparação na primeira oportunidade, mesmo quando isso não é ótimo; resultados avaliam essa política, não a melhor estratégia possível.
- Equipado: I02, I10 e I13, somente com nível permitido e equipados pelo módulo real. Poções: acrescenta P01 e P02 ao inventário, mas a política testada usa somente **P01**, abaixo de 50% de HP e respeitando uma poção por encontro. Completo: acrescenta Salamandra no primeiro personagem e prioriza E02 quando liberado, ao alcance e sem recarga. No NV20, o contrato não libera E02 e não produz bônus de combate. Não inclui Mergulho, outras entidades ou ressonância demoníaca; estes custos são discutidos como análise de regras, não como taxas simuladas.
- Elite usa o fechamento real da masmorra 3, com HP inimigo ×1,4, dano ×1,2 e chefe. Avalia o combate, sem exploração, rota segura, saque ou recuperação entre salas.
- Métricas individuais registram o menor HP observado após cada decisão e o estado clínico final. Não são rastreamento de cada subevento interno de uma ação composta. Vitória coletiva não implica que todos terminaram conscientes.
- Com 100 amostras, perto de 50% a incerteza aproximada de 95% é ±10 pontos percentuais. Zero ocorrências não prova impossibilidade; 100% não garante sucesso. Uma ordem fixa de jogadores e políticas de alvo limitam a generalização.

## 1. Valor de uma ação de preparação

Nos ensaios controlados, cada ataque mágico comum tem **400 bruto**, a defesa do alvo e o acerto continuam no motor. O alvo tem HP elevado para não cortar dano por sobre-execução, sem reações ou guarda. “Mitigação” é Vigor ×100. A comparação principal usa duas oportunidades de ação, sem ataques inimigos entre elas; Ki, Pele e defesa total sacrificam dano para proteger, benefício medido separadamente. A combinação soma as ações de **dois jogadores**, enquanto Zetten e afinidade usam duas ações do mesmo jogador. Não confundir duração cronológica com orçamento de ações.

| Estratégia | Mitigação | Dano médio | Mana gasta | Ações usadas | Acerto observado |
|---|---|---|---|---|---|
| dois_ataques | 0 | 522.8 | 200 | 2 | 65.3% |
| zetten | 0 | 327.5 | 200 | 2 | 65.5% |
| afinidade | 0 | 294.8 | 175 | 2 | 65.5% |
| combinacao | 0 | 419.2 | 200 | 2 | 65.5% |
| ki | 0 | 262.0 | 100 | 2 | 65.5% |
| pele | 0 | 262.0 | 200 | 2 | 65.5% |
| zona | 0 | 360.2 | 425 | 2 | 65.5% |
| defender | 0 | 262.0 | 100 | 2 | 65.5% |
| dois_ataques | 300 | 130.7 | 200 | 2 | 65.3% |
| zetten | 300 | 131.0 | 200 | 2 | 65.5% |
| afinidade | 300 | 98.2 | 175 | 2 | 65.5% |
| combinacao | 300 | 222.7 | 200 | 2 | 65.5% |
| ki | 300 | 65.5 | 100 | 2 | 65.5% |
| pele | 300 | 65.5 | 200 | 2 | 65.5% |
| zona | 300 | 163.8 | 425 | 2 | 65.5% |
| defender | 300 | 65.5 | 100 | 2 | 65.5% |
| dois_ataques | 600 | 0.0 | 200 | 2 | 65.3% |
| zetten | 600 | 0.0 | 200 | 2 | 65.5% |
| afinidade | 600 | 0.0 | 175 | 2 | 65.5% |
| combinacao | 600 | 26.2 | 200 | 2 | 65.5% |
| ki | 600 | 0.0 | 100 | 2 | 65.5% |
| pele | 600 | 0.0 | 200 | 2 | 65.5% |
| zona | 600 | 0.0 | 425 | 2 | 65.5% |
| defender | 600 | 0.0 | 100 | 2 | 65.5% |

**Sem erros e sem mitigação:** dois ataques produzem 800; Zetten + ataque, 500; Pressão mágica + ataque, 450; C01 com dois ataques-base de 400 produz 640. Zetten e dois ataques comuns gastam 200 mana no total. O ganho de concentração não recupera automaticamente a ação perdida.

Com mitigação plana M e acertos garantidos: dois ataques = `2 × max(400 − M, 0)`; Zetten = `max(500 − M, 0)`. Zetten empata em M=300 e supera o par entre M>300 e M<500. Pressão mágica empata em M=350; C01 em M=160. Acerto, proteções, alcance, alvo abatido e risco de interrupção mudam o valor prático. **Os ensaios não justificam aumentar bônus apenas para empatar dano bruto.**

Zona foi medida com preparação seguida de uma técnica concentrada aprendida, que tem custo/escala diferentes do ataque comum. Essa linha não isola o bônus de 10%: inclui a técnica. Para o mesmo golpe-base de 400, amplificação acrescentaria apenas 40 antes das reduções; a comparação correta deve contabilizar também o ataque ou técnica que caberia no turno de preparação.

### Turno sem ataque comum disponível

O alvo começa a 25 m e o movimento normal já foi gasto; no turno seguinte ele está a 6 m. É um cenário controlado de oportunidade, não movimentação automática do inimigo. O ataque comum a 20 m não poderia ser realizado na primeira oportunidade. C01 alcança 25 m desde o início.

| Estratégia | Dano médio, Vigor 0 | Mana | Ações gastas |
|---|---|---|---|
| dois_ataques | 262.0 | 100 | 1 |
| zetten | 327.5 | 200 | 2 |
| afinidade | 294.8 | 175 | 2 |
| combinacao | 419.2 | 200 | 2 |
| ki | 262.0 | 100 | 2 |
| pele | 262.0 | 200 | 2 |
| zona | 360.2 | 425 | 2 |
| defender | 262.0 | 100 | 2 |

Preparar pode aproveitar uma oportunidade em que atacar não seria possível. Se ainda houver movimento suficiente para alcançar o alvo, esta vantagem diminui; não apresentar a linha distante como justificativa universal para preparação.

### Outras combinações: orçamento e propósito

| Receita | Bruto com dois conjuradores de 400 | Mana / ações conjuntas | Distinção |
|---|---|---|---|
| C00 | 560 | 200 / 2 | Genérica, alcance 15 m |
| C01 | 640 | 200 / 2 | Fogo + Vento, alcance 25 m |
| C02 | 600 | 200 / 2 | Água + Raio, alcance 20 m, +1 acerto |
| C03 | Ward 250 em cada participante | 200 / 2 | Terra + Plantas, aliados a até 6 m; não acumula ward |

C00/C02/C03 são comparações analíticas do catálogo, não taxas de vitória simuladas nesta rodada. Em C03, cada proteção pode expirar no próximo turno do beneficiário antes de absorver um golpe; a ordem da iniciativa importa. Somar 500 de ward não equivale a garantir 500 HP preservados.

## 2. Defesa, duração e interrupção

| Recurso | Ação / mana | Duração e limite | Risco ou restrição |
|---|---|---|---|
| Ki | 1 / 0 | Até o próximo turno próprio; uma vez/encontro | +1 defesa, teto combinado +2 |
| Zetten | 1 / 100, mais o ataque | Próximo ataque comum, até antes do terceiro próximo turno próprio | Consome ao tentar, mesmo errando; não amplifica grimório/combinação |
| Pele | 1 / 100 | Quatro turnos próprios; uma vez/encontro | +1 defesa; ambiente suportável reduz bruto pela metade, extremo não |
| Zona | 1 / 200 + 100 em cada um dos dois turnos seguintes | Três turnos próprios; até 400 mana só para Zona | Uma escolha por turno; amplificação só técnica e alvo a até 10 m |
| Afinidade | 1 / 0–100 conforme perfil | Uma vez/encontro; duração varia | Bônus ofensivo expira ao fim da rodada seguinte |
| Combinação | 2 ações / 100 por participante | Aceite até rodada seguinte | Dano ao HP, deslocamento, prazo ou indisponibilidade interrompem |
| Defender | 1 / 0 | Até o próximo turno | Metade do dano após reduções; não aumenta o acerto |
| Mergulho | 1 / 150 + 50 + 50 | Três turnos próprios | E02 custa outros 250; sobe 150%→175%, ou 200% contra demoníaco elegível |

### Quatro ataques recebidos: enumeração exata do d20

Um ataque mágico de 400 por turno, quatro turnos, sem Vigor ou reações. Cada resultado do d20 é enumerado; a média de dano é exata para esta sequência. A proteção é ativada uma vez. Cobertura adicional 2 permanece fixada no cenário para isolar o teto; não representa um item de duração infinita disponível no jogo.

| Recurso | Cobertura extra | Dano médio total recebido | Taxa de acerto inimiga |
|---|---|---|---|
| nenhum | 0 | 880 | 55.0% |
| nenhum | 2 | 720 | 45.0% |
| defender | 0 | 770 | 55.0% |
| defender | 2 | 630 | 45.0% |
| ki | 0 | 860 | 53.8% |
| ki | 2 | 720 | 45.0% |
| pele | 0 | 800 | 50.0% |
| pele | 2 | 720 | 45.0% |
| zona | 0 | 820 | 51.2% |
| zona | 2 | 720 | 45.0% |

Ki ajuda por um turno, Pele por quatro; defender reduz mais o golpe que acertar durante seu único turno. Se o teto de cobertura já foi atingido, gastar ação/mana em +1 de defesa pode não produzir benefício. Zona-percepção exige sustentar e escolher o modo novamente. Proteção ambiental e mobilidade são utilidades adicionais, não incluídas nesta tabela de dano recebido.

Nos testes de interrupção, incapacitar o preparador elimina Ki/Zetten/Pele/Zona ativos conforme a limpeza de estado; os custos pagos permanecem. Um golpe de 1 HP no preparador da C01 cancela a concentração: 100 mana e uma ação do líder gastos, parceiro sem custo, dano combinado zero. Não confundir esse teste forçado com uma probabilidade de interrupção. As ocorrências naturais das combinações estão nos combates completos abaixo.

## 3. Dez afinidades: efeitos verificados

| Perfil | Mana efetiva no teste | Ação | Efeito / limite do catálogo |
|---|---|---|---|
| pressao | 75 | usada | +50 próximo mágico |
| escudo | 75 | usada | ward 100 em aliado |
| ocultacao | 75 | usada | +2, próxima jogada recebida, teto +2 |
| mobilidade | 50 | usada | até 6 m extras, custa ação |
| precisao | 75 | usada | +2 próximo ataque mágico |
| impacto | 75 | usada | +50 próximo físico |
| apoio | 75 | usada | +1 próximo ataque do aliado |
| deslocamento | 100 | usada | empurra até 3 m após acerto, não tira ação |
| dissipacao | 100 | usada | remove uma proteção temporária após acerto |
| reserva | -50 | usada | recupera até 50 mana, sem HP |

Estas dez verificações executam os comandos reais com resultado favorável controlado; não são dez campanhas de Monte Carlo. Perto do meio da escala do d20, +1 corresponde a 5 pontos percentuais de acerto e +2 a 10; nas bordas, o ganho pode ser menor. Apoiar um aliado de dano alto pode valer mais que atacar com um personagem fraco, mas o bônus afeta só uma jogada e expira. Escudo depende de chegar antes do golpe e antes do turno que remove o ward. Mobilidade, deslocamento e dissipação exigem objetivo espacial ou proteção relevante; dano zero não significa utilidade zero.

## 4. Combates completos: recursos e dificuldade

| Níveis | Dificuldade | Recursos | Vitória | Internações/participante | Rodadas | Acerto jogadores | Censuras |
|---|---|---|---|---|---|---|---|
| 20/20/20/20 | normal | base | 100.0% | 0.0% | 5.7 | 63.2% | 0 |
| 20/20/20/20 | normal | equipado | 100.0% | 2.0% | 5.5 | 69.1% | 0 |
| 20/20/20/20 | normal | pocoes | 100.0% | 3.0% | 5.8 | 69.0% | 0 |
| 20/20/20/20 | normal | completo | 100.0% | 3.0% | 5.8 | 69.0% | 0 |
| 20/20/20/20 | dificil | base | 73.0% | 40.5% | 10.7 | 58.8% | 0 |
| 20/20/20/20 | dificil | equipado | 69.0% | 44.0% | 10.3 | 64.1% | 0 |
| 20/20/20/20 | dificil | pocoes | 91.0% | 13.0% | 10.4 | 63.3% | 0 |
| 20/20/20/20 | dificil | completo | 91.0% | 13.0% | 10.4 | 63.3% | 0 |
| 60/60/60/60 | normal | base | 100.0% | 4.2% | 6.2 | 61.2% | 0 |
| 60/60/60/60 | normal | equipado | 100.0% | 2.5% | 6.0 | 67.1% | 0 |
| 60/60/60/60 | normal | pocoes | 100.0% | 4.0% | 6.2 | 67.2% | 0 |
| 60/60/60/60 | normal | completo | 100.0% | 4.5% | 6.5 | 66.3% | 0 |
| 60/60/60/60 | dificil | base | 84.0% | 39.8% | 10.9 | 56.3% | 0 |
| 60/60/60/60 | dificil | equipado | 96.0% | 10.5% | 10.1 | 61.3% | 0 |
| 60/60/60/60 | dificil | pocoes | 71.0% | 44.5% | 11.6 | 62.3% | 0 |
| 60/60/60/60 | dificil | completo | 71.0% | 43.8% | 11.9 | 63.1% | 0 |
| 100/100/100/100 | normal | base | 100.0% | 0.5% | 4.6 | 60.0% | 0 |
| 100/100/100/100 | normal | equipado | 100.0% | 0.2% | 4.9 | 63.5% | 0 |
| 100/100/100/100 | normal | pocoes | 100.0% | 0.5% | 5.1 | 63.2% | 0 |
| 100/100/100/100 | normal | completo | 100.0% | 1.0% | 5.2 | 63.5% | 0 |
| 100/100/100/100 | dificil | base | 86.0% | 40.2% | 10.0 | 53.6% | 0 |
| 100/100/100/100 | dificil | equipado | 95.0% | 19.2% | 8.1 | 60.3% | 0 |
| 100/100/100/100 | dificil | pocoes | 89.0% | 30.0% | 9.2 | 59.3% | 0 |
| 100/100/100/100 | dificil | completo | 87.0% | 31.5% | 9.7 | 58.4% | 0 |
| 75/75/75/75 | elite 3 | base | 61.0% | 49.0% | 12.2 | 54.3% | 0 |
| 75/75/75/75 | elite 3 | equipado | 33.0% | 72.8% | 12.0 | 59.5% | 0 |
| 75/75/75/75 | elite 3 | pocoes | 29.0% | 78.2% | 12.8 | 61.2% | 0 |
| 75/75/75/75 | elite 3 | completo | 40.0% | 67.8% | 13.6 | 60.7% | 0 |

Equipamentos são aplicados **antes** de gerar os inimigos adaptativos. Assim, parte do ganho ofensivo aumenta o orçamento de HP adversário; diferenças entre base/equipado não isolam um item contra o mesmo monstro. Poções e E02 alteram também a estratégia e o gasto de ações. “Completo” não significa que todos os recursos possíveis foram otimizados. Veja `usage` no JSON para confirmar o que efetivamente foi usado.

### Ativar habilidades na primeira oportunidade, NV60

| Modo | Política | Vitória | Internações/participante | Rodadas | Mana líquida do grupo |
|---|---|---|---|---|---|
| normal | base | 100.0% | 4.2% | 6.2 | 3551 |
| dificil | base | 84.0% | 39.8% | 10.9 | 5585 |
| normal | ki | 100.0% | 7.5% | 7.3 | 3694 |
| dificil | ki | 69.0% | 53.8% | 12.7 | 5712 |
| normal | zetten | 100.0% | 7.0% | 7.2 | 3953 |
| dificil | zetten | 63.0% | 58.5% | 12.9 | 6034 |
| normal | pele | 100.0% | 6.5% | 7.3 | 4019 |
| dificil | pele | 78.0% | 44.5% | 12.0 | 5991 |
| normal | zona | 100.0% | 7.3% | 7.4 | 5225 |
| dificil | zona | 69.0% | 56.5% | 12.8 | 7181 |
| normal | afinidade | 100.0% | 7.0% | 7.3 | 3980 |
| dificil | afinidade | 63.0% | 57.2% | 12.9 | 6068 |
| normal | combinacao | 100.0% | 5.2% | 6.5 | 3561 |
| dificil | combinacao | 78.0% | 42.0% | 11.2 | 5573 |

| Modo | Combinações preparadas por estado final |
|---|---|
| normal | {"executed": 62, "interrupted": 38} |
| dificil | {"interrupted": 42, "executed": 58} |

Essas frequências mostram o custo de combinar sob iniciativa e pressão reais. Preparações que não chegam à execução não devem ser removidas da amostra para melhorar artificialmente a eficiência. A IA dos bots não antecipa com perfeição golpes, cura ou distância.

## 5. Risco individual, faixas e mentoria

| Formação | Modo | Recuperador | Ameaça | Vitória coletiva | Internação por integrante, na ordem dos níveis | Menor HP médio por integrante |
|---|---|---|---|---|---|---|
| 1/20/50/100 | normal | sim | adaptativa | 100.0% | 94.0% / 37.0% / 0.0% / 0.0% | 1.1% / 34.7% / 92.4% / 100.0% |
| 1/20/50/100 | dificil | sim | adaptativa | 99.0% | 100.0% / 52.0% / 1.0% / 1.0% | 0.0% / 3.9% / 38.8% / 91.4% |
| 1/20/50/100 | normal | sim | adaptativa | 100.0% | 94.0% / 37.0% / 0.0% / 0.0% | 1.1% / 34.7% / 92.4% / 100.0% |
| 1/20/50/100 | normal | sim | fixa NV20 | 100.0% | 1.0% / 0.0% / 0.0% / 0.0% | 61.1% / 99.8% / 100.0% / 100.0% |
| 1/20/50/100 | normal | sim | fixa NV50 | 97.0% | 80.0% / 61.0% / 27.0% / 4.0% | 0.7% / 8.6% / 42.9% / 88.2% |
| 1/20/50/100 | dificil | sim | adaptativa | 99.0% | 100.0% / 52.0% / 1.0% / 1.0% | 0.0% / 3.9% / 38.8% / 91.4% |
| 1/20/50/100 | dificil | sim | fixa NV20 | 100.0% | 0.0% / 12.0% / 0.0% / 0.0% | 20.6% / 68.6% / 99.8% / 100.0% |
| 1/20/50/100 | dificil | sim | fixa NV50 | 25.0% | 100.0% / 98.0% / 95.0% / 75.0% | 0.0% / 0.0% / 1.9% / 14.1% |
| 1/100 | normal | sim | adaptativa | 100.0% | 63.0% / 0.0% | 5.9% / 97.2% |
| 1/100 | normal | sim | fixa NV20 | 100.0% | 0.0% / 0.0% | 91.2% / 100.0% |
| 1/100 | normal | sim | fixa NV50 | 100.0% | 55.0% / 0.0% | 8.6% / 91.7% |
| 1/100 | dificil | sim | adaptativa | 100.0% | 100.0% / 0.0% | 0.0% / 76.5% |
| 1/100 | dificil | sim | fixa NV20 | 100.0% | 15.0% / 0.0% | 46.6% / 99.8% |
| 1/100 | dificil | sim | fixa NV50 | 99.0% | 100.0% / 1.0% | 0.0% / 65.1% |
| 20/50/50/50 | normal | sim | adaptativa | 100.0% | 49.0% / 0.0% / 0.0% / 0.0% | 16.4% / 86.7% / 100.0% / 100.0% |
| 20/50/50/50 | normal | sim | fixa NV20 | 100.0% | 0.0% / 0.0% / 0.0% / 0.0% | 78.9% / 100.0% / 100.0% / 100.0% |
| 20/50/50/50 | normal | sim | fixa NV50 | 100.0% | 60.0% / 2.0% / 2.0% / 1.0% | 4.2% / 50.2% / 85.8% / 97.7% |
| 20/50/50/50 | dificil | sim | adaptativa | 95.0% | 59.0% / 9.0% / 8.0% / 5.0% | 1.5% / 33.9% / 75.7% / 92.2% |
| 20/50/50/50 | dificil | sim | fixa NV20 | 100.0% | 12.0% / 0.0% / 0.0% / 0.0% | 58.3% / 99.5% / 100.0% / 100.0% |
| 20/50/50/50 | dificil | sim | fixa NV50 | 21.0% | 99.0% / 86.0% / 86.0% / 80.0% | 0.1% / 2.0% / 8.1% / 17.7% |
| 20/50/50/50 | dificil | não | adaptativa | 97.0% | 100.0% / 6.0% / 4.0% / 3.0% | 0.0% / 38.9% / 81.2% / 95.9% |
| 20/50/50/50 | dificil | sim | adaptativa | 95.0% | 59.0% / 9.0% / 8.0% / 5.0% | 1.5% / 33.9% / 75.7% / 92.2% |

Patamar fixo é um **contrafactual offline**: os inimigos são gerados a partir de uma formação de referência NV20 ou NV50, com mesmo número de integrantes, e enfrentam a formação real. Não há opção nova publicada de dificuldade fixa. Isso permite observar a diferença entre anunciar uma ameaça por faixa e reajustá-la ao poder da equipe.

“Mentoria” aqui é a composição veterano + iniciante; não é o comando `/mentoria`, cujo bônus de investigação não reduz dano em combate. O iniciante ocupa a primeira posição nos cenários heterogêneos; empates na escolha de alvo e iniciativa podem afetar sua exposição. As tabelas não provam que trocar a ordem tornaria a formação segura. Para publicar encontros de mentoria, falta definir proteção/objetivos próprios e validar ordens e posições variadas. Aumentar a chance de vitória do veterano não resolve sozinho a segurança do aprendiz.

Uma ameaça fixa baixa também fica fácil para veteranos; os ensaios não avaliam recompensas, farm ou progresso. Um eventual modo de mentoria precisa separar a segurança do aprendiz da remuneração e progressão do mentor.

Faixas próximas devem ser a referência de comparação; distância de níveis sozinha não descreve equipamentos, treinamento e recursos. O diagnóstico `/risco` existente é útil, mas não transforma uma ameaça alta em segura e não dá consentimento para aceitar dano.

## 6. Incentivo ligado ao HP atual

| Níveis | Modo | HP inicial / geração | Dano bruto inimigo médio | Vitória | Internações/participante |
|---|---|---|---|---|---|
| 20/20/20/20 | normal | atual | 112.0 | 100.0% | 0.0% |
| 20/20/20/20 | normal | fixado | 223.0 | 95.0% | 16.8% |
| 20/20/20/20 | dificil | atual | 156.0 | 67.0% | 45.0% |
| 20/20/20/20 | dificil | fixado | 312.0 | 19.0% | 86.5% |
| 1/20/50/100 | normal | atual | 169.0 | 100.0% | 27.3% |
| 1/20/50/100 | normal | fixado | 337.7 | 86.0% | 57.0% |
| 1/20/50/100 | dificil | atual | 236.8 | 96.0% | 37.0% |
| 1/20/50/100 | dificil | fixado | 472.7 | 47.0% | 76.8% |

`atual`: todos entram com 50% de HP e os inimigos são gerados a partir desse HP. `fixado`: os mesmos personagens entram com 50%, mas os inimigos foram gerados com HP completo. A primeira reduz a parcela de pressão calculada sobre HP, embora não necessariamente na mesma proporção após Vigor, acerto e bestiário. Ambos respeitam o bloqueio de entrada a 35% ou menos.

O código calcula a pressão bruta usando a soma do HP atual, dividida pelo tamanho da equipe e pela chance estimada de acerto; a mitigação mediana é adicionada depois. Isso cria um incentivo potencial a entrar ferido e curar após congelar a ameaça. Não significa que entrar ferido seja sempre vantajoso: há risco de cair antes da cura, custo de ação e limites de cura. A política já inclui cura reativa, mas não procura a exploração ótima desse incentivo.

Proposta para próximo experimento: congelar a ameaça por faixa e HP máximo/referência, explicitar a dificuldade antes de entrar e testar a recuperação entre cenas. **Não foi substituído HP atual por máximo em produção:** fazer isso sem recalibrar poderia elevar o dano recebido por equipes já feridas.

## 7. Decisões e efeitos desta entrega

- **Sem alteração mecânica.** Nenhum dano, custo, percentual, dificuldade, formação real ou instância da Evolution foi modificado. Esta etapa entrega evidência e critérios para decidir mudanças.
- Prioridade de revisão: custo de ação das preparações ofensivas e identidade tática dos seus usos; não corrigir apenas o multiplicador de Zetten ou o +50 da afinidade.
- Comparar política reativa (preparar apenas quando não há ataque útil) com a ativação imediata antes de escolher novos valores. Incluir rotas, alvos protegidos, prazo e impacto de abater um inimigo antes de ele agir.
- Dificuldade deve ser avaliada por composição, internação individual e recursos; não utilizar a média de vitórias como único alvo. Elite exige simulações próprias de exploração e desgaste entre salas antes de mudança publicada.
- Mentoria precisa garantir participação do iniciante sem converter ausência ou fragilidade em ação automática. Patamar fixo é promissor para comunicar risco, mas esta avaliação não implementa proteção especial.
- Novos percentuais permanecem propostas. Para implementar, exigir comparação antes/depois com as mesmas sementes, critérios explícitos de risco individual e compatibilidade com encontros já congelados.

## Dados e reprodução

- [Resultados completos, premissas por célula e hashes](resultados.json).
- [Reprodução](../reproducao.md#etapa-p2--ação-mana-e-composição).
- Instrumento: `rpg/nodered/tools/evaluate_p2.js`; testes: `tests/p2-evaluation.test.js`.
- Relatório gerado por `rpg/nodered/tools/build_p2_report.py`. O relatório anterior de novembro permanece histórico; não misturar suas amostras com estas.
