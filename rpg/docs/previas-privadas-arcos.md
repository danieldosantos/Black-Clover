# Prévias privadas de arcos pessoais

Disponível em **Dashboard administrativo → Arcos pessoais → Prévia privada dos arcos**.

O painel mostra um rascunho temático para personagens com ações ou encenações registradas em Aventuras e Masmorras, mesmo antes do nível 30. Cada prévia apresenta proposta futura, hipótese narrativa, modalidade sugerida, origem informada pelo jogador, referências dos registros e requisitos pendentes da próxima etapa.

Registros de atividades em andamento podem orientar uma prévia parcial, identificados como históricos complementares. Para a análise oficial continuam valendo as atividades concluídas e elegíveis, as quantidades mínimas de ações e encenações, o nível 30/60/90 e uma experiência nova após a recompensa anterior. Biografia sozinha não comprova experiências. Personagens sem histórico não recebem rascunhos inventados.

A leitura inicial é provisória. O dossiê cruza origem declarada, cenas, resultados e fontes complementares: quests e masmorras com participação do personagem, promessas e interações com NPCs, mentorias, treino, vínculos e consequências mecânicas. Não inclui segredos de NPCs nem experiências de outros jogadores. A atualização da lista somente consulta registros.

A análise aprofundada pode ser uma revisão documental ou uma análise por IA autorizada. Apresenta identidade, observações classificadas como confirmadas/declaradas/hipóteses, tensões narrativas, três cenas futuras propostas, limites e fontes. Exige referências existentes e diversidade de sessões, e não aceita uma declaração isolada como comprovação de fato. A validação estrutural não garante a correção de toda inferência semântica: o administrador conserva a revisão editorial.

Uma análise salva mantém um retrato de suas fontes, separado da ficha. Novos registros relevantes a marcam como desatualizada, preservando o histórico consultável. O contexto enviado a uma IA autorizada é uma amostra equilibrada e limitada; o dossiê completo permanece disponível no painel.

O botão de análise usa somente IA local por padrão, respeitando a liberação já existente do serviço local. Provedores externos só entram quando o administrador marca explicitamente a opção que informa o envio de origem, cenas e registros aos provedores configurados. Sem provedor autorizado disponível, a análise anterior é preservada. Uma leitura ou atualização periódica nunca chama provedores.

O painel e o endpoint de análise não publicam mensagens nos grupos. As regras de liberação do despertar oficial continuam independentes.

## Isolamento

- Endpoint separado: `GET /rpg/admin/arc-previews`, com login administrativo obrigatório e `Cache-Control: no-store`.
- Dados privados trafegam por HTTP autenticado, sem mensagens compartilhadas do Dashboard/Socket.IO.
- Consulta SQL somente de leitura; evidências separadas por jogador. Históricos de despertares pessoais anteriores e de outros canais não sustentam a prévia.
- Resposta exclusivamente para o dashboard; nenhum vínculo ao pipeline de entrega, inbox ou outbox.
- Não modifica ficha, etapas oficiais, missão disponível, recompensas ou elegibilidade. Não publica no WhatsApp e não cria um comando de consulta para jogadores.
- Missões oficiais existentes continuam sendo mostradas separadamente na mesma aba.

## Validação — 15/11/2026

Dez cenários de unidade passaram: autenticação, rascunhos antes do nível, histórico parcial, ausência de história, hipóteses, etapas seguintes, mortos/concluídos, isolamento, determinismo e grafo privado do flow.

Integração PostgreSQL passou em esquema transacional descartável: separação de jogadores, distinção entre sessões concluídas e ativas, exclusão de experiências pessoais/mercado, ficha preservada e fila vazia. Compilação do Vue, autenticação HTTP, despertares e roteamento do canal de despertar também passaram.

Publicação conservadora com backup em `/data/rpg-backups/flows-before-private-arc-previews-1794744533419.json`.

Verificação ativa: sem autenticação 401; com autenticação 200; cache desabilitado; dois personagens consultados, uma prévia fundamentada e um personagem aguardando histórico. A consulta preservou o estado da campanha e a contagem de mensagens da outbox. Conteúdo das prévias não foi incluído neste relatório nem enviado aos grupos.
