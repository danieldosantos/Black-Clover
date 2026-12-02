# NPCs e consequências persistentes

NPCs possuem identidade, localização, objetivo público, estado, fatos conhecidos, segredos, hipóteses e confiança por personagem. Esses dados e o histórico de alterações ficam no estado transacional da campanha no PostgreSQL. As views `rpg_npcs` e `rpg_npc_history` permitem consulta administrativa.

## Para jogadores

Use em **Aventuras e Quests** ou **Masmorras**:

- `/npcs`: lista os NPCs conhecidos naquele grupo.
- `/npc N01`: consulta informações públicas e sua confiança com o NPC.
- `/dialogar N01`: recebe uma resposta coerente com a relação atual.
- `/prometer N01 | Voltarei para ajudar os moradores.`: registra compromisso pendente com um NPC presente na sua cena ativa. Até três promessas pendentes por jogador e grupo.

Falas livres não confirmam fatos nem cumprem promessas. Declarar uma promessa não dá confiança, ouro, itens ou acesso a contratos. O administrador valida seu cumprimento. Consultar ou conversar não avança turnos nem concede benefícios de combate.

## Continuidade já funcional

Estes NPCs são adaptações originais da campanha, não personagens apresentados como canônicos:

| Contrato | NPC | Objetivo conhecido |
| --- | --- | --- |
| O01 — Abrigo de Hage | N01 — Marta, guardiã do abrigo | Manter os moradores em segurança |
| O02 — Rastro dos Saqueadores | N02 — Vargo, intermediário dos saqueadores | Garantir uma saída negociada |
| O03 — Caravana Perdida | N03 — Lia, guia da caravana | Trazer os viajantes de volta |

O NPC é registrado quando a missão começa. Ao concluir, participantes elegíveis recebem **+2 confiança no sucesso completo** ou **+1 no parcial**. Fracasso reduz a confiança dos participantes que não fugiram em 1. Cancelamento administrativo não altera confiança. O resultado de cada execução só é aplicado uma vez, inclusive após reinício. Missões antigas concluídas antes desta funcionalidade não recebem consequências retroativas.

A confiança vai de **−5 a +5**:

- Negativa: resposta desconfiada; pede provas antes de confiar outra tarefa.
- 0 ou 1: resposta cautelosa.
- 2 ou mais: reconhece a ajuda e oferece orientação local.

**Exemplo:** antes de O01, Marta recebe Akira com cautela. Akira contribui para proteger o abrigo e o grupo obtém sucesso completo. Em outra visita, `/dialogar N01` reconhece sua ajuda e oferece orientação. Recarregar o serviço mantém a confiança em 2. Isso altera uma interação futura; ainda não cria um arco de novas quests ou recompensa econômica automática.

## Administração

Na aba **NPCs** do dashboard, consulte dados públicos, segredos, hipóteses, confiança, promessas e histórico por grupo. Use a aba **Comandos**, com Aventuras ou Masmorras selecionado, para alterações. É necessário o painel autenticado e a identidade administrativa definida em `ADMIN_JIDS`; esses comandos não são executados pelo WhatsApp, mesmo quando enviados por um administrador.

| Comando | Finalidade |
| --- | --- |
| `/npc-criar N10 \| Nome \| Local \| Objetivo público \| Motivo` | Cadastrar NPC |
| `/npc-editar N10 \| local \| Novo local \| Motivo` | Alterar localização; também aceita `objetivo` e `estado` |
| `/npc-nota N10 \| publico \| Texto \| Motivo` | Acrescentar fato público confirmado |
| `/npc-nota N10 \| segredo \| Texto \| Motivo` | Registrar informação privada |
| `/npc-nota N10 \| hipotese \| Texto \| Motivo` | Registrar suspeita privada, sem confirmar |
| `/npc-revelar N10 \| 1 \| Motivo` | Tornar público o segredo de número 1 |
| `/npc-vincular N10 \| Motivo` | Colocar NPC na cena ativa daquele grupo |
| `/npc-fugitivo N10 \| Local da fuga \| Motivo` | Confirmar que esse NPC inimigo escapou |
| `/resolver-promessa PR1 \| cumprida \| Motivo` | Validar promessa e aumentar confiança em 1 |
| `/resolver-promessa PR1 \| rompida \| Motivo` | Registrar quebra e reduzir confiança em 1 |

