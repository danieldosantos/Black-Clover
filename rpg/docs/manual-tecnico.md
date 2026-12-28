# Black Clover RPG — Manual Técnico

Instalação, configuração, estrutura, operação e recuperação. Edição de 15/11/2026.

# 01 — Visão geral e caminhos de instalação

## Para quem é este manual
Este documento é para quem instala e mantém a campanha. As regras, os atributos, as técnicas e os comandos dos jogadores ficam no Livro do Jogador. O manual técnico explica a infraestrutura e as operações administrativas; não é necessário para participar das partidas.

## Arquitetura atual
O motor principal executa dentro do Node-RED. Os nós Function aplicam as regras JavaScript; PostgreSQL conserva o estado, históricos, auditoria e a fila. Redis é cache de contexto. Evolution API conecta a instância do WhatsApp, recebe webhooks e envia as respostas. Dashboard 2.0 oferece a administração por HTTP autenticado. Provedores de IA apresentam os resultados já validados e propõem conteúdo narrativo sujeito à validação.

A sequência é: WhatsApp → Evolution → webhook autenticado → regras → transação PostgreSQL → fila de saída → narração/cache → Evolution. Falha de IA não deve modificar o resultado numérico. Uma resposta factual pode ser entregue sem narração adicional.

## Escolha o caminho correto
**Instalação independente:** use os arquivos em `rpg/deploy`. Eles criam um projeto Compose chamado `clover-rpg`, sem depender do ERP, com Node-RED, dois bancos e usuários separados no PostgreSQL, Redis e Evolution. As portas locais padrão são 1881 e 8081, evitando as portas 1880/8080 frequentemente usadas pela instalação existente.

**Instalação no Node-RED existente:** preserve o editor, o banco e o webhook já usados. Instale os módulos e adaptadores ausentes, importe somente a aba RPG e ajuste as conexões. Não suba a instalação independente para substituir silenciosamente uma campanha em andamento.

O diretório `rpg/app` e o serviço Compose `rpg-master` pertencem à implementação Python anterior, mantida no perfil `legacy-python`. Não execute esse motor em paralelo com o motor Node-RED da mesma campanha.

## Fluxo público e configuração privada
`rpg/nodered/black-clover-completo.json` é o pacote público gerado. As variáveis sensíveis começam vazias ou com padrões seguros. Uma aba configurada, um backup de `/data/flows.json` ou um arquivo `black-clover-local.json` pode conter chaves; mantenha essas cópias privadas. Este manual não contém credenciais da instalação atual.

# 02 — Estrutura do projeto e requisitos

## Mapa dos arquivos
| Caminho | Responsabilidade |
|---|---|
| rpg/nodered/src | Regras JavaScript, catálogo e migrações SQL. |
| rpg/nodered/dashboard | Interface Vue, endpoints e composição das consultas administrativas. |
| rpg/nodered/runtime | Adaptadores de autenticação HTTP, cache Redis e integração de infraestrutura. |
| rpg/nodered/tools | Gerador, atualização conservadora, instalação e diagnósticos. |
| rpg/nodered/tests | Testes de regras, integração, privacidade e apresentação. |
| rpg/nodered/bootstrap.sql | Banco completo gerado a partir das fontes SQL e do catálogo público. |
| rpg/deploy | Compose, imagem Node-RED, primeira inicialização e exemplo de ambiente. |
| rpg/docs | Documentação de funcionalidades e operação. |
| rpg/tools | Fontes editoriais, geração e conferência dos PDFs. |
| rpg/assets | Artes próprias usadas nos canais e no livro. |

## Pré-requisitos do servidor
Docker Engine ou Docker Desktop com Compose v2, espaço para imagens e volumes, acesso HTTPS aos provedores que forem usados e um número de WhatsApp para a instância Evolution. Verifique o funcionamento do Docker antes de iniciar.

```text
docker version
docker compose version
```

Para gerar o flow e os PDFs na máquina de desenvolvimento, use Python 3. Para testes JavaScript fora do contêiner, use uma versão de Node.js compatível com a instalação. As partidas não dependem de um serviço Python separado.

## Versões de referência
A instalação existente usa Node-RED 4.1.1, PostgreSQL 16, Redis 7.4 e Evolution API 2.4.0-rc2. O pacote independente fixa essas referências e as dependências Node do runtime. O Dashboard usado é `@flowfuse/node-red-dashboard`, não o pacote antigo `node-red-dashboard` de primeira geração.

O Dockerfile instala Dashboard 1.33.0, node-red-contrib-postgresql 0.16.2, pg 8.16.3, redis 4.7.1 e bcryptjs 3.0.3. Essas versões correspondem à base do ambiente observado. Não troque imagens ou versões da Evolution em uma campanha ativa sem verificar a compatibilidade dos endpoints e das extensões usadas.

## Antes de construir a imagem
A partir da raiz do projeto, regenere o pacote público e o SQL:

```text
python3 rpg/nodered/tools/build_flow.py
```

O comando não publica alterações nem inicia serviços. O Dockerfile copia apenas os arquivos públicos necessários; seu arquivo de exclusão remove `.env`, exportações locais, PDFs e arquivos de infraestrutura privada do contexto de construção.

# 03 — Instalação independente com Docker Compose

## Criar configuração inicial
Partindo da raiz do projeto:

```text
python3 rpg/deploy/configure.py
```

O script cria `rpg/deploy/.env` com permissão 600 e segredos aleatórios distintos. Não exibe as senhas e recusa substituir um arquivo já existente. Abra esse arquivo em um editor local para configurar o nome da instância, os provedores que usar, os administradores e os grupos. Não o publique.

O arquivo `.env.example` é uma referência de campos, não uma configuração pronta para produção. Senhas de banco geradas pelo assistente são hexadecimais, evitando caracteres que exigiriam escape adicional nas URLs de conexão da Evolution.

