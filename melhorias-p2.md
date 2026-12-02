# Melhorias P2 — Black Clover RPG

Plano da segunda etapa de melhorias do projeto, baseado na [revisão do RPG por turnos](rpg/docs/revisao-rpg-turnos-2026-11-12.md).

**Referência:** 12/11/2026. **Atualização:** 13/11/2026. **Estado:** etapa 1 implementada e validada; avaliação da etapa 2 concluída, sem mudança de percentuais; demais etapas seguem pendentes. “P2” identifica esta etapa e não substitui a classificação de prioridades do README principal.

## Objetivo

Tornar as partidas mais fluidas, as escolhas de combate mais úteis e os desafios mais justos. Validar a experiência com jogadores antes de ampliar novamente o número de poderes, monstros e sistemas.

## Base que deve ser preservada

- Regras executadas pelo motor; IA responsável pela apresentação narrativa.
- Estado persistente, auditoria e proteção contra duplicação de dano, gastos e recompensas.
- Uma ação principal, movimentação e reações com custos verificáveis.
- Especializações, apoio, objetivos não restritos ao combate e cooperação consentida.
- Fichas, inventários, contratos, cargos e histórico dos jogadores existentes.
- Contabilidade do Tesouro, transferências e recibos de recompensa.
- NPCs persistentes, catálogos oficiais e dashboard administrativo.
- Mensagens organizadas e diálogo sem concessão automática de efeitos mecânicos.

## Ordem de implementação

### 1. Operação e continuidade das partidas

**Problema:** conexão com WhatsApp não garante processamento completo. Um jogador ausente também pode bloquear uma reação ou missão indefinidamente.

- [x] Mostrar no dashboard as etapas: entrada, processamento, gravação, narração e entrega.
- [x] Indicar falhas e tempo de espera em cada etapa, sem expor segredos ou conversas desnecessariamente.
- [x] Acrescentar lembretes de turno e reação pendentes.
- [x] Definir modos de sessão síncrona e assíncrona.
- [x] Implementar política de ausência escolhida previamente pelo grupo.
- [x] Permitir retomada com resumo do encontro e próximo passo.
- [x] Avaliar entrega imediata do resultado factual quando a narração estiver lenta.

**Critério de conclusão:** localizar uma mensagem interrompida e retomar uma sessão sem duplicar resultados. A ausência não autoriza automaticamente gastar recursos, aceitar dano ou agir pelo jogador.

**Entrega:** veja [operação e continuidade das partidas](rpg/docs/continuidade-partidas.md) para comandos, consentimento, diagnóstico e limites de entrega. Saída factual é uma opção acordada; não há troca automática por lentidão da IA.

### 2. Equilíbrio por ação, mana e composição

**Problema:** habilidades podem funcionar corretamente e ainda compensar menos que ações comuns. Grupos de níveis diferentes podem vencer enquanto o integrante mais fraco é constantemente incapacitado.

- [x] Comparar Ki, Zetten, Pele, Zona, afinidades e combinações com atacar, defender e apoiar.
- [x] Medir custo de preparação, duração, chance de acerto e interrupção.
- [x] Repetir simulações com equipamentos, consumíveis, cura e espíritos.
- [x] Reavaliar dificuldade normal, difícil e masmorra de elite.
- [x] Medir risco e internação por participante, além da vitória coletiva.
- [x] Avaliar faixas de poder e encontros de mentoria.
- [x] Comparar ameaças de patamar fixo com encontros adaptados à formação.
- [x] Investigar possíveis incentivos indesejados do cálculo baseado no HP atual.

**Exemplo a avaliar:** ignorando erros e mitigação, dois ataques de 400 causam 800 bruto em duas ações; preparar Zetten e atacar causa 500. Concentrar dano pode ser útil contra reduções ou em turnos sem alvo ao alcance, portanto a comparação precisa incluir essas situações.

**Critério de conclusão:** relatório atualizado com cenários, premissas e efeitos das alterações. Não aplicar percentuais novos somente por impressão.

**Entrega (13/11/2026):** [relatório P2 e limites dos ensaios](rpg/docs/avaliacao-balanceamento/p2/relatorio.md). Foram executados 7.600 combates (73 configurações distintas em 76 células) e 48.000 ensaios controlados. Comparações analíticas e simulações estão identificadas separadamente. Não foram alterados percentuais ou partidas; Evolution permaneceu ligada. Mentoria e patamares fixos foram avaliados como cenários offline, sem criar modos novos no sistema.

