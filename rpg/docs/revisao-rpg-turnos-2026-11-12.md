# Revisão do projeto como RPG por turnos — 12/11/2026

## Parecer

O projeto tem uma base consistente para uma campanha persistente por WhatsApp: regras verificáveis, registros duráveis, evolução, conteúdo social e administração. O maior problema atual não é falta de sistemas. É transformar todos esses sistemas em partidas fluidas, escolhas que compensam e desafios justos.

A prioridade recomendada é estabilizar a operação, reduzir esperas, recalibrar o custo de ação das habilidades e testar uma campanha curta. Expandir indiscriminadamente monstros e poderes antes disso tende a aumentar a manutenção e a confusão.

## Método e alcance

Revisão transversal do motor JavaScript, catálogo, narrativa, módulos de combate/progressão, documentação, geradores, dashboard, persistência e incidentes operacionais desta sessão. Conferi os relatórios históricos e as correções posteriores, sem tratar propostas como funcionalidades entregues.

Executei 15 conjuntos de testes isolados, todos aprovados: rules, tactics, objectives, arena, arena-ranking, mana-control, ki-control, combinations, official-npcs, enemy-dialogue, specializations, timed-training, message-layout, dashboard e http-isolation. Não executei nova campanha estatística de balanceamento, teste de carga, auditoria completa de segurança ou estudo com jogadores. Nenhuma regra, configuração ou saldo foi alterado nesta revisão; este arquivo é a entrega documental.

O relatório de 08/11 contém 16.280 combates/duelos sintéticos, mas representa uma versão anterior. Seus percentuais não certificam o equilíbrio de Ki, novos monstros e demais adições posteriores. A amostra real pequena descrita naquele relatório também é histórica, não uma contagem atual.

## Inventário e avaliação das entregas

| Área | Entrega conferida | Ponto positivo | Limitação principal |
|---|---|---|---|
| Personagens | Ficha, criação, magia, história, inventário | Identidade e recursos persistem | Muitas decisões e comandos antes da primeira partida |
| Combate | Iniciativa, d20, ação, movimento, defesa, reação | Resultado verificável; custos claros | Reações e turnos podem interromper a sessão indefinidamente |
| Mapa | Coordenadas entre −30 e +30 m | Alcance importa; limites dos NPCs corrigidos | Sem mapa 2D, altura, obstáculos físicos ou linha de visão |
| Especializações | 5 escolas, 91 técnicas no catálogo | Escolhas por marco e papel de suporte | Permanência pode punir escolhas mal compreendidas por iniciantes |
| Atributos mágicos | 10 perfis de afinidade | Tema participa da tática com limites | 10.800 variantes são temáticas, não poderes únicos |
| Av e reações | Reservas e recargas persistidas | Decisão entre atacar acelerado e guardar reação | Curva de recarga pouco intuitiva; mais um conjunto de contadores |
| Pele/Zona | Treino, prova, ativação, modos e custos | Progressão controlada e defesa ambiental | Disputam ação com outras preparações; exigem nova calibração |
| Ki/Zetten | Aprendizado, percepção e preparação ofensiva | Custo unificado e efeito testado | A ação inteira de preparação pode tornar a opção pouco atraente |
| Combinações | 4 receitas, consentimento e interrupção | Cooperação real entre jogadores | Duas ações, dois custos e risco precisam compensar |
| Bestiário | 39 perfis; 14 adições recentes | Faixas, habitat e snapshot do encontro | Apenas 4 tipos de habilidade ativa; conceitos adicionais pendentes |
| Chefes | Segunda fase e preparação de golpes | Ameaça anunciada permite reação | Fases ainda pouco distintas de inimigos comuns |
| Quests | 46 entradas no catálogo e renovação | Recompensas e edições com histórico | Muitas experiências continuam baseadas em modelos repetidos |
| Objetivos | Proteção, investigação/negociação e resgate/escolta | Suporte conta; há sucesso parcial | Modos separados do combate; técnicas não resolvem esses objetivos |
| Masmorras | Portais, exploração, risco, inscrição e tesouro | Ciclo completo de atividade | Janela curta e horários fixos exigem disponibilidade real |
| Festivais | Calendário, inscrição, orçamento e atividades | Eventos coletivos dão contexto ao reino | Oferta limitada não substitui campanha contínua |
| NPCs oficiais | 87 personagens, cargos e serviços | Integração com esquadrões, treinos e missões | Serviços de missão reutilizam 5 modelos; não são 87 aventuras exclusivas |
| NPCs da campanha | Confiança, promessas, segredos e consequências | Persistência narrativa com informação pública/privada | Consequência social ainda depende bastante do mestre |
| Diálogo de inimigos | Menção explícita, capacidade de fala, resposta dirigida | Não altera números nem age pelo jogador | Subconjunto habilitado; depende de narrador disponível |
| Despertares | Evidências, missão pessoal e recompensa limitada | História tem efeito verificável | Uma sessão pessoal por vez; geração depende de IA válida |
| Espíritos/Arcano | Vínculos, provas e técnicas restritas | Poder especial não nasce de descrição livre | Dependência administrativa e muitas trilhas de requisitos |
| Carreira/esquadrões | Patentes, cargos, mérito, fama e estrelas | Progressão individual e coletiva | Aprovação administrativa pode bloquear acesso a melhores contratos |
| Arena | Consentimento, não letal, taxa, ranking e histórico | Auditável e sem ganho direto de XP/ouro | Nível/poder não normalizados; Elo não corrige todo desnível |
| Clínica | Internação, alta e regras de dano massivo | Derrota tem consequência; cura não apaga tudo | 24–48 horas sem jogar podem desestimular retorno |
| Economia | Tesouro, extrato, impostos, transferências e recibos | Contabilidade e deduplicação sólidas | Conservação contábil não garante preços ou emissão equilibrados |
| Relações/casamento | Consentimento, custos e benefícios | Vida social além do combate | Benefícios sociais mecânicos também precisam de análise de equidade |
| Dashboard | Catálogos, operação, auditoria e pendências | Ferramenta útil ao mestre | Muitos painéis e estados técnicos; diagnóstico do caminho completo ainda pode melhorar |
| WhatsApp/IA | Fila, cache, fallback, mensagens organizadas | Regras independem da criatividade do modelo | Geração lenta e dependências operacionais podem atrasar a experiência |