## Construir e iniciar
Use a função abaixo em um terminal aberto na raiz. Ela define explicitamente o arquivo de ambiente correto.

```text
dc() {
  docker compose --env-file rpg/deploy/.env \
    -f rpg/deploy/compose.yaml "$@"
}
dc config -q
dc up -d --build
dc ps
```

O PostgreSQL inicializa `black_clover_rpg` e `clover_evolution`, com usuários próprios. Redis e os dados de instância Evolution têm volumes persistentes. Node-RED aguarda o PostgreSQL, instala os adaptadores locais, aplica o bootstrap quando sua revisão muda e cria a primeira aba configurada.

## Primeiro acesso
Editor: `http://localhost:1881/admin/`.

Dashboard: `http://localhost:1881/dashboard/clover`.

Evolution: `http://localhost:8081`, com a chave definida no ambiente. O login do editor e do dashboard usa `TUXTECH_EDITOR_USER` e `TUXTECH_EDITOR_PASSWORD`. O arquivo privado mantém esses valores; eles não aparecem neste PDF.

Os serviços são publicados somente no loopback do servidor. Para acessar de outro computador, use túnel autenticado ou um proxy HTTPS com controle de acesso. URLs internas entre contêineres continuam usando os nomes dos serviços, como `http://evolution_api:8080` e `http://node_red:1880`.

## O que é preservado em reinícios
O volume `node_red_data` mantém flows, configuração e bibliotecas locais. O volume `postgres_data` mantém os dois bancos. A sessão do WhatsApp fica em `evolution_instances`. O Redis conserva seu cache, mas não é a fonte de verdade da campanha.

Na primeira inicialização, variáveis do `.env` são copiadas para a aba. Em reinícios posteriores, `flows.json` existente é preservado. Alterar o `.env` não reescreve automaticamente as variáveis já gravadas na aba. Para mudar o comportamento do flow existente, ajuste suas variáveis no editor e publique conscientemente.

Os scripts de criação dos bancos só rodam na primeira criação do volume PostgreSQL. Alterar uma senha no `.env` depois disso não altera a senha do usuário já criado no banco. Faça a alteração de credencial de forma coordenada, com backup e atualização das conexões.

# 04 — Instalar em um Node-RED já existente

## Inventário e cópia de segurança
Identifique o userDir, a rede Docker, o PostgreSQL disponível, as rotas de webhook e as versões de Node-RED/Dashboard. Exporte os flows e credenciais com proteção adequada, faça um dump do banco e anote os nomes dos volumes antes de mudar a instalação.

A instalação atual do projeto convive com um ERP. Seus serviços, rotas e configurações devem ser preservados. O Compose independente não altera essa instalação e não deve ser usado como um comando de atualização do ERP.

## Bibliotecas e adaptadores
No userDir do Node-RED, instale as dependências listadas em `rpg/deploy/package.json`. Instalações existentes podem usar versões compatíveis já presentes; não substitua dependências do ERP sem avaliar suas demais páginas.

Copie os pares `.js`/`.html` de `rpg-context-cache` e `rpg-admin-http` de `rpg/nodered/runtime` para `<userDir>/nodes/`. O módulo `rpg-admin-auth.js` deve existir em `<userDir>/tuxtech-v11/`, caminho esperado pelo adaptador atual. Instale redis e bcryptjs no userDir. Reinicie o Node-RED para carregar os tipos locais antes de importar o flow.

O adaptador de autenticação monta a proteção das rotas administrativas antes dos flows. Configure as credenciais de editor usadas pelo runtime e uma chave de armazenamento de credenciais. Não é necessário habilitar módulos externos nos nós Function: as regras são empacotadas no pacote gerado.

## Importar a aba
Importe `rpg/nodered/black-clover-completo.json` pelo editor. Se o RPG já existir, atualize a aba pelo procedimento de atualização conservadora, em vez de importar uma segunda cópia. Configure as variáveis da aba, ajuste a página e o tema do Dashboard à instância de destino e confira o nó PostgreSQL.

Para uma entrada compartilhada com o ERP, mantenha uma única resposta HTTP e uma cópia autenticada para o Link In do RPG. O endpoint próprio `/rpg/evolution` é a opção mais simples em uma instalação independente.

`tools/install.js` é específico para incorporar uma aba nova a uma instalação existente: verifica o webhook upstream, faz backup e recusa sobrescrever uma aba RPG já instalada. Não o use como atualizador genérico. Ele também exige as entradas compartilhadas que procura; em uma instância vazia, use o caminho independente.

# 05 — Banco de dados e persistência

## Inicialização e projeções
O arquivo `bootstrap.sql` cria tabelas, visões, índices, funções e catálogos. Os arquivos de `src/*.sql` e o catálogo público são as fontes; regenere antes de distribuir uma revisão.

Na instalação independente, `init.js` aplica o SQL ao iniciar quando sua revisão muda. Na instalação existente, o nó Inicializar PostgreSQL pode executar o preparo. Depois, confirme no banco e no painel que os catálogos e funções realmente foram atualizados; um retorno HTTP de sucesso ao acionar um Inject não comprova, sozinho, a conclusão do SQL.

## Fonte de verdade
`state`, linha de ID 1, conserva o snapshot transacional da campanha. Tabelas como `characters`, equipamentos, inventário, relacionamentos e carreiras são projeções. Não ajuste valores manualmente nessas projeções para tentar modificar fichas.

`rpg_flow_commit` bloqueia a linha, compara a versão, grava alterações, auditoria, deduplicação e saídas na mesma transação. Um conflito faz o flow reler e recalcular; não deve conceder a recompensa duas vezes.

## Fila e memória
`inbox` deduplica entradas. `outbox` conserva saídas, tentativas, reservas e situação de entrega. `campaign_sessions`, `campaign_events` e `campaign_contexts` mantêm sessões, fatos, rumores, intenções e resultados. Redis acelera a recuperação de contexto; sua indisponibilidade permite consultar o PostgreSQL.

