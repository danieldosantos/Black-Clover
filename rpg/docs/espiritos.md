# Espíritos, vínculo ancestral e mentoria de Dríade

Regras locais da campanha. Níveis de contrato, sincronização, técnicas, custos e condições abaixo são adaptações, não uma escala oficial da obra. Não concedem grimório novo, Antimagia, pacto demoníaco, Arcano ou estágio mágico automaticamente.

## Cerimônia na criação

Cada criação válida tem **1% de chance quando existe uma entidade compatível livre**: 100 bilhetes vencedores entre 10.000. Magia, folhas e vínculo têm sorteios separados.

| Magia da ficha | Entidades compatíveis |
|---|---|
| Fogo | Salamandra |
| Vento | Sylph |
| Água | Undine ou Leviathan (entidade ancestral original da campanha) |
| Terra | Gnome |

O sorteio considera somente entidades compatíveis sem hospedeiro. Água continua com 1% no total, não 1% por entidade: se ambas estiverem livres, cada uma tem metade da chance de ser a escolhida após vencer o bilhete. Se uma estiver ocupada, a livre recebe toda a escolha condicional. Não são sorteadas entidades incompatíveis.

Outras magias e ausência de vaga não concorrem. O formato `/criar Nome | masculino | P I M` usa as outras 72 magias, fora das 18 elementais escolhíveis, e não produz atualmente uma dessas quatro afinidades. Para concorrer com Fogo, por exemplo: `/criar Akira | masculino | Fogo | P I M`.

Há **um hospedeiro por entidade na campanha**, incluindo Leviathan como entidade ancestral separada. Dríade não é sorteada. Fichas antigas não são sorteadas retroativamente. Repetir criação ou redistribuir atributos não refaz o bilhete.

O vencedor recebe contrato nível 1, sincronização zero e contato narrativo. Não ganha dano, mana ou técnica de combate imediatamente. O Boletim do Reino recebe o nome do personagem e da entidade que o escolheu. Ficha, bilhete, vínculo e anúncio são confirmados na mesma transação; reenvios não criam um segundo contrato ou aviso.

Um hospedeiro morto continua ocupando a vaga até liberação administrativa ou exclusão da ficha. Não há transferência automática. Excluir permite uma nova criação normal, sem garantir o mesmo espírito.

## Níveis e provas

| Contrato | Requisito do personagem | Sincronização | Nova prova | Desbloqueio |
|---|---:|---:|---:|---|
| 1 | Criação vencedora ou vínculo concedido por saga | 0 | Conforme origem | Contato narrativo |
| 2 | NV25 | 20 | Execução NV20+ | E01 |
| 3 | NV50 | 50 | Execução NV40+ | E02 |
| 4 | NV75 | 80 | Execução NV65+ | Mergulho |
| 5 | NV100 | 100 | Execução NV90+ | Ressonância final |

Cada avanço precisa de validação administrativa e uma execução concluída com participação elegível, sem fuga. Provas não podem se repetir dentro da trilha do vínculo. O nível de um contrato é o nível mínimo registrado; em masmorras, usa-se o nível da ficha do participante salvo no início.

`/treino-espiritual descrição` exige 40–1000 caracteres, uma vez por dia e fora de encontros/inscrições. Concede +1 sincronização. Novas vitórias elegíveis concedem +2; contratos precisam de nível mínimo de pelo menos metade inteira do nível atual do personagem (mínimo 1). Uma execução só pontua uma vez. O limite combinado é **5 por dia**, máximo 100. Não concede XP de atributo, moedas ou méritos adicionais.

## Comandos do jogador

Consultas em Fichas e Esquadrões ou Páginas do Grimório:

```text
/espirito
/tecnicas-espirituais
/mentoria
```

Treino em Fichas e Esquadrões. Ativações no grupo do encontro e no próprio turno:

```text
/treino-espiritual Desenvolvo a sintonia com meu parceiro através de exercícios cuidadosos de controle de mana.
/usar-espirito E01 1
/usar-espirito E02 1
/mergulho
```

## Técnicas espirituais

Todas consomem uma ação principal, usam a mana do próprio personagem e respeitam os custos mesmo ao errar. Não há turno separado do espírito. Proteções não acumulam. Recargas compartilham as famílias já usadas pelo grimório: golpe concentrado, proteção e deslocamento.

