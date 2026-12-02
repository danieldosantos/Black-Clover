# Exclusão administrativa de jogador

Somente números cadastrados como administradores do RPG podem usar este comando, no grupo 🍀 Clover — Fichas e Esquadrões.

1. Envie `/delete Akira` com o nome exato e único do personagem. Se houver nomes repetidos, informe o ID completo mostrado na ficha, como `numero@s.whatsapp.net` ou `identificador@lid`.
2. Confira a prévia: ela mostra o personagem, ID, nível, esquadrão e cargo. Nada é apagado nessa etapa.
3. Envie `/delete confirmar CODIGO` usando o código recebido. Ele vale cinco minutos e somente o administrador que solicitou a prévia pode confirmar.

Se a ficha mudar, solicite outra prévia. Participação em encontro ativo ou inscrição em masmorra bloqueia a exclusão; aguarde a conclusão ou encerre a atividade antes. Se houver respostas sendo enviadas, o sistema pede para repetir a confirmação sem realizar exclusão parcial.

A confirmação remove ficha, inventário, moedas, XP, carreira, vínculos de esquadrão, cargos, casos clínicos, recibos salariais, registros pessoais e memórias vinculadas no PostgreSQL. Execuções exclusivas do personagem são removidas. Em missões compartilhadas, sua participação é retirada e referências textuais são anonimizadas, preservando os outros jogadores e os totais de fama, méritos e estrelas dos esquadrões. O cache dos contextos afetados no Redis é invalidado; a confirmação de sucesso aguarda essa limpeza. Se o Redis estiver indisponível, o processo tenta novamente, respeitando a expiração do cache.

Depois da exclusão, o mesmo número pode enviar `/criar NovoNome | masculino | Fogo | P I M` ou `/criar NovoNome | masculino | P I M`: começa no nível 1, sem progresso antigo, com um novo sorteio de grimório e, no segundo formato, de magia. A permissão administrativa do número continua configurada.

A operação não apaga mensagens já enviadas no WhatsApp, cópias exportadas nem backups antigos. Identificadores técnicos anônimos de mensagens processadas permanecem para impedir que reenvios antigos sejam executados novamente. Não existe comando de desfazer.
