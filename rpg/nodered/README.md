# Flow completo do RPG

A aba **Black Clover RPG · completo** já foi instalada neste PC. Atualize o editor e selecione essa aba; não precisa importar novamente. São 71 nós no pacote, incluindo a configuração PostgreSQL, e um Link Out adicional na aba do ERP. A antiga ramificação de dois nós pode permanecer desconectada.

## Agentes visíveis

Na parte inferior, depois de **PostgreSQL · reservar saída**, os quatro nós **Agente · ...** têm prompts editáveis para fichas, aventuras, quests e carreira. Eles se conectam a **Selecionar modelo · fallback automático**, aos nós HTTP **Gemini/Groq**, ao cache PostgreSQL e à **Evolution · enviar mensagem ao grupo**.

Os ramos superiores aplicam as regras em JavaScript. A IA não edita o banco nem escolhe resultados mecânicos. A resposta inclui o registro confirmado, mesmo se os provedores falharem.

## Entrada existente da Evolution

Os HTTP In `/webhook/whatsapp` e `/webhook/whatsapp/messages-upsert` mantiveram seus fios e ganharam uma cópia para o Link In da aba RPG. A cópia valida o cabeçalho `x-tuxtech-webhook-key`; não envia um segundo ACK. A URL do webhook na Evolution foi preservada.

Existe também `POST /rpg/evolution`, autenticado por `x-webhook-secret`. Em outra instalação, configure `UPSTREAM_WEBHOOK_HEADERS_JSON` para usar a entrada compartilhada, ou use o endpoint próprio. Não conecte uma origem sem autenticação à entrada interna.

## Menu de botões

Em um grupo habilitado, `/menu` envia até três botões nativos pela Evolution. A primeira versão oferece consultas sem alterar a campanha: ficha, perfil, inventário, missões, status, grimório, loja, duelos ou relações, conforme o grupo. O webhook aceita respostas Baileys `buttonsResponseMessage` e `templateButtonReplyMessage`; cada ID é validado por uma lista fechada e convertido em um comando existente, que continua sujeito às regras e permissões normais. IDs desconhecidos são ignorados. Os comandos `/` continuam funcionando.

O suporte foi testado com `evoapicloud/evolution-api:2.4.0-rc2`: a API aceitou a mensagem e os botões foram clicáveis no grupo de Fichas. Como a Evolution limita respostas rápidas a três botões por mensagem e o comportamento pode variar entre clientes, ações com parâmetros e fluxos maiores ainda não foram migrados. Verifique a exibição no grupo antes de depender dos botões.

## Configuração

Use as **Variáveis de ambiente da aba**, não o `.env` do servidor antigo:

| Variável | Uso |
|---|---|
| `DATABASE_URL` | Banco PostgreSQL do RPG |
| `EVOLUTION_URL`, `EVOLUTION_INSTANCE`, `EVOLUTION_API_KEY` | Instância WhatsApp |
| `SHEETS_GROUP_JID`, `ADVENTURE_GROUP_JID` | Grupos permitidos |
| `ADMIN_JIDS` | Participantes administrativos, separados por vírgulas |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Provedor principal padrão |
| `GROQ_API_KEY`, `GROQ_MODEL` | Provedor alternativo padrão |
| `LLM_ORDER` | Ordem inicial `gemini,groq` |
| `WEBHOOK_SECRET` | Segredo do endpoint próprio |
| `UPSTREAM_WEBHOOK_HEADERS_JSON` | Cabeçalho secreto da entrada compartilhada |
| `RULESET_APPROVED` | Adaptações autorizadas, atualmente `true` |
| `SEND_ENABLED` | O padrão público é `false`; a instalação local usa `true` |
| `COMBAT_VERSION` | Novos encontros usam `2` |

Uma exportação configurada contém essas variáveis. Mantenha-a privada. O arquivo `black-clover-completo.json` é público e não contém segredos; `black-clover-local.json` é privado e não deve ser compartilhado.

## Desenvolvimento

O runtime usa os nós padrão e `node-red-contrib-postgresql`, já instalado. Não requer módulos externos em Function, chamadas ao Python, shell ou outro servidor de regras.

Para regenerar os arquivos, a partir da raiz do projeto:

```bash
python3 rpg/nodered/tools/build_flow.py
```

Esse comando não publica alterações. As edições da aba já publicada não são sincronizadas automaticamente com os arquivos. Exporte sua aba antes de atualizar para preservar configurações e mudanças.

Testes JavaScript:

