# Bestiário adaptado da campanha

O catálogo contém 251 perfis, incluindo um construto exclusivo de festival e três perfis de cobertura para encontros temáticos: construto de patrulha, saqueador veterano e fera de mana errante. As fichas usam as regras da campanha. A origem de cada perfil aparece em `/criatura ID`. Os dez perfis B48–B57 reaproveitam arquétipos e o orçamento de combate existente. Consulte as [fichas de criaturas](bestiario-fichas.md). Os perfis B58–B62 pertencem às expedições [Q27–Q31](arcos-campanha.md#expedições-de-alto-nível). Espíritos contratáveis, Dríade, Majin e os chefes de raid ficam fora do sorteio comum.
Os perfis B63–B102 estão em [40 criaturas adaptadas](proposta-bestiario-40.md) e os B103–B252 em [150 criaturas de D&D](proposta-bestiario-dnd-150.md).


## Criaturas novas: mortos-vivos, dragões e plantas
Cento e noventa criaturas (B63 a B252) ampliam os encontros, todas inspiradas no bestiário de D&D. Missões de ameaça desconhecida também podem revelar mortos-vivos, plantas hostis, dragões e serpes. Doze chefes aparecem somente em masmorras de nível 3: Tartaruga-Dragão, Esfinge do Valor, Kraken das Profundezas, Senhor do Fosso Infernal, Arauto do Sol, Tarrasca e os dragões anciões Vermelho, Branco, Negro, Verde, Azul e Dourado. São desafios, para grupos a partir do NV85. Mortos-vivos são imunes a envenenado, sangrando, inconsciente, enfeitiçado e amedrontado. Voo, veneno, petrificação e regeneração não fazem parte dessas fichas. Encontros já iniciados não mudam.

Consulta: `/bestiario` mostra o resumo; `/bestiario 40` lista as criaturas do nível 40; `/bestiario dragoes` filtra por categoria; acrescente o número da página, como `/bestiario 40 2`. `/criatura` aceita o código ou parte do nome, como `/criatura tarrasca`.

Créditos: nomes e histórias foram adaptados para a campanha. This work includes material from the System Reference Document 5.2 ("SRD 5.2") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.

## Consulta e formação

Use `/bestiario` e `/criatura B01` em Fichas, Aventuras ou Masmorras. São consultas factuais sem chamada à IA. No dashboard, a aba **Bestiário** mostra catálogo e plano registrado de aventuras e masmorras.

Nos encontros novos, a seleção usa a faixa de nível do membro de menor nível e o habitat inferido do cenário/objetivo. O objetivo da quest também restringe a categoria: saqueadores usam humanos, construtos usam construtos e feras de mana usam bestas mágicas. Quando não houver opção no habitat, usa outra criatura da faixa permitida dentro da categoria exigida. A seleção é congelada na abertura e não altera encontros anteriores. Nível da criatura e dificuldade 1/2/3 de masmorra são conceitos distintos. O grupo pode ter até oito participantes.

O gerador preserva um inimigo e uma ação por rodada para cada participante, recalcula HP conforme dano e chances de acerto do grupo e ajusta dano conforme defesa e Vigor. A estimativa base continua quatro rodadas no normal e seis no difícil. Guarda, reações, mana, decisões e dados podem alterar muito a duração real. A masmorra 3 preserva os fatores de elite: HP ×1,4 e dano ×1,2. Não há promessa de vitória ou equilíbrio para formações com grande diferença de nível.

Identidade da criatura, ficha temática, atributos, HP, dano, mana e plano ficam congelados no estado persistido. HP/mana atuais, preparo e condições mudam normalmente durante o combate. Não há reajuste por o grupo estar vencendo. Encontros anteriores continuam com as regras registradas na abertura. `BESTIARY_ENABLED=false` desativa somente a seleção para próximos encontros.

## Pressão e adaptação dos inimigos

Nos novos confrontos de Aventuras e Masmorras, a pressão ofensiva do plano passa a 15% no normal e 20% no difícil. O dano base continua registrado na formação; o impacto de cada ataque considera Vigor e HP máximo do alvo, com faixas indicativas antes das reações e demais proteções.

| Categoria | Faixa de dano após Vigor, antes das reações |
|---|---|
| Criatura comum | 15–20% do HP máximo |
| Elite | 20–30% do HP máximo |
| Chefe | 25–40% do HP máximo |
| Golpe especial preparado | 40–55% do HP máximo |

Técnicas de dano reduzido e efeitos defensivos preservam sua função. Críticos podem elevar o teto em 10 pontos percentuais. Elites recebem +1 no acerto e chefes +2. A distribuição de ataques continua considerando a ameaça, o alcance e a pressão recente sobre cada jogador, respeitando diferenças de nível.

Preparações táticas de criaturas comuns são interrompidas após perda acumulada de 15% do HP máximo da criatura desde o início; elites e chefes exigem 20%. Selos, deslocamento, incapacidade e a desativação do núcleo continuam oferecendo contra-ataques. Criaturas inteligentes que observam um ataque completamente absorvido por barreira podem anunciar uma adaptação uma vez por alvo, ignorando 25% da absorção dessa barreira no próximo impacto bem-sucedido. Esquiva, Vigor e outras proteções ainda se aplicam.

Controladores evitam gastar ações com lentidão quando ela não dificulta a luta. Demônios priorizam técnicas ofensivas disponíveis e utilizam controle quando há utilidade, evitando repetir apenas controle. Chefes alternam ataques e preparações anunciadas na segunda fase, com núcleo desativável. A quantidade de ações permanece a mesma. Encontros iniciados antes da melhoria preservam as regras congeladas na abertura.

## Habilidades disponíveis

- Ataque comum: físico até 2 m; mágico até 20 m, custo de 100 mana e reserva segura acima desse custo. Animais sem magia têm mana zero, não lançam magia, não usam barreira e continuam podendo agir fisicamente.
- Investida/descarga: uma ação para preparar, com alvo anunciado; no próximo turno próprio, ataque de 150% do dano, com rolagem e reações normais. Se o alvo sair do alcance ou faltar recurso, a preparação se perde. Sem perseguir durante a resolução. Recarga de quatro rodadas após executar. Preparação não causa dano nem concede ataque extra.
- Guarda: gasta ação, reduz pela metade a perda de HP até o início do próximo turno próprio, após Vigor/barreiras. Afeta ataques comuns, técnicas, itens e técnicas espirituais. Recarga de quatro rodadas.
- Caçador: entre alvos alcançáveis, prioriza o mais isolado dos aliados. Conjuradores tentam manter distância de seis metros; não ultrapassam o movimento normal. Não há leitura de dados privados para escolher alvos.
- Chefe do núcleo na masmorra 3: ao chegar à metade do HP, entra em segunda fase e passa a preparar golpes pesados. Não recupera vida, não ganha ações extras e não aumenta atributos/dano base.

## Avaliação de recursos e ações

Cada arquétipo tem um papel distinto e um custo fixo no orçamento do encontro. Dentro das regras v1 congeladas por encontro, nenhum dos quatro arquétipos — ou do chefe — recebe cura, ressurreição ou ação extra.

- **Cura:** nenhum arquétipo restaura HP. A invocação cria uma criatura com HP retirado do corpo do pai, mana zero, dano físico básico e sem turno próprio; ela só ataca enquanto o pai ainda aguarda o seu turno. O protetor absorve dano do aliado, o controle prepara lentidão sem dano automático e o perseguidor só marca, sem dano extra.
- **Ressurreição:** não há mecanismo de ressurreição para inimigos. Quando uma criatura perde a vida, permanece eliminada. O único desfazer é do invocador: abater o pai e a invocação no mesmo ataque, sem nova criatura, sem cura e sem recompensa.
- **Ações extras:** cada criatura executa uma ação e um movimento por turno, como os jogadores. O invocador não ganha um turno próprio — divide o turno do pai. O chefe em fase 2 mantém HP, dano e quantidade de ações fixos; o núcleo exposto é um alvo de posição, não um aumento de recursos. O protetor remove um golpe de um aliado, sem ação própria; o controlador prepara lentidão na seguinte rodada, sem dano automático.
- **Respostas dos jogadores:** use `/ameacas` no dashboard e nos grupos para ver todos os avisos ativos; o protetor pode ser contornado, o perseguidor interrompido (aliado a até 3 m, fora de alcance ou com dano suficiente), o controlador desfeito com `/interagir foco N` (até 2 m) e a invocação contida com dano suficiente, deslocamento ou derrota do pai.

Voo, teias que paralisam, veneno, regeneração, petrificação e invulnerabilidade não foram habilitados nesta versão. Nomes como “alado” ou “aranha de mana” não concedem esses efeitos. A ficha de consulta explicita os limites.

## Demônios, narração e recompensas

Manifestação demoníaca derrotada é dissipada; isso não declara morte definitiva de uma entidade nem ignora requisitos de coração/Arcano/estágio sagrado. A classificação demoníaca é registrada pelo catálogo; o administrador mantém o comando de classificação. Espíritos não ganham poderes novos por essa introdução.

As quests e seus requisitos/recompensas existentes continuam definidos pelo sistema. O bestiário substitui seus oponentes genéricos, não concede à IA permissão para criar regras, publicar missões administrativas ou conceder itens livres. O contexto narrativo recebe criaturas, comportamento, habilidade e limites efetivos; o motor mantém a autoridade mecânica.

Não há XP, ouro ou saque extra por criatura morta. Recompensas continuam sendo as da atividade, com verificação de participação, fuga, óbito e deduplicação. Fama, estrelas e loot de masmorra preservam as regras anteriores.

## Fichas no livro

O PDF inclui uma ficha completa para cada perfil, sem imagens, com atributos, HP, mana, defesas, ataque, dano, movimento, Av, comportamento, habilidade, reações e limites. Cada ficha apresenta um exemplo numérico calculado pelo motor com quatro personagens no nível mínimo da espécie. Os exemplos não substituem a ficha congelada do encontro real. [Versão de consulta em texto](bestiario-fichas.md).

## Decisões táticas

O motor compara alvos alcançáveis, defesas, Vigor, proteções e chance de acerto para estimar dano útil, valorizando finalizações sem superestimar dano além do HP restante. Caçadores também consideram isolamento. Conjuradores podem usar ataque físico quando for mais vantajoso e precisam se aproximar se faltar mana. Movimento respeita a distância disponível e imobilização.

Guarda deixa de ser automática: exige criatura ferida e sob ameaça e não substitui uma finalização imediata ao alcance. A preparação de golpe pesado é evitada se o ataque comum puder finalizar ou se dois ataques comuns forem mais úteis, salvo ao aguardar proteção temporária. Aceleração ofensiva só gasta Av se elevar o requisito impedir uma reação disponível. Preparo já anunciado mantém alvo, alcance e janela de resposta, sem perseguir ou trocar o alvo durante a resolução.

A decisão usa estado de combate e estatísticas públicas do sistema. Não lê inventário privado, ações futuras, conversas ocultas ou sorteios futuros, nem altera atributos, HP máximo, dano base ou recompensas. Motivos ficam registrados no encontro e aparecem na aba Bestiário. A IA recebe o registro para narrar, sem novas chamadas ou autoridade para executar mudanças.
