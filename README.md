# Black Clover RPG — Campanha no WhatsApp

RPG persistente inspirado em Black Clover, com personagens, esquadrões, missões, masmorras e duelos conduzidos pelo WhatsApp. O sistema mantém as regras e os registros no Node-RED e PostgreSQL; os agentes de IA apresentam a narrativa a partir dos acontecimentos confirmados.

Este README reúne a visão do projeto e a ordem das melhorias. **As prioridades 1, 3, 4, 5, 7 e 8 foram entregues. A prioridade 2 teve avaliação concluída e três correções iniciais implementadas; calibração numérica e políticas adicionais seguem pendentes. Novos aprendizados têm um piloto local de Pele e Zona de Mana; campanha piloto e origem/reputação permanecem planejadas.**

Referência da revisão: **10/11/2026**.

## O que já existe

- Fichas vinculadas ao jogador, criação no nível 1, atributos, história e grimório.
- Especializações, técnicas aprendidas e batismo das magias.
- Nove esquadrões, estrelas, fama, méritos, patentes e cargos administrativos.
- Combate com iniciativa, d20, defesas, ações, movimento e reações.
- Quests em equipes de um ou mais esquadrões, masmorras e festivais.
- Regras de dano massivo, internação, alta e morte conforme o tipo de encontro.
- Contratos com entidades, relações e casamento.
- Economia, salários, mercado, inventário, trocas, impostos e Tesouro do Reino.
- Arena não letal com aceite, taxa de entrada, ranking e anúncio do resultado no Boletim.
- Memória narrativa, distinção entre fatos e rumores e propostas limitadas de ações em linguagem natural.
- Dashboard administrativo com identidade visual de Clover, auditoria, indicadores e envios manuais.
- Provedores remotos de IA e alternativa local controlada pelo administrador.

A presença de fórmulas e testes automatizados não substitui a avaliação de balanceamento em sessões reais. As 10.800 combinações do catálogo representam variações temáticas, não 10.800 poderes mecanicamente distintos.

## Onde encontrar cada parte

| Parte | Local |
|---|---|
| Visão técnica e operação | [rpg/README.md](rpg/README.md) |
| Flow e instruções do Node-RED | [rpg/nodered/README.md](rpg/nodered/README.md) |
| Código das regras | `rpg/nodered/src/` |
| Dashboard | `rpg/nodered/dashboard/` |
| Testes | `rpg/nodered/tests/` |
| Documentação dos grupos | [rpg/docs/grupos/README.md](rpg/docs/grupos/README.md) |
| Primeiros passos do jogador | [rpg/docs/primeiros-passos.md](rpg/docs/primeiros-passos.md) |
| Memória do mestre | [rpg/docs/mestre-memoria.md](rpg/docs/mestre-memoria.md) |
| Fonte editorial do livro | `rpg/tools/book_content.py` |
| Livro do Jogador | [Regras e sistema](Livro_do_Jogador_Black_Clover_RPG.pdf) |
| Ambientação e arcos | [Mundo de Clover](rpg/docs/mundo-clover.md) · [Arcos da campanha](rpg/docs/arcos-campanha.md) |
| Manual Técnico | [Instalação, configuração e operação](Manual_Tecnico_Black_Clover_RPG.pdf) |

A execução principal é o flow do Node-RED. A implementação Python anterior é legada; os scripts Python de geração de artefatos e do PDF continuam sendo ferramentas de manutenção.

## Ordem de prioridade

Trabalhar na ordem numérica. As dependências indicam o que precisa estar definido antes de concluir cada etapa. Atualizações da documentação e da orientação dos jogadores acompanham todas as entregas.

