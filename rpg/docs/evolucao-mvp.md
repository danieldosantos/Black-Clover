# Evolução e MVP da Semana

Abra o [painel Clover](http://localhost:1880/dashboard/clover), entre com o login administrativo e escolha **Evolução**.

## Gráficos

Use os filtros **Dia**, **Semana** ou **Mês**, datas inicial e final, indicador e participantes. Clique em **Aplicar filtros / atualizar gráfico**. O período inicial corresponde aos últimos 56 dias; é possível consultar até 366 dias e comparar até 12 jogadores ou esquadrões de cada vez.

- Esquadrões: méritos coletivos, fama e estrelas.
- Jogadores: nível, méritos pessoais e missões concluídas. Missões incluem quests e masmorras, conforme o contador da ficha.
- **Total acumulado** apresenta o último valor conhecido até o fim de cada intervalo; para nível, mostra o nível alcançado.
- **Ganhos no período** apresenta somente aumentos positivos confirmados dentro do intervalo; para nível, mostra quantos níveis foram conquistados. Não é o saldo líquido após possíveis reduções.

O fuso é **America/Sao_Paulo**. Semanas começam na segunda-feira, meses seguem o calendário, e a data final escolhida é inclusiva. Nas bordas do gráfico, os ganhos respeitam as datas selecionadas mesmo quando a primeira ou última semana/mês estiver incompleta. Passe o cursor sobre os pontos para consultar números ou abra a tabela abaixo do gráfico.

## Histórico e lacunas

A instalação cria uma referência dos totais atuais e passa a registrar alterações numéricas na mesma transação das fichas e esquadrões. Consultas, mensagens repetidas e reinícios não criam ganhos adicionais.

Dados anteriores são recuperados somente onde há auditoria com número e data: alterações de ficha e recompensas coletivas de execuções concluídas. Não são inventados totais anteriores à primeira medição disponível. Um intervalo sem atividade após uma medição conhecida mantém o total e mostra ganho zero; um intervalo sem informação suficiente aparece como lacuna. Ganhos antigos podem estar incompletos quando a auditoria anterior não cobriu todo o período. A tela informa quando começou o histórico contínuo.

Excluir um jogador remove também sua série individual. Criar outro personagem com o mesmo número começa uma nova série, sem herdar dados do personagem apagado. Os totais e resultados compartilhados dos esquadrões permanecem preservados.

## MVP da Semana

A apuração considera a **última semana completa de segunda-feira às 00h até a segunda seguinte às 00h, sem incluir esse último instante**, no horário de São Paulo. O painel mostra as datas e o ranking dessa semana, independentemente do filtro do gráfico.

| Resultado confirmado na semana | Pontos |
|---|---:|
| Cada mérito pessoal ganho | 5 |
| Quest concluída | 10 |
| Masmorra NV1 concluída | 10 |
| Masmorra NV2 concluída | 25 |
| Masmorra NV3 concluída | 50 |

Uma masmorra recebe somente os pontos da sua categoria, sem somar também o bônus de quest. Os méritos pessoais recebidos nessa conclusão contam separadamente. Cada execução conta uma vez por participante elegível. Só entram registros vinculados ao identificador do jogador; nomes antigos sem vínculo comprovado não são usados para atribuir vitórias.

Exemplo: 4 méritos, uma quest e uma masmorra NV2 rendem **4 × 5 + 10 + 25 = 55 pontos**. Se outro jogador também fizer 55 pontos, ambos compartilham o título. Personagens sem pontuação positiva não são premiados. O reconhecimento é honorífico e não concede XP, moedas, itens ou estrelas automaticamente. Os pesos são uma adaptação da campanha.

## Boletim de domingo

O boletim de domingo às **10h** mantém sua janela habitual para os feitos dos esquadrões e acrescenta uma mensagem separada com o MVP da última semana completa de segunda a domingo. Portanto, a apuração do MVP termina na segunda-feira anterior à publicação, e o domingo ainda em andamento não é contado. As datas aparecem explicitamente no anúncio.

O registro do boletim congela os resultados para repetição segura. A fila impede publicação duplicada em reenvios e reinícios. Se ninguém pontuar com registros confirmados, o anúncio informa que não houve MVP.

## Manutenção

Persistência e cálculos: `rpg/nodered/src/analytics.sql`. API protegida: `GET /rpg/admin/analytics`. Interface: aba Evolução em `rpg/nodered/dashboard/panel.vue`. Os gráficos SVG são gerados no próprio painel, sem serviços externos de gráficos.
