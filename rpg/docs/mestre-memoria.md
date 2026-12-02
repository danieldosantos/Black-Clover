# Mestre com memória e exploração

A melhoria acrescenta memória permanente no PostgreSQL, contexto temporário no Redis e respostas estruturadas de planejamento de cena. Continua executando no flow Node-RED; o adaptador Redis é um nó de infraestrutura, sem regras de jogo.

## O que mudou

- O mestre recebe o registro atual, personagens, objetivo, fase, últimas ações da sessão, fatos públicos e rumores. Não fica limitado apenas à última resposta.
- O histórico separa fatos administrativos, resultados mecânicos, rumores e intenções dos jogadores. Uma afirmação em texto livre não muda patente, HP ou o mundo automaticamente.
- A IA propõe descrição, comportamento narrativo dos NPCs e opções de ação. O validador só aceita comandos presentes na lista autorizada pelo contexto. As propostas não executam ações.
- Notas privadas propostas pela IA são armazenadas separadamente para auditoria, sem entrar no contexto público ou virar fatos confirmados. Elas não constituem um sistema autônomo de segredos ou relações de NPCs; pistas canônicas vêm das regras de exploração.
- Os comandos numéricos existentes continuam disponíveis.

## Comandos de memória

Nos grupos de aventuras e masmorras:

```text
/memoria
/memoria ponte
/rumor Dizem que existe uma passagem secreta sob a torre.
```

`/memoria` consulta até oito registros públicos recentes do próprio grupo. Com um termo, pesquisa também registros antigos desse grupo. Rumores são identificados como não confirmados e exigem participação em sessão ativa.

O administrador pode registrar um fato público de ambientação:

```text
/fato O capitão confiou ao grupo a proteção da ponte.
```

Esse comando registra memória narrativa, não concede poder, item ou cargo. Não use para segredos: o comando é publicado no grupo. Fatos e rumores aceitam 10 a 500 caracteres.

## Linguagem natural

Mensagens sem `/` passam a ser aceitas somente de participantes ativos nos grupos de aventura/masmorra. Outros grupos continuam baseados em comandos. A interpretação inicial é limitada a padrões conhecidos, não uma interpretação irrestrita pela IA.

Exemplo:

```text
lanço uma rajada no inimigo 1
```

O bot propõe `/usar G02 1`, sem gastar mana, e pede `/confirmar C1`. A confirmação tem dois minutos de validade e é específica do jogador, grupo, sessão e turno. `/cancelar` apaga a proposta. Se o turno/cena mudar ou faltarem recursos, a ação é recusada. Repetir o mesmo webhook não executa novamente.

Padrões disponíveis incluem rajada/pulso com alvo numerado, soco/chute, defender, fugir e mover à posição indicada. Na exploração, investigar/examinar e conversar/perguntar acionam os movimentos correspondentes. Descrições sem padrão reconhecido ficam como intenção narrativa, sem custo nem efeito mecânico. Não há execução livre de comandos sugeridos pela IA.

## Masmorras com exploração

Novas masmorras passam pelas etapas:

1. Átrio dos selos: investigar inscrições.
2. Galeria bifurcada: escolher rota direta ou segura.
3. Portão do núcleo: avançar para o combate.
4. Combate e recompensa existentes.

O grupo tem um líder, o primeiro confirmado. Todos os participantes podem investigar uma vez por sala; o líder confirma as mudanças de sala/caminho. Não existe escolha automática pelo relógio.

```text
/status
/explorar
/conversar
/avancar
/escolher direto
/escolher seguro
```

Investigar rola d20 + I + treinamento contra dificuldade 11 + 2 × nível da masmorra. Natural 1 falha e natural 20 tem sucesso. Uma pista já descoberta não se repete. O teste não causa dano nem concede itens, XP ou cura.

A rota segura exige a pista do átrio. Ela reduz em 10% o HP dos guardiões ao entrar no combate. A rota direta mantém os valores normais. Esta modificação é uma regra da exploração registrada no plano, não uma decisão da IA. As recompensas continuam congeladas no encerramento das inscrições e só são concedidas após a vitória.

Durante exploração, ações de combate são recusadas. A última porta inicia iniciativa, turnos, reações e riscos clínicos usuais. O NPC Zelador do Núcleo possui diálogos previstos; conversar não negocia prêmios ou cura automaticamente. Não há exploração aberta em mapa, geração irrestrita de salas, puzzles livres ou combate por texto sem validação.

Encontros de masmorra que já estavam em combate não são convertidos retroativamente. Aventura comum mantém o seu combate existente, agora com contexto narrativo e memória.