| Ordem | Estado | Prioridade | Melhoria | Dependências | Resultado esperado |
|---|---|---|---|---|---|
| 1 | Concluída — 08/11/2026 | P0 — imediata | Corrigir regras e instruções contraditórias | Nenhuma | Jogador recebe informações coerentes em todos os canais |
| 2 | Avaliação e correções iniciais — 10/11/2026 | P1 — alta | Avaliar balanceamento, progressão e economia | 1 | Referência de equilíbrio antes de acrescentar poderes |
| 3 | Concluída | P1 — alta | Diferenciar as famílias de atributos mágicos | 2 | O atributo influencia as decisões do combate |
| 4 | Concluída | P2 — próxima etapa | Criar objetivos de missão além de derrotar inimigos | 2 | Proteção, investigação, resgate e negociação têm regras próprias |
| 5 | Concluída | P2 — próxima etapa | Estruturar NPCs e consequências persistentes | 4 | Escolhas alteram o estado da campanha |
| 6 | Planejada | P2 — próxima etapa | Criar uma campanha piloto com continuidade | 3, 4 e 5 | Validar uma experiência completa de RPG |
| 7 | Concluída | P3 — expansão | Implementar magias combinadas | 3 e avaliação da campanha piloto | Cooperação com custos e limites verificáveis |
| 8 | Concluída | P3 — expansão | Vincular despertares à história do personagem | 3, 5 e 6 | Evolução narrativa com efeitos aprovados e controlados |
| 9 | Planejada | P3 — expansão | Adicionar origem, região e reputação | 5 e 6 | Maior identidade social e regional de Clover |
| 10 | Piloto local implementado | P4 — posterior | Ampliar caminhos avançados de aprendizado | 2, 3 e 8 | Novas possibilidades sem comprometer a progressão existente |

## 1. Corrigir regras e instruções contraditórias

**Estado:** concluída e publicada em 08/11/2026. Percurso de criação até o primeiro turno, testes de regressão e integração em ambiente isolado passaram. Foram conferidas 21 consultas de orientação no código publicado, sem mensagens aos grupos reais. Os três PDFs da raiz foram regenerados. [Registro das correções](rpg/docs/revisao-instrucoes.md).

**Problema encontrado:** o texto de `/regras`, em `rpg/nodered/src/catalog.json`, ainda contém a afirmação de que especializações não estão implementadas, embora elas já funcionem. Há também trechos antigos que precisam ser contextualizados em relação às versões atuais do combate.

- [x] Revisar `/regras`, `/ajuda`, `/passos` e os exemplos usados pelos agentes.
- [x] Conferir custos, requisitos, restrições por grupo e comandos disponíveis.
- [x] Diferenciar informações oficiais da obra, adaptações da campanha e regras legadas.
- [x] Alinhar documentação dos grupos, livro do jogador e PDF com o comportamento atual.
- [x] Simplificar a orientação para criação, aprendizado e primeiro encontro.

**Concluído quando:** o percurso de criar personagem, escolher especialização, batizar técnicas, entrar em missão e realizar um turno puder ser seguido sem instruções conflitantes. Comandos bloqueados devem explicar o motivo e o próximo passo permitido.

## 2. Avaliar balanceamento, progressão e economia

**Estado:** avaliação concluída. Foram executados 16.280 combates/duelos sintéticos em 356 cenários, projeções de progressão/treino e 857 verificações de conservação econômica. A campanha real foi consultada apenas de forma agregada e tem amostra insuficiente para calibração. Os valores publicados permanecem vigentes. Foram implementadas três correções técnicas descritas abaixo; as propostas de calibração numérica continuam pendentes.

[Relatório e propostas em ordem de prioridade](rpg/docs/avaliacao-balanceamento/relatorio.md) · [Dados e instruções de reprodução](rpg/docs/avaliacao-balanceamento/reproducao.md).

Avaliar os dados existentes e criar uma referência para comparar mudanças futuras. Propostas de alteração numérica devem ser registradas antes de sua aplicação aos personagens.

