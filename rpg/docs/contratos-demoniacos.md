## Contratos demoníacos e ritual de amarração

**Grimórios de três, quatro e cinco folhas podem buscar contratos.** Folhas raras conservam suas vantagens próprias e não concedem entidade ou Antimagia automaticamente. As regras numéricas, entidades e caçadas desta seção são adaptações da campanha, não valores oficiais da obra.

A referência narrativa é o ritual de amarração, que usa uma ligação com a entidade, como uma relíquia, para invocá-la e confrontá-la. Contratar e alojar um demônio em um grimório de cinco folhas são situações diferentes. Referências: [ritual no capítulo 266](https://blackclover.fandom.com/wiki/Chapter_266), [ritual e relíquia no capítulo 286](https://blackclover.fandom.com/wiki/Chapter_286) e [escalões dos demônios](https://blackclover.fandom.com/wiki/Devil). A apresentação destes escalões pode antecipar informações do mangá posteriores ao anime de 170 episódios.

### Onde encontrar demônios e relíquias

O bestiário já tinha oito perfis inferiores/intermediários em faixas NV41–100, principalmente em ruínas e cavernas. Novos encontros agora também podem selecionar quatro manifestações de escalão, a partir de NV25, NV50, NV75 e NV100, respeitando o tipo de inimigo exigido pela missão e o habitat. Uma missão de bandidos não passa a ser uma caçada demoníaca.

| Escalão | Nível mínimo do personagem | Caçada garantida | Grupo da caçada | Preço da invocação |
|---|---:|---|---:|---:|
| Inferior | 25 | Q23 | Livre | 250 ouros + 100 mana |
| Intermediário | 50 | Q24 | Livre | 500 ouros + 100 mana |
| Superior | 75 | Q25 | Livre | 1.000 ouros + 100 mana |
| Supremo | 100 | Q26 | Livre; patente Grande Cavaleiro | 2.000 ouros + 100 mana |

Consulte `/quest Q23` até `/quest Q26` em Aventuras. Essas caçadas usam a fila normal: `/selecionar ID`, `/entrar EXPEDIÇÃO` e início administrativo. Cada vitória com participação elegível concede **uma relíquia vinculada**, de uma das duas linhagens do escalão. As caçadas renovam suas edições, mantendo o tema demoníaco; não têm limite diário de participação.

Em outros combates com presença demoníaca registrada, a chance por participante elegível é **15%**. Nas masmorras que realmente têm demônios, é **10%, 20% ou 30%** conforme o nível 1, 2 ou 3, somente após a vitória final. Atividades de festival com combate demoníaco também podem gerar o achado; provas recreativas não geram. Nada é entregue por derrota, fuga, cancelamento, abate isolado ou vitória intermediária de sala. As probabilidades e o resultado ficam congelados no encontro, sem novo sorteio por consulta ou reconexão.

Relíquias ficam em um registro pessoal separado do inventário negociável: não podem ser vendidas ou transferidas. `/reliquias` mostra as quantidades e `/demonios` apresenta as entidades. O registro impede receber duas vezes pelo mesmo resultado. Em eventos narrativos, o administrador também pode conceder uma relíquia apoiada em execução real e elegível, sem criar contrato diretamente.

### Estudos e preparação

1. Consulte `/estudo-proibido`, disponível a qualquer quantidade de folhas.
2. Conclua com participação elegível uma missão de investigação, como O02.
3. Depois, conclua uma missão de resgate/escolta, como O03.
4. Com relíquia e nível do escalão, use `/preparar-ritual DV01`, substituindo pelo ID desejado. O preparo confere os estudos; não consome recursos.
5. Superior e Supremo também exigem autorização administrativa apoiada em prova elegível de NV65 ou NV90, respectivamente.

A missão pode ser a original ou uma edição renovada. Derrota, cancelamento, participação sem contribuição elegível e missão de despertar pessoal não cumprem os estudos. As folhas não substituem nenhuma etapa.

### O confronto ritual

Em **Aventuras**, quando o canal estiver livre e sem formação, use `/ritual-amarracao DV01`. O personagem precisa ter especialização escolhida, estar livre de outras atividades, possuir HP acima de 35%, os ouros da tabela, 100 mana e uma relíquia da entidade. Não pode ter outro pacto ou proposta pendente.

A invocação consome os recursos uma única vez e cria um combate solo verdadeiro contra a manifestação. Use `/menu`, `/status`, `/usar`, `/acao`, `/mover`, `/reagir` e `/fim`, com suas regras normais. A criatura pode causar derrota e internação. Seus ataques rituais são não letais; vencer significa subjugar a manifestação, sem afirmar destruição definitiva do coração de um demônio superior.

**O ritual não dá XP, ouro, méritos, materiais, cristais ou tesouro**, mesmo se o golpe final vier de item ou técnica espiritual. Derrota, fuga ou encerramento administrativo não concedem pacto e não devolvem os recursos da invocação.

Após vencer, escolha uma vez:

- `/aceitar-pacto subjugacao`: custo normal de mana das técnicas demoníacas, com sacrifício maior de HP.
- `/aceitar-pacto igualdade`: sacrifício menor, com custo de mana 25% maior, arredondado para cima.
- `/recusar-pacto`: abandona a proposta, sem devolver os custos do ritual.

Os termos têm preços determinísticos nesta adaptação: nenhum agente decide sozinho gastar recursos, aceitar contrato ou conceder poder. Um personagem mantém **um pacto demoníaco ativo**. As oito entradas são arquétipos originais, com manifestações próprias por vínculo, sem tomar os demônios canônicos de seus personagens.

### Poderes e seus preços

| Escalão | Sacrifício por técnica: subjugação | Sacrifício por técnica: igualdade |
|---|---:|---:|
| Inferior | 3% do HP máximo | 2% do HP máximo |
| Intermediário | 5% | 3% |
| Superior | 7% | 5% |
| Supremo | 10% | 6% |

O custo de HP é arredondado para cima e só pode ser pago se o personagem continuar acima de zero. É um preço de conjuração, não dano inimigo: barreiras não o absorvem e ele não dispara retaliação ou recuperação por sofrer ataque. Técnicas inválidas não cobram recursos. Se a execução for válida e o ataque errar ou o alvo resistir, mana, HP, ação/movimento e recarga continuam gastos.

Cada arquétipo oferece **duas técnicas próprias**, descritas no catálogo seguinte. `/pacto` mostra o vínculo; `/demonio DV01` detalha a entidade. Use `/usar-demonio D01 ALVO` ou `/usar-demonio D02 ALVO`, também disponíveis pelo menu. As técnicas usam o elemento e os números do personagem, sem conceder outro atributo mágico completo.

Esses poderes usam as defesas, resistências, críticos e reações normais do motor. Não são escolhas do grimório, não gastam seus marcos e **não recebem desconto, potência ou Transgressão das folhas**. A Sorte de quatro folhas continua podendo repetir um ataque declarado que errou, pagando o sacrifício uma única vez. Não concedem ações extras, imobilização sem resistência, dano verdadeiro, imunidade, Antimagia ou controle absoluto da realidade. Funções que exigem aliado não estão disponíveis na Arena 1×1. Novos combates compatíveis congelam o vínculo no início; encontros anteriores não ganham poderes retroativamente.

### Sincronização e evolução

- Contrato 1: recebido após ritual e aceite; libera D01.
- Contrato 2: sincronização 30, nível do escalão +10 (máximo exigido NV100) e prova inédita validada; libera D02.
- Contrato 3: sincronização 70, nível do escalão +20 (máximo exigido NV100) e outra prova inédita; libera União.

`/treino-demonio descrição` exige 40–1000 caracteres e estar fora de atividades: até um treino diário, +2 sincronização. Vitórias elegíveis em atividades com nível mínimo de pelo menos metade do nível atual concedem até +3. O limite combinado é **6 sincronizações por dia de São Paulo**, até 100; os treinos não dão XP de atributo. Cada execução conta uma única vez para o vínculo.

Após validação administrativa, `/evoluir-pacto` confere os requisitos e consome a prova. Provas não podem se repetir entre avanços. Não há evolução automática por dizer que treinou em uma cena.

### União demoníaca

No contrato 3, `/uniao-demonica` usa **uma ação principal e 200 mana**. Dura três turnos próprios, incluindo o de ativação, cobrando 50 mana no começo dos dois turnos seguintes. Acaba no quarto turno, por incapacidade ou falta de mana de manutenção. Um uso por atividade inteira; mudar de sala não renova o uso.

Durante a União, o sacrifício de HP das técnicas demoníacas cai à metade e a base de dano/escudo delas aumenta 20%. Não aumenta duração, alvos, movimento ou controle. Não pode coexistir com Mergulho espiritual; os vínculos podem existir na mesma ficha, mas suas manifestações são alternativas. Usar União não concede voo, outra ação ou acesso irrestrito a 100% do poder da entidade.

`/romper-pacto confirmar`, fora de atividades, encerra o vínculo e sua sincronização, arquivando o histórico sem devolver relíquias. O pacto não troca folhas, elemento, especialização ou sorteios existentes.
