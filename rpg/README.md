# Black Clover RPG — Node-RED

A execução principal agora fica inteiramente no **Node-RED existente**, na aba **Black Clover RPG · completo**. Regras JavaScript, PostgreSQL, os quatro agentes e as chamadas Gemini/Groq/Evolution estão dentro do flow. Não é necessário iniciar um novo servidor do RPG.

A aba já foi instalada neste PC e conectada por uma ramificação autenticada às duas entradas existentes da Evolution. Os 241 nós anteriores foram preservados. Atualize o editor em `http://localhost:1880/admin/` para ver a nova aba. O pequeno flow anterior de dois nós não é mais a implementação principal.

## Organização do flow

```mermaid
flowchart TD
  WA[Entrada existente da Evolution] --> ERP[Automação existente do ERP]
  WA --> AUTH[Autenticar cópia para RPG]
  AUTH --> READ[PostgreSQL: estado e histórico]
  READ --> ROUTE[Rotear função]
  ROUTE --> F[Fichas e treino]
  ROUTE --> C[Combate e reações]
  ROUTE --> Q[Quests e esquadrões]
  ROUTE --> H[Carreira e arcano]
  F --> COMMIT[Gravar estado, auditoria e resposta na mesma transação]
  C --> COMMIT
  Q --> COMMIT
  H --> COMMIT
  COMMIT --> OUT[Fila de saída persistente]
  OUT --> AG[Quatro agentes com prompts próprios]
  AG --> GEM[Gemini]
  AG --> GROQ[Groq: alternativa]
  GEM --> SEND[Evolution: resposta ao grupo]
  GROQ --> SEND
```

Na parte superior estão os ramos de regras. Na parte inferior ficam **Agente · Fichas e Grimórios**, **Agente · Mestre de Aventuras**, **Agente · Quests e Esquadrões** e **Agente · Carreira e Arcano**, ligados aos nós HTTP de Gemini/Groq e à entrega pela Evolution.

Os modelos apresentam o registro e orientam o próximo passo. Números, cargos e recompensas são calculados nos nós Function antes da IA. O registro confirmado acompanha a narrativa. Em Aventuras e Masmorras, mensagens naturais de participantes ativos podem propor ações reconhecidas, confirmadas antes de gastar recursos. Na exploração, os padrões previstos podem executar investigação ou conversa. Outros textos não concedem efeitos livres; consulte [memória do mestre](docs/mestre-memoria.md).

## Configuração de execução

Nesta instalação, os nove grupos e o administrador estão configurados. Os provedores remotos seguem as chaves e modelos da aba; existe alternativa local com liberação administrativa. Mistral permanece opcional, dependente de sua chave. Confira as variáveis da aba para os valores em execução; o flow público tem padrões seguros de instalação.

As configurações de execução são as variáveis da aba. Alterar `rpg/.env` não muda automaticamente o flow publicado. O `.env` foi usado somente para preparar a primeira instalação. Uma exportação da aba configurada também contém as chaves; mantenha-a privada.

O botão **Inicializar PostgreSQL** cria as tabelas/funções e carrega os catálogos de forma idempotente, preservando personagens e campanhas. Ele roda uma vez após inicializar a aba. O banco continua sendo `black_clover_rpg`, no PostgreSQL existente, com usuário próprio.

## Arquivos

- [Flow completo sem segredos](nodered/black-clover-completo.json): revisão e distribuição.
- `nodered/black-clover-local.json`: cópia local com conexões preenchidas, permissão 600 e excluída do Git. Não publique. A instalação também descobriu a autenticação upstream, registrada na aba publicada.
- [Regras JavaScript](nodered/src/rules.js): fichas, combate v1/v2, quests, carreira e comandos.
- [Catálogos e tabelas](nodered/src/catalog.json): elementos, esquadrões, missões, patentes, Av e marcos.
- [Integrações e agentes](nodered/src/nodes.json): filtros, prompts, provedores e entrega.
- [Persistência SQL](nodered/src/persistence.sql): tabelas e funções transacionais.
- [Guia de instalação e testes](nodered/README.md).

O gerador inclui o mesmo pacote de regras nos quatro nós Function de domínio. Para manter consistência entre ficha, combate e recompensas, altere `rules.js`/`catalog.json` e gere o flow novamente. O gerador de desenvolvimento usa Python, mas Python não é necessário para executar as partidas. O instalador recusa sobrescrever uma aba RPG existente para preservar suas edições.

