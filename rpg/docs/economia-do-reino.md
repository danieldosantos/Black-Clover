# Economia do Reino

No [painel Clover](http://localhost:1880/dashboard/clover), abra **Economia**, usando o mesmo login administrativo do painel.

## O que aparece

- Ouro existente: tesouro do Reino + todas as carteiras de personagens, incluindo mortos ainda registrados.
- Saldo atual de cada jogador; clique no nome para consultar seu extrato.
- Ouro emitido e ouro retirado de circulação desde o início da contabilidade.
- Conferência: emitido − retirado − tesouro − carteiras. O resultado deve ser zero.
- Livro de movimentações com data, nome, origem, destino, valor, motivo, item e quantidade ou pacote de casamento.
- Filtros de período e jogador, agrupamento por dia, semana ou mês e páginas de 50 registros.

Totais e carteiras mostram o estado atual. Período e jogador filtram o histórico, categorias e fluxo do tesouro; não transformam o saldo atual em saldo histórico.

## Caminho do ouro

| Operação | Origem | Destino |
|---|---|---|
| Compra de item | Carteira do jogador | Tesouro do Reino |
| Casamento | Carteira do proponente | Tesouro do Reino |
| Revenda de item | Tesouro do Reino | Carteira do jogador |
| Salário | Tesouro do Reino | Carteira do jogador |
| Recompensa de aventura, quest ou masmorra | Emissão identificada | Carteira do jogador |
| Saldo na abertura ou aumento sem motivo específico | Emissão / ajuste identificado | Carteira do jogador |
| Redução sem transferência identificada | Carteira do jogador | Fora de circulação |
| Exclusão de personagem | Carteira do jogador | Fora de circulação |

Para preservar os pagamentos existentes, se o tesouro não cobrir salário ou recompra, emite-se apenas a diferença necessária. Essa emissão aparece separadamente no extrato. Transferir ouro de uma carteira para o tesouro não cria nem destrói ouro. Itens não contam como moedas: o painel mostra dinheiro, não avaliação de patrimônio.

## Histórico e integridade

O registro começa na implantação desta funcionalidade. As carteiras existentes entram como saldo de abertura; não há reconstrução de gastos antigos sem evidência. A cada atualização do estado, PostgreSQL registra as variações de ouro na mesma transação da compra, recompensa ou casamento. Webhooks repetidos não repetem o movimento, e rollback também desfaz o lançamento.

O extrato financeiro é persistente e não depende do histórico limitado de itens na ficha. Na exclusão administrativa, o ouro restante sai de circulação e os lançamentos financeiros são anonimizados, preservando os totais do Reino sem manter o ID ou o nome do personagem excluído. Dados antigos de gastos não são inventados.

## Comércio entre jogadores

Trocas que envolvem itens e ouro recolhem 10% do ouro de cada lado ao tesouro. Presentes de ouro recolhem 5%; ofertas apenas de ouro também usam 5%, inclusive em /presentear. A taxa é descontada do valor enviado e arredondada para cima por lado, sem aumentar o débito do remetente. Trocas sem ouro não pagam imposto. Exemplo: 100 ouros em troca de item entregam 90 ao recebedor e 10 ao Reino; presente de 100 entrega 95 e 5. Não há emissão de ouro. O restante é transferido entre as carteiras. O livro financeiro identifica a transferência e os extratos de ambos a incluem. A seção de trocas mostra também transferências somente de itens, com histórico persistente e paginação. [Comandos e regras](trocas-e-presentes.md).

Impostos aparecem como **Imposto de troca (10%)** e **Imposto sobre presente (5%)** no livro e nos totais por motivo, com valor bruto, percentual e ID da transferência. O histórico de trocas mostra também o imposto total da operação.
