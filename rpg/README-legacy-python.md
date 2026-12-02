> Documento histórico do motor Python, preservado como referência. A execução atual está no Node-RED; veja README.md.

# Mestre Black Clover para WhatsApp

Primeira versão executável para dois grupos: fichas e encontros. Usa a Evolution API já instalada neste PC, na rede `tuxtech-erp_backend`, e um novo serviço `rpg-master`. Não altera fluxos do Node-RED nem o banco do ERP. O arquivo `workerflow.json` é um fluxo n8n/Telegram/D&D; não é importável diretamente no Node-RED e não foi usado como regulamento.

O estado de personagens e encontros fica no banco `black_clover_rpg`, dentro do PostgreSQL existente (`tuxtech-erp-postgres_erp-1`). O RPG usa o usuário exclusivo `black_clover_rpg_app`, sem privilégios administrativos. O banco do ERP não foi alterado. Redis não é dependência desta versão. O SQLite original permanece no volume `black-clover-rpg_rpg_data` como cópia anterior à migração; o simulador continua usando SQLite temporário.

## Estado atual

- Criação de personagem no nível 1, história, três atributos iniciais, grimório e feitiço inicial padronizado.
- Fichas persistentes no PostgreSQL, dois treinos diários por personagem, XP de atributo e avanço até atributo 5.
- Inventário e moedas por jogador, recompensas por vitória e extrato consultável por `/historico`.
- Missões solo ou de 2–8 personagens, duas dificuldades, quatro cenários, rodadas, dano, defesa, mana, retirada e resgate.
- +1 XP por vitória e progressão de personagem até nível 100; o marco NV5 é aplicado uma única vez.
- Gemini para narrativa, Groq como alternativa; modelos e chaves são configuráveis. Se ambos falham, o registro mecânico continua disponível.
- Webhook autenticado, grupos permitidos, uma ficha por remetente, deduplicação persistente e fila de saída.
- Envios desativados inicialmente. As APIs de IA só são chamadas quando há entrega habilitada e uma chave/modelo configurados.

Foi localizada a instância `daniel-1-15d3a847`, já conectada, e você escolheu utilizá-la. Seu nome e a chave da Evolution foram preenchidos no `.env` local protegido. O webhook existente aponta para `http://node_red:1880/webhook/whatsapp` e foi preservado. Os dois grupos ainda não existem. Não foi feito teste real contra Gemini, Groq ou mensagens de WhatsApp.

## Fontes e adaptações

