# Criação: escolha elemental ou sorteio

No grupo de fichas, o jogador usa seu próprio WhatsApp:

```text
/criar Akira | masculino | P I M
```

O jogador escolhe nome e três atributos diferentes e pode escolher uma das 18 magias disponíveis:

```text
/criar Akira | masculino | Fogo | P I M
```

Opções: **Fogo, Água, Vento, Terra, Gelo, Raio, Névoa, Fumaça, Areia, Pedra, Cristal, Plantas, Árvore, Espinheiros, Fungos, Neve, Cinzas e Lama**.

O formato sem magia, `/criar Akira | masculino | P I M`, sorteia entre as outras 72 magias do catálogo, excluindo essas 18. Não é possível escolher diretamente Tempo, Espacial ou outro atributo fora da lista; é necessário optar pelo sorteio. Antimagia e referências bloqueadas continuam indisponíveis.

O jogador deve consultar `/elementos`, `/atributos` e `/modelos` se precisar de orientação.

A base mantém **10.800 combinações**: 90 atributos-base × 12 manifestações visuais × 10 estilos visuais. Ao escolher uma elemental, a manifestação/estilo é sorteada entre suas 120 variações. Sem escolher magia, são 8.640 combinações entre as outras 72 magias. Cada combinação tem um identificador estável (`MV00001` a `MV10800`) e uma linha na tabela `magic_variants` do PostgreSQL. Exemplo de nome: `Fogo · Brilho · Arcos`. Cada formato tem sorteio uniforme dentro do seu conjunto e independente do sorteio das folhas. As probabilidades de folhas são iguais com ou sem escolha de magia.

Essas combinações são adaptações temáticas da campanha, não 10.800 atributos oficiais nem 10.800 efeitos de combate. A manifestação e o estilo orientam a aparência da magia, sem conceder bônus, dano, nova condição, segundo atributo ou poderes automáticos. Custos, alcance, ataques e defesas permanecem iguais. Antimagia e variantes ainda sem regras não fazem parte do sorteio.

## Folhas

| Bilhete uniforme, de 1 a 10.000 | Folhas | Probabilidade |
|---|---|---|
| 1 a 9.799 | 3 | 97,99% |
| 9.800 a 9.999 | 4 | 2% |
| 10.000 | 5 | 0,01% |

Ter cinco folhas não concede automaticamente demônio, contrato ou Antimagia. Quatro folhas concedem desconto de mana e Sorte do Escolhido; cinco folhas concedem potência e Transgressão nos novos combates. Veja [grimórios raros](grimorios-raros.md). É uma adaptação da campanha: receber cinco folhas na criação não reproduz necessariamente as condições narrativas da obra.

## Persistência e consultas

A ficha JSON guarda `creation_version`, `creation_mode` (escolha ou sorteio), atributo-base, `magic_variant` (ID, versão, manifestação, estilo e título) e `grimoire` (folhas, bilhete e versão). O commit existente grava ficha, auditoria e resposta na mesma transação, com deduplicação e controle de concorrência.

- `/ficha`: mostra atributo, manifestação, ID e folhas.
- `/magia`: explica o resultado do próprio personagem.
- `/magia Tempo`: consulta uma referência e seus limites, sem alterar a ficha.
- `/elementos`: resumo curto da cerimônia, sem listar a base inteira.
- `/redistribuir F D V`: quando elegível, altera somente os pontos iniciais; preserva integralmente sorteios e grimório.

Repetir `/criar`, mesmo com outra mensagem ou outro nome, não altera a ficha nem refaz sorteio. A unicidade é a identidade do jogador já reconhecida pelo sistema; outra conta de WhatsApp continua sendo outra identidade. A IA narra o registro confirmado, sem escolher resultados.

Fichas anteriores ficam intactas. Quando não possuem campo `grimoire`, continuam exibindo três folhas como antes, sem sorteio retroativo. Exclusão administrativa com confirmação está disponível por `/delete`, em procedimento separado. Redistribuição e criação repetida não refazem os sorteios de uma ficha existente.

Validação: teste de todas as 10.800 combinações sem repetição, todos os 10.000 bilhetes (9.799/200/1), entradas inválidas sem consumo de sorteio, criação repetida, redistribuição, legado e integração Node-RED/PostgreSQL com tabela real e persistência da variante.
