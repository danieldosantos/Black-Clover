# Livro do Jogador — edição ilustrada

Cinco artes produzidas com a ferramenta integrada `image_gen`, sem texto embutido. A tipografia é aplicada pelo gerador do PDF para preservar a pesquisa e a leitura. Os prompts completos constam em `prompts.json`.

- `capa-v1.png`: cavaleiro com grimório diante do reino.
- `contracapa-v1.png`: grimório, pena e selo.
- `grimorios-v1.png`: aprendizes na biblioteca mágica.
- `combate-v1.png`: equipe em combate contra um guardião.
- `masmorra-v1.png`: entrada e exploração de uma masmorra.

As cenas são ilustrativas; não concedem poderes, técnicas ou resultados adicionais.

Para reconstruir, na raiz do projeto:

```sh
python3 rpg/tools/build_player_book_pdf.py
python3 rpg/tools/check_manual_pdf.py Livro_do_Jogador_Black_Clover_RPG.pdf
```

Saída: `Livro_do_Jogador_Black_Clover_RPG.pdf`. A edição anterior está no [arquivo legado](../../docs/arquivo/Manual_Ampliado_Black_Clover_RPG.pdf). As regras e os catálogos vêm da mesma fonte editorial do manual; capa, contracapa e três aberturas ilustradas compõem a nova edição.

## Atualização editorial

O gerador `build_player_book_pdf.py` agora usa o projeto gráfico em duas colunas, baseado na referência enviada pelo usuário. As artes de pintura, os prompts e as instruções atuais estão em [editorial/README.md](editorial/README.md). As cinco artes desta pasta continuam preservadas; a contracapa é reaproveitada pela edição editorial.