- [x] Comparar HP, dano, defesas, mana, custos, cura e Vigor nos níveis iniciais e avançados.
- [x] Avaliar encontros de referência nos níveis 1, 20, 50 e 100, com grupos de 1, 4 e 8 jogadores.
- [x] Examinar formações com níveis diferentes e confrontos desiguais na Arena.
- [x] Medir duração dos combates, acertos, uso de técnicas, derrotas e internações.
- [x] Avaliar o ritmo de evolução, treinos e períodos em que o jogador fica impedido de participar.
- [x] Simular a economia em 30 e 90 dias: ouro criado, salários, recompensas, compras, impostos e taxas.
- [x] Registrar problemas observados e propostas de ajustes com seus efeitos esperados.

**Concluído quando:** houver um relatório reproduzível dos cenários avaliados, critérios de dificuldade e propostas justificadas para os desequilíbrios encontrados. A contabilidade deve continuar conservando os valores das transferências e identificando a emissão de ouro.

**Correções iniciais entregues:** mapa simétrico de −30/+30 m para NPCs em encontros novos, recibos de recompensa com atividade no extrato e diagnóstico individual de risco com `/risco` e painel. Encontros anteriores preservados. [Regras e validação](rpg/docs/ajustes-balanceamento.md).

**Ainda pendente:** calibrar difícil/masmorra 3 com preparo explícito, definir faixas da Arena, metas de progressão e política de emissão econômica. Nenhum valor de XP, salário, preço ou dano foi alterado nesta correção.

## 3. Diferenciar as famílias de atributos mágicos

Cobertura integral: **90 atributos jogáveis**, **14 referências especiais** e **10.800 variantes**. Cada entrada tem perfil explícito; variantes herdam o perfil base e referências não são desbloqueadas por este recurso. As categorias temáticas e as especializações permanecem próprias.

| Exemplo de atributo | Identidade tática implementada |
|---|---|
| Fogo | Pressão: +50 bruto no próximo ataque mágico |
| Água | Reequilíbrio: até +50 mana, sem cura de HP |
| Vento | Deslocamento adicional limitado a 6 m |
| Terra | Escudo de 100, sem empilhar proteções |
| Névoa | Ocultação: +2 na defesa contra uma jogada, com teto combinado |

- [x] Mapear todos os atributos do catálogo, incluindo referências bloqueadas, sem limitar o trabalho a cinco pilotos.
- [x] Executar dez perfis com custo, alvo, alcance, duração, resistência e respostas explícitos.
- [x] Integrar equipamentos, espíritos, especializações, reações e Arena, sem cura universal ou poderes concedidos pelo nome.
- [x] Limitar a uma ativação por personagem/encontro, com bônus não acumuláveis e registro factual.
- [x] Preservar fichas existentes; congelar a versão/perfil nos encontros novos e manter encontros anteriores sem a mudança.

**Concluído:** `/afinidade` consulta e `/afinidade usar ALVO` executa. O painel tem a aba Atributos mágicos; testes cobrem os 90 atributos, as 10.800 variantes, resistência, custos, duração, Arena, persistência e reenvio sem duplicação. [Regras](rpg/docs/familias-magicas.md) e [catálogo completo](rpg/docs/familias-magicas-catalogo.md).

## 4. Criar objetivos de missão além de derrotar inimigos

- [x] Implementar proteção de civis ou objetos por um número definido de rodadas.
- [x] Criar resgates e escoltas com condições de avanço, sucesso e fracasso.
- [x] Acrescentar investigação por pistas e negociação com critérios verificáveis.
- [x] Permitir sucesso parcial e objetivos opcionais com recompensas próprias.
- [x] Salvar o progresso do objetivo e impedir recompensas duplicadas.

**Concluído quando:** houver pelo menos uma missão funcional de proteção, uma de investigação e uma de resgate ou escolta, com resultado calculado por seus objetivos. O reconhecimento deve valorizar contribuição de suporte e proteção, além do dano causado.

