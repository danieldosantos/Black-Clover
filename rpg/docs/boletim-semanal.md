# Boletim semanal dos esquadrões

Agendamento: **domingo, 10h, America/Sao_Paulo**. A semana contabilizada vai do domingo anterior às 10h até o domingo atual às 10h, incluindo o início e excluindo o fim. A hora é calculada explicitamente no PostgreSQL e não depende do fuso do container Node-RED.

O destino padrão é o grupo de aventuras. A variável de ambiente da aba `ANNOUNCEMENT_GROUP_JID` permite indicar um grupo de anúncios diferente, terminando em `@g.us`. Sem esse valor, é usado `ADVENTURE_GROUP_JID`.

## Conteúdo

Cada um dos nove esquadrões recebe um bloco com:

- Nome do esquadrão.
- Capitão e vice-capitão atualmente cadastrados, ou “não cadastrado”. Os NPCs do anime não são presumidos como ocupantes.
- Quantidade total atual de estrelas.
- Méritos coletivos totais do esquadrão.
- Méritos pessoais conquistados pelos membros na semana, sem confundir com a recompensa coletiva.
- Feitos individuais registrados: vitórias, contratos com nome disponível, treinos, níveis ganhos, promoções, nomeações e despertar arcano.

Esquadrões sem atividade também aparecem, com “Sem feitos registrados neste período”. Em boletins grandes, o bloco é dividido em partes identificadas, sem descartar os feitos. Nomes e totais são os atuais no momento da preparação; os feitos e méritos respeitam o intervalo semanal.

Exemplo ilustrativo:

```text
Boletim semanal de Clover
01/11/2026, 10:00 a 08/11/2026, 10:00 (São Paulo)

Touro Negro
Capitão: Ana
Vice-capitão: Bruno
Estrelas totais: 7
Méritos coletivos totais: 50
Méritos pessoais conquistados na semana: 8

Feitos registrados na semana
• Ana: 2 vitórias; 1 treino; +1 nível; +8 méritos pessoais.
  Contratos: Q01 — Patrulha de Hage.
```

O boletim é factual e não passa pelos modelos de IA. Não gasta chamadas Gemini/Groq e não inventa feitos a partir de texto livre. Cenas narrativas sem consequência registrada não entram como conquista confirmada.

## Ativação

Na aba **Black Clover RPG · completo**, configure:

- `WEEKLY_ANNOUNCEMENTS_ENABLED=true`: habilita a rotina semanal.
- `ANNOUNCEMENT_GROUP_JID`: opcional; por padrão usa o grupo de aventuras.
- `SEND_ENABLED=true`: habilita a entrega geral pela Evolution. Continua `false` até terminar a configuração dos grupos.

O novo ramo fica na parte inferior da aba: **Verificar domingo 10h** → **PostgreSQL · capitães, estrelas e feitos** → **Montar boletins factuais** → **PostgreSQL · enfileirar uma vez na semana**. Os boletins entram na mesma fila de saída já usada pelas respostas do RPG.

A verificação ocorre a cada 30 segundos; a entrega depende da fila e da Evolution. Se o PC/Node-RED estiver desligado no horário, ao retomar é preparado apenas o período semanal mais recente, evitando uma sequência de boletins antigos. Na primeira instalação, o primeiro horário é o próximo domingo às 10h; não publica imediatamente uma semana antiga.

## Persistência e histórico

- `weekly_schedule`: próximo horário devido.
- `weekly_announcements`: snapshot congelado por semana, destino e estado de enfileiramento.
- `weekly_quest_completions`: títulos de contratos e representação dos personagens no momento da vitória, capturados após esta atualização.
- Campos `weekly_*` em `outbox`: identificam cada esquadrão/parte e impedem duplicação de geração.

Os méritos e demais feitos são calculados a partir de `character_events`. O ingresso em um esquadrão é considerado para não creditar a ele conquistas anteriores do personagem. Quando não existe histórico suficiente de vínculo, é usado o cadastro disponível. Contratos antigos sem data comprovável não recebem datas inventadas; os contadores de vitórias e méritos já auditados continuam sendo considerados.

Preparação e enfileiramento são transacionais. Reinício, duas verificações simultâneas e reexecução do botão de banco não repetem a geração do mesmo boletim. A entrega mantém o comportamento da Evolution: um timeout após aceitação remota pode repetir uma mensagem, mas não recria o boletim nem altera pontuações.

## Testes

Foram verificados: domingo 10h em São Paulo, limites exatos de datas, capitão/vice, totais, méritos antes/depois do ingresso, captura de contratos, snapshot congelado, concorrência, reinício, retomada com atraso, divisão de textos longos e ausência de chamada à IA. Também foi testado o ramo dentro de um Node-RED real isolado com entrega à Evolution simulada.
