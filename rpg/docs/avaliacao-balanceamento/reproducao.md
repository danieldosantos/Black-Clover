# Como reproduzir a avaliação

Os ensaios usam personagens sintéticos e não publicam mensagens. Os números são uma referência da revisão de 08/11/2026; compare os hashes de `manifesto.json` antes de reproduzir. Mudanças nas regras ou estratégias exigem uma nova avaliação.

## Combate, Arena, progressão e casos-limite

Nesta instalação, o Node.js e os módulos necessários estão disponíveis na imagem do Node-RED. Na raiz do projeto:

```bash
docker run --rm --volumes-from tuxtech-erp-node_red-1:ro \
  -v "$PWD/rpg/nodered:/work:ro" \
  -v "$PWD/rpg/docs/avaliacao-balanceamento:/output" \
  -e AUDIT_OUTPUT=/output -e AUDIT_SAMPLES=40 \
  --entrypoint node nodered/node-red:4.1.1 \
  /work/tools/evaluate_balance.js
```

Com o mesmo comando, substitua o último caminho, uma execução por vez:

- `/work/tools/evaluate_arena.js`: 2.400 duelos e 720 combates de masmorra 3; `AUDIT_ARENA_SAMPLES=100` é o padrão.
- `/work/tools/evaluate_edge_cases.js`: 1.000 combates de grupos heterogêneos e uma busca da reprodução de posição.
- `/work/tools/evaluate_progression.js`: XP, promoções, treinamento, recursos e indisponibilidade.

`AUDIT_SAMPLES` reduz a amostra do primeiro ensaio para diagnóstico, mas o relatório consolidado desta revisão pressupõe 40. Não confundir resultados de uma amostra reduzida com os publicados.

O código injeta sementes e um relógio de teste nas regras. O sorteio da campanha publicada não é substituído. Posições e ações dos bots passam pelas validações do motor. Uma regra recusada causa erro do ensaio; não é contada como vitória ou derrota silenciosamente. Combates sem fim em 60 rodadas são identificados como censurados, não convertidos em derrota.

## Economia em banco descartável

A avaliação de economia aceita somente o host **clover-balance-tests-pg**, para evitar execução acidental na campanha. O banco começa vazio e é removido ao terminar. A senha abaixo é exclusiva do ambiente descartável.

```bash
docker run --rm -d --name clover-balance-tests-pg \
  --network tuxtech-erp_backend \
  -e POSTGRES_PASSWORD=balance-tests-only -e POSTGRES_DB=clover_tests \
  postgres:16-alpine

docker exec clover-balance-tests-pg pg_isready -U postgres -d clover_tests
```

Após a confirmação de disponibilidade:

```bash
docker run --rm --network tuxtech-erp_backend \
  --volumes-from tuxtech-erp-node_red-1:ro \
  -v "$PWD/rpg/nodered:/work:ro" \
  -v "$PWD/rpg/docs/avaliacao-balanceamento:/output" \
  -e AUDIT_OUTPUT=/output \
  -e DATABASE_URL=postgresql://postgres:balance-tests-only@clover-balance-tests-pg:5432/clover_tests \
  --entrypoint node nodered/node-red:4.1.1 \
  /work/tools/evaluate_economy.js

docker stop -t 1 clover-balance-tests-pg
```

O bootstrap inicializa tabelas e catálogos; somente o trigger de economia permanece habilitado nesse banco para isolar a contabilidade. Funções reais de salários, recompensas, loja, comércio e taxa de Arena alteram o estado sintético. Cada transição verifica `emitido = carteiras + Tesouro + retirado`. O extrato real verifica os snapshots de 30 e 90 dias. O ensaio separado de recompensa livre verifica sua categoria no ledger.

A simulação não roda o transporte WhatsApp nem cria outbox de mensagens de teste. Não é um ensaio de desempenho do sistema completo. Os dias simulados não equivalem aos timestamps reais dos lançamentos SQL durante a execução.

## Consolidar o relatório

Depois dos JSONs completos:

```bash
python3 rpg/nodered/tools/build_balance_report.py
```

O consolidado é `relatorio.md`. As tabelas vêm dos resultados, e o manifesto registra hashes das fontes e scripts. A observação agregada em `observacoes.json` é uma consulta pontual separada da campanha: sua atualização exige acesso local autorizado, sem exportar nomes, identificadores ou credenciais. Ela não participa da calibração sintética.

Nenhum desses comandos publica mudanças nas regras, no Node-RED ou no WhatsApp.

## Etapa P2 — ação, mana e composição

Esta avaliação usa arquivos separados em `p2/`, preservando os resultados históricos. Não precisa de banco, Redis, Node-RED em execução nem Evolution. O contêiner fica **sem rede**, sem volumes de produção e com fontes somente para leitura. Não parar ou reiniciar a instância da Evolution.

Na raiz do projeto:

```bash
mkdir -p rpg/docs/avaliacao-balanceamento/p2
docker run --rm --network none --user "$(id -u):$(id -g)" \
  -v "$PWD/rpg/nodered:/work:ro" \
  -v "$PWD/rpg/docs/avaliacao-balanceamento/p2:/output" \
  -e AUDIT_OUTPUT=/output -e AUDIT_SAMPLES=100 \
  --entrypoint node nodered/node-red:4.1.1 /work/tools/evaluate_p2.js

python3 rpg/nodered/tools/build_p2_report.py
```

Para verificar o instrumento:

```bash
docker run --rm --network none \
  -v "$PWD/rpg/nodered:/work:ro" \
  --entrypoint node nodered/node-red:4.1.1 /work/tests/p2-evaluation.test.js
```

Cada célula de combate usa as mesmas 100 sementes (`20261113 + índice`); o consumo do gerador pode divergir entre estratégias. Os ensaios controlados de ações usam 1.000 sementes por célula independentemente de `AUDIT_SAMPLES`. O JSON contém hashes do motor, catálogo e instrumentos. Amostra reduzida é somente diagnóstico e não deve ser apresentada como a avaliação completa. Personagens são sintéticos; nenhuma resposta é publicada em chats.