A fila evita repetir efeitos mecânicos. Ela não oferece garantia externa absoluta de envio exatamente uma vez: se a Evolution aceitar uma mensagem e a conexão cair antes da confirmação, uma nova tentativa poderá duplicar a apresentação. Investigue o evento antes de reenviar comandos de jogo.

## Conferências de leitura
No projeto independente, usando a função `dc`:

```text
dc exec -T postgres psql -U clover_admin -d black_clover_rpg \
  -c "SELECT count(*) AS personagens FROM characters;"
dc exec -T postgres psql -U clover_admin -d black_clover_rpg \
  -c "SELECT count(*) AS itens FROM item_catalog;"
dc exec -T postgres psql -U clover_admin -d black_clover_rpg \
  -c "SELECT count(*) AS pendentes FROM outbox WHERE sent=0;"
```

Contagens são conferências básicas, não uma certificação de integridade da campanha. Evite expor dumps, históricos ou credenciais em logs públicos.

# 06 — Evolution, WhatsApp e webhook

## Criar e conectar a instância
Defina `EVOLUTION_INSTANCE`, conecte o número na Evolution e confirme o estado `open`. A API usa autenticação por cabeçalho `apikey`. Os endpoints de referência são `/instance/create`, `/instance/connect/{instancia}` e `/instance/connectionState/{instancia}`. Consulte os formatos da versão instalada, pois criação, QR e ativação podem variar entre versões.

A integração do projeto envia mensagens à instância definida nas variáveis; conectar um número em outra instância não altera esse destino. Verifique nome exato, URL e chave antes de habilitar o envio.

## Configurar o webhook dedicado
Na rede independente, o destino é `http://node_red:1880/rpg/evolution`. Habilite o evento de mensagens recebidas (`MESSAGES_UPSERT` na configuração Evolution) e envie o cabeçalho `x-webhook-secret` com o segredo do RPG. Não coloque o segredo em uma mensagem do grupo.

Exemplo de corpo para o endpoint `/webhook/set/{instancia}` da Evolution v2:

```json
{
  "webhook": {
    "enabled": true,
    "url": "http://node_red:1880/rpg/evolution",
    "webhookByEvents": false,
    "webhookBase64": false,
    "events": ["MESSAGES_UPSERT", "GROUP_PARTICIPANTS_UPDATE"],
    "headers": {"x-webhook-secret": "SEU_SEGREDO_PRIVADO"}
  }
}
```

Adapte os nomes dos campos à API efetivamente instalada e confira a configuração salva. Este exemplo tem um marcador, não o segredo real. Instalações compartilhadas podem continuar usando `/webhook/whatsapp` e `UPSTREAM_WEBHOOK_HEADERS_JSON`, preservando a autenticação existente e um único ACK.

## Instância recriada e comandos sem resposta
Recriar a instância na Evolution (novo QR, exclusão e criação do mesmo nome) apaga o webhook dedicado. Sem ele, a Evolution usa apenas o webhook global, que não envia cabeçalho de autenticação. O Node-RED recusa as entregas — HTTP 403 na proteção HTTP ou 401 na autenticação do fluxo — e os comandos ficam sem resposta, sem aviso no grupo.

Sinais típicos: `SELECT max(received) FROM inbox` para no horário da reconexão, enquanto `dungeon-clock` continua avançando, e a mensagem existe na tabela `Message` da Evolution, mas não no fluxo do RPG. Para conferir a configuração ativa, consulte `GET /webhook/find/{instancia}` na Evolution; `null` significa que só o webhook global está ativo.

A correção é reaplicar o webhook dedicado com `POST /webhook/set/{instancia}`. O cabeçalho precisa coincidir com o que o Node-RED espera:

- `x-tuxtech-webhook-key`: chave da proteção HTTP (`TUXTECH_WEBHOOK_KEY` ou a chave de sessão do runtime privado).
- `x-webhook-secret`: segredo do fluxo (`WEBHOOK_SECRET`).
- `UPSTREAM_WEBHOOK_HEADERS_JSON`: cópia dos cabeçalhos seguros já existentes, usada pelo fluxo.

Em instalações que compartilham a rede Docker com o runtime do ERP, o nome `node_red` pode resolver para mais de um contêiner. Use o nome exclusivo do contêiner do RPG — por exemplo, `http://tuxtech-erp-node_red-1:1880/webhook/whatsapp` — e preserve o cabeçalho seguro existente. Mantenha também o webhook global desabilitado (`WEBHOOK_GLOBAL_ENABLED=false`); ele não envia o cabeçalho autenticado e pode entregar eventos ao destino errado.

No runtime privado, `TUXTECH_ALLOW_PRIVATE_WEBHOOK=true` libera a entrega vinda da rede Docker na proteção HTTP; o fluxo continua exigindo o segredo no cabeçalho. Recriar ou reconectar pelo painel do dashboard já reaplica o webhook automaticamente — o problema ocorre quando a instância é recriada por fora desse caminho. Depois de reaplicar, reenvie um comando de teste e confirme a nova linha em `inbox`.

## Participante recém-adicionado e mensagens carregando
Mensagens de grupo no WhatsApp são cifradas por participante. Quem acabou de entrar ainda não recebeu a chave de remetente do número do bot e vê as primeiras respostas com o relógio de carregamento; o próprio bot também pode não decifrar a primeira mensagem do novato. A sincronização se completa em poucos minutos e, nesse intervalo, o comando do jogador pode ser reenviado. Não é atraso da fila, do webhook ou da outbox: confira `sent=1` e o horário em `outbox` antes de atribuir o sintoma ao RPG.

