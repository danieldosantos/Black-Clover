# Guia rápido — Aventuras e Quests

Use este roteiro no grupo **Clover — Aventuras e Quests**. Cada comando deve ser enviado em uma mensagem separada. Não escreva `/fim` no final de uma frase: envie o comando sozinho.

## 1. Antes de participar

Crie sua ficha, registre a história, escolha uma especialização e consulte as técnicas aprendidas. Para quests de esquadrão, seu ingresso precisa estar aprovado. Em caso de dúvida, use `/passos` ou `/canais` para localizar o grupo de cada etapa.

## Escolha guiada e fila de expedições

No canal de Aventuras, envie `/quests`: aparecem até cinco missões compatíveis com seus requisitos individuais. `/quests proxima` mostra mais; `/quests diarias` filtra operações; `/quests bloqueadas` explica pendências; `/quests todas` conserva o mural completo e `/quests historico` consulta resultados.

1. `/quest 1` mostra os detalhes da primeira opção da sua lista.
2. `/selecionar 1` escolhe a missão, cria uma expedição (por exemplo, E001) e confirma o próprio jogador.
3. Os demais enviam `/entrar E001`, usando o código recebido. Cada jogador confirma a si mesmo.
4. `/fila` mostra a aventura ativa e os grupos na ordem de criação.
5. Com o canal livre, o administrador envia `/iniciar` para começar o primeiro grupo. Não há início automático.

Os números da lista são pessoais, representam apenas a página atual e expiram em quinze minutos. IDs de contratos também continuam aceitos. Uma expedição pode ser organizada enquanto outra está jogando, por jogadores livres; quem já está em encontro não pode confirmar outra. Cada jogador só pode integrar uma expedição na fila.

`/sair` deixa sua expedição. Se o líder sair, o próximo participante assume. Líder ou administrador pode usar `/cancelar-expedicao E001`. Fila cheia, falta de jogadores, patente, nível, esquadrão, especialização, ocupação, situação clínica, punições, edição encerrada e limites diários podem impedir o início. O sistema revalida os participantes sem consumir a fila em caso de falha. Uma edição encerrada não é trocada por outra silenciosamente: cancele e escolha a nova edição. Se houver apenas o líder, ele pode atualizar sua proposta com `/selecionar ID`.

A fila persiste após reinício e não reserva recursos: jogadores podem se preparar enquanto esperam, mas precisam estar elegíveis no momento de iniciar. Se o primeiro grupo tiver pendências, ele deve resolvê-las, sair ou ser cancelado pelo líder/administrador; outros grupos não passam à frente automaticamente. Ao terminar ou cancelar a aventura atual, o sistema anuncia a próxima expedição para revisão administrativa.

A formação tradicional com `/entrar` e `/iniciar-quest ID` funciona quando não existe fila. Formações tradicionais já existentes são preservadas e não são misturadas com uma expedição. Uma única aventura continua ativa por vez no canal.

## 4. Confira a rodada e quem joga agora

```text
/status
```

Procure **Rodada**, **Iniciativa**, **Vez de** e a disponibilidade de ação e movimento. Se a vez não for sua, espere. Se houver **reação pendente**, o jogador indicado precisa responder antes de continuar.

Um turno é a vez de um participante; uma rodada percorre a ordem da iniciativa. `/fim` encerra seu turno, não o encontro inteiro. Inimigos são conduzidos pelo sistema.

As mensagens normais apresentam um quadro curto de turno. `/status` mantém os detalhes: posições, defesas, recursos e ordem completa.

## 5. Veja suas magias e seus efeitos

Além de /tecnica ID, use /magia Nome para consultar o efeito automático do atributo. Os 104 atributos têm identidade individual e uma de nove mecânicas limitadas. Ataque elegível precisa causar dano após reação; uma tentativa automática por autor a cada três rodadas. Consulte o manual para resistência e duração.

Em Aventuras e Masmorras, /acao-bonus P01 bebe uma poção para até 150 HP; /acao-bonus P02 recupera até 100 mana. Exige estoque, nível, consciência e sua vez, sem reação pendente. Uma poção por turno próprio; mantém ação principal e movimento. A Arena não oferece esse comando. /usar-item mantém seu gasto de ação principal e limite antigo de categoria.

/acao limpar remove condições mágicas próprias do módulo automático consumindo a ação principal. Não reduz internação nem remove Selo Arcano.

**Mana zero não é derrota.** Você continua consciente se tiver HP e não estiver clinicamente bloqueado: pode atacar fisicamente, mover e defender. Em Aventuras e Masmorras, /acao-bonus P02 pode recuperar mana na própria vez, inclusive depois de gastar a última mana numa magia. Magias e barreiras exigem mana suficiente; não existe retirada automática por esgotamento da reserva.