## Problemas prioritários de design

### 1. Espera por um jogador pode bloquear todos — alta

Combate PvE não tem prazo automático para reação; objetivos também não encerram por inatividade. A Arena tem encerramento após 30 minutos sem ação, portanto o comportamento não é uniforme.

**Melhoria:** modos de sessão síncrona e assíncrona, lembrete de vez, indicação de tempo aguardando e política de ausência escolhida previamente pelo grupo. Passar turno, defender automaticamente ou aceitar dano só devem existir com política explícita, consentida e registrada. Não inferir consentimento pelo silêncio.

**Medir:** duração real por rodada, espera por reação, abandono e retomadas. Rodadas simuladas não medem horas de WhatsApp.

### 2. Preparações competem mal pelo recurso mais caro: a ação — alta

Zetten gasta uma ação e 100 mana para aumentar em 25% o próximo ataque comum. Exemplo teórico, ignorando erros, mitigação e reações: dois ataques de 400 dão 800 bruto em duas ações; preparar e atacar dá 500. No caso de dois ataques mágicos comuns, ambos os caminhos custam 200 mana. Isso indica um custo de oportunidade importante, não uma superioridade universal: concentrar dano pode superar redução fixa, e às vezes não existe alvo ao alcance no turno de preparo.

Ki básico também usa a ação inteira para +1 defesa até o próximo turno; deve ser comparado diretamente com defender, que reduz o dano pela metade. Em situações comuns do d20, +1 defesa muda a chance de acerto em apenas cinco pontos percentuais; os limites de 1/20 natural e outras proteções afetam a comparação.

**Melhoria:** medir dano evitado/causado por ação e por mana, incluindo turnos sem alvo, duração e perdas por interrupção. Depois avaliar preparação incorporada a uma ação, duração maior ou recurso de preparação próprio. Não aumentar percentuais sem ensaio conjunto de Pele, Zona, Ki, afinidades e combinações.

### 3. Dificuldade depende muito da composição — alta

O relatório histórico encontrou grande dispersão entre equipes. O cálculo atual usa recursos e capacidade ofensiva da formação para dimensionar o encontro. O aviso individual de risco foi entregue, mas não é uma regra de proteção ao integrante mais fraco.

