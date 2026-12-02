# Avaliação de balanceamento, progressão e economia

> **Atualização P2 — 13/11/2026:** [avaliação por ação, mana e composição](p2/relatorio.md), com 7.600 combates offline, 48.000 ensaios controlados e risco individual. Nenhuma regra ou serviço de produção foi alterado. Os números abaixo continuam sendo o histórico de 08/11/2026.

**Estado: avaliação histórica concluída. Em 10/11/2026 foram implementadas as correções de mapa, recibos de recompensa e triagem de risco individual. As demais propostas seguem pendentes.** [Detalhes da entrega](../ajustes-balanceamento.md). Regras e saldos da campanha foram preservados. Referência: 08/11/2026.

## Escopo e conclusão

Foram executados **16.280 combates/duelos sintéticos em 356 cenários**, além de projeções de progressão, treino, disponibilidade e economia. Há também uma reprodução adicional do problema de posição dos NPCs. As simulações usam o motor atual e sementes fixas; não representam resultados garantidos para jogadores humanos.

A amostra real consultada contém **1 personagem, 1 quest concluída e 0 duelos**. Ela é insuficiente para calibrar probabilidades de vitória ou retenção. Nenhum personagem, saldo ou resultado de teste foi criado na campanha real.

Os principais riscos são a proteção dos integrantes mais fracos de grupos heterogêneos, as diferenças de dificuldade conforme composição, o Elo inicial em duelos desnivelados e a dependência da progressão em relação às promoções. A contabilidade preservou valores, mas há emissão automática para obrigações do Tesouro e uma classificação de receita a corrigir.

## Método e limites

| Ensaio | Cenários | Amostras por cenário | Total |
|---|---|---|---|
| Aventura com bestiário | 304 | 40 | 12160 |
| Arena | 24 | 100 | 2400 |
| Masmorra 3 | 18 | 40 | 720 |
| Grupos heterogêneos detalhados | 10 | 100 | 1000 |

- Aventureiros nos níveis 1, 20, 50 e 100; grupos de 1, 4 e 8. Masmorra 3 usa NV71/NV100 e patente 16, pelo módulo real de fechamento do portal.
- Sem equipamentos, consumíveis, espíritos ou benefícios conjugais. São referências de combate sem esses recursos, não um retrato de capitães plenamente equipados.
- Cinco escolas com P/I/M e uma referência física F/D/V. Grupos homogêneos de uma escola são ensaios artificiais; não estabelecem um ranking universal de especializações.
- Sem treino: os três atributos escolhidos continuam em 1. Referência: eles ficam em 1 antes do NV20, 3 no NV20–49 e 5 a partir do NV50; os outros permanecem em zero. Testes adicionais colocam os seis atributos em 5. Essas distribuições são premissas, não aumentos automáticos por nível.
- Cada marco aprende uma técnica principal, alternando a primeira/segunda opção; créditos disponíveis são considerados aplicados ao projétil.
- Bot de PvE prioriza dano esperado, cura abaixo de 60% de HP e proteção abaixo de 50%. Reage com esquiva elegível, depois barreira sem gastar a última mana. Evita zerar mana ao atacar. Não usa toda a criatividade ou todas as táticas humanas.
- Arena usa ataques comuns e técnicas concentradas aprendidas, com movimento e reações legais; sem cura.
- Todos iniciam com HP/mana completos. Não há perdas acumuladas entre combates independentes. O limite diagnóstico é 60 rodadas; casos sem desfecho seriam separados como censurados.
- Normal/difícil correspondem ao núcleo de combate das masmorras 1/2, mas não incluem exploração nem o benefício da rota segura. A masmorra 3 foi avaliada separadamente.
- As duas distribuições de atributos coincidem no NV1 e usam sementes independentes: pequenas diferenças ali são variação amostral, não efeito de treino.
- Quarenta amostras por célula servem à triagem; perto de 50% a margem amostral aproximada de 95% é ±15 pontos percentuais. Zero vitórias não prova impossibilidade e 100% não garante sucesso.
- Nenhuma morte foi observada nos cenários medidos; isso não elimina a regra ou o risco de dano fatal em outras condições.

