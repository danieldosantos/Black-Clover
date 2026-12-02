# Central do Mestre

Acesse [Clover — Administração](http://localhost:1880/dashboard/clover) com o login administrativo já utilizado no painel. A Central do Mestre reúne seis áreas; consultas não publicam mensagens.

## Sessões ao vivo

Mostra aventura e masmorra, fase, rodada, turno, reação pendente, participantes, HP/mana, situação clínica/fuga e última alteração observada do encontro. A atividade registrada começa nesta atualização; não representa necessariamente o horário original de início. “Encerrar sessão…” abre a confirmação existente, usa `/encerrar`, não concede recompensas e registra auditoria. O botão do bestiário abre o plano e as fichas dos inimigos.

## Pendências administrativas

Lista solicitações de esquadrão, provas de patente com evidência elegível, promoções já disponíveis ao jogador e avaliações mágicas com requisitos e evidência compatíveis. Mostra bloqueio por encontro/inscrição ou internação. Nomes ambíguos não geram comando automático. A sugestão não concede benefícios: o administrador revisa e confirma, e as regras revalidam tudo. Quando a prova já foi validada, o jogador usa `/promover`; o painel não assume sua ação. Esta fila não substitui a revisão de sagas, cargos ou contratos espirituais.

## Saúde do sistema

PostgreSQL é confirmado pela própria consulta. Evolution e Redis recebem verificações de leitura a cada 60 segundos: estado da instância conectada e acesso ao cache. Verificação de Redis não grava dados; consulta de Evolution não envia mensagens. Se faltar configuração, aparecerá sem observação. Dados com mais de 150 segundos são marcados antigos; não se afirma conexão atual a partir de uma observação velha.

Mostra último webhook de jogador processado, última entrega confirmada, fila pendente, mensagens com tentativas esgotadas e até 30 envios com repetição. Falta de mensagens não significa desconexão. Falhas recentes de provedores também aparecem, sem armazenar erro bruto, credenciais, prompt ou resposta.

## Consumo de IA

Cada tentativa real registra provedor, modelo, agente, grupo, resultado, status HTTP e duração. Entrada, saída e total de tokens são exclusivamente os contadores retornados pela API. Ausência aparece como “Não informado”, acompanhada da quantidade de tentativas sem total. O total do provedor pode incluir categorias não detalhadas nos outros contadores.

Respostas inválidas e tentativas de alternativas também podem consumir tokens. Uma resposta reaproveitada do cache não é nova chamada. A tentativa tem ID único para impedir contagem duplicada no armazenamento. Filtros: período de até 366 dias, provedor, agente e grupo. A tabela agrega por dia/provedor/modelo/agente/grupo, com até 500 agrupamentos, mantendo os totais de todo o filtro.

O monitoramento começa nesta implantação, sem reconstruir histórico, estimar preço, créditos restantes ou tokens por tamanho de texto. A instrumentação não cria chamadas de IA adicionais. O registro operacional é separado da entrega: indisponibilidade do armazenamento de métricas pode deixar lacunas; não substitui o extrato de cobrança do provedor.

## Agenda do Reino

Exibe horários previstos e habilitação de tentativas de portal, salário e boletim semanal, sempre em São Paulo, além do último registro disponível. Tentativa de portal não garante abertura: mantém chance de 25%. A folha respeita elegibilidade e primeira execução; o boletim mantém sua agenda persistida. Indisponibilidade, processos pendentes ou flags desativadas podem impedir execução; os horários exibidos não prometem entrega.

## Auditoria centralizada

Lista autor, data, comando, resultado e personagens efetivamente alterados, quando houver. Inclui ações do painel e, a partir desta atualização, tentativas de comandos administrativos do WhatsApp, inclusive recusadas pelas regras. A gravação usa a mesma transação do processamento administrativo, com deduplicação do evento. Não armazena o texto integral ou os argumentos pessoais dos comandos nesta lista.

O filtro de período tem até 366 dias e paginação de 50 registros. Exclusão de personagem anonimiza autor e alvos associados nos registros compartilhados. Ações continuam protegidas pelo login HTTP, identificação do servidor, validação dos administradores do RPG, revisão e confirmação.

A interface atualiza aproximadamente a cada dez segundos. Economia, Casamentos, Bestiário e Evolução continuam disponíveis nas suas próprias abas.

Alternativa local: [DeepSeek pelo Ollama](deepseek-local.md), usado após falha/ausência dos provedores remotos. O filtro de consumo identifica chamadas locais separadamente.

A aba **DeepSeek local** oferece aquecimento, teste privado, liberação explícita, bloqueio e descarregamento. [Passo a passo](deepseek-local.md).
