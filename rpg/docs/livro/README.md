# Dois documentos, dois públicos

- [Livro do Jogador](../../../Livro_do_Jogador_Black_Clover_RPG.pdf): regras, personagens, magia, combate, treinamento, progressão, canais e catálogos. Sem instalação, administração do dashboard ou infraestrutura.
- [Manual Técnico](../../../Manual_Tecnico_Black_Clover_RPG.pdf): estrutura, implantação, configuração, banco, WhatsApp, operação, permissões, backup, restauração e atualização.

## Fontes e geração

O texto de regras continua em `rpg/tools/book_content.py`, `book_revision.py` e nos documentos por funcionalidade. `player_book_content.py` seleciona e adapta o conteúdo para jogadores. O manual técnico tem fonte própria em `rpg/docs/manual-tecnico.md` e um inventário gerado das variáveis do pacote público.

```sh
RPG_BOOK_DATE=2026-11-15 python3 rpg/tools/build_player_book_pdf.py
RPG_BOOK_DATE=2026-11-15 python3 rpg/tools/build_technical_manual_pdf.py
python3 rpg/tools/check_split_documents.py
```

Ajuste a data editorial na próxima revisão. São necessários Python, ReportLab, fontes FreeSerif/DejaVu e utilitários Poppler. O parser Markdown está na pasta de ferramentas. A geração lê documentação e catálogos públicos; não acessa conversas, credenciais ou dados da campanha.

`build_manual_pdf.py` permanece como entrada compatível para gerar o Manual Técnico; não recria o PDF misto antigo. `build_editorial_player_book.py` também gera o arquivo principal do jogador. Revisões antigas e os guias rápidos foram arquivados em `rpg/docs/arquivo/antes-separacao-jogador-tecnico-2026-11-15/`.

Depois de alterações, confira conteúdo por público, texto pesquisável, sumário, números de página, margens e amostras renderizadas. Não inclua análises privadas ou dados reais de instalação nos PDFs.