## 1. Combate com bestiário

Resultados abaixo usam a distribuição de referência e agregam seis perfis e três tamanhos de grupo: 720 combates por linha. A média não substitui os resultados individuais do CSV.

| Nível | Modo | Vitórias | Faixa entre células | Rodadas médias | Internações/participante | HP restante | Mana restante |
|---|---|---|---|---|---|---|---|
| 1 | normal | 98,9% | 95,0%–100,0% | 6.1 | 5,5% | 68,9% | 54,2% |
| 1 | dificil | 32,9% | 0,0%–82,5% | 9.0 | 71,4% | 18,0% | 38,4% |
| 20 | normal | 99,0% | 90,0%–100,0% | 6.4 | 5,0% | 75,6% | 59,8% |
| 20 | dificil | 51,1% | 2,5%–95,0% | 10.5 | 59,3% | 28,1% | 45,7% |
| 50 | normal | 97,9% | 80,0%–100,0% | 7.9 | 7,0% | 73,6% | 64,2% |
| 50 | dificil | 53,5% | 0,0%–100,0% | 11.2 | 55,6% | 34,4% | 54,8% |
| 100 | normal | 99,7% | 95,0%–100,0% | 5.9 | 2,7% | 81,4% | 78,7% |
| 100 | dificil | 76,7% | 0,0%–100,0% | 9.2 | 30,3% | 40,0% | 68,9% |

**Leitura:** o normal foi permissivo para a política testada. O difícil apresentou grande dispersão entre composições, tamanhos e níveis. Vitória do grupo pode coexistir com internação; portanto, taxa de vitória isolada não mede segurança nem qualidade do desafio. Consulte `combate.csv` para acertos, recursos e picos por composição.

Casos censurados: **0**. As estatísticas contam tentativas e acertos finais após reações; dano é HP perdido, sem inflar excesso.

### Masmorra de nível 3

Sem equipamento ou espíritos, a preparação exigida no anúncio precisa ser mais explícita. Resultados de grupos físicos e de equipes mistas mostraram riscos elevados, sobretudo no requisito mínimo. “Equipe mista” neste ensaio alterna escolas; não é uma composição otimizada por jogadores.

| Nível | Grupo | Vitórias: Destruição | Vitórias: físico | Vitórias: misto | Internações: misto |
|---|---|---|---|---|---|
| 71 | 1 | 90,0% | 27,5% | 80,0% | 20,0% |
| 71 | 4 | 37,5% | 2,5% | 7,5% | 96,9% |
| 71 | 8 | 40,0% | 0,0% | 2,5% | 99,1% |
| 100 | 1 | 87,5% | 40,0% | 80,0% | 20,0% |
| 100 | 4 | 97,5% | 22,5% | 75,0% | 29,4% |
| 100 | 8 | 97,5% | 7,5% | 20,0% | 87,5% |

**Proposta:** repetir a calibração com equipamentos recomendados e diferentes políticas de suporte antes de alterar os multiplicadores. Informar a preparação esperada no portal; não usar somente nível/patente como indicação de segurança.

## 2. Grupos com níveis diferentes

Os ensaios detalhados separam o participante de menor nível dos demais. As linhas abaixo são do modo normal, com a distribuição de referência.

| Níveis do grupo | Vitória do grupo | Internação do primeiro | Internação do último |
|---|---|---|---|
| 1, 20, 20, 20 | 100,0% | 93,0% | 0,0% |
| 20, 50, 50, 50 | 100,0% | 48,0% | 0,0% |
| 1, 20, 50, 100 | 100,0% | 87,0% | 0,0% |
| 1, 100 | 100,0% | 94,0% | 0,0% |

