# Punição e Banimentos

O canal **Clover - Punição e Banimentos** é exclusivo para avisos. Configure `PUNISHMENT_GROUP_JID` no painel; o número da Evolution precisa ser administrador dos grupos para remover participantes.

## Aplicação pelo painel

Abra **Punições**, selecione o jogador e a penalidade, informe um motivo público de 5–500 caracteres e revise. Suspensão recebe um prazo inteiro de 1 a 3650 dias corridos, contando 24 horas desde a aplicação. Banimento exige prévia e confirmação adicional com código válido por cinco minutos. Administradores cadastrados no RPG não podem ser punidos por esses comandos.

O painel mostra o histórico, o prazo, o administrador, as revogações e a situação das remoções por grupo. A justificativa de revogação também é obrigatória. Revogar libera o motor, mas não reinsere automaticamente alguém nos grupos.

## Comandos administrativos em Fichas

```text
/punir Nome exato | 7 | motivo da suspensão
/banir Nome exato | motivo do banimento
/banir confirmar CODIGO_DA_PREVIA
/punicoes Nome exato
/punicoes
/revogar-punicao PUN-000001 | justificativa
```

Nomes repetidos exigem o ID completo do jogador. Os mesmos comandos podem ser executados pelo painel e passam pelas mesmas regras de autorização. Motivos não podem conter `|`, usado para separar os campos.

## Bloqueio e atividades em andamento

O bloqueio precede a execução dos comandos, os botões e a interpretação de texto livre, inclusive quando a ação é iniciada pelo painel em nome do administrador. Não é possível recriar a ficha, trocar de nome ou usar outro identificador já vinculado para contornar a punição. Telefone e LID são associados pelos metadados autenticados do WhatsApp; números diferentes sem vínculo verificado não são identificados como a mesma pessoa.

A aplicação remove o jogador de formações e inscrições pendentes, cancela pedidos pendentes de comércio, casamento e duelo e interrompe treino de atributo sem XP. Um encontro ativo com o jogador fica pausado, sem dano ou recompensas automáticas. O administrador pode encerrá-lo pelos comandos existentes; caso a punição expire ou seja revogada, a sessão pode continuar. Fichas, inventários e históricos são preservados. A punição não cancela salários passivos nem regras clínicas existentes.

## Avisos e remoções

Aplicação, término da suspensão e revogação geram avisos factuais, salvos na mesma transação do estado. A fila normal de envio mantém a deduplicação e mostra falhas em **Envios**. O término é calculado pelo prazo salvo; o bloqueio cessa no horário mesmo que o aviso atrase. O relógio clínico registra e anuncia as expirações.

Para banimento, um processador a cada dez segundos reserva uma conferência na tabela `punishment_removals`, consulta os participantes e solicita a remoção apenas se a punição continuar vigente. A cada cinco minutos, cada grupo volta a ser elegível para conferência, permitindo detectar reentrada por convite. O tempo total depende da quantidade de grupos, banidos e disponibilidade da Evolution. Falhas e ausência de permissão ficam visíveis no painel e são tentadas novamente. O bloqueio do motor permanece independente da remoção física.

Somente os grupos configurados no RPG são fiscalizados. Uma remoção já em execução na Evolution pode terminar durante uma revogação; não há reinclusão automática. Nenhuma pessoa foi punida como parte da instalação ou dos testes.

## Entrada por links e convites

Nos onze grupos configurados, a política de entrada exige **aprovação de administrador para links** (`joinApprovalMode=true`) e permite **somente administradores adicionarem participantes** (`memberAddMode=false`). Essa configuração do WhatsApp vale para todos os novos participantes: o WhatsApp não oferece uma lista de bloqueio personalizada por campanha que impeça apenas determinados números de pedir entrada.

Um banido não consegue retornar sozinho por um link, e participantes comuns não podem adicioná-lo diretamente. Pedidos de entrada devem ser avaliados pelos administradores; o sistema não aprova pedidos automaticamente. Para readmitir um jogador, o administrador deve **revogar a pena com justificativa e depois adicioná-lo ou aprovar seu pedido**. Adicionar sem revogar mantém o bloqueio no motor e a fiscalização de remoção vigente.

As restrições persistem no WhatsApp. Novos grupos vinculados ao RPG precisam receber a mesma política. `tools/secure_group_entry.cjs`, executado no contêiner Node-RED, aplica as duas opções com backup, espaçamento entre requisições e verificação individual. Não revoga links nem remove participantes existentes.

A Evolution 2.4.0 instalada não expunha a operação `groupJoinApprovalMode` do Baileys. `tools/enable_join_approval.cjs`, executado no contêiner Evolution, acrescenta a rota `/group/updateJoinApprovalMode/:instance` usando a mesma autenticação e validação das rotas de grupos, e inclui os indicadores de entrada nos metadados. A instalação é idempotente, confere a versão por âncoras, valida a sintaxe e salva backup. Após substituir ou atualizar a imagem da Evolution, a extensão deve ser conferida ou reaplicada; as restrições já salvas nos grupos continuam no WhatsApp.

Aplicação conferida em 14/11/2026: os onze destinos ativos retornaram `memberAddMode=false` e `joinApprovalMode=true` pela Evolution. A rota nova recusou requisição sem autenticação (401) e parâmetros inválidos (400). Painel e descrição do canal de punições foram atualizados.

## Spam e links externos

A [moderação automática](moderacao.md) aplica suspensão de 48 horas por spam e solicita a exclusão de links externos em texto e legendas. Ocorrências, penas e falhas de exclusão aparecem na seção **Punições** do painel. Administradores podem revisar e revogar a pena; a moderação não aplica banimento permanente.

## Destino exclusivo dos avisos

Aplicação, término e revogação são anunciados somente em **Punição e Banimentos**. A resposta de uma operação no painel aparece apenas no próprio painel, sem cópia no grupo selecionado. Comandos de punição enviados em Fichas publicam prévias e consultas no canal exclusivo; confirme o código em Fichas ou use o painel. A aplicação e a revogação não geram uma segunda cópia do aviso. Sessões afetadas continuam pausadas, sem aviso automático de punição nos canais de jogo.

Correção em 14/11/2026: a resposta completa do painel era também enfileirada em Fichas, duplicando o aviso oficial. O envio adicional foi suprimido, e o destino das prévias e consultas passou a ser explícito. Nenhuma pena foi alterada pela correção.