**Entregue:** O01 (abrigo), O02 (investigação e negociação) e O03 (resgate/escolta), com rolagens auditáveis, contribuição por ação, sucesso parcial, bônus opcional e pagamento único. Consulte [Missões com objetivos](rpg/docs/objetivos-missao.md). Testes unitários e integração com PostgreSQL, Redis, Node-RED e Evolution simulada passaram.

## 5. Estruturar NPCs e consequências persistentes

A memória atual já guarda fatos, rumores e acontecimentos. Esta etapa acrescenta estado estruturado para sustentar continuidade narrativa.

- [x] Registrar identidade, local, objetivos e relações dos NPCs importantes.
- [x] Separar informações públicas, segredos e hipóteses ainda não confirmadas.
- [x] Registrar promessas, confiança, inimigos que escaparam e consequências de missões.
- [x] Definir quais transições são automáticas e quais exigem decisão administrativa.
- [x] Fornecer à IA apenas o contexto necessário à cena e ao grupo correto.
- [x] Manter histórico das mudanças, com origem e motivo.

**Concluído quando:** uma decisão em uma missão modificar uma interação ou oportunidade futura, sobreviver a reinícios e aparecer no contexto adequado sem revelar segredos ou misturar campanhas.

**Entregue:** criação validada de NPCs secundários pelos agentes (até dois por cena, sem efeitos mecânicos), NPCs recorrentes de O01–O03, confiança por personagem, promessas, segredos e hipóteses privados, fugitivos confirmados e histórico por grupo. A aba NPCs do dashboard e os comandos administrativos foram publicados; testes unitários, integração PostgreSQL/Redis/Node-RED e verificação do motor instalado passaram. [Guia de NPCs e consequências](rpg/docs/npcs-consequencias.md).

## 6. Criar uma campanha piloto com continuidade

- [ ] Preparar um arco curto de três a cinco missões conectadas.
- [ ] Apresentar uma região, NPCs recorrentes e um conflito central.
- [ ] Misturar combate, investigação, proteção e escolhas com consequências.
- [ ] Incluir desafios para as diferentes especializações.
- [ ] Definir recompensas, finais possíveis e limites da atuação do mestre.
- [ ] Registrar o retorno dos jogadores sobre clareza, dificuldade, duração e narrativa.

**Concluído quando:** o arco puder ser jogado do início ao fim, com consequências persistentes e registros suficientes para avaliar as melhorias anteriores.

## 7. Implementar magias combinadas

- [x] Criar um catálogo pequeno de combinações aprovadas.
- [x] Definir preparação, participação, ordem, alcance e custos de cada jogador.
- [x] Tratar interrupção, falha, desistência e consumo dos recursos.
- [x] Definir limites de frequência e compatibilidade com reações e proteções.
- [x] Conferir que a combinação não concede ações extras ilimitadas ou dano multiplicado sem limite.

**Concluído quando:** dois jogadores puderem executar uma combinação com resolução atômica, resultado auditável e benefício proporcional ao custo conjunto.

**Entregue:** C00 (sincronia geral), C01 (Fogo + Vento), C02 (Água + Raio) e C03 (Terra + Plantas). Preparação e aceite nas próprias vezes, 100 mana de cada jogador, uma participação por encontro, interrupções persistentes e contribuição sem dano duplicado. Testes unitários e integração com PostgreSQL/Node-RED passaram. [Guia de magias combinadas](rpg/docs/magias-combinadas.md).

## 8. Vincular despertares à história do personagem

- [x] Registrar objetivos individuais ligados à origem, personalidade e conflitos.
- [x] Definir marcos narrativos verificáveis para cada despertar.
- [x] Oferecer escolhas de técnicas ou efeitos com requisitos e limites explícitos.
- [x] Registrar aprovação e impedir repetição da recompensa do mesmo marco.
- [x] Preservar o papel das folhas do grimório, da condição arcana e dos contratos existentes.

**Concluído quando:** concluir um arco pessoal permitir uma evolução registrada e compatível com as regras, sem concessão de poderes por afirmação livre ou sorteio repetido.