Para reduzir o impacto, mantenha `GROUP_PARTICIPANTS_UPDATE` entre os eventos do webhook dedicado. Ao receber a entrada de um participante em um dos canais do RPG, o fluxo consulta o grupo na Evolution, converte o LID em telefone e enfileira uma única mensagem privada de boas-vindas (`event_id` `welcome:...`), com os comandos básicos e o aviso de espera. A mensagem privada abre a conversa com o novo jogador; o envio obedece `SEND_ENABLED`.

## Grupos e identidade
Crie os 12 grupos (Fichas, Grimório, Aventuras, Masmorras, Mercado, Igreja, Arena, Despertar, Banco, Boletim, Enfermaria e Punições) e adicione o número da Evolution. O grupo de conversa livre (`OFFTOPIC_GROUP_JID`) é opcional. Informe IDs completos terminados em `@g.us`; nomes parecidos não substituem o ID configurado. O dashboard Grupos é a fonte persistida usada depois de salvar; as variáveis da aba são os valores de base.

Para administrar descrição, nome, foto, remoção de participantes ou exclusão de mensagens, o número precisa das permissões correspondentes no grupo. Administração dos grupos e da comunidade são permissões distintas. O administrador da campanha é identificado por `ADMIN_JIDS`; ser administrador no WhatsApp, sozinho, não concede acesso aos comandos do RPG.

## Proteção de ingresso e banimentos
Bloqueio no motor e remoção do WhatsApp são operações diferentes. Confira cada remoção no painel e na Evolution. Ajuste os grupos para que apenas administradores editem informações e adicionem participantes, com aprovação de ingresso quando disponível.

A revisão da Evolution usada neste projeto recebeu uma extensão autenticada para `updateJoinApprovalMode`. O script `rpg/nodered/tools/enable_join_approval.cjs` valida a versão, faz backup e aborta se as âncoras não forem compatíveis. Ele é uma manutenção avançada da imagem da Evolution, não um comando para jogador. Recriar um contêiner a partir da imagem original pode remover alterações internas; incorpore e valide a extensão em uma imagem própria antes de depender dela numa instalação nova.

### Exemplo de extensão em homologação

Com a função `dc` definida e na raiz, a aplicação do adaptador à versão compatível é:

```text
dc exec -T evolution_api node - \
  < rpg/nodered/tools/enable_join_approval.cjs
dc restart evolution_api
```

O script cria backup e deve recusar versões incompatíveis. Execute primeiro em uma cópia de homologação. Para conservar o resultado ao recriar o serviço, distribua uma imagem derivada validada; o Compose fornecido aponta para a imagem de base, não inclui automaticamente essa modificação.

## Prova de recebimento sem publicar no grupo
Mantenha `SEND_ENABLED=false`. Confira se a rota existe, se requisições sem segredo são recusadas e se um evento autenticado da instância e grupo de testes chega ao processamento. Use um grupo isolado antes da campanha. Uma instância conectada não comprova que webhook, fila e permissões funcionam.

# 07 — Variáveis e ativação dos serviços

## Onde configurar
Na instalação independente, `.env` alimenta a primeira aba. Depois, altere variáveis nas propriedades da aba no editor. Grupos salvos pelo dashboard prevalecem sobre os valores de base. Alterar `rpg/.env`, ligado à implementação anterior, não muda automaticamente o motor publicado.

## Ativação gradual
Primeiro configure banco e autenticação; depois conecte a instância e confira os grupos. Configure um provedor de IA se quiser narração. Habilite serviços opcionais somente após validar seus destinos e requisitos. Por último, mude `SEND_ENABLED` na aba para `true` e teste em um grupo separado.

`NARRATIVE_ENABLED` controla recursos narrativos estruturados; não substitui as chaves dos provedores. `DUNGEON_ENABLED`, `DUNGEON_EXPLORATION_ENABLED`, `MEDICAL_ENABLED`, `PAYROLL_ENABLED`, `WEEKLY_ANNOUNCEMENTS_ENABLED`, `ARENA_ENABLED` e `MODERATION_ENABLED` controlam áreas distintas. Agendas usam o fuso de São Paulo.

`COMBAT_5E_ENABLED` escolhe as regras de combate e `AFFINITY_KIT_ENABLED` escolhe as de afinidade; veja Regras de combate e reversão, no capítulo 13.

O relógio de masmorras usa `DUNGEON_HOURS`, normalmente `10,14,16,20`. A moderação depende também do grupo de punições e das permissões da instância para apagar mensagens. Não habilite avisos em destinos genéricos só porque o nome parece próximo do canal correto.

## Provedores
`LLM_ORDER` define a ordem dos provedores remotos configurados. Chave e modelo precisam estar presentes para o provedor ser elegível. Se houver falha de cota, transporte ou validação, a narração pública pode passar à alternativa; o resultado mecânico continua sendo o do motor.

Ollama é opcional. Instalar o modelo, disponibilizar a URL, aquecer e liberar são passos diferentes. A alternativa local só entra quando estiver carregada, pronta e explicitamente liberada. A ponte `rpg/ollama-bridge.compose.yaml` corresponde ao endereço e gateway da instalação atual; ajuste o gateway para outra rede, em vez de copiar cegamente o IP.

## Arcos privados
As prévias administrativas ficam em `/rpg/admin/arc-previews`; a análise aprofundada usa o endpoint de escrita `/rpg/admin/arc-previews/analyze`. Login e proteção de escrita são obrigatórios. O dossiê distingue origem declarada, cenas, resultados e complementos, com referências e aviso de desatualização.

`admin_arc_analyses` é separado da ficha e da outbox. Uma consulta não chama IA. O painel usa apenas a alternativa local por padrão; provedores externos exigem consentimento explícito para enviar os registros. Sem análise válida, conserva a anterior. Isso não libera missão, não concede bônus e não publica a prévia nos grupos.

# 08 — Dashboard e administração da campanha