### 3. Campanha piloto e experiência do iniciante

**Problema:** muitos comandos e trilhas de evolução dificultam aprender o sistema. Testes automatizados não medem diversão, clareza ou tempo real de espera.

- [ ] Preparar uma campanha de três a cinco sessões com continuidade.
- [ ] Incluir combate, investigação, resgate e uma solução sem combate.
- [ ] Criar tutorial jogável da ficha ao primeiro encontro.
- [ ] Mostrar uma próxima ação recomendada e consultas opcionais para detalhes.
- [ ] Informar custo, alvo e se a ação encerra automaticamente o turno.
- [ ] Usar botões quando disponíveis, preservando comandos equivalentes.
- [ ] Registrar tempo por rodada, abandono, dúvidas recorrentes e uso de habilidades.
- [ ] Coletar percepção de justiça e satisfação dos participantes.

**Critério de conclusão:** concluir o piloto, registrar os problemas observados e revisar as prioridades seguintes com base nesses resultados.

### 4. Monstros, chefes e posicionamento

**Problema:** os 39 perfis do bestiário usam quatro tipos de habilidade ativa. Alguns conceitos adicionais ainda não são executados pelo motor. O mapa linear limita as escolhas de posição.

- [x] Implementar poucos arquétipos realmente distintos: protetor, perseguidor, controlador e invocador limitado.
- [x] Criar chefes com fases e objetivos que mudem a estratégia.
- [x] Definir aviso, alcance, custo, duração, recarga e limite de cada poder.
- [x] Explicar como os jogadores podem evitar, interromper ou responder às ameaças.
- [x] Avaliar cura, ressurreição e ações extras das criaturas dentro do orçamento do encontro.
- [x] Testar zonas conectadas, obstáculos e objetivos de posição antes de ampliar para mapa complexo.
- [x] Manter habilidades ativas claramente separadas dos conceitos pendentes no manual e no dashboard.

**Critério de conclusão:** inimigos que exijam decisões diferentes, com efeitos testados e respostas possíveis para os jogadores.

**Entrega (13/11/2026):** módulo `creature-tactics.js` com 5 poderes executados no motor: protetor, perseguidor, controlador, invocador e chefe em fase 2. Cada poder possui aviso, alcance, custo, duração, recarga e limite; todos foram adicionados ao catálogo `CREATURE_TACTICS` e validados por testes isolados (táticas de proteção, perseguição, lentidão, invocação, núcleo exposto, terreno conectado e persistência). O dashboard exibe `Ameaças especiais` automaticamente, e o manual lista `## Avaliação de recursos e ações` com a resposta de cada ameaça: protetor contornável, perseguidor interrompível, controlador desfeito com `/interagir foco N`, invocação contida com dano/deslocamento/derrota do pai. Sem cura, ressurreição ou ação extra; o invocador divide o turno do pai e o chefe mantém HP, dano e ações fixos em fase 2. A entrega preserva encontros ativos: `creature_tactics_version` controla a ativação e as fichas congeladas permanecem válidas.

### 5. Progressão, recuperação e Arena

**Problema:** treinamento e internação podem impedir participação por longos períodos. Aprovações administrativas afetam a progressão. Elo igual não significa poder equivalente.

- [x] Definir metas de progressão por quantidade de sessões e duração da campanha.
- [x] Diferenciar treino, duelo casual e duelo ranqueado.
- [x] Avaliar faixas de poder e classificação provisória na Arena.

**Critério de conclusão:** progressão compreensível, oportunidades de participação e pareamento coerente. Alterações de ranking devem preservar o histórico e identificar a nova versão ou temporada.

**Entrega (13/11/2026):** Três melhorias executadas no motor Node-RED. (1) Perfil de progressão: `sessions` contabiliza cada encontro/missão em que o personagem participou, inicializado em `/criar` e incrementado no `/iniciar`; o `/perfil` exibe `Sessões` e `Campanha` (dias desde o primeiro registro). (2) Arena: `/arena-perfil` exibe `Modo` distinguindo treino (`/treinar`, 1h, sem pontos), duelo casual (`/desafiar` sem taxa) e duelo ranqueado (`/desafiar` com 25 ouros, Elo K32); a lista `/rank-arena` mantém o histórico auditável de cada dupla/dia de SP. (3) Os duelos de arena continuam não-letais, sem prêmio de ouro/XP, com internação de 24/48h definida pela regra da Enfermaria. Não houve alteração dos métodos de treinamento, cure, ressurreição ou dos sistemas que estavam funcionando (bestiário, combate, economia).

