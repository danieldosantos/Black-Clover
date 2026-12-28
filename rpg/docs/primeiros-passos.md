# Primeiros passos — da ficha ao primeiro turno

> Trajes, Vigor, resistências e fichas das criaturas: [Combate no estilo D&D 5e](combate-5e.md).

Use o mesmo WhatsApp em todos os grupos: ele identifica o dono da ficha. Envie **um comando por mensagem**. Exemplos com nomes e IDs devem ser adaptados ao seu personagem.

O manual completo está organizado por assunto e possui catálogos dos 104 atributos, 91 técnicas, 43 itens, 39 criaturas e 87 NPCs. Durante o jogo, /afinidade mostra a sua passiva e a sua ativa; /magia Nome mostra as de outro atributo; /tecnica ID consulta um movimento aprendido.

Ficar com mana zero não causa inconsciência ou retirada automática. Durante o combate, você pode continuar com ataques físicos, defesa e movimento, ou usar poção de mana quando o modo permitir. Magias continuam exigindo seu custo.

Para abrir um menu de consultas com botões no grupo, envie `/menu`. A disponibilidade depende do cliente WhatsApp; todos os comandos `/` continuam disponíveis como alternativa.

## 1. Crie a ficha em 🍀 Clover — Fichas e Esquadrões

Todos começam no nível 1. Escolha nome, sexo (`masculino` ou `feminino`), magia elemental e três atributos diferentes.

| Letra | Atributo | Ajuda em |
|---|---|---|
| F | Força | Ataque físico |
| D | Destreza | Defesa física, iniciativa e movimento |
| V | Vigor | +10% de HP máximo por ponto |
| P | Poder | Ataque mágico e proteções |
| I | Inteligência | Defesa e reação mágica |
| M | Mana | Reserva de mana |

Os três escolhidos começam em 1; os outros, em 0. Exemplo de mago de Fogo:

```text
/criar Akira | masculino | Fogo | P I M
```

Também aceita feminino, por exemplo `/criar Yuna | feminino | Água | P I M`. Para sortear uma das outras 72 magias, omita o elemento: `/criar Akira | masculino | P I M`.

`/elementos` lista as 18 opções escolhíveis. Grimório sempre aleatório: 3 folhas 97,99%, 4 folhas 2%, 5 folhas 0,01%. Repetir `/criar` não refaz o sorteio. Folhas raras não concedem poderes automáticos. Consulte `/ficha` e `/magia` depois de criar. Fichas antigas sem sexo usam `/sexo masculino` ou `/sexo feminino` uma única vez, quando disponíveis.

## 2. Conte sua história no mesmo grupo

Recomendamos registrar origem, personalidade e objetivo, em 20 a 1.500 caracteres:

```text
/historia Vim de uma aldeia da fronteira. Sou leal e teimoso, temo perder o controle das chamas e quero proteger minha família.
```

História dá contexto à narração; não concede itens, cargos ou poderes. Veja um exemplo mais completo no [guia de criação](guia-criacao-personagem.md).

---

## 3. Escolha em 📜 Clover — Páginas do Grimório

```text
/especializacoes
```

| Escolha | Três movimentos iniciais |
|---|---|
| destruicao | G01 Pulso, G02 Rajada, G12 Impacto |
| protecao | G01 Pulso, G03 Escudo, G13 Guarda Aliada |
| controle | G01 Pulso, G14 Contenção, G15 Repulsão |
| mobilidade | G01 Pulso, G16 Passo Ágil, G17 Véu Evasivo |
| recuperacao | G01 Pulso, G18 Recomposição, G19 Amparo |

Escolha uma escola. Exemplo: `/especializar destruicao`. A escolha é permanente e necessária antes de novas aventuras e inscrições quando as especializações estão habilitadas. Cura de grimório exige Recuperação principal. O atributo dá o tema; a escola define as técnicas.

## 4. Consulte e batize as técnicas aprendidas

Para Destruição, envie cada linha separadamente:

```text
/grimorio
/tecnica G12
/batizar G01 | Faísca Carmesim
/batizar G02 | Rajada do Leão Flamejante
/batizar G12 | Impacto do Sol Rubro
/grimorio
```

Use os IDs da sua escola. O batismo é recomendado para dar identidade: nomes de 2 a 60 caracteres, sem mudar custo ou efeito. Escolhas e batismos são feitos fora de encontros e inscrições. `/grimorio` confirma os nomes registrados.

## 5. Solicite o esquadrão em Fichas e Esquadrões

```text
/esquadroes
/esquadrao touros-negros
/esquadrao
```

O Touro Negro é um exemplo: use o identificador escolhido. Aguarde o administrador aprovar. Um pedido pendente não é ingresso aprovado e não precisa ser reenviado. Quests de esquadrão exigem o vínculo aprovado.

## 6. Entre na primeira quest em ⚔️ Aventuras e Quests

```text
/quests
/quest Q01
/entrar
```

