# Análise cruzada dos arcos — 15/11/2026

## Entrega

Dossiê administrativo com fontes tipadas e análise editorial privada. A contagem de comandos deixou de definir sozinha a modalidade. Origem e cenas são declarações; resultados, consequências e estados verificados são fontes confirmatórias; tensões permanecem hipóteses e as três etapas propostas são futuras.

Fontes complementares disponíveis: resultados de quests e masmorras do personagem, registros da ficha, mentorias, treino atual e seu estado, promessas pendentes/cumpridas/rompidas, interações com NPCs, vínculos e consequências mecânicas. Segredos de NPCs e histórico de outros jogadores são excluídos do dossiê. Registros complementares não alteram a elegibilidade oficial do despertar.

Análises são salvas em `admin_arc_analyses`, com fontes, base de comparação, método e data. A tabela é separada do estado e tem exclusão em cascata vinculada ao personagem. Mudanças no dossiê sinalizam desatualização. Todas as respostas são HTTP autenticadas, sem cache; não trafegam pelo Socket.IO ou pela outbox.

## Verificações

- Testes de coerência: origem/cena/resultado, fontes complementares, exclusão de terceiros e segredos, referências falsas, uso indevido de declaração como confirmação, diversidade de sessões, três propostas futuras, análise preservada/desatualizada e bloqueio de provedor externo sem consentimento.
- Testes existentes de prévias, integração SQL em esquema descartável, dashboard/Vue/autenticação, despertares e canal de despertar passaram.
- API ativa: leitura sem login 401, escrita sem proteção CSRF 403, análise documental de Trevor acessível somente no endpoint administrativo.
- Revisão documental de Trevor: seis fontes citadas, com origem, cena e resultados de três atividades distintas. Três etapas futuras. Fontes citadas passam pelo mesmo validador. Ficha e contagem de mensagens preservadas. A revisão está vigente e disponível no painel.
- Cobertura do dossiê de Trevor no momento da conferência: uma origem, 18 cenas, 42 fontes de resultado e 11 fontes complementares. São registros, não atribuições automáticas de personalidade.

## Provedores e aprovação

Uma tentativa de acionar a análise em provedores externos foi rejeitada pela revisão automática por não haver autorização específica para enviar o dossiê privado. Nenhuma chamada externa de análise foi executada. O serviço local estava descarregado e sem liberação; essa configuração foi respeitada.

Foi adotada a alternativa de revisão documental, salva diretamente na tabela administrativa após validar as fontes. O painel passou a exigir consentimento explícito para provedores externos; a opção inicia desmarcada. A análise externa permanece opcional e não foi testada com o dossiê real sem consentimento. Os formatos e a seleção de provedores foram testados com dados fictícios.

## Backups de publicação

- `/data/rpg-backups/flows-before-arc-cross-source-analysis-1794745944265.json`
- `/data/rpg-backups/flows-before-arc-local-consent-1794746074107.json`
- `/data/rpg-backups/flows-before-arc-context-budget-1794746366476.json`

As atualizações preservaram configurações de envio, grupos, fichas e progressão. Conteúdo narrativo da prévia não foi reproduzido neste relatório nem enviado aos canais.
