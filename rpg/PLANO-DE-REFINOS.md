# Plano de Refinos — Black Clover RPG (WhatsApp)

> **Objetivo:** elevar a fidelidade do projeto ao universo de Black Clover sem quebrar o motor tático, a persistência, o balanceamento nem as campanhas em andamento.
>
> **Diagnóstico que origina este plano:** o projeto está bem adaptado no esqueleto (9 esquadrões, 17 patentes, Rei Mago, 87 NPCs canônicos, 104 atributos mágicos, itens e festivais), mas ainda é um **d20 genérico com pele de Black Clover**: o elemento mágico é só aparência, o bestiário é genérico, as quests diárias são placeholders, não há arcos canônicos e o mundo (reinos, nobreza, Igreja, preconceito) é fino.
>
> **Nota atual estimada:** 7,0/10. **Meta deste plano:** 8,5–9,0/10.

---

## 1. Princípios do refinamento

1. **Cânone primeiro, mecânica depois.** Nome, lore e tom são baratos e de alto impacto; mudanças de motor são caras e arriscadas. Fazer nesta ordem.
2. **Não quebrar o que funciona.** IDs de esquadrões, quests, itens, magias e NPCs **não mudam**. Só nomes de exibição, textos e conteúdos novos.
3. **Nada retroativo.** Fichas, encontros e campanhas em andamento preservam as regras com que começaram. Mudanças valem para novos encontros/fichas, seguindo o padrão `version` já usado no projeto.
4. **Separar cânone de adaptação.** Todo conteúdo novo deve ser marcado como `canon`, `adapted` ou `original`. O projeto já faz isso nos documentos; falta na interface.
5. **Testar antes de publicar.** Toda alteração em `nodered/src` exige regenerar o flow e rodar a suíte.
6. **Texto próprio.** Inspirar-se na obra, nunca copiar diálogos ou descrições oficiais.

---

## 2. Fases

| Fase | Foco | Esforço | Impacto | Risco |
|---|---|---|---|---|
| 0 | Baseline, backup e inventário | 2–4 h | Alto | Nenhum |
| 1 | Correções rápidas de nome e conteúdo | 1–2 dias | Alto | Baixo |
| 2 | Conteúdo, lore, arcos e prompts | 3–5 dias | Muito alto | Médio |
| 3 | Sistemas canônicos (opcional) | 1–2 semanas | Alto | Alto |

---

## Fase 0 — Baseline e segurança

**Objetivo:** poder reverter qualquer refino sem perder a campanha.

- [ ] **R0.1** Exportar a aba publicada do Node-RED (`Black Clover RPG · completo`) para `/data/rpg-backups/` antes de qualquer mudança.
- [ ] **R0.2** Fazer dump do banco `black_clover_rpg` (schema + dados) antes de rodar `Inicializar PostgreSQL`.
- [ ] **R0.3** Registrar a versão atual dos catálogos (`catalog.json`) e do flow (`black-clover-completo.json`).
- [ ] **R0.4** Rodar a suíte atual e registrar o baseline verde:
  ```bash
  python3 rpg/nodered/tools/build_flow.py
  docker run --rm -v "$PWD/rpg/nodered:/work:ro" --entrypoint node nodered/node-red:4.1.1 /work/tests/rules.test.js
  docker run --rm -v "$PWD/rpg/nodered:/work:ro" --entrypoint node nodered/node-red:4.1.1 /work/tests/integration.test.js
  ```
- [ ] **R0.5** Criar um grupo/grupos de teste (ou usar `SEND_ENABLED=false` + webhook simulado) para validar sem spammar os jogadores.

**Critério de saída:** backup restaurável + suíte verde + grupo de teste definido.

---

## Fase 1 — Correções rápidas (P0)

### R1.1 Nomes canônicos dos 9 esquadrões

**Problema:** os conceitos estão certos, mas as traduções não são as usadas no Brasil.

| Atual | Canônico sugerido |
|---|---|
| Touros Negros | Touro Negro |
| Alvorecer Dourado | Amanhecer Dourado |
| Águias de Prata | Águia Prateada |
| Reis Leões Carmesins | Leões Carmesins |
| Rosa Azul | Rosa Azul (manter) |
| Louva-a-Deus Verdes | Louva-a-Deus |
| Pavões Corais | Pavão Coral |
| Orcas Púrpuras | Orca Púrpura |
| Cervos Cianos | Cervo Ciano |

