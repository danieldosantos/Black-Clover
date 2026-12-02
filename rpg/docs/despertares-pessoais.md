# Despertares pessoais — níveis 30, 60 e 90

O despertar transforma a trajetória do personagem em uma missão exclusiva. Há três etapas, liberadas nos níveis **30, 60 e 90**, nessa ordem. Chegar ao nível permite a análise: o bônus só é recebido depois de vencer a missão pessoal e escolher a recompensa.

## O que os agentes analisam

O sistema consulta os registros reais do personagem em **quests e masmorras concluídas**, com participação elegível. São necessárias pelo menos **três execuções distintas**, contendo ao menos **duas ações mecânicas e uma encenação**. Histórico inventado na hora, missões de outros jogadores e missões pessoais anteriores não comprovam esses requisitos.

A história informada na ficha ajuda a contextualizar a origem e o objetivo. As escolhas feitas em jogo mostram como o personagem realmente se comporta: proteger pessoas, assumir riscos, priorizar objetivos ou demonstrar lealdade. Falas são intenções de interpretação; não comprovam automaticamente o que aconteceu. A personalidade proposta pela IA é uma hipótese narrativa sobre o personagem, baseada nos registros citados.

Nos níveis 60 e 90, é necessário haver também um novo registro elegível posterior à recompensa da etapa anterior. O sistema não concede os três despertares usando somente o mesmo passado.

## Geração automática

A cada minuto, o fluxo procura personagens com nível suficiente para a próxima etapa. O agente recebe um recorte de até 60 registros próprios, com ações, cenas e a história da ficha. Ele propõe título, premissa, interpretação da personalidade e modalidade da missão, citando de três a seis evidências de pelo menos três execuções.

A proposta passa por validação. O agente não define dano, HP, ouro, XP, patentes, folhas do grimório ou contratos. A missão usa uma modalidade já implementada — proteção, investigação ou resgate/escolta — com regras e limites definidos pelo sistema. A narrativa é pessoal; a resolução usa comandos de objetivos, não poderes criados por texto livre.

Quando aprovada, aparece um aviso em **Clover - Desperta** com o nome do personagem e a missão disponível. Se faltar histórico, API ou proposta válida, a etapa aguarda. Há no máximo duas tentativas de geração por etapa/dia e duas novas gerações por ciclo do fluxo; uma falha aguarda pelo menos uma hora antes de tentar novamente. As APIs configuradas e a alternativa local liberada seguem a prioridade existente.

## Como jogar

1. Em **Clover - Desperta** (ou, para consulta, **Fichas e Esquadrões**), use `/despertar` para ver as três etapas.
2. Use `/despertar missao` para consultar título, objetivo, interpretação narrativa e referências da próxima missão.
3. Quando estiver livre e tiver esquadrão aprovado, vá a **Clover - Desperta** e envie `/iniciar-despertar`.
4. Participe individualmente. Use `/objetivo` para ver a rodada, sua vez, os requisitos de vitória e os comandos disponíveis. `/cena texto` serve para encenar.
5. Após sucesso completo, permaneça em **Clover - Desperta** e escolha `/despertar refinamento`, `/despertar vitalidade` ou `/despertar mana`.

A missão usa uma sessão própria em **Clover - Desperta**, independente de Aventuras e Masmorras. Há uma missão pessoal por vez nesse grupo; os demais aguardam. Aventuras de outros jogadores continuam normalmente, mas o dono do despertar não pode participar de outra atividade ao mesmo tempo. Outros jogadores não entram na missão exclusiva. Treino, enfermaria e atividades simultâneas continuam bloqueando a entrada. Não há cota diária de tentativas da missão aprovada. Fracasso ou sucesso parcial não concedem o despertar; é possível tentar novamente quando o personagem estiver apto e o canal estiver disponível.

## Recompensas

Uma escolha permanente por etapa. Os valores são adicionais aos atributos e recursos já existentes.

| Etapa | Refinamento | Vitalidade | Reserva de mana |
| --- | --- | --- | --- |
| Nível 30 | +50 de dano mágico | +100 HP máximo | +100 mana máxima |
| Nível 60 | +100 de dano mágico | +200 HP máximo | +150 mana máxima |
| Nível 90 | +150 de dano mágico | +300 HP máximo | +200 mana máxima |

Refinamento aumenta o bônus mágico usado pelas técnicas que já consideram esse atributo; não altera ataques básicos nem concede uma técnica nova. Vitalidade e mana aumentam também a reserva atual correspondente quando ela está acima de zero, respeitando o novo máximo. Não ressuscitam nem despertam incapacitados.

As escolhas podem ser iguais ou diferentes nas três etapas. Se escolher sempre Refinamento, o total será +300 de dano mágico; sempre Vitalidade, +600 HP máximo; sempre mana, +450 mana máxima. A escolha não pode ser repetida na mesma etapa.

A missão pessoal não distribui XP, ouro, itens, fama, méritos ou estrelas extras e não serve como prova comum de promoção, saga ou evolução espiritual. Folhas, Arcano e contratos seguem seus próprios requisitos.

## Exemplo

Akira chega ao nível 30 depois de proteger aldeões em duas quests e declarar, numa masmorra concluída, que não abandonaria companheiros. Os registros fundamentam a hipótese de que seu ideal de proteção supera seu medo de fracassar. O agente cria **As brasas que protegem a aldeia**, uma missão de proteção que confronta esse compromisso com uma situação nova.

A IA não declara que Akira já venceu nem altera sua personalidade. O jogador interpreta a reação e resolve os objetivos. Depois da vitória, pode escolher Vitalidade +100. No nível 60, novas experiências após essa conquista fundamentarão a etapa seguinte.

## Painel e compatibilidade

A aba **Arcos pessoais** mostra as etapas, a missão, as evidências utilizadas e a recompensa de cada personagem. Os comandos antigos de aprovação e validação manual foram aposentados. Benefícios já recebidos pelo arco antigo são preservados, sem conceder outra recompensa pelo sistema anterior. Históricos antigos só contam para a análise automática quando existem registros elegíveis no banco; o sistema não inventa retroativamente acontecimentos ausentes.