## Regras preservadas

Personagens no nível 1, progressão até 100, atributos até 5, treino, HP/mana, inventário, histórico, nove esquadrões, 22 contratos especiais, 21 operações diárias, equipes mistas, divisão coletiva, iniciativa, movimento, Av/Desc, reações, patentes, estágios, cargos e Selo Arcano continuam disponíveis.

- [Combate](docs/combate.md)
- [Missões e esquadrões](docs/quests.md)
- [Arcos da campanha](docs/arcos-campanha.md)
- [Mundo de Clover](docs/mundo-clover.md)
- [Carreira e arcano](docs/carreira.md)
- [Perfis de família mágica](docs/familias-magicas.md)
- [Quests em CSV](docs/quests.csv)

As adaptações numéricas autorizadas permanecem nesses documentos. As fontes são o [site Sistemas](https://rpgblackclover.wixsite.com/bcrpg/sistemas), a [página de Perícias](https://rpgblackclover.wixsite.com/bcrpg/per%C3%ADcias) e o PDF desta pasta. Feitiços personalizados e efeitos livres de equipamentos continuam sem implementação.

## Persistência e entrega

O flow usa as mesmas tabelas PostgreSQL e o snapshot `state`. A função SQL `rpg_flow_commit` bloqueia a linha, confere a versão e grava estado, projeções, auditoria, deduplicação e resposta na mesma transação. Em conflito, o flow relê os dados e recalcula. A chave SHA-256 é compatível com os eventos já processados.

A entrega usa reserva temporária da fila, ordem por grupo, cache da narrativa e até oito tentativas com espera crescente. Um timeout após a Evolution aceitar um envio pode duplicar uma resposta; não duplica efeitos mecânicos. Enquanto `SEND_ENABLED=false`, a fila não é entregue e as APIs de IA não são chamadas.

Foram executadas 21 verificações JavaScript e um teste de ponta a ponta em Node-RED isolado, com PostgreSQL em schema temporário e Evolution simulada. Os testes de integração simulam a Evolution. Gemini e Groq também tiveram chamadas reais de validação de credenciais; isso não representa teste de estabilidade prolongada.

## Referência anterior

`app/`, `Dockerfile` e [a documentação Python anterior](README-legacy-python.md) foram preservados como referência. O serviço `rpg-master` foi retirado da execução principal e colocado no perfil Compose `legacy-python`. Não execute dois motores na mesma campanha. O flow anterior tem backup em `/data/rpg-backups` no container Node-RED.


## Boletim semanal

Aos domingos às 10h em São Paulo, o flow prepara um boletim de cada esquadrão com capitão, vice, estrelas, méritos e feitos auditados dos últimos sete dias. O destino padrão é o grupo de aventuras. Configure `WEEKLY_ANNOUNCEMENTS_ENABLED` e, se desejar outro destino, `ANNOUNCEMENT_GROUP_JID`. O envio geral deve estar habilitado. Veja [as regras do boletim e a proteção contra repetição](docs/boletim-semanal.md).


## Defesa de Combate e ficha

Novas partidas usam d20+atributo+treinamento contra defesa física/mágica. Jogadores e NPCs podem errar; esquiva usa o pior de dois dados e NPCs também reagem. A ficha mostra os valores derivados, `/modelos` e `/atributos` orientam a criação e `/redistribuir` permite um único ajuste inicial sob requisitos. Consulte [as fórmulas, impactos e testes](docs/defesas-e-ficha.md). Encontros em andamento são preservados.

Ataques leves, custos e intenção letal/não letal: [regras de ataques básicos](docs/ataques-basicos.md). Use `/ataques` no WhatsApp para consultar.

IA: fallback configurável em `LLM_ORDER=gemini,groq,mistral`. Cada serviço usa sua própria chave e modelo (`GEMINI_*`, `GROQ_*`, `MISTRAL_*`). O nó HTTP Mistral é visível no flow e usa a API de chat oficial. Provedores sem chave/modelo são ignorados; se todos falharem, a entrega mantém o registro confirmado sem narrativa adicional. Não copie chaves para o flow público.

Catálogo ampliado: [90 atributos iniciais, consultas e limites](docs/catalogo-magico.md). Use `/elementos` e `/magia Nome`.

Criação atual: `/criar Nome | Elemento | P I M` escolhe uma das 18 magias; `/criar Nome | P I M` sorteia entre as outras 72. Manifestação e folhas são sorteadas uma vez e ficam registradas no PostgreSQL. [Regras da cerimônia e probabilidades](docs/criacao-aleatoria.md).

Movimentos do grimório: [técnicas e desbloqueios por nível](docs/tecnicas-grimorio.md). Comece com `/grimorio`, consulte `/tecnica G02`, batize com `/batizar G02 | Nome` e use `/usar G02 1`.

O grupo 📜 Clover — Páginas do Grimório é configurado por `GRIMOIRE_GROUP_JID`. Use nele `/grimorio`, `/tecnica`, `/magia`, `/ficha` e `/batizar`.

## Guias dos grupos

Finalidade, comandos e exemplos de cada canal: [abrir documentação dos quatro grupos](docs/grupos/README.md).

## Dois PDFs: jogo e instalação

- [Livro do Jogador](../Livro_do_Jogador_Black_Clover_RPG.pdf): regras e orientações para jogar, com catálogos e visual ilustrado.
- [Manual Técnico](../Manual_Tecnico_Black_Clover_RPG.pdf): estrutura, instalação independente ou no Node-RED existente, configuração, operação, backup e diagnóstico.

Fontes de leitura: [livro-jogador.md](docs/livro-jogador.md) e [manual-tecnico.md](docs/manual-tecnico.md). O [roteiro independente](deploy/README.md) inclui Compose e primeira inicialização sem substituir a instalação atual. [Geração e conferência dos documentos](docs/livro/README.md).

Masmorras automáticas: [Portões da Masmorra](docs/grupos/portoes-da-masmorra.md). Relógio a cada dez segundos no flow, quatro tentativas diárias às 10h, 14h, 16h e 20h de São Paulo, com 45% por tentativa, inscrições por cinco minutos após envio e histórico PostgreSQL. Variáveis `DUNGEON_GROUP_JID`, `DUNGEON_HOURS`, `DUNGEON_ENABLED`.

[Enfermaria e morte de personagens](docs/grupos/enfermaria.md): avisos factuais, dano massivo, internação de 24/48h, bloqueio de comandos e alta automática. Ativar com `MEDICAL_ENABLED=true` e `INFIRMARY_GROUP_JID`; novos encontros recebem o marcador clínico, sem migração retroativa de feridos.

[Mestre com memória, Redis e exploração](docs/mestre-memoria.md): contexto público persistente, fatos/rumores separados, intenção com confirmação e exploração de novas masmorras. Instalação do adaptador Redis documentada no guia.

Criação com escolha: `/criar Nome | Fogo | P I M` permite uma das 18 magias de `/elementos`. Sem magia (`/criar Nome | P I M`), sorteia entre as outras 72. Folhas, manifestação e estilo continuam sorteados nos dois formatos. Fichas existentes não são alteradas.

## Banco do Reino

Configure `BANK_GROUP_JID` com o grupo exclusivo do Banco. Em Fichas, crie a ficha antes de usar o serviço. No Banco, use `/depositar 1000`, `/sacar 500`, `/saldo-banco` e `/extrato-banco`. Os juros são de 1% por período completo de 24 horas, calculados sobre o menor saldo do período e arredondados para baixo. Juros creditados passam a compor o saldo. A próxima consulta ou movimentação liquida os períodos vencidos, conforme a reserva disponível no Tesouro. Valores que excedem essa reserva no momento da liquidação não formam dívida.

### Mega da Virada Clover

No Banco, use `/mega`, `/comprar-bilhete 2` e `/meus-bilhetes`. A edição anual abre em 15 de dezembro se o Tesouro puder reservar 25.000 moedas. Cada bilhete custa 250 moedas da carteira, com limite de cinco por ficha. As vendas encerram em 31 de dezembro às 21h de São Paulo. Um dos bilhetes associados a fichas existentes é sorteado com chance igual. O dono recebe 25.000 moedas mais a arrecadação, e o grupo recebe o resultado. Sem bilhetes elegíveis, a reserva e a arrecadação retornam ao Tesouro. Se o serviço estiver indisponível no horário, ele conclui a edição ao voltar.