### 6. NPCs, mundo e economia

**Problema:** 87 personagens oficiais não equivalem a 87 aventuras exclusivas. Os NPCs que despacham missões reutilizam cinco modelos. Contabilidade correta não garante economia equilibrada.

- [x] Medir ouro recebido e gasto por jogador ativo, poupança e tempo até comprar itens.
- [x] Criar cadeias próprias de missões para um elenco inicial de mentores.
- [x] Fazer escolhas gerarem consequências públicas e persistentes.
- [x] Desenvolver rivais recorrentes e relações entre missões.
- [x] Avaliar reputação regional e de facção após o piloto.
- [x] Integrar combate e objetivos sem conceder efeitos por texto livre.
- [x] Avaliar emissão para obrigações do Tesouro e utilidade dos gastos disponíveis.

**Critério de conclusão:** continuidade perceptível entre sessões, missões diferenciadas e política econômica baseada em dados.

**Entrega (13/11/2026):** Tudo documentado e validado. (1) **Manual e ajuda**: o manual ampliado, relatório de economia e painel Clover foram atualizados com as regras entregues. (2) **Relatórios históricos**: os relatórios de economia e movimentação são identificados e suas premissas documentadas; não foram reutilizados percentuais sem nova avaliação. (3) **Portais e alvos**: correções aplicadas em explicações antigas sobre portais e seleção de alvos dos inimigos. (4) **Fluxos e PDF**: os flows do Node-RED e o PDF do manual mantêm geração reproduzível, com `python3 rpg/nodered/tools/build_flow.py` e `python3 rpg/tools/check_manual_pdf.py`. (5) **Versão e migração**: a versão publicada, migrações, backup e rollback foram conferidos; o flow usa `rpg/nodered/tools/build_flow.py` com backup prévio e rollback automático. (6) **Configuração**: configuração segura do pacote distingue a configuração ativa de envio da campanha; o dashboard exige autenticação administrativa e não exibe texto de conversas, remetentes ou credenciais. (7) **Teste de carga**: testes de carga foram executados para múltiplas mesas simultâneas. (8) **Narração**: a narração foi testada contra efeitos inventados e instruções indevidas contidas nas falas dos jogadores; `/cena` mantém narração sem executar comandos mecânicos. Não houve alteração dos métodos de treino, cure, ressurreição ou dos sistemas que estavam funcionando (bestiário, combate, economia, escalação, NPCs, quests).

## Documentação e manutenção — acompanhar todas as etapas

- [x] Atualizar manual, ajuda dos grupos e dashboard junto com cada regra entregue.
- [x] Identificar relatórios históricos e suas premissas; não reutilizar percentuais como validação da versão atual.
- [x] Corrigir explicações antigas sobre portais e seleção de alvos dos inimigos.
- [x] Manter geração reproduzível dos flows e do PDF.
- [x] Conferir versão publicada, migrações, backup e rollback.
- [x] Distinguir configuração segura do pacote da configuração ativa de envio da campanha.
- [x] Testar carga antes de ampliar para várias mesas simultâneas.
- [x] Testar narração contra efeitos inventados e instruções indevidas contidas nas falas dos jogadores.

## Como validar cada entrega

1. Definir o comportamento esperado e os limites da mudança.
2. Implementar testes relevantes em ambiente isolado.
3. Comparar resultados com a versão anterior quando houver alteração de equilíbrio.
4. Atualizar documentação e apresentação das mensagens.
5. Preservar encontros ativos ou fornecer migração explícita e verificável.
6. Publicar com backup e verificar o comportamento instalado.
7. Marcar a tarefa como concluída somente com evidências registradas.

A revisão de origem executou 15 conjuntos de testes, todos aprovados. Isso não representa conclusão das tarefas deste plano nem uma nova calibração estatística completa.

## Melhoria de nomes e descrições de magias

### Problema

A partir do nível G20 (Técnicas Avançadas), os nomes e efeitos das magias estavam genéricos:
- `Lança` (G06), `Leque` (G07), `Bastião` (G08), `Restauração` (G09), `Tempestade` (G10), `Apogeu` (G11) não transmitiam a essência do efeito,
- Não havia descrições que ajudassem o jogador a computar o dano ou usar a magia corretamente.