| Entidade | E01 — contrato 2 | Mana | Recarga |
|---|---|---:|---:|
| Salamandra | 125% do dano mágico comum, alcance 20 m | 150 | 3 |
| Sylph | Até 8 m de deslocamento extra, coordenada entre −30 e 30 | 100 | 3 |
| Undine | Proteção de 200 +100P em aliado consciente a até 10 m | 150 | 3 |
| Gnome | Proteção pessoal de 300 +100P | 175 | 3 |
| Leviathan | 150% do dano mágico comum, alcance 20 m | 200 | 3 |

Undine usa `/usar-espirito E01 eu` ou `a2`. Gnome usa `eu`. Sylph usa uma coordenada, como `/usar-espirito E01 8`. Deslocamento extra não devolve o movimento normal e não concede voo ou teleporte.

**E02**, no contrato 3, é uma técnica ofensiva de 150% do dano mágico comum, alcance 20 m, 250 mana e recarga 4. Testa Defesa Mágica e admite reação do inimigo. Equipamentos somam seu dano depois do multiplicador. Intenção é não letal.

## Mergulho e ressonância

`/mergulho` exige contrato 4 e NV75. Usa uma ação e 150 mana. Dura três turnos próprios, contando o turno de ativação, cobrando 50 mana no início de cada um dos dois turnos seguintes. No quarto turno, ou sem recursos para manter, encerra. Só pode ser ativado uma vez por encontro.

Durante Mergulho, E02 passa de 150% a 175%. Não concede ação adicional, reserva de mana, bônus livre ou invulnerabilidade. O personagem continua sujeito a alcance, recarga, reações e encerramento do Mergulho por falta de mana, mantendo o personagem apto ao combate físico. A transformação não altera outros ataques ou atributos nesta versão.

No contrato 5, E02 durante Mergulho usa 200% contra inimigos classificados pelo administrador como demoníacos. Para os elementais é a adaptação de ressonância sagrada da campanha; para Leviathan, ressonância ancestral. Não significa que todas essas entidades tenham essa mesma transformação oficialmente demonstrada. Não há morte, purificação ou vitória garantida. Arcano continua sendo outra trilha.

Encontros anteriores à implementação não recebem os poderes retroativamente. Use as consultas para preparar a próxima aventura.

## Dríade

Dríade funciona como mentora, sem ocupar vaga de contrato. Qualquer magia pode buscar a prova de NV25 e uma execução elegível NV20+, validada pelo administrador. O benefício permanente é **+1 nos testes de investigação**, com teto combinado +2 incluindo ferramentas. Não concede XP extra, estágio ou técnica livre. Só pode ser validada uma vez por ficha.

## Administração

No grupo de fichas:

```text
/vincular-espirito Nome | salamandra | ID_EXECUCAO
/validar-espirito Nome | ID_EXECUCAO
/liberar-espirito Nome | motivo com pelo menos dez caracteres
/validar-mentoria Nome | ID_EXECUCAO
```

Conceder por saga exige NV25, prova NV20+, compatibilidade, vaga e ausência de outro vínculo. Inicia contrato 1, sem pular sincronização ou etapas. Liberação encerra o vínculo, registra o motivo, libera a vaga e não refaz o sorteio. Não é permitida durante encontro/inscrição. Mortos ou internados não recebem validações novas; o administrador pode liberar um vínculo de personagem morto após terminar a atividade.

Para classificar um inimigo no grupo do encontro:

```text
/classificar-inimigo 1 | demonio
/classificar-inimigo 1 | comum
```

Somente o administrador pode registrar essa classificação. O nome do inimigo ou a narração da IA não ativam a condição. A Central Administrativa do painel também aceita os comandos de vínculo e mentoria.

## Persistência

Ficha guarda contrato, sorteio, treinamento e provas. `spirit_bindings` mantém exclusividade por entidade e por jogador, com validação também no PostgreSQL. `spirit_mentorships` guarda as mentorias. O histórico individual registra alterações; o anúncio usa a fila transacional. Exclusão remove vínculo e avisos pessoais persistidos e libera a vaga, preservando os demais jogadores. Mensagens já enviadas no WhatsApp continuam sujeitas aos limites externos descritos na exclusão administrativa.