## Persistência e Redis

O commit grava a ação, memória e resposta na mesma transação. Tabelas novas:

- `campaign_sessions`: sessões e revisões.
- `campaign_events`: fatos, rumores, intenções e resultados com origem.
- `campaign_contexts`: contexto público imutável por evento.
- `campaign_scene_plans`: planos públicos propostos e notas privadas separadas.

O Redis guarda somente contexto público, com TTL de 30 minutos, em chaves `bc:rpg:story:<digest>`. A chave usa um digest do contexto, evitando reutilizar uma versão diferente. A confirmação do evento e o estado dos personagens continuam no PostgreSQL. A fila de saída também permanece no PostgreSQL.

Cache ausente, inválido ou indisponível leva à consulta da cópia persistida. Não há `FLUSHDB`, remoção de dados de outros aplicativos ou nova dependência do Redis para recuperar a campanha. A recuperação inclui doze eventos recentes da sessão, até 24 fatos públicos do grupo e doze rumores. Não é busca vetorial nem resumo ilimitado de todo o histórico.

## Instalação e configuração

Variáveis da aba: `NARRATIVE_ENABLED=true`, `DUNGEON_EXPLORATION_ENABLED=true` e `REDIS_URL`. A conexão Redis é privada, como as demais credenciais.

O pacote exige `redis@4.7.1` instalado no diretório de usuário do Node-RED e os arquivos `runtime/rpg-context-cache.js`/`.html` copiados para `<userDir>/nodes/`. É necessário recarregar o Node-RED para registrar o tipo novo antes de importar/publicar o flow. Os testes de integração registram o adaptador no runtime isolado e usam PostgreSQL em schema temporário.

O adaptador apenas lê/escreve cache; todas as regras, prompts, validação, acesso ao PostgreSQL e chamadas dos modelos ficam visíveis no flow. Os modelos recebem apenas o contexto público limitado, não notas privadas de planejamentos anteriores nem credenciais.

Validação: testes de memória, confirmação sem gasto antecipado, mudança de turno, exploração, separação de notas, Redis real com TTL, cache indisponível, persistência e integração Node-RED/PostgreSQL. Os testes de integração usam Evolution simulada e não enviam mensagens aos grupos reais.

## Alternativa local

O DeepSeek local via Ollama atua por último quando os provedores remotos falham ou não estão configurados. Cenas continuam sujeitas à validação e ao registro factual. [Configuração e limites](deepseek-local.md).

## Idioma da alternativa local

O DeepSeek local recebe instrução explícita para usar português do Brasil, com temperatura reduzida. Uma verificação conservadora descarta saída vazia, caracteres de alfabetos não latinos, palavras estrangeiras frequentes e texto sem indicadores de português. Nomes próprios do contexto e comandos são tratados separadamente. Chaves JSON e notas privadas não são confundidas com a narração pública.

A verificação é heurística: pode rejeitar uma resposta curta válida e não substitui uma avaliação linguística completa. Quando rejeita a narração local, o fluxo mantém o registro factual das regras em vez de publicar a resposta do modelo. O envio verifica novamente a narração, incluindo texto recuperado de cache. A métrica usa `invalid_language`, sem armazenar a resposta inválida no histórico de consumo.

No teste privado, uma resposta rejeitada gera aviso em português e não libera o modelo para os chats. Respostas anteriores rejeitadas são ocultadas nas consultas do painel. Aquecer ainda verifica o JSON técnico de prontidão; o aquecimento não é uma prova de qualidade linguística.

## Prompt de comportamento do narrador local

A fonte é `rpg/nodered/src/local-narrator.js`. O prompt é compartilhado entre o caminho Ollama dos chats e a requisição privada do painel. Ele substitui, apenas para a alternativa local, o prompt genérico mais longo por uma tarefa delimitada: duas a quatro frases, até setenta palavras, baseadas nos fatos recebidos, sem repetir números ou comandos e sem inventar efeitos ou decisões do jogador.

O contrato inclui exemplos de ataque errado e ataque acertado sem incapacitação. Nos chats com contexto estruturado, o modelo ainda precisa produzir JSON válido: somente a descrição contém a cena; comportamento adicional e opções ficam vazios, pois o sistema calcula o quadro e a próxima instrução. No teste privado, a saída é um parágrafo simples. O exemplo inicial do painel fornece uma ação, seu erro e a ausência de dano.

A aplicação do prompt não libera os chats nem certifica a qualidade do modelo. O aquecimento técnico e as verificações de idioma continuam separados da avaliação de fidelidade aos fatos.