```bash
docker run --rm -v "$PWD/rpg/nodered:/work:ro" --entrypoint node nodered/node-red:4.1.1 /work/tests/rules.test.js
docker run --rm -v "$PWD/rpg/nodered:/work:ro" --entrypoint node nodered/node-red:4.1.1 /work/tests/button-menus.test.js
```

Teste de integração com um Node-RED isolado, schema PostgreSQL temporário e Evolution simulada:

```bash
docker run --rm --network tuxtech-erp_backend --volumes-from tuxtech-erp-node_red-1:ro --env-file rpg/.env -v "$PWD/rpg/nodered:/work:ro" --entrypoint node nodered/node-red:4.1.1 /work/tests/integration.test.js
```

O teste não publica portas nem envia mensagens reais. O instalador `tools/install.js` salva backup, verifica a revisão, modifica somente a nova aba e as conexões planejadas, e recusa sobrescrever uma aba RPG existente.

## Tom da narração

Os quatro agentes usam o bloco `LORE` em `src/nodes.json` para escrever cenas curtas para o WhatsApp. A orientação também chega ao narrador local e diferencia aliados e adversários pelos objetivos, conhecimentos e reações que cabem na cena. Os contratos de resposta, as regras do combate e os limites de cada agente continuam definidos no flow.

## Operação

**Inicializar PostgreSQL** é idempotente e não zera dados. O snapshot em `state` é a fonte do estado; não edite as projeções manualmente. Inclua o banco `black_clover_rpg` no backup por `pg_dump`. O SQLite antigo é apenas a cópia anterior à migração.

Não execute o sender Python em paralelo. As APIs de IA recebem a resposta textual, sem a conexão do banco ou os segredos da aplicação. O flow não possui Debug de mensagens completas. Tentativas e falhas de entrega ficam em `outbox`.


## Anúncio semanal

O ramo 3 verifica a agenda a cada 30 segundos, usando domingo às 10h de São Paulo no PostgreSQL. Ele gera os nove boletins diretamente dos registros, sem IA, e usa a fila da Evolution. `WEEKLY_ANNOUNCEMENTS_ENABLED=true` habilita; `ANNOUNCEMENT_GROUP_JID` é opcional e usa o grupo de aventuras quando vazio. `SEND_ENABLED` continua governando a entrega. [Detalhes e exemplo](../docs/boletim-semanal.md).


## Rolagens e ficha

O pacote de regras inclui Defesa de Combate com d20, bônus por nível, reações dos NPCs, atributos derivados e redistribuição inicial. A visão SQL `character_combat_stats` acompanha nível e atributos automaticamente. [Regulamento](../docs/defesas-e-ficha.md). Testes específicos: `tests/defense.test.js`; simulações reproduzíveis: `tests/defense-balance.js`.

## Redis e memória

O flow atual inclui o tipo local `rpg-context-cache`; instale `redis@4.7.1` no userDir, copie os arquivos `runtime/rpg-context-cache.js` e `.html` para `<userDir>/nodes/` e recarregue o Node-RED antes de publicar. O adaptador não exige habilitar módulos externos em Function. Veja [memória, configuração e limites](../docs/mestre-memoria.md).

## Painel administrativo

Dashboard 2.0: `http://localhost:1880/dashboard/clover`. Use o login do editor. Consulte [guia do painel](../docs/painel-administrativo.md) para ações, configuração dos grupos, instalação da autenticação e limites desta versão.

### Entrada do WhatsApp restaurada em 14/11/2026

O fluxo também atende `POST /webhook/whatsapp`, destino configurado na Evolution. Essa entrada valida `UPSTREAM_WEBHOOK_HEADERS_JSON` (ou `x-webhook-secret`) e encaminha ao mesmo filtro e à mesma deduplicação de `/rpg/evolution`. Mantém a requisição HTTP para devolver uma única resposta. A ausência dessa rota causava HTTP 404 e impedia as mensagens de chegar ao RPG, apesar da instância conectada. Verificação: chamadas autenticadas aceitas, chamadas sem credenciais recusadas e roteamento dos oito canais de comandos conferido sem publicar mensagens de teste.

## Punições administrativas

A aba **Punições** oferece suspensão por dias, prévia e confirmação de banimento, histórico e revogação. O grupo `PUNISHMENT_GROUP_JID` recebe os avisos; comandos são administrativos e ficam em Fichas. O bloqueio precede comandos, botões e narrativa; o processador persiste e confere as remoções dos grupos com a Evolution. [Regras e operação](../docs/punicoes.md).

Validação: `node tests/punishments.test.js`; integração isolada com PostgreSQL e Evolution simulada: `node tests/punishments.integration.test.js` com `DATABASE_URL` configurado.

