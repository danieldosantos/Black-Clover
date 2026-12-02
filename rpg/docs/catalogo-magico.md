# Catálogo de atributos mágicos

A criação atual permite escolher uma das 18 magias (`/criar Nome | masculino | Fogo | P I M`) ou sortear entre as outras 72: `/criar Nome | masculino | P I M`. `/elementos` mostra apenas um resumo do sorteio. Esta lista documenta os atributos-base, não escolhas manuais.

Pesquisa baseada no índice comunitário Black Clover Wiki, consultado em 07/11/2026. Não é uma base oficial e não representa uma lista definitiva de possibilidades. As traduções e a disponibilidade são adaptações desta campanha. Cada registro em `nodered/src/catalog.json` contém sua referência individual.

## Fontes

- [Índice de atributos](https://blackclover.fandom.com/wiki/Category:Magic_Attributes).
- [Atributos adicionais de anime e jogos](https://blackclover.fandom.com/wiki/Category:Non-Canon_Magic_Attributes).
- [Papel: referência ao anime](https://blackclover.fandom.com/wiki/Paper_Magic).
- [Catalisador: referência ao anime](https://blackclover.fandom.com/wiki/Catalyst_Magic).
- [Antimagia: energia distinta](https://blackclover.fandom.com/wiki/Anti_Magic).

O índice geral mistura atributos, variantes e subcategorias. As subcategorias não foram tratadas como escolhas. Poderes verdadeiros e variantes demoníacas foram separados como referências não implementadas. Da seleção adicional foram incluídos apenas Papel e Catalisador, com referências de episódios confirmadas; não foram importadas criações de wikis de fanon. As entradas do índice geral não receberam uma classificação individual de aparição no mangá/anime sem essa verificação.

## Escolhas iniciais

90 atributos-base utilizados no sorteio, agrupados abaixo. Disponibilidade no nível 1 é uma decisão da campanha, não uma afirmação de que todos esses poderes são comuns ou acessíveis no universo original.

### Natureza

Fogo, Água, Vento, Terra, Gelo, Raio, Plantas, Névoa, Areia, Cinzas, Fumaça, Neve, Lama, Pedra, Rocha, Arenito, Árvore, Espinheiros, Trepadeiras, Flores de Cerejeira, Fungos, Ar, Vórtice.

### Materiais

Vidro, Cristal, Coríndon, Ferro, Aço, Mercúrio, Bronze, Cobre, Shakudo, Ocre Vermelho, Óleo Negro, Algodão, Gel, Muco, Bolhas.

### Corpo e criaturas

Bestas, Sangue, Corpo, Ossos, Cabelos, Pele, Olhos, Globos Oculares, Unhas, Língua, Asas, Veneno, Plantas Venenosas.

### Objetos e expressão

Correntes, Espadas, Corte, Fios, Espelhos, Pintura, Comida, Som, Canção, Bússola, Chaves, Dados, Dança Butoh, Cunhas de Gelo.

### Especiais

Luz, Trevas, Sombras, Espacial, Tempo, Gravidade, Estrelas, Sonhos, Memória, Imitação, Modificação, Transmutação, Recombinação, Permeação, Selamento, Barreira, Balança, Legião, Alma, Cadáveres de Alma, Palavras, Maldições, Árvore do Mundo.

### Anime adicional

Papel, Catalisador.

## Consulta e criação

```text
/elementos
/magia Espacial
/magia Ferro
/magia Papel
/magia Antimagia
/magia Espacial
/magia Tempo
/criar Nome | masculino | P I M
```

Nomes sem acento e sem diferença entre maiúsculas/minúsculas são aceitos. Também é possível usar o nome inglês, com ou sem “Magic”, e sinônimos cadastrados como Espaço/Espacial e Escuridão/Trevas. Na consulta `/magia Nome`, sinônimos são aceitos. Na criação o jogador só pode escolher uma das 18 elementais autorizadas; se omitir a magia, sorteia entre as outras 72. Fichas antigas permanecem intactas.

## Limites mecânicos

As escolhas definem o tema da magia. O dano, mana, alcance e defesas continuam seguindo as regras implementadas para projétil, ataque básico e reações. Esta atualização não cria técnicas individuais nem dá poderes adicionais pelo nome. Tempo não ganha turnos extras; Espacial não teleporta automaticamente; Imitação não copia fichas; Veneno não gera dano contínuo. `/magia Nome` informa limitações específicas. O prompt dos agentes reforça esses limites.

Selamento não concede o Selo Arcano de início. O estágio arcano e a saga existente continuam separados do atributo. Todos começam no nível 1 com três pontos iniciais. A cerimônia agora sorteia uma das 10.800 combinações e as folhas; consulte [criação aleatória](criacao-aleatoria.md).

Antimagia aparece para consulta, mas não pode ser criada como ficha mágica convencional: o sistema atual considera mana zero como inconsciência e não implementa anulação. As outras 13 referências também não ficam disponíveis na criação. Não foram acrescentadas condições de desbloqueio ou sagas fictícias para funcionalidades que ainda não existem.

Validação: `magic-catalog.test.js` cria as 90 escolhas com os mesmos recursos iniciais e testa as 14 referências, normalização, filtros e integração por comandos. Regressões de combate e ficha e teste real Node-RED/PostgreSQL também são executados.
