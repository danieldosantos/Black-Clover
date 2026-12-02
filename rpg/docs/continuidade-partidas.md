# Operação e continuidade das partidas

Implementação da etapa 1 de Melhorias P2, em 13/11/2026.

## Dashboard

**Fluxo de mensagens** apresenta entrada, processamento, gravação, narração e entrega, com estado, duração e última observação. A busca aceita ID do evento, envio ou grupo. O painel exige autenticação administrativa e não inclui texto das conversas, remetentes ou credenciais.

O acompanhamento começa nas entradas aceitas pelo filtro do RPG. Exibe até 100 eventos recentes; o banco conserva metadados por até sete dias, com limpeza nas novas gravações. Não reconstrói mensagens anteriores à instalação. “Não observado” não significa falha. Uma etapa em andamento sem atualização ajuda a localizar onde investigar; não dispara reexecução automática.

O diagnóstico continua em memória quando sua persistência falha. Nesse caso, um reinício pode perder observações ainda não persistidas. A telemetria não substitui a auditoria transacional. “Entrega concluída” significa resposta de sucesso da Evolution, não confirmação de leitura pelo jogador. Não existe garantia de entrega externa exatamente uma vez se o serviço receber a mensagem e a conexão cair antes de confirmar.

## Acordo da sessão

Na aba **Sessões ao vivo**, o administrador pode propor modo, intervalo, política de ausência e tipo de saída para o encontro escolhido. Também pode enviar no grupo:

```text
/sessao propor sincrona lembrar 5 normal
/sessao propor assincrona pausar 720 factual
```

- Síncrona: intervalo de 2 a 60 minutos.
- Assíncrona: intervalo de 60 a 10080 minutos (sete dias).
- `lembrar`: emite lembretes enquanto aguarda turno ou reação, no máximo um por intervalo.
- `pausar`: ao vencer o intervalo, pausa e avisa uma vez; aguarda retomada explícita.
- `normal`: mantém a narração habitual.
- `factual`: resultados de comandos seguem para envio sem esperar a IA; `/cena` mantém narração.

A proposta recebe um ID, por exemplo `PS1`. **Cada participante**, inclusive o administrador caso participe, precisa enviar `/sessao aceitar PS1`. `/sessao recusar PS1` cancela a proposta. Silêncio não vale como aceite. O dashboard não pode aceitar em nome de jogadores. Mudanças na formação exigem nova proposta antes de aceitar. Uma proposta nova só substitui a política anterior depois de todos aceitarem.

Encontros existentes não recebem política automaticamente. A configuração é por encontro, separando aventura, masmorra, Arena e despertar. Na Arena, uma política acordada substitui o encerramento legado por inatividade; sem acordo, o comportamento anterior permanece.

## Pausa e retomada

```text
/sessao
/sessao resumo
/sessao pausar
/retomar
```

A consulta mostra a proposta, o acordo e o próximo passo. A pausa manual exige acordo vigente. Participantes ou administrador podem retomar. O resumo informa rodada, recursos e a reação ou ação pendente; inimigos de salas futuras não são revelados.

**Ausência não executa ações, não aceita dano e não gasta recursos.** O turno e a reação pendente permanecem. A retomada limpa a pausa e reinicia o prazo, sem refazer ataques, sorteios ou recompensas. Repetir `/retomar` em uma sessão já retomada apenas consulta o resumo.

O relógio verifica os prazos aproximadamente a cada minuto. Reinícios preservam acordos, aceites, pausas e prazos no estado persistido. Lembretes entram na fila na mesma transação que atualiza seu registro, com chave para evitar duplicação. Antes do envio, um lembrete superado pela evolução ou retomada da sessão é cancelado. Um envio já iniciado no serviço externo pode ainda chegar.

## Resultado factual e recuperação

A saída factual é uma escolha antecipada do grupo: evita depender da latência de narração para os comandos. Não elimina espera da fila ou da rede. Não foi adotado envio automático de duas respostas (fato seguido de narração tardia), para evitar mensagens desatualizadas e duplicação de apresentação.

Para investigar interrupções, localize o ID em **Fluxo de mensagens**, verifique a etapa e consulte o estado atual em **Sessões ao vivo**. Use `/sessao resumo` e, se pausada, `/retomar`. A retomada da sessão não reenvia comandos mecânicos. A fila existente mantém suas tentativas de entrega; não crie uma nova mensagem de ataque apenas para tentar obter novamente a narração.

## Validação

Testes de regras cobrem consentimento, recusa, limites, relógio, pausa sem dano, retomada idempotente, saída factual, reinício JSON e isolamento por grupo. Testes de diagnóstico cobrem privacidade, retenção em memória e restauração. A integração usa Node-RED, PostgreSQL e Evolution simulada para validar persistência, deduplicação e cancelamento de lembrete obsoleto sem enviar mensagens reais.

### Conferência da publicação

Em 13/11/2026: 54 suítes locais passaram, além da integração completa com serviços isolados. A atualização aplicou 32 nós com backup e preservou as variáveis existentes, incluindo envio habilitado. No navegador, Fluxo de mensagens e Acordo de continuidade abriram sem erros JavaScript; a API autenticada retornou 200 com persistência disponível, e o acesso anônimo retornou 401. Nenhuma mensagem de teste foi enviada a grupos reais. Não havia eventos no novo diagnóstico no momento dessa conferência; os registros começarão nas próximas mensagens aceitas.