## Moderação de mensagens

`MODERATION_ENABLED=true` recebe também mídia e texto livre dos canais configurados para detectar spam antes dos comandos. Links externos são apagados pela fila da Evolution; spam gera suspensão de 48h, com auditoria no painel. Imagens comuns e convites oficiais configurados são permitidos. [Critérios, funcionamento e testes](../docs/moderacao.md).

## Mentores nos treinos de atributo

Novos `/treinar F|D|V|P|I|M` sorteiam um NPC oficial disponível com especialidade no atributo. A resposta factual apresenta nome, confirmação e exercício; mentor e plano são persistidos na sessão e aparecem em `/treino` e no aviso de conclusão. `/treinar-com` preserva a escolha explícita. Uma hora, XP e limite diário seguem as regras existentes. [Guia de treinamento](../docs/treinamento.md).

Verificação: `tests/training-mentors.test.js`, `tests/timed-training.test.js`, `tests/official-npcs.test.js` e `tests/training-mentors.integration.test.js` (Node-RED, PostgreSQL temporário e Evolution simulada).

## Propriedades individuais dos 104 atributos · v2

Cada atributo possui um programa executável próprio, além do perfil compartilhado da ação `/afinidade`. O catálogo é gerado por `tools/build_unique_magic_catalog.js`; a auditoria exige 104 programas distintos sem considerar nomes ou diferenças meramente numéricas. `/magia`, o painel e o manual usam o mesmo catálogo. [Lista completa e limites](../docs/propriedades-magicas-v2.md).

Novos encontros recebem `magic_effects_version=2` e uma cópia das regras. Encontros existentes continuam no interpretador legado. Verificações: `tests/unique-magic.test.js`, `tests/all-magic-effects-v2.test.js` (312 combates), `tests/unique-magic.integration.test.js` (Node-RED/PostgreSQL temporários e Evolution simulada) e testes do interpretador legado.

## Promoções e cerimônias de posse

A aba Promoções (`dashboard/promotions.js`) mostra patentes, requisitos, vagas e histórico, e envia `/nomear` com o texto aprovado. `src/ceremonies.js` detecta a mudança de cargo na própria gravação e cria um único aviso `ceremony:` no Boletim. Pelo painel sai o texto revisado; pelo WhatsApp, o aviso espera a redação por IA (até 180 s) e, se ela falhar, sai a versão pronta. O texto usa só fatos da ficha e é recusado se citar números, missões, méritos ou outros personagens. Testes: `tests/ceremonies.test.js` e `tests/ceremonies.integration.test.js` (este com Node-RED e banco exclusivos de teste).

## Descarte de envios com falha

Na aba Envios, **Descartar** retira da lista um envio em Pendência manual sem entregá-lo: grava `sent=2` (nunca `sent=1`), preserva texto e tentativas e registra `descartar-informativo` na auditoria. O anúncio de que um portal de masmorra ainda depende não pode ser descartado. Teste: `tests/delivery-discard.integration.test.js` (banco exclusivo de teste em `DATABASE_URL`).

## Queda do WhatsApp

`src/whatsapp-connection.js` consulta a sessão da Evolution a cada 10 s. Após duas leituras `close` seguidas, pede `/instance/connect` com espera crescente (até 5 min); se a resposta trouxer QR Code, para e aguarda o pareamento manual. Sem leitura `open` nos últimos 35 s, os prazos de turno ficam parados e, na volta, recomeçam com 3 minutos. Testes: `tests/whatsapp-connection.test.js` e `tests/whatsapp-connection.integration.test.js` (este em container Node-RED isolado).

## Fotos dos personagens

O jogador envia uma imagem no grupo de Fichas com a legenda `/foto` (JPG, PNG ou WebP, até 2 MB, cinco por dia); `/foto remover` apaga. A imagem fica em `character_photos` e só aparece depois de aprovada na aba **Fotos** do painel. A exclusão da ficha apaga a foto.

Modos: `off`, `special` (primeira ação de cada combate, crítico, técnica mais forte, vitória, `/perfil`, subida de patente e cerimônia de posse) e `all`. Crítico e técnica mais forte respeitam 60 segundos entre fotos. A mensagem vira legenda quando tem até 1.000 caracteres; acima disso, a foto sai com um título e o texto segue logo depois. Se a consulta ou o envio da foto falhar, o texto sai normalmente. Menus continuam sem foto.

Testes: `tests/character-photos.test.js` e `tests/character-photos.integration.test.js` (banco exclusivo de teste).