**Melhoria:** faixas de poder, composição mínima recomendada, encontros de mentoria e orçamento limitado por risco individual. Repetir simulações com equipamentos, consumíveis, cura, espíritos e habilidades novas. Medir internação do mais fraco separadamente da vitória coletiva.

### 4. Escalonamento pode reduzir a sensação de crescimento — média/alta

HP inimigo é calculado a partir do dano esperado do grupo; o dano inimigo considera HP atual e Vigor da formação. A ficha fica congelada ao abrir, o que é positivo, mas parte do ganho do jogador se reflete no adversário seguinte.

**Melhoria:** separar encontros de orçamento adaptativo de ameaças com patamar fixo conhecido. Permitir revisitar inimigos antigos e perceber o ganho de poder. Investigar se a dependência do HP atual cria incentivos para iniciar ferido; é hipótese a testar, não exploração demonstrada nesta revisão.

### 5. Variedade temática maior que variedade de comportamento — alta

No catálogo: 14 perfis com ataque básico, 9 com investida, 5 com guarda e 11 com descarga. Os papéis táticos não equivalem a habilidades exclusivas. As novas criaturas têm conceitos como cura ou ressurreição preservados como pendências, não automações prontas.

**Melhoria:** poucos arquétipos realmente diferentes antes de mais nomes: protetor, perseguidor, invocador limitado, controlador e chefe com objetivos de fase. Todo poder deve ter aviso, janela de resposta, custo, alcance, duração, recarga e limite de usos. Ressurreição limitada precisa entrar no orçamento total de HP; ações extras exigem recalcular a pressão sobre o grupo.

### 6. Movimento oferece menos opções do que os nomes sugerem — média

A linha é compreensível para chat, porém não representa flanqueamento, caminhos alternativos, obstáculos físicos ou altura. Efeitos de cobertura existentes são bônus específicos, não geometria de cenário.

**Melhoria:** testar poucas zonas conectadas — retaguarda, passagem, ponte e objetivo — antes de construir um tabuleiro complexo. Posição deve modificar escolhas, não apenas obrigar o envio de mais um comando.

### 7. Consequências da derrota podem interromper o entretenimento — alta

Internação longa impede participação, inclusive na Arena não letal. Isso produz consequência consistente, mas também pode punir justamente o jogador iniciante que precisa de mais oportunidades para aprender.

**Melhoria:** ferimentos temporários calibrados, atividades narrativas de recuperação e duelo de treinamento separado do ranqueado. Preservar gravidade onde a campanha combinar, evitando impor o mesmo custo a todo contexto.

### 8. Progressão precisa de uma duração-alvo — alta

Treinos de uma hora e limite diário regulam avanço, mas bloqueiam outras atividades. Aprovações e patentes influenciam contratos disponíveis. Os seis atributos podem chegar ao mesmo teto, reduzindo diferenças entre personagens no longo prazo.

**Melhoria:** definir em quantas sessões se espera o primeiro avanço e cada marco; medir espera por aprovação. Avaliar treino sem bloqueio de participação, talentos exclusivos e recuperação de dias perdidos. Para iniciantes, considerar revisão limitada de escolhas permanentes fora de encontros, com histórico.

### 9. Arena mistura habilidade do jogador e vantagem da ficha — alta

Elo inicial igual não significa poder igual. A regra de uma pontuação por dupla/dia reduz repetição, mas não cria pareamento equilibrado.

**Melhoria:** duelo casual, treino e ranqueado com regras distintas; faixas de poder e classificação provisória. Preservar o histórico existente ao introduzir outra temporada ou versão.

### 10. Missões e NPCs precisam de continuidade própria — média/alta

Os 74 NPCs que despacham missões usam Q01, Q02, O01, O02 ou O03. Função e apresentação mudam, mas isso não gera automaticamente um objetivo único. Confiança existe; a progressão por reputação regional e uma campanha piloto continuam pendentes.

**Melhoria:** campanha curta de três a cinco sessões, com escolhas persistentes, rivais recorrentes, consequências públicas e pelo menos uma solução sem combate. Encadear combate e objetivos mantendo a autoridade do motor. Criar missões exclusivas primeiro para um elenco menor de mentores ativos.

### 11. Muitos sistemas exigem orientação contextual — média

A mesma pessoa acompanha nível, XP de missão, XP de atributo, patente, estágio, mérito, fama, escolas, Av, vínculos e aprendizados. Objetivos encerram a vez automaticamente; combate exige `/fim`. Ambas as regras funcionam, mas a diferença é fácil de esquecer.