## Autenticação e rotas
O editor é servido em `/admin/`. O dashboard é `/dashboard/clover`. Endpoints `/rpg/admin/*` são autenticados; respostas administrativas não devem ser publicadas via Socket.IO. Escritas exigem `X-RPG-Admin: 1` e origem compatível. Use HTTPS quando houver acesso remoto.

As chaves de IA, de banco e da Evolution não são campos da resposta do dashboard. Preserve `credentialSecret` e backups privados junto da configuração. Mudar a chave de armazenamento sem planejar a recuperação pode inviabilizar credenciais cifradas já existentes.

## Consultar e executar são ações distintas
Visão geral, jogadores, catálogos, economia, sessões, fluxo de mensagens e dossiês são consultas. Comandos administrativos confirmados podem alterar a campanha e produzir respostas públicas no grupo escolhido. Verifique a operação, o alvo e o destino antes de confirmar.

A identidade usada pelos comandos é o primeiro identificador em `ADMIN_JIDS`; a auditoria conserva também o login HTTP. Isso não permite ignorar requisitos de nível, provas, vagas ou bloqueios clínicos. O painel não é um editor livre de HP, mana ou ouro.

## Rotina diária
Confira o estado da instância, a fila, os encontros ativos, pendências de reação, internações e agenda. Em Fluxo de mensagens, acompanhe entrada, processamento, gravação, narração e entrega. Uma etapa sem observação não prova falha; cruzar com fila e estado atual evita reexecuções indevidas.

Em Sessões ao vivo, proponha ritmo e política de ausência. Cada participante precisa aceitar pelo próprio WhatsApp; o painel não substitui seu consentimento. Pausar ou retomar não deve refazer ataques ou sortear novamente os resultados.

## Moderação
Spam é tratado com suspensão de 48 horas pelas regras atuais. Links externos são excluídos quando a moderação está habilitada e a instância pode realizar a operação. O grupo Punição e Banimentos recebe os anúncios próprios. Banimento permanente exige prévia e confirmação, e cada tentativa de remoção precisa ser acompanhada.

Suspensão, remoção de grupos, bloqueio de comandos e aprovação de ingresso são mecanismos complementares. A visibilidade dos botões no painel não comprova que a Evolution tem todas as permissões necessárias no WhatsApp.

# 09 — Backup, restauração e mudança de servidor

## O que guardar
Guarde o dump do banco RPG, o banco Evolution quando necessário, o volume Node-RED com flows e credenciais, as instâncias Evolution, o `.env` privado e a chave de credenciais. Redis é cache e não substitui esses backups. Armazene também a revisão do código e os arquivos gerados correspondentes.

Exemplo no projeto independente, com `dc` definido:

```text
mkdir -p backup-clover
dc exec -T postgres pg_dump -U clover_admin \
  -d black_clover_rpg -Fc > backup-clover/rpg.dump
dc exec -T postgres pg_dump -U clover_admin \
  -d clover_evolution -Fc > backup-clover/evolution.dump
dc cp node_red:/data backup-clover/node-red-data
dc cp evolution_api:/evolution/instances backup-clover/instances
```

Proteja a pasta: flows e instâncias podem conter segredos. Para uma cópia consistente de arquivos em uma restauração planejada, pare os serviços que escrevem nesses volumes antes da cópia final. Faça backup também da configuração privada fora dos contêineres.

## Conferir o dump

```text
dc exec -T postgres pg_restore -l < backup-clover/rpg.dump
```

O comando lista o conteúdo do arquivo, sem restaurar. Teste a recuperação em uma instalação isolada antes de considerar o backup suficiente.

## Restaurar
Prepare volumes e bancos no servidor de destino. Mantenha Node-RED e o envio desligados enquanto restaurar o banco RPG e sua configuração. Para um banco de destino vazio e já criado:

```text
dc stop node_red
dc exec -T postgres pg_restore -U clover_admin \
  -d black_clover_rpg --no-owner < backup-clover/rpg.dump
```

Em um banco que já contém dados, planeje a substituição antes de executar um restore; o exemplo de banco vazio não deve ser usado como mesclagem de duas campanhas. Restaure também `/data` com proprietário compatível com o usuário Node-RED, as instâncias necessárias e a chave de credenciais.

Ao mudar a senha do papel do banco, alinhe a conexão salva na aba. Verifique grupo por grupo e ative o envio só depois de confirmar que a máquina antiga não continua operando a mesma campanha. Não remova volumes como forma de “corrigir” conexão: isso apaga o estado persistente.

# 10 — Atualizações e desenvolvimento

## Alterar a fonte correta
Regras e fórmulas ficam em `src/*.js`; itens, técnicas e registros do catálogo ficam em `src/catalog.json`; funções de persistência ficam nos SQL; interface e endpoints ficam em `dashboard`. Edite essas fontes e gere o flow. Editar apenas uma cópia do Function no editor pode fazer os quatro agentes divergirem.

Antes de regenerar, preserve o pacote público anterior como baseline. O gerador não publica sozinho. Teste os módulos afetados e então prepare um patch com `baseline`, `updated` e um `label` curto.

```text
cp rpg/nodered/black-clover-completo.json /tmp/clover-baseline.json
python3 rpg/nodered/tools/build_flow.py
```

`tools/update_flow.js` compara os campos de execução com a revisão atual, recusa conflitos, preserva variáveis existentes e salva backup em `/data/rpg-backups`. Ele deve ser executado dentro do Node-RED com o patch disponível. Não use ferramentas de deploy forçado como procedimento normal.

O fluxo em produção pode ter diferenças em relação ao pacote do repositório. Publique apenas a sua mudança sobre o fluxo ativo: baixe o fluxo, aplique nele a diferença entre o pacote anterior e o novo e use o fluxo baixado como `baseline`. Enviar o pacote inteiro pode desfazer ajustes feitos no servidor.

