# Orientação por grupo

O fluxo orienta os jogadores com respostas factuais, sem depender de uma chamada à IA:

- `/ajuda`: mostra a função e os comandos do grupo atual.
- `/passos`: indica a próxima etapa da criação: ficha, história, especialização, nomes dos três movimentos e solicitação do esquadrão.
- `/canais`: lista os destinos configurados e seus convites.

Depois de criar a ficha, registrar a história, escolher a especialização, batizar uma técnica ou solicitar o esquadrão, a resposta inclui o próximo passo. O jogador continua livre para consultar outros comandos. História não foi transformada em um bloqueio obrigatório para combater.

Comandos mapeados enviados no grupo errado são recusados antes da execução. A resposta identifica o grupo correto e repete o comando para envio lá. Autorizações administrativas e requisitos das regras continuam valendo.

`/start` mantém a inscrição da masmorra no grupo de Portões. Nos outros grupos de entrada funciona como apresentação da ajuda. Boletim e Enfermaria continuam sendo destinos de avisos automáticos, não novos canais de comando.

## Links dos grupos

Na configuração da aba do RPG no Node-RED, `GUIDANCE_ENABLED=true` habilita a orientação. `GROUP_LINKS_JSON` contém um objeto com as chaves `SHEETS`, `GRIMOIRE`, `ADVENTURE`, `DUNGEON`, `SHOP`, `CHURCH`, `ANNOUNCEMENT` e `INFIRMARY`, e seus respectivos convites HTTPS de `chat.whatsapp.com`.

Os convites são configuração privada da instalação e não ficam no flow público exportado. O JID não é convertido em URL. Links ausentes ou inválidos são omitidos. Ao revogar um convite no WhatsApp, atualize a configuração; o fluxo não cria, renova ou modifica convites automaticamente. Revise também os links se trocar o grupo no dashboard.

A integração pode consultar convites existentes pela Evolution quando o número tem permissão. Essa consulta não publica mensagens. Os testes usam convites fictícios e Evolution simulada.

## Orientação revisada

- `/ajuda`, `/passos`, `/canais` e `/regras` são consultas factuais nos sete grupos de jogo. Boletim e Enfermaria são destinos de avisos e não processam comandos de jogadores.
- `/passos` identifica pedido de esquadrão pendente, formação, fila de festival, inscrição em portal, exploração e combate já iniciados. Não manda se inscrever novamente durante uma atividade.
- `/grimorio`, `/tecnica ID` e `/magia`: Fichas, Grimório, Aventuras, Masmorras e Arena. Não é preciso trocar de grupo para consultar a técnica durante o combate.
- `/equipar` e `/desequipar`: Fichas. `/comprar` e `/vender`: Mercado, com quantidade. `/salario`: Fichas.
- Na Arena, `/perfil` e `/nivel` mostram o mesmo resumo completo de progresso usado nos outros grupos de jogo.
- `/reagir esquiva` e `/reagir esquivar` são sinônimos. Recursos e elegibilidade continuam obrigatórios. `/fim` deve ser enviado sozinho.
- Histórias e nomes de técnicas são recomendados na orientação; não concedem efeitos ou requisitos numéricos extras. Especialização e ingresso aprovado nas quests seguem os requisitos do motor.
- Durante treino, o jogador só consulta `/treino`, `/perfil`, `/nivel` e `/ficha` em Fichas. Durante internação, os comandos permanecem ignorados, exceto para administradores reconhecidos; a ajuda não contorna bloqueios.

O convite da Arena pode ser configurado em `ARENA_GROUP_LINK`; também é aceito o campo `ARENA` em `GROUP_LINKS_JSON`. Ambos passam pela validação de HTTPS do WhatsApp. Exemplos com `Nome`, `ID` e `identificador` são campos a substituir; a orientação usa exemplos válidos e indica os IDs reais da escola quando disponíveis.
