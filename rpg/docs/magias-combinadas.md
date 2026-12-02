# Magias combinadas

Duas pessoas podem coordenar uma ação aprovada, sem criar efeitos por descrição livre. As combinações são adaptações da campanha e exigem **duas ações principais e 200 mana ao todo**, com consentimento do parceiro. Não são novas técnicas aprendidas nem mudam as especializações.

| ID | Combinação | Atributos | Efeito |
| --- | --- | --- | --- |
| C00 | Sincronia de Mana | Quaisquer dois atributos jogáveis, inclusive iguais | Um ataque mágico com 70% da soma das contribuições; alcance 15 m |
| C01 | Ciclone Ígneo | Fogo + Vento, em qualquer ordem | Um ataque com 80% da soma; alcance 25 m |
| C02 | Condução Tempestuosa | Água + Raio, em qualquer ordem | Um ataque com 75% da soma e +1 no acerto; alcance 20 m |
| C03 | Baluarte Vivo | Terra + Plantas, em qualquer ordem | Proteção de 250 para cada participante, sem cura nem acúmulo de wards |

A contribuição de cada pessoa é seu dano mágico comum, incluindo o bônus válido de equipamento, antes de aplicar a porcentagem da receita. O resultado é arredondado para baixo. Não se somam dois ataques inteiros, não se multiplicam efeitos de entidades novamente e o equipamento do executor não é contado duas vezes. A afinidade ofensiva preparada do executor pode afetar a jogada normal; a do preparador não é copiada para o parceiro.

## Passo a passo — Aventuras ou combate de Masmorras

1. `/combinacoes` lista as receitas e os registros do encontro. `/status` mostra os aliados como a1, a2 etc. Ambos precisam ter ataque mágico básico aprendido e atributo jogável.
2. Na sua vez, com ação livre, permaneça a **até 6 m do parceiro**. Ambos precisam ter mais de 100 mana; cada um preserva pelo menos 1 mana ao pagar.
3. Prepare um ataque com `/combinar C01 a2 1`: receita C01, aliado a2, inimigo 1. Para defesa, `/combinar C03 a2`, sem alvo inimigo.
4. Você gasta **100 mana e sua ação imediatamente**. O sistema fornece um ID, como `CM000001`. Envie `/fim` para passar a vez.
5. Na própria vez, com ação livre, o convidado envia `/aceitar-combinacao CM000001`. Só essa pessoa pode aceitar. O sistema verifica de novo os participantes, distância, alvo e recursos.
6. A aceitação gasta **100 mana e a ação do parceiro** e resolve o efeito numa única atualização. Depois ele envia `/fim`, se o combate continuar.

O parceiro não paga nem perde sua ação por ser convidado. Seu consentimento acontece na aceitação. Não é possível aceitar fora da sua vez ou durante uma reação pendente. Os dois precisam estar no mesmo encontro; o alvo deve estar no alcance da receita em relação **a ambos**.

Exemplo: Akira, de Fogo, prepara C01 com Breno, de Vento. Com contribuições de 300 cada, o ataque terá **480 de dano bruto**, não 600 nem dano multiplicado sem limite. Akira paga sua preparação; Breno executa na vez dele. Uma jogada do executor verifica o acerto, e o inimigo pode usar sua reação normal. Vigor, barreira, guarda e mitigação continuam funcionando.

## Ordem, concentração e interrupção

A preparação dura até o **fim da rodada seguinte** à sua criação. Enquanto concentra, o preparador pode falar com `/cena`, consultar informações, reagir ou usar `/fim` para esperar. Precisa cancelar antes de atacar, mover-se, usar afinidade, itens ou técnicas de entidades. Confirmar uma intenção em linguagem natural também não permite contornar essa restrição.

- **Dano ao HP do preparador** interrompe, mesmo que ele seja curado depois. Um golpe completamente absorvido por proteção, sem perda de HP, não interrompe.
- Deslocamento do preparador, incapacidade ou saída de um participante, término do encontro e expiração interrompem a preparação.
- Se o inimigo morrer ou sair do alcance antes da execução, a combinação é encerrada sem cobrar a ação ou mana do parceiro.
- Se o parceiro já tiver usado sua ação ou não tiver mana suficiente, não pode aceitar naquele momento. Ele pode cancelar ou esperar enquanto o prazo permitir.
- Qualquer participante pode usar `/cancelar-combinacao ID`, mesmo fora da própria vez, enquanto a preparação estiver pendente.

**A preparação já paga não é devolvida.** Cancelamento, recusa, interrupção ou expiração não devolvem os 100 de mana nem a ação do preparador. Em uma execução que erre, ambos os custos e ações permanecem consumidos.

Cada personagem pode participar **uma vez por encontro**. Preparar já consome essa participação; o parceiro só a consome ao executar. Não é permitido estar em duas preparações pendentes. Os IDs são sequenciais na campanha e não são reutilizados a cada encontro.

## Acerto, proteções e limites

O ataque usa d20 e os valores do **executor**, incluindo os bônus válidos da jogada. Um 1 natural falha e um 20 natural acerta. Nos novos encontros com críticos, o dano bruto conjunto aumenta 50% uma única vez no 20 natural, antes das proteções; a esquiva pode mudar o dado considerado. Encontros anteriores não recebem o aumento. Há uma única jogada e uma única reação do NPC, não duas oportunidades de dano. Vigor, barreira e mitigação são aplicados ao ataque conjunto uma vez. C02 acrescenta somente +1 no acerto, sem atordoamento ou paralisia.

As combinações ofensivas usam intenção **não letal**, sem área ou controle adicional. Só o que está na receita acontece. Folhas, estágios, contratos e nomes das magias não criam bônus novos.

Baluarte Vivo não pode ser preparado/executado se qualquer um dos dois já possuir ward. Cada proteção termina no próximo turno do respectivo protegido ou no primeiro golpe que acertar. Não se acumulam 250 sobre outro escudo, não se recupera HP e não se remove internação. A iniciativa pode tornar uma proteção curta: observe quem age depois da execução.

O dano ao HP realmente causado é dividido entre os participantes para o registro de contribuição: metade para o preparador e o restante para o executor. Isso não duplica o dano total nos indicadores. O registro da execução guarda receita, participantes, rodada, custos e resultado; a jogada fica no histórico normal de ataques.

## Canais, compatibilidade e persistência

A consulta funciona em Fichas, Grimório e grupos de encontros. Preparação, aceitação e cancelamento funcionam em Aventuras e Masmorras, somente durante combate. A Arena atual é **1×1**: adversários não são aliados, portanto combinações não são permitidas. Exploração e missões de objetivos não são avançadas por esses comandos.

Encontros novos guardam uma versão e uma cópia das receitas. Encontros já em andamento antes desta atualização mantêm suas regras. Fichas, variantes e grimórios não são sorteados de novo; C00 atende os 90 atributos jogáveis. Referências bloqueadas não ganham acesso por esse recurso.

Estado da preparação, pagamentos, interrupções, resultado e contribuições são persistidos no PostgreSQL. A aceitação e seu efeito são atômicos; reenvios não repetem gastos, dano ou recompensas. Vitória encerra a quest ou masmorra e usa as recompensas existentes, uma vez. A combinação não concede um prêmio próprio de XP, ouro, mérito, fama ou estrelas.