**Onde mexer:**
- `nodered/src/catalog.json → SQUADS` (apenas o segundo elemento da tupla; **não** mudar o ID).
- `docs/quests.md`, `docs/carreira.md`, `docs/livro-jogador.md` (textos e tabelas).
- Testes que comparem nomes de exibição (`nodered/tests/*`).

**Aceite:** `/esquadroes` mostra os 9 nomes canônicos; IDs e vínculos existentes continuam funcionando; suíte verde.

**Esforço:** P (2–4 h). **Risco:** baixo.

---

### R1.2 Corrigir nomes quebrados do bestiário

**Problema:** há nomes que parecem artefato de geração/tradução e quebram a imersão.

| ID | Nome atual | Sugestão |
|---|---|---|
| B26 | Coelho de Massa | Coelho de Mana |
| B27 | Veado Cor-de-Rosa | Cervo de Cristal |
| B28 | Cometa da Colina | Cometa Errante |
| B29 | Forma de Arco | Arqueiro Espectral |
| B30 | Espada de Cerâmica | Autômato de Cerâmica |
| B36 | Bacalhau | Aberração do Limiar |
| B39 | Snail de Garras | Caracol de Garras |
| B40 | Nave de Mística | Embarcação Fantasma |

**Onde mexer:**
- `nodered/src/catalog.json → BESTIARY` (campo de nome de exibição).
- `docs/bestiario-fichas.md` e `docs/bestiario.md`.
- PDFs gerados por `tools/build_*_pdf.py` (regenerar no fim).

**Aceite:** nenhum nome absurdo em `/bestiario`; fichas e docs alinhados; IDs intactos.

**Esforço:** P (3–4 h). **Risco:** baixo.

---

### R1.3 Espíritos: Gnome e Leviathan

**Problema:** o espírito de terra canônico é **Gnome**; o projeto usa "Espírito da Terra" genérico e adiciona **Leviathan** sem marcá-lo como original.

**Onde mexer:**
- `nodered/src/catalog.json → SPIRITS.entities`: renomear para **Gnome**; manter Leviathan, mas com `origin: "original"` e descrição "entidade ancestral da campanha".
- `docs/espiritos.md`: atualizar tabela, textos e a ressalva de adaptação.
- `docs/livro-jogador.md` (capítulo 5) e testes de espíritos.

**Aceite:** `/espirito` e docs listam Gnome; Leviathan explicitamente marcado como original; sorteio e regras inalterados.

**Esforço:** P (2–3 h). **Risco:** baixo.

---

### R1.4 Consertar `docs/familias-magicas.md`

**Problema:** o arquivo tem 23 linhas e é uma duplicata do cabeçalho de `afinidades-individuais.md`; não descreve famílias mágicas.

**Ação:** reescrever como índice real de **perfis de família** (`MAGIC_FAMILY_PROFILES`: pressão, escudo, ocultação, mobilidade, precisão, impacto, apoio, deslocamento, dissipação, reserva) **ou** transformá-lo em `docs/casas-nobres.md` com as linhagens canônicas (Silva, Vermillion, Kira etc.), separando as duas coisas.

**Aceite:** documento não duplicado, com conteúdo próprio e links corretos no livro/README.

**Esforço:** P (2 h). **Risco:** nenhum.

---

### R1.5 Títulos das quests diárias

**Problema:** R01–R21 são literalmente "Operação regional NV1"… "NV100".

**Ação mínima:** renomear as 21 diárias com nomes temáticos por faixa/região, **sem mudar IDs, níveis, recompensas ou dificuldade**.
Exemplos: "Patrulha da Fronteira", "Escolta de Caravana", "Ninho de Feras", "Ruínas do Selo", "Incursão ao Submundo".
**Onde:** `catalog.json → QUESTS`, `docs/quests.md`, `docs/quests.csv`.

**Aceite:** nenhuma ocorrência de "Operação regional NV" na interface/docs.

**Esforço:** P (1 dia). **Risco:** baixo.

---

## Fase 2 — Conteúdo, lore e tom (P1)

### R2.1 Guia de tom e lore nos prompts dos agentes

**Problema:** os prompts são seguros e consistentes, mas genéricos: uma linha de "Black Clover" e nenhum guia de voz. As cenas Soam como RPG de fantasia padrão.

