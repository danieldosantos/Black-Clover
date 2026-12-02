# DeepSeek local como última alternativa

O modelo instalado é `deepseek-r1:1.5b`, servido pelo Ollama do computador. Ele precisa estar aquecido e explicitamente liberado na aba DeepSeek local. Depois disso, entra somente depois das alternativas remotas configuradas (Gemini, Groq e Mistral), quando falham ou não estão configuradas. Mesmo que `ollama` apareça no início de LLM_ORDER, a seleção mantém o local por último.

Não é possível conhecer genericamente o saldo de tokens de cada serviço. O sistema reage a erros retornados pelas APIs. Respostas HTTP 402/429 colocam o provedor remoto em pausa por 15 minutos; depois, ele volta a ser elegível. Essa pausa é memória operacional e pode ser reiniciada quando o fluxo reinicia. Erros de transporte e respostas inválidas também passam à alternativa seguinte.

## Rede e configuração

O Ollama permanece no endereço original do computador, sem mudar sua configuração Snap. A ponte `clover-ollama-bridge` escuta apenas o gateway Docker `172.18.0.1:11435` e encaminha rotas restritas a `127.0.0.1:11434`. Não expõe a porta na interface pública/LAN do computador.

Inicialização reproduzível:

```text
docker compose -f rpg/ollama-bridge.compose.yaml up -d
```

A ponte reinicia com o Docker, com volume de código somente leitura e sem capacidades extras. Se a rede Docker mudar de gateway, ajuste o bind no compose e OLLAMA_URL no fluxo.

Variáveis da aba RPG no Node-RED:

```text
OLLAMA_ENABLED=true
OLLAMA_URL=http://172.18.0.1:11435
OLLAMA_MODEL=deepseek-r1:1.5b
```

Não há chave de API para essa conexão local. `OLLAMA_ENABLED=false` desativa a alternativa sem mudar os provedores remotos.

## Resposta, qualidade e fila

O modelo recebe o mesmo registro confirmado e as mesmas restrições mecânicas. Para caber no contexto local, somente essa alternativa reduz o histórico recente a três eventos, seis fatos e três rumores; preserva o contexto atual e os comandos autorizados. Não modifica o histórico salvo ou o contexto das APIs remotas.

Cenas estruturadas usam schema JSON e passam pelo validador existente. Comandos fora da lista autorizada são removidos; notas/pensamento privado não são publicados. Uma resposta inválida ou falha também no modelo local leva à entrega factual do registro, sem inventar ações, recompensas ou resultados. A correção de um retorno fora de lugar na validação garante que planos estruturados válidos possam ser aceitos para todos os provedores.

O limite local é 90 segundos; a ponte permite 95 e a reserva de envio dura cinco minutos para cobrir a sequência de alternativas sem repetir o mesmo envio enquanto o modelo gera. Mantém deduplicação, cache e número máximo de tentativas. Depois do aquecimento manual, o modelo é mantido em memória até o descarregamento solicitado ou a interrupção do serviço. O servidor local pode ser mais lento e tem menor capacidade que modelos maiores; não há garantia de qualidade narrativa equivalente. Regras continuam no código, independentemente do modelo.

## Dashboard

Na aba Consumo de IA, selecione **DeepSeek local (Ollama)**. Os contadores são os tokens de entrada e geração retornados pelo Ollama, incluindo o processamento que o servidor contabiliza; o total local soma esses dois contadores quando ambos existem. Esses tokens não representam uso ou cobrança de APIs externas. Falhas e ausência de contadores continuam identificadas.

O teste real de integração local gerou um plano válido sem enviar WhatsApp ou chamar provedores remotos. Testes isolados cobrem 402/429, ordem de alternativas, pausa de cota, validação JSON, fallback factual, cache e métricas.

Referência: [API oficial do Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md).

## Aba DeepSeek local no dashboard

1. Clique **Ligar e aquecer**. O painel faz uma requisição privada curta com validação e aguarda o estado **Pronto**. Isso não libera chats.
2. Se desejar, escreva uma pergunta curta e clique **Fazer requisição de teste**. A resposta aparece somente no painel e os tokens ficam registrados como agente `local-admin`. Testar bloqueia a liberação anterior.
3. Clique **Liberar para os chats** para permitir o uso como última alternativa às APIs.

**Bloquear respostas** revoga a permissão sem retirar o modelo da memória; **Descarregar da memória** bloqueia e solicita a liberação dos recursos. O serviço Ollama não é instalado ou desligado por esses botões: o controle carrega/descarrega o modelo já instalado.

Aquecimento, teste e liberação exigem login administrativo, usam auditoria e são idempotentes pelo ID da requisição. O estado e a permissão ficam persistidos no PostgreSQL. A configuração inicial desta melhoria deixa o chat bloqueado até liberação explícita. Repetir a mesma requisição não gera outra inferência.

O sistema verifica o modelo em memória a cada 30 segundos. Se detectar descarregamento ou indisponibilidade, revoga a liberação. Observações antigas também impedem novas chamadas locais. Aquecer novamente nunca libera automaticamente; se o serviço reiniciar ou outro programa descarregar o modelo, verifique o painel antes de liberar. Uma resposta local ainda não aceita é descartada se a permissão tiver sido revogada; mensagens já entregues não são apagadas.
