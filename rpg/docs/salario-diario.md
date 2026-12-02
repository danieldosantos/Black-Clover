# Salário diário dos esquadrões

Todo dia às **12h, no horário de São Paulo**, cada personagem vivo que já pertença a um esquadrão aprovado recebe um salário automático. A rotina verifica o horário a cada 30 segundos e confirma os saldos no PostgreSQL junto com o histórico e os recibos.

A moeda é **ouro**: uma moeda do saldo existente vale um ouro. Nenhum saldo anterior é convertido ou perdido. A tabela abaixo é uma adaptação inicial da campanha, mantendo as missões como fonte complementar de renda.

| Hierarquia | Ouros por dia |
|---|---:|
| Aprendiz com esquadrão aprovado | 10 |
| Júnior — 5ª / 4ª / 3ª / 2ª / 1ª classe | 15 / 20 / 25 / 30 / 35 |
| Intermediário — 5ª / 4ª / 3ª / 2ª / 1ª classe | 40 / 45 / 50 / 55 / 60 |
| Sênior — 5ª / 4ª / 3ª / 2ª / 1ª classe | 65 / 70 / 75 / 80 / 85 |
| Grande Cavaleiro Mágico | 100 |
| Vice-capitão nomeado | 150 |
| Capitão nomeado | 200 |
| Rei Mago nomeado | 300 |

**Patente e cargo não somam:** o jogador recebe o maior valor aplicável. O cargo deve estar oficialmente registrado na vaga correspondente; somente o texto da ficha não autoriza o pagamento maior.

## Elegibilidade e horário

- Pedidos de ingresso pendentes e jogadores sem esquadrão não recebem.
- Internados recebem normalmente. O pagamento não cura, não reduz a internação e não libera comandos bloqueados.
- Personagens mortos não recebem.
- Participação em quest ou masmorra não impede o salário; ele altera apenas moedas e recibo, sem gastar ação.
- O salário usa os dados confirmados quando a folha é processada. Ingressos e promoções posteriores à folha só afetam o próximo pagamento. Não há complemento no mesmo dia.
- Reinícios, reenvios e ticks repetidos não pagam novamente. Excluir e recriar uma ficha depois da folha também não permite ganhar outra vez no mesmo dia.

Na primeira ativação, se já passou do meio-dia, a primeira folha fica para o dia seguinte. Se o serviço ficar indisponível, ele processa somente o dia atual ao voltar, desde que já sejam 12h; não acumula salários de dias antigos. Portanto, não há pagamento retroativo pela instalação.

## Consultas

No grupo **🍀 Fichas e Esquadrões**:

```text
/salario
/inventario
/historico
```

`/salario` mostra a tabela, o valor previsto conforme a ficha atual e o último pagamento recebido. `/inventario` mostra o saldo total. Após confirmar a folha, o grupo **🏆 Boletim do Reino** recebe a lista dos cavaleiros pagos, o valor individual, a quantidade de beneficiários e o total de ouro distribuído. O aviso usa os recibos dessa folha e é gravado na mesma transação dos créditos. Listas longas são divididas em partes identificadas; reinícios e reenvios não enfileiram o anúncio novamente. Se não houver beneficiários, o aviso informa zero pagamentos. A primeira inicialização não publica aviso nem gera folha retroativa.

No painel administrativo, a situação do salário aparece na visão geral e o saldo em ouro aparece na lista de jogadores. A consulta completa da ficha contém o último recibo.

## Persistência e manutenção

A regra está em `rpg/nodered/src/payroll.js`, incorporada aos Function nodes. O relógio **Salário · verificar 12h SP a cada 30 s** segue o mesmo fluxo de leitura, CAS, auditoria e projeções do restante do RPG. O último dia processado permanece no estado da campanha; `payroll_payments` mantém os recibos individuais com chave única por data e jogador. Excluir um jogador também remove seus recibos.

A variável `PAYROLL_ENABLED` controla a rotina, que também respeita `SEND_ENABLED` para não executar em uma importação de teste com envio desativado. Os valores ficam em `catalog.json`, seção `PAYROLL`. Mudá-los afeta folhas futuras, sem reabrir dias já pagos. O salário não concede méritos, XP, estrelas ou pontos de MVP. Compra, venda e uso de itens continuam fora do escopo desta rotina.
