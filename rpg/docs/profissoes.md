# Profissões, coleta e fabricação

## Escolher e acompanhar
Use os comandos em Fichas e Esquadrões ou no Mercado do Reino. Uma profissão fica ativa por personagem; o nível profissional é independente do combate. Não é necessário ter profissão para comprar, vender ou trocar materiais e produtos.

```text
/profissoes
/profissao herbalista
/profissao
```

| Profissão | Atividade e fornecedores |
|---|---|
| Herbalista | Coleta ervas, flores, raízes e madeira no Bosque de Hage e nos Campos de Kikka. |
| Minerador | Extrai ferro, cobre e sílica na Mina de Clover; cristais e aço-mana nas Galerias de Cristal. |
| Alquimista | Compra plantas e materiais minerais para fabricar poções de HP, mana e frascos de fumaça. |
| Ferreiro | Compra metais, cristais e madeira para fabricar armas e proteções. |

## Nível e experiência

| Nível profissional | Grau |
|---|---|
| 1–10 | Aprendiz |
| 11–20 | Praticante |
| 21–30 | Profissional |
| 31–40 | Especialista |
| 41–50 | Mestre |

Cada avanço exige 30 + 5 × nível atual de XP. Trabalhos adequados concedem o XP indicado na consulta. Dez níveis acima do requisito, o XP cai pela metade; vinte níveis acima, deixa de conceder XP. Continua sendo possível produzir. Vendas, presentes, trocas e compras não concedem XP profissional. NV50 é o limite.

No NV21, /ramo-profissao NOME escolhe um ramo permanente para aquela profissão. O ramo dá +20% de XP nas atividades correspondentes; em coleta também acrescenta uma unidade do primeiro material. Não bloqueia outras receitas. Herbalista: medicinal ou botanica; Minerador: metais ou cristais; Alquimista: vitalidade ou mana; Ferreiro: armas ou protecoes.

## Trabalhos com tempo

```text
/locais-coleta
/coletar H01
/profissao
/recolher
```

Fabricantes consultam /receitas e iniciam com /fabricar A01 ou /trabalhar ID. São 54 trabalhos, incluindo 12 receitas exclusivas avançadas de Ferreiro e Alquimista. Apenas um trabalho pode ficar pendente. Cada personagem pode iniciar seis trabalhos por dia, contando todas as profissões, com renovação à meia-noite de São Paulo. A duração varia de 15 a 60 minutos.

Ingredientes são consumidos no início. Nenhum produto ou XP é concedido antes do prazo. Após o prazo, /recolher entrega os produtos e o XP uma única vez. A passagem do tempo não recolhe automaticamente. Trabalhos ficam preservados após reinício. Podem continuar enquanto o jogador realiza outras atividades, mas iniciar e recolher exige estar livre de combate, treino e internação. O limite de inventário é 99 por item; se ficar cheio, libere espaço e recolha novamente.

/cancelar-trabalho confirmar encerra sem produto ou XP. Não devolve ingredientes ou utilização diária. /trocar-profissao NOME confirmar muda a profissão ativa depois de sete dias desde a escolha anterior, sem trabalho pendente. Níveis e ramos de todas as profissões são preservados.

O Natal em Dobro também se aplica ao XP profissional: o fator é calculado pelo término previsto do trabalho e registrado no início. Recolher depois não altera o fator. Materiais e produtos não são duplicados.

## Comércio entre jogadores
Materiais e produtos usam o inventário comum. Consulte /inventario e /item ID. Não são vendidos nem recomprados pela loja do reino. Negocie preços diretamente; os impostos existentes continuam: 10% sobre ouro em troca com itens, 5% sobre presente de ouro, permuta sem ouro isenta.

```text
/trocar Nome | M01 3 | ouro 20
/trocas
/aceitar-troca P000001
```

Trocas exigem aceite do destinatário e revalidam estoque, saldo e espaço. Uma proposta não reserva recursos. O exemplo de ID de proposta deve ser substituído pelo ID recebido. Presentes usam /presentear Nome | M01 3.

