# Recuperação do dashboard — 12/11/2026

O painel Clover voltou a funcionar em `http://localhost:1880/dashboard/clover`, mantendo os componentes atuais das regras e da interface.

## Causa

A instância do Node-RED havia sido recriada apontando `/data` para a pasta de fontes `rpg/nodered`, em lugar do volume persistente `tuxtech-erp_nodered_data`. Essa pasta continha um flow público sem configurações privadas, settings padrão e o Dashboard antigo (`node-red-dashboard`), enquanto o painel depende de `@flowfuse/node-red-dashboard` (Dashboard 2.0). Também faltavam os nós locais, os nós-base/tema referenciados pela página, variáveis de conexão e o middleware de autenticação.

O volume anterior continuava intacto, inclusive dependências, dados de runtime e configurações. O banco da campanha não foi substituído ou restaurado de backup.

## Correção aplicada

- Recuperado o volume persistente e o runtime instalado, incluindo Dashboard 2.0 v1.33.0 e os nós locais de cache e autenticação.
- Mesclados os 153 nós atuais do Clover ao fluxo completo preservado, mantendo configurações privadas, credenciais, links de entrada e os demais nós. Total: 395 nós.
- Os hashes das quatro funções de regras e do componente visual publicado correspondem aos arquivos atuais de `rpg/nodered/flows.json`.
- Recuperadas `RPG_DB_USER` e `RPG_DB_PASSWORD` da conexão privada existente, sem trocar senhas do banco.
- A API `/rpg/admin` passa pelo seu middleware de autenticação próprio sem depender da disponibilidade do ERP. O ERP apresenta erro preexistente de credencial de banco; seu reparo não faz parte desta correção.
- Restauradas as agendas dos 16 nós de temporização. `SEND_ENABLED=false` e automações externas desligadas, conforme a configuração atual usada antes da recuperação. Não foram enviados comandos de teste aos grupos.

A implantação recuperada usa `rpg/deploy/dashboard-runtime.private.yaml`, com permissão 0600 e ignorada pelo Git. Esse arquivo contém configuração privada: não publicar nem compartilhar. O processo inicia diretamente os settings instalados, sem executar o instalador antigo que poderia substituir novamente o flow.

O contêiner anterior permanece parado como `clover-node-red-before-recovery-20261112`. Backup do fluxo e settings no volume persistente: `/data/rpg-backups/dashboard-recovery-1794523945609/`. O registro `dashboard-recovery-latest.json` identifica essa cópia. Não iniciar simultaneamente os dois contêineres na porta 1880.

## Validação

Navegador Chromium autenticado: 24 abas visitadas, 2 jogadores e 9 esquadrões carregados, nenhum erro JavaScript e nenhuma falha nas requisições da API Clover. Consulta anônima bloqueada com HTTP 401; escrita sem proteção bloqueada com HTTP 403. A tela exibe “Conectado ao reino”. Todos os nós Function foram compilados, incluindo funções assíncronas.

## Próximas atualizações

Manter o volume persistente no `/data`. A pasta de fontes não é uma instalação pronta do runtime. Gerar artefatos não deve substituir settings, dependências, variáveis privadas nem o flow completo compartilhado. Aplicar atualizações conservadoras dos nós Clover, com backup e comparação de revisão; preservar a base/tema do Dashboard 2.0 e os links do ERP.

## Correção da entrada de mensagens

Após reativar `SEND_ENABLED`, a saída estava funcional, mas o webhook `/webhook/whatsapp` retornava erro porque o middleware global aguardava `engine.ready` do ERP antes de validar a chave. O banco do ERP recusava autenticação do usuário `tuxtech`, bloqueando também mensagens destinadas ao RPG.

O middleware de `runtime/rpg-http-isolation.js` agora valida a mesma chave pela função `webhook-auth.authorized` e encaminha a rota exata `/webhook/whatsapp` aos nós existentes sem aguardar o banco do ERP. As rotas administrativas do RPG preservam a autenticação própria; as demais continuam no middleware original. A configuração foi instalada em `/data/tuxtech-v11/rpg-http-isolation.js` e referenciada em `settings.js`. Backup: `/data/rpg-backups/settings-before-webhook-isolation-1794527577509.js`.

Verificação no serviço reiniciado: evento de diagnóstico autenticado recebeu HTTP 202 e foi ignorado sem mensagem; requisição sem chave recebeu HTTP 403; `SEND_ENABLED=true` persistiu. As chaves configuradas na Evolution e na entrada do RPG coincidem. O problema de autenticação do banco do ERP continua separado desta correção.
