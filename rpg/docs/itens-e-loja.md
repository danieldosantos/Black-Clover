# Loja, equipamentos e tesouros mágicos

As fichas abaixo são adaptações locais baseadas no catálogo fornecido pelo administrador. Os preços e efeitos não são regras oficiais de Black Clover. Os 39 objetos do catálogo foram classificados: itens com regra disponível, exclusivos de masmorra e referências reservadas. Acrescentamos duas variantes ancestrais e duas poções, totalizando 43 entradas.

## Comandos

No grupo **🛒 Mercado do Reino**, use `/loja`, `/catalogo-itens`, `/item`, `/comprar`, `/vender` e `/inventario`. Para `/equipar`, `/desequipar` e `/equipamentos`, utilize o grupo **🍀 Fichas e Esquadrões**:

```text
/loja
/catalogo-itens
/item I02
/comprar I02 1
/vender I02 1
/equipar I02
/equipar I13 acessorio1
/desequipar arma
/equipamentos
/inventario
```

A compra informa o custo total e o saldo. Pode comprar antes do nível exigido, mas só equipar ou usar após atingir esse nível. Quantidade entre 1 e 99, com até 99 unidades compradas por item no inventário. A revenda dos itens da loja paga metade do preço, arredondada para baixo. Itens equipados precisam ser retirados antes da venda, inclusive quando há cópias. Não há transferência entre jogadores ou compra de item exclusivo. Os tesouros antigos, como Cristal de mana, continuam preservados, sem uso ou venda nesta versão.

## Espaços e limites

Cada personagem possui uma arma/foco, uma proteção corporal, dois acessórios e uma ferramenta ativa. Só recebe bônus de itens possuídos, equipados no espaço correto e com requisito atendido. Cópias do mesmo ID não podem ocupar dois espaços. Variações diferentes podem coexistir, respeitando os tetos:

- Acerto físico e mágico: +2 de equipamento em cada teste.
- Defesa física e mágica: +2 em cada defesa, incluindo fumaça temporária.
- Dano adicional: +50 no total por ataque e por alvo atingido, após os multiplicadores da técnica e antes das reduções. Não concede acerto automático.
- Mana máxima: +200 no total. Equipar não recupera mana; desequipar limita a mana atual ao novo máximo.

Compras, vendas e trocas ficam bloqueadas enquanto o jogador participa de encontro ou está inscrito em portal. A regra clínica de internação e morte continua valendo. Novas ativações de combate exigem encontros iniciados nesta versão; mesas anteriores preservam seus regras.

## Itens disponíveis na loja

| ID | Item | Nível | Compra | Revenda |
|---|---|---:|---:|---:|
| I01 | Vassoura Mágica | 1 | 75 | 37 |
| I02 | Varinha Mágica | 1 | 50 | 25 |
| I03 | Ferramenta Mágica de Comunicação | 1 | 350 | 175 |
| I04 | Óculos Detectores de Mana | 5 | 400 | 200 |
| I06 | Ferramenta Geradora de Barreiras | 10 | 1500 | 750 |
| I08 | Spew-Smoke | 1 | 250 | 125 |
| I11 | Faca Paralisadora | 10 | 1200 | 600 |
| I13 | Anel Amplificador de Magia | 10 | 1500 | 750 |
| I14 | Colar Amplificador de Magia | 10 | 2000 | 1000 |
| P01 | Poção Restauradora | 1 | 50 | 25 |
| P02 | Poção de Mana | 1 | 75 | 37 |

Valores em ouro. Estoque da loja é virtual; a compra nunca cria objetos para outros jogadores. As verificações e o débito usam o mesmo commit transacional da ficha.

## Exclusivos das masmorras

Estes equipamentos não aparecem em `/loja` e não podem ser comprados ou revendidos. Podem repetir como saque; possuir cópias não multiplica o bônus.

| ID | Item | Raridade | Nível para equipar |
|---|---|---|---:|
| I10 | Ferramenta de Mana Skin | raro | 10 |
| I12 | Crazy Cyclone | raro | 10 |
| I15 | Bracelete de Ocultação de Mana | epico | 20 |
| I16 | Manto do Desaparecimento | epico | 35 |
| I17 | Urna Absorvedora de Mana | epico | 35 |
| I18 | Sifão Mágico | lendario | 65 |
| D01 | Anel Amplificador Ancestral | lendario | 65 |
| D02 | Colar do Núcleo Ancestral | lendario | 65 |

