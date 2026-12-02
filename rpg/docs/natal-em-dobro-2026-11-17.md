# Natal em Dobro — evento anual

Autorização: de 24/12 às 00h até 25/12 às 18h, horário civil de America/Sao_Paulo, todos os anos a partir de 2026. O início inclui 00h; a partir das 18h do dia 25 o multiplicador volta a 1. Não depende de abrir uma edição manual nem de inscrição.

O multiplicador é calculado pelo horário de conclusão/pagamento e aplicado somente a ganhos elegíveis: XP de missão, XP de treino de atributos, moedas de recompensas e salários, fama e méritos pessoais/coletivos. Treinos usam o término previsto para manter o resultado após indisponibilidade. Limites, requisitos, patentes, níveis máximos, critérios de vitória/fuga e elegibilidade são preservados. Estrelas, itens, preços, vendas e transferências não são duplicados.

Missões e masmorras mantêm valores-base congelados; o multiplicador e os valores realmente creditados ficam registrados na recompensa/execução. Festivais apuram o ouro na conclusão: a parcela extra natalina aumenta somente a autorização de orçamento correspondente, e o pagamento continua pendente até existir saldo real no Tesouro. O recibo mantém o valor mesmo se pago depois do Natal, sem aplicar outro multiplicador.

Consultas: `/evento natal` em Fichas ou Aventuras; `/eventos` inclui a entrada de Natal. O painel de Festivais mostra o período anual. Abertura e encerramento enviam avisos ao Boletim do Reino por chave anual persistida; reinício não duplica o aviso. Nenhum aviso de teste foi enviado aos grupos.

Implementação: `src/holiday-rewards.js`, integrado a regras, objetivos, masmorras, festivais, treino e folha salarial. Avisos executados pelos relógios médico/festivo já existentes. Nenhuma alteração de esquema SQL necessária.

Validações: christmas-rewards (limites exatos, 2026/2027/2028, salário, treinamento processado após reinício, XP, ouro, fama, méritos, itens/estrelas preservados, masmorra, pagamentos únicos, avisos anuais, festival com saldo real e pagamento posterior); regressões de dungeons, dungeon-waves, quest-selection, quest-board, objectives, festivals, festival-details, payroll, timed-training, training-mentors, weapon-arsenal e dashboard. Testes de Natal repetidos nos quatro nós efetivamente publicados com dados fictícios em memória. Multiplicador atual conferido como 1, painel HTTP 200.

Publicação: 203 nós, seis atualizados. Backup `/data/rpg-backups/flows-before-annual-christmas-double-rewards-1794959062043.json`. Livro do Jogador atualizado; manual técnico preservado. Sem mudanças manuais de fichas, saldo ou atividades reais para testes.