**Problema:** o orçamento considera a capacidade do grupo, mas vitória coletiva não protege o integrante com poucos HP e defesas. O catálogo selecionado pela faixa do menor nível também não garante dano seguro para ele.

**Proposta:** medir risco por personagem na preparação do encontro; emitir aviso de formação desigual e oferecer faixas de nível ou encontros de mentoria com regras próprias. Critérios de contribuição precisam reconhecer cura, proteção e objetivos, além de dano, para evitar premiar apenas presença ou apenas ataque.

## 3. Posição dos inimigos

O caso foi reproduzido com semente **21211108**: físico NV20, atributos de referência, difícil, solo. O inimigo atingiu **34 m**, enquanto o jogador é limitado a −30/+30 m.

**Proposta técnica prioritária:** aplicar o mesmo limite de mapa ao deslocamento do inimigo e validar recuo, aproximação, empurrão e preparo nas bordas. Acrescentar um teste que comprove respeito aos limites; a reprodução atual é um diagnóstico, não uma regra a preservar.

## 4. Arena e classificação

Duelos abaixo usam Destruição em ambos os lados, sem equipamentos, e Elo inicial igual. São 100 amostras por linha.

| Nível A | Nível B | Vitórias A | Vitórias B | Sem desfecho | Ganho médio do vencedor |
|---|---|---|---|---|---|
| 1 | 1 | 45 | 55 | 0 | +16 |
| 20 | 20 | 54 | 46 | 0 | +16 |
| 50 | 50 | 47 | 53 | 0 | +16 |
| 100 | 100 | 46 | 54 | 0 | +16 |
| 1 | 20 | 0 | 100 | 0 | +16 |
| 20 | 50 | 0 | 100 | 0 | +16 |
| 50 | 100 | 9 | 91 | 0 | +16 |
| 1 | 100 | 0 | 100 | 0 | +16 |

Mortes na Arena: **0**. A regra não letal foi preservada. A taxa de 25 ouros e a restrição de uma pontuação por dupla/dia não corrigem desigualdade de poder entre jogadores com o mesmo Elo inicial.

**Propostas:** separar duelo casual de duelo ranqueado; avaliar faixas de poder para os ranqueados e uma classificação provisória por número mínimo de partidas. Exibir nível, treino e preparação junto ao Elo. Manter a cobrança no aceite e a transferência ao Tesouro já auditadas. Não recalcular o histórico existente sem uma decisão explícita sobre migração.

## 5. Progressão do personagem e dependência administrativa

A soma exata para chegar do NV1 ao NV100 é **14.850 XP de missão**. Encontros livres concedem 1 XP; os contratos diários aumentam a recompensa por faixa e podem exigir patente e grupo. Por isso, extrapolar apenas 1 XP por combate produz uma estimativa inadequada da rota por contratos.

As projeções abaixo assumem vitórias, recursos recuperados entre atividades e, quando indicado, validação administrativa imediata de provas realmente elegíveis. Não incluem internações, derrotas, dias ausentes, masmorras ou festivais. Diárias respeitam um mesmo contrato por esquadrão/dia e duas vitórias premiadas por jogador/dia. Na política com únicos, o orçamento voluntário é de até duas atividades totais por dia.

| Rotina | Dias até NV5 | Dias até NV20 | Dias até NV50 | Dias até NV100 |
|---|---|---|---|---|
| 1 livre/dia | 30 | 570 | 3.675 | 14.850 |
| 2 livres/dia | 15 | 285 | 1.838 | 7.425 |
| Diárias solo, sem promoções | 30 | 210 | 1.245 | 4.970 |
| Diárias solo, com promoções | 30 | 112 | 226 | 575 |
| Diárias em 4, com promoções | 30 | 112 | 218 | 379 |
| Únicos + diárias em 4 | 23 | 104 | 211 | 372 |
| Diárias solo + 1 livre/dia | 15 | 83 | 194 | 532 |