## Matérias-primas como prêmios e tesouros
Novas quests, missões de objetivos, masmorras e atividades de eventos também premiam lotes variados de materiais cadastrados. Não é necessário escolher uma profissão para receber, guardar ou negociar esses recursos. A origem pode ser exploração, recuperação de suprimentos ou pagamento da missão; não depende de retirar componentes de um inimigo.

| Atividade | Materiais e entrega |
|---|---|
| Quests | Pelo menos dois tipos por lote; a região e o nível mínimo da missão orientam os materiais. Entrega na vitória aos participantes elegíveis. |
| Missões de objetivos | Suprimentos adequados ao tema. Sucesso parcial entrega metade da quantidade, arredondada para baixo, com mínimo de uma unidade por tipo. Exige contribuição válida. |
| Masmorra nível 1 | Lote de três tipos ligados às ruínas, podendo conter um fragmento adicional, além dos prêmios anteriores. Apenas na conclusão final. |
| Masmorra nível 2 | Lote de ruínas com pelo menos um componente raro. Apenas na conclusão final. |
| Masmorra nível 3 | Pode incluir aço-mana e cristais lapidáveis, com pelo menos um componente raro. Apenas na conclusão final. |
| Atividades de eventos | Lotes temáticos entregues na conclusão elegível da atividade; independem do pagamento posterior do ouro pelo Tesouro. Abrir um evento não entrega materiais. |

Florestas favorecem ervas, raízes e madeira; temas botânicos, plantas; minas e forjas, metais e sílica; ruínas, minerais e cristais. Operações com nível mínimo mais alto e masmorras superiores ampliam o conjunto para componentes raros. Os doze materiais possuem aplicação nas receitas existentes, incluindo M09 Fragmento de mana recuperado. Não há material novo sem receita.

O lote é definido e registrado na formação da atividade. Reiniciar, consultar ou repetir a entrega não refaz o sorteio nem repete o prêmio. Masmorras não entregam materiais ao passar de sala ou ao derrubar somente o boss: é necessário concluir toda a onda final. Sem entrega em derrota, fuga ou cancelamento. Materiais não concedem XP profissional e não são duplicados pelo Natal em Dobro.

Matérias-primas de quests, missões, masmorras e eventos não têm cota diária por personagem. Cada atividade elegível entrega seu lote uma vez; inventário cheio mantém o excedente guardado para recolhimento. Profissões de coleta mantêm seus seis trabalhos por dia, como regra separada das recompensas de aventuras.

O inventário comporta 99 unidades por material. Excedentes ficam guardados com recibo; libere espaço e use /recolher-materiais em Fichas ou no Mercado, fora de atividades incompatíveis. Esse comando não exige profissão e não concede XP. A retirada pode ser repetida para recolher o restante, sem duplicar unidades.

Encontros já iniciados mantêm o prêmio anterior: os que possuíam apenas fragmentos continuam com esses fragmentos; missões e eventos antigos não ganham sorteio retroativo. Equipamentos, tesouros, orçamento festivo e moedas mantêm suas regras próprias.

## Produtos e uso
Poções básicas fabricadas recuperam 150 HP ou 100 mana; elixires, 300 HP ou 200 mana; essências, 500 HP ou 350 mana. Cada produto tem requisito de nível de combate para uso, independente do nível necessário para fabricá-lo. /usar-item usa a ação e o limite de categoria por encontro; /acao-bonus usa uma poção por turno em Aventuras e Masmorras, sem ação extra de ataque. Não há uso na Arena, ressurreição ou alta antecipada. Armas e proteções usam os espaços e tetos existentes, sem conceder magias.

## Trabalhos e receitas

### Herbalista