A resolução de promessa só ocorre uma vez. Toda alteração guarda autor, data, origem, motivo e estado anterior/posterior. Os retornos dos comandos privados apenas confirmam a operação; não publicam o texto do segredo no grupo. Evite escrever segredos em mensagens de WhatsApp: use o campo de comando do painel.

Fugas confirmadas pelo motor (`escaped=true`) são registradas automaticamente. Um inimigo vivo ao encerrar um encontro **não é presumido fugitivo**. Enquanto um tipo de combate não possuir fuga automática de NPC, o administrador pode confirmar o acontecimento com `/npc-fugitivo`.

## Contexto e isolamento

O estado de NPCs é separado por grupo dentro da campanha instalada. Aventuras e Masmorras não compartilham automaticamente NPCs, confiança ou segredos, mesmo quando usam o mesmo identificador. Dentro do mesmo grupo, os NPCs podem reaparecer em missões futuras; para um NPC administrativo entrar no contexto, vincule-o à cena.

A IA recebe no máximo quatro NPCs vinculados à cena, com até cinco fatos públicos recentes por NPC e a relação pertinente ao personagem. Não recebe segredos, hipóteses, histórico privado nem NPCs de outras cenas ou grupos. Uma hipótese só vira fato por decisão administrativa explícita. O texto narrado não altera esse estado.

A instalação atual mantém uma campanha compartilhada por grupo. Campanhas independentes no mesmo grupo exigiriam uma seleção explícita de campanha, que esta etapa não introduz. Instalações/bancos distintos permanecem independentes.

A exclusão administrativa do jogador remove suas relações e promessas e anonimiza as referências nos históricos, preservando os NPCs e as consequências coletivas.

## Criação de NPCs pelos agentes

O mestre de IA pode propor **um NPC secundário por resposta**, quando uma cena de objetivos ou exploração precisar de alguém novo. A proposta tem nome, papel, origem, personalidade e objetivo cotidiano. Os papéis disponíveis são morador, comerciante, testemunha, viajante, mensageiro e oponente narrativo.

A proposta passa por validação de estrutura e conteúdo no fluxo e novamente no PostgreSQL. Campos de ficha, poderes, recompensas, cargos administrativos e segredos não são aceitos. Um oponente narrativo não vira inimigo de combate automaticamente; um comerciante não cria itens ou compras fora do Mercado.

O sistema determina a localização e gera o ID; a IA não escolhe IDs nem escreve livremente no banco. Após aceitar, o registro da resposta informa **“NPC presente: NA… — Nome”**. Use `/npc ID` ou `/dialogar ID`. A personalidade e a origem ficam salvas, e o NPC passa a aparecer no contexto público daquela cena.

Há limite de **dois NPCs gerados por cena**, **trinta por grupo** e quatro NPCs vinculados ao contexto de uma vez. Um nome já cadastrado é reutilizado sem sobrescrever sua história. Em combate, cenas encerradas ou respostas de uma revisão antiga, novas propostas não são aplicadas. Reenvios e requisições concorrentes não duplicam cadastros.

A criação usa a chamada de narração que já existe, sem uma chamada adicional de IA. Se não houver provedor disponível, proposta válida ou necessidade narrativa, nenhum NPC é inventado pelo fallback. O cadastro fica no PostgreSQL mesmo se a mensagem precisar ser reenviada; o ID será preservado.

As propostas não aparecem na descrição antes da validação. NPCs aceitos são vinculados à cena; para reaparecerem em outra missão, o mestre pode reutilizar o nome quando permitido ou o administrador pode vinculá-los pelo painel. Não se trata de criar um NPC a cada mensagem.