**Leitura:** na rotina diária simples há somente R01 antes do NV5. Promoções e disponibilidade de companheiros abrem contratos melhores; aprovação demorada pode se tornar um gargalo. Encontros livres não possuem o teto de recompensas das diárias, embora dependam de início pelo administrador. Não se deve confundir isso com acesso ilimitado por iniciativa do jogador.

**Propostas:** definir a duração desejada da campanha em meses; preparar um SLA para avaliações administrativas; acompanhar metas de XP por faixa e contribuição das diferentes atividades. Somente depois comparar ajustes de XP ou limites de recompensas em novos cenários.

### Masmorras e festivais na oferta de XP

A chance automática é por tentativa, não por jogador: duas tentativas/dia ×25% resultam em 0,5 portal esperado/dia quando o sistema estiver livre. A conta de nível 3 nos NV71/100 pressupõe também patente 16. Um portal ativo pode suprimir novas aberturas; a conta abaixo é um teto de oportunidade que ignora essa ocupação. Também pressupõe inscrição em todos os portais elegíveis e vitória em todos, não uma renda garantida.

| Nível | XP esperado/dia: teto dos portais automáticos |
|---|---|
| 1 | 1.73 |
| 20 | 5.45 |
| 50 | 13.62 |
| 71 | 20.28 |
| 100 | 28.25 |

O catálogo de festivais soma **39 XP** nas atividades das 13 edições anuais, caso o personagem cumpra todos os requisitos e vença todas. Edições administrativas extras alteram essa oferta. Esses números não foram somados às projeções de diárias.

## 6. Atributos, mana e tempo de preparação

| Alvo de treino | Sessões de 1h | Dias mínimos com 2/dia | Horas de bloqueio somadas |
|---|---|---|---|
| P | 55 | 28 | 55 |
| F | 58 | 29 | 58 |
| todos | 339 | 170 | 339 |

P começa em 1 no exemplo; F começa em 0. Não é necessário ficar conectado durante cada hora: o prazo é persistido e o jogador fica bloqueado para outras atividades do RPG. O custo é de agenda e indisponibilidade, não de digitação contínua.

O motor permite chegar aos seis atributos em 5 independentemente do nível do personagem. Com rotina perfeita, isso acontece em 170 dias, antes do NV100 nas projeções por contratos. Há risco de convergência dos atributos entre personagens, embora especializações continuem diferentes.

| Nível do mago de referência | HP | Mana | Dano mágico comum | Dano físico com F=0 | Custo mágico | Casts comuns sem zerar mana |
|---|---|---|---|---|---|---|
| 1 | 750 | 950 | 300 | 150 | 100 | 9 |
| 20 | 1225 | 1550 | 850 | 450 | 100 | 15 |
| 50 | 1975 | 2550 | 1775 | 1150 | 100 | 25 |
| 100 | 3225 | 3950 | 2975 | 2300 | 100 | 39 |

| Nível | P da referência | G03: proteção | Mana G03 | G18: cura | Mana G18 |
|---|---|---|---|---|---|
| 1 | 1 | 200 | 100 | 150 | 125 |
| 20 | 3 | 400 | 100 | 250 | 125 |
| 50 | 5 | 600 | 100 | 350 | 125 |
| 100 | 5 | 600 | 100 | 350 | 125 |

Esses efeitos são medidos executando as técnicas iniciais no motor, não representam o máximo de técnicas avançadas. Vigor reduz 100 por ponto: V1 reduz 100, V3 reduz 300, V5 reduz 500. A redução fixa pesa muito nos ataques iniciais e proporcionalmente menos nos golpes dos níveis altos. A cura também tem limite por conjurador e não funciona sobre um personagem já incapacitado ou internado.

**Propostas:** avaliar orçamento de atributos ou escolhas de especialização de treino para preservar identidade; comparar o crescimento do dano geral com o peso de F/P e o custo relativo de mana. Não aumentar custos isoladamente: testar duração, ataques básicos, cura e esgotamento em conjunto.