| ID | Trabalho | NV | Minutos | Ingredientes | Produto |
|---|---|---:|---:|---|---|
| H01 | Bosque de Hage: ervas | 1 | 15 | Coleta | 4 Erva medicinal (M01) |
| H02 | Bosque de Hage: madeira | 1 | 15 | Coleta | 4 Madeira resistente (M07) |
| H03 | Campos de Kikka: flores | 11 | 20 | Coleta | 3 Flor de mana (M02) |
| H04 | Bosque de Hage: raízes | 11 | 20 | Coleta | 3 Raiz purificante (M03) |
| H05 | Coleta medicinal selecionada | 21 | 30 | Coleta | 6 Erva medicinal (M01), 2 Raiz purificante (M03) |
| H06 | Coleta botânica selecionada | 21 | 30 | Coleta | 4 Flor de mana (M02), 3 Madeira resistente (M07) |
| H07 | Campos de Kikka: flor de luar | 31 | 45 | Coleta | 2 Flor de luar (M10) |
| H08 | Reserva medicinal profunda | 31 | 45 | Coleta | 5 Raiz purificante (M03), 5 Erva medicinal (M01) |
| H09 | Colheita mestra medicinal | 41 | 60 | Coleta | 8 Erva medicinal (M01), 6 Raiz purificante (M03) |
| H10 | Colheita mestra de luar | 41 | 60 | Coleta | 4 Flor de luar (M10), 5 Flor de mana (M02) |

### Minerador

| ID | Trabalho | NV | Minutos | Ingredientes | Produto |
|---|---|---:|---:|---|---|
| N01 | Mina de Clover: ferro | 1 | 15 | Coleta | 4 Minério de ferro (M04) |
| N02 | Mina de Clover: cobre e sílica | 1 | 15 | Coleta | 3 Minério de cobre (M05), 3 Areia de sílica (M08) |
| N03 | Galerias: cristal bruto | 11 | 20 | Coleta | 3 Cristal bruto (M06) |
| N04 | Veio de ferro selecionado | 11 | 20 | Coleta | 6 Minério de ferro (M04) |
| N05 | Extração de metais mistos | 21 | 30 | Coleta | 6 Minério de ferro (M04), 4 Minério de cobre (M05) |
| N06 | Extração cristalina | 21 | 30 | Coleta | 4 Cristal bruto (M06), 4 Areia de sílica (M08) |
| N07 | Galerias: aço-mana | 31 | 45 | Coleta | 2 Minério de aço-mana (M11) |
| N08 | Galerias: cristal lapidável | 31 | 45 | Coleta | 2 Cristal lapidável (M12) |
| N09 | Extração mestra de aço-mana | 41 | 60 | Coleta | 4 Minério de aço-mana (M11), 6 Minério de ferro (M04) |
| N10 | Extração mestra de cristais | 41 | 60 | Coleta | 4 Cristal lapidável (M12), 5 Cristal bruto (M06) |

### Alquimista

| ID | Trabalho | NV | Minutos | Ingredientes | Produto |
|---|---|---:|---:|---|---|
| A01 | Tônico de Ervas | 1 | 15 | 3 Erva medicinal (M01), 1 Areia de sílica (M08) | 1 Tônico de Ervas (C01) |
| A02 | Frasco de Fumaça | 1 | 15 | 2 Erva medicinal (M01), 2 Madeira resistente (M07), 1 Areia de sílica (M08) | 1 Frasco de Fumaça Vegetal (C07) |
| A03 | Infusão de Mana | 11 | 20 | 3 Flor de mana (M02), 1 Cristal bruto (M06), 1 Areia de sílica (M08) | 1 Infusão de Mana (C02) |
| A04 | Lote de Tônicos | 11 | 20 | 6 Erva medicinal (M01), 2 Areia de sílica (M08) | 2 Tônico de Ervas (C01) |
| A05 | Elixir Restaurador | 21 | 30 | 5 Erva medicinal (M01), 3 Raiz purificante (M03), 2 Cristal bruto (M06), 1 Areia de sílica (M08) | 1 Elixir Restaurador (C03) |
| A06 | Elixir de Mana | 21 | 30 | 5 Flor de mana (M02), 2 Raiz purificante (M03), 3 Cristal bruto (M06), 1 Areia de sílica (M08) | 1 Elixir de Mana (C04) |
| A07 | Lote de Elixires Restauradores | 31 | 45 | 10 Erva medicinal (M01), 6 Raiz purificante (M03), 4 Cristal bruto (M06), 2 Areia de sílica (M08) | 2 Elixir Restaurador (C03) |
| A08 | Lote de Elixires de Mana | 31 | 45 | 10 Flor de mana (M02), 4 Raiz purificante (M03), 6 Cristal bruto (M06), 2 Areia de sílica (M08) | 2 Elixir de Mana (C04) |
| A09 | Essência Restauradora | 41 | 60 | 4 Flor de luar (M10), 6 Raiz purificante (M03), 2 Cristal lapidável (M12), 2 Fragmento de mana recuperado (M09), 1 Areia de sílica (M08) | 1 Essência Restauradora (C05) |
| A10 | Essência de Mana | 41 | 60 | 4 Flor de luar (M10), 6 Flor de mana (M02), 3 Cristal lapidável (M12), 2 Fragmento de mana recuperado (M09), 1 Areia de sílica (M08) | 1 Essência de Mana (C06) |

