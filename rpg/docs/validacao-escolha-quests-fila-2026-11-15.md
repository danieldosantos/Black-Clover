# Escolha guiada e fila de quests — 15/11/2026

Publicado no flow de 203 nós, com atualização de quatro nós de regras e da autorização administrativa de cancelamento de expedições. Backup: `/data/rpg-backups/flows-before-quest-selection-expedition-queue-v-1794778429953.json`.

- `/quests`: cinco opções compatíveis por página; lista pessoal com validade de quinze minutos, sem dependência de botões interativos.
- `/quest NÚMERO` e `/selecionar NÚMERO`: consulta e proposta vinculadas à página do próprio remetente. IDs continuam aceitos.
- `/quests proxima`, `diarias`, `bloqueadas`, `todas`, `historico`: paginação, filtros e consulta antiga preservados.
- `/selecionar ID` cria expedição e confirma somente o autor; `/entrar E001` confirma cada participante na expedição desejada.
- `/fila` mostra encontro ativo e grupos aguardando em ordem; máximo de vinte expedições esperando e oito jogadores por grupo. Cada jogador fica em uma única expedição na fila.
- Administrador: `/iniciar` começa o primeiro grupo quando o canal estiver livre. Nenhum início automático. Formação tradicional independente é preservada.
- Revalidação de nível, patente, esquadrão, especialização configurada, consciência, internação, punições, ocupação, tamanho do grupo, edição e limites diários. Falha não consome fila nem substitui o encontro atual. Edição encerrada não muda silenciosamente.
- `/sair` permite desistência e transfere liderança. `/cancelar-expedicao E001` é restrito ao líder/administrador. Punição remove o participante da fila e ajusta liderança.
- Estado salvo no snapshot existente, sem novo esquema SQL. Registro de execução recebe o ID da expedição. Consultas e formação não geram eventos narrativos na missão que outro grupo está jogando.
- Ao finalizar/cancelar encontro, a resposta informa a próxima expedição e a necessidade de início administrativo.

Validação local e nos quatro nós publicados: listas pessoais, paginação, expiração, catálogo e histórico; grupos isolados; inscrição repetida; ordem da fila; restrição administrativa; persistência por serialização; saída/cancelamento; preservação da formação antiga; revalidação clínica e de ocupação; edição encerrada; mínimo de participantes; punições. Regressões passaram: quest-board, guidance, guidance-consistency, dungeon-waves, dungeons, story, punishments, deletion, dashboard, button-menus e session-continuity.

Livro do Jogador e guias atualizados. PDFs validados: jogador com 116 páginas e 433 links; técnico com 24 páginas e 168 links. Nenhuma mensagem de teste foi enviada aos grupos e os testes do código publicado usaram somente personagens fictícios em memória.
