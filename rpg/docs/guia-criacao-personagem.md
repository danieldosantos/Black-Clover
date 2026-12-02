# Guia rápido de criação do personagem

Exemplo completo: Akira, masculino, magia de Fogo. Envie cada bloco de comando como uma mensagem separada. Substitua nome e história pelos seus. Use o mesmo WhatsApp em todos os grupos: ele identifica o dono da ficha.

## 1. Crie sua ficha

No grupo **Clover — Fichas e Esquadrões**:

```text
/criar Akira | masculino | Fogo | P I M
```

Os campos são nome, sexo, elemento e três atributos diferentes. P I M significa Poder mágico, Inteligência e Mana: cada um começa em 1; os demais, em 0. Também existem Força (F), Destreza (D) e Vigor (V).

Akira começa no nível 1, com 750 HP, 950 mana e zero ouro. É Aprendiz, estágio mágico 9, sem cargo, esquadrão ou condição arcana. Grimório e manifestação são sorteados: neste exemplo, considere três folhas. Não é uma escolha do jogador. Repetir `/criar` não refaz o sorteio.

Para sortear o atributo mágico entre as outras opções, omita somente Fogo: `/criar Akira | masculino | P I M`.

## 2. Conte sua história

No mesmo grupo, registre origem, personalidade, objetivo e um conflito pessoal. Exemplo de uma mensagem completa:

```text
/historia Sou Akira, filho de um ferreiro e de uma agricultora de uma aldeia da Região Abandonada do Reino de Clover. Aprendi a alimentar a fornalha de meu pai com pequenas chamas. Quando saqueadores atacaram nossa aldeia, perdi o controle da magia tentando proteger minha irmã e incendiei parte da oficina. Sou leal, determinado e teimoso; ajo por impulso diante de injustiças e escondo o medo de ferir quem quero proteger. Quero dominar minhas chamas, reconstruir a oficina e me tornar um cavaleiro mágico que defenda as aldeias esquecidas pelo reino.
```

Sua história oferece vínculos e motivações para a aventura. Não concede itens, cargos, contratos, atributos ou poderes adicionais. Use acontecimentos compatíveis com um personagem iniciante.

## 3. Escolha sua especialização

No grupo **Clover — Páginas do Grimório**, consulte:

```text
/especializacoes
```

| Especialização | Três movimentos iniciais |
|---|---|
| Destruição | G01 Pulso, G02 Rajada, G12 Impacto |
| Proteção | G01 Pulso, G03 Escudo, G13 Guarda Aliada |
| Controle | G01 Pulso, G14 Contenção, G15 Repulsão |
| Mobilidade | G01 Pulso, G16 Passo Ágil, G17 Véu Evasivo |
| Recuperação | G01 Pulso, G18 Recomposição, G19 Amparo |

Para seguir o exemplo ofensivo de Akira:

```text
/especializar destruicao
```

A escolha é permanente e deve acontecer antes de participar de aventuras ou masmorras. O elemento dá o tema; a especialização define os movimentos. Cura exige Recuperação como especialização principal. Você recebe somente os três movimentos da escola escolhida.

## 4. Batize suas magias

Ainda em **Páginas do Grimório**, consulte os efeitos antes de escolher nomes:

```text
/grimorio
```

```text
/tecnica G12
```

Agora envie cada batismo separadamente:

```text
/batizar G01 | Centelha da Fornalha
```

```text
/batizar G02 | Rugido das Chamas
```

```text
/batizar G12 | Punho do Ferreiro
```

Os nomes podem ter de 2 a 60 caracteres. Eles personalizam a aparência narrativa sem mudar custo, dano, alcance, alvo ou recarga. Só é possível batizar técnicas aprendidas, fora de encontros e inscrições. Se escolheu outra especialização, use os IDs dela.

## 5. Solicite seu esquadrão

Volte para **Clover — Fichas e Esquadrões** e consulte os nomes e identificadores:

```text
/esquadroes
```

Para solicitar o Touro Negro:

```text
/esquadrao touros-negros
```

Essa mensagem registra um pedido; o ingresso depende da aprovação administrativa. Confira o vínculo e a situação do pedido com:

```text
/esquadrao
```

O jogador não usa o comando administrativo de aprovação. Escolher um esquadrão não concede cargo de capitão ou vice.

## 6. Confira e comece sua jornada

No grupo de Fichas, use `/ficha` e `/carreira`. No grupo do Grimório, use `/grimorio`. Confira: nome, sexo, magia, história registrada, especialização, três movimentos nomeados e ingresso aprovado no esquadrão.

Na aventura, respeite as instruções do mestre e sua vez de agir. Exemplo de uso do movimento aprendido contra o inimigo 1: `/usar G12 1 nao-letal`. O nome personalizado não altera as regras do golpe.

Nos níveis 5, 10, 20, 35, 50, 65, 80 e 100, escolha uma nova técnica: `/aprender` lista as opções e `/aprender ID` confirma. Elas não são concedidas todas automaticamente.
