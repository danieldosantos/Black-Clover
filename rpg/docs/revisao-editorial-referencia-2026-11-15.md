# Livro do Jogador — edição editorial de 15/11/2026

PDF principal: `Livro_do_Jogador_Black_Clover_RPG.pdf`. Cópia identificada: `Livro_do_Jogador_Black_Clover_RPG_Edicao_Editorial.pdf`.

## Projeto gráfico

Referência visual fornecida pelo usuário: `/home/daniel/Downloads/1 - Livro do Jogador.pdf`. Foram examinadas páginas de sumário, criação, equipamento, classes e combate. O arquivo orientou o projeto gráfico; as regras e textos continuam sendo os da campanha Clover.

- Corpo em duas colunas, fonte serifada, títulos cobre com filetes discretos.
- Aberturas de capítulos com figura integrada à coluna e texto ao redor, sem sobrepor o conteúdo.
- Caixas verdes para notas e caixas claras para comandos pesquisáveis.
- Tabelas leves, com linhas alternadas; tabelas amplas ocupam a largura da página e o texto pode continuar em duas colunas abaixo.
- Sumário clicável em duas colunas e marcadores de capítulos e seções.
- Paginação espelhada: pares à esquerda e ímpares à direita. Capa não numerada; o número impresso é a posição no PDF menos um. A contracapa não recebe número.
- Cinco novas artes próprias em pintura: capa, cavaleira, grimório, arsenal e expedição. Quatro têm transparência de borda. A contracapa reaproveita uma arte própria anterior. Ferramenta integrada `image_gen`; prompts e arquivos em `rpg/assets/player-book/editorial/`.

## Validação

125 páginas; 30 divisões; 513 links; 104 atributos mágicos, 87 NPCs, 39 criaturas, 67 itens e 91 técnicas. A verificação completa de conteúdo do manual passou. Texto pesquisável e nenhum bloco de texto fora da página.

Numeração validada nas 123 páginas internas; 510 destinos internos apontam para páginas existentes. Foram renderizadas e examinadas capa, sumário, aberturas, corpo em colunas e tabelas, com ajustes para melhorar o aproveitamento da coluna ao lado da arte e evitar quebra desnecessária nos nomes das ações.

A edição anterior foi preservada em `rpg/docs/arquivo/antes-edicao-editorial-2026-11-15/`.

## Manutenção

`rpg/tools/build_player_book_pdf.py` passa a gerar esta diagramação no arquivo principal. `rpg/tools/build_editorial_player_book.py` gera a cópia identificada. Ambos usam as mesmas fontes de regras e catálogo. O Manual Ampliado continua disponível em seu arquivo separado.
