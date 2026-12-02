# Informativos com falha e envio manual

O fluxo faz no máximo **duas tentativas automáticas de envio por mensagem**. Esse limite também se aplica às respostas do jogo, evitando repetição excessiva quando a conexão falha.

Depois do limite, o envio fica com status **Pendência manual**. No dashboard Clover, abra a aba **Envios**, confira o destino e o conteúdo e clique **Enviar**. Cada clique autoriza apenas uma tentativa adicional. Se falhar, retorna à pendência manual; se a Evolution aceitar, sai da lista de falhas. Atualize a lista para acompanhar.

O botão usa a mesma autenticação administrativa e proteção de escrita do painel. O servidor impede novo envio de uma mensagem já marcada como enviada, bloqueia cliques enquanto está na fila ou em andamento e identifica a repetição do mesmo pedido. A autorização é registrada na auditoria com o administrador e o ID da mensagem.

As tentativas acumuladas não são zeradas. Envios antigos que já tinham oito tentativas passam a aparecer como pendência manual sem disparo automático. O texto e o período original do boletim são preservados; o botão não recalcula recompensas nem cria outro boletim.

A fila continua atendendo novas mensagens mesmo quando uma anterior está aguardando ação manual. O agendamento do próximo domingo não é alterado. O envio depende de a Evolution estar conectada e de SEND_ENABLED estar habilitado.

O status de enviado indica que a API de envio aceitou a mensagem; não é uma confirmação de leitura por cada integrante do grupo. Falhas anteriores sem erro persistido podem não apresentar o motivo; novas falhas registram um código HTTP ou descrição genérica de conexão, sem credenciais.