### Efeito dos períodos de enfermaria

Este ensaio separado não estima a incidência real de ferimentos. Assume 1.000 jogadores sintéticos, duas oportunidades fixas/dia, 90 dias e uma probabilidade estipulada de internação após cada participação. Ele mostra o efeito do prazo sobre a disponibilidade.

| Risco hipotético por participação | Prazo | Oportunidades aproveitadas |
|---|---|---|
| 0,0% | 24h | 100,0% |
| 0,0% | 48h | 100,0% |
| 5,0% | 24h | 95,2% |
| 5,0% | 48h | 86,9% |
| 15,0% | 24h | 87,0% |
| 15,0% | 48h | 69,3% |
| 30,0% | 24h | 77,0% |
| 30,0% | 48h | 53,0% |

**Proposta:** conservar os prazos definidos pelo administrador e melhorar a prevenção: aviso de risco, formação adequada e alternativas de missão compatíveis com a preparação. A política de bloqueio deve ser considerada ao escolher a frequência de eventos.

## 7. Economia em 30 e 90 dias

Os ensaios usam oito personagens por cenário, carteira e Tesouro iniciais zero, cargos/patentes fixos. Ativos vencem uma R01 por dia. A hierarquia mistura Aprendiz, Júnior, Intermediário, Sênior, Grande Cavaleiro, vice, capitão e Rei Mago, com cargos devidamente registrados. Não se trata de uma previsão da composição real da comunidade.

Compras programadas: uma I02 por personagem no dia 3 e uma P01 semanal; revenda de uma P01 quinzenal. Há presente de 100 ouros semanal, uma troca por 100 no dia 14 e entrada semanal na Arena seguida de desistência. Operações exigem saldo e inventário. Nenhuma luta de Arena gera prêmio.

O trigger e o extrato reais de economia são executados em PostgreSQL descartável. Projeções complementares são desabilitadas nesse banco para isolar a contabilidade. Os dias são do modelo; timestamps do ledger representam a execução do ensaio e não devem ser usados como histórico temporal da campanha.

| Cenário | Dias | Ouro emitido | Nas carteiras | No Tesouro | Retirado | Diferença |
|---|---|---|---|---|---|---|
| aprendizes_inativos | 30 | 2.400 | 2.400 | 0 | 0 | 0 |
| aprendizes_inativos | 90 | 7.200 | 7.200 | 0 | 0 | 0 |
| aprendizes_ativos | 30 | 6.740 | 6.670 | 70 | 0 | 0 |
| aprendizes_ativos | 90 | 20.830 | 20.830 | 0 | 0 | 0 |
| hierarquia_ativa | 30 | 35.680 | 35.680 | 0 | 0 | 0 |
| hierarquia_ativa | 90 | 107.860 | 107.860 | 0 | 0 | 0 |

**857 verificações de conservação passaram.** Em cada transição, emissão = carteiras + Tesouro + ouro retirado. Os snapshots do extrato também deram diferença zero.

### Destino das moedas no cenário ativo de aprendizes — 90 dias

| Movimentação | Ouros |
|---|---|
| adventure_reward | 18.000 |
| arena_fee | 300 |
| gift_tax | 60 |
| market_purchase | 5.200 |
| market_sale | 1.200 |
| player_transfer | 1.230 |
| salary | 7.200 |
| trade_tax | 10 |
| treasury_issuance | 2.830 |

As linhas são movimentos, não parcelas independentes para somar como nova riqueza: a mesma moeda pode ir ao Tesouro e voltar como salário ou revenda. Compras, impostos e taxa da Arena transferem ouro; não o destroem. Salários e recompras usam saldo do Tesouro e emitem a diferença quando ele é insuficiente. Recompensas de missão também introduzem ouro. A emissão é registrada, o que é um ponto positivo de rastreabilidade.