Referências: [Sistemas](https://rpgblackclover.wixsite.com/bcrpg/sistemas), [Perícias](https://rpgblackclover.wixsite.com/bcrpg/per%C3%ADcias), e [Manual Ampliado arquivado](docs/arquivo/Manual_Ampliado_Black_Clover_RPG.pdf). A extração do PDF está em `docs/manual-consulta.txt`.

As fontes diferenciam nível geral de nível de atributo e deixam vários valores dependentes da Base ou de imagens. O proprietário autorizou adaptações nesta conversa. As fórmulas abaixo são regras desta campanha, não uma reprodução exata das tabelas originais.

| Área | Regra implementada | Origem |
|---|---|---|
| Nível inicial | Sempre 1 | Instrução do proprietário; fonte mostra NV00 |
| Atributos iniciais | Três diferentes em 1; restantes 0 | Site/manual |
| HP | 750 | Base usada nas fontes |
| Mana inicial | 850 + 100 × M | Marco NV1 e escala local para M |
| Golpe físico | 150 + 100 × F | Escala local baseada nos exemplos e marco NV1 |
| Feitiço inicial | Projétil elemental, dano 200 + 100 × P, custo 100 | Feitiço local padronizado |
| Vigor | Subtrai 100 × V; dano mínimo 0 | Escala local baseada no exemplo |
| Defesa | Uma ação; reduz pela metade o dano após Vigor até o próximo turno | Adaptação |
| Acerto | Automático; com iniciativa, alcance, Av e reação dos jogadores no combate v2 | Adaptação explícita |
| Treino | Dois/dia em America/Sao_Paulo; +1 XP/treino; narrativa mínima de 40 caracteres | Limite diário da fonte; validação e ganho locais |
| XP de atributo | 3, 5, 10, 15, 25 | Perícias/manual |
| XP de missão | Vitória +1; nível atual ×3 XP para subir; máximo NV100 | Adaptação |
| NV5 | Soma 100 ao dano e 150 à mana máxima | Marco da fonte, interpretação cumulativa local |
| Descanso | Recuperação integral somente fora de encontros | Adaptação |
| Derrota | HP 0 ou Mana 0 incapacita; sem morte automática | Mana 0 da fonte; resgate e HP adaptados |
| Grimórios | Dez elementos; três trevos; escolha direta | Catálogo local, não sorteio original 1–220 |

NV1 mantém o feitiço inicial de aprendiz; nível do feitiço não é nível do personagem. Elementos têm o mesmo efeito mecânico inicial, evitando vantagem por escolha estética. História e descrição livre nunca concedem poder por si só.

Feitiços personalizados, cura, barreiras, efeitos de equipamentos, uso/comércio de itens, habilidades especiais e especializações ainda não estão implementados. Chegar a atributo 5 não concede automaticamente efeitos ainda indefinidos. O motor rejeita ações fora do conjunto disponível. A campanha está pronta para um piloto com essas adaptações, não para afirmar cobertura integral do regulamento original.

## Como a dificuldade funciona

O planejador estima o dano de uma rodada do grupo a partir das fichas reais. Os inimigos recebem HP total para aproximadamente quatro rodadas no normal ou seis no difícil. Há um inimigo por jogador, com uma ação cada em sua posição na iniciativa; inimigos derrotados deixam de agir. A pressão inicial é de 10% ou 13% do HP atual do grupo por rodada antes de defesa, ajustada pelo Vigor mediano.

Os números dos inimigos são fixados ao iniciar a missão. Não há aumento oculto de HP, mudança de dano no meio do encontro nem resultado escolhido pelo modelo. Alvos inimigos são sorteados pelo servidor e o registro mostra o dano aplicado. Concentração de ataques pode derrubar alguém; defender, priorizar alvos e recuar fazem diferença. Personagens com HP ≤35% ou sem mana não iniciam missão.

É uma estimativa inicial, não garantia matemática para toda composição ou estratégia. Os testes cobrem solo, duplas, quatro e oito personagens, incluindo composições ofensivas e defensivas. Ajustes futuros devem considerar os resultados reais dos pilotos. A retirada é garantida nesta primeira versão. Jogadores e inimigos seguem a iniciativa; `/fim` encerra o turno do jogador. Ataques podem abrir uma reação antes do dano. Não há avanço automático por tempo. Um administrador pode encerrar uma mesa parada com `/encerrar`.

## Testar sem WhatsApp

```bash
cd "/home/daniel/Documentos/Mestre whatsaap/rpg"
python3 simular.py
```

Digite:

```text
/criar Yuno | Vento | F D P
/historia Vim de uma vila e quero proteger as famílias da fronteira.
/ficha
aventura
/entrar
/iniciar normal
/acao magia 1 Lanço uma rajada contra o guardião.
/status
```

O simulador usa um banco temporário, sem rede e sem chaves. Para voltar ao grupo de fichas, digite `ficha`. Para fechar, `sair`.

## Conectar a Evolution

1. Nesta instalação, use a instância `daniel-1-15d3a847`, conforme sua escolha. Eventos `fromMe` são ignorados para evitar loops; o administrador que envia comandos precisa ser outro participante. O mesmo número do bot não consegue jogar por mensagens enviadas por ele próprio nesta versão.
2. Crie dois grupos no WhatsApp: por exemplo, `Black Clover — Fichas` e `Black Clover — Aventuras`. Adicione o número conectado à Evolution.
3. Obtenha os JIDs exatos dos grupos pela listagem de grupos da Evolution (terminam em `@g.us`) e o JID dos administradores a partir dos participantes recebidos no webhook. Nomes de exibição e números escritos no texto não concedem permissão. Se a instância usar `@lid`, use esse identificador exato.
4. Edite `.env` localmente e preencha `EVOLUTION_INSTANCE`, `EVOLUTION_API_KEY`, os dois campos `*_GROUP_JID` e `ADMIN_JIDS`. O arquivo já contém um segredo aleatório para o webhook e fica com permissão 600.
5. Preencha `GEMINI_API_KEY` / `GEMINI_MODEL` e `GROQ_API_KEY` / `GROQ_MODEL`, escolhendo modelos disponíveis nas suas contas. `LLM_ORDER=gemini,groq` usa Groq como alternativa. Não é necessário usar os dois modelos em cada resposta.
6. **Para esta instância compartilhada**, mantenha o webhook existente no Node-RED. Importe `nodered-rpg-branch.json` no editor e conecte o nó `Somente grupos RPG` como uma saída adicional do receptor `POST /webhook/whatsapp`, preservando os fios existentes. No nó Function, preencha os dois JIDs e o segredo conforme as instruções do próprio nó. A ramificação encaminha apenas os dois grupos do RPG, usando o cabeçalho `x-webhook-secret`; não inclua um segundo nó HTTP Response. Essa etapa ainda não foi aplicada ao fluxo em execução. Se futuramente usar uma instância dedicada, o destino direto será `http://rpg-master:8091/webhook/evolution`, evento `MESSAGES_UPSERT`, `byEvents=false`, `base64=false`, com o mesmo cabeçalho. O endpoint `/webhook/find/{instancia}` foi confirmado nesta instalação 2.4.0-rc2.
7. Defina `SEND_ENABLED=true` e recrie apenas o serviço do RPG:

```bash
docker compose -p black-clover-rpg up -d --build
curl http://localhost:8091/health
```

No grupo de fichas, use `/ajuda`, `/regras` e `/criar`. No grupo de aventura, cada jogador usa `/entrar`; o administrador inicia com `/iniciar normal`. O bot processa apenas os grupos autorizados e mensagens iniciadas por `/`. Áudio, imagem e conversa comum são ignorados nesta versão. O endpoint fica acessível no PC em `127.0.0.1:8091`; a Evolution acessa pela rede interna Docker.

Não é necessário reiniciar a stack do ERP. Node-RED pode rotear eventos para esse webhook, preservando corpo e cabeçalho, mas o caminho direto Evolution → RPG já funciona sem importar fluxos.

## Verificações e operação

```bash
python3 -m unittest discover -s tests -v
docker compose -p black-clover-rpg ps
docker compose -p black-clover-rpg logs --tail 30
```

Reiniciar o container preserva fichas e encontros no PostgreSQL. O backup atual deve incluir o banco `black_clover_rpg` com `pg_dump`. Não remova o volume do PostgreSQL. O volume `black-clover-rpg_rpg_data` conserva o SQLite anterior à migração; ele não recebe as novas atualizações. Não volte ao SQLite antigo sem uma migração inversa, pois isso perderia os avanços posteriores.

A entrada e a atualização do estado são transacionais; eventos repetidos não repetem ações. A saída tem até oito tentativas com espera crescente. Timeouts após a Evolution aceitar um envio podem resultar em resposta duplicada, pois não há confirmação idempotente de entrega nesse cliente; o estado mecânico continua sem duplicação. Entregas que esgotam tentativas exigem inspeção local do outbox. O webhook não aceita mensagens privadas ou de outras instâncias.

O modelo recebe o registro textual da resposta, incluindo nomes de personagens e cenas, para produzir ambientação. Não recebe chaves, JIDs ou banco completo. A narrativa gerada não tem acesso de escrita ao estado. Contadores, resultados e recursos válidos são sempre os do bloco `Registro do encontro`; a prosa do modelo pode errar e deve ser tratada como apresentação.

O arquivo `.env` contém credenciais: não compartilhe e não envie ao repositório. O script de construção exclui esse arquivo da imagem. Esta instalação não publica site nem envia mensagens enquanto `SEND_ENABLED=false`.


## PostgreSQL, histórico e tesouros

A variável `DATABASE_URL` está no `.env` protegido. O serviço verifica a conexão em `/health`; a resposta inclui `database: postgresql`. Cada mensagem atualiza o estado, as projeções por jogador, o histórico, a deduplicação e a fila de resposta na mesma transação. A linha do estado é bloqueada durante a atualização para evitar alterações simultâneas conflitantes.

| Tabela | Conteúdo |
|---|---|
| `state` | Snapshot completo de personagens, formação e encontro ativo |
| `characters` | Uma ficha por `player_jid`, incluindo HP, mana atual/máxima, XP, nível e atributos |
| `inventory` | Quantidade de cada tesouro e moedas por jogador |
| `character_events` | Data, comando e valores anteriores/posteriores por jogador; dano causado registrado separadamente |
| `inbox` | Identificadores já processados; evita repetir ações e recompensas |
| `outbox` | Respostas e tentativas de entrega |

As tabelas `characters` e `inventory` são projeções atualizadas transacionalmente pelo motor; não edite diretamente, pois o snapshot é a fonte do estado. Novos comandos administrativos devem usar o motor para manter a consistência. JIDs são dados pessoais e não devem aparecer em saídas públicas.

`/historico` mostra as dez últimas alterações do próprio jogador, com horário de São Paulo. Mudanças nas fichas dos alvos também são registradas, mesmo quando a ação veio de outro participante. Não há reconstrução retroativa de histórico detalhado que não existia no SQLite anterior; os recursos e as fichas disponíveis são preservados.

Recompensa local v1: vitória normal rende **25 moedas e 1 Cristal de mana por participante que não fugiu**; difícil rende **50 moedas e 1 Cristal**. É uma adaptação autorizada, não uma tabela oficial do site. O cristal é apenas um tesouro inventariado nesta versão, sem uso para restaurar mana. `/inventario` mostra os saldos; `/ficha` mostra recursos e XP; `/status` mostra o encontro. Repetir o webhook de uma vitória não repete os ganhos.

A migração está em `app/migrate.py`: lê o SQLite em modo somente leitura, copia snapshot, inbox, outbox e eventos existentes, materializa fichas/inventários e ajusta a sequência da fila. Recusa um destino já preenchido e desfaz toda a transação em caso de falha. O provisionamento em `tools/provision_postgres.py` cria somente banco e usuário do RPG; recusa colisões e não exibe senhas.

Os testes usam schemas PostgreSQL temporários exclusivos e removidos ao terminar. Para executá-los no mesmo ambiente do serviço:

```bash
docker compose -p black-clover-rpg run --rm --no-deps -v "$PWD/tests:/tests:ro" rpg-master python -c 'import os,unittest; os.environ["RPG_TEST_DATABASE_URL"]=os.environ["DATABASE_URL"]; r=unittest.TextTestRunner().run(unittest.defaultTestLoader.discover("/tests")); raise SystemExit(not r.wasSuccessful())'
```


## Esquadrões e missões

Implementados os nove esquadrões de Clover, ingresso aprovado por administrador, quadro com 43 quests e ranking por estrelas. [Tabela completa, recompensas e comandos](docs/quests.md); [catálogo CSV](docs/quests.csv). Contratos dão fama e méritos; operações mais difíceis concedem uma ou duas estrelas. Ganhos coletivos são aplicados uma vez, sem multiplicação pelo número de jogadores. As novas tabelas são `squads`, `quests`, `squad_members`, `quest_runs` e `squad_awards`.


Equipes de esquadrões diferentes agora podem realizar o mesmo contrato juntas. A divisão proporcional de fama/méritos é registrada no início e aparece no anúncio e em `/status`. Estrelas são concedidas integralmente por esquadrão com pelo menos um representante que não fugiu. O banco usa `quest_run_squads` para as cotas e uma chave composta `(run_id,squad_id)` em `squad_awards`; o histórico antigo é preservado. Veja o exemplo completo em [missões conjuntas](docs/quests.md).


## Combate com iniciativa, movimento e reação

Novas missões usam o combate v2, com iniciativa persistida por D/I, movimento em metros, ação principal e reação por rodada, além de Av/Desc. Leia [as regras completas, tabela de Av e exemplos](docs/combate.md). Encontros antigos permanecem na v1 até serem encerrados. O exemplo do simulador requer `/fim` depois da ação; quando houver ataque pendente, use `/reagir aceitar`, `/reagir esquiva` ou `/reagir barreira`.


## Carreira, estágios e arcano

Implementados níveis até 100, as 16 promoções de Aprendiz até Grande Cavaleiro, provas administrativas, nomeação de vice-capitão/capitão/Rei Mago, avaliação de estágio 9–0 e saga arcana com Selo Arcano jogável. Leia [a tabela completa e os comandos](docs/carreira.md). Há agora 22 contratos especiais e 21 operações diárias; `/quests diarias` mostra estas últimas. Novas projeções SQL: `character_careers` e `command_offices`. Nenhuma patente, estágio ou cargo é concedido apenas por alcançar nível.