O patch também exige `announcement` com `key` e `body`, ou `announcement_exemption` com o motivo, quando o responsável dispensar o aviso. O script confere o destino antes do deploy e coloca o aviso na fila depois da publicação. Veja Avisos de atualização, no capítulo 13.

## Banco e verificação após atualizar
Depois de cada deploy, confirme no PostgreSQL que as funções novas existem no schema `public`. O SQL de preparação roda ao fim da publicação; se ele não concluir, execute-o pelo nó Inicializar PostgreSQL antes de liberar o recurso. Bancos usados em testes podem conter cópias das mesmas funções em outros schemas.

O bootstrap da nova imagem é aplicado na inicialização quando sua revisão muda. Em atualizações de uma instalação existente, confira a migração SQL e os catálogos explicitamente. Habilitar um novo comando no flow sem atualizar sua função ou tabela no banco pode deixar a interface disponível e a operação indisponível.

Encontros podem conservar uma versão de regras e cópias de catálogos. Uma atualização de código não deve migrar silenciosamente um combate que já começou. Comprove em testes a preservação da versão anterior.

## Testes
Testes puros podem ser executados com Node.js:

```text
node rpg/nodered/tests/weapon-arsenal.test.js
node rpg/nodered/tests/arc-coherence.test.js
node rpg/nodered/tests/arc-previews.test.js
node rpg/nodered/tests/basic-attacks.test.js
```

Alguns testes dependem dos módulos instalados em `/data/node_modules` e devem rodar num contêiner preparado. Testes SQL precisam de `DATABASE_URL` apontando para uma base de testes e usam schemas descartáveis. Não direcione cargas de teste ou remoção a uma campanha real.

Valide o caminho completo com Evolution simulada antes do grupo de homologação. Depois confira autenticação, entrada, regras, persistência, fila e resposta real. A aprovação de testes simulados não comprova permissões ou exibição em todos os clientes WhatsApp.

# 11 — Diagnóstico por sintoma

## Nenhuma resposta nos grupos
Confira se a Evolution está `open`, se a URL do webhook existe, se o evento chega com segredo, se instância e JID estão na configuração efetiva e se o envio está habilitado. O nome do grupo não é o identificador. Uma rota `/webhook/whatsapp` ausente pode devolver 404 mesmo com o WhatsApp conectado.

## Existe resposta no banco, mas não no WhatsApp
Consulte a outbox, as tentativas, a reserva, o destino e a conexão Evolution. Verifique se o número participa do grupo e pode enviar. `SEND_ENABLED=false` conserva a fila sem entregar. Não repita um ataque para tentar recuperar sua narração.

## Dashboard com 401, 403 ou página sem dados
401 pede autenticação; 403 pode indicar escrita sem cabeçalho ou origem incompatível. Confira a instalação do adaptador `rpg-admin-http`, a senha do editor, o caminho do módulo de autenticação e a API de visão geral. Em uma instalação compartilhada, um middleware do ERP pode precisar encaminhar as rotas RPG sem bloquear sua autenticação própria.

## Tipos de nó desconhecidos
Instale Dashboard 2.0, contrib PostgreSQL e os adaptadores locais antes de importar ou publicar. Reinicie para carregar nós personalizados. Não substitua Dashboard 2.0 pelo pacote antigo só porque ambos exibem “dashboard” no nome.

## Narração falha ou análise de arco recusada
Leia o status do provedor e confira chave/modelo. 429 indica limite ou cota; 413 pode indicar orçamento de tokens. Uma resposta pode ser JSON válido e ainda conter fontes inválidas ou estar incompleta. A validação deve preservar a prévia anterior em vez de aceitar dados incorretos.

Para análises privadas, confirme autorização externa ou disponibilidade local. A origem e as cenas são declarações; não devem ser promovidas a fatos só para fazer o validador aceitar a resposta. Ajustes de orçamento e formato ficam no circuito privado do painel.

## Foto, descrição, remoção ou exclusão recusada
Confirme administração no grupo ou comunidade correta. A falha de uma operação remota não equivale a uma mudança concluída. As permissões do motor e do WhatsApp são verificações separadas; acompanhe a confirmação da API e o estado final.

# 12 — Documentação, publicação e manutenção dos PDFs

## Dois documentos de públicos diferentes
O Livro do Jogador contém sistema, regras e uso dos canais. O Manual Técnico contém instalação, infraestrutura, configuração, administração e recuperação. Não inclua análises privadas dos jogadores em nenhum PDF público.

## Gerar os arquivos
Instale ReportLab no ambiente de documentação e as fontes FreeSerif/DejaVu. Poppler fornece `pdftotext`, `pdftohtml`, `pdfinfo` e renderização para conferência. Em Debian/Ubuntu, os pacotes de fontes são `fonts-freefont-ttf` e `fonts-dejavu-core`; Poppler é `poppler-utils`.

```text
python3 -m venv .venv-docs
.venv-docs/bin/pip install reportlab
RPG_BOOK_DATE=2026-12-26 .venv-docs/bin/python \
  rpg/tools/build_player_book_pdf.py
RPG_BOOK_DATE=2026-12-26 .venv-docs/bin/python \
  rpg/tools/build_technical_manual_pdf.py
```

Antes de gerar o livro, atualize as duas fontes calculadas a partir do código:

```text
node rpg/tools/manual_bestiary_reference.js \
  > rpg/docs/bestiario-referencias.json
node rpg/tools/build_command_catalog.js
```

A primeira recalcula os exemplos das criaturas; sem ela, uma criatura nova interrompe a geração do livro. A segunda recria a lista de comandos por canal a partir do `/menu`.

O arquivo `rpg/docs/livro-jogador.md` é gerado: edições feitas nele se perdem na geração seguinte. Altere `rpg/tools/book_content.py`, `book_revision.py`, `player_book_content.py` ou o guia correspondente em `rpg/docs`. O filtro do livro retira a linha inteira quando ela cita um comando administrativo; mantenha regras de jogador e de administrador em linhas separadas.