### Chances do tesouro extra

| Masmorra | Chance por jogador | Raridade, se encontrar |
|---|---:|---|
| Nível 1 | 20% | Raro: 100% |
| Nível 2 | 35% | Raro: 60%; épico: 40% |
| Nível 3 | 60% | Raro: 20%; épico: 60%; lendário: 20% |

O item é escolhido com chances iguais entre os exclusivos da raridade sorteada. O sorteio é feito e salvo ao fechar a inscrição, junto com o plano da masmorra. Só é entregue na vitória a participantes elegíveis; fuga e morte excluem do saque, conforme as regras de recompensa existentes. Cada jogador pode receber no máximo um equipamento extra por execução. Os tesouros, moedas e XP anteriores continuam sendo concedidos normalmente. Consultas, ações repetidas e reinícios não refazem o sorteio. Masmorras já iniciadas antes desta versão não recebem saque extra retroativo.

## Uso em combate e exploração

No grupo do encontro, no próprio turno:

```text
/usar-item P01
/usar-item I06
/usar-item I11 1
/usar-item I17 1
```

Uma ativação de combate ocupa a ação principal. Falhar no ataque consome ação, mana e tentativa. Uma poção por encontro, compartilhada entre HP e mana; uma absorção por encontro, compartilhada entre urna e sifão; uma tentativa de faca, uma barreira de ferramenta e uma fumaça por encontro. Poções e fumaça consomem uma unidade. Ferramentas precisam estar equipadas. Não revive, não acorda personagem com mana zero nem encurta internação. As poções só são usadas por seu próprio portador consciente em combate.

A faca usa o ataque físico normal; ao acertar, a resistência do alvo é `d20 + Vigor + treinamento` (se for da especialização) contra `8 + Poder + treinamento do atacante`. 20 e 1 naturais não decidem sozinhos. Falha impede apenas o movimento do próximo turno do alvo. Ação e reação continuam disponíveis; a imunidade a nova aplicação dura até a rodada atual +3.

Durante a exploração estruturada de masmorras:

```text
/usar-item I04
/explorar
```

Uma ferramenta por jogador e sala, antes de investigar. O benefício de +1 ou +2 vale só para o próximo teste daquela sala, por até três minutos; não permite repetir o teste nem revela pistas automaticamente. Trocar de sala ou iniciar combate encerra o uso prático dessa ocultação/observação. Vassouras fazem observação aérea baixa, sem criar um sistema de voo de combate. O manto não fornece invisibilidade em combate. A comunicação coordena a formação local, sem enviar mensagens privadas ou cruzar grupos.

## Efeitos definidos por item

### I01 — Vassoura Mágica

Observação aérea baixa em exploração: +1 no próximo /explorar da sala, por até 3 minutos. Não habilita voo em combate nem ignora portas.
Ativação: 25 mana.

### I02 — Varinha Mágica

+1 acerto mágico enquanto equipada.
Bônus passivo enquanto equipado.

### I03 — Ferramenta Mágica de Comunicação

Coordenação da formação: +1 no próximo /explorar da sala por até 3 minutos. Registra um sinal público; não envia mensagens privadas ou a outros grupos.
Ativação: 10 mana.

### I04 — Óculos Detectores de Mana

+1 no próximo /explorar da sala por até 3 minutos. Detecta traços locais, sem revelar fichas ou salas futuras.
Ativação: 25 mana.

### I06 — Ferramenta Geradora de Barreiras

Ação: absorve 150 do próximo golpe acertado antes do próximo turno. Uma vez por encontro; não acumula proteção.
Ativação: 100 mana.

### I08 — Spew-Smoke

Ação: +1 defesa física/mágica até o próximo turno, respeitando o teto total de equipamentos de +2. Consome uma unidade; uma vez por encontro.
Ativação: 0 mana.

### I10 — Ferramenta de Mana Skin

+1 defesa mágica; não concede habilidade nova nem treino gratuito.
Bônus passivo enquanto equipado.

### I11 — Faca Paralisadora

Ação: ataque físico a até 2 m. Ao acertar, resistência de Vigor pode impedir o movimento do próximo turno do alvo; preserva ação/reação. Uma tentativa por encontro.
Ativação: 50 mana.

### I12 — Crazy Cyclone

+2 no próximo /explorar da sala por até 3 minutos. Observação aérea baixa; sem voo de combate.
Ativação: 50 mana.