**Risco a acompanhar:** crescimento da oferta monetária e acúmulo em personagens inativos. Isto não demonstra inflação de preços: o catálogo tem preços definidos e a simulação não modela demanda ou negociação de preços.

**Propostas:** painel de emissão líquida por período e origem, previsão de cobertura de salários, distribuição dos saldos e tempo para comprar itens por patente. Definir uma política de emissão e usos do Tesouro antes de aumentar recompensas. Manter os salários combinados até uma decisão sobre eventual revisão.

### Classificação da recompensa livre

Uma vitória livre normal creditou **25 ouros**, mas o ledger registrou **`adjustment`**. O valor foi conservado; o problema é a categoria. O reconciliador usa mudança em XP de atributo ou méritos como indício de recompensa, enquanto o encontro livre altera XP de missão.

**Proposta técnica:** registrar um recibo explícito de recompensa com tipo e ID da atividade, mantendo a mesma transferência e a deduplicação. Não reclassificar ajustes antigos automaticamente sem evidência suficiente.

## Ordem recomendada dos ajustes

| Ordem | Ação proposta | Efeito esperado | Validação antes de publicar |
|---|---|---|---|
| 1 | Corrigir limite de posição dos NPCs e recibo de recompensa livre | Regras de mapa simétricas e extrato corretamente classificado | Reprodução por semente, bordas e teste do ledger sem mudar valores |
| 2 | Adicionar avaliação de risco por participante e política de duelos ranqueados | Reduzir vitórias coletivas com sacrifício do iniciante e transferências previsíveis de Elo | Repetir grupos heterogêneos e partidas por faixa |
| 3 | Calibrar difícil e masmorra 3 com preparação explicitada | Curva mais consistente entre composições | Repetir cenários com equipamento e políticas alternativas |
| 4 | Escolher metas de duração e organizar avaliações de patente | Progressão previsível sem gargalo administrativo | Refazer projeções de XP, ausências e internações |
| 5 | Avaliar identidade dos atributos e custo relativo de mana | Preservar decisões de construção do personagem | Simulações de mana, suporte, dano e custos por faixa |
| 6 | Definir política econômica e indicadores de emissão | Renda e Tesouro sustentáveis para o tamanho da comunidade | Repetir 30/90 dias com novas premissas e diferença zero |

A lista acima registra as propostas da avaliação original. A correção de mapa, os recibos e o aviso de risco individual foram entregues em 10/11/2026; as demais ações seguem propostas. A avaliação original não modifica salários, XP, preços, danos, probabilidades, personagens ou encontros publicados.

## Critérios de dificuldade para o próximo piloto

Como proposta de referência, avaliar equipes da faixa recomendada com a preparação anunciada: normal com alta chance de sucesso e pressão de recursos; difícil com risco perceptível e alternativas táticas; masmorra 3 como desafio de elite com preparação explícita. Acompanhamento deve registrar vitória, internação por jogador, recursos restantes, duração e objetivos.

Faixas quantitativas candidatas para discutir: normal 80–95% de vitórias e até 10% de internação por participante; difícil 60–80% e até 25%; elite 40–65% de sucesso de equipes preparadas. São metas propostas para novos ensaios, não alterações ou garantias. Também não se deve forçar resultados ajustando inimigos durante a luta.

Primeiro repetir estratégias alternativas e testar com pequenos grupos reais. As sugestões de balanceamento devem ser aprovadas como regras da campanha e versionadas antes de alterar encontros novos. Encontros ativos preservam seu registro.

## Dados e reprodução

- [Combate por cenário](combate.csv) e [JSON completo](combate.json).
- [Arena](arena.json), [masmorras 3](masmorras3.json), [casos-limite e reprodução](casos-limite.json).
- [Progressão, treino e disponibilidade](progressao.json).
- [Economia e categorias](economia.json).
- [Observação agregada da campanha](observacoes.json), sem nomes ou identificadores de jogadores.
- [Manifesto de fontes](manifesto.json).
- [Como executar os ensaios](reproducao.md).
