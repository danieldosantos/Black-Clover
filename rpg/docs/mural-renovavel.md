# Mural de quests com edições renováveis

O mural é compartilhado pela campanha. Quando uma edição termina com sucesso completo ou parcial, ela fica **FINALIZADA** e uma nova edição é oferecida com outro ID. A edição antiga não é apagada nem reapresentada como se nunca tivesse sido concluída.

- `/quests`: edições atuais dos 22 modelos de combate e três de objetivos, com resultados recentes e estados explícitos.
- `/quests diarias`: edições atuais dos 21 modelos de operação diária.
- `/quests historico`: execuções recentes e seus resultados; não confundir o ID público da edição com o ID da execução usado nas provas administrativas.
- `/quest ID`: definição, requisitos, recompensa e estado daquela edição. Uma edição finalizada indica o próximo ID.

## Exemplo

1. O grupo conclui **Q01 — Patrulha de Hage**.
2. A resposta informa que Q01 foi finalizada e apresenta **Q01-N000002**.
3. O mural mostra a nova situação, por exemplo uma patrulha contra saqueadores em outra rota.
4. Os jogadores consultam `/quest Q01-N000002`, entram com `/entrar`, e o administrador inicia `/iniciar-quest Q01-N000002`.
5. Ao concluir, essa edição fica finalizada e aparece **Q01-N000003**, respeitando os limites diários.

Para contratos Q e O, o ID antigo finalizado não reinicia a missão: use o ID da nova edição. Nas operações R, o atalho `/quest R01` e `/iniciar-quest R01` continua apontando para a edição atual, preservando o uso antigo das diárias.

## Variações controladas

O sistema varia local, situação, ameaça, pessoas envolvidas, título e objetivo narrativo. As investigações recebem pistas próprias da edição, mantendo os comandos `arquivo`, `ponte` e `armazem` na ordem correta. Proteção e resgate/escolta mantêm condições executáveis já aprovadas, em outros contextos. Os inimigos são planejados pelo bestiário e pelas fichas, conforme as regras atuais.

São variações curadas e determinísticas, sem chamada adicional de IA. Consultar a mesma oferta não sorteia outra missão. O catálogo de situações é finito e pode voltar a aparecer depois de outras variações; o sistema não promete infinitas mecânicas inéditas.

A definição da missão iniciada fica congelada no registro da execução. Missões em andamento não são substituídas por uma oferta nova. Um fracasso ou cancelamento reabre a mesma edição, sem conceder recompensas nem avançar a sequência. O sucesso parcial encerra a edição, preservando sua classificação e recompensa parcial.

## Recompensas e limites

A edição original mantém os valores previstos. As renovações preservam requisitos de nível/patente, dificuldade, XP, fama, méritos e condições da modalidade, e concedem ao menos uma estrela por vitória completa. Ouro, itens e bônus opcionais seguem as regras existentes, sem prêmio extra pela renovação.

Renovações e contratos chamados de diários não têm cota diária por jogador ou esquadrão. É possível concluir sucessivas edições do mesmo modelo no mesmo dia, respeitando requisitos e disponibilidade do canal. Cada edição é encerrada e premiada uma vez; a próxima usa outro ID. O descanso é limitado a quatro recuperações por jogador/dia, com renovação à meia-noite de São Paulo.

A renovação não retira retrospectivamente as recompensas únicas das edições originais. A campanha passa a encerrar publicamente cada edição; outros esquadrões participam da edição seguinte, sem recuperar as estrelas da original por repeti-la.

## Histórico e compatibilidade

Execuções anteriores e recompensas concedidas continuam registradas. O mural reconhece conclusões antigas, inclusive o registro coletivo dos esquadrões, sem pagar novamente. Um marcador coletivo sem dados de jogador mantém o avanço das edições caso uma ficha e seu histórico individual sejam excluídos.

Edições executadas são projetadas no PostgreSQL com seus próprios IDs e descrições. Reenvios não duplicam recompensas ou avanço de edição. Festivais conservam suas filas, calendários e recompensas próprias; não são renovados por este mural. Masmorras também mantêm a agenda de portais independente.
