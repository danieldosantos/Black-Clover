# 🏆 Clover — Boletim do Reino

Este grupo recebe os avisos de atualização do projeto e o resumo semanal dos nove esquadrões. Ele é o mural de novidades e resultados da campanha.

## Avisos de atualização

Após uma atualização concluída e validada, o Boletim recebe um resumo do que mudou e dos comandos relevantes. Os avisos são publicados aqui, com controle para evitar duplicação. O resumo semanal mantém sua agenda própria.

## Quando é publicado

**Todo domingo, às 10h, no horário de São Paulo.** O período resumido vai do domingo anterior às 10h até o domingo atual às 10h.

O sistema prepara uma mensagem para cada esquadrão. A entrega usa uma fila, então os nove boletins podem chegar em sequência, alguns segundos depois do horário. Se o serviço estiver fora do ar, o processamento depende de sua retomada.

## O que aparece

- Nome do esquadrão.
- Capitão e vice-capitão cadastrados, ou indicação de cargo não preenchido.
- Total de estrelas do esquadrão.
- Feitos e contratos registrados no período.
- Méritos e reconhecimento conquistados na semana, conforme os registros disponíveis.

Os boletins usam dados confirmados no PostgreSQL. Não são conquistas inventadas pelo narrador. A preparação persistente e a fila reduzem a repetição de publicações em reinícios; falhas de entrega ainda dependem da disponibilidade do WhatsApp/Evolution.

## Quais comandos usar aqui

**Nenhum.** O grupo é de publicação automática: comandos enviados nele não são processados pelo RPG.

| Se você quer… | Vá para… |
|---|---|
| Ver sua ficha, treinar ou acompanhar carreira | 🍀 Fichas e Esquadrões |
| Consultar ou batizar técnicas | 📜 Páginas do Grimório |
| Ver `/ranking` ou `/quests` | 🍀 Fichas e Esquadrões ou ⚔️ Aventuras e Quests |
| Participar de uma missão | ⚔️ Aventuras e Quests |

Não existe comando de jogador para publicar ou reprocessar o boletim manualmente. Nomeações de capitão e vice devem ser realizadas pelo administrador do RPG no grupo de fichas, com `/nomear` e os requisitos próprios; escrever uma nomeação neste grupo não altera o sistema.

Detalhes: [funcionamento do boletim semanal](../boletim-semanal.md).

## Comunicados de morte

Além do resumo de domingo, este grupo recebe imediatamente pela fila os comunicados de morte de personagens por dano massivo fatal nos novos combates. Esses avisos são independentes do calendário semanal. Entrada e alta de pacientes vão para 🏥 Clover — Enfermaria.

## MVP da Semana

A publicação de domingo às 10h inclui o MVP da última semana completa de segunda a domingo, com datas explícitas, pontuação e feitos. Empates compartilham o título; não há prêmios automáticos. A janela do MVP é diferente da janela habitual dos feitos dos esquadrões. Veja [evolução e MVP](../evolucao-mvp.md).

## Folha diária de salários

Após o pagamento das 12h (São Paulo), o canal recebe os nomes dos cavaleiros pagos, os valores individuais, a quantidade de beneficiários e o total de ouro pago. Listas longas são divididas em partes; se não houver elegíveis, o aviso informa total zero. Consulte [salário diário](../salario-diario.md).

## Vínculos espirituais

Quando uma entidade escolhe um personagem, o grupo recebe o nome do escolhido, a entidade e o início do contrato nível 1. O anúncio só é gerado após confirmação da ficha. Consulte [espíritos e mentoria](../espiritos.md).

## Resultados da Arena

Cada novo duelo concluído com vencedor gera um informativo neste grupo: vencedor e adversário, resumo dos acontecimentos, rodadas, acertos, dano, mana e pontos do ranking. O comunicado diferencia desistência, incapacitação e esgotamento de mana. Quando aplicável, cita o golpe final registrado e a internação, sem inventar cenas ou consumir tokens de IA. Cancelamentos e resultados sem vencedor não geram anúncio de vitória. Cada duelo produz um único informativo, mesmo se o evento de origem for reenviado.