O parser Markdown usado pelos geradores é fornecido na pasta de ferramentas. Ajuste a data editorial ao publicar outra revisão. A fonte do jogador é selecionada por `player_book_content.py`; a técnica está em `rpg/docs/manual-tecnico.md`, com o inventário público de variáveis anexado na geração.

Os catálogos guardam frases das regras de combate anteriores. O livro as troca sozinho; depois de gerar páginas de `rpg/docs` a partir de catálogos, execute `python3 rpg/tools/current_rules.py`.

## Conferir e distribuir
Execute `python3 rpg/tools/check_split_documents.py` depois de gerar os dois PDFs.

Valide texto pesquisável, sumário, links, números de página, presença dos catálogos e ausência de trechos de infraestrutura no livro. Confira comandos longos, caixas e tabelas por renderização. Arquive a edição anterior antes de substituir os dois PDFs principais.

Não distribua `.env`, exportações privadas, flows de execução ou backups junto dos PDFs. As imagens e prompts próprios estão em `rpg/assets/player-book`; a geração dos documentos não precisa de chaves de IA nem lê os segredos da instalação.

## Referências de infraestrutura
[Instalação oficial do Docker](https://docs.docker.com/engine/install/)

[Documentação do Docker Compose](https://docs.docker.com/compose/)

[Node-RED em Docker](https://nodered.org/docs/getting-started/docker)

[Documentação oficial da Evolution API](https://github.com/evolution-foundation/docs-evolution)

[Gemini: saída estruturada](https://ai.google.dev/gemini-api/docs/structured-output)

[Groq: raciocínio e orçamento de resposta](https://console.groq.com/docs/reasoning)

## Alcance da validação desta revisão
O ambiente existente foi usado como referência de versões e estrutura. O pacote independente foi acrescentado como roteiro de implantação separado; sua configuração Compose, a sintaxe dos scripts e o bootstrap são conferidos sem substituir a campanha em execução. A conexão de um novo número do WhatsApp, o QR e a entrega real dependem do operador e não são realizados ao gerar este manual.

# 13 — Recursos da campanha em operação

## Despertares pessoais em batalha
`src/awakenings.js` cria e conduz as batalhas dos níveis 30, 60 e 90; `src/awakening-generation.sql` prepara as missões. A cada 60 segundos, `rpg_awakening_tick` procura fichas elegíveis e coloca um pedido na outbox com `agent='awakening'`.

| Etapa | Função |
|---|---|
| Escolher registros | `rpg_awakening_evidence` reúne ações e cenas de missões concluídas. |
| Resumir | `rpg_awakening_digest` envia até 6 falas e 12 ações, com identificadores curtos. |
| Validar a resposta | `validateAwakeningProposal`, em `src/story-plan.js`, e `rpg_story_cache_awakenings`. |
| Lutar | `startBattle`, `nextPhase` e `finishBattle`, em `src/awakenings.js`. |

A IA escreve somente título, premissa, leitura do personagem e rival. Criaturas, HP, dano e prêmio são definidos pelo motor. São no máximo duas gerações por personagem ao dia. Depois de duas respostas inválidas no mesmo dia, o sistema entrega uma batalha padrão.

Os identificadores da geração incluem o dia e o número da tentativa. Ao liberar uma nova tentativa manualmente, não reutilize um número já gasto: o pedido repetido é ignorado e a etapa fica presa em `generating`.

`node rpg/nodered/tools/evaluate_awakenings.js` simula as lutas. Testes: `awakening-battle`, `awakenings`, `awakening-channel` e `awakening-generation` (este com banco exclusivo de teste).

## Promoções e cerimônias de posse
As patentes são concedidas automaticamente por nível, méritos e esquadrão aprovado. Vice-capitão, capitão e Rei Mago dependem de nomeação. A aba **Promoções** mostra requisitos, vagas e histórico, permite revisar o texto da cerimônia e envia a nomeação.

`src/ceremonies.js` detecta a mudança de cargo na gravação e cria um único aviso com chave `ceremony:` no Boletim. Pelo painel sai o texto revisado. Pelo WhatsApp, o aviso espera a redação por IA por até 180 segundos; se ela falhar, sai a versão pronta.

## Fotos dos personagens
O jogador envia a imagem em Fichas com a legenda `/foto`: JPG, PNG ou WebP de até 2 MB, cinco por dia. A imagem fica em `character_photos` e só é usada depois de aprovada na aba **Fotos**. A exclusão da ficha apaga a foto.

| Modo | Quando a foto aparece |
|---|---|
| off | Nunca. |
| special | Primeira ação do combate, crítico, técnica mais forte, vitória, perfil, subida de patente e cerimônia. |
| all | Em todas as ações, exceto menus. |

Falha na consulta ou no envio da imagem não impede a entrega do texto.

## Envios pendentes
Cada mensagem tem no máximo duas tentativas automáticas. Depois disso, aparece em **Envios** como pendência manual. **Enviar** autoriza mais uma tentativa. **Descartar** retira da lista sem entregar e grava `sent=2`, nunca `sent=1`. O anúncio de que um portal ainda depende não pode ser descartado.

| Valor de sent | Significado |
|---|---|
| 0 | Na fila ou em pendência manual. |
| 1 | Aceita pela Evolution; não confirma leitura. |
| 2 | Descartada pelo administrador. |

## Queda da conexão do WhatsApp
`src/whatsapp-connection.js` consulta a sessão a cada 10 segundos. Depois de duas leituras `close` seguidas, pede a reconexão com espera crescente de até 5 minutos. Se a Evolution devolver QR Code, a reconexão automática para e espera o pareamento manual. Sem leitura `open` nos últimos 35 segundos, os prazos de turno ficam parados e recomeçam com 3 minutos na volta.

## Eventos de fim de ano
| Evento | Período em São Paulo | Fonte |
|---|---|---|
| Natal em Dobro | 24/12 às 00h até 25/12 às 18h | `src/holiday-rewards.js` |
| Caixas de Natal | Ganhas de 24 a 31/12; abertas até 07/01 | `src/holiday-rewards.js` |
| Virada dos Portais | 31/12 às 00h até 02/01 às 00h | `src/holiday-rewards.js` |
| Mega da Virada | Vendas de 15/12 até 31/12 às 21h | `src/mega.js` |

A Mega exige `BANK_GROUP_JID` e 25.000 moedas disponíveis no Tesouro. A reserva, os bilhetes e o prêmio passam pelo livro econômico, em `src/economy.sql`. Sem bilhete elegível no sorteio, o valor retorna ao Tesouro.

## Regras de combate e reversão
O combate no estilo D&D 5e fica em `src/combat-5e.js`: trajes, resistências, HP de Vigor, fichas das criaturas e multiplicadores de portais, despertares, rituais, duelos e lutas solo. As regras para jogadores estão em `rpg/docs/combate-5e.md`.

`COMBAT_5E_ENABLED`, na aba do flow, liga essas regras somente com o valor `true`. Sem a variável, valem as anteriores. A troca espera não haver luta aberta em Aventuras, Masmorras, Arena ou Despertares; até lá, todos os canais continuam na regra em que as lutas começaram. O estado registra `combat_5e=1` quando a regra nova está ativa.

Na troca, cada ficha recebe 10% do HP de nível por ponto de Vigor, com a mesma porcentagem de HP. O valor somado fica em `vigor_hp`; `max_hp` já o inclui. Mudanças de nível, atributo ou joia são recalculadas no comando seguinte, fora de luta. A escolha de `/traje` fica em `traje`; sem ela, vale o traje de maior soma.

Para voltar às regras anteriores, mude a variável para `false` e publique a aba. O HP de Vigor é retirado por inteiro no próximo comando ou tarefa automática sem luta aberta. Prefira essa forma a restaurar um backup de flows, que não reverte as fichas.

A dificuldade de quests, aventuras, masmorras e expedições fica na tabela `DESAFIO` de `src/combat-5e.js`: um multiplicador de HP e dano por atividade, nível e tamanho do grupo. `ESTILO` ajusta lutas individuais pela especialização, `SALAS` define o peso de cada sala, com as duas primeiras mais fortes para grupos pequenos e `BARREIRA` limita a barreira contra criaturas. O encontro grava `desafio_version=1`; lutas já abertas mantêm os números com que começaram. Para recalibrar, use `experiments/desafio/calibrar.js`, que roda só com personagens sintéticos.

As afinidades com passiva e ativa ficam em `src/affinity-kit.js`, com os dados de 97 atributos em `src/affinity-kit-catalog.js`; os outros sete têm regra própria no primeiro arquivo. `AFFINITY_KIT_ENABLED` liga essas regras somente com o valor `true`. Cada luta grava `affinity_kit=1` ao começar e termina na regra em que começou, então a troca não precisa esperar as lutas abertas. Nada muda nas fichas: para voltar às manifestações anteriores, mude a variável para `false` e publique a aba.

Ao alterar valores ou textos, execute `node rpg/tools/build_affinity_docs.js` para refazer `rpg/docs/afinidades.md`, usado pelo Livro do Jogador, e depois gere os PDFs. As medições estão em `rpg/nodered/experiments/afinidades/README.md`.

A visão SQL `character_combat_stats` ainda calcula defesas pela fórmula anterior. O jogo não a consulta; não a use em relatórios.

Para conferir antes de publicar:

```text
node rpg/nodered/tests/combat-5e.test.js
node --test rpg/nodered/experiments/combate-5e/regras.test.js
node rpg/nodered/experiments/combate-5e/simular.js 30
```

O primeiro cobre a chave, a troca, a reversão e `/traje`; o segundo, as fórmulas; o terceiro simula as lutas. Os testes antigos de combate continuam verificando as regras anteriores.

## Bestiário e curva de XP
As criaturas ficam em `BESTIARY`, no `src/catalog.json`. Depois de alterar o catálogo, sincronize a tabela do painel com `tools/update_bestiary_db.js`, usando `DATABASE_URL`, e recalcule as referências do livro com `node rpg/tools/manual_bestiary_reference.js`, gravando a saída em `rpg/docs/bestiario-referencias.json`. Criaturas com `dungeon_boss_only` só aparecem como chefes de masmorra de nível 3 ou na última fase do despertar NV90. Mantenha a atribuição ao SRD 5.2 (CC-BY-4.0) em qualquer publicação do bestiário.

`src/progression.js` concentra a exigência de cada nível e o XP por missão. Fichas da regra antiga são convertidas uma única vez, preservando o nível e a porcentagem de avanço; o marcador é `xp_curve=2`.

## Avisos de atualização
Toda atualização validada é anunciada no grupo de `ANNOUNCEMENT_GROUP_JID`. Deploys levam o aviso no próprio patch. Para documento ou recurso sem deploy, use dentro do contêiner Node-RED:

```text
node announce_update.js /tmp/aviso.json
```

O JSON tem `key` e `body`. A chave é única por atualização: a mesma chave com outro texto é recusada e não gera um segundo envio. Só considere o aviso enviado quando a outbox mostrar `sent=1` para `project-update:` seguido da chave.

## Descrições dos grupos
Os textos ficam em `rpg/docs/grupos/descricoes-whatsapp.json`, com até 2.048 caracteres cada. `tools/sync_group_descriptions.cjs` recebe um JSON com os grupos a alterar, guarda as descrições anteriores em `/data/rpg-backups`, aplica as mudanças e confere o resultado na Evolution. Envie somente os grupos que deseja mudar.