**Melhoria:** tutorial jogável, uma próxima ação recomendada, custos e alvo antes de confirmar, indicação explícita de que a ação encerra ou não encerra o turno. Usar botões onde houver suporte e manter comandos equivalentes. Mostrar informações avançadas sob consulta, em vez de repeti-las a cada turno.

## Operação, narrativa e manutenção

1. **Disponibilidade como requisito de jogo.** O bloqueio recente ocorreu antes dos agentes: o middleware aguardava o ERP. A rota autenticada foi isolada. Ainda é necessário monitorar separadamente entrada, commit, fila, provedor, envio e retorno da Evolution; conexão aberta não prova resposta entregue ao jogador.
2. **Latência da narração.** O caminho de entrega aguarda geração e fallback; o modelo local admite até 90 segundos. Uma mensagem lenta pode atrasar as seguintes do mesmo grupo. Avaliar resultado factual imediato com narração opcional posterior, vinculada ao mesmo evento e claramente datada, sem duplicar o resultado.
3. **Confiança narrativa.** Validar JSON e limitar comandos não prova que toda frase da IA respeita o cânone ou não inventa uma consequência. Preservar registro factual, distinguir fala de compromisso mecânico, testar tentativas de instrução no texto e manter recurso de correção pelo mestre.
4. **Concorrência de sessões.** Há um encontro principal por modalidade e uma sessão pessoal de despertar por vez. O estado agregado e seus bloqueios transacionais favorecem consistência, mas merecem teste de carga antes de abrir várias mesas. Separar estado por campanha/encontro quando a demanda justificar.
5. **Artefatos e configuração.** Código-fonte, trechos em `nodes.json`, flows gerados, PDF e runtime podem divergir. O histórico recente mostrou esse risco. Manter geração reproduzível, versão visível, comparação de hashes, migração e rollback; distinguir pacote seguro com envio desligado da configuração ativa da campanha.
6. **Documentação histórica.** O relatório antigo de portais usa duas tentativas/dia e 25%; a regra consultada nesta sessão é quatro horários e 45%. Não usar aquela oferta de XP como projeção atual. O texto de combate também descreve seleção genérica de alvo, enquanto `bestiary.decide` considera alcance e dano esperado. Atualizar essas explicações sem apagar evidência histórica.
7. **Economia.** Extrato equilibrado é qualidade técnica, não prova de estabilidade de preços. Medir entrada/saída por jogador ativo, poupança, tempo até itens e emissão para obrigações. Não concluir inflação apenas pela existência de emissão.

## Ordem de melhoria recomendada

| Ordem | Entrega | Critério de conclusão |
|---|---|---|
| 1 | Operação observável e sessão com política de ausência | Saber onde cada evento parou; retomar sem duplicação; regra de espera acordada |
| 2 | Auditoria de custo por ação e desafio por composição | Novos ensaios de Ki, Zetten, afinidades, combinações e masmorra elite |
| 3 | Campanha piloto com jogadores | Medir tempo real, clareza, abandono, uso de habilidades e justiça percebida |
| 4 | Monstros e chefes distintos | Poucos padrões completos, contrajogo explicado e orçamento testado |
| 5 | Progressão, Arena e recuperação | Metas de sessões, pareamento coerente e consequência sem exclusão excessiva |
| 6 | Expansão de mundo | Missões de mentores, reputação e ramos de campanha sobre uma base validada |

## Referências locais

- [Motor e fórmulas](../nodered/src/rules.js), [planejador do bestiário](../nodered/src/bestiary.js), [catálogo](../nodered/src/catalog.json).
- [Combate](combate.md), [objetivos](objetivos-missao.md), [Ki](ki.md), [controle de mana](controle-de-mana.md), [combinações](magias-combinadas.md).
- [Avaliação histórica](avaliacao-balanceamento/relatorio.md), [correções posteriores](ajustes-balanceamento.md).
- [Catálogos oficiais](catalogos-oficiais.md), [diálogo](dialogo-inimigos.md), [despertares](despertares-pessoais.md), [treinos](treinamento.md).
- [Economia](economia-do-reino.md), [recuperação operacional](recuperacao-dashboard-2026-11-12.md), [modelo local](deepseek-local.md).
