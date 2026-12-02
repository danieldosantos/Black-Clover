# Moderação automática de mensagens

`MODERATION_ENABLED=true` ativa a proteção nos onze destinos configurados do RPG. A moderação recebe eventos autenticados da Evolution antes dos filtros de comandos, incluindo imagens sem legenda e conversas comuns. Eventos de outros grupos, de outra instância e mensagens do próprio número da Evolution são ignorados.

## Regras

- Links externos em texto, legendas e prévias são encaminhados para exclusão para todos. Isso não exige IA.
- Somente convites do WhatsApp registrados em `GROUP_LINKS_JSON` ou `ARENA_GROUP_LINK` são permitidos. O endereço precisa corresponder ao convite oficial; domínios parecidos são recusados.
- Uma imagem comum não é infração. Links desenhados na imagem, QR codes e conteúdo visual não são lidos por OCR.
- Spam aplica suspensão automática de **48 horas**, contadas desde a detecção. O bloqueio funciona inclusive para quem ainda não tem ficha e considera os vínculos verificados entre telefone e LID.
- Mensagens de jogadores com punição vigente também são encaminhadas para exclusão. A suspensão não remove o participante do grupo: permite acompanhar avisos, com comandos e participação bloqueados.
- A automação não aplica banimento permanente e não aplica suspensão automática aos administradores cadastrados no RPG. Links externos enviados por esses administradores continuam sujeitos à exclusão.

Basta atingir um destes limites, considerando o mesmo remetente nos canais configurados:

| Critério | Limite |
| --- | --- |
| Volume de mensagens | 12 em 20 segundos |
| Volume de mídias | 6 em 30 segundos |
| Mesmo texto de pelo menos 12 caracteres, normalizado | 3 em 60 segundos |
| Mesma mídia, identificada pelo hash do arquivo fornecido pelo WhatsApp | 3 em 60 segundos |
| Mensagens com links externos, mesmo com textos/endereço diferentes | 3 em 60 segundos |

Comandos iniciados por `/` não contam como texto repetido, mas contam no limite geral de volume. Uma reentrega do mesmo evento não conta novamente. Um link isolado é apagado e registrado, sem criar por si só a suspensão. A pena vigente não é prolongada automaticamente por novas mensagens. Eventos com timestamp anterior a dois minutos não entram na moderação, evitando punição por sincronização de histórico.

## Punição, auditoria e exclusão

O estado, a pena, o aviso e as tarefas de exclusão são salvos na mesma transação do processamento da mensagem. Ao suspender, inscrições e pedidos pendentes são cancelados, o treino é interrompido sem XP e sessões com o participante são pausadas, conforme as regras de [punições](punicoes.md).

O grupo Punição e Banimentos recebe um único aviso por pena, sem republicar a propaganda. O painel **Punições → Moderação automática** mostra motivo da ocorrência, conta, grupo, pena e situação da exclusão. Os registros guardam identificadores e hash de evidência; imagens não são baixadas e o conteúdo completo da propaganda não é replicado no painel.

Uma fila persistida consulta tarefas a cada segundo e chama `DELETE /chat/deleteMessageForEveryone/:instance` com a chave original da mensagem. O número da Evolution precisa ser administrador. A confirmação mostrada como exclusão aceita é a resposta da Evolution, sem promessa de atualização instantânea de todos os clientes. O tempo depende da fila e da disponibilidade do WhatsApp.

Falhas HTTP, resposta incompleta ou erro de conexão são registradas e tentadas novamente, com espera crescente, até cinco tentativas. Após o limite, a ocorrência permanece como falha no painel para revisão administrativa. A punição e o bloqueio do RPG continuam válidos mesmo se a exclusão falhar. Administradores podem revogar a pena pela seção Punições; isso não restaura mensagens já apagadas.

## Verificação

- `node tests/moderation.test.js`: regras, janelas, duplicatas, aliases, convites, legendas, imagens comuns e suspensão sem extensão.
- `node tests/moderation.integration.test.js`: Node-RED e PostgreSQL temporários, Evolution simulada, persistência, exclusão, falha e retry, aviso único, bloqueio e painel. Requer `DATABASE_URL` para um banco que permita schema temporário.

Nenhum jogador real é punido e nenhuma mensagem real é apagada por esses testes.

Ativação em 14/11/2026: recurso habilitado nos onze canais configurados, painel consultado com sucesso, descrição do canal de punições atualizada e entrada do WhatsApp preservada. Validação completa feita com exclusões simuladas; nenhuma mensagem real foi apagada como teste.
