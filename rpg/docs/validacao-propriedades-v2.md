# Verificação das propriedades individuais v2 — 14/11/2026

## Resultado publicado

- 104 entradas e 104 programas mecânicos individuais nos quatro nós de regras ativos.
- Auditoria de unicidade desconsidera nomes e parâmetros meramente numéricos. O gerador do flow recusa o pacote se essa auditoria não encontrar 104 estruturas distintas.
- Painel consultado na instalação ativa: 104 regras distintas; onze destinos preservados, moderação ativa e fila sem pendências/falhas na conferência.
- Manual ampliado atualizado e validado: 178 páginas, 30 divisões, 502 links; todos os 104 atributos presentes.

## Testes executados

- `unique-magic.test.js`: os 104 programas exercitados em cenários que cobrem seus gatilhos; 27 operações, limites, resistência, recarga, estados, custo e ausência de repetição.
- `all-magic-effects-v2.test.js`: 312 combates, cobrindo 104 atributos em Aventuras, Masmorras e Arena; reação antes da propriedade, snapshot JSON, idempotência e referências bloqueadas.
- `unique-magic-hooks.test.js`: efeito no dano real, defesa real, deslocamento de NPC, absorção por tipo, gatilho físico da Antimagia e catálogo salvo no encontro.
- `unique-magic.integration.test.js`: Node-RED isolado, PostgreSQL temporário e Evolution simulada; Água → molhado → Raio, persistência e deduplicação, painel e consulta sem mutação, continuidade de encontro legado.
- `magic-conditions.test.js`, `all-magic-effects.test.js`: interpretador legado preservado, incluindo seus 312 cenários e teto periódico.
- Regressões aprovadas: regras, ataques básicos, defesas, Arena, masmorras, clínica, afinidades, combinações, controle de mana, correções de balanceamento, espíritos, objetivos, treino temporizado, mentores, punições, moderação e assinaturas.
- Todas as 93 funções do pacote compiladas.

## Verificação antiga já incompatível

`techniques.test.js` contém a expectativa histórica de três registros em `TECHNIQUES` no nível 1; o catálogo anterior à correção já contém onze. A comparação do pacote anterior confirmou que `TECHNIQUES` permaneceu idêntico nesta atualização. Esse teste antigo de progressão não foi apresentado como aprovado nem usado como evidência das propriedades v2. As restrições atuais de especialização não foram alteradas.

## Compatibilidade e acesso

Encontros sem `magic_effects_version=2` mantêm o interpretador anterior até terminar. Novos encontros recebem uma cópia das regras v2. Nenhum personagem, nível, atributo, recompensa, folha ou contrato foi concedido como parte da publicação. As 14 referências continuam sem acesso pela criação normal. Todos os testes de execução e de exclusão usam Evolution simulada; não enviam ações ou mensagens na campanha real.