**Ação:** criar um bloco `LORE` curto (120–180 palavras) reutilizado pelos 4 agentes:
- tom shonen: determinação, exagero, humor, gritos, rivalidade;
- vocabulário: "Cavaleiro Mágico", "grimório", "feitiço", "mana", "esquadrão", "Rei Mago";
- nomes de feitiços sempre que o jogador tiver batizado a técnica;
- proibido: gírias modernas, tecnologia, referências fora do universo;
- não inventar fatos canônicos nem dar poder por narração (manter as travas atuais);
- 1–2 imagens sensoriais por cena, sem webdesign de texto.

**Onde mexer:**
- `nodered/src/nodes.json → agentBase` e os `ROLE` dos 4 nós no flow.
- Regenerar com `build_flow.py`.
- Documentar em `nodered/README.md`.

**Aceite:** 10 cenas de teste (5 combate, 5 exploração) com tom claramente Black Clover; nenhuma regra mecânica nova; tokens/latência sob controle.

**Esforço:** M (1 dia). **Risco:** médio (prompt pode aumentar custo/latência).

---

### R2.2 Passe de cânone no bestiário

**Problema:** 46 perfis, quase nenhum icônico. Sem demônios de Zagred, guardiões élficos, feras do Coração, olhos mágicos.

**Ação:**
- Adicionar **8–12 entradas** com lore curta e limites explícitos, usando as estatísticas existentes (sem criar mecânicas novas):
  - demônios de baixo/médio escalão ligados a Zagred;
  - guardiões élficos (pedra/árvore/luz);
  - feras do Reino dos Corações (água/vento);
  - autômatos de Diamond;
  - “Olho Mágico” como chefe de dungeon (sem copiar regras da obra).
- Marcar cada entrada como `canon`, `adapted` ou `original`.
- Manter as 46 existentes; corrigir só nomes/lore (R1.2).

**Onde:** `catalog.json → BESTIARY/BESTIERY`, `docs/bestiario.md`, `bestiario-fichas.md`, `nodered/src/bestiary.js` (se preciso), testes.

**Aceite:** pelo menos 10 criaturas reconhecíveis como Black Clover; nenhuma promessa de efeito não implementado; combate balanceado.

**Esforço:** M (2–3 dias). **Risco:** médio (balanceamento).

---

### R2.3 Passe de conteúdo nas quests e arcos

**Problema:** a campanha é original; não há Exame, ataque à Capital, elfos nem Spade. As quests únicas são genéricas.

**Ação:**
- Escrever **briefings de 1 parágrafo** para Q01–Q22, amarrando a locais canônicos (Hage, Kikka, Capital, Floresta das Bruxas, fronteira de Spade).
- Desenhar **5 arcos nivelados** usando os slots existentes (sem criar comando novo):
  1. **Exame dos Cavaleiros Mágicos** — NV5–10 (Q06–Q10).
  2. **Ataque à Capital** — NV15–25 (Q13–Q14).
  3. **Floresta das Bruxas / Elfos** — NV35–50 (Q15–Q17).
  4. **Corações e Spade** — NV60–85 (Q18–Q20).
  5. **Sucessão do Rei Mago** — NV90–100 (Q21–Q22).
- Criar `docs/arcos-campanha.md` com sinopse, ganchos, NPCs envolvidos e critérios de conclusão.
- Não alterar recompensas/níveis nesta fase.

**Aceite:** cada arco tem 2–4 quests encadeadas, NPCs canônicos e um clímax; `/quests` continua funcionando igual.

**Esforço:** G (3–4 dias). **Risco:** médio (coerência com o elenco).

---

### R2.4 Bíblia de mundo

**Problema:** não há geografia, política, nobreza, Igreja nem o tema central de discriminação.

**Ação:** criar `docs/mundo-clover.md` com:
- Reino do Trevo: Capital, Hage, Kikka, Território Esquecido, províncias;
- instituições: Parlamento Mágico, Igreja, Orfanato, Tesouro, Boletim;
- nobreza: Silva, Vermillion, Kira, Vaude; plebeus e preconceito;
- outros reinos: Corações, Spade, Diamante, Floresta das Bruxas;
- regras de como o mundo reage a jogadores plebeus/nobres **sem penalidade mecânica automática** (só narrativa e acesso social).
- Linkar no `README.md` e no livro do jogador.

**Aceite:** qualquer mestre consegue ambientar uma cena sem inventar geografia; nenhum NPC canônico contradiz o documento.

**Esforço:** M (2 dias). **Risco:** baixo.