Consulte no próprio grupo de Aventuras ou em **Páginas do Grimório**:

```text
/grimorio
```

```text
/tecnica G12
```

Use somente técnicas aprendidas. O nome batizado não muda o ID. Por exemplo, um personagem de Destruição começa com G01, G02 e G12; outras escolas têm técnicas diferentes. Os nomes narrativos abaixo são exemplos de batismo.

No próprio turno em Aventuras, escolha uma ação:

```text
/usar G01 1 nao-letal Disparo uma pequena chama.
```

Ou, em outro turno:

```text
/usar G02 1 nao-letal "Saia da estrada!" Lanço minha Lança de Fogo Incandescente.
```

Ou, quando G12 estiver disponível:

```text
/usar G12 1 nao-letal "Eu vou proteger Hage!" Lanço o Punho da Fênix Destruidora.
```

G12 é a técnica; 1 é o inimigo numerado como **Alvo 1**; `nao-letal` é a intenção. O sistema calcula acerto, reações, dano, mana e recarga. A descrição não adiciona efeitos. Escolha apenas uma ação principal no turno. G12 tem recarga de duas rodadas: não pode ser repetida em toda rodada.

## 6. Fale e encene

Para uma fala ou descrição sem executar uma ação de combate:

```text
/cena Trevor firma os pés e diz: "Minha origem não decide até onde eu posso chegar. Eu não vou abandonar esta aldeia!"
```

Você também pode incluir a fala dentro de `/usar`, como nos exemplos anteriores. `/cena` não causa dano, não gasta a ação principal e não encerra seu turno. A narração não concede cura, escudo ou vantagens por descrição.

Texto livre pode ser interpretado como intenção narrativa. Quando o sistema propuser uma ação e pedir confirmação, use exatamente o comando de confirmação apresentado. Para executar sem ambiguidade, prefira os comandos explícitos.

## 7. Movimento e defesa

Para se mover à posição absoluta 4 metros:

```text
/mover 4
```

O destino não é a quantidade de metros que deseja andar. Respeite alcance e movimento disponível; o sistema valida o deslocamento. Você pode usar seu movimento antes ou depois da ação, dentro das regras do turno.

Para usar a ação principal defendendo:

```text
/acao defender
```

Defender gasta sua ação; apenas enviar `/fim` não ativa defesa automaticamente.

## 8. Encerre seu turno

Após resolver a ação e o movimento desejados, envie sozinho:

```text
/fim
```

O sistema passa a vez e conduz os inimigos quando necessário. Leia a próxima indicação de rodada e jogador. **`fim` sem a barra não é o comando de encerrar.**

## 9. Quando o inimigo atacar

Se o sistema indicar uma reação pendente contra você, responda com uma opção disponível:

```text
/reagir esquiva
```

```text
/reagir barreira
```

```text
/reagir aceitar
```

Escolha apenas uma. Esquiva e barreira exigem recursos; a reação pode falhar ou estar indisponível. Aguarde a resolução antes de enviar novas ações. Não use `/fim` para resolver uma reação pendente.

## 10. Como saber se acabou?

Aguarde a confirmação de **Encontro encerrado: vitória**, derrota ou outro desfecho registrado. Uma descrição como “o inimigo está quase caindo” não encerra o combate. Se o alvo tem HP positivo, ainda pode estar ativo. Consulte `/status`.

Na vitória, o sistema registra os resultados e recompensas conforme a missão e a participação. Não é necessário declarar que ganhou, repetir ataques ou conceder tesouros por conta própria.

## Exemplo de sequência

1. Um jogador usa `/quests` e `/selecionar 1`; os demais confirmam com `/entrar E001`, usando o código recebido.
2. O administrador envia `/iniciar` quando o grupo for o primeiro da fila e o canal estiver livre.
3. Todos consultam a vez anunciada ou usam `/status`.
4. Quem está na vez escolhe uma ação, por exemplo `/usar G02 1 nao-letal "Não passará!"`.
5. Após a resolução, esse jogador envia `/fim` sozinho.
6. Se for solicitada uma reação, o alvo indicado envia `/reagir opção`.
7. A sequência se repete até o desfecho confirmado.

## Como ler a nova mensagem de turno

**Cena:** um parágrafo curto descreve o que foi confirmado.

**Resultado:** o registro informa acerto, erro, dano ou outro efeito calculado.

**Rodada e vez:** o quadro identifica quem deve agir, HP/mana e se ação/movimento estão livres.

**Próximo:** instrução objetiva: agir, encerrar o turno ou responder à reação. Os detalhes permanecem em `/status`.
