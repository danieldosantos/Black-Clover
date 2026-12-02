# Ataques básicos e intenção

Adaptação local da campanha. Executada nos nós de regras do flow Node-RED, disponível para encontros novos com `attack_options_version: 1`. Encontros já iniciados preservam sua regra até o fim. Não exige recriar fichas nem alterar os três atributos iniciais.

| Ação | Dano bruto | Mana | Alcance |
|---|---|---|---|
| `atacar-basico` | metade do golpe físico, arredondada para baixo | 0 | 2 m |
| `magia-basica` | metade do projétil sem bônus de aprimoramento, arredondada para baixo | 25 | 20 m |
| `atacar` / `atacar-av` | golpe físico integral | 0 | 2 m |
| `magia` / `magia-av` | projétil integral, incluindo aprimoramentos | 100 | 20 m |

Todos usam uma ação principal e os mesmos testes de acerto, defesas e reações. Básicos não gastam Av para acelerar; o defensor pode reagir normalmente. Vigor e barreira podem absorver todo o dano. Mana é paga mesmo quando erra. O básico mágico usa o elemento da própria ficha e não concede efeitos novos. Os ataques básicos coexistem com as técnicas liberadas por nível e com o Selo Arcano. Batizar uma técnica altera apenas seu nome, sem criar efeitos livres.

No nível 1, com F1/P1: básico físico causa 125 e mágico 150, antes das reduções. Aprimorar o feitiço aumenta o projétil comum, sem aumentar o básico. Nível e atributos continuam atualizando ambos conforme suas fórmulas. `/ficha` exibe danos e custos; `/ataques` apresenta as instruções.

## Intenção

O padrão é `nao-letal`, independentemente do tipo de inimigo. Não depende de a IA decidir se o alvo é humano. Para declarar intenção, coloque `letal`, `nao-letal` ou `não-letal` imediatamente depois do número do alvo:

```text
/acao atacar-basico 1 nao-letal soco controlado para derrubar
/acao magia-basica 1 nao-letal pequena rajada de fogo controlada
/acao magia-basica 1 letal rajada dirigida ao inimigo
/acao atacar 1 nao-letal golpe com a parte plana da arma
/acao magia-av 1 letal projétil acelerado
```

`1` identifica o alvo exibido em `/status`. Declare o comando no próprio turno; mova-se antes se necessário e use `/fim` ao terminar. Básico físico não gasta mana e continua disponível com mana zero. HP zero ou bloqueio clínico ainda impedem agir. A falta de mana não provoca fuga, retirada ou derrota automática.

- Não letal: HP pode chegar a zero; alvo fica `incapacitado`, vivo. Continua sendo uma derrota mecânica do alvo e pode concluir o encontro.
- Letal: mesmo dano, custo e chance de acerto. Para jogadores em novos combates clínicos, dano efetivo >= HP atual + máximo causa morte; outras quedas por dano a zero HP causam internação de 24/48h. NPCs mantêm sua condição narrativa anterior. Não existem testes de morte adicionais.
- Inimigos dos novos combates clínicos usam intenção letal por padrão. Encontros anteriores preservam sua versão. Descanso não remove internação nem reverte morte.

Texto livre não executa ações. `/cena` só registra interpretação; escrever “sem matar” em outra parte do texto não substitui a opção explícita. Não há efeitos ambientais automáticos. O prompt dos agentes instrui a preservar a intenção, a condição e o resultado calculado, sem inventar morte ou efeitos.

## Persistência e compatibilidade

O snapshot do PostgreSQL guarda a intenção e descrição da ação, a condição do alvo e o registro de rolagem com modo do ataque, custo de mana e dano efetivo (limitado ao HP restante). A auditoria por jogador mantém os deltas de mana e dano causado. Duplicação de webhook não repete a ação. Nenhuma coluna nova é necessária porque essas estruturas são JSON persistentes existentes.

O planejamento do encontro continua tomando os ataques comuns como referência. Usar somente ataques básicos prolonga o combate e pode aumentar o risco; o mestre não reduz o HP dos inimigos para compensar a decisão. Vitória não letal mantém as recompensas normais já definidas pelo contrato; não há recompensa extra por matar.

Validação: `tests/basic-attacks.test.js`, regressões `rules.test.js`/`defense.test.js` e integração real `integration.test.js` em Node-RED e schema PostgreSQL isolados, com Evolution simulada.