### Ferreiro

| ID | Trabalho | NV | Minutos | Ingredientes | Produto |
|---|---|---:|---:|---|---|
| F01 | Adaga de Oficina | 1 | 15 | 4 Minério de ferro (M04), 2 Madeira resistente (M07) | 1 Adaga de Oficina (C11) |
| F02 | Proteção de Ferro | 1 | 15 | 6 Minério de ferro (M04), 2 Minério de cobre (M05) | 1 Proteção de Ferro (C14) |
| F03 | Lança de Oficina | 11 | 20 | 6 Minério de ferro (M04), 4 Madeira resistente (M07) | 1 Lança de Oficina (C12) |
| F04 | Espada de Oficina | 11 | 20 | 8 Minério de ferro (M04), 2 Minério de cobre (M05), 2 Madeira resistente (M07) | 1 Espada de Oficina (C13) |
| F05 | Proteção de Aço-mana | 21 | 30 | 10 Minério de ferro (M04), 4 Cristal bruto (M06), 3 Minério de cobre (M05) | 1 Proteção de Aço-mana (C15) |
| F06 | Lote de Adagas | 21 | 30 | 12 Minério de ferro (M04), 6 Madeira resistente (M07) | 3 Adaga de Oficina (C11) |
| F07 | Proteção de Vanguarda | 31 | 45 | 4 Minério de aço-mana (M11), 8 Minério de ferro (M04), 4 Cristal bruto (M06) | 1 Proteção de Vanguarda (C16) |
| F08 | Proteção de Retaguarda | 31 | 45 | 3 Minério de aço-mana (M11), 3 Cristal lapidável (M12), 4 Minério de cobre (M05) | 1 Proteção de Retaguarda (C17) |
| F09 | Martelo de Ruptura | 41 | 60 | 6 Minério de aço-mana (M11), 4 Madeira resistente (M07), 2 Cristal lapidável (M12), 2 Fragmento de mana recuperado (M09) | 1 Martelo de Ruptura (C18) |
| F10 | Lâmina de Vanguarda | 41 | 60 | 6 Minério de aço-mana (M11), 4 Cristal lapidável (M12), 3 Madeira resistente (M07), 2 Fragmento de mana recuperado (M09) | 1 Lâmina de Vanguarda (C19) |

## Receitas exclusivas de alto nível

As seis receitas adicionais de Ferreiro e as seis de Alquimista são exclusivas de fabricação profissional. Os produtos podem ser negociados entre jogadores; nenhuma dessas peças é vendida pela loja. O nível profissional libera a receita e o nível do personagem libera o uso do produto.

