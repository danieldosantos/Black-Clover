# 🏥 Clover — Enfermaria

Grupo de avisos automáticos sobre internação e alta dos personagens. As condições descritas são fictícias e pertencem ao RPG.

## Quando um personagem é internado

Nos novos encontros com a regra clínica ativa, chegar a zero HP por dano pode causar morte ou internação. O sistema avalia o **dano efetivo após Vigor, proteção, barreira e defender**, antes de limitar a perda ao HP restante.

| Situação | Resultado |
|---|---|
| Ataque letal com dano efetivo igual ou maior que HP atual + HP máximo | Morte do personagem |
| Queda a zero HP sem atingir esse limite fatal | Internação |
| Ataque não letal, mesmo com dano excessivo | Internação, nunca morte |

Exemplo: com 200/750 HP, o limite fatal é 950 de dano efetivo em um único golpe letal. Um dano de 950 perde 200 HP e tem excesso de 750: resulta em morte. Um golpe não letal com o mesmo dano resulta em internação de 48 horas. Um golpe de 200, sem outros agravantes, interna por 24 horas.

Não é a soma histórica de todos os danos: o limite é avaliado a cada golpe que acerta. Gastar a última mana pode incapacitar, mas não interna sozinho sem uma queda por dano a zero HP.

## Prazo da internação

- **24 horas:** queda a zero HP com lesões moderadas.
- **48 horas:** dano efetivo de pelo menos 75% do HP máximo **ou** excesso de dano de pelo menos 25% do HP máximo.
- Os prazos são horas corridas, não viradas do calendário, e nunca passam de 48 horas por essa ocorrência.
- Magia de cura, descanso, treino, subida de nível ou ajuda de outro jogador não encurtam a internação.

O aviso mostra personagem, data/hora de entrada, quadro clínico fictício, dano, duração e data/hora prevista para alta, no horário de São Paulo. O histórico fica salvo no PostgreSQL.

## Comandos durante a internação

**Os comandos do próprio jogador são ignorados em todos os grupos**: não executam ações, não gastam recursos e não geram resposta. Isso inclui consultas, treino, descanso, criação, técnicas, inscrição em masmorra e comandos administrativos enviados por jogadores comuns internados. Administradores reconhecidos em `ADMIN_JIDS` mantêm os comandos liberados mesmo com o personagem internado.

Não é necessário enviar comando de alta. Um relógio independente verifica as altas a cada 30 segundos. Ao atingir o prazo, o sistema restaura HP e mana, libera os comandos e publica a alta neste grupo. Se o serviço estiver desligado, a alta é processada na retomada ou no próximo comando recebido depois do prazo. A data prevista não é estendida por reinício.

Administradores reconhecidos podem antecipar a alta com `/alta-admin Nome` ou `/alta-admin ID` no grupo **Fichas e Esquadrões**. A alta administrativa restaura HP e mana, registra a data efetiva em `discharged_at`, mantém a previsão original no histórico e publica o aviso de alta antecipada neste grupo. Personagens mortos não podem receber alta antecipada.

O personagem não retorna ao combate do qual foi retirado, mesmo depois da alta. Outros grupos/aventuras seguem seus próprios limites de formação e participação.

## Morte e boletim

A morte é anunciada em **🏆 Clover — Boletim do Reino**, com nome do personagem, combate, horário e dados do dano fatal. Trata-se da morte do personagem fictício, não da pessoa que joga.

A ficha permanece registrada. Descanso, cura e expiração do prazo não ressuscitam. Não há ressurreição automática. O administrador pode excluir a ficha com `/delete` e confirmação; só após a exclusão o mesmo número pode criar outro personagem, sem herdar progresso. Mortos não recebem novas recompensas pela vitória do grupo. Um internado que não fugiu continua elegível se os demais vencerem.

## Comandos neste grupo

Nenhum: o grupo recebe avisos automáticos. Personagens saudáveis devem consultar ficha e carreira no grupo de fichas e jogar nos grupos de aventura/masmorra.

## Limites e persistência

As regras novas são marcadas com `medical_version: 1` ao criar o encontro. Encontros já em andamento mantêm seu comportamento anterior. Nenhuma morte ou internação é aplicada retroativamente por HP zero em uma ficha antiga.

Inimigos hostis em novos encontros clínicos usam intenção letal por padrão. Golpes não letais continuam sem causar morte. Os jogadores conservam a escolha da intenção nos seus ataques; o tratamento dos NPCs derrotados permanece como antes, sem internações de NPC no grupo.

Dano efetivo, excesso e perda de HP são registrados separadamente. Casos clínicos ficam na ficha e em `medical_cases`; entrada, morte e alta entram na fila de saída na mesma transação do resultado. Eventos repetidos não repetem o efeito clínico ou o aviso. Os avisos são factuais e não passam pela IA.

Configuração: `INFIRMARY_GROUP_JID` identifica este grupo; `MEDICAL_ENABLED=true` habilita a regra para os novos encontros. `ANNOUNCEMENT_GROUP_JID` recebe as mortes. O relógio de altas é independente do relógio das masmorras; a entrega dos avisos depende do envio geral estar ativo.

## Ferimentos na arena

Duelos da Arena nunca matam, inclusive por dano massivo. Ao cair a zero HP, o personagem segue a mesma avaliação de gravidade: 24 horas ou 48 horas de internação. O aviso chega a este grupo com entrada, diagnóstico e alta prevista. Cura não reduz o prazo. [Guia da Arena](arena-de-duelos.md).
