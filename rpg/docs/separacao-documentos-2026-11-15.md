# Separação dos documentos — 15/11/2026

## Arquivos principais

- `Livro_do_Jogador_Black_Clover_RPG.pdf`: 116 páginas, 28 divisões e 431 links. Regras e uso do sistema, criação, magia, combate, progressão, canais e catálogos completos. Não contém implantação, administração do dashboard, credenciais ou instruções de infraestrutura.
- `Manual_Tecnico_Black_Clover_RPG.pdf`: 24 páginas e 168 links. Arquitetura, requisitos, arquivos, instalação independente ou no Node-RED existente, PostgreSQL, Evolution, webhook, grupos, permissões, IA, administração, backup, restauração, atualização, diagnóstico e geração dos PDFs. Inclui referência administrativa e inventário público de variáveis.

Na raiz restam somente esses dois PDFs. As versões mistas, a cópia com sufixo editorial e os guias rápidos foram preservados em `rpg/docs/arquivo/antes-separacao-jogador-tecnico-2026-11-15/`. A cópia anterior do livro principal também foi preservada nessa pasta.

## Manutenção editorial

`player_book_content.py` seleciona o conteúdo da campanha para jogadores; `build_editorial_player_book.py` conserva a diagramação ilustrada. `build_player_book_pdf.py` gera o arquivo principal. O texto técnico tem fonte em `manual-tecnico.md`; `build_technical_manual_pdf.py` produz o segundo PDF. A entrada antiga `build_manual_pdf.py` agora encaminha para o manual técnico, sem recriar o documento misto.

Os índices Markdown e os READMEs principais foram atualizados. A geração do livro atualiza a sua fonte consolidada em `livro-jogador.md`. `manual-atualizado.md` aponta para os dois documentos, em vez de manter outra edição mista.

## Arquivos de apoio de instalação

`rpg/deploy/`: Compose, Dockerfile, dependências, configuração do Node-RED, inicialização idempotente, criação dos dois bancos, exemplo de variáveis e gerador privado de `.env`. A estrutura é independente do ERP. Publica portas locais 1881/8081, preserva volumes, configura usuários de banco separados e começa com envio e serviços de agenda desligados.

Não foi criada uma configuração real nem iniciada essa nova stack na máquina do usuário. Nenhum contêiner existente foi substituído, nenhuma instância WhatsApp foi conectada e nenhum teste de mensagem foi enviado. As dependências de conexão/ativação da Evolution e a extensão de ingresso ficam documentadas para conferência pelo operador na versão escolhida.

## Verificações

- Os dois PDFs passaram pela conferência de conteúdo, sumário, links, texto pesquisável e margens. O livro preserva os 104 atributos, 87 NPCs, 39 criaturas, 67 itens e técnicas dos catálogos.
- A verificação de separação exige ausência de infraestrutura e comandos privativos no livro, além da presença dos procedimentos de instalação e recuperação no técnico. Foi mantida a explicação de redistribuição inicial e de cotas dos esquadrões.
- Capa técnica e página de instalação foram renderizadas e examinadas; o livro conserva as artes próprias e o projeto em duas colunas.
- `docker compose ... config -q` aprovou a definição independente, sem criar serviços.
- Sintaxe JavaScript, Python e shell dos arquivos novos conferida.
- `deploy-initialization.test.js`: primeira configuração, escape da URL, instalação de adaptadores, bootstrap por revisão e preservação de flows existentes.
- Bootstrap completo executado duas vezes em schema PostgreSQL isolado e descartável: 67 itens, uma linha inicial de estado, zero mensagens e tabela administrativa privada presentes. O schema foi removido ao final.

A campanha existente foi preservada. O alcance dessa validação não inclui build completo da nova imagem, QR de um novo número ou entrega real em uma nova instalação; esses passos pertencem à homologação descrita no manual.
