# Validação do controle de mana — 10/11/2026

Estado: implementação local concluída. Pacotes Node-RED e manual ampliado regenerados. Nenhum deploy no runtime da campanha, alteração de personagens reais ou envio ao WhatsApp real foi realizado nesta entrega.

## Verificações concluídas

- Suíte própria `mana-control.test.js`: requisitos, treinos em dias distintos, validação administrativa, aprendizado único, rollback, ação/custos, duração por turno próprio, cobrança idempotente, encerramento seguro, teto defensivo, modos, distância, movimento único, interrupção, legado, perigos ambientais e Arena.
- 22 suítes selecionadas passaram em Node.js 20.19.5: mana-control, magic-families, arena, arena-ranking, arena-announcements, basic-attacks, defense, techniques, specializations, combinations, rules, dungeons, medical, items, spirits, objectives, festivals, guidance, guidance-consistency, turn-presentation e balance-fixes.
- `integration.test.js` passou com Node-RED real, PostgreSQL e Redis descartáveis em rede Docker interna, Evolution e provedores simulados. O teste adicional usa o webhook para validar prova, aprender e ativar Pele, confere o snapshot PostgreSQL, consulta sem cobrança e reenvio idempotente sem segundo gasto.
- O pacote gerado teve seus nós Function compilados pela suíte de regras. As dependências JavaScript incluem o novo módulo de controle.
- Manual ampliado regenerado com 23 capítulos/apêndices e 85 páginas. Texto extraído e página inicial de controle de mana revisada visualmente, sem cortes detectados.
- Contêineres PostgreSQL/Redis e rede descartáveis removidos ao concluir.

## Decisões do piloto

Três registros de treino em dias distintos e prova com mentor validada pelo administrador compõem o aprendizado. Sustentação da Zona termina antes de consumir a última mana. Perigos ambientais são explicitamente registrados pelo administrador, sem inferência da IA ou inserção automática em missões existentes.

Os testes demonstram funcionamento e regressões cobertas; não certificam equilíbrio. Acompanhar duração de encontros, dano evitado, gasto de mana, Arena e uso das especializações no piloto antes de recalibrar valores. Publicação no serviço permanece pendente.