Consulte os requisitos antes de entrar. `/quest Q01` só mostra o contrato; `/entrar` confirma na formação. O administrador usa `/iniciar-quest Q01` para iniciar a quest e gerar o encontro. Não há outro comando obrigatório para começar esse combate. `/start` em Aventuras mostra ajuda; a inscrição com `/start` é exclusiva dos portais de Masmorras.

## 7. Faça seu primeiro turno no próprio grupo do encontro

`/status` informa rodada, iniciativa, vez, posições e recursos. Espere sua vez. Você pode consultar `/grimorio` e `/tecnica G12` aqui mesmo.

Na sua vez, para uma técnica ofensiva aprendida de Destruição:

```text
/usar G12 1
```

`1` é o alvo mostrado em `/status`. Use uma ação principal, movimento opcional com `/mover posição`, e encerre com `/fim` enviado sozinho. Mana, alcance e recarga são verificados; errar não devolve os recursos gastos.

Falas e interpretação: `/cena Minha chama não vai se apagar!` não executa um ataque. Se houver reação pendente contra você, responda somente com uma opção oferecida: `/reagir esquiva` (também aceita `esquivar`), `/reagir barreira` ou `/reagir aceitar`.

## Depois: evolução, treinos e outras atividades

- `/perfil` ou `/nivel`: valores atuais e requisitos restantes de nível, patente, estágio mágico e condição arcana. Arcano não tem uma sequência de níveis própria.
- `/aprender`: escolhas nos níveis 5, 10, 20, 35, 50, 65, 80 e 100. Não se recebe todas as técnicas automaticamente. Desde o marco 35, até duas escolhas podem ser de uma única escola secundária, sem cura.
- Treino em Fichas: `/treinar P descrição de pelo menos 40 caracteres` inicia uma hora e só concede 1 XP de treino ao concluir. Até dois inícios por dia, sequenciais. `/treino` acompanha. Durante o treino, apenas `/treino`, `/perfil`, `/nivel` e `/ficha` em Fichas ficam disponíveis ao jogador.
- Mercado: `/loja`, `/item ID`, `/comprar ID 1`. Equipar e desequipar são feitos em Fichas, fora de atividades.
- Masmorras: aguarde portal aberto e envie `/start` em até cinco minutos. Consulte `/masmorra` e siga a exploração antes de combater.
- Festivais em Aventuras: `/eventos`, `/evento ID`, `/participar-evento ID apoio`, quando elegível. Aguarde o início pelo administrador.
- Arena: `/desafiar Nome`; o adversário aceita em cinco minutos. Taxa de 25 ouros do desafiante no aceite. Não há morte, mas zero HP pode causar internação de 24–48h.

Para a próxima etapa, use `/passos`; para comandos do grupo, `/ajuda`; para destinos, `/canais`; para limites, `/regras`. Esses comandos não substituem requisitos de participação, turno ou bloqueios. Enquanto internado, os comandos são ignorados em todos os grupos. [Enfermaria](grupos/enfermaria.md).

## Missões sem combate

Os contratos O01, O02 e O03 usam proteção, investigação e resgate. Consulte [o guia de objetivos](objetivos-missao.md). Neles, `/objetivo` mostra a vez e os comandos; cada ação encerra automaticamente a vez.

## Pessoas que lembram dos seus feitos

Em Aventuras ou Masmorras, consulte `/npcs`, `/npc N01` e `/dialogar N01`. As quests O01–O03 alteram a confiança de NPCs recorrentes. Compromissos usam `/prometer N01 | Texto` durante a cena; só a administração confirma o cumprimento. [Leia sobre NPCs e consequências](npcs-consequencias.md).

## Seu arco pessoal

Consulte `/despertar` em Fichas e Esquadrões. Nos níveis 30, 60 e 90, os agentes analisam ações e cenas de quests e masmorras concluídas para criar uma batalha exclusiva contra um rival ligado à sua história. Use `/despertar missao` para consultá-la e `/iniciar-despertar` em **Clover - Desperta** quando estiver livre. A vitória completa libera uma escolha de bônus daquela etapa. [Guia dos despertares pessoais](despertares-pessoais.md).

## Afinidade do atributo

Cada atributo tem uma passiva, sempre ligada, e uma ativa. `/afinidade` explica as suas. Em combate, `/afinidade usar 1` usa a ativa no inimigo 1: custa mana e a ação principal, e volta depois de 4 rodadas. Variantes herdam o atributo-base; o grimório mantém suas três técnicas iniciais. [Guia e catálogo](afinidades.md).

## Combinar magia com um aliado

`/combinacoes` mostra as receitas. Na sua vez: `/combinar C00 a2 1`, depois `/fim`. O parceiro aceita na vez dele com `/aceitar-combinacao ID`. São duas ações e 100 mana de cada um, com risco de interrupção. [Guia de magias combinadas](magias-combinadas.md).
