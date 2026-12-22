# Missões com objetivos

Estas são adaptações da campanha. Funcionam em **⚔️ Clover — Aventuras e Quests**, com a mesma ficha, formação, aprovação de esquadrão e exclusão de atividades simultâneas das outras quests. Não alteram contratos antigos nem combates em andamento.

## Começar e jogar

1. Consulte `/quests` e `/quest O01` (ou O02/O03).
2. Cada participante envia `/entrar`.
3. O administrador envia `/iniciar-quest O01`.
4. `/objetivo` ou `/status` mostra progresso, rodada, vez e opções.
5. Na sua vez, escolha uma das ações abaixo. **Cada ação válida resolve um teste e encerra automaticamente a vez.** Não precisa enviar `/fim` depois dela. `/fim` ou `/passar`, sozinho, passa a vez sem contribuir.

Falas com `/cena texto` não avançam objetivos. Nestas cenas não existem ataques, dano aos personagens, gastos de mana ou uso de técnicas/itens. Integridade é a condição do abrigo/caravana, não o HP de um personagem. Cura não remove internação. Para cancelar, o administrador usa `/encerrar`; não há recompensa. Não existe encerramento por inatividade: se alguém abandonar o chat, o administrador pode cancelar.

A ordem segue a formação inicial, diferente da iniciativa de combate. Cada rodada termina quando todos tiveram sua vez. Os testes mostram d20 + atributo + treinamento; CD 11, exceto negociação CD 12. A IA narra os registros, sem criar pistas, bônus ou resultados por conta própria.

## O01 — Abrigo de Hage

Proteja o abrigo durante **4 rodadas**. Há um civil por participante inicial.

- `/evacuar`: D ou F (o maior); sucesso evacua um civil.
- `/proteger`: V ou P; proteção de 24 dividida pelo tamanho inicial do grupo, ou 12 em caso de falha. Soma durante a rodada.
- `/socorrer`: I ou P; sucesso recupera 10 de integridade dividida pelo tamanho inicial do grupo, até 100.

Ao fim de cada rodada, perigo 22 + d6 menos proteção reduz integridade. Começa em 100; chegar a zero causa fracasso. Após quatro rodadas: todos evacuados é sucesso completo; ao menos um evacuado é parcial; nenhum é fracasso. Objetivo opcional: sucesso completo com integridade mínima de 70.

## O02 — Rastro dos Saqueadores

Investigue por até **4 rodadas**, resgatando os reféns por acordo.

- `/investigar arquivo`: disponível desde a rodada 1.
- `/investigar ponte`: desde a rodada 2.
- `/investigar armazem`: desde a rodada 3.
- `/negociar`: exige duas pistas; usa I, assim como investigação.

Cada personagem tenta cada local uma única vez. Pistas encontradas são públicas; não precisam ser repetidas. Falha na investigação aumenta alerta em 1; negociação falha aumenta em 2. Alerta de 3 + duas vezes o tamanho inicial do grupo causa fracasso.

Acordo com três pistas é sucesso completo; acordo com duas é parcial. Ao esgotar rodadas, duas pistas permitem relatório parcial de inteligência, **sem afirmar que os reféns foram libertados**. Menos de duas pistas é fracasso. Objetivo opcional: acordo completo com alerta máximo de 1.

## O03 — Caravana Perdida

Resgate os viajantes e escolte-os em **6 rodadas**. São necessários tantos resgates e etapas de escolta quanto participantes iniciais.

- `/resgatar`: D ou F; sucesso resgata um viajante.
- `/escoltar`: D ou F; só após todos os resgates; sucesso avança uma etapa.
- `/proteger` e `/socorrer`: iguais ao abrigo.

Perigo por rodada: 12 + d6 menos proteção. Integridade inicial 100. Escolta completa com integridade positiva encerra com sucesso. Integridade zero causa fracasso. Ao final do prazo, pelo menos um viajante resgatado permite sucesso parcial; nenhum é fracasso. Opcional: sucesso completo com integridade mínima de 70.

## Recompensas e reconhecimento

| Resultado | XP de missão individual | Ouro individual | Fama coletiva | Méritos coletivos/pessoais | Estrelas |
| --- | --- | --- | --- | --- | --- |
| Completo | 2 | 25 | 10 | 2 | 0 |
| Parcial | 1 | 10 | 5 | 1 | 0 |
| Fracasso/cancelamento | 0 | 0 | 0 | 0 | 0 |

Opcional completo concede **+5 ouro e +1 mérito pessoal**. Não concede cristais. XP de missão usa a progressão normal; não é XP de atributo.

Participação exige pelo menos uma tentativa válida de objetivo, mesmo falha. Proteção e apoio valem tanto quanto resgate ou investigação. Apenas passar ou falar não concede recompensa. O relatório registra ações, sucessos e contribuição por tipo; não há competição por dano. A distribuição entre esquadrões segue a formação original, sem redistribuir cotas de esquadrões sem representante elegível.

Completo e parcial encerram a edição do contrato. O mural publica uma nova edição com variação e ID próprio; renovações não têm cota diária por jogador ou esquadrão e concedem estrelas por vitória completa. Resultado parcial fica identificado e não vale como prova completa de promoção. Estado, rolagens, pistas, contribuições e resultado ficam no estado persistente da campanha no PostgreSQL. Repetir o comando após a conclusão não paga novamente; os mecanismos existentes de deduplicação de mensagens e commit atômico continuam vigentes.
