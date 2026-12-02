# Trocas e presentes no Mercado do Reino

Os comandos funcionam somente no grupo **🛒 Clover — Mercado do Reino**. Ambos os personagens precisam existir, estar vivos, fora da enfermaria, de encontros e de inscrições em masmorras. Use nome exato e único ou ID do jogador.

## Propor uma troca

```text
/trocar Yuna | I02 1 | ouro 100
```

Você oferece uma unidade de I02 e pede 100 moedas de ouro. O destinatário recebe um código, por exemplo P000001, e tem dez minutos para aceitar:

```text
/aceitar-troca P000001
```

Somente o destinatário pode aceitar ou recusar. Quem propôs pode cancelar:

```text
/recusar-troca P000001
/cancelar-troca P000001
/trocas
```

Também é possível combinar itens e ouro nas duas partes:

```text
/trocar Yuna | I02 1, ouro 20 | I04 1, ouro 10
```

A primeira lista é o que você entrega; a segunda é o que quer receber. Use `nada` em uma lista para propor uma doação com aceite. Propostas não reservam recursos. Saldo, disponibilidade, itens equipados e limites são conferidos novamente no aceite; se algo falhar, nada é transferido.

## Presentes e envio de ouro

```text
/presentear Yuna | I02 1
/enviar-ouro Yuna | 100
```

São transferências imediatas, sem aceite e sem contrapartida. Confira o destinatário antes de enviar. Presentes também aceitam listas, como `I02 1, I04 1`. O comando de ouro exige valor inteiro positivo.

## Limites e rastreamento

- Itens cadastrados da loja ou de masmorras podem ser transferidos; grimórios, espíritos, técnicas, alianças matrimoniais e recompensas narrativas não são itens negociáveis.
- Desequipe antes de negociar. Para evitar remover equipamento ativo, nenhuma cópia de um ID equipado pode ser enviada.
- Cada personagem pode manter até cinco propostas enviadas; uma proposta comporta até doze termos e um milhão de ouros por lado.
- Quantidade máxima por item em uma oferta ou inventário após receber: 99. O destinatário pode possuir um item de nível maior, mas precisa cumprir o nível para equipar ou usar.
- Trocas que envolvem itens e ouro recolhem 10% do ouro de cada lado ao tesouro. Presentes de ouro recolhem 5%; ofertas apenas de ouro também usam 5%, inclusive em /presentear. A taxa é descontada do valor enviado e arredondada para cima por lado, sem aumentar o débito do remetente. Trocas sem ouro não pagam imposto. Exemplo: 100 ouros em troca de item entregam 90 ao recebedor e 10 ao Reino; presente de 100 entrega 95 e 5. Não há emissão de ouro. O total de ouro do Reino permanece igual.
- Inventários, saldos, eventos e extrato são atualizados na mesma transação. Mensagens duplicadas não repetem a transferência.
- A aba **Economia** mostra os lançamentos de ouro e o histórico de trocas/presentes, incluindo operações só de itens. Histórico é persistente no PostgreSQL.
- A exclusão administrativa remove propostas envolvendo o personagem e anonimiza os registros compartilhados, preservando os totais e o restante dos jogadores.

## Propostas e tributação

A proposta mostra valores brutos, imposto, valor líquido e total destinado ao tesouro antes do aceite. Propostas enviadas antes desta regra precisam ser refeitas. Taxas de mensagens duplicadas não são cobradas novamente. Operações antigas não recebem cobrança retroativa. Ao enviar só 1 ouro, a taxa arredondada é 1 e o destinatário recebe zero.
