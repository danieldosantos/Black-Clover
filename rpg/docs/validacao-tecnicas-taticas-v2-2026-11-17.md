# Reformulação de todas as especializações — validação de 17/11/2026

91 técnicas refeitas: 3 compartilhadas, 17 de Destruição, 17 de Proteção, 18 de Controle, 18 de Mobilidade e 18 de Recuperação. IDs, marcos e nomes personalizados preservados. O catálogo anterior de 91 entradas permanece no pacote. Todas as técnicas atuais possuem função, programa executável, orçamento de ação/movimento, alvos, custo, prazo, recarga e limites descritos no mesmo gerador usado pelo comando e pelo livro.

Novas batalhas usam `specialization_tactics_version=2` e uma fotografia do catálogo. Encontros iniciados anteriormente usam o catálogo v1 e a resolução anterior. Uma comparação entre o motor antigo e o reformulado executou 19 ações até a vitória e confirmou estados idênticos. A aventura real de Trevor e Shirou foi conferida ativa e sem marcador v2, preservada nas regras anteriores.

O jogador dispõe de `/rever-tecnica NIVEL ID` em Fichas/Grimório, uma vez por marco que já tinha escolhido antes da reformulação, fora de atividades. A escola principal, limites de secundária e exclusividade de cura/regeneração são revalidados. Escolhas novas não geram créditos; nomes antigos continuam salvos.

## Cobertura específica

- 91/91 técnicas executadas pela entrada de técnicas PvE.
- 85 executadas pela entrada real da Arena; G37/G43/G71/G73/G87/G95 exigem outro aliado e são recusadas ali sem gasto.
- Custos, ação principal, movimento e orçamento de recuperação conferidos em todo o catálogo.
- Escudos persistem após início da vez do aliado; redução de guarda não multiplica defender.
- Interceptação transfere HP ao protetor; respostas defensivas têm limite e não encadeiam.
- Âncora protege deslocamento forçado e integra as propriedades de atributos.
- Regeneração aplica um pulso por turno e não revive; resposta vital não impede incapacitação nem alta clínica.
- Erro no ataque mantém custo e recarga; comandos inválidos preservam estado.
- Reação PvP adia dano e efeitos até resposta, sem cobrar mana duas vezes.
- Transferência de mana custa mais do que entrega; tem limite de uma utilização.
- Abate pode preparar a próxima ofensiva, com restituição limitada.
- Zonas dependem de posição, expiram e não atravessam salas; recursos/recargas de personagens são preservados entre ondas.

Testes do catálogo e cenários repetidos em memória nos quatro nós publicados; não houve mensagens de teste ou alteração manual de fichas reais. Conferência no PostgreSQL: 91 definições v2. Painel HTTP 200. Dano com perfuração arredondado para manter HP inteiro.

## Regressões e limites da validação

A execução ampla inicial registrou 76/85 suítes aprovadas. Seis das demais exigem dependências PostgreSQL/Redis do contêiner e não foram executadas no host; `techniques.test.js` contém uma expectativa anterior já incompatível com a tabela legada (exige 3 movimentos NV1, mas a tabela antiga já contém 11), não alterada por esta reformulação. Os outros dois casos foram resolvidos: o avaliador de combate passou a respeitar recargas/seletores v2 e o teste clínico passou a distinguir notificações médicas dos avisos de Ano-Novo. Ambos passaram depois. As suítes específicas de especializações, Arena legada, arsenal, masmorras, escolas v2, memória, objetivos, eventos anuais, treino, canais e apresentação foram verificadas. A compatibilidade v1 de especializações/Arena está explícita nas respectivas fixtures; a versão atual tem cobertura separada.

Os ensaios de todas as técnicas usam reservas elevadas e acertos/resistências controlados para verificar execução, não estimar vitória ou provar equilíbrio universal. O catálogo contém decisões de contexto; habilidades de equipe não são apresentadas como habilidades de duelo. Acompanhamento de partidas reais poderá justificar ajustes de números, mantendo versões dos encontros.

## Publicação e artefatos

- Flow: 203 nós; atualização conservadora com configurações preservadas.
- Backup principal: `/data/rpg-backups/flows-before-specialization-tactics-v-1794963088524.json`.
- Backup de catálogos: `/data/rpg-backups/catalog-before-tactical-v2-1794963135545.json`.
- Backup do arredondamento: `/data/rpg-backups/flows-before-tactics-integer-damage-1794963312133.json`.
- Catálogo: `tecnicas-taticas-v2.md` e matriz CSV correspondente.
- Livro do Jogador: 122 páginas, 28 divisões, 439 links. Manual técnico: 24 páginas, 168 links; separação validada.

Sobre a pergunta durante o trabalho: Q01-N000003 iniciou às 21h19 de 17/11; repetir foi recusado porque já estava ativa. O anúncio inicial ficou sem entrega após duas respostas HTTP 400 da Evolution. Não houve reinício ou encerramento da missão, nem reenvio tardio de um quadro antigo. `/status` consulta a situação corrente.