---

### R2.5 Falas e comportamento de aliados e inimigos

**Problema:** aliados e inimigos têm falas e reações genéricas na narração escrita do WhatsApp.

**Ação:** ampliar os perfis de fala dos inimigos em `nodered/src/enemy-voices.js` e usar os dados públicos dos NPCs recorrentes, incluindo aliados, para orientar suas reações. Dar a cada perfil objetivo, dicção e reação sob pressão. Usar gestos para criaturas incapazes de falar. Em combate, descrever somente ações e efeitos confirmados. Escrever falas originais, curtas e adequadas ao WhatsApp.

**Aceite:** aliados e inimigos reagem de forma reconhecível à mesma situação. Falas respeitam conhecimentos, objetivos e condições já registrados. Testes de diálogo verdes.

**Esforço:** P/M (1 dia). **Risco:** baixo.

---

### R2.6 Marcar cânone/adaptado/original na interface

**Ação:** adicionar `origin: canon | adapted | original` nos catálogos (magias, criaturas, NPCs, itens) e exibir em `/magia`, `/criatura`, `/npcs-oficiais` e no dashboard.
**Onde:** `catalog.json`, `rules.js`, `official-npcs.js`, dashboard, docs.

**Aceite:** o jogador consegue distinguir "isto é da obra" de "isto é da campanha" sem abrir o repositório.

**Esforço:** M (1–2 dias). **Risco:** baixo.

---

## Fase 3 — Sistemas canônicos (P2, opcional)

> Só executar depois das fases 1–2 e com backup. São mudanças de motor; exigem migração e testes dedicados.

### R3.1 Acoplar elemento e função (duas opções)

**Opção A — declarar a abstração (recomendada para curto prazo):**
- Manter o motor como está, mas deixar explícito em `/magia` e no livro: "o elemento define a aparência; a especialização define a mecânica". Reduz a quebra de expectativa sem risco.

**Opção B — matriz de efeitos por elemento (longo prazo):**
- Criar uma matriz `elemento → efeitos permitidos` (ex.: cura só para Água, Plantas, Luz; fogo não cura; espacial não cura).
- Aplicar **apenas em fichas novas** (`magic_rules_version=3`), preservando as antigas.
- Ajustar `rules.js`, `specializations.js`, catálogo e testes.

**Aceite:** nenhuma ficha antiga muda; fichas novas respeitam a matriz; balanceamento validado.

**Esforço:** G (1 semana). **Risco:** alto.

---

### R3.2 Trilha de Antimagia

**Problema:** Antimagia é o poder mais icônico da obra e está bloqueada/descaracterizada (usa reserva de mana).

**Ação:** criar uma **trilha de prestígio rara** (aprovação administrativa) com:
- aquisição narrativa (evento, relíquia, evidência), não sorteio;
- negação real de magia (não gasto de mana), com limites e recarga;
- nenhuma criação de arma automática;
- marcação clara de que é conteúdo raro, não poder inicial.

**Onde:** `restricted-affinities.js`, `catalog.json`, `docs/afinidades-restritas.md`, testes.
**Aceite:** funciona contra escudos/feitiços, não apaga fichas, não vira dano infinito.

**Esforço:** G (1 semana). **Risco:** alto.

---

### R3.3 Reencarnação élfica e Olhos Mágicos como conteúdo de alto nível

**Ação:** não criar sistema completo; criar **arco + traços de criatura/condição** para NV60+:
- elfos reencarnados como facção/antagonistas do arco 3;
- "Olho Mágico" como chefe com regras fechadas (sem copiar a obra);
- recompensas narrativas, não poder permanente automático.

**Aceite:** conteúdo usável em campanha, sem novas regras abertas.

**Esforço:** M (2–3 dias). **Risco:** médio.

---

### R3.4 Demônios canônicos de alto escalão

**Ação:** manter os 8 pactos originais, mas adicionar **3–4 demônios canônicos** como chefes de raid/admin (Zagred, Megicula, Lucifero), com escalão e limites próprios. Não permitir pacto de jogador com eles sem decisão administrativa.

**Aceite:** chefes funcionam no motor atual; nenhum jogador recebe Antimagia/poder canônico automático.

**Esforço:** M (3–4 dias). **Risco:** médio.

---

## 3. Protocolo de teste e publicação

Para **qualquer** mudança em `nodered/src`:

```bash
# 1. Regenerar o flow
python3 rpg/nodered/tools/build_flow.py

# 2. Testes unitários e de integração
docker run --rm -v "$PWD/rpg/nodered:/work:ro" --entrypoint node nodered/node-red:4.1.1 /work/tests/rules.test.js
docker run --rm -v "$PWD/rpg/nodered:/work:ro" --entrypoint node nodered/node-red:4.1.1 /work/tests/integration.test.js
docker run --rm -v "$PWD/rpg/nodered:/work:ro" --entrypoint node nodered/node-red:4.1.1 /work/tests/offtopic-moderation.test.js
```

Checklist de publicação:
- [ ] Backup do flow e do banco.
- [ ] Importar o flow regenerado **sem sobrescrever** a aba existente (ou aplicar o diff).
- [ ] Rodar **Inicializar PostgreSQL** (idempotente) para atualizar catálogos.
- [ ] Validar em grupo de teste: `/esquadroes`, `/bestiario`, `/quests`, `/magia`, `/criatura`, `/npcs-oficiais`.
- [ ] Confirmar que fichas e encontros antigos não mudaram.
- [ ] Só então liberar para os jogadores.

---

## 4. Backlog priorizado (resumo)

| ID | Item | Fase | Impacto | Esforço | Prioridade |
|---|---|---|---|---|---|
| R1.1 | Nomes canônicos dos esquadrões | 1 | Alto | P | P0 |
| R1.2 | Nomes do bestiário | 1 | Alto | P | P0 |
| R1.3 | Gnome / Leviathan | 1 | Médio | P | P0 |
| R1.4 | `familias-magicas.md` | 1 | Médio | P | P1 |
| R1.5 | Títulos das diárias | 1 | Alto | P | P1 |
| R2.1 | Guia de tom/lore nos prompts | 2 | Muito alto | M | P1 |
| R2.2 | Bestiário canônico | 2 | Alto | M | P1 |
| R2.3 | Arcos e briefings | 2 | Muito alto | G | P1 |
| R2.4 | Bíblia de mundo | 2 | Alto | M | P1 |
| R2.5 | Falas e comportamento de NPCs | 2 | Médio | P/M | P2 |
| R2.6 | Tags cânone/adaptado | 2 | Médio | M | P2 |
| R3.1 | Elemento × função | 3 | Alto | G | P2 |
| R3.2 | Trilha de Antimagia | 3 | Alto | G | P2 |
| R3.3 | Elfos/Olhos Mágicos | 3 | Médio | M | P2 |
| R3.4 | Demônios canônicos | 3 | Médio | M | P2 |

---

## 5. Métricas de sucesso

- **100%** dos 9 esquadrões com nome canônico.
- **0** ocorrências de "Operação regional NV" na interface.
- **100%** das criaturas com nome coerente e lore de 1–2 linhas.
- **Gnome** presente; **Leviathan** marcado como original.
- **5 arcos** documentados e ligados a quests existentes.
- **4 prompts** com guia de tom Black Clover.
- **Cânone/adaptado/original** visível em `/magia`, `/criatura` e `/npcs-oficiais`.
- Suíte de testes verde e nenhuma ficha antiga alterada.

---

## 6. O que NÃO fazer neste plano

- Não reescrever o motor de combate de uma vez.
- Não mudar IDs de esquadrões, quests, itens, magias ou NPCs.
- Não alterar retroativamente fichas/encontros em andamento.
- Não copiar textos, falas ou descrições oficiais da obra.
- Não mexer em números de balanceamento sem testes dedicados.
- Não publicar mudanças de catálogo sem rodar **Inicializar PostgreSQL**.
- Não ativar `SEND_ENABLED=true` em ambiente de teste.

---

## 7. Ordem recomendada de execução

1. **Semana 1:** Fase 0 + Fase 1 (R1.1–R1.5) — ganho visível imediato, risco baixo.
2. **Semana 2:** R2.1 (prompts) + R2.4 (mundo) + R2.5 (falas e comportamento de NPCs).
3. **Semana 3–4:** R2.2 (bestiário) + R2.3 (arcos) + R2.6 (tags) — conteúdo canônico denso.
4. **Backlog:** Fase 3, somente se o grupo quiser simulacionismo canônico (Antimagia, elfos, elemento × função).

---

*Documento criado como plano de refinamento do projeto. Nenhuma alteração de código, catálogo ou banco foi feita além deste arquivo.*
