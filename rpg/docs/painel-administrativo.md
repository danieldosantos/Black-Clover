# Painel administrativo de Clover

Acesse **http://localhost:1880/dashboard/clover**. Entre com o mesmo usuário e senha usados no editor Node-RED. O painel é uma página do Dashboard 2.0 existente; o ERP continua em sua própria página.

## Telas disponíveis

- **Visão geral:** jogadores, encontros ativos, enfermaria, portal, fila de mensagens e registros recentes do mestre. Atualização automática a cada dez segundos.
- **Evolução:** gráficos por dia, semana ou mês, com filtros de datas e participantes, e MVP da última semana completa. Veja [evolução e MVP](evolucao-mvp.md).
- **Jogadores:** busca por nome ou identificador do WhatsApp, consulta completa da ficha e exclusão em duas etapas. A primeira ação gera a prévia; somente a segunda confirmação remove o personagem.
- **Esquadrões:** membros, capitão, vice, fama, méritos e estrelas.
- **Grupos:** sete destinos da campanha. Informe IDs completos `120363...@g.us`, todos diferentes. O número conectado à Evolution deve participar desses grupos. A configuração é persistida no PostgreSQL e retomada após reinícios. A alteração é bloqueada enquanto há encontro ou portal ativo. O painel não cria grupos nem adiciona participantes ao WhatsApp.
- **Masmorras:** abertura de portais de nível 1, 2 ou 3 e acompanhamento dos inscritos. Mantém os cinco minutos de inscrição e as exigências de participação.
- **Comandos:** aprovar esquadrão, nomear capitão/vice/Rei Mago, validar provas e sagas, avaliar magia, iniciar quests/encontros, encerrar encontros e registrar fatos/rumores.
- **Auditoria:** quem executou cada ação, horário e resultado. Não armazena os argumentos pessoais dos comandos.

Consultar telas não envia mensagens. Ao revisar e confirmar um comando, sua resposta entra na fila normal para publicação no grupo escolhido. Os requisitos continuam valendo: nomeações precisam de provas e vagas; portais não substituem uma masmorra ativa; exclusões respeitam os bloqueios descritos no guia específico.

Os comandos executam usando o primeiro identificador configurado em `ADMIN_JIDS`; a auditoria registra também o login HTTP do operador. Não é necessário criar uma ficha para acessar as consultas. A execução de comandos permanece sujeita às regras clínicas e de atividade desse identificador.

## O que esta primeira versão não inclui

Não há editor livre de HP, mana, XP, inventário ou regras de combate, nem concessão de recompensas fora dos comandos existentes. A página não modifica chaves de API, não cria grupos do WhatsApp e não envia mensagens livres. Agendamentos e probabilidades continuam nas variáveis do flow; a tela de grupos altera somente os sete destinos.

## Arquitetura e manutenção

Interface: `rpg/nodered/dashboard/panel.vue`, empacotada no nó **Painel administrativo · Clover**. Dados sensíveis são consultados por HTTP autenticado, sem publicação em mensagens Socket.IO compartilhadas com o ERP.

Os endpoints `/rpg/admin/overview`, `/rpg/admin/action` e `/rpg/admin/groups` passam pela autenticação HTTP do Node-RED. Ações de escrita exigem cabeçalho específico e origem compatível. Não existem chaves de provedores na resposta do painel. A autenticação de infraestrutura fica em `runtime/rpg-admin-auth.js`, instalada em `/data/tuxtech-v11/rpg-admin-auth.js`. O adaptador `runtime/rpg-admin-http.js` e seu `.html` são instalados em `/data/nodes`, montando a proteção antes dos flows. Isso preserva a autenticação mesmo com o settings regenerado pelo contêiner do ERP.

`src/admin.sql` mantém configurações e auditoria. Comandos passam pelo mesmo ciclo de leitura, regras, commit transacional, deduplicação e fila usado pelo WhatsApp. A mudança dos grupos é aplicada em memória imediatamente após salvar e sincronizada com o banco a cada dez segundos. As variáveis da aba continuam sendo os valores de base quando não há configuração salva.

O gerador referencia o Dashboard e tema existentes neste PC. Para importar em outra instância, ajuste os IDs `ui` e `theme` do nó **Clover · Administração**. Não importe em paralelo com outra cópia do flow RPG ativo.

O [salário diário](salario-diario.md) aparece na visão geral como serviço ativo/desativado, e a lista de jogadores exibe o saldo de ouro.