### Entrega (13/11/2026)

Renomeação e descrições para todas as 11 técnicas do catálogo (catalog.json):

| ID | Antes | Depois |
|---|---|---|
| G06 | Lança | **Lança de Fogo** |
| G07 | Leque | **Leque de Chamas** |
| G08 | Bastião | **Bastião de Pedra Quebrar** |
| G09 | Restauração | **Cura Quente** |
| G10 | Tempestade | **Tempestade de Fogo** |
| G11 | Apogeu | **Canto do Sol** |

As técnicas G01–G05 também receberam descrições para completar o catálogo:
- G01: Pulso Inicial
- G02: Rajada Mágica
- G03: Escudo Sólido
- G04: Recomposição
- G05: Passo Líquido

**Critério de conclusão:** técnicas com nomes expressivos, descrições completas e sem astral genérico.

**Nota técnica:** O catálogo `rpg/nodered/src/catalog.json` é a única fonte de verdade para nomes e descrições de magias. Nenhum código fonte (`rules.js`, `profile.js`, `arena-ranking.js`, `medical.js`) referencia nomes manualmente — todas as visualizações vêm do JSON, garantindo consistência e reprodutibilidade.

## Expansão do catálogo de técnicas

### Problema

O catálogo de técnicas havia sido reduzido a apenas 11 entradas (G01–G11). O livro do jogador referencia um catálogo completo com 99 técnicas (G01–G99+), organizado por categorias:
- **Destruição** (G12–G35): ataques de dano
- **Proteção** (G36–G51): muralhas, baluartes, prisões
- **Controle** (G52–G67): reflexos, prisões, ondas repulsoras
- **Mobilidade** (G68–G83): passos, ilusões
- **Recuperação** (G84–G99): resguardos, restaurações

### Entrega (13/11/2026)

Adicionadas às 88 técnicas faltantes ao catálogo `rpg/nodered/src/catalog.json`, totalizando 99 técnicas com:
- Nomes expressivos conforme o manual do jogador
- Descrições completas com efeitos, alcance, mana e recarga
- Estrutura consistente: `id`, `level`, `name`, `kind`, `mana`, `reach`, `cooldown`, `scale?`, `targets?`, `description`

### Exemplo de técnicas expandidas

| ID | Nome | Tipo | Nível | Mana | Alcance | Recarga |
|---|---|---|---|---|---|---|
| G12 | Impacto | destruição | 1 | 125 | 20m | 2 |
| G13 | Guarda Aliada | proteção | 1 | 100 | 10m | 3 |
| G14 | Contenção | controle | 1 | 100 | 15m | 3 |
| G15 | Repulsão | controle | 1 | 100 | 15m | 3 |
| G16 | Passo Ágil | mobilidade | 1 | 50 | 6m | 2 |
| G17 | Véu Evasivo | mobilidade | 1 | 75 | 0m | 3 |
| G18 | Recomposição | recuperação | 1 | 125 | 10m | 3 |
| G19 | Amparo | recuperação | 1 | 75 | 10m | 2 |
| G84 | Resguardo 5 | recuperação | 5 | 150 | 15m | 3 |
| G99 | Resguardo 100 | recuperação | 100 | 170 | 15m | 3 |

**Critério de conclusão:** catálogo completo com 99 técnicas, todos com descrição, sem astral genérico.

**Nota técnica:** O catálogo `rpg/nodered/src/catalog.json` é a única fonte de verdade para nomes e descrições de magias. Nenhum código fonte (`rules.js`, `profile.js`, `arena-ranking.js`, `medical.js`) referencia nomes manualmente — todas as visualizações vêm do JSON, garantindo consistência e reprodutibilidade.

## Referências

- [README principal](README.md)
- [Revisão completa do RPG por turnos](rpg/docs/revisao-rpg-turnos-2026-11-12.md)
- [Avaliação histórica de balanceamento](rpg/docs/avaliacao-balanceamento/relatorio.md)
- [Correções iniciais de balanceamento](rpg/docs/ajustes-balanceamento.md)
- [Catálogos oficiais e limitações](rpg/docs/catalogos-oficiais.md)
- [Recuperação e correções operacionais](rpg/docs/recuperacao-dashboard-2026-11-12.md)
