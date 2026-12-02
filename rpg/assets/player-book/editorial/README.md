# Livro do Jogador — projeto gráfico editorial

Artes produzidas com a ferramenta integrada `image_gen`; prompts completos em [prompts.json](prompts.json). Os cinco arquivos PNG permanecem nesta pasta; quatro possuem transparência nas bordas para integração com a página.

- [Capa](capa-editorial-v1.png): cavaleiro, grimório e Reino de Clover, em pintura.
- [Cavaleira](cavaleiro-v1.png): figura de corpo inteiro para criação e combate.
- [Grimório](grimorio-v1.png): livro, mana e folhas em composição vertical.
- [Arsenal](arsenal-v1.png): espada, adaga, lança, machado e malho.
- [Expedição](expedicao-v1.png): dupla de cavaleiros no portal de uma masmorra.

O PDF fornecido pelo usuário orientou a organização gráfica: leitura em duas colunas, títulos em cobre, tabelas leves, notas em caixas, arte integrada ao texto e páginas pares/ímpares espelhadas. O texto das regras continua vindo das fontes da campanha. A contracapa reaproveita a arte própria da edição anterior.

## Reconstruir

Na raiz do projeto, para atualizar o arquivo principal:

```sh
RPG_BOOK_DATE=2026-11-15 python3 rpg/tools/build_player_book_pdf.py
python3 rpg/tools/check_manual_pdf.py Livro_do_Jogador_Black_Clover_RPG.pdf
```

Entrada alternativa para gerar o mesmo arquivo principal:

```sh
RPG_BOOK_DATE=2026-11-15 python3 rpg/tools/build_editorial_player_book.py
python3 rpg/tools/check_manual_pdf.py Livro_do_Jogador_Black_Clover_RPG.pdf
```

A variável opcional `RPG_BOOK_DATE` define a data editorial; ajuste-a na próxima revisão. O número impresso corresponde à posição física no PDF menos a capa. Os links do sumário e os marcadores usam os destinos internos reais.

A separação por público mantém somente Livro do Jogador e Manual Técnico na raiz. O antigo arquivo com sufixo Edicao_Editorial foi arquivado.