**Entregue:** três despertares nos níveis 30, 60 e 90. Os agentes propõem missões exclusivas com evidências de ações e encenações reais de quests/masmorras concluídas; o sistema valida as referências e resolve os objetivos. Após vitória, uma escolha de bônus por etapa, com escala definida. Missões, anúncios e escolha de recompensa no grupo exclusivo **Clover - Desperta**, com sessão separada das aventuras comuns. Painel, comandos e manual atualizados. Benefícios antigos preservados. [Guia de despertares pessoais](rpg/docs/despertares-pessoais.md).

## 9. Adicionar origem, região e reputação

- [ ] Estruturar origem social e região de origem na ficha.
- [ ] Associar contatos, oportunidades e conflitos às escolhas de origem.
- [ ] Criar reputação por região e facção, com alterações justificadas por acontecimentos.
- [ ] Usar reputação nas missões e interações com NPCs.
- [ ] Definir limites para impedir vantagens acumuladas sem controle.

**Concluído quando:** origem e reputação influenciarem oportunidades narrativas concretas. Bônus numéricos, se propostos, precisam passar pela avaliação de balanceamento.

## 10. Ampliar caminhos avançados de aprendizado

**Piloto implementado localmente — 10/11/2026:** Pele e Zona de Mana, com treino, prova administrativa, custos, duração, modos táticos e proteção contra perigos ambientais registrados. [Regras e comandos](rpg/docs/controle-de-mana.md) · [Validação](rpg/docs/controle-de-mana-validacao.md). Incluído nos artefatos gerados; publicação no serviço e calibração em campanha ainda pendentes.

- [x] Selecionar os conceitos do caminho piloto: Pele e Zona de Mana.
- [ ] Conferir as referências da obra e identificar claramente as adaptações mecânicas.
- [ ] Definir mentores, treinamento, provas, custos e requisitos.
- [ ] Verificar interação com especializações, espíritos, condição arcana e cargos.
- [ ] Evitar que um caminho seja obrigatório para todos os personagens serem competitivos.

**Concluído quando:** o caminho escolhido tiver regras completas, progressão própria, limites testados e orientação acessível aos jogadores elegíveis.

## Como conduzir as entregas

1. Ao iniciar um item, registrar escopo, dependências e decisões no documento correspondente.
2. Implementar uma melhoria por vez, preservando fichas e encontros em andamento.
3. Validar os casos afetados. Nos testes de integração, usar banco descartável e WhatsApp simulado.
4. Atualizar comandos, orientação dos agentes e documentação relacionados à entrega.
5. Gerar os artefatos necessários e aplicar atualizações conservadoras, com cópia de segurança.
6. Marcar o item concluído somente após verificar o comportamento entregue; registrar o que ainda faltar.

O código-fonte do flow fica em `rpg/nodered/src/` e `rpg/nodered/dashboard/`. O pacote importável é gerado por:

```bash
python3 rpg/nodered/tools/build_flow.py
```

O livro é gerado por `rpg/tools/build_player_book_pdf.py`; o manual técnico, por `rpg/tools/build_technical_manual_pdf.py`. Ambos usam as dependências editoriais instaladas. Gerar um artefato não publica automaticamente uma atualização no Node-RED ou no WhatsApp.

Chaves de API, senhas e dados privados de jogadores devem permanecer na configuração local, fora deste README e dos exemplos públicos.

## Atualizações do mural e dos portais

O mural publica novas edições variadas após conclusão, com IDs próprios, histórico e limites por modelo; veja [mural renovável](rpg/docs/mural-renovavel.md). Portais têm 45% de chance por tentativa às 10h, 14h, 16h e 20h de São Paulo. Não substituem uma masmorra ou inscrição já ativa.

## Continuidade das partidas

[Operação e continuidade das partidas](rpg/docs/continuidade-partidas.md) — etapas das mensagens no dashboard, acordo de ausência, lembretes e retomada sem repetir efeitos.
# Black-Clover