| Receita | NV profissional | Minutos | Ingredientes | Produto (ID) | NV de combate |
|---|---:|---:|---|---|---:|
| F11 | 31 | 45 | 8 × M04, 4 × M11, 2 × M09, 3 × M07 | Sabre de Aço-mana (C20) | 25 |
| F12 | 31 | 45 | 12 × M04, 4 × M11, 3 × M06, 4 × M05 | Couraça do Bastião (C21) | 30 |
| F13 | 41 | 60 | 6 × M11, 4 × M12, 4 × M09, 4 × M07 | Manto de Cristal Forjado (C22) | 35 |
| F14 | 50 | 60 | 10 × M11, 5 × M12, 6 × M09, 4 × M07 | Cimitarra do Mestre (C23) | 40 |
| F15 | 50 | 60 | 10 × M11, 4 × M12, 6 × M09, 8 × M04 | Martelo do Mestre (C24) | 40 |
| F16 | 50 | 60 | 12 × M11, 6 × M12, 8 × M09, 6 × M05 | Armadura da Forja Real (C25) | 45 |
| A11 | 41 | 45 | 8 × M01, 6 × M03, 3 × M10, 2 × M12, 2 × M08 | Elixir Vital Superior (C26) | 30 |
| A12 | 41 | 45 | 8 × M02, 5 × M06, 3 × M10, 3 × M09, 2 × M08 | Elixir de Mana Superior (C27) | 30 |
| A13 | 50 | 60 | 7 × M10, 10 × M03, 5 × M12, 4 × M09, 3 × M08 | Essência Vital do Mestre (C28) | 45 |
| A14 | 50 | 60 | 7 × M10, 10 × M02, 6 × M12, 5 × M09, 3 × M08 | Essência de Mana do Mestre (C29) | 45 |
| A15 | 31 | 45 | 6 × M01, 6 × M03, 2 × M10, 2 × M08 | Soro Purificador Duplo (C30) | 25 |
| A16 | 41 | 60 | 5 × M03, 4 × M10, 3 × M09, 2 × M12, 2 × M08 | Soro de Equilíbrio Térmico (C31) | 35 |

| Produto | Efeito |
|---|---|
| C20 — Sabre de Aço-mana | +2 no acerto físico, +25 dano físico bruto e +1d10 no acerto. Alcance 2 m; respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C21 — Couraça do Bastião | +2 defesa física e +1 defesa mágica. Respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C22 — Manto de Cristal Forjado | +1 defesa física, +2 defesa mágica e +100 mana máxima. Respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C23 — Cimitarra do Mestre | +2 no acerto físico, +50 dano físico bruto e +2d6 no acerto. Alcance 2 m; respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C24 — Martelo do Mestre | +2 no acerto físico, +50 dano físico bruto e +1d12 no acerto. Alcance 2 m; respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C25 — Armadura da Forja Real | +2 defesa física, +2 defesa mágica e +150 mana máxima. Respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C26 — Elixir Vital Superior | Recupera até 750 HP do usuário consciente, até seu máximo. Usa /acao-bonus ou /usar-item conforme as regras de poções. Fabricação exclusiva de Alquimista. |
| C27 — Elixir de Mana Superior | Recupera até 500 mana do usuário consciente, até seu máximo. Usa /acao-bonus ou /usar-item conforme as regras de poções. Fabricação exclusiva de Alquimista. |
| C28 — Essência Vital do Mestre | Recupera até 1000 HP do usuário consciente, até seu máximo. Usa /acao-bonus ou /usar-item conforme as regras de poções. Fabricação exclusiva de Alquimista. |
| C29 — Essência de Mana do Mestre | Recupera até 750 mana do usuário consciente, até seu máximo. Usa /acao-bonus ou /usar-item conforme as regras de poções. Fabricação exclusiva de Alquimista. |
| C30 — Soro Purificador Duplo | Remove envenenado e sangrando ativos do usuário consciente com uma ação principal. Não recupera HP. Fabricação exclusiva de Alquimista. |
| C31 — Soro de Equilíbrio Térmico | Remove queimando e congelado ativos do usuário consciente com uma ação principal. Não recupera HP. Fabricação exclusiva de Alquimista. |

Use /receitas para consultar o catálogo da profissão ativa, /fabricar ID para consumir os materiais e iniciar o trabalho, /recolher após o prazo, /item ID para conferir os efeitos e /equipar ID para armas ou proteções. As essências de HP e mana usam as regras comuns de poções. Os soros tratam condições com uma ação principal.