### I13 — Anel Amplificador de Magia

+25 dano mágico bruto por alvo acertado, depois de multiplicadores e antes das reduções.
Bônus passivo enquanto equipado.

### I14 — Colar Amplificador de Magia

+100 mana máxima. Equipar não recupera mana; retirar limita a mana atual ao novo máximo.
Bônus passivo enquanto equipado.

### I15 — Bracelete de Ocultação de Mana

+1 defesa mágica; ativar durante exploração dá +1 no próximo /explorar da sala, até 3 minutos.
Ativação: 50 mana.

### I16 — Manto do Desaparecimento

Ocultação na exploração: +2 no próximo /explorar da sala, até 3 minutos. Não oculta sons; termina ao trocar de sala ou iniciar combate. Sem invisibilidade em combate.
Ativação: 100 mana.

### I17 — Urna Absorvedora de Mana

Ação: teste de ataque mágico a até 10 m, sujeito a esquiva. Rouba até 100 mana disponível do inimigo e recupera até esse valor, sem passar do máximo. Uma tentativa por encontro.
Ativação: 50 mana.

### I18 — Sifão Mágico

Como a urna, rouba até 200 mana. Compartilha limite de uma tentativa de absorção por encontro.
Ativação: 100 mana.

### D01 — Anel Amplificador Ancestral

Variante local: +50 dano mágico bruto; respeita o teto total de +50 por ataque.
Bônus passivo enquanto equipado.

### D02 — Colar do Núcleo Ancestral

Variante local: +200 mana máxima; sem recuperação ao equipar. Teto total de +200.
Bônus passivo enquanto equipado.

### P01 — Poção Restauradora

Ação: recupera 150 HP do próprio usuário consciente. Compartilha com poção de mana o limite de uma poção por encontro. Não reduz internação.
Ativação: 0 mana.

### P02 — Poção de Mana

Ação: recupera 100 mana do próprio usuário ainda consciente. Uma poção por encontro, compartilhada com a restauradora.
Ativação: 0 mana.

## Referências reservadas

Estes objetos ficam fora da loja e dos sorteios. Não concedem bônus por serem mencionados na narrativa. Grimórios não substituem o sorteio da criação nem liberam antimagia. Artefatos únicos, proibidos, implantes, criações de Rades e poderes extraordinários precisam de uma saga e regras próprias antes de qualquer concessão.

- I05 — Espelho Mágico.
- I07 — Golem de Segurança.
- I09 — Cabine de Eilia.
- I19 — Pedra de Mago do Reino Diamond.
- I20 — Pedra Mágica dos Elfos.
- I21 — Conjunto das Onze Pedras Mágicas.
- I22 — Special Properties +α.
- I23 — Escorpião Mágico.
- I24 — Ferramenta Criadora de Monstros.
- I25 — Espada Matadora de Demônios.
- I26 — Espada Habitadora de Demônios.
- I27 — Espada Destruidora de Demônios.
- I28 — Katana Cortadora de Demônios.
- I29 — Espada Imperial Elsdocia.
- I30 — Grimório de Três Folhas.
- I31 — Grimório de Quatro Folhas.
- I32 — Grimório de Cinco Folhas.
- I33 — Grimório de Diamond.
- I34 — Grimório de Heart.
- I35 — Grimório de Spade.
- I36 — Pergaminho Mágico de Hino.
- I37 — Candelo.
- I38 — Boneca Ocha-ami.
- I39 — Tengentsu.

## Persistência e rastreio

`item_catalog` mantém o catálogo; `character_equipment` projeta os espaços equipados; `item_transactions` registra compras, vendas, equipamentos, usos e saques com sequência única por jogador. O histórico completo permanece no banco, mesmo quando a ficha guarda somente os cem eventos mais recentes. Inventário, ouro e efeitos usam o commit existente do Node-RED. O manifesto de saque fica no registro da execução da masmorra. Excluir um personagem remove seus equipamentos e registros individuais; os resultados coletivos dos demais ficam preservados.

O motor aplica números e condições. A IA pode descrever o efeito, mas não criar efeitos adicionais por nome, raridade, descrição ou negociação.

## Controle de mana

Consulte [Pele e Zona de Mana](controle-de-mana.md): aprendizado por treino e prova, efeitos nos novos encontros e teto defensivo combinado +2. A ferramenta I10 não ensina Pele.
