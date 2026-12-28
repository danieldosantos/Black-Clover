# Black Clover RPG — Livro do Jogador

Edição de 27/12/2026. Regras e orientações para jogadores.

# Capítulo 01 — Comece por aqui

O que o sistema entrega e como começar a jogar.

## Como usar este manual
Consulte o [mundo de Clover](mundo-clover.md) e os [arcos da campanha](arcos-campanha.md).

Leia Criação, Grimório e Combate para jogar sua primeira sessão. Use o índice lateral ou o sumário clicável para consultar um assunto. Os catálogos completos ficam no final: atributos, técnicas, equipamentos, criaturas, elenco oficial e todos os comandos por canal.

Este manual descreve as adaptações executáveis da campanha pelo WhatsApp. A IA narra resultados confirmados; o motor valida turnos, rolagens, recursos e recompensas. Nome de magia, folhas raras e descrição de cena não concedem poderes adicionais aos explicitamente registrados.

## O que você encontra hoje

| Área | Entrega do projeto |
|---|---|
| Personagem | Criação, grimório, cinco especializações, treino, níveis, patentes e cargos. |
| Magias | 104 atributos: 90 jogáveis e 14 referências; cada um com uma passiva e uma ativa próprias. |
| Técnicas | 91 técnicas especializadas; aparência e nome personalizados sem alterar seus custos. |
| Combate | Iniciativa, ação principal, movimento, reações, condições e poções como ação bônus em Aventuras e Masmorras. |
| Jornadas | Quests, exploração de masmorras, objetivos de missão, Arena e despertares pessoais. |
| Mundo | 251 perfis de criaturas e 87 personagens oficiais com disponibilidade registrada. |
| Reino | Nove esquadrões, festivais, relações, casamento, comércio e economia auditável. |

## Três regras para evitar confusão
1. Um turno é a vez de um participante; uma rodada percorre a iniciativa.
2. Nível, patente, cargo, estágio e reconhecimento arcano são progressos diferentes.
3. O atributo mágico dá uma passiva, sempre ligada, e uma ativa, usada com /afinidade; as técnicas vêm da especialização.

## Guia rápido de criação
Envie cada comando em uma mensagem no grupo indicado:

```text
/criar Akira | masculino | Fogo | P I M
/historia Sou Akira, um aprendiz de Hage que deseja proteger sua aldeia e aprender a controlar as chamas.
/especializar destruicao
/grimorio
/batizar G02 | Centelha da Fornalha
/esquadrao touros-negros
```

Criação e pedido de esquadrão ficam em Fichas; especialização e grimório também podem ser consultados no grupo próprio. Aguarde a aprovação do ingresso. Depois, use /selecionar ID em Aventuras e /iniciar quando sua expedição chegar ao início da fila. /passos e /canais ajudam a encontrar o próximo comando.

## Convenções
P significa Poder. Treinamento é o bônus derivado do nível. Distâncias são em metros; horários seguem São Paulo. Exemplos de nomes e alvos devem ser adaptados à sua ficha. Envie um comando por mensagem. Personagens de referência não ocupam cargos dos jogadores.

# Capítulo 02 — Criação do personagem

Ficha, escolhas iniciais e sorteios definitivos.

## 1. Informe nome e sexo
Use seu próprio WhatsApp no grupo **Fichas e Esquadrões**. A identidade reconhecida pelo sistema vincula o personagem à sua conta. Não crie fichas para outros participantes usando seu número.

O nome aceita de 2 a 60 caracteres. Cada identidade mantém um personagem; repetir o comando não troca a ficha nem refaz o sorteio.

O sexo é obrigatório: informe **masculino** ou **feminino** depois do nome, separado por barras verticais. Não altera atributos ou sorteios. Exemplo feminino: `/criar Yuna | feminino | Água | P I M`. Sem magia escolhida: `/criar Yuna | feminino | P I M`.

Fichas antigas usam `/sexo masculino` ou `/sexo feminino` uma única vez no grupo de fichas, fora de encontros e inscrições, sem perder progresso ou refazer sorteios.

## 2. Distribua os atributos
Escolha três atributos diferentes. Cada escolhido começa em 1; os demais começam em 0. Todos podem chegar ao máximo de 5 por treinamento.

| Atributo | O que influencia |
|---|---|
| F — Força | Acerto e dano físico. |
| D — Destreza | Defesa física conforme o traje, iniciativa, movimento e Av físico. |
| V — Vigor | +10% de HP máximo por ponto e resistências; não aumenta a defesa. |
| P — Poder | Acerto e dano mágico; potência das proteções. |
| I — Inteligência | Defesa mágica conforme o traje, desempate da iniciativa e Av mágico. |
| M — Mana | Aumenta a reserva máxima de mana. |

**P significa Poder neste livro.** O bônus de treinamento por nível é outro valor; não some um segundo bônus de proficiência.

## 3. Escolha ou sorteie a magia
Para escolher uma elemental e os atributos P, I e M:

```text
/criar Akira | masculino | Fogo | P I M
```

Para sortear o atributo mágico entre as outras opções:

```text
/criar Akira | masculino | P I M
```

As elementais disponíveis para escolha são: Fogo, Água, Vento, Terra, Gelo, Raio, Névoa, Fumaça, Areia, Pedra, Cristal, Plantas, Árvore, Espinheiros, Fungos, Neve, Cinzas, Lama. O formato sem magia exclui essas dezoito opções do sorteio e usa as outras 72 do catálogo.

A base temática combina 90 atributos, 12 manifestações e 10 estilos: **10.800 combinações**, das quais 8.640 participam do sorteio sem escolha elemental. Não são 10.800 efeitos diferentes ou atributos oficiais. Manifestação e estilo mudam a aparência, não as regras do combate.

## 4. Receba o grimório
| Folhas | Chance |
|---|---|
| 3 folhas | 97,99% |
| 4 folhas | 2% |
| 5 folhas | 0,01% |

O sorteio das folhas é independente da escolha da magia. Quatro folhas concedem eficiência e uma intervenção de sorte; cinco folhas concedem potência e Transgressão nos novos combates. Consulte o capítulo de grimórios raros. Nenhuma folha concede demônio, pacto ou Antimagia automaticamente.

> **O sorteio é definitivo para aquela ficha.** Trocar o texto, repetir `/criar` ou redistribuir atributos não muda magia ou folhas. Exclusão de personagem é uma operação administrativa separada, descrita no apêndice.

## 5. Confira os valores iniciais
Você começa no **nível 1**, com 750 HP, mana máxima de **850 + 100 × M**, zero ouro. Escolha /especializar para receber seus três movimentos iniciais do grimório. Consulte a ficha:

```text
/ficha
/magia
/grimorio
```

## Três sugestões de distribuição
| Estilo | Escolha | Ponto forte |
|---|---|---|
| Físico | F D V | Golpe físico, mobilidade e redução de dano. |
| Mágico | P I M | Acerto mágico, defesa mágica e mana. |
| Híbrido | D P I | Duas defesas e acerto mágico. |

Não são classes obrigatórias. Um personagem P I M começa com 950 mana; F D V e D P I começam com 850. Escolha considerando também as reações e o estilo de seus aliados.

## História e uma correção inicial
Use `/historia` seguido de 20 a 1.500 caracteres. A história inspira a narração, sem conceder poderes por texto.

`/redistribuir P I M` permite uma alteração inicial se você ainda estiver no nível 1, sem vitórias, treinos ou XP de atributo, com os três pontos iniciais intactos, HP e mana completos e fora de encontro. Preserva nome, magia, grimório e progresso restante. Só pode ser usada uma vez.

## Exemplo de ficha inicial
Akira escolhe Fogo e P I M. Sem equipamento, começa com Força 0, Destreza 0, Vigor 0, Poder 1, Inteligência 1 e Mana 1. O treinamento de nível 1 é +2.

Seu HP é 750 e a mana é 950. O ataque físico soma +2; o mágico, +3. Com o traje médio, defesa física 12 e mágica 11. O golpe comum causa 150 físico ou 300 mágico antes das reduções; os básicos causam 75 e 150.

Ao escolher Destruição, Akira recebe G01 Pulso (25 mana), G02 Rajada de Pressão (100) e G12 Impacto Concentrado (125). O Impacto causa 375 de dano bruto nesse exemplo e tem recarga de duas rodadas. Ele não recebe cura nem Escudo por essa escolha; outras especializações têm repertórios próprios.

O exemplo não promete uma quantidade de folhas: o resultado da cerimônia permanece aleatório. Folhas raras não mudam os atributos nem os máximos iniciais; suas vantagens de custo e potência são aplicadas às técnicas conforme o capítulo de grimórios raros. Equipamentos e avanços posteriores podem modificar a ficha conforme as regras.

## Foto do personagem
Em Fichas e Esquadrões, envie uma imagem com a legenda /foto. São aceitos JPG, PNG e WebP de até 2 MB, com limite de cinco envios por dia. A foto só aparece depois de aprovada pelo organizador. /foto remover apaga a imagem.

A foto pode acompanhar momentos do jogo, como críticos, vitórias, o /perfil e a subida de patente, conforme a configuração da campanha.

## Alinhamento
/alinhamento mostra a tendência do seu personagem em dois eixos: ordem e moral. Ela é formada pelas escolhas registradas em jogo, e não por uma opção marcada na ficha. Enquanto houver poucos registros, aparece como em formação.

# Capítulo 03 — Grimório e especializações

Escolher, aprender, consultar e batizar técnicas.

## Elemento e especialização
O elemento determina a aparência da magia; a especialização determina suas técnicas. Nem todo mago cura ou recebe os mesmos ataques. Técnicas, especializações e números são adaptações da campanha.

Após criar a ficha, em Fichas ou Páginas do Grimório:

```text
/especializacoes
/especializar destruicao
/grimorio
```

| Especialização | Três técnicas iniciais |
|---|---|
| Destruição | G01, G02, G12 |
| Proteção | G01, G03, G13 |
| Controle | G01, G14, G15 |
| Mobilidade | G01, G16, G17 |
| Recuperação | G01, G18, G19 |

As técnicas iniciais agora têm funções táticas explícitas. Destruição começa com ataque econômico, pressão e dano concentrado; Proteção, com ataque econômico, escudo persistente e guarda; Controle, com contenção e interrupção; Mobilidade, com arrancada e passo protegido; Recuperação, com cura e amparo preventivo. A escola principal não muda o atributo, a magia ou o grimório.

## Escolha a evolução
Nos níveis 5, 10, 20, 35, 50, 65, 80 e 100, você escolhe uma técnica para aquele marco. Não recebe todas automaticamente. Cada escola oferece duas opções por marco:

```text
/aprender
/tecnica G20
/aprender G20
```

G20 é uma opção de Destruição do marco 5. Não é universal. A escolha não custa ouro ou XP; consome a opção daquele marco, permanente, salvo a revisão única dos espaços afetados pela reformulação. Três iniciais mais oito escolhas dão no máximo onze técnicas. Marcos antigos não compram técnicas de marcos futuros.

A partir do marco 35, até duas escolhas podem ser de uma única especialização secundária. Cada uma substitui uma escolha principal. Cura exige Recuperação como especialização principal e não pode ser obtida como secundária. Os ataques comuns por /acao, poções e vínculos espirituais continuam com suas regras próprias.

## Consulte e batize
Use /grimorio para ver somente as técnicas aprendidas. /tecnica ID consulta efeito, nível, mana, alcance e recarga; uma referência não concede aprendizado. Só técnicas aprendidas podem ser usadas ou batizadas.

```text
/batizar G12 | Impacto Flamejante
/usar G12 1
```

O exemplo exige Destruição e a técnica G12. O nome tem 2 a 60 caracteres e muda somente a aparência narrativa. O comando continua usando o ID. Escolhas e batismo são feitos fora de encontros e inscrições.

## Função tática, ação e movimento
A versão tática usa efeitos diferentes por marco. Destruição rompe escudos e explora janelas; Proteção intercepta e sustenta aliados; Controle afeta preparação, movimento, precisão e alcance, mantendo o direito de agir; Mobilidade permite investidas, extração e reposicionamento; Recuperação trata ferimentos e condições sem reviver ou antecipar alta clínica.

Cada técnica informa **ação principal** ou **movimento**. Arrancada e outras técnicas de movimento consomem o único movimento do turno e preservam a ação: você pode atacar depois, mas não mover de novo. Investidas e retiradas com ataque usam a ação e exigem o movimento livre. Uma técnica nunca cria outra ação principal. Destinos usam coordenadas absolutas entre -30 e 30 m. Extração respeita a distância máxima da técnica. Troca e passagem assistida exigem outro aliado; seis funções exclusivas de equipe não são usadas na Arena 1×1.

Escudos e guardas táticos têm prazo em rodadas e cargas de impacto: não desaparecem só porque chegou a vez do aliado. Escudos não se somam; um mais fraco não renova um mais forte. Guarda e defender usam a maior redução, sem multiplicar uma pela outra. Interceptação exige protetor consciente a até 12 m, divide dano e não encadeia outras interceptações; o dano encaminhado é não letal. Âncora bloqueia deslocamentos forçados por um número limitado de usos. Zonas só afetam quem está dentro do raio e são deixadas na sala anterior da masmorra.

Efeitos hostis indicam resistência e imunidade de três rodadas ao mesmo efeito. Contenção impede movimento, não ataque. Interrupção elimina uma preparação anunciada, sem retirar o turno inteiro. Empurrar ou puxar não cria dano de colisão. Alcance limitado obriga o mago a aproximar; sair de uma zona encerra sua penalidade. Vulnerabilidade e pressão coordenada valem para um número de tentativas, inclusive quando há erro.

## Exemplos de decisão no campo
Com D=1 e sem penalidades, seu movimento normal é 8 m. `/usar G16 12` permite sair de 0 para 12: Arrancada Mágica adiciona 6 m ao limite normal, gasta movimento e 50 mana e preserva a ação principal. Depois, você pode atacar um alvo ao alcance, mas não usar `/mover` novamente. `/usar G17 8` usa o limite normal de 8 m e concede proteção de acerto; o zero no bônus de deslocamento não significa ficar parado.

Para proteger outro participante, consulte a posição e o identificador dele em `/status`. `a2` identifica um aliado, `1` identifica um inimigo e `eu` indica o próprio conjurador. `/usar G73 a2:8` leva o aliado à coordenada 8 conforme os limites de Passagem Assistida. Técnicas com alvo `grupo` respeitam o máximo de participantes e o raio do cartão; não afetam automaticamente todos na campanha. Cada exemplo exige aprender a técnica e cumprir os requisitos do turno.

Uma interrupção é útil contra um golpe que o inimigo anunciou para o próximo turno. Uma extração pode retirar um aliado do alcance corpo a corpo. Uma zona de lentidão só prejudica quem permanece nela. Escolha conforme posição, ordem de iniciativa e preparação visíveis em `/status`, em vez de considerar apenas o dano.

## Recuperação e limites
Cura, regeneração e resposta vital são exclusivas de Recuperação principal e compartilham o limite por conjurador: uma recuperação até NV34, duas no NV35–79 e três a partir do NV80. Uma técnica de grupo consome uma utilização, não uma por alvo. Regeneração consome o limite na preparação; seus pulsos não o consomem novamente. Resposta vital só cura quem sobrevive consciente ao dano. Alvo com mana zero pode receber tratamento, mas morto ou internado não. Não há ressurreição, cura fora do combate ou redução de internação.

Transfusão de Mana e Reposição Assistida exigem outro aliado. O conjurador gasta mais mana do que o aliado recebe, cada técnica tem uma utilização por expedição e a reserva máxima é respeitada. Não geram mana gratuita para a equipe.

As recargas táticas são individuais por ID. O limite de recuperação é compartilhado entre as técnicas de tratamento do conjurador. A utilização das supremas é contada por técnica, por expedição. Esses gastos continuam entre salas de masmorra. Ataques pagam mana e recarga mesmo ao errar. Consulte cada cartão para as condições de dano adicional e as resistências.

## Revisão das escolhas antigas
Os IDs, os marcos e os nomes batizados foram preservados. Cada marco escolhido antes da reformulação permite uma revisão fora de encontros e inscrições:

```text
/rever-tecnica 35 G74
```

A nova técnica precisa ser do mesmo marco e respeitar a especialização principal, as duas escolhas secundárias e a exclusividade de Recuperação. Cada espaço antigo pode ser revisto uma única vez. Escolhas novas não geram esse crédito. O nome personalizado antigo continua salvo, mas não transforma o novo efeito. Batalhas já iniciadas mantêm as regras anteriores até terminar; a próxima formação usa o catálogo tático se os participantes já escolheram especialização.

## Como ler uma magia do grimório
Cada ficha informa especialização e marco de aprendizado, função, tempo de conjuração, alcance, alvos, custo de mana, recarga, conjuração, duração, efeito, limites, evolução e comando de uso. O marco é o nível do personagem necessário para escolher a técnica; não representa um círculo de magia separado.

Conjuração descreve a canalização da magia do personagem. Palavras, gestos e aparência elemental podem compor a cena, mas não acrescentam testes, imunidades ou exigências mecânicas. Não existem componentes materiais consumíveis nem uma regra adicional de concentração para essas técnicas. O alcance usa o mapa do combate; em movimento, um bônus de metros se soma ao deslocamento normal.

Uma magia pode resolver dano imediatamente e deixar uma condição por rodadas. Nesses casos, cada parcela informa sua resistência, prazo ou número de impactos no efeito. A duração não pode ser ampliada por descrição narrativa. Evolução segue as fórmulas indicadas e as escolhas dos marcos; gastar mana extra não aumenta o efeito livremente.

## Catálogo tático completo

Consulte o catálogo completo de técnicas no apêndice B.

## Transição das fichas antigas
Fora de encontro e inscrição, uma ficha antiga passa a pedir /especializar, preservando nível, recursos, ouro, magia, folhas, atributos, inventário e espírito. Escolhas dos marcos alcançados ficam disponíveis. Nomes antigos são arquivados e os compatíveis podem ser reaproveitados; as técnicas seguem os novos efeitos e custos.

Encontros/inscrições já ativos preservam o repertório legado até terminar. A tabela abaixo identifica os IDs anteriores; não é uma lista de desbloqueios atuais:

| ID legado | Movimento anterior |
|---|---|
| G01 | Pulso |
| G02 | Rajada |
| G03 | Escudo |
| G04 | Recomposição |
| G05 | Passo |
| G06 | Lança de Fogo |
| G07 | Leque de Chamas |
| G08 | Bastião de Pedra Quebrar |
| G09 | Cura Quente |
| G10 | Tempestade de Fogo |
| G11 | Canto do Sol |
| G12 | Impacto |
| G13 | Guarda Aliada |
| G14 | Contenção |
| G15 | Repulsão |
| G16 | Passo Ágil |
| G17 | Véu Evasivo |
| G18 | Recomposição |
| G19 | Amparo |
| G20 | Lança 5 |
| G21 | Leque 5 |
| G22 | Lança 10 |
| G23 | Leque 10 |
| G24 | Lança 20 |
| G25 | Leque 20 |
| G26 | Lança 35 |
| G27 | Leque 35 |
| G28 | Lança 50 |
| G29 | Leque 50 |
| G30 | Lança 65 |
| G31 | Leque 65 |
| G32 | Lança 80 |
| G33 | Leque 80 |
| G34 | Lança 100 |
| G35 | Leque 100 |
| G36 | Muralha 5 |
| G37 | Baluarte 5 |
| G38 | Muralha 10 |
| G39 | Baluarte 10 |
| G40 | Muralha 20 |
| G41 | Baluarte 20 |
| G42 | Muralha 35 |
| G43 | Baluarte 35 |
| G44 | Muralha 50 |
| G45 | Baluarte 50 |
| G46 | Muralha 65 |
| G47 | Baluarte 65 |
| G48 | Muralha 80 |
| G49 | Baluarte 80 |
| G50 | Muralha 100 |
| G51 | Baluarte 100 |
| G52 | Prisão 5 |
| G53 | Onda Repulsora 5 |
| G54 | Prisão 10 |
| G55 | Onda Repulsora 10 |
| G56 | Prisão 20 |
| G57 | Onda Repulsora 20 |
| G58 | Prisão 35 |
| G59 | Onda Repulsora 35 |
| G60 | Prisão 50 |
| G61 | Onda Repulsora 50 |
| G62 | Prisão 65 |
| G63 | Onda Repulsora 65 |
| G64 | Prisão 80 |
| G65 | Onda Repulsora 80 |
| G66 | Prisão 100 |
| G67 | Onda Repulsora 100 |
| G68 | Passo 5 |
| G69 | Miragem 5 |
| G70 | Passo 10 |
| G71 | Miragem 10 |
| G72 | Passo 20 |
| G73 | Miragem 20 |
| G74 | Passo 35 |
| G75 | Miragem 35 |
| G76 | Passo 50 |
| G77 | Miragem 50 |
| G78 | Passo 65 |
| G79 | Miragem 65 |
| G80 | Passo 80 |
| G81 | Miragem 80 |
| G82 | Passo 100 |
| G83 | Miragem 100 |
| G84 | Resguardo 5 |
| G85 | Restauração 5 |
| G86 | Resguardo 10 |
| G87 | Restauração 10 |
| G88 | Resguardo 20 |
| G89 | Restauração 20 |
| G90 | Restauração 35 |
| G91 | Resguardo 35 |
| G92 | Restauração 50 |
| G93 | Resguardo 50 |
| G94 | Restauração 65 |
| G95 | Resguardo 65 |
| G96 | Restauração 80 |
| G97 | Resguardo 80 |
| G98 | Restauração 100 |
| G99 | Resguardo 100 |

## Elemento, especialização e fichas v3

O elemento define o tema e os efeitos próprios do atributo. A especialização define o repertório de técnicas. Em fichas novas, Água, Plantas e Luz permitem técnicas de Recuperação de HP. Os demais elementos seguem as opções de Destruição, Proteção, Controle e Mobilidade. Fichas anteriores conservam seu repertório. Consulte /magia e /antimagia.

# Capítulo 04 — Afinidades

A passiva e a ativa de cada atributo mágico.

## Como funciona
- **Passiva:** está sempre ligada. Não pede comando, mana ou ação.
- **Ativa:** você escolhe quando usar. Gasta a ação principal, salvo quando o texto dela diz o contrário, e volta depois de 4 rodadas. Não há mais o limite de uma vez por expedição.
- **Suprema:** no NV90, a ativa ganha uma versão mais forte, com 300 mana, força ×1,5 e mais alvos nas que atingem vários. Uma vez por expedição.

| Seu nível | Custo da ativa |
|---|---|
| NV1 | 60 mana |
| NV30 | 110 mana |
| NV60 | 160 mana |
| NV90 | 220 mana |

É preciso sobrar pelo menos 1 de mana. As duas habilidades melhoram sozinhas nos níveis 30, 60 e 90, sem escolha nem treino.

## Comandos
| Comando | Uso |
|---|---|
| /afinidade | Mostra a sua passiva, a sua ativa, o custo e se ela já voltou. |
| /afinidade usar 1 | Usa a ativa no inimigo 1. |
| /afinidade usar eu | Usa em você uma ativa de apoio; a2 escolhe o aliado 2. |
| /afinidade usar 90 1 | Usa a suprema no inimigo 1. |
| /magia Nome | Mostra a passiva e a ativa de qualquer atributo. |

Papel escolhe a forma: `/afinidade usar lanca 1`, `/afinidade usar escudo eu` ou `/afinidade usar laco 1`. Em `/menu`, as opções aparecem com os alvos válidos da sua vez.

## Acerto, resistência e dano
- "Ataque comum" é o seu melhor dano básico, mágico ou físico. "85% do ataque comum" já parte dele.
- Uma ativa de ataque rola o d20 contra a defesa do alvo. As que atingem vários alvos ou puxam pedem resistência: quem resiste sofre metade.
- Condições como Caído, Contido e Congelado só entram quando o alvo falha na resistência indicada.
- Mover pela ativa não gasta o seu movimento e não provoca ataque de oportunidade.
- Passivas valem para personagens dos jogadores, não para as criaturas.

## Na Arena
A ativa de ataque vira um ataque normal: tem jogada de acerto, e o oponente pode esquivar ou usar barreira. O efeito extra só vale se o golpe entrar. Ativas de apoio usam somente `eu`.

## Atributos restritos
Os 14 atributos restritos seguem bloqueados na criação. Quem os recebe na campanha usa a passiva e a ativa até o nível autorizado pela administração. Subir de nível não aumenta essa autorização.

A passiva e a ativa de cada atributo estão no apêndice A.

# Capítulo 05 — Espíritos e mentoria

Contrato, sintonia, técnicas espirituais e Mergulho.

## Vínculos espirituais na criação
A cerimônia tem **1% de chance quando há uma entidade compatível livre**. O bilhete espiritual é separado da magia e das folhas. Um vínculo nível 1 é contato narrativo: não aumenta dano, mana, atributos ou poder do grimório.

| Entidade | Afinidade | Natureza |
|---|---|---|
| Salamandra | Fogo | Elemental |
| Sylph | Vento | Elemental |
| Undine | Água | Elemental |
| Gnome | Terra | Elemental |
| Leviathan | Água | Ancestral original da campanha |

Há um hospedeiro por entidade na campanha. Água tem 1% no total: se Undine e Leviathan estiverem livres, a escolha entre ambos é uniforme após vencer o bilhete. Mortos mantêm a vaga até liberação administrativa ou exclusão. Outras magias e ausência de vaga não concorrem.

O formato sem magia sorteia entre as outras 72 opções e, portanto, não produz essas quatro afinidades. O formato `/criar Akira | masculino | Fogo | P I M` pode concorrer à Salamandra. Repetir criação ou redistribuir não refaz o bilhete; fichas antigas não recebem sorteio retroativo.

O Boletim do Reino anuncia o personagem e a entidade que o escolheu. O aviso é confirmado junto da ficha; mensagens repetidas não duplicam o vínculo ou anúncio.

## Sincronização e etapas do vínculo
`/espirito` mostra o contrato; `/tecnicas-espirituais` apresenta os efeitos. No grupo de fichas, `/treino-espiritual` exige descrição de 40–1000 caracteres, uma vez por dia e fora de encontros. Concede +1 sincronização. Vitórias elegíveis concedem +2, uma vez por execução, com limite combinado de 5 por dia e máximo 100.

Contratos usados para sincronizar precisam de nível mínimo de pelo menos metade inteira do nível atual, com mínimo 1. Masmorras elegíveis também podem pontuar. O treino não concede XP extra de atributo.

| Contrato | NV / sintonia | Prova nova |
|---|---|---|
| 2 | 25 / 20 | 20+ |
| 3 | 50 / 50 | 40+ |
| 4 | 75 / 80 | 65+ |
| 5 | 100 / 100 | 90+ |

Cada avanço exige validação administrativa e uma execução concluída com participação elegível. Não repita prova dentro da trilha. O nível da prova é o mínimo do contrato; em masmorra, considera-se o nível da ficha salvo no início.

## Técnicas espirituais
Contrato 2 libera E01, que usa uma ação e compartilha a recarga da família com o grimório:

| Espírito | E01 | Mana |
|---|---|---|
| Salamandra | ataque mágico de 125% a até 20 m | 150 |
| Sylph | deslocamento extra de até 8 m, sem voo ou teleporte | 100 |
| Undine | proteção de 200 + 100P em um aliado a até 10 m | 150 |
| Gnome | proteção pessoal de 300 + 100P | 175 |
| Leviathan | ataque mágico de 150% a até 20 m | 200 |

A recarga é 3. Ataques usam d20 contra Defesa Mágica e admitem reação. Undine protege um aliado consciente a até 10 m (`eu` ou `a2`); Terra protege apenas o portador (`eu`). Sylph usa coordenada de destino, como `8`, sem voo, teleporte ou restituição do movimento normal.

Contrato 3 libera **E02**: ataque de 150% do dano mágico comum, 250 mana, alcance 20 m e recarga 4. Intenção não letal. Equipamentos somam depois do multiplicador. Espírito e mago compartilham a ação; não há turno extra.

```text
/usar-espirito E01 1
/usar-espirito E02 1
```

## Mergulho e ressonância final
Contrato 4 e NV75 permitem `/mergulho`: ação principal, 150 mana, uma ativação por encontro. Dura três turnos próprios, incluindo o da ativação; cobra 50 mana no início de cada um dos dois turnos seguintes. No quarto, ou sem recursos para manter, encerra.

Durante Mergulho, E02 usa 175%. Os outros ataques e atributos não recebem bônus automático. Permanecem os limites de ação, alcance, recarga e consciência.

No contrato 5, E02 durante Mergulho chega a 200% contra inimigos classificados como demoníacos pelo administrador. Não mata ou purifica automaticamente. Para os elementais, esta é a adaptação de ressonância sagrada da campanha; para Leviathan, ressonância ancestral. Não afirma que todas essas formas foram demonstradas oficialmente. Arcano continua independente.

## Dríade como mentora
Dríade não entra no sorteio nem ocupa vaga de espírito. Qualquer magia pode conquistar mentoria: NV25 e prova elegível NV20+, validada pelo administrador. O benefício é +1 em investigação, com teto combinado +2 incluindo ferramentas. Não concede XP, estágio ou poderes livres. `/mentoria` consulta a situação.

# Capítulo 06 — Controle de mana, Ki e Zetten

Aprendizado avançado, custo e limites.

> Trajes, Vigor, resistências e fichas das criaturas: [Combate no estilo D&D 5e](combate-5e.md).

Todas as cinco especializações podem aprender. Controle não consome escolhas do grimório e não depende de patente, cargo, espírito ou folhas. Encontros anteriores podem preservar as regras com que foram iniciados.

## Aprender

Pele exige NV10. Zona exige NV60 e Pele aprendida. Fora de atividades, inscrições e formações, em Fichas ou Grimório:

```text
/controle
/controle treinar pele | Descrevo como mantenho a camada de mana durante o exercício supervisionado.
```

Cada técnica exige três treinos narrativos em dias distintos de São Paulo, com descrição de 40–1000 caracteres, sem XP ou bônus automático. São registros de prática, não temporizadores de treino de atributos. Ao concluir o terceiro dia, a técnica é aprendida automaticamente, sem prova nem validação do administrador. Quem já tinha os três treinos aprende no próximo comando válido que enviar. Para Zona, substitua `pele` por `zona`. Não se permite treinar durante atividades, internação ou treino de atributos ativo.

## Pele de Mana

`/controle usar pele` consome a ação principal e 100 mana, exigindo pelo menos 1 restante. Uma ativação por encontro. Reduz em 20% o dano físico e mágico restante após escudos e outras proteções, arredondando a redução para baixo. A camada protege passivamente contra impactos. O dano periódico de condições segue sua regra própria. Em perigos ambientais suportáveis, mantém a redução de 50% do dano bruto.

Termina no início do quarto turno próprio seguinte à ativação. Exemplo: ativada no primeiro turno, permanece nos turnos 2, 3 e 4 e termina no início do turno 5. A redução de dano da Pele pode coexistir com o bônus de defesa do Ki. A Ferramenta de Mana Skin I10 continua concedendo apenas +1 defesa mágica; não ensina a técnica.

## Zona de Mana

`/controle usar zona` consome uma ação principal e 200 mana, exigindo pelo menos 1 restante. Uma ativação por encontro. O domínio acompanha o personagem, cobrindo até 10 m de cada lado no mapa de −30 a +30 m.

Nos dois turnos próprios seguintes, cobra 100 mana no início de cada turno. Termina no início do terceiro turno seguinte. Custo máximo: 400 mana. Se uma sustentação não puder deixar pelo menos 1 mana, a Zona termina automaticamente sem cobrar. Sustentação não recupera mana e não usa ação.

Em cada turno, escolha um único modo antes de agir ou mover. Pode escolher imediatamente após ativar a Zona, mas a ação de ativação permanece gasta. No início do turno seguinte, o modo anterior termina e deve ser escolhido novamente.

| Comando | Efeito |
|---|---|
| `/controle modo amplificacao` | +10% no dano bruto de uma técnica ofensiva do grimório contra alvos a até 10 m do usuário; arredonda para baixo |
| `/controle modo espacial 6` | Origem do feitiço na coordenada indicada; origem e alvos devem estar na Zona, e cada alvo dentro do alcance da técnica medido dessa origem |
| `/controle modo percepcao` | +1 nas duas defesas até o próximo turno próprio, compartilhando o teto combinado +2 |
| `/controle modo passo` | +4 m no movimento normal daquele turno; não concede segunda movimentação nem remove contenção |

Amplificação aplica-se aos alvos válidos de uma técnica de área; não aumenta ataques por `/acao`, afinidades, combinações, itens ou técnicas espirituais. Os bônus de dano existentes entram antes do multiplicador; barreiras entram depois. Cada alvo continua exigindo acerto e admitindo as reações normais. O bônus não se aplica a cura, proteção ou efeitos de controle sem dano.

A origem espacial é uma coordenada fixa até o próximo turno. Se o usuário se mover, origem e alvos precisam continuar dentro da Zona no momento de conjurar. Ataques físicos e ações comuns não usam essa origem. Não existe vantagem automática por atacar “pelas costas”. O passo aéreo representa reposicionamento no mapa atual, sem voo persistente, altura ou imunidade a ataques.

## Ki e Zetten

Ki básico exige NV20. Zetten exige NV60 e Ki aprendido. Cada disciplina exige três treinos em dias distintos, validação administrativa e aprendizado em Fichas ou Grimório. Descrições de treino e prova precisam ter 40–1000 caracteres.

- `/ki treinar ki | descrição`; para Zetten substitua `ki` por `zetten`.
- `/ki aprender ki` ou `/ki aprender zetten`.
- `/ki usar basico`: consome a ação, custa zero mana e concede +1 nas defesas até o início do próximo turno próprio. Compartilha o teto de +2 com equipamentos, cobertura e controle de mana.
- `/ki usar zetten`: consome a ação e **100 mana imediatamente**, deixando pelo menos 1. Prepara +25% de dano bruto no próximo `/acao atacar` ou `/acao magia`, incluindo variantes básicas e Av. É consumido na tentativa, mesmo se errar. Não amplifica `/usar` nem combinações. Expira no início do terceiro próximo turno próprio: há dois turnos seguintes para atacar.

O ataque mantém seu alcance (2 m físico, 20 m mágico), custo habitual de mana, d20, proteções e reações. Cada disciplina só pode ser ativada uma vez por encontro. Estado e uso persistem após reinício; encontros antigos não recebem a regra retroativamente. Ki não revela pensamentos nem garante acertos. A derrota encerra efeitos sem devolver a ativação.

Zetten é uma adaptação numérica desta campanha, separada do recorte anime até o episódio 170 usado no elenco. O funcionamento é verificável por testes; os números ainda exigem calibração em campanha.

# Capítulo 07 — Magias combinadas

Preparação e cooperação sem multiplicar turnos.

Duas pessoas podem coordenar uma ação aprovada, sem criar efeitos por descrição livre. As combinações são adaptações da campanha e exigem **duas ações principais e 200 mana ao todo**, com consentimento do parceiro. Não são novas técnicas aprendidas nem mudam as especializações.

| ID | Combinação | Atributos | Efeito |
| --- | --- | --- | --- |
| C00 | Sincronia de Mana | Quaisquer dois atributos jogáveis, inclusive iguais | Um ataque mágico com 70% da soma das contribuições; alcance 15 m |
| C01 | Ciclone Ígneo | Fogo + Vento, em qualquer ordem | Um ataque com 80% da soma; alcance 25 m |
| C02 | Condução Tempestuosa | Água + Raio, em qualquer ordem | Um ataque com 75% da soma e +1 no acerto; alcance 20 m |
| C03 | Baluarte Vivo | Terra + Plantas, em qualquer ordem | Proteção de 250 para cada participante, sem cura nem acúmulo de wards |

A contribuição de cada pessoa é seu dano mágico comum, incluindo o bônus válido de equipamento, antes de aplicar a porcentagem da receita. O resultado é arredondado para baixo. Não se somam dois ataques inteiros, não se multiplicam efeitos de entidades novamente e o equipamento do executor não é contado duas vezes. A passiva de afinidade do executor pode afetar a jogada; a do preparador não é copiada para o parceiro.

## Passo a passo — Aventuras ou combate de Masmorras

1. `/combinacoes` lista as receitas e os registros do encontro. `/status` mostra os aliados como a1, a2 etc. Ambos precisam ter ataque mágico básico aprendido e atributo jogável.
2. Na sua vez, com ação livre, permaneça a **até 6 m do parceiro**. Ambos precisam ter mais de 100 mana; cada um preserva pelo menos 1 mana ao pagar.
3. Prepare um ataque com `/combinar C01 a2 1`: receita C01, aliado a2, inimigo 1. Para defesa, `/combinar C03 a2`, sem alvo inimigo.
4. Você gasta **100 mana e sua ação imediatamente**. O sistema fornece um ID, como `CM000001`. Envie `/fim` para passar a vez.
5. Na própria vez, com ação livre, o convidado envia `/aceitar-combinacao CM000001`. Só essa pessoa pode aceitar. O sistema verifica de novo os participantes, distância, alvo e recursos.
6. A aceitação gasta **100 mana e a ação do parceiro** e resolve o efeito numa única atualização. Depois ele envia `/fim`, se o combate continuar.

O parceiro não paga nem perde sua ação por ser convidado. Seu consentimento acontece na aceitação. Não é possível aceitar fora da sua vez ou durante uma reação pendente. Os dois precisam estar no mesmo encontro; o alvo deve estar no alcance da receita em relação **a ambos**.

Exemplo: Akira, de Fogo, prepara C01 com Breno, de Vento. Com contribuições de 300 cada, o ataque terá **480 de dano bruto**, não 600 nem dano multiplicado sem limite. Akira paga sua preparação; Breno executa na vez dele. Uma jogada do executor verifica o acerto, e o inimigo pode usar sua reação normal. Barreira, guarda e mitigação continuam funcionando.

## Ordem, concentração e interrupção

A preparação dura até o **fim da rodada seguinte** à sua criação. Enquanto concentra, o preparador pode falar com `/cena`, consultar informações, reagir ou usar `/fim` para esperar. Precisa cancelar antes de atacar, mover-se, usar afinidade, itens ou técnicas de entidades. Confirmar uma intenção em linguagem natural também não permite contornar essa restrição.

- **Dano ao HP do preparador** interrompe, mesmo que ele seja curado depois. Um golpe completamente absorvido por proteção, sem perda de HP, não interrompe.
- Deslocamento do preparador, incapacidade ou saída de um participante, término do encontro e expiração interrompem a preparação.
- Se o inimigo morrer ou sair do alcance antes da execução, a combinação é encerrada sem cobrar a ação ou mana do parceiro.
- Se o parceiro já tiver usado sua ação ou não tiver mana suficiente, não pode aceitar naquele momento. Ele pode cancelar ou esperar enquanto o prazo permitir.
- Qualquer participante pode usar `/cancelar-combinacao ID`, mesmo fora da própria vez, enquanto a preparação estiver pendente.

**A preparação já paga não é devolvida.** Cancelamento, recusa, interrupção ou expiração não devolvem os 100 de mana nem a ação do preparador. Em uma execução que erre, ambos os custos e ações permanecem consumidos.

Cada personagem pode participar **uma vez por encontro**. Preparar já consome essa participação; o parceiro só a consome ao executar. Não é permitido estar em duas preparações pendentes. Os IDs são sequenciais na campanha e não são reutilizados a cada encontro.

## Acerto, proteções e limites

O ataque usa d20 e os valores do **executor**, incluindo os bônus válidos da jogada. Um 1 natural falha e um 20 natural acerta. Nos novos encontros com críticos, o dano bruto conjunto aumenta 50% uma única vez no 20 natural, antes das proteções; a esquiva pode mudar o dado considerado. Encontros anteriores não recebem o aumento. Há uma única jogada e uma única reação do NPC, não duas oportunidades de dano. Vigor, barreira e mitigação são aplicados ao ataque conjunto uma vez. C02 acrescenta somente +1 no acerto, sem atordoamento ou paralisia.

As combinações ofensivas usam intenção **não letal**, sem área ou controle adicional. Só o que está na receita acontece. Folhas, estágios, contratos e nomes das magias não criam bônus novos.

Baluarte Vivo não pode ser preparado/executado se qualquer um dos dois já possuir ward. Cada proteção termina no próximo turno do respectivo protegido ou no primeiro golpe que acertar. Não se acumulam 250 sobre outro escudo, não se recupera HP e não se remove internação. A iniciativa pode tornar uma proteção curta: observe quem age depois da execução.

O dano ao HP realmente causado é dividido entre os participantes para o registro de contribuição: metade para o preparador e o restante para o executor. Isso não duplica o dano total nos indicadores. O registro da execução guarda receita, participantes, rodada, custos e resultado; a jogada fica no histórico normal de ataques.

# Capítulo 08 — Testes e defesas

d20, treinamento e proteção.

## O dado de vinte faces
Ataques usam d20. Some o atributo apropriado e o treinamento; igualar ou superar a defesa acerta. O dado considerado sendo 1 sempre erra e, sendo 20, sempre acerta. Novos encontros com críticos aumentam o dano bruto em 50% no 20 natural, antes das proteções; o 1 natural erra mantendo os custos normais. Encontros anteriores conservam a regra registrada.

| Ataque | Conta | Defesa do alvo |
|---|---|---|
| Físico | d20 + F + treino | Defesa física do traje |
| Mágico | d20 + P + treino | Defesa mágica do traje |

Acrescente bônus válidos de equipamento às contas correspondentes, respeitando seus tetos. O bônus conjugal soma +2 ao acerto físico e mágico quando ambos os cônjuges estão presentes e ativos no mesmo encontro. É separado do teto de equipamento; não aumenta dano nem defesa. Na esquiva, o dado considerado é o menor dos dois; um 20 descartado não garante o acerto.

## Defesas e trajes

Seu traje define as defesas. Consulte ou troque em Fichas, fora de encontros e sem custo.

| Traje | Defesa física | Defesa mágica | Exigência |
|---|---|---|---|
| Leve | 10 + Destreza | 10 + Inteligência | Nenhuma |
| Médio | 12 + Destreza, até +2 | 10 + Inteligência, até +4 | Nenhuma |
| Pesado | 14 | 11 + Inteligência, até +2 | Força 3 |

Todo traje ganha +1 nos níveis 25, 45, 65 e 85. Proteções equipadas continuam somando, dentro dos limites delas. O treinamento por nível não soma mais à defesa. Quem não escolhe usa o traje de maior soma para a própria ficha.

```text
/traje
/traje medio
/traje automatico
```

## Vigor vira HP

Vigor não desconta mais dano dos golpes. Cada ponto soma 10% ao HP de nível. Exemplo: 1.000 HP de nível e Vigor 2 resultam em 1.200 HP. Na conversão, a porcentagem de HP que a ficha tinha foi mantida.

## Resistências

O alvo rola d20 + atributo contra **8 + Poder + treinamento** de quem ataca. O treinamento do alvo só soma nas duas resistências da especialização:

| Especialização | Resistências com treino |
|---|---|
| Destruição | Vigor e Inteligência |
| Proteção | Força e Vigor |
| Controle | Destreza e Inteligência |
| Mobilidade | Destreza e Força |
| Recuperação | Inteligência e Vigor |
| Sem especialização | Destreza e Vigor |

Nas resistências, 20 e 1 naturais não decidem sozinhos. Nos ataques nada mudou: 20 natural acerta com crítico e 1 natural erra.

## Criaturas com ficha própria

HP, defesas e dano das criaturas dependem do nível, da função e da ameaça delas. Não são mais calculados pelos atributos, pelo equipamento ou pelo HP do grupo: melhorar a ficha melhora de verdade o resultado. Bater menos vezes e com mais força é esperado, assim como receber golpes mais pesados. Quem luta sem aliados enfrenta criaturas um pouco mais leves.

Técnicas que ignoravam parte do Vigor agora causam dano perfurante: um bônus de dano de um quarto daquela porcentagem.

## Treinamento por nível
| Nível | Bônus |
|---|---|
| 1–20 | +2 |
| 21–40 | +3 |
| 41–60 | +4 |
| 61–80 | +5 |
| 81–100 | +6 |

Esse bônus é derivado do nível. Não é a quantidade de treinos diários e não é somado duas vezes.

## Exemplo: a rajada de Akira
Akira tem P=1 e treinamento +2. Seu ataque mágico é d20+3. Contra defesa 14, um dado 11 resulta em 14 e acerta. Um dado 8 resulta em 11 e erra. Uma varinha com +1 de acerto mudaria a conta para d20+4.

## Acertar não é causar dano integral
Após o acerto, proteções e reações podem reduzir ou evitar o dano. O ataque que falha não devolve ação, mana ou Av utilizados. Um comando inválido por alvo, alcance, turno ou recursos é recusado sem executar a ação.

Vigor não soma à Defesa de Combate nem desconta golpes: cada ponto soma 10% ao HP de nível. Defesa alta ajuda a não ser atingido; Vigor ajuda a aguentar o que passou.

## Investigar uma sala
Em masmorras antigas com exploração, `/explorar` usa **d20 + I + treinamento**, acrescido do bônus válido de ferramenta. A dificuldade é **11 + 2 × nível da masmorra**. Natural 1 falha; natural 20 tem sucesso.

Cada jogador investiga uma vez por sala. Sucesso revela uma pista prevista; não cria tesouros, cura, XP ou novas salas por decisão da IA. Veja a seção Combate.

# Capítulo 09 — Combate e economia de ações

Ação principal, bônus, movimento e reação.

## Iniciativa
Todos entram na mesma ordem: maior Destreza, depois maior Inteligência. Empates completos são sorteados uma vez no início. Consultar o encontro não muda a ordem.

O mestre executa os inimigos até chegar a um jogador ou abrir uma reação. Personagens incapacitados, retirados, mortos ou internados não agem. Mana zero não incapacita nem causa fuga: permite ataques físicos, defesa, movimento e itens sem custo de mana. Ações mágicas continuam exigindo o custo indicado.

## Seu turno, passo a passo
1. Consulte `/status`: vez, alvos, posições, recursos e pendências.
2. Faça um movimento, se desejar.
3. Execute uma ação principal válida.
4. Se ainda não moveu, pode mover depois da ação.
5. Encerre com `/fim`.

Atacar não encerra o turno automaticamente. Em Aventuras e Masmorras, `/acao-bonus P01` ou `/acao-bonus P02` permite uma poção do estoque por turno, sem gastar a ação principal; isso não concede outra ação de ataque. Na Arena não há essa ação bônus. `/fim` pode ser usado sem agir, abrindo mão do que restou. Uma reação pendente bloqueia a sequência até o alvo responder.

## Movimento e alcance
O mapa é uma linha de **−30 a 30 metros**. Personagens começam em 0; inimigos, em 6. Movimento normal: **6 + 2 × D** metros, uma vez por turno. `/mover 4` vai à coordenada 4; não significa andar quatro metros a partir da posição atual.

Com D=1, você pode mover até 8 m. Da posição 0 para 4, um inimigo em 6 passa a estar a 2 m, no alcance físico. Ataques mágicos alcançam 20 m. Altura, cobertura física do terreno e colisão não são calculadas. Novos combates têm engajamento e ataques de oportunidade conforme a seção seguinte.

## Ações de ataque
| Ação | Mana | Alcance |
|---|---|---|
| atacar-basico | 0 | 2 m |
| magia-basica | 25 | 20 m |
| atacar / atacar-av | 0 | 2 m |
| magia / magia-av | 100 | 20 m |

O golpe físico comum começa em **150 + 100 × F**; o projétil comum, em **200 + 100 × P**. Some os ganhos de marcos de nível. Aprimoramentos acrescentam dano ao projétil comum. O básico físico causa metade do golpe; o básico mágico, metade do projétil sem aprimoramentos, arredondando para baixo. Equipamentos acrescentam seu bônus depois dessa conta.

No nível 1, F=1 produz físico comum 250 e básico 125. P=1 produz mágico comum 300 e básico 150. Usar básicos poupa recursos, mas pode prolongar a exposição ao inimigo.

```text
/acao atacar-basico 1 nao-letal soco
/acao magia 1 letal rajada concentrada
/acao defender
/acao fugir
```

## Defender, fugir ou usar um item
Defender reduz pela metade o dano restante após as reduções, até o começo do seu próximo turno. Fugir retira o personagem de forma garantida e faz perder suas recompensas do encontro. `/usar-item` ocupa a ação principal. Técnicas indicam seu próprio custo: algumas consomem apenas o movimento; investidas com ataque exigem ação e movimento disponíveis. A poção por `/acao-bonus` segue a regra específica acima.

## Intenção letal e não letal
O padrão dos ataques dos jogadores é **não letal**. Declare `letal` ou `nao-letal` imediatamente depois do alvo quando quiser explicitar. Intenção não aumenta dano ou acerto. Não letal incapacita vivo; a regra clínica impede morte por esse golpe.

Inimigos dos novos combates clínicos usam intenção letal por padrão. Para personagens, uma queda a zero HP pode internar ou matar conforme o dano efetivo; não há testes de morte adicionais. NPCs derrotados mantêm suas condições narrativas próprias. Leia Ferimentos e consequências antes de assumir riscos.

## Reação antes do dano
Você dispõe de uma reação, renovada no início do próprio turno, compartilhada entre esquiva e barreira. Quando um inimigo acerta e há recursos para reagir, o mestre pausa antes de descontar HP. Apenas o alvo responde.

| Resposta | Custo | Resultado |
|---|---|---|
| esquiva | 1 reação | Outro d20; vale o menor para o ataque. |
| barreira | 1 reação + 100 mana | Absorve 100 + 100 × P. Contra criaturas em quests, masmorras e aventuras, segura no máximo 60% do golpe. |
| aceitar | Sem reação | Recebe com as reduções aplicáveis. |

Use `/reagir esquiva` (também aceita `/reagir esquivar`), `/reagir barreira` ou `/reagir aceitar`. Esquivar só evita dano se o novo resultado errar a defesa. Aceitar não gasta a reação. Se já a usou, isso não cria outra.

A reação exige velocidade suficiente: contra ataque acelerado, seu atributo de reação precisa igualar ou superar o atributo anunciado. Sem aceleração, admite até um nível inferior. Sem reação possível, o dano é aplicado automaticamente. Você tem 3 minutos para responder. Ao fim do prazo, a reação segue como /reagir aceitar, sem defesa.

## Av e descanso
Av D é usado para ataques físicos acelerados. Av I, por magia acelerada. Ataque acelerado não aumenta dano: ao acertar, impede o alvo de usar Av no próximo ataque dele.

| Atributo | Av D / espera | Av I / espera |
|---|---|---|
| 0 | 0 / 0 | 0 / 0 |
| 1 | 1 / 3 | 1 / 3 |
| 2 | 2 / 7 | 1 / 5 |
| 3 | 2 / 6 | 2 / 4 |
| 4 | 3 / 5 | 2 / 3 |
| 5 | 3 / 4 | 3 / 3 |

A espera é em rodadas completas e começa quando a reserva se esgota. Se gastar o último Av D=1 na rodada 1, espere as rodadas 2, 3 e 4; ele retorna na 5. Nova missão reinicia Av, mas não recupera HP e mana.

## A ordem do dano
Subtraia do dano bruto: proteção ativa e barreira de reação. O resultado mínimo é zero. Se estiver defendendo, divida o restante por dois, arredondando para baixo.

> **Exemplo de redução.** Um golpe de 500, contra V=1 e uma barreira de 200, deixa 200 de dano efetivo. Se o alvo também estiver defendendo, recebe 100. Proteção excedente não vira cura.

Inimigos também podem esquivar ou criar barreiras com reservas finitas. Gastos, ordem e ataques pendentes permanecem registrados. Reiniciar não resolve uma reação pelo jogador nem fornece nova tentativa.

## Abrir e navegar

Envie **`/menu`** ou **`/opcoes`** no canal em que deseja jogar. O sistema abre uma lista com seu nome e um código, por exemplo M42. Toque em um botão ou em **Abrir menu**, escolha uma opção da lista e confirme em **Selecionar**. Também é possível responder com o número. **0** volta, **cancelar** fecha e **/menu** retorna ao início. Listas longas têm Mais opções e Página anterior.

Cada jogador tem sua própria lista em cada canal. A mensagem “Escolhas de Trevor” orienta Trevor; outra pessoa não executa as escolhas dele. Quem quiser usar o código pode enviar `/escolher M42 2`. Os comandos tradicionais continuam funcionando. Números sem uma lista pessoal aberta não executam ações.

A lista vale por cinco minutos. Durante a criação da ficha, cada etapa vale quinze minutos. Mudanças no turno, alvos, inventário ou recursos exigem opções atualizadas; o sistema informa e não executa a escolha antiga. Mudar de página, consultar opções ou montar uma seleção não gasta HP, mana, itens, ouro ou sorteios do jogo.

## Criação guiada da ficha

Abra `/criar` ou `/start` em Fichas e Esquadrões se ainda não tiver personagem. O cadastro tem sete etapas:

1. Nome, enviado com `/responder Nome do personagem`.
2. Sexo.
3. Magia inicial escolhida ou sorteada entre as demais disponíveis.
4. Primeiro atributo inicial.
5. Segundo atributo inicial.
6. Terceiro atributo inicial.
7. Revisão e confirmação.

Cada atributo escolhido recebe um ponto. O menu explica a função de cada atributo. Os sorteios e a gravação da ficha ocorrem na confirmação final. `/cancelar-menu` cancela o cadastro antes dessa confirmação. Se outra pessoa interagir com o jogo, o seu rascunho permanece disponível durante o prazo da etapa.

Após criar a ficha, o menu **Completar sua ficha** orienta o registro da história, a escolha da especialização e a solicitação de ingresso num esquadrão, que depende da aprovação administrativa. Envie `/criar` novamente para retomar a preparação de uma ficha existente.

## No combate

O menu aparece automaticamente para o próximo jogador que deve agir ou reagir. `/menu` e `/status` permitem consultar novamente. Quando não for sua vez, aparecem consultas e o nome de quem está jogando. Enquanto houver ataque pendente, o alvo recebe somente as reações disponíveis.

Escolha ataque físico, magia ou técnica, poção/item, movimento, defesa, desengajamento, outras habilidades ou fim do turno, conforme seus recursos e condições. Técnicas são filtradas por aprendizado, ação/movimento, mana, alcance, recarga, alvos e limites. A falta de alcance físico é explicada. Opções são verificadas pelas mesmas regras dos comandos.

Magias seguem seleção de técnica e alvo. Para técnicas com vários alvos, monte a seleção e escolha continuar. Depois confira nome, custo e consumo da ação/movimento antes de confirmar. A rolagem real acontece apenas na execução. Um resultado de ataque continua dependendo do d20, das defesas e das proteções.

Movimento oferece posições sugeridas, digitação do destino e consulta das demais posições válidas. O sistema avisa sobre oportunidade antes da confirmação. Digitar uma posição é informar o destino absoluto, não a quantidade de metros. Finalizar com ação livre pede confirmação e avisa que você estará passando a vez sem atacar.

Punições, sessões pausadas, treino, internação, concentração e requisitos continuam sendo verificados. O menu não concede ações extras, recursos ou permissões administrativas.

## Nos canais de jogo

| Canal | Navegação oferecida |
|---|---|
| Fichas e Esquadrões | Criação guiada, ficha, história, solicitação de esquadrão, treino, equipamentos e profissão. |
| Páginas do Grimório | Consulta, especialização, aprendizado, nomeação e informações do atributo. |
| Aventuras e Quests | Escolher quest, entrar em expedição, fila, formação, eventos e ações da atividade. |
| Portões da Masmorra | Consultar portal, confirmar inscrição válida, explorar, avançar salas e combater. |
| Mercado do Reino | Compra e revenda de uma unidade por confirmação, inventário, profissões, trabalhos e propostas de item por ouro. |
| Igreja | Relações, casamento, pedidos e respostas elegíveis, preservando consentimento e cobrança no aceite. |
| Arena | Desafios, respostas, consultas, ranking e escolhas do duelo não letal. |
| Despertar | Consulta, início da batalha disponível, ações da vez e próxima fase. |
| Banco | Saldo, extrato, depósito e saque com valor informado e confirmação. |

Quando um cadastro ou treino precisar de texto, envie `/responder texto`. O botão **Voltar** permite retornar à etapa anterior. Não é preciso montar o comando inteiro. Criação e escolhas permanentes pedem confirmação; sorteios de criação acontecem somente após confirmar.

Boletim, Enfermaria e Punições mantêm sua função de avisos. OFF-TOPIC continua sendo conversa livre com moderação. Esses canais não recebem menus para executar atividades do RPG.

## Quando você está engajado

Nos novos combates de Aventuras, Masmorras e Arena, adversários vivos a até **2 m** estão engajados automaticamente. Não exige comando, acerto anterior ou escolha de um alvo único. Pode haver vários adversários ao mesmo tempo. Aliados não se engajam entre si. `/status` e o quadro de turno mostram os confrontos próximos.

## Sair do alcance

Ao usar `/mover POSIÇÃO` e sair da faixa de 2 m de um adversário, ele executa automaticamente **um ataque físico comum de oportunidade**, caso ainda tenha sua reação disponível. Isso também vale para os inimigos quando andam e para atravessar a faixa de um adversário, entrando por um lado e saindo pelo outro. Entrar na faixa e permanecer nela não provoca.

O golpe ocorre na borda do alcance, antes de concluir o deslocamento. Usa d20 contra Defesa Física, dano físico normal, bônus e dado da arma equipada quando aplicáveis e proteções existentes. Na Arena é sempre não letal. Se incapacitar quem se move, o deslocamento para na borda. Não há dano garantido nem golpe mágico gratuito.

O ataque gasta **a reação disponível**, compartilhada com esquiva e barreira, mesmo se errar. Não gasta Av, mana, ação principal ou movimento de quem reage. Quem já reagiu, está incapacitado, sob Selo ou concentrando uma combinação não faz esse golpe. Cada adversário próximo pode ter sua própria reação; não há limite de um atacante por deslocamento. A reação volta na rodada seguinte.

O ataque de oportunidade é resolvido automaticamente, sem abrir outra janela de `/reagir` ou gerar uma cadeia de ataques de oportunidade. As proteções passivas já ativas continuam funcionando. Usar sua reação ofensivamente pode impedir sua esquiva ou barreira na mesma rodada.

## Desengajar

Na sua vez, envie **`/acao desengajar`**. Isso gasta sua ação principal e impede ataques de oportunidade durante seu movimento normal pelo restante daquela vez. Depois envie `/mover POSIÇÃO` e `/fim`. Não aumenta o deslocamento, não remove contenção, não devolve movimento já usado e não permite atacar com outra ação principal. A proteção termina ao encerrar a vez e não passa para outra sala.

Exemplo: você está na posição 0 e o inimigo na 2. `/mover -4` pode provocar o golpe dele. `/acao desengajar` seguido de `/mover -4` permite sair com segurança, gastando a ação e o movimento.

## Mobilidade e deslocamentos forçados

Deslocamentos executados por técnicas, como arrancada, investida, retirada, extração, troca e passagem assistida, não provocam ataques de oportunidade. Continuam exigindo aprendizado, mana, recarga, alcance, ação e/ou movimento conforme a ficha. Isso permite que Mobilidade retire aliados e reposicione o personagem preservando recursos quando a técnica permitir. A proteção vale para o deslocamento da técnica, não para outro `/mover` no mesmo turno.

Empurrões, puxões e trocas forçadas também não provocam: não podem ser usados para fabricar golpes gratuitos de todo o grupo. Bônus de metros ao movimento normal, por si só, não concedem essa proteção. `/acao fugir` conserva sua retirada garantida com perda das recompensas; na Arena, desistir continua encerrando o duelo.

## Compatibilidade

A regra é registrada na formação como `engagement_version: 1`. Encontros já existentes conservam suas regras até terminar, inclusive as próximas salas da mesma masmorra antiga. Consultas, cenas e reinícios não criam ataques ou restauram reações. A narração acompanha somente os resultados confirmados.

> Trajes, Vigor, resistências e fichas das criaturas: [Combate no estilo D&D 5e](combate-5e.md).

## Rolagens de ataque

Nos novos combates com esta regra, vale o **dado considerado**, antes dos bônus:

| Dado considerado | Resultado |
|---|---|
| 20 natural | Acerto crítico: acerta e causa **+50% de dano bruto**, arredondado para baixo. |
| 1 natural | Falha crítica: erra, mesmo com bônus altos; conserva os custos normais da tentativa. |
| 2–19 | Resolve normalmente d20 + bônus contra a defesa. |

Crítico não significa que o total da jogada chegou a 20. Por exemplo, um dado 17 com +3 é um acerto comum se superar a defesa. O 20 natural é um evento do dado, não da soma.

O aumento ocorre depois de formar o dano bruto do ataque, incluindo seus modificadores válidos e o dado da arma quando houver, **antes de barreira, escudos, guarda e demais proteções**. Não rola outro ataque nem outra quantidade de dados da arma. Aplica o aumento uma vez, sem acumular ao consultar ou retomar a reação.

Exemplo: um ataque com 300 de dano bruto passa para **450** no crítico. As proteções são descontadas depois. O HP perdido continua limitado ao HP que o alvo possui.

## Reações e persistência

A esquiva conserva a regra do menor de dois dados. Um 20 inicial seguido de 15 passa a usar 15: deixa de ser crítico e precisa superar a defesa normalmente. Dois dados 20 mantêm o crítico. Se o menor for 1, o resultado é falha crítica. A barreira não muda o dado, mas reduz o dano normalmente.

O ataque pendente ainda aguarda a reação: anunciar um crítico não aplica o dano antes da resposta. Reinícios e reentregas não repetem o aumento. O histórico guarda os dados, classificação, dano bruto base, dano bruto com crítico quando calculado e HP efetivamente retirado.

## O que a falha crítica custa

O ataque perde a ação que já utilizaria. Mana, Av, item consumido e recarga seguem as regras da tentativa normal; um ataque de oportunidade usa sua reação mesmo ao errar. Não há custo adicional, quebra de arma, golpe em aliado, queda automática, perda do próximo turno ou punição inventada pela narração. Uma área pode falhar contra um alvo e acertar outro; o custo da técnica continua único.

## Onde se aplica

Vale para ataques físicos, mágicos, básicos, técnicas ofensivas, itens ofensivos, espíritos, combinações e oportunidades, tanto de jogadores quanto de inimigos. Em áreas, cada alvo tem sua própria jogada. Combinações usam o único dado do executor; o bônus é aplicado uma vez ao dano conjunto.

Cura, escudo, absorção de mana, duração, empurrão, Selo Arcano e outros efeitos de controle não recebem potência extra pelo 20. Um ataque de controle que também causar HP de dano pode aumentar somente essa parcela. Testes de investigação, exploração e resistências mantêm suas regras próprias; não recebem o multiplicador de dano.

A Arena continua sempre não letal. Fora dela, a intenção e as regras de ferimentos continuam valendo: crítico não declara morte automática. Recompensas não são multiplicadas por crítico.

## Compatibilidade

A configuração habilita a regra na formação de novos combates, registrada como `critical_version: 1`. Encontros anteriores conservam o acerto/erro natural sem aumento de dano, inclusive suas próximas salas e ataques pendentes. Não é necessário outro comando: os registros mostram **ACERTO CRÍTICO** ou **FALHA CRÍTICA** automaticamente.

Nos novos combates de aventuras e nas três salas de masmorras de qualquer nível, o grupo prepara a entrada antes da iniciativa. Missões de objetivos, Arena e festivais mantêm suas próprias regras. Encontros já iniciados preservam o funcionamento anterior.

Use `/menu` para ver as opções disponíveis. Cada participante consciente pode usar `/observar` uma vez por sala. O participante consciente de maior patente é o líder; em empate, assume quem entrou primeiro. O líder confirma `/abordagem furtiva` ou `/abordagem frontal`. Ninguém precisa observar para entrar pela frente; essa opção permite começar diretamente.

### Estudar a entrada

Observar testa **d20 + I + treinamento**, contra **12 + duas vezes o nível da masmorra** (14 em aventuras). Ki básico aprendido, a partir do NV20, acrescenta +2 à observação e à percepção passiva nesta preparação; não revela tudo nem concede Zetten. Sucesso estuda a rota, concedendo **+2 à furtividade de cada participante**, sem acumular com observações adicionais, e identifica um eventual alarme. O teste também compara seu resultado à furtividade dos inimigos escondidos: perceber ao menos um permite avisar todo o grupo e evita a surpresa dos aliados.

Se um alarme for identificado, qualquer participante consciente pode tentar `/desarmar-alarme`: mesmo teste e dificuldade da observação, uma tentativa por grupo e sala. Sucesso neutraliza o alarme daquela sala. Falha dispara o alerta. Observação e desarme não consomem a ação de combate, HP ou mana; seus resultados ficam registrados e não são refeitos por repetição do comando.

### Aproximação furtiva do grupo

Só está disponível com cobertura na entrada e sem alerta anterior. Cada participante consciente testa **d20 + D + treinamento + bônus da rota**. Cada inimigo compara esses resultados à sua **percepção passiva: 10 + I + treinamento**, com +2 para bosses. Pelo menos metade do grupo, arredondada para cima, deve **superar** a percepção daquele inimigo para surpreendê-lo. Assim, adversários mais atentos podem perceber o mesmo grupo que surpreendeu seus companheiros.

Uma falha de dez pontos ou mais abaixo da percepção de qualquer inimigo denuncia a equipe: ninguém daquela sala é surpreendido pela equipe e o alerta segue adiante. Esse teste coletivo é uma adaptação do projeto para grupos; não representa uma regra literal de D&D.

### Emboscada dos inimigos

Entradas com cobertura também podem conter inimigos escondidos. Cada um tem um teste de **d20 + D + treinamento**, definido antes das escolhas e preservado. Sem aviso da observação, cada jogador compara sua própria percepção passiva a esses resultados. Quem não detectar nenhum inimigo fica surpreendido; detectar ao menos um basta para estar atento. Uma entrada frontal não garante perceber uma emboscada. É possível haver indivíduos surpreendidos dos dois lados.

### Primeiro turno e reações

A iniciativa continua usando as regras normais do projeto. Não existe ataque gratuito antes dela. Cada surpreendido perde a ação e o movimento de seu primeiro turno e não pode usar esquiva, barreira ou ataque de oportunidade até esse turno terminar. Depois disso, suas reações voltam a seguir os custos e limites normais, inclusive ainda na primeira rodada. Condições, durações e manutenção continuam avançando; surpresa e Selo Arcano presentes na mesma vez são consumidos juntos, sem criar dois turnos perdidos.

Surpresa não concede acerto automático, crítico automático ou vantagem de ataque por si só. Um 20 natural continua seguindo a regra normal dos críticos. Escrever que está escondido ou que atacou pelas costas em `/cena` não concede efeitos mecânicos.

### Ruído e alerta entre salas

Cada tentativa de ataque físico gera **1 ruído**; cada tentativa de ataque mágico gera **2**, mesmo quando erra. Atualizar a mesma rolagem, inclusive após esquiva, não conta novamente. O limite é congelado na preparação: **8 em aventuras** e **8 ou 16 nas salas de masmorra**, conforme a propagação de som daquela entrada. Um guardião que tenta atacar também aciona o eventual alarme ainda ativo.

Ao atingir o limite, disparar um alarme ou denunciar a aproximação, os guardiões das próximas salas ficam alertados e não podem mais ser surpreendidos naquela expedição. O ruído da sala recomeça na próxima entrada; o alerta permanece. Ainda é possível observar e perceber uma emboscada. `/status` informa ruído e alerta; os resultados e testes ficam registrados pelo sistema.

As três salas continuam preservando HP, mana, recursos e condições. Após limpar uma sala, o líder usa `/avancar` e recebe a preparação da seguinte. O tesouro só é revelado e distribuído após a derrota do boss e de toda a última onda.

O primeiro jogador a entrar na formação começa como líder. Se entrar alguém de patente superior, esse participante assume a liderança. Entre patentes iguais, permanece quem entrou primeiro. O nível do personagem, o esquadrão e a condição de administrador não substituem a patente da ficha nesse critério.

A mesma regra vale na fila de quests, na formação tradicional, na inscrição do portal e durante a atividade. A ordem de entrada permanece preservada: a liderança não muda os identificadores a1/a2, a iniciativa, os turnos nem as cotas de recompensa. Sair e voltar coloca o participante no fim da ordem de entrada para o desempate.

Se o líder ficar incapacitado, internado, morrer ou deixar a expedição, assume o participante consciente de maior patente ainda presente. Quando volta a estar apto, o personagem pode reassumir pela mesma regra de patente e ordem de entrada. Sem participantes aptos não existe líder disponível.

O líder confirma decisões coletivas, como a abordagem e o avanço de sala. Na fila, pode cancelar sua expedição; o administrador também mantém essa permissão. Quem propôs a expedição pode iniciá-la com /iniciar quando ela estiver na frente da fila e o canal estiver livre. O despacho tradicional de NPC e a abertura manual de portais são administrativos. Cada jogador controla suas próprias ações e reações.

Exemplo: Ana entra primeiro como Cavaleira Júnior e lidera. Bia entra com a mesma patente e Ana continua. Carlos entra como Cavaleiro Sênior e assume. Se Carlos cair, Ana reassume enquanto ele estiver incapacitado. A liderança atual aparece na formação, na fila, na inscrição e no status da atividade.

As vantagens abaixo são adaptações da campanha. As chances do sorteio permanecem: três folhas 97,99%, quatro folhas 2% e cinco folhas 0,01%. Personagens existentes preservam seu resultado e recebem as vantagens nos novos combates. Uma atividade já iniciada mantém suas regras. As folhas de cada participante e seus limites são registrados no encontro.

### Quatro folhas: eficiência e sorte

**Eficiência excepcional:** técnicas usadas com `/usar ID ALVO` custam 10% menos mana, arredondando o custo final para cima. Uma técnica de 125 mana custa 113; uma de 200 custa 180. Custos zero continuam zero. O desconto não vale para ataques comuns pelo `/acao`, barreiras de reação, Ki, controle de mana, afinidades, espíritos ou itens. Repasses e restituições de mana respeitam o custo efetivamente pago e não criam mana líquida por causa do desconto.

**Sorte do Escolhido:** uma vez por atividade, depois de um ataque próprio errar, o sistema oferece uma decisão pelo `/menu`:

- `/sorte usar`: consome a sorte e gera uma nova rolagem, cujo resultado é obrigatório, mesmo se for pior.
- `/sorte manter`: confirma o erro original e preserva a sorte para outra tentativa.

A resolução interrompida e seus custos são confirmados juntos após a escolha. Não é um novo ataque: não gasta outra ação nem cobra a mesma mana, Av ou recarga duas vezes. Outros comandos de ação ficam bloqueados enquanto a decisão estiver pendente; consultas continuam disponíveis. Na Arena, se a decisão surgiu ao resolver a esquiva do adversário, os custos da declaração anterior já paga permanecem; somente a resolução aguardava confirmação.

Se a esquiva tiver causado o erro, os dois dados são refeitos e continua valendo o menor. Se o erro original ocorreu antes de uma possível reação, o novo acerto ainda permite as reações normais do alvo. Críticos e falhas críticas consideram o resultado final. Ataques de área preservam as demais rolagens e repetem somente o ataque escolhido; o custo da técnica continua único.

Se as condições mudarem durante a decisão, a nova rolagem fica indisponível; `/sorte manter` tenta resolver a mesma ação com os dados originais e as validações atuais. A espera, a reconexão e a repetição de comandos não concedem sorte extra.

### Cinco folhas: potência e Transgressão

**Potência proibida:** +10% na base do dano mágico, cura de HP e escudos com valor de HP das técnicas do grimório. Também vale para os valores de restauração gradual e resposta vital. Não aumenta atributos, máximo de HP/mana, dano de arma, venenos/propriedades independentes, restituição de mana ou bônus percentuais.

**Transgressão:** durante o próprio turno, com ação principal livre, use `/transgressao preparar`. A próxima técnica apta recebe **+50% de base no lugar dos +10%**, pagando sua mana normal e sacrificando **10% do HP máximo**, arredondado para cima. É necessário ter mais HP que o sacrifício: não pode levar a zero. Um uso por atividade. O custo não é ataque inimigo e não aciona retaliação, barreira ou recuperação por sofrer dano.

Preparar não gasta ação, HP ou mana. `/transgressao cancelar` desfaz a preparação. O pagamento ocorre somente na execução válida da técnica; alvo inválido, recarga ou recurso insuficiente não gastam o uso. Errar depois de executar consome os custos normais e o sacrifício. Técnicas somente de movimento, controle ou redução percentual não recebem potência nem consomem a preparação.

Exemplo: uma técnica com base 400 passa a 440 normalmente ou 600 com Transgressão. Depois são aplicados os demais bônus, críticos, defesas e proteções. Não há soma de +10% e +50%. Quantidade de alvos, cargas, alcance, deslocamento, duração, resistências e limites de recuperação continuam iguais. Reduções percentuais e bônus de acerto/defesa não são multiplicados.

### Uso na atividade

As vantagens funcionam em novos combates de aventuras, quests, atividades de festival e Arena, além das masmorras. Missões sem combate continuam usando suas ações de objetivo. Os menus oferecem as ativações disponíveis; `/grimorio` e `/magia` explicam as vantagens.

**Uma masmorra inteira conta como uma atividade:** avançar de sala não devolve Sorte ou Transgressão. Restaurar recursos, consultar o menu ou reiniciar a conexão também não renova seus usos. O grimório de três folhas mantém as regras comuns.

### Estudos proibidos e acesso aos pactos

Qualquer personagem pode consultar `/estudo-proibido` em Fichas, Grimório ou Aventuras, inclusive com três ou quatro folhas. A trilha acompanha evidências de seu histórico real:

1. Concluir e ser elegível em uma missão de investigação, como O02.
2. Depois, concluir e ser elegível em uma missão de resgate/escolta, como O03.
3. Com as evidências, relíquia e nível, preparar e disputar o ritual de amarração conforme a seção de contratos demoníacos.

Missões canceladas, derrotas e participação sem elegibilidade não cumprem as etapas. Os estudos não dão pacto automaticamente: o contrato exige a relíquia, o preparo, a vitória no ritual e o aceite dos termos. A quinta folha não substitui essas etapas nem concede Antimagia.

**Grimórios de três, quatro e cinco folhas podem buscar contratos.** Folhas raras conservam suas vantagens próprias e não concedem entidade ou Antimagia automaticamente. As regras numéricas, entidades e caçadas desta seção são adaptações da campanha, não valores oficiais da obra.

A referência narrativa é o ritual de amarração, que usa uma ligação com a entidade, como uma relíquia, para invocá-la e confrontá-la. Contratar e alojar um demônio em um grimório de cinco folhas são situações diferentes. Referências: [ritual no capítulo 266](https://blackclover.fandom.com/wiki/Chapter_266), [ritual e relíquia no capítulo 286](https://blackclover.fandom.com/wiki/Chapter_286) e [escalões dos demônios](https://blackclover.fandom.com/wiki/Devil). A apresentação destes escalões pode antecipar informações do mangá posteriores ao anime de 170 episódios.

### Onde encontrar demônios e relíquias

O bestiário já tinha oito perfis inferiores/intermediários em faixas NV41–100, principalmente em ruínas e cavernas. Novos encontros agora também podem selecionar quatro manifestações de escalão, a partir de NV25, NV50, NV75 e NV100, respeitando o tipo de inimigo exigido pela missão e o habitat. Uma missão de bandidos não passa a ser uma caçada demoníaca.

| Escalão | Nível mínimo do personagem | Caçada garantida | Grupo da caçada | Preço da invocação |
|---|---:|---|---:|---:|
| Inferior | 25 | Q23 | Livre | 250 ouros + 100 mana |
| Intermediário | 50 | Q24 | Livre | 500 ouros + 100 mana |
| Superior | 75 | Q25 | Livre | 1.000 ouros + 100 mana |
| Supremo | 100 | Q26 | Livre; patente Grande Cavaleiro | 2.000 ouros + 100 mana |

Consulte `/quest Q23` até `/quest Q26` em Aventuras. Essas caçadas usam a fila normal: `/selecionar ID`, `/entrar EXPEDIÇÃO` e início administrativo. Cada vitória com participação elegível concede **uma relíquia vinculada**, de uma das duas linhagens do escalão. As caçadas renovam suas edições, mantendo o tema demoníaco; não têm limite diário de participação.

Em outros combates com presença demoníaca registrada, a chance por participante elegível é **15%**. Nas masmorras que realmente têm demônios, é **10%, 20% ou 30%** conforme o nível 1, 2 ou 3, somente após a vitória final. Atividades de festival com combate demoníaco também podem gerar o achado; provas recreativas não geram. Nada é entregue por derrota, fuga, cancelamento, abate isolado ou vitória intermediária de sala. As probabilidades e o resultado ficam congelados no encontro, sem novo sorteio por consulta ou reconexão.

Relíquias ficam em um registro pessoal separado do inventário negociável: não podem ser vendidas ou transferidas. `/reliquias` mostra as quantidades e `/demonios` apresenta as entidades. O registro impede receber duas vezes pelo mesmo resultado. Em eventos narrativos, o administrador também pode conceder uma relíquia apoiada em execução real e elegível, sem criar contrato diretamente.

### Estudos e preparação

1. Consulte `/estudo-proibido`, disponível a qualquer quantidade de folhas.
2. Conclua com participação elegível uma missão de investigação, como O02.
3. Depois, conclua uma missão de resgate/escolta, como O03.
4. Com relíquia e nível do escalão, use `/preparar-ritual DV01`, substituindo pelo ID desejado. O preparo confere os estudos; não consome recursos.
5. Superior e Supremo também exigem autorização administrativa apoiada em prova elegível de NV65 ou NV90, respectivamente.

A missão pode ser a original ou uma edição renovada. Derrota, cancelamento, participação sem contribuição elegível e missão de despertar pessoal não cumprem os estudos. As folhas não substituem nenhuma etapa.

### O confronto ritual

Em **Aventuras**, quando o canal estiver livre e sem formação, use `/ritual-amarracao DV01`. O personagem precisa ter especialização escolhida, estar livre de outras atividades, possuir HP acima de 35%, os ouros da tabela, 100 mana e uma relíquia da entidade. Não pode ter outro pacto ou proposta pendente.

A invocação consome os recursos uma única vez e cria um combate solo verdadeiro contra a manifestação. Use `/menu`, `/status`, `/usar`, `/acao`, `/mover`, `/reagir` e `/fim`, com suas regras normais. A criatura pode causar derrota e internação. Seus ataques rituais são não letais; vencer significa subjugar a manifestação, sem afirmar destruição definitiva do coração de um demônio superior.

**O ritual não dá XP, ouro, méritos, materiais, cristais ou tesouro**, mesmo se o golpe final vier de item ou técnica espiritual. Derrota, fuga ou encerramento administrativo não concedem pacto e não devolvem os recursos da invocação.

Após vencer, escolha uma vez:

- `/aceitar-pacto subjugacao`: custo normal de mana das técnicas demoníacas, com sacrifício maior de HP.
- `/aceitar-pacto igualdade`: sacrifício menor, com custo de mana 25% maior, arredondado para cima.
- `/recusar-pacto`: abandona a proposta, sem devolver os custos do ritual.

Os termos têm preços determinísticos nesta adaptação: nenhum agente decide sozinho gastar recursos, aceitar contrato ou conceder poder. Um personagem mantém **um pacto demoníaco ativo**. As oito entradas são arquétipos originais, com manifestações próprias por vínculo, sem tomar os demônios canônicos de seus personagens.

### Poderes e seus preços

| Escalão | Sacrifício por técnica: subjugação | Sacrifício por técnica: igualdade |
|---|---:|---:|
| Inferior | 3% do HP máximo | 2% do HP máximo |
| Intermediário | 5% | 3% |
| Superior | 7% | 5% |
| Supremo | 10% | 6% |

O custo de HP é arredondado para cima e só pode ser pago se o personagem continuar acima de zero. É um preço de conjuração, não dano inimigo: barreiras não o absorvem e ele não dispara retaliação ou recuperação por sofrer ataque. Técnicas inválidas não cobram recursos. Se a execução for válida e o ataque errar ou o alvo resistir, mana, HP, ação/movimento e recarga continuam gastos.

Cada arquétipo oferece **duas técnicas próprias**, descritas no catálogo seguinte. `/pacto` mostra o vínculo; `/demonio DV01` detalha a entidade. Use `/usar-demonio D01 ALVO` ou `/usar-demonio D02 ALVO`, também disponíveis pelo menu. As técnicas usam o elemento e os números do personagem, sem conceder outro atributo mágico completo.

Esses poderes usam as defesas, resistências, críticos e reações normais do motor. Não são escolhas do grimório, não gastam seus marcos e **não recebem desconto, potência ou Transgressão das folhas**. A Sorte de quatro folhas continua podendo repetir um ataque declarado que errou, pagando o sacrifício uma única vez. Não concedem ações extras, imobilização sem resistência, dano verdadeiro, imunidade, Antimagia ou controle absoluto da realidade. Funções que exigem aliado não estão disponíveis na Arena 1×1. Novos combates compatíveis congelam o vínculo no início; encontros anteriores não ganham poderes retroativamente.

### Sincronização e evolução

- Contrato 1: recebido após ritual e aceite; libera D01.
- Contrato 2: sincronização 30, nível do escalão +10 (máximo exigido NV100) e prova inédita validada; libera D02.
- Contrato 3: sincronização 70, nível do escalão +20 (máximo exigido NV100) e outra prova inédita; libera União.

`/treino-demonio descrição` exige 40–1000 caracteres e estar fora de atividades: até um treino diário, +2 sincronização. Vitórias elegíveis em atividades com nível mínimo de pelo menos metade do nível atual concedem até +3. O limite combinado é **6 sincronizações por dia de São Paulo**, até 100; os treinos não dão XP de atributo. Cada execução conta uma única vez para o vínculo.

Após validação administrativa, `/evoluir-pacto` confere os requisitos e consome a prova. Provas não podem se repetir entre avanços. Não há evolução automática por dizer que treinou em uma cena.

### União demoníaca

No contrato 3, `/uniao-demonica` usa **uma ação principal e 200 mana**. Dura três turnos próprios, incluindo o de ativação, cobrando 50 mana no começo dos dois turnos seguintes. Acaba no quarto turno, por incapacidade ou falta de mana de manutenção. Um uso por atividade inteira; mudar de sala não renova o uso.

Durante a União, o sacrifício de HP das técnicas demoníacas cai à metade e a base de dano/escudo delas aumenta 20%. Não aumenta duração, alvos, movimento ou controle. Não pode coexistir com Mergulho espiritual; os vínculos podem existir na mesma ficha, mas suas manifestações são alternativas. Usar União não concede voo, outra ação ou acesso irrestrito a 100% do poder da entidade.

`/romper-pacto confirmar`, fora de atividades, encerra o vínculo e sua sincronização, arquivando o histórico sem devolver relíquias. O pacto não troca folhas, elemento, especialização ou sorteios existentes.

Entidades e poderes originais da campanha, com requisitos comuns descritos em Contratos demoníacos. Cada entrada é um arquétipo; o vínculo individual é estabelecido pelo ritual.

### DV01 — Cravik, o Rompe-Selos

DV01 — Cravik, o Rompe-Selos | Inferior | NV25+
Garras que quebram escudos; não concedem Antimagia.
D01 — Garra de ruptura, contrato 1
Especialização: demonica. Marco: inicial, NV1.
Função: Garra de ruptura.
Tempo de conjuração: 1 ação principal.
Alcance: 2 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 100. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 110% do dano mágico comum; +5% de dano perfurante.
Dissipa até 100 pontos de escudo, sem remover guarda.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D01 1

D02 — Ferida exposta, contrato 2
Especialização: demonica. Marco: inicial, NV1.
Função: Ferida exposta.
Tempo de conjuração: 1 ação principal.
Alcance: 2 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 125% do dano mágico comum.
Alvo recebe +20% bruto por 1 tentativa(s) ofensiva(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D02 1
Preço por técnica: 3% do HP máximo em subjugação; 2% em igualdade, que acrescenta 25% à mana. Sempre é preciso sobreviver ao pagamento. União reduz o preço de HP pela metade e aumenta em 20% só a base de dano/escudo das técnicas demoníacas; não altera controle. Sem desconto de mana ou potência das folhas, nem Transgressão. Sorte pode repetir um ataque declarado que errou. Entidade original da campanha.

### DV02 — Morth, a Carapaça Negra

DV02 — Morth, a Carapaça Negra | Inferior | NV25+
Escudo e resistência a deslocamento forçado.
D01 — Carapaça ancorada, contrato 1
Especialização: demonica. Marco: inicial, NV1.
Função: Carapaça ancorada.
Tempo de conjuração: 1 ação principal.
Alcance: 8 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 100. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 1.5, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Impede 1 deslocamento(s) forçado(s), incluindo propriedades mágicas; não impede o movimento voluntário. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D01 eu

D02 — Couraça de retorno, contrato 2
Especialização: demonica. Marco: inicial, NV1.
Função: Couraça de retorno.
Tempo de conjuração: 1 ação principal.
Alcance: 0 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Reduz 25% do dano residual de 1 impacto(s); não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 1.
Se sobreviver ao dano, devolve 20% do HP perdido, máximo 100; 1 vez(es), sem cadeia ou propriedades extras. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D02 eu
Preço por técnica: 3% do HP máximo em subjugação; 2% em igualdade, que acrescenta 25% à mana. Sempre é preciso sobreviver ao pagamento. União reduz o preço de HP pela metade e aumenta em 20% só a base de dano/escudo das técnicas demoníacas; não altera controle. Sem desconto de mana ou potência das folhas, nem Transgressão. Sorte pode repetir um ataque declarado que errou. Entidade original da campanha.

### DV03 — Pheros, o Opressor

DV03 — Pheros, o Opressor | Intermediário | NV50+
Reduz ofensiva e alcance; efeitos permitem resistência.
D01 — Pressão sufocante, contrato 1
Especialização: demonica. Marco: inicial, NV1.
Função: Pressão sufocante.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Reduz próximo dano bruto em 20%; 1 ataque(s). Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limita alcance mágico a 8 m. Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D01 1

D02 — Peso nos sentidos, contrato 2
Especialização: demonica. Marco: inicial, NV1.
Função: Peso nos sentidos.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 200. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 110% do dano mágico comum.
-2 no acerto, máximo -2; 1 tentativa(s). Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Reduz movimento em 4 m, máximo combinado 4 m. Resistência d20 + D + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D02 1
Preço por técnica: 5% do HP máximo em subjugação; 3% em igualdade, que acrescenta 25% à mana. Sempre é preciso sobreviver ao pagamento. União reduz o preço de HP pela metade e aumenta em 20% só a base de dano/escudo das técnicas demoníacas; não altera controle. Sem desconto de mana ou potência das folhas, nem Transgressão. Sorte pode repetir um ataque declarado que errou. Entidade original da campanha.

### DV04 — Velkra, a Caçadora do Limiar

DV04 — Velkra, a Caçadora do Limiar | Intermediário | NV50+
Avança e recua usando o movimento do turno.
D01 — Caçada de passagem, contrato 1
Especialização: demonica. Marco: inicial, NV1.
Função: Caçada de passagem.
Tempo de conjuração: 1 ação principal e movimento disponível.
Alcance: 10 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Avança até 8 m, ficando a 2 m do alvo; exige movimento livre.
Ataque: 110% do dano mágico comum.
Após atacar, recua até 4 m; exige movimento livre.
Limites: Nos combates com engajamento, os deslocamentos desta técnica não provocam ataques de oportunidade; custos e limites de movimento continuam valendo. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D01 1

D02 — Passo entre fendas, contrato 2
Especialização: demonica. Marco: inicial, NV1.
Função: Passo entre fendas.
Tempo de conjuração: 1 movimento do turno, preserva a ação principal.
Alcance: movimento normal + 6 m; destino absoluto no mapa.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 175. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Usa o movimento do turno com 6 m adicionais; preserva a ação principal.
Limites: Nos combates com engajamento, os deslocamentos desta técnica não provocam ataques de oportunidade; custos e limites de movimento continuam valendo. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D02 6
Preço por técnica: 5% do HP máximo em subjugação; 3% em igualdade, que acrescenta 25% à mana. Sempre é preciso sobreviver ao pagamento. União reduz o preço de HP pela metade e aumenta em 20% só a base de dano/escudo das técnicas demoníacas; não altera controle. Sem desconto de mana ou potência das folhas, nem Transgressão. Sorte pode repetir um ataque declarado que errou. Entidade original da campanha.

### DV05 — Nocthys, o Carcereiro

DV05 — Nocthys, o Carcereiro | Superior | NV75+
Interrompe preparação e contém movimento sem retirar turnos.
D01 — Selo do carcereiro, contrato 1
Especialização: demonica. Marco: inicial, NV1.
Função: Selo do carcereiro.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 250. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 125% do dano mágico comum.
interrupt
Contém movimento, sem retirar ataque. Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D01 1

D02 — Cárcere de alcance, contrato 2
Especialização: demonica. Marco: inicial, NV1.
Função: Cárcere de alcance.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 300. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Limita alcance mágico a 6 m. Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Reduz próximo dano bruto em 30%; 1 ataque(s). Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D02 1
Preço por técnica: 7% do HP máximo em subjugação; 5% em igualdade, que acrescenta 25% à mana. Sempre é preciso sobreviver ao pagamento. União reduz o preço de HP pela metade e aumenta em 20% só a base de dano/escudo das técnicas demoníacas; não altera controle. Sem desconto de mana ou potência das folhas, nem Transgressão. Sorte pode repetir um ataque declarado que errou. Entidade original da campanha.

### DV06 — Rethis, o Espelho Partido

DV06 — Rethis, o Espelho Partido | Superior | NV75+
Defesa limitada e punição a golpes recebidos.
D01 — Espelho de dor, contrato 1
Especialização: demonica. Marco: inicial, NV1.
Função: Espelho de dor.
Tempo de conjuração: 1 ação principal.
Alcance: 0 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 250. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
+2 nas defesas, teto combinado +2; 1 acerto(s) ou prazo. Prazo: até o fim da rodada de aplicação + 1.
Se sobreviver ao dano, devolve 25% do HP perdido, máximo 200; 2 vez(es), sem cadeia ou propriedades extras. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D01 eu

D02 — Reflexo protetor, contrato 2
Especialização: demonica. Marco: inicial, NV1.
Função: Reflexo protetor.
Tempo de conjuração: 1 ação principal.
Alcance: 8 m.
Alvos: outro aliado consciente (aN).
Custo de mana: 300. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 2, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Encaminha 25% do dano residual ao protetor ativo a até 12 m como dano não letal; 1 impacto(s), sem cadeias. Prazo: até o fim da rodada de aplicação + 1.
Limites: Exige outro aliado; indisponível na Arena 1×1. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D02 a2
Preço por técnica: 7% do HP máximo em subjugação; 5% em igualdade, que acrescenta 25% à mana. Sempre é preciso sobreviver ao pagamento. União reduz o preço de HP pela metade e aumenta em 20% só a base de dano/escudo das técnicas demoníacas; não altera controle. Sem desconto de mana ou potência das folhas, nem Transgressão. Sorte pode repetir um ataque declarado que errou. Entidade original da campanha.

### DV07 — Azhur, o Peso do Abismo

DV07 — Azhur, o Peso do Abismo | Supremo | NV100+
Zona de lentidão e aproximação forçada; sem gravidade absoluta.
D01 — Campo de opressão, contrato 1
Especialização: demonica. Marco: inicial, NV1.
Função: Campo de opressão.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 350. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Zona de lentidão, centro escolhido, raio 4 m: 4 m; vale somente dentro da área e por 2 rodadas. Zonas hostis não tiram ação; sair do raio elimina o efeito.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D01 6

D02 — Convergência abissal, contrato 2
Especialização: demonica. Marco: inicial, NV1.
Função: Convergência abissal.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 400. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 150% do dano mágico comum.
Puxa até 6 m, mantendo pelo menos 2 m do conjurador. Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Nos combates com engajamento, os deslocamentos desta técnica não provocam ataques de oportunidade; custos e limites de movimento continuam valendo. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D02 1
Preço por técnica: 10% do HP máximo em subjugação; 6% em igualdade, que acrescenta 25% à mana. Sempre é preciso sobreviver ao pagamento. União reduz o preço de HP pela metade e aumenta em 20% só a base de dano/escudo das técnicas demoníacas; não altera controle. Sem desconto de mana ou potência das folhas, nem Transgressão. Sorte pode repetir um ataque declarado que errou. Entidade original da campanha.

### DV08 — Vezrah, a Ruptura Rubra

DV08 — Vezrah, a Ruptura Rubra | Supremo | NV100+
Rompe escudos e parte das defesas, com dano perfurante; não anula toda magia.
D01 — Ruptura rubra, contrato 1
Especialização: demonica. Marco: inicial, NV1.
Função: Ruptura rubra.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 400. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 150% do dano mágico comum; +13% de dano perfurante.
Dissipa até 300 pontos de escudo, sem remover guarda.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D01 1

D02 — Fissura da guarda, contrato 2
Especialização: demonica. Marco: inicial, NV1.
Função: Fissura da guarda.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 450. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 125% do dano mágico comum.
Alvo recebe +30% bruto por 1 tentativa(s) ofensiva(s). Prazo: até o fim da rodada de aplicação + 1.
interrupt
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar-demonio D02 1
Preço por técnica: 10% do HP máximo em subjugação; 6% em igualdade, que acrescenta 25% à mana. Sempre é preciso sobreviver ao pagamento. União reduz o preço de HP pela metade e aumenta em 20% só a base de dano/escudo das técnicas demoníacas; não altera controle. Sem desconto de mana ou potência das folhas, nem Transgressão. Sorte pode repetir um ataque declarado que errou. Entidade original da campanha.

Durante o combate, inimigos presentes e conscientes podem responder a cenas dirigidas a eles. Use o nome completo, um nome curto que identifique somente um adversário, ou o número do alvo:

`/cena Aponto para o alvo 1 e digo: sua provocação não me intimida. O que você quer aqui?`

Também são reconhecidas formas como “inimigo 1” ou “alvo #1”. Se houver dois bandidos, somente “bandido” não escolhe um deles; identifique qual. Uma provocação explícita a “vocês” ou “todos” permite que um dos presentes responda, sem gerar um coro de mensagens. Inimigos ainda ocultos na preparação não respondem por uma identificação adivinhada.

A resposta leva em conta a fala, o comportamento público e a natureza do adversário. A IA pode escrever uma variação curta, com uma tentativa de até seis segundos nos provedores externos ou dez segundos no modelo local; se estiver indisponível, retornar vazio ou propor efeitos não confirmados, o sistema usa uma resposta narrativa contextual. Isso evita depender da IA para que o inimigo responda. O modo compacto conserva as falas.

Ataques resolvidos também podem gerar comentários curtos: um inimigo pode reconhecer um golpe recebido, provocar após um erro do jogador, reagir ao próprio acerto ou ao próprio erro. Há no máximo duas reações por mensagem e uma por inimigo nessa mensagem. Ataques pendentes aguardam a reação mecânica do jogador antes de receber comentário de resultado. Um golpe totalmente absorvido recebe uma reação à defesa; não é descrito como dano de HP.

Inimigos sem capacidade de falar podem ter reações não verbais, sem ganharem linguagem humana. Mortos, incapacitados, rendidos ou ausentes não falam. Os personagens dos jogadores na Arena continuam sob controle dos próprios jogadores: o sistema não inventa falas deles.

As falas não gastam ação, mana ou Av. Durante seus próprios turnos, inimigos que conseguem se comunicar podem trocar orientações sobre o alvo, a defesa, a preparação de um golpe ou o controle do terreno, sem executar ações adicionais. Uma provocação dirigida a uma criatura capaz de entendê-la pode influenciar a prioridade de seus próximos ataques, sem aplicar medo, rendição, dano ou bônus de combate. O próximo passo continua sendo o indicado pelo quadro do combate. Consultas como `/status` e `/masmorra` não geram novas provocações nem repetem resultados anteriores.

Cada inimigo mantém uma memória narrativa das falas recentes no mesmo confronto, preservada na reconexão. A escolha considera a provocação anterior, o resultado confirmado, acertos críticos e a pressão do combate. Respostas já usadas são evitadas; quando não existe uma alternativa pertinente para um comentário automático, o inimigo pode ficar em silêncio em vez de repetir uma frase genérica. Uma provocação direta mantém o pedido de resposta à IA mesmo se as frases de reserva se esgotarem; se a IA falhar nessa situação, aparece uma reação não verbal, sem reciclar uma fala antiga. Variações da IA também são comparadas com falas públicas anteriores. Essa memória não altera atributos, ações ou recursos.

Toda sexta-feira às 18h até domingo às 23h, no horário de São Paulo, o XP de missões, quests, eventos e masmorras é dobrado automaticamente. Vale o horário da conclusão que concede a recompensa: às 18h de sexta já está ativo; às 23h de domingo está encerrado. Não há inscrição nem limite extra de participações.

O XP não acumula multiplicadores com o Natal: permanece ×2. O evento semanal não multiplica moedas, fama, méritos, itens, treinos de atributos ou XP de profissão. As regras próprias de outros eventos continuam valendo para essas recompensas. Atividades encerradas sem recompensa continuam sem ganhos.

Consulte `/evento fim-de-semana` em Fichas ou Aventuras; `/eventos` também apresenta a regra semanal. O crédito registra horário e multiplicador utilizados e mantém o controle de pagamento único da atividade.

Em Aventuras e Quests, Masmorras e Arena, o início de cada novo turno de jogador gera um aviso no próprio canal com uma marcação do WhatsApp:

> 🔔 @jogador, é o seu turno!
> Personagem: Nome · Rodada 2.
> Use /menu para ver as opções disponíveis. Depois de agir, use /fim para encerrar o turno.

A marcação usa a identidade do participante, incluindo contas identificadas por LID. Há um aviso por turno, inclusive em novas rodadas de combate solo. Consultar o status ou executar ações dentro do mesmo turno não repete a marcação. Inimigos, personagens incapacitados, confrontos encerrados e fases sem turnos de combate não geram esse aviso. Um ataque aguardando reação não é anunciado como novo turno.

O aviso segue a fila de mensagens e dispensa geração por IA. Se a vez já passou antes de a mensagem ser retirada da fila, o aviso antigo é descartado. A marcação respeita as configurações de notificação do WhatsApp de cada participante.

> Trajes, Vigor, resistências e fichas das criaturas: [Combate no estilo D&D 5e](combate-5e.md).

Nos novos combates de Aventuras/Quests, Masmorras e Arena, cada condição vem de uma fonte declarada: técnica aprendida, ativa da afinidade, técnica preparada de monstro, manobra ou tratamento registrado. Ataques comuns e passivas de afinidade não aplicam as 19 condições. As demais parcelas próprias de bônus, recursos, proteções e terreno permanecem distintas.

Combates já iniciados conservam sua versão, inclusive os da primeira implantação das condições. Nenhuma ficha recebe técnicas ou escolhas gratuitas.

## Como resolver

- **Resistência sem ataque:** a técnica não rola acerto nem causa o dano de ataque retirado. Exemplo: G55 com Areia, Fumaça ou Cinzas tenta Cego; G60 com Gelo tenta Congelado.
- **Acerto e resistência:** primeiro resolve o ataque e eventual reação; se acertar, resolve a resistência da condição.
- **Acerto, dano efetivo e resistência:** além de acertar, precisa retirar HP. Um golpe inteiramente absorvido não causa aquela condição.
- **Em si:** aplica o benefício registrado ao conjurador, pagando ação/movimento, mana e recarga, sem resistência hostil.

Resistências usam d20 + atributo declarado + treinamento (se for da especialização) contra 8 + Poder + treinamento do autor; chefes têm +2. As regras próprias de vantagem/desvantagem e falhas automáticas por condição continuam valendo. Nenhum teste periódico é inventado: a fonte precisa declarar que permite repeti-lo no fim do turno. O sistema mantém a proteção contra bloqueio contínuo de turnos e o colapso não letal da Exaustão como adaptações da campanha.

## Catálogo das condições

| Condição | Consequência básica |
|---|---|
| Cego | Não enxerga. Ataques dependentes da visão têm desvantagem; ataques recebidos têm vantagem. Técnicas com alvo visual exigem sentido alternativo. |
| Surdo | Não ouve. Testes exclusivamente auditivos falham; não impede magias sem requisito vocal. |
| Envenenado | Desvantagem em ataques e testes de atributo. Dano só existe se a fonte declarar uma sequência própria. |
| Paralisado | Sem ação, movimento ou reação. Falha automática em resistências de F/D; ataques recebidos têm vantagem e acertos a até 2 m são críticos. |
| Atordoado | Sem ação, movimento ou reação. Falha em resistências de F/D e recebe ataques com vantagem. |
| Incapacitado | Não usa ação principal, bônus ou reação. Pode se mover se outro efeito não impedir. |
| Inconsciente | Não percebe o ambiente, age, move ou reage. Fica caído, falha em resistências F/D e sofre críticos de acertos a até 2 m. |
| Caído | Ataques próprios têm desvantagem. Ataques recebidos próximos têm vantagem; distantes, desvantagem. /levantar custa metade do movimento máximo. |
| Agarrado | Movimento zero. Pode atacar; /escapar usa ação e teste F ou D. Ultrapassar o alcance da fonte encerra a condição (2 m no agarramento manual). |
| Contido | Movimento zero, ataques próprios com desvantagem, ataques recebidos com vantagem e resistências de D com desvantagem. |
| Amedrontado | Enquanto percebe a fonte, tem desvantagem em ataques/testes e não pode se aproximar voluntariamente dela. |
| Enfeitiçado | Não pode atacar ou prejudicar diretamente o encantador. Não dá controle total. Vantagem do encantador em testes sociais; dano do encantador encerra o efeito. |
| Invisível | Não é visto por visão comum. Ataques contra quem não o percebe têm vantagem e os recebidos, desvantagem. Atacar revela; Ki aprendido a até 12 m ou percepção ativa da Zona a até 10 m localizam. |
| Petrificado | Sem ação, movimento ou reação; corpo sólido. Metade do dano recebido e imunidade a veneno/sangramento. Remoção por duração, resistência ou purificação avançada. |
| Exaustão | Níveis cumulativos: 1 desvantagem em testes; 2 metade do movimento; 3 também desvantagem em ataques/resistências; 4 metade do HP máximo efetivo; 5 movimento zero; 6 colapso não letal. Um descanso bem-sucedido por dia remove um nível. |
| Queimando | Dano declarado pela fonte no início do turno. /apagar ou /tratar eu queimando consome ação; Água e limpeza compatível também removem. |
| Sangrando | Dano declarado pela fonte no início do turno. /estancar ou /tratar eu sangrando consome ação. Cura comum não estanca automaticamente. |
| Congelado | Movimento zero, sem ataques físicos nem técnicas que exigem movimento corporal. Magias estacionárias continuam possíveis; /romper-gelo usa ação e teste F. |
| Silenciado | Não pode falar nem usar magia vocal. Magias de Som, Canção e Palavras dependem de voz; magia comum dos demais atributos não é bloqueada. |

## Fontes das técnicas

Cada linha abaixo exige conhecer a técnica e cumprir seu nível, alvo, alcance, custo e recarga. A condição tem a mesma consequência básica independentemente da fonte. O catálogo é congelado quando o combate é formado.

| Técnica | Atributo | Condição | NV | Gatilho | Duração | Novo teste / encerramento |
|---|---|---|---|---|---|---|
| G12 Impacto Concentrado | Fogo | Queimando | 1 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 25/25 HP nos inícios de turno |
| G21 Explosão de Cerco | Fogo | Queimando | 5 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 25/25 HP nos inícios de turno |
| G28 Bombardeio Dirigido | Fogo | Queimando | 50 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 25/25 HP nos inícios de turno |
| G33 Fogo de Contenção | Fogo | Queimando | 80 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 25/25 HP nos inícios de turno |
| G20 Lança Perfurante | Corte | Sangrando | 5 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 20/20 HP nos inícios de turno |
| G25 Estilhaços Cruzados | Corte | Sangrando | 20 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 20/20 HP nos inícios de turno |
| G32 Execução em Cadeia | Corte | Sangrando | 80 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 20/20 HP nos inícios de turno |
| G20 Lança Perfurante | Espadas | Sangrando | 5 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 20/20 HP nos inícios de turno |
| G25 Estilhaços Cruzados | Espadas | Sangrando | 20 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 20/20 HP nos inícios de turno |
| G32 Execução em Cadeia | Espadas | Sangrando | 80 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 20/20 HP nos inícios de turno |
| G12 Impacto Concentrado | Espinheiros | Sangrando | 1 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 10/15 HP nos inícios de turno |
| G52 Prisão de Avanço | Espinheiros | Sangrando | 5 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 10/15 HP nos inícios de turno |
| G60 Cerco de Mana | Espinheiros | Sangrando | 50 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 10/15 HP nos inícios de turno |
| G12 Impacto Concentrado | Veneno | Envenenado | 1 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 10/20 HP nos inícios de turno |
| G53 Desarme de Ritmo | Veneno | Envenenado | 5 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 10/20 HP nos inícios de turno |
| G61 Abertura Coordenada | Veneno | Envenenado | 50 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 10/20 HP nos inícios de turno |
| G12 Impacto Concentrado | Plantas Venenosas | Envenenado | 1 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 10/20 HP nos inícios de turno |
| G53 Desarme de Ritmo | Plantas Venenosas | Envenenado | 5 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 10/20 HP nos inícios de turno |
| G61 Abertura Coordenada | Plantas Venenosas | Envenenado | 50 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 10/20 HP nos inícios de turno |
| G55 Quebra de Mira | Areia | Cego | 10 | Somente resistência | 2 turno(s) | Resistência no fim da vez |
| G55 Quebra de Mira | Fumaça | Cego | 10 | Somente resistência | 2 turno(s) | Resistência no fim da vez |
| G55 Quebra de Mira | Cinzas | Cego | 10 | Somente resistência | 2 turno(s) | Resistência no fim da vez |
| G15 Quebra de Preparação | Som | Surdo | 1 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G58 Rompimento de Canalização | Som | Surdo | 35 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G57 Silenciamento de Alcance | Sangue | Sangrando | 20 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 25/25 HP nos inícios de turno |
| G61 Abertura Coordenada | Sangue | Sangrando | 50 | Acerto + dano + resistência | 2 turno(s) | Sem resistência periódica; 25/25 HP nos inícios de turno |
| G58 Rompimento de Canalização | Gelo | Congelado | 35 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G64 Convergência Forçada | Gelo | Congelado | 80 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G58 Rompimento de Canalização | Cunhas de Gelo | Congelado | 35 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G64 Convergência Forçada | Cunhas de Gelo | Congelado | 80 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G58 Rompimento de Canalização | Neve | Congelado | 35 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G64 Convergência Forçada | Neve | Congelado | 80 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G60 Cerco de Mana | Gelo | Congelado | 50 | Somente resistência | 2 turno(s) | Resistência no fim da vez |
| G60 Cerco de Mana | Cunhas de Gelo | Congelado | 50 | Somente resistência | 2 turno(s) | Resistência no fim da vez |
| G60 Cerco de Mana | Neve | Congelado | 50 | Somente resistência | 2 turno(s) | Resistência no fim da vez |
| G63 Desorganização do Núcleo | Raio | Paralisado | 65 | Acerto + resistência | 1 turno(s) | Resistência no fim da vez |
| G67 Ruptura de Formação | Raio | Paralisado | 100 | Acerto + resistência | 1 turno(s) | Resistência no fim da vez |
| G64 Convergência Forçada | Tempo | Atordoado | 80 | Acerto + resistência | 1 turno(s) | Resistência no fim da vez |
| G67 Ruptura de Formação | Tempo | Atordoado | 100 | Acerto + resistência | 1 turno(s) | Resistência no fim da vez |
| G57 Silenciamento de Alcance | Gravidade | Caído | 20 | Acerto + resistência | Até levantar/tratar | Sem resistência periódica |
| G59 Separação de Vanguarda | Gravidade | Caído | 35 | Acerto + resistência | Até levantar/tratar | Sem resistência periódica |
| G57 Silenciamento de Alcance | Correntes | Agarrado | 20 | Acerto + resistência | 2 turno(s) | Sem resistência periódica; vínculo até 20 m |
| G60 Cerco de Mana | Correntes | Agarrado | 50 | Acerto + resistência | 2 turno(s) | Sem resistência periódica; vínculo até 20 m |
| G60 Cerco de Mana | Fios | Contido | 50 | Somente resistência | 2 turno(s) | Resistência no fim da vez |
| G60 Cerco de Mana | Plantas | Contido | 50 | Somente resistência | 2 turno(s) | Resistência no fim da vez |
| G67 Ruptura de Formação | Fios | Contido | 100 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G67 Ruptura de Formação | Plantas | Contido | 100 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G58 Rompimento de Canalização | Trevas | Amedrontado | 35 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G63 Desorganização do Núcleo | Trevas | Amedrontado | 65 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G58 Rompimento de Canalização | Sombras | Amedrontado | 35 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G63 Desorganização do Núcleo | Sombras | Amedrontado | 65 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G63 Desorganização do Núcleo | Sonhos | Inconsciente | 65 | Acerto + resistência | 1 turno(s) | Resistência no fim da vez; dano de qualquer fonte encerra |
| G58 Rompimento de Canalização | Memória | Enfeitiçado | 35 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez; dano do autor encerra |
| G58 Rompimento de Canalização | Canção | Enfeitiçado | 35 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez; dano do autor encerra |
| G63 Desorganização do Núcleo | Alma | Enfeitiçado | 65 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez; dano do autor encerra |
| G64 Convergência Forçada | Pedra | Petrificado | 80 | Acerto + resistência | 1 turno(s) | Resistência no fim da vez |
| G64 Convergência Forçada | Rocha | Petrificado | 80 | Acerto + resistência | 1 turno(s) | Resistência no fim da vez |
| G64 Convergência Forçada | Transmutação | Petrificado | 80 | Acerto + resistência | 1 turno(s) | Resistência no fim da vez |
| G63 Desorganização do Núcleo | Selamento | Incapacitado | 65 | Acerto + resistência | 1 turno(s) | Resistência no fim da vez |
| G58 Rompimento de Canalização | Palavras | Silenciado | 35 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G63 Desorganização do Núcleo | Maldições | Exaustão | 65 | Acerto + resistência | 1 turno(s) | Sem resistência periódica |
| G65 Esgotamento Ofensivo | Maldições | Exaustão | 80 | Acerto + resistência | 1 turno(s) | Sem resistência periódica |
| G75 Evasão de Contato | Luz | Invisível | 35 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G81 Fenda de Avanço | Luz | Invisível | 80 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G75 Evasão de Contato | Sombras | Invisível | 35 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G81 Fenda de Avanço | Sombras | Invisível | 80 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G75 Evasão de Contato | Trevas | Invisível | 35 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G81 Fenda de Avanço | Trevas | Invisível | 80 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G75 Evasão de Contato | Névoa | Invisível | 35 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G81 Fenda de Avanço | Névoa | Invisível | 80 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G75 Evasão de Contato | Espelhos | Invisível | 35 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G81 Fenda de Avanço | Espelhos | Invisível | 80 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G75 Evasão de Contato | Permeação | Invisível | 35 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G81 Fenda de Avanço | Permeação | Invisível | 80 | Em si | 1 turno(s) | Sem resistência periódica; atacar revela |
| G14 Amarra de Aproximação | Qualquer atributo; contenção da técnica | Contido | 1 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G52 Prisão de Avanço | Qualquer atributo; contenção da técnica | Contido | 5 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |
| G60 Cerco de Mana | Qualquer atributo; contenção da técnica | Contido | 50 | Acerto + resistência | 2 turno(s) | Resistência no fim da vez |

## Várias fontes sem duplicar penalidades

Duas técnicas podem causar Cego, mas não existe cegueira dobrada. Cada fonte mantém seu autor, técnica, prazo e testes. Expirar ou resistir a uma delas encerra somente aquela aplicação; a outra pode continuar. Reaplicar a mesma fonte renova somente seu próprio prazo. Reprocessar a mesma conjuração não renova o efeito nem rerrola a resistência.

Queimando, Sangrando ou venenos com dano declarado usam somente o maior dano ativo daquele estado no início do turno, sem somar suas fontes. Condições diferentes podem coexistir. Tratamentos que removem uma condição encerram suas fontes compatíveis; escapar de um agarrador encerra apenas esse agarramento.

Sono só acaba com dano quando a técnica declara essa interrupção. Encantamento só termina pelo dano do autor quando isso está definido na fonte. O óleo registrado continua interagindo com uma aplicação de Queimando, drenando até 10 mana; fogo comum não inicia a condição por conta própria.

## Monstros e afinidades

Monstros usam fontes próprias de golpes preparados, registradas no catálogo congelado do combate. Exigem atributo, nível, preparação, acerto, dano, resistência e recarga de três rodadas. Um ataque comum de monstro não ganha paralisia ou queimadura só por ser de Raio ou Fogo.

A ativa de uma afinidade pode causar uma condição quando o alvo falha na resistência indicada, e algumas removem as suas condições. O texto de cada atributo diz qual. Várias fontes da mesma condição não somam. [Veja as afinidades](afinidades.md).

## Consultas e tratamentos

`/tecnica ID` mostra o efeito próprio; `/condicoes` lista estados; `/condicao NOME` explica a consequência. `/status`, a marcação de turno e o painel exibem origem e duração. O menu oferece os tratamentos válidos.

- `/apagar`, `/estancar` ou `/tratar eu|aN queimando|sangrando`: uma ação, em si ou aliado a até 2 m; na Arena, somente em si.
- `/escapar` e `/romper-gelo`: uma ação e teste contra a fonte escolhida; falhar também gasta a ação. Outras fontes podem continuar.
- `/levantar`: encerra Caído, consumindo metade do movimento máximo; a metade restante pode ser usada para deslocamento.
- `/acao agarrar 1` ou `/acao derrubar 1`: uma ação a até 2 m, com resistência física, sem ataque de dano adicional.
- Limpezas registradas nas técnicas tratam suas categorias específicas. Recuperação NV80+ com limpeza pode tratar condições graves. Cura comum não remove sangramento, veneno ou sono por si só.
- CN01 Antídoto purificante (40 ouros) e CN02 Compressa hemostática (30 ouros) usam uma unidade e uma ação com `/usar-item ID`, quando houver estado compatível. CN03/CN04 são as versões artesanais, produzidas por ACN01 (Alquimista NV5, 20 min, 2 M03 + 1 M08) e HCN01 (Herbalista NV1, 15 min, 2 M01 + 1 M03).

Exaustão persiste na ficha, vem de fontes registradas e não limita quantidade de quests. Um descanso bem-sucedido com Exaustão por dia remove um nível; continuam quatro descansos diários. Construtos possuem as imunidades registradas na implantação das condições. Dano gradual e colapso respeitam a Enfermaria sem morte automática.

## Quests e missões

Não há limite diário de conclusões por jogador nem por esquadrão. Contratos chamados de diários e edições renovadas podem ser feitos sucessivamente: conclua a edição atual e selecione a próxima. Cada edição continua sendo premiada uma vez, e renovações concedem suas próprias estrelas quando concluídas integralmente. A fila, os requisitos de nível/patente, as condições do personagem e a disponibilidade do canal continuam sendo validados.

Missões pessoais aprovadas também não têm cota diária de tentativas. Continuam respeitando o marco do personagem, o dono da missão, uma sessão por vez no canal e a concessão única do despertar. Limites técnicos de geração da proposta por IA não são limites de participação na missão já aprovada.

Masmorras continuam sem cota diária individual, conforme os portais disponíveis. As matérias-primas de quests, missões, masmorras e eventos também não têm cota diária: cada atividade elegível paga uma vez e o excedente de inventário fica guardado para recolhimento. A mesma atividade não paga novamente ao repetir o comando.

## Descansar

Use `/descansar` em Fichas e Esquadrões, fora de atividades e sem bloqueio clínico. O descanso restaura HP e mana e remove a condição de derrota quando permitido. Há **quatro usos por personagem por dia**, com renovação à **meia-noite de São Paulo**.

`/ficha` e `/perfil` mostram os usos e o saldo. O menu oferece o descanso quando ele pode ser realizado e informa o consumo de uma utilização antes de confirmar. Não há tempo de espera entre os quatro usos; a limitação é a quantidade diária.

A quinta recuperação é recusada sem alterar recursos. Comandos no canal errado, tentativas durante combate, treino ou internação e pedidos com HP/mana completos e sem condição a remover não gastam utilização. Consultar ficha, perfil ou menu também não gasta descanso. A contagem permanece salva após reinícios; mudar o dia em UTC não a renova antes da meia-noite de São Paulo.

A mudança passa a contar os descansos realizados após a publicação. Não desconta retroativamente usos antigos que não eram registrados. Dados históricos de contratos e recompensas permanecem preservados.

## Intenção, comandos e narração
A narração de combate segue as ações confirmadas pelo motor, com nomes, posições, recursos e proteções atuais. Um escudo consumido ou expirado não continua protegendo o personagem. Frases livres como “avanço” ou “dou um soco” recebem orientação; não executam ataques ou deslocamentos. Uma posição explícita pode gerar uma proposta que exige /confirmar com o código informado. /cena permanece interpretação sem efeito mecânico.

Use /acao atacar 1 para ataque físico, /acao magia 1 para magia básica, /usar ID ALVO para técnica aprendida e /mover POSIÇÃO para movimento. /fim encerra a vez mesmo sem atacar. Durante um ataque pendente, o painel oferece as reações que seus atributos, Av e mana permitem. Sem reação legal, o motor informa a indisponibilidade e resolve o ataque.

## Ação bônus: poções
Durante sua vez em Aventuras ou Masmorras, use /acao-bonus P01 para recuperar até 150 HP ou /acao-bonus P02 para recuperar até 100 mana. É preciso possuir a poção e cumprir seu nível. Uma unidade é consumida e o uso fica registrado. A reserva bônus é liberada no turno próprio seguinte; não acumula de turnos anteriores.

O comando não gasta nem recupera sua ação principal ou movimento. Pode ser usado antes ou depois da ação principal, enquanto a vez ainda for sua. Não funciona durante reação pendente, fora de combate, fora da vez ou com a ficha incapacitada. HP/mana completos recusam o gasto. Cura e mana compartilham a mesma reserva bônus por turno.

O caminho /usar-item continua usando ação principal e seus limites de categoria por encontro. A ação bônus não usa esse limite antigo: sua restrição é uma poção por turno e o estoque. A Arena não oferece /acao-bonus nesta edição; outras habilidades ainda não foram marcadas como bônus. Não use ação bônus para presumir ativação de Ki, Zona, espírito ou técnica.

## Depois do dano: efeitos automáticos
A técnica declara se exige acerto e resistência, acerto com dano efetivo e resistência, somente resistência ou aplicação em si. A ativa da afinidade também pode causar uma condição, se o alvo falhar na resistência indicada. Dano gradual é processado uma vez no início do turno; várias fontes do mesmo estado não somam seus danos. Pode incapacitar, respeitando as regras não letais da Enfermaria.

/acao limpar usa a ação principal para remover as condições mágicas próprias deste módulo. Não desfaz internação, Selo Arcano ou os controles antigos de técnicas. Consulte Afinidades e o apêndice A para os valores de cada atributo.

# Capítulo 10 — Continuidade das sessões

Retomar, combinar ausências e aguardar reações.

## Consultar e retomar
/sessao e /sessao resumo mostram o acordo, a rodada e a ação ou reação pendente. /retomar retoma uma sessão pausada sem refazer ataques, sorteios ou recompensas.

## Acordo entre participantes
O grupo pode receber uma proposta de ritmo síncrono ou assíncrono, lembretes ou pausa por ausência e modo de resposta. Leia as condições antes de decidir. Cada participante aceita com /sessao aceitar ID ou recusa com /sessao recusar ID. Ninguém pode aceitar por outro jogador. Silêncio não é aceite.

## Ausência e pausa
Em combate e em objetivos por turno, o prazo é de 3 minutos. O turno avança ao fim do prazo, inclusive se você já agiu e esqueceu /fim. Consultar /status não reinicia o prazo. Uma reação pendente expira em 3 minutos e segue como /reagir aceitar, sem defesa. Uma pausa suspende a contagem. Consulte o resumo ao voltar.

# Capítulo 11 — Aventuras e masmorras

Formação, portais, exploração, combate e recompensas.

## Formando um grupo
No grupo **Aventuras e Quests**, use `/quests`, consulte `/quest 1` e escolha `/selecionar 1`. Isso cria sua expedição e confirma você. Os demais participantes usam `/entrar E001`, substituindo E001 pelo código recebido. `/fila` mostra o encontro ativo e os próximos grupos. Antes do início, `/sair` deixa sua expedição; o próximo integrante assume se o líder sair. Quem propôs a expedição pode usar `/iniciar CÓDIGO` quando ela estiver em primeiro lugar, o canal estiver livre e os requisitos forem atendidos. Contratos despachados por um NPC usam a formação separada de `/entrar tradicional`, com início administrativo. Há um encontro ativo nesse grupo; a masmorra possui seu próprio encontro, mas o mesmo jogador não pode participar de ambos ao mesmo tempo.

As missões R01–R21 e Q01–Q28 aceitam qualquer número de jogadores, e o desafio se ajusta ao grupo no `/iniciar`; os demais encontros aceitam de um a oito, conforme os requisitos. O desafio considera fichas reais; HP, dano e inimigos são fixados ao iniciar. A dificuldade é uma estimativa, não uma garantia de vitória ou duração.

## Contratos e operações
`/quests` mostra até cinco opções compatíveis com seus requisitos individuais; `/quests proxima` mostra outra página; `/quests diarias` mostra operações diárias. `/quests bloqueadas` explica requisitos e `/quests todas` mantém o mural completo. `/quest 1` consulta a opção da sua própria página, que vale por quinze minutos. `/quests historico` mostra os resultados anteriores. `/quest ID` apresenta requisitos e recompensa da edição indicada no mural. Há 22 modelos de combate, três de objetivos e 21 modelos diários. Todos precisam cumprir nível e patente e possuir esquadrão aprovado para um contrato de esquadrão.

Cada edição concluída ou parcialmente concluída é encerrada e uma nova edição variada aparece com outro ID. Edições originais mantêm a recompensa prevista; renovações concedem estrelas por vitória completa e não têm cota diária por jogador ou esquadrão. Cada edição paga uma vez e libera uma nova edição. Diárias não concedem estrelas.

## Sua expedição na fila
Jogadores livres podem organizar a próxima expedição enquanto outro grupo está em missão. Cada jogador participa de uma única expedição na fila e só confirma a si mesmo. Quem propôs a primeira expedição ou um administrador pode usar `/iniciar` quando o canal estiver livre. Todos os requisitos são conferidos novamente; a fila não reserva HP, mana ou recursos. Não há início automático nem passagem automática à frente de um grupo com pendências.

O líder pode cancelar com `/cancelar-expedicao E001`. Uma edição finalizada não é trocada por outra silenciosamente: consulte a nova oferta e forme uma nova expedição. Reiniciar o serviço não apaga a ordem dos grupos.

## Natal em Dobro — anual
De **24 de dezembro às 00h até 25 de dezembro às 18h**, horário de São Paulo, a partir de 2026, os ganhos de XP de missão e treino, fama, méritos pessoais/coletivos e moedas de recompensa/salário são duplicados. O bônus é automático e não exige inscrição. Consulte `/evento natal` em Fichas ou Aventuras; `/eventos` inclui o calendário.

Vale o horário de conclusão da atividade ou pagamento do salário. Treinos usam o término previsto, mesmo que o processamento ocorra após um reinício. Pagamentos pendentes de festivais preservam o valor apurado na conclusão e continuam sujeitos ao saldo do Tesouro. Estrelas, itens, custos, compras, vendas e transferências não são multiplicados. As mesmas regras de elegibilidade e limites diários continuam valendo.

## Caixas de Natal — anual
De **24 de dezembro às 00h até 31 de dezembro às 23h59**, horário de São Paulo, cada vitória em missão ou masmorra rende uma Caixa de Natal a cada participante elegível, **sem limite diário**. Fuga, derrota e vitória parcial não rendem caixa. As caixas podem ser abertas até **7 de janeiro às 23h59**.

| Prêmio | Missão até NV14 | Missão NV15+ | Masmorra |
|---|---|---|---|
| Consumível | 60% | 45% | 30% |
| Comum | 25% | 22% | 20% |
| Incomum | 12% | 20% | 25% |
| Raro | 3% | 10% | 18% |
| Épico | — | 2,5% | 5% |
| Lendário | — | 0,5% | 2% |

Em Fichas ou Aventuras: `/caixas` mostra as guardadas, `/abrir-caixa` abre uma e `/abrir-caixa todas` abre até dez. O sorteio acontece na abertura e prefere itens que o personagem já pode usar. Itens reservados à campanha e baús do ranking não entram. `/evento natal` mostra regras e chances.

## Virada dos Portais — anual
De **31 de dezembro às 00h até 2 de janeiro às 00h**, cobrindo os dias 31 e 1º por inteiro, horário de São Paulo, a partir da virada 2026/2027:

- A chance de abertura sobe de 45% para **80%** em cada tentativa.
- Entre os portais abertos, níveis 1, 2 e 3 passam de 89% / 10% / 1% para **50% / 35% / 15%**.
- A chance de equipamento extra por participante nos níveis 1, 2 e 3 passa de 20% / 35% / 60% para **40% / 70% / 100%**.

Os horários continuam 10h, 14h, 16h e 20h. Um portal ou combate ativo não é substituído. Nível 3 continua exigindo NV71 e patente Grande Cavaleiro. O equipamento extra é sorteado ao formar a expedição e só é entregue na vitória aos participantes elegíveis; suas raridades permanecem iguais. Reiniciar ou consultar não refaz o sorteio. Saques já definidos continuam válidos após o evento terminar. Consulte `/evento ano-novo` em Fichas ou Aventuras.

## Portais mágicos
Há quatro tentativas automáticas por dia, às **10h, 14h, 16h e 20h de São Paulo**. Cada uma tem 45% de chance de abrir um portal. Quando abre, os níveis são sorteados em **89% / 10% / 1%**, para níveis 1, 2 e 3.

Essas chances são condicionais: não significam 89% de chance diária de encontrar uma masmorra. Um portal ou combate já ativo não é substituído por outra tentativa.

## Confirmar é entrar
No grupo **Portões da Masmorra**, após o anúncio:

```text
/start
```

Você já está confirmado, sem segundo aceite. Há oito vagas e cinco minutos de inscrição contados após a entrega do anúncio. Repetir não ocupa nova vaga. Não existe comando de desistência dessa inscrição.

É preciso ter ficha, HP acima de 35% do máximo e mana positiva; não estar morto, internado ou em aventura ativa. Nível 3 exige **NV71 e patente Grande Cavaleiro**. Após confirmar, mudanças de ficha, treinos, descanso, compras e trocas ficam bloqueados até o encerramento.

> **O desafio é montado depois da inscrição.** Ao fechar a janela, o grupo e suas fichas definem o plano. Nível 3 acrescenta pressão de elite. Não há entrada tardia para recolher a recompensa.

## Três salas de combate
Novas masmorras dos níveis 1, 2 e 3 seguem a mesma sequência:

1. **Sala 1:** derrote a primeira onda de inimigos.
2. **Sala 2:** derrote a segunda onda.
3. **Sala 3:** derrote a onda final e o boss.

Depois de limpar cada sala intermediária, o primeiro participante consciente que não fugiu confirma:

```text
/avancar
```

Não é possível pular uma sala. HP, mana, itens consumidos, condições e recargas continuam, sem recuperação automática. Entre salas, participantes conscientes podem usar /usar-item ID para poções e tratamentos de condições. /acao-bonus ID também funciona para poções. Cada uso consome uma unidade e não gasta um turno. Na nova sala, o grupo é posicionado na entrada e a iniciativa é organizada. O tesouro só é revelado e distribuído depois de derrotar todos os inimigos da última sala, incluindo o boss. Masmorras já iniciadas na versão anterior mantêm as regras antigas.

## Vitória, tesouro e saída
A recompensa só é entregue na vitória. Cada participante recebe XP conforme o próprio nível: 150% de uma missão difícil desse nível na masmorra 1, 200% na 2 e 250% na 3. Quem está no nível 40, por exemplo, tem base 250 e recebe 375, 500 ou 625 de XP, antes do bônus de grupo. Além do pagamento normal do combate, há um bônus fixo:

| Masmorra | Ouro extra | Méritos pessoais |
|---|---|---|
| 1 | 50 | 3 |
| 2 | 150 | 8 |
| 3 | 500 | 25 |

O total de fama de referência é 20 / 60 / 180, dividido pelas representações; cada esquadrão elegível ganha 1 / 2 / 3 estrelas na vitória final, conforme o nível, com uma estrela extra por chefe extraordinário; masmorras demoníacas concedem 3 a 6 conforme a dificuldade. O tesouro habitual é preservado. Cada jogador elegível ainda tem chance de um equipamento extra: **20% / 35% / 60%** por nível. Veja o catálogo na seção Esquadrões, festivais e reconhecimento.

Quem fugiu ou morreu não recebe a recompensa individual. Um internado que permaneceu ainda pode receber se o grupo vencer. O sorteio extra é salvo no início, sem nova rolagem por consulta ou reinício. Masmorras antigas não ganham saque novo retroativamente.

## Exemplo de avanço
Ana e seu grupo derrotam toda a primeira onda. A passagem libera, mas ninguém recebe recompensa ainda. Ana, primeira participante consciente da formação, envia `/avancar`.

O grupo entra na segunda sala com o HP e a mana que restaram. Depois de vencer essa onda, avança novamente. Na última sala, derrotar apenas o boss não basta se ainda houver outro inimigo vivo. Ao limpar a sala inteira, o tesouro é anunciado e distribuído uma única vez aos participantes elegíveis.

## Quando a sessão é interrompida
Um reinício não refaz a formação, estende o prazo ou renova o tesouro. Uma inscrição já vencida é processada na retomada. Tentativas automáticas com mais de quinze minutos de atraso são marcadas como perdidas, sem abrir portais antigos em sequência.

O administrador pode abrir um portal manual, preservando os requisitos e a janela de cinco minutos. Ele não entra automaticamente: também deve confirmar se quiser participar.

## Memória e linguagem natural
Use `/memoria` ou `/memoria ponte` para consultar registros públicos do próprio grupo. `/rumor` registra uma informação não confirmada durante sessão ativa. Fatos públicos de ambientação são registrados pelo administrador.

Uma mensagem como “lanço uma rajada no inimigo 1” pode gerar uma proposta de comando, sem gasto imediato. Use `/confirmar ID` em até dois minutos ou `/cancelar`. A proposta deixa de valer se o turno ou a cena mudar. Padrões não reconhecidos ficam como intenção narrativa, sem efeito numérico automático.

O mural é compartilhado pela campanha. Quando uma edição termina com sucesso completo ou parcial, ela fica **FINALIZADA** e uma nova edição é oferecida com outro ID. A edição antiga não é apagada nem reapresentada como se nunca tivesse sido concluída.

- `/quests`: edições atuais dos 22 modelos de combate e três de objetivos, com resultados recentes e estados explícitos.
- `/quests diarias`: edições atuais dos 21 modelos de operação diária.
- `/quests historico`: execuções recentes e seus resultados; não confundir o ID público da edição com o ID da execução usado nas provas administrativas.
- `/quest ID`: definição, requisitos, recompensa e estado daquela edição. Uma edição finalizada indica o próximo ID.

## Exemplo

1. O grupo conclui **Q01 — Patrulha de Hage**.
2. A resposta informa que Q01 foi finalizada e apresenta **Q01-N000002**.
3. O mural mostra a nova situação, por exemplo uma patrulha contra saqueadores em outra rota.
5. Ao concluir, essa edição fica finalizada e aparece **Q01-N000003**, respeitando os limites diários.

## Variações controladas

O sistema varia local, situação, ameaça, pessoas envolvidas, título e objetivo narrativo. As investigações recebem pistas próprias da edição, mantendo os comandos `arquivo`, `ponte` e `armazem` na ordem correta. Proteção e resgate/escolta mantêm condições executáveis já aprovadas, em outros contextos. Os inimigos são planejados pelo bestiário e pelas fichas, conforme as regras atuais.

São variações curadas e determinísticas, sem chamada adicional de IA. Consultar a mesma oferta não sorteia outra missão. O catálogo de situações é finito e pode voltar a aparecer depois de outras variações; o sistema não promete infinitas mecânicas inéditas.

A definição da missão iniciada fica congelada no registro da execução. Missões em andamento não são substituídas por uma oferta nova. Um fracasso ou cancelamento reabre a mesma edição, sem conceder recompensas nem avançar a sequência. O sucesso parcial encerra a edição, preservando sua classificação e recompensa parcial.

## Recompensas e limites

A edição original mantém os valores previstos. As renovações preservam requisitos de nível/patente, dificuldade, XP, fama, méritos e condições da modalidade, e concedem ao menos uma estrela por vitória completa. Ouro, itens e bônus opcionais seguem as regras existentes, sem prêmio extra pela renovação.

Renovações e contratos chamados de diários não têm cota diária por jogador ou esquadrão. É possível concluir sucessivas edições do mesmo modelo no mesmo dia, respeitando requisitos e disponibilidade do canal. Cada edição é encerrada e premiada uma vez; a próxima usa outro ID. O descanso é limitado a quatro recuperações por jogador/dia, com renovação à meia-noite de São Paulo.

A renovação não retira retrospectivamente as recompensas únicas das edições originais. A campanha passa a encerrar publicamente cada edição; outros esquadrões participam da edição seguinte, sem recuperar as estrelas da original por repeti-la.

## Estudos Proibidos
Em Aventuras e Quests, abra /menu e escolha Estudos Proibidos para consultar seu progresso e a fila. Envie /selecionar O02 para escolher a edição disponível de Rastro dos Saqueadores. Use /iniciar CÓDIGO quando a expedição for a primeira da fila e o canal estiver livre.

Reúna as três pistas e feche o acordo para concluir a investigação. Sucesso parcial pode premiar a missão, mas deixa o estudo pendente. Se precisar refazer, /selecionar O02 procura a edição renovada. Depois de concluir a investigação, use /selecionar O03 para Caravana Perdida. Resgate as testemunhas e complete a escolta. /estudo-proibido mostra o progresso e os requisitos do ritual.

## Masmorra Demoníaca
Nos Portões da Masmorra, o portal demoníaco tem 10% de chance por tentativa automática às 10h, 14h, 16h e 20h de São Paulo, quando o canal está livre. A chance do portal normal continua a mesma. A inscrição dura cinco minutos após a entrega do aviso. Para aceitar o risco, cada jogador envia /start aceitar.

A dificuldade fica oculta e as criaturas acompanham o nível e o tamanho do grupo. Descanse entre as salas: todas desgastam. A expedição tem três salas, com chefe na última, e pode encontrar demônios de escalão inferior a supremo. Cair a 0 HP encaminha o personagem à Enfermaria, mesmo que o grupo vença. A ficha continua vinculada ao jogador.

Ao cair, o personagem deixa uma cópia demoníaca como receptáculo inimigo. Em futuras masmorras demoníacas, um receptáculo pode aparecer na sala final ao lado do chefe. Ele pode usar técnicas do antigo grimório e poderes do demônio que o possuiu. Sua fala combina traços da ficha original e da entidade. A força dele acompanha a sala, não o nível antigo da ficha.

A vitória final concede 300% do XP de uma missão difícil do seu nível e 4 a 6 vezes os ouros da base, além de tesouros como equipamentos e consumíveis. Há uma rolagem de relíquia para a expedição. Quando cai, ela é vinculada a um sobrevivente elegível sorteado.

| Resultado | Chance |
|---|---:|
| Relíquia inferior | 35% |
| Relíquia intermediária | 20% |
| Relíquia superior | 10% |
| Relíquia suprema | 5% |
| Sem relíquia | 30% |

## Consultas antes e durante o encontro
| Comando | O que mostra |
|---|---|
| /risco | A formação antes do início; depois, o risco de cada personagem, calculado na abertura do encontro. |
| /ataques | Os tipos de ataque, com alcance e custo de mana. |
| /mapa | O terreno da cena, em combates que usam mapa. |
| /zonas e /ameacas | As zonas do encontro e os golpes que os inimigos estão preparando. |

/risco é uma estimativa: não prevê cura, esquiva ou barreira e não garante o resultado. Consultar não gasta turno nem recursos.

# Capítulo 12 — Missões de objetivos

Investigar, proteger, resgatar e negociar.

Estas são adaptações da campanha. Funcionam em **⚔️ Clover — Aventuras e Quests**, com a mesma ficha, formação, aprovação de esquadrão e exclusão de atividades simultâneas das outras quests. Não alteram contratos antigos nem combates em andamento.

## Começar e jogar

1. Consulte `/quests` e `/quest O01` (ou O02/O03).
2. Cada participante envia `/entrar`.
4. `/objetivo` ou `/status` mostra progresso, rodada, vez e opções.
5. Na sua vez, escolha uma das ações abaixo. **Cada ação válida resolve um teste e encerra automaticamente a vez.** Não precisa enviar `/fim` depois dela. `/fim` ou `/passar`, sozinho, passa a vez sem contribuir.

Falas com `/cena texto` não avançam objetivos. Nestas cenas não existem ataques, dano aos personagens, gastos de mana ou uso de técnicas/itens. Integridade é a condição do abrigo/caravana, não o HP de um personagem. Cura não remove internação. Para cancelar, o administrador usa `/encerrar`; não há recompensa. Não existe encerramento por inatividade: se alguém abandonar o chat, o administrador pode cancelar.

A ordem segue a formação inicial, diferente da iniciativa de combate. Cada rodada termina quando todos tiveram sua vez. Os testes mostram d20 + atributo + treinamento; CD 11, exceto negociação CD 12. A IA narra os registros, sem criar pistas, bônus ou resultados por conta própria.

## O01 — Abrigo de Hage

Proteja o abrigo durante **4 rodadas**. Há um civil por participante inicial.

- `/evacuar`: D ou F (o maior); sucesso evacua um civil.
- `/proteger`: V ou P; proteção de 24 dividida pelo tamanho inicial do grupo, ou 12 em caso de falha. Soma durante a rodada.
- `/socorrer`: I ou P; sucesso recupera 10 de integridade dividida pelo tamanho inicial do grupo, até 100.

Ao fim de cada rodada, perigo 22 + d6 menos proteção reduz integridade. Começa em 100; chegar a zero causa fracasso. Após quatro rodadas: todos evacuados é sucesso completo; ao menos um evacuado é parcial; nenhum é fracasso. Objetivo opcional: sucesso completo com integridade mínima de 70.

## O02 — Rastro dos Saqueadores

Investigue por até **4 rodadas**, resgatando os reféns por acordo.

- `/investigar arquivo`: disponível desde a rodada 1.
- `/investigar ponte`: desde a rodada 2.
- `/investigar armazem`: desde a rodada 3.
- `/negociar`: exige duas pistas; usa I, assim como investigação.

Cada personagem tenta cada local uma única vez. Pistas encontradas são públicas; não precisam ser repetidas. Falha na investigação aumenta alerta em 1; negociação falha aumenta em 2. Alerta de 3 + duas vezes o tamanho inicial do grupo causa fracasso.

Acordo com três pistas é sucesso completo; acordo com duas é parcial. Ao esgotar rodadas, duas pistas permitem relatório parcial de inteligência, **sem afirmar que os reféns foram libertados**. Menos de duas pistas é fracasso. Objetivo opcional: acordo completo com alerta máximo de 1.

## O03 — Caravana Perdida

Resgate os viajantes e escolte-os em **6 rodadas**. São necessários tantos resgates e etapas de escolta quanto participantes iniciais.

- `/resgatar`: D ou F; sucesso resgata um viajante.
- `/escoltar`: D ou F; só após todos os resgates; sucesso avança uma etapa.
- `/proteger` e `/socorrer`: iguais ao abrigo.

Perigo por rodada: 12 + d6 menos proteção. Integridade inicial 100. Escolta completa com integridade positiva encerra com sucesso. Integridade zero causa fracasso. Ao final do prazo, pelo menos um viajante resgatado permite sucesso parcial; nenhum é fracasso. Opcional: sucesso completo com integridade mínima de 70.

## Recompensas e reconhecimento

| Resultado | XP de missão individual | Ouro individual | Fama coletiva | Méritos coletivos/pessoais | Estrelas |
| --- | --- | --- | --- | --- | --- |
| Completo | 2 | 25 | 10 | 2 | 0 |
| Parcial | 1 | 10 | 5 | 1 | 0 |
| Fracasso/cancelamento | 0 | 0 | 0 | 0 | 0 |

Opcional completo concede **+5 ouro e +1 mérito pessoal**. Não concede cristais. XP de missão usa a progressão normal; não é XP de atributo.

Participação exige pelo menos uma tentativa válida de objetivo, mesmo falha. Proteção e apoio valem tanto quanto resgate ou investigação. Apenas passar ou falar não concede recompensa. O relatório registra ações, sucessos e contribuição por tipo; não há competição por dano. A distribuição entre esquadrões segue a formação original, sem redistribuir cotas de esquadrões sem representante elegível.

# Capítulo 13 — Arena de Duelos

Consentimento, ranking e consequências não letais.

## Desafios e turnos

PvP consentido, com ficha e recursos reais. `/desafiar Nome` gera um ID; o adversário usa `/aceitar-duelo ID` ou `/recusar-duelo ID` em cinco minutos. `/cancelar-duelo ID` cancela o pedido do desafiante.

A arena informa rodada e vez em `/status`. Use `/grimorio`, `/tecnica ID`, `/usar G02 1` contra o oponente ou `/usar G03 eu` para uma proteção aprendida. Ataques comuns: `/acao atacar 1`, `/acao magia 1` e suas versões básicas. Movimento: `/mover 4`; falas: `/cena texto`; termine com `/fim`. Só o alvo responde `/reagir aceitar`, `esquivar` ou `barreira`, conforme as opções oferecidas.

Os níveis não são igualados. Cada turno tem uma ação e um movimento. Equipamentos passivos valem; consumíveis, poderes de entidades e Selo Arcano ficam fora dos duelos. Áreas atingem o adversário uma vez. Não há bônus conjugal contra o oponente. Só participa quem está livre de encontros, filas e treinos, com mais de 35% do HP máximo e mana positiva.

**Nunca há morte na arena**, nem por intenção letal ou dano massivo. Queda a zero HP causa 24 horas de internação; são 48 horas quando o golpe causa dano efetivo de pelo menos 75% do HP máximo ou excesso de pelo menos 25% além do HP restante. Proteções são descontadas antes. O sistema anuncia entrada, diagnóstico e alta na Enfermaria; cura não antecipa a alta e comandos permanecem bloqueados.

Mana zero não encerra a participação; o duelista continua podendo atacar fisicamente, mover e defender. Magias e barreiras exigem mana suficiente. `/desistir-duelo` permite desistir sem ataque pendente. Recursos gastos permanecem gastos. Não há XP, ouro, méritos, fama, estrelas ou pontos de relação. `/duelos` mostra os últimos resultados. Após 30 minutos sem ação, o duelo é cancelado sem novo dano.

### Resultado da Arena no Boletim
Ao concluir um duelo com vencedor, o Boletim do Reino anuncia quem venceu e qual foi o adversário. O resumo informa rodadas, acertos, dano ao HP, mana gasta e motivo do fim; quando registrado, identifica a técnica que retirou os últimos HP. Mostra a alteração do ranking ou o motivo de não pontuar, e eventual internação.

O Boletim anuncia resultados confirmados da Arena, sem inventar golpes quando houver desistência antes do combate. Avisos clínicos são publicados na Enfermaria.

### Taxa e ranking da Arena
O desafiante precisa de 25 ouros. A cobrança acontece apenas no aceite do adversário e transfere o valor para o Tesouro do Reino. O desafiado não paga. Recusas e expirações não cobram; após o início não há reembolso por desistência, cancelamento ou inatividade. Pedidos antigos preservam a oferta anterior. A taxa não é prêmio do vencedor.

`/rank-arena` mostra os dez primeiros; `/rank-arena 2` abre a página seguinte. `/arena-perfil` consulta seu desempenho, ou acrescente o nome exato de outro personagem. `/duelo ID` detalha um resultado concluído.

Cada jogador começa com 1.000 pontos Elo, fator 32. Entre pontuações iguais, a vitória altera +16/−16. Vencer um adversário com mais pontos vale mais; vencer alguém com menos pontos vale menos. Empates usam resultado 0,5. A ordem considera pontos, vitórias, percentual de vitórias e nome. Níveis não são igualados.

Só o primeiro duelo válido de cada dupla por dia de São Paulo pontua. É preciso ao menos uma tentativa de ataque. Desistir após ataque vale derrota; desistir sem ataque, cancelamento administrativo e inatividade não pontuam. Revanche no mesmo dia continua tendo taxa e registro, mas não novos pontos. Não há premiação automática ou reinício do ranking.

O histórico guarda participantes, nível e esquadrão no início, vencedor, motivo, duração, rodadas, recursos antes/depois, acertos, dano efetivo ao HP, mana gasta, internação, cobrança e variação de pontos. Guarda até as últimas 200 rolagens; os contadores preservam o total completo. Excesso de dano não aumenta a estatística. Pontos, V/D/E e sequências consideram só duelos rankeados; dano, acertos e mana incluem todos os duelos novos. O histórico anterior permanece sem pontuação retroativa.

A ação bônus de poção não está disponível na Arena nesta edição. /acao limpar usa as mesmas regras das aventuras. A ativa da afinidade é um ataque que o oponente pode esquivar ou barrar; veja o capítulo Afinidades.

# Capítulo 14 — Ferimentos e consequências

Incapacidade, risco clínico, internação e recuperação.

## HP zero e mana zero
Mana zero não incapacita, não interna e não encerra a participação; o personagem pode continuar lutando fisicamente ou recuperar mana por item permitido. Queda a zero HP por dano, nos novos combates clínicos, gera internação ou morte conforme o golpe que causou a queda.

A avaliação usa o **dano efetivo após as reduções**, antes de limitar a perda ao HP que restava. O limite não soma todos os golpes recebidos na aventura.

## Quando ocorre morte
Um golpe letal causa morte imediata se o dano efetivo for **igual ou maior que HP atual + HP máximo**. Outros golpes que derrubem a zero HP causam internação. Um golpe não letal nunca mata, mesmo excedendo esse limite.

Com 200/750 HP, o limite fatal é 950. Um golpe letal de 950 causa morte. O mesmo golpe não letal causa internação de 48 horas. Um golpe de 200, sem agravantes, interna por 24 horas.

## Internação de 24 ou 48 horas
A internação moderada dura 24 horas. A grave dura 48: dano efetivo de pelo menos 75% do HP máximo **ou** excesso além do HP atual de pelo menos 25% do HP máximo.

São horas corridas. Cura, poção, descanso, ajuda ou subida de nível não encurtam o prazo. O aviso da Enfermaria informa entrada, condição fictícia e previsão de alta.

## Enquanto estiver internado
Seus comandos são ignorados em todos os grupos, inclusive consultas e comércio. Isso não faz avançar turno nem gasta recursos. O salário continua sendo processado, caso você seja elegível.

A alta é automática, com verificação a cada 30 segundos. Recupera HP e mana e libera os comandos, sem devolver você ao combate do qual saiu. Uma interrupção do serviço não estende o prazo previsto; a alta é processada na retomada ou no próximo comando elegível.

## Descanso fora de encontro
Fora de encontro e de inscrição em masmorra, `/descansar` restaura HP e mana se você estiver apto, até quatro vezes por jogador/dia. A cota renova à meia-noite de São Paulo; `/ficha` e `/perfil` mostram os usos. Pedidos bloqueados ou com recursos já completos não gastam uso. Descanso não reverte morte nem internação. Guardar recursos para reagir continua importante: gastar a última mana em uma barreira pode evitar o golpe e ainda assim incapacitar.

## A morte do personagem
O Boletim do Reino anuncia o óbito do personagem fictício. A ficha permanece registrada e bloqueada; não existe ressurreição automática. Não basta repetir `/criar` para trocar o morto.

Uma exclusão administrativa pode remover o personagem e permitir uma nova criação, sem transferir seu progresso. É uma decisão do organizador, não uma escolha de combate. O apêndice explica a confirmação e os limites dessa operação.

# Capítulo 15 — Treinamento, evolução e carreira

Nível, patente, cargo e estágio têm requisitos distintos.

## Experiência e nível
O personagem evolui do nível 1 ao 100, e cada nível exige mais XP que o anterior: 40 XP no nível 1, 270 no 20, 830 no 50, 3.525 no 80 e 6.600 no 99. O custo é descontado e o excedente permanece. Cada missão paga um XP fixo, conforme o nível mínimo dela: a difícil vale 50 + 5 × nível mínimo, a normal 70% disso e a repetível 60%. Missões muito abaixo do seu nível rendem menos: 60% de 11 a 20 níveis de diferença, 30% de 21 a 30 e 10% acima disso. Em grupo, cada companheiro que terminar a missão soma 5%, até 20%. Encontros livres, eventos e masmorras acompanham o nível do personagem. Vitória parcial paga metade. Não há XP retroativo sem registro.

Cada nível concede **+25 HP máximo**. Do nível 1 ao 100, o HP base passa de 750 a 3.225. Ao subir de nível, HP e mana são recuperados até seus máximos atuais. A morte permanece definitiva e personagens internados recuperam os recursos na alta clínica.

## Marcos de poder
Os valores de cada marco são **ganhos adicionais naquele nível**, e não substituições do que já foi conquistado. A tabela distingue o ganho de dano do seu acumulado. A mana também soma cada ganho ao máximo anterior.

| NV | Dano ganho | Dano acumulado | Mana ganha |
|---|---|---|---|
| 5 | +100 | +100 | +150 |
| 15 | +200 | +300 | +250 |
| 25 | +300 | +600 | +350 |
| 45 | +400 | +1000 | +450 |
| 75 | +500 | +1500 | +550 |
| 85 | +650 | +2150 | +750 |
| 100 | +0 | +2150 | +100 |

O dano acumulado acima é o acréscimo dos marcos, além da fórmula inicial. Não inclui atributo, aprimoramento ou equipamento. Nos níveis 10, 20, 30, 60, 99, você recebe um crédito. `/aprimorar` gasta um para +25 no projétil comum, sem aumentar o básico mágico.

## Treinamento: onde fazer e para que serve

> Trajes, Vigor, resistências e fichas das criaturas: [Combate no estilo D&D 5e](combate-5e.md).

### Onde usar o comando

Treine no grupo **Clover — Fichas e Esquadrões**, usando o mesmo WhatsApp que criou o personagem. Treinamento é uma atividade de preparação fora de encontros; não é uma ação que você usa para ganhar atributo no meio de uma luta.

Envie o comando, a letra do atributo e uma descrição com pelo menos 40 caracteres, tudo na mesma mensagem:

```text
/treinar P Pratico o controle das chamas contra alvos de pedra, mantendo a concentração e a precisão dos disparos.
```

P é o atributo escolhido. Substitua pela letra que deseja desenvolver. Uma descrição maior ou mais bonita não concede pontos extras.

### Mentor sorteado e confirmação

Ao iniciar `/treinar F`, `D`, `V`, `P`, `I` ou `M`, o sistema sorteia um NPC oficial disponível que ofereça o atributo escolhido. A confirmação identifica o personagem, apresenta sua fala e explica o exercício da sessão. A escolha considera a disponibilidade atual do NPC na campanha.

O mentor e o exercício ficam salvos na sessão de uma hora. `/treino` mostra essas informações; consultas, reinício do serviço ou reentrega do mesmo evento não sorteiam de novo. Um novo treino válido pode sortear outro mentor ou repetir o anterior. Se não houver mentor elegível, o treino não começa e nenhuma vaga diária é consumida.

Exemplo:

```text
/treinar I volto a treinar minha inteligência tática em combate
```

Um dos especialistas disponíveis em Inteligência, como Julius Novachrono ou Nozel Silva, confirma e apresenta um exercício tático. As falas são originais da campanha, não citações da obra. Não é necessário responder ao exercício para alterar o temporizador: a conclusão segue a regra de uma hora já existente.

O comando `/treinar-com BC_ID ATRIBUTO | descrição` mantém o mentor explicitamente escolhido. O anúncio de conclusão também identifica o mentor salvo. Treinos já em andamento antes da melhoria seguem normalmente, sem receber um mentor retroativo.

### O que cada treino dá

Cada treino válido inicia uma sessão de **uma hora real**. Somente ao concluir ela concede **1 ponto de XP de treino ao atributo escolhido**. O ponto do atributo só aumenta quando você completa o custo da faixa. Dois treinos não significam dois pontos de atributo.

São **dois inícios de treino de atributo por dia**, no total do personagem, pela data de São Paulo. Os treinos são sequenciais: não é possível iniciar dois ao mesmo tempo. O limite diário renova ao mudar o dia, não a cada 24 horas desde o último treino. Você pode usar os dois no mesmo atributo ou um em cada atributo. Faltar um dia não acumula treinos para depois.

Se concluir dois treinos de Poder, ganha 2 XP de treino em Poder, após duas horas no total. Se concluir um treino de Poder e outro de Inteligência, ganha 1 XP em cada. Esses pontos ficam guardados separadamente na ficha.

### Quanto custa aumentar um atributo

O custo depende do valor atual. Os dias abaixo consideram começar sem XP naquela faixa e dedicar os dois treinos diários ao mesmo atributo.

| Aumento | XP de treino necessário | Dias mínimos nessa faixa |
|---|---|---|
| 0 → 1 | 3 | 2 |
| 1 → 2 | 5 | 3 |
| 2 → 3 | 10 | 5 |
| 3 → 4 | 15 | 8 |
| 4 → 5 | 25 | 13 |

O máximo é **5 por atributo**. Ao subir, o sistema desconta o custo e conserva o excedente. Cada sessão concluída soma só 1 XP. Iniciar o comando ainda não concede o ponto. Treinar não custa ouro nem mana e não concede XP de missão, nível de personagem, patente ou técnica automaticamente.

### Exemplo: Poder de Trevor de 1 para 2

Considere Trevor com Poder 1 e XP de treino 0/5:

1. Primeiro dia: dois treinos de uma hora em P, concluídos um após o outro, deixam o progresso em 2/5. Poder continua 1.
2. Segundo dia: mais dois treinos concluídos deixam 4/5. Poder continua 1.
3. Terceiro dia: a conclusão de um treino completa 5/5. Poder passa para 2 e o progresso da nova faixa fica 0/10.
4. O segundo treino desse terceiro dia ainda pode ser usado. Se for em P, ao concluir essa nova hora ele ficará com Poder 2 e progresso 1/10.

Nesse exemplo, Trevor não sobe de nível de personagem por treinar. Ele aumentou um atributo. Para o nível de personagem, continua precisando do XP de missão indicado em `/perfil`.

### Qual atributo devo treinar?

| Letra | Atributo | Onde o valor é usado |
|---|---|---|
| F | Força | Bônus de acerto e dano dos ataques físicos. |
| D | Destreza | Defesa física, iniciativa, movimento e recursos ligados à esquiva. |
| V | Vigor | +10% de HP máximo por ponto e resistências que usam Vigor. |
| P | Poder mágico | Bônus de acerto e dano mágico; também entra nas fórmulas de certas proteções, curas e controles aprendidos. Não libera essas técnicas sozinho. |
| I | Inteligência | Defesa mágica, investigação na exploração e recursos ligados à barreira. Também é requisito do despertar arcano. |
| M | Mana | Reserva de mana: cada ponto de M acrescenta 100 à mana máxima e atual. Não aumenta o dano diretamente. |

Para um mago ofensivo, P pode ser uma escolha útil; I melhora a defesa mágica e M amplia a reserva. Isso é uma escolha do jogador. A especialização não obriga todos a treinar os mesmos atributos.

### Uma hora ocupado: o que fica bloqueado?

A confirmação mostra o início e o término no horário de São Paulo. Durante essa hora, o personagem fica ocupado: não pode participar de quests ou masmorras, comprar, trocar, descansar, mudar a ficha ou executar outras atividades do RPG. Um administrador também não consegue iniciar um encontro com um personagem em treino na formação.

No grupo de Fichas, você pode consultar `/treino`, `/perfil`, `/nivel` e `/ficha`. Nos outros grupos, o sistema informa que o personagem está treinando e não executa a ação. Isso bloqueia atividades do jogo, não o aplicativo WhatsApp ou conversas entre pessoas.

Após uma hora, o sistema aplica o XP uma única vez e anuncia a conclusão em Fichas e Esquadrões. O relógio automático verifica a cada 30 segundos; se você mandar uma ação após o horário, ela também verifica a conclusão antes de processar. Reiniciar o serviço não apaga o prazo. Se o serviço estiver desligado no término, a conclusão é processada quando ele voltar, sem conceder XP duplicado.

O limite diário considera a data de início. Um treino iniciado às 23h30 termina às 00h30 e usa uma vaga do dia anterior. Não existe comando de encerrar mais cedo para receber o XP. A regra de uma hora é dos treinos de atributo; os treinos arcano e espiritual mantêm suas próprias regras.

### O que muda no combate?

O sistema usa os novos valores automaticamente; não existe um comando para ativar o atributo treinado. Por exemplo, com os demais dados iguais, P de 1 para 2 acrescenta +1 ao bônus de ataque mágico, +100 ao dano bruto do projétil comum e +50 ao básico mágico. Técnicas próprias usam seus multiplicadores e limites normais.

Ganhar 1 XP de treino sem completar a faixa ainda não muda esses valores. Treino também não ignora a defesa do inimigo, a recarga, o custo de mana ou a regra de uma ação principal por turno.

### Outros exemplos de comando

Envie apenas o treino que escolheu, respeitando o total de dois por dia. Os exemplos abaixo não são uma sequência para executar inteira no mesmo dia.

```text
/treinar F Pratico golpes controlados contra um alvo resistente, ajustando a postura e a força aplicada em cada movimento.
```

```text
/treinar I Estudo padrões de circulação de mana e pratico a leitura dos sinais mágicos para reconhecer ameaças com cuidado.
```

```text
/treinar M Pratico a circulação estável da minha mana em exercícios prolongados, buscando sustentar a reserva sem perder o controle.
```

### Como conferir o progresso

Use **`/perfil`** ou **`/nivel`**: a seção de atributos mostra o valor atual, o XP de treino, o custo e quanto falta para o próximo ponto. `/ficha` também mostra o XP de cada atributo. `/atributos` explica as funções gerais.

Não confunda XP de treino com XP de missão. Uma ficha pode ter XP de missão 10/40 para o próximo nível e, ao mesmo tempo, Poder 1 com treino 4/5 para o próximo ponto de Poder.

### Quando não posso treinar?

Treinos são bloqueados durante participação em encontro ativo e depois da inscrição em uma masmorra, inclusive enquanto o portal ainda reúne jogadores. Estar morto ou internado também impede o uso, conforme o bloqueio clínico. Enviar treino em outro grupo, ultrapassar o limite diário, usar descrição curta ou escolher atributo já em 5 não concede XP.

### Quatro usos diferentes da palavra treino

| Nome | Comando ou origem | O que faz |
|---|---|---|
| Treino de atributo | `/treinar LETRA descrição`, em Fichas | Uma hora ocupado; +1 XP ao concluir; dois inícios diários. |
| Bônus de treinamento por nível | Automático, sem comando | Bônus derivado do nível: +2 nos níveis 1–20, +3 em 21–40, +4 em 41–60, +5 em 61–80 e +6 em 81–100. Entra nos testes previstos. |
| Treino arcano | `/treino-arcano descrição`, em Fichas | Após descoberta validada, registra um dos três dias distintos necessários à saga arcana. Não concede XP de atributo. |
| Treino espiritual | `/treino-espiritual descrição`, em Fichas | Exige contrato; soma até +1 de sintonia por dia, sujeito aos limites de sintonia. Não concede XP de atributo. |

São contadores diferentes. Fazer `/treinar P` não conta como um dia de treino arcano, não desenvolve o contrato espiritual e não aumenta o bônus automático de treinamento. Os treinos especiais conservam seus próprios requisitos e validações; consulte as seções de Arcano e Espíritos.

## Patente não é nível
A promoção é **automática**: ela acontece quando você cumpre o nível, os méritos pessoais acumulados e tem esquadrão aprovado. Méritos não são gastos e não é preciso apresentar prova de missão. `/promover` mostra o que falta para a próxima patente.

| Patente | NV mínimo | Méritos |
|---|---|---|
| Aprendiz | 1 | 0 |
| Júnior — 5ª classe | 2 | 2 |
| Júnior — 4ª classe | 6 | 10 |
| Júnior — 3ª classe | 10 | 20 |
| Júnior — 2ª classe | 14 | 35 |
| Júnior — 1ª classe | 18 | 50 |
| Intermediário — 5ª classe | 21 | 75 |
| Intermediário — 4ª classe | 25 | 100 |
| Intermediário — 3ª classe | 29 | 130 |
| Intermediário — 2ª classe | 33 | 160 |
| Intermediário — 1ª classe | 37 | 200 |
| Sênior — 5ª classe | 41 | 250 |
| Sênior — 4ª classe | 47 | 310 |
| Sênior — 3ª classe | 53 | 380 |
| Sênior — 2ª classe | 59 | 460 |
| Sênior — 1ª classe | 65 | 550 |
| Grande Cavaleiro Mágico | 71 | 700 |

As provas de missão continuam valendo para estágio mágico, saga e cargos. Cada uma exige vitória elegível, sem fuga, e só pode ser usada uma vez. Consulte os IDs recentes em `/carreira`.

Operações de nível mínimo 10 exigem Júnior 5ª; 30, Intermediário 5ª; 50, Sênior 5ª; 75, Grande Cavaleiro. Cumprir o nível sozinho não ignora a patente.

## Capitão, vice e Rei Mago
Vice exige NV65, Sênior 1ª, 550 méritos e prova de missão NV40+. Capitão exige NV71, Grande Cavaleiro, 700 méritos e prova NV40+. Ambos dependem de nomeação e vaga no próprio esquadrão.

Rei Mago exige NV100, Grande Cavaleiro, 1.500 méritos, ser capitão, saga de sucessão, três vitórias em missões NV41+, prova NV90+ e vaga no cargo único. A sucessão tem etapa narrativa validada a partir de NV91, com 1.000 méritos e prova NV90+.

Os cargos permitem registrar ordens de esquadrão ou de reino e alteram o salário. Não concedem dano, itens livres ou administração do sistema. Uma nomeação superior libera o posto anterior. Não há transferência, demissão ou rebaixamento automático de cargos.

## Estágios e reconhecimento arcano
O estágio inicial é 9; avaliações podem levá-lo até 0. Cada etapa exige nível, soma de atributos e vitória apropriada, validada pelo administrador. Uma vitória só vale uma vez nessa trilha.

| Estágio | NV mínimo | Soma dos atributos |
|---|---|---|
| 8 | 10 | 3 |
| 7 | 20 | 5 |
| 6 | 30 | 7 |
| 5 | 40 | 10 |
| 4 | 50 | 13 |
| 3 | 60 | 16 |
| 2 | 70 | 20 |
| 1 | 85 | 25 |
| 0 | 100 | 30 |

Os benefícios do estágio são permanentes e cumulativos. O estágio 9 é inicial e a progressão preserva a escala de domínio reconhecido.

| Estágio | Benefício novo |
|---:|---|
| 8 | +50 mana máxima |
| 7 | 5% de redução no custo dos feitiços |
| 6 | +50 dano mágico |
| 5 | +1 defesa mágica |
| 4 | +100 mana máxima |
| 3 | +5% de redução adicional no custo dos feitiços |
| 2 | +100 dano mágico |
| 1 | +1 precisão mágica |
| 0 | +150 dano mágico e +200 mana máxima |

No estágio 0, o total é +350 mana máxima, +300 dano mágico, 10% de redução de custo, +1 defesa mágica e +1 precisão mágica. A economia vale para ataques mágicos comuns e técnicas do grimório, arredondando o custo para cima e acumulando com a redução de quatro folhas. O ataque mágico básico usa sua fração habitual do dano. Custos próprios de disciplinas, itens e vínculos permanecem conforme suas regras. Os bônus de mana são creditados uma única vez por marco. Consulte /perfil para os valores acumulados.

Arcano é independente do estágio numérico. O caminho implementado exige descoberta validada; treinamento em três dias distintos após a descoberta; I≥2 e P≥2; validação do treino; outra vitória em contrato NV20+ como prova prática. Descoberta, treino e prova usam vitórias diferentes.

`/treino-arcano` aceita descrição de pelo menos 40 caracteres, uma vez por dia, sem XP extra. O administrador avalia a coerência; escolher uma magia ou alcançar estágio 0 não concede Arcano automaticamente.

## O Selo Arcano
Após o despertar, `/acao arcana 1 descrição` usa uma ação e 250 mana, a até 10 m. Exige ataque mágico e pode ser esquivado. Ao acertar, o alvo perde seu próximo turno, sem dano do selo.

O próximo uso pessoal fica disponível na rodada de uso +4; o alvo fica protegido contra novo selo até essa rodada, inclusive de outro jogador. Erro gasta ação, mana e recarga. O selo não autoriza ignorar imunidades ou vencer qualquer demônio por narrativa.

## Cerimônia de posse
Quando um jogador assume como vice-capitão, capitão ou Rei Mago, o Boletim do Reino publica uma cerimônia escrita para aquele personagem, com sua magia, seu esquadrão e sua história.

# Capítulo 16 — Despertares pessoais

Missões próprias com evidência e validação.

O despertar transforma a trajetória do personagem em uma batalha exclusiva. Há três etapas, liberadas nos níveis **30, 60 e 90**, nessa ordem. Chegar ao nível permite a análise: o bônus só é recebido depois de vencer a missão pessoal e escolher a recompensa.

## O que os agentes analisam

O sistema consulta os registros reais do personagem em **quests e masmorras concluídas**, com participação elegível. São necessárias pelo menos **três execuções distintas**, contendo ao menos **duas ações mecânicas e uma encenação**. Histórico inventado na hora, missões de outros jogadores e missões pessoais anteriores não comprovam esses requisitos.

A história informada na ficha ajuda a contextualizar a origem e o objetivo. As escolhas feitas em jogo mostram como o personagem realmente se comporta: proteger pessoas, assumir riscos, priorizar objetivos ou demonstrar lealdade. Falas são intenções de interpretação; não comprovam automaticamente o que aconteceu. A personalidade proposta pela IA é uma hipótese narrativa sobre o personagem, baseada nos registros citados.

Nos níveis 60 e 90, é necessário haver também um novo registro elegível posterior à recompensa da etapa anterior. O sistema não concede os três despertares usando somente o mesmo passado.

## Quando a missão fica disponível
O histórico elegível e o nível da próxima etapa permitem a análise do despertar. Quando a missão estiver disponível, o personagem recebe um aviso em Clover - Despertar. Consulte /despertar missao. A origem informada na ficha contextualiza a missão, mas não substitui experiências registradas.

## Como jogar

1. Em **Clover - Despertar** (ou, para consulta, **Fichas e Esquadrões**), use `/despertar` para ver as três etapas.
2. Use `/despertar missao` para consultar título, objetivo, interpretação narrativa e referências da próxima missão.
3. Quando estiver livre e tiver esquadrão aprovado, vá a **Clover - Despertar** e envie `/iniciar-despertar`.
4. Lute sozinho com os comandos normais de combate: `/usar`, `/acao`, `/mover`, `/reagir` e `/fim`. O `/menu` mostra o que cabe na sua vez. Depois de vencer uma fase, use `/avancar`. `/cena texto` serve para falar com o rival.
5. Após vencer a última fase, permaneça em **Clover - Despertar** e escolha `/despertar refinamento`, `/despertar vitalidade` ou `/despertar mana`.

A missão usa uma sessão própria em **Clover - Despertar**, independente de Aventuras e Masmorras. Há uma missão pessoal por vez nesse grupo; os demais aguardam. Aventuras de outros jogadores continuam normalmente, mas o dono do despertar não pode participar de outra atividade ao mesmo tempo. Outros jogadores não entram na missão exclusiva. Treino, enfermaria e atividades simultâneas continuam bloqueando a entrada. Não há cota diária de tentativas da missão aprovada. A derrota não concede o despertar, mas também não mata nem interna: HP e mana voltam ao valor do início. Você pode tentar de novo, e cada derrota na mesma etapa deixa os inimigos 10% menos resistentes, até o limite de 40%.

### As fases

| Fase | Etapas | O que acontece |
| --- | --- | --- |
| Provação | 30, 60 e 90 | Duas criaturas atacam primeiro. |
| Rival | 30, 60 e 90 | Duelo contra o rival. A partir do NV60, ele ataca pela sua defesa mais fraca sempre que possível. |
| Despertar | 60 e 90 | O rival volta mais forte; no NV90, na forma de um chefe do bestiário. Antes dela, você recupera até 35% do HP e da mana. |

Depois da vitória, `/despertar poupar` ou `/despertar finalizar` registra o desfecho da história. É opcional e não muda o bônus.

## Recompensas

Uma escolha permanente por etapa. Os valores são adicionais aos atributos e recursos já existentes.

| Etapa | Refinamento | Vitalidade | Reserva de mana |
| --- | --- | --- | --- |
| Nível 30 | +50 de dano mágico | +100 HP máximo | +100 mana máxima |
| Nível 60 | +100 de dano mágico | +200 HP máximo | +150 mana máxima |
| Nível 90 | +150 de dano mágico | +300 HP máximo | +200 mana máxima |

Refinamento aumenta o bônus mágico usado pelas técnicas que já consideram esse atributo; não altera ataques básicos nem concede uma técnica nova. Vitalidade e mana aumentam também a reserva atual correspondente quando ela está acima de zero, respeitando o novo máximo. Não ressuscitam nem despertam incapacitados.

As escolhas podem ser iguais ou diferentes nas três etapas. Se escolher sempre Refinamento, o total será +300 de dano mágico; sempre Vitalidade, +600 HP máximo; sempre mana, +450 mana máxima. A escolha não pode ser repetida na mesma etapa.

A missão pessoal não distribui XP, ouro, itens, fama, méritos ou estrelas extras e não serve como prova comum de promoção, saga ou evolução espiritual. Folhas, Arcano e contratos seguem seus próprios requisitos.

## Exemplo

Akira chega ao nível 30 depois de proteger aldeões em duas quests e declarar, numa masmorra concluída, que não abandonaria companheiros. Os registros fundamentam a hipótese de que seu ideal de proteção supera seu medo de fracassar. O agente cria **As brasas que protegem a aldeia**, uma batalha contra um rival que perdeu a família num ataque que Akira não conseguiu impedir.

A IA não declara que Akira já venceu nem altera sua personalidade. O jogador interpreta a reação e vence a luta. Depois da vitória, pode escolher Vitalidade +100. No nível 60, novas experiências após essa conquista fundamentarão a etapa seguinte.

# Capítulo 17 — Esquadrões e reconhecimento

Representação, feitos, cargos e boletins.

## Os nove esquadrões
| Esquadrão | Identificador |
|---|---|
| Touro Negro | touros-negros |
| Amanhecer Dourado | alvorecer-dourado |
| Águia Prateada | aguias-de-prata |
| Leões Carmesins | leoes-carmesins |
| Rosa Azul | rosa-azul |
| Louva-a-Deus | louva-a-deus-verdes |
| Pavão Coral | pavoes-corais |
| Orca Púrpura | orcas-purpuras |
| Cervo Ciano | cervos-cianos |

No grupo de fichas, consulte `/esquadroes` e envie `/esquadrao touros-negros`. O pedido precisa de aprovação administrativa. `/esquadrao`, sem argumento, mostra sua situação. Um personagem pertence a um esquadrão; não há transferência automática.

A seleção representa a participação no mundo da campanha. Não há restrição automática de gênero ou origem social. Capitão e vice são postos do esquadrão, não permissões de administrador do software.

## Missões de equipes mistas
Jogadores de esquadrões diferentes podem compor a mesma formação. A divisão coletiva é fixada no início pela quantidade de representantes: fama e méritos coletivos são proporcionais; o arredondamento preserva o total anunciado.

As estrelas previstas são integrais para cada esquadrão elegível, uma vez por contrato. Méritos pessoais são concedidos individualmente a participantes elegíveis. Derrota, cancelamento ou retirada total não concedem os ganhos coletivos.

Se todos os representantes de um esquadrão fugirem ou ficarem inelegíveis por morte, sua cota é perdida e não redistribuída. Um internado que não fugiu ainda pode contar quando a equipe vence.

## Exemplo de representação
Ana e Bruno representam o Touro Negro; Clara, a Rosa Azul. Uma missão prevê 30 de fama e 6 méritos coletivos. O Touro Negro recebe 20 e 4; a Rosa, 10 e 2. Se houver uma estrela, cada esquadrão elegível recebe a sua.

O ganho pessoal de méritos é o informado no contrato para cada participante, não a cota coletiva dividida. Encontros livres não concedem fama, méritos ou estrelas de esquadrão.

## Ranking e boletim
`/ranking` ordena por estrelas, depois fama, méritos e nome. Fama não se converte automaticamente em estrelas. O Boletim do Reino publica os esquadrões, seus capitães, vices, estrelas e feitos confirmados no domingo às 10h de São Paulo.

## Ranking do Reino e premiações mensais

O mês segue o horário de São Paulo e encerra à meia-noite do dia 1º seguinte. A primeira apuração encerra em 01/01/2027, às 00h. Os três esquadrões com maior classificação e contribuição positiva premiam os integrantes ativos que contribuíram no período e permanecem no esquadrão. Os dez jogadores com maior pontuação positiva recebem o prêmio individual. Os dois prêmios acumulam.

| Colocação | Baú | Lendário | Raro | Incomum | Consumíveis | Ouro |
|---|---|---:|---:|---:|---:|---:|
| Esquadrão 1º | B71 | 5% | 15% | 30% | 35% | 15% |
| Esquadrão 2º | B72 | 3% | 12% | 25% | 40% | 20% |
| Esquadrão 3º | B73 | 1% | 9% | 20% | 45% | 25% |
| Individual 1º | B74 | 10% | 20% | 25% | 30% | 15% |
| Individual 2º–3º | B75 | 5% | 15% | 25% | 35% | 20% |
| Individual 4º–10º | B76 | 2% | 10% | 23% | 40% | 25% |

Cada prêmio entrega um baú pessoal ao inventário. Use /abrir-bau ID em Fichas ou Mercado. O sorteio concede uma recompensa: equipamento de masmorra da raridade sorteada, cinco poções de HP ou mana, ou ouro (B71: 3.000, B72: 2.000, B73: 1.000, B74: 5.000, B75: 3.000, B76: 1.500). Se faltar espaço, o resultado fica reservado até o jogador liberar a mochila. O baú é consumido uma vez na entrega. Os recibos de premiação já entregues continuam no histórico. O fechamento mensal registra a classificação e os baús uma única vez, com histórico guardado e resultado no Boletim do Reino. O Festival das Estrelas conserva a classificação acumulada da campanha.

A janela habitual dos feitos vai de domingo às 10h até domingo às 10h. O MVP usa outra janela, explicitada abaixo. Salários e óbitos também são publicados no Boletim, em avisos próprios.

## MVP da semana
O reconhecimento considera a última semana completa de segunda às 00h até a segunda seguinte às 00h, sem incluir esse último instante, em São Paulo.

| Conquista | Pontos |
|---|---|
| Cada mérito pessoal ganho | 5 |
| Quest concluída | 10 |
| Masmorra NV1 / NV2 / NV3 | 10 / 25 / 50 |

Masmorra não soma também o bônus de quest. Seus méritos contam separadamente. Cada execução entra uma vez por jogador elegível, com vínculo comprovado. Empates compartilham o título; sem pontuação positiva, não há vencedor.

Quatro méritos, uma quest e uma masmorra NV2 rendem **55 pontos**. O título é honorífico: não concede XP, ouro, itens ou estrelas automaticamente.

O boletim de domingo anuncia esse período já encerrado, sem contar o domingo ainda em andamento.

# Capítulo 18 — Relações e casamento

Vínculos, consentimento, celebração e custos.

## Relações e casamento
Cada vitória conjunta em aventura, quest ou masmorra dá 1 ponto para cada par de personagens de sexos opostos, vivos e que não fugiram. Uma quest conta uma única vez. Derrotas, cancelamentos e mensagens não dão pontos; não existe crédito retroativo. Consulte `/relacao Nome`. A meta de 500 exige 500 vitórias conjuntas.

Com 500 pontos, ambos solteiros, disponíveis, vivos e fora da enfermaria, um envia `/casar Nome | ouro` na Igreja do Reino. O destinatário aceita com `/aceitar-casamento ID` em até dez minutos ou recusa com `/recusar-casamento ID`. O remetente pode `/cancelar-casamento`. Os dois precisam concordar. O casamento é anunciado no Boletim; consulte `/casamento`.

Cônjuges presentes e ativos no mesmo encontro ganham +2 nas jogadas de ataque físico e mágico, incluindo técnicas e itens que testam acerto. Não aumenta dano ou defesa. Ausência, fuga, zero HP/mana e internação suspendem o bônus. Morte encerra o vínculo.

## Alianças e celebração
Além dos 500 pontos, quem faz o pedido paga o casamento: `/casar Nome | ouro` custa 1.000 moedas de ouro, com aliança de ouro e cerimônia tradicional. `/casar Nome | diamante` custa 2.500 moedas no total, incluindo aliança de diamante e cerimônia de gala.

O valor e o pagador aparecem no pedido. A cobrança acontece uma única vez, junto do aceite, com nova verificação do saldo; insuficiência de ouro impede o casamento. Recusa, cancelamento e expiração não cobram. A gala recebe anúncio detalhado no Boletim, com decoração luxuosa, entrada solene e banquete. Ambos os pacotes concedem o mesmo bônus conjugal; a aliança não é um item negociável e não dá outros atributos. `/casamento` mostra a escolha registrada. Casamentos anteriores não recebem cobrança retroativa; pedidos anteriores devem ser refeitos.

# Capítulo 19 — Ouro, comércio e equipamentos

Mercado, trocas, impostos, poções e preparação.

## Um saldo, uma moeda
Uma moeda do saldo existente vale **um ouro**. Você começa com zero e ganha por vitórias, bônus de masmorras e salário do esquadrão. Para consultar, use `/inventario`.

Uma vitória normal paga 25 ouros; difícil, 50, antes do bônus da patente. Aprendiz recebe a base; Júnior, +10%; Intermediário, +25%; Sênior, +50%; Grande Cavaleiro, +100%, arredondando para baixo. Quem foge ou está morto não recebe a recompensa individual.

## Salário diário
Personagens vivos com esquadrão aprovado recebem às **12h de São Paulo**. Vale o maior valor aplicável entre patente e cargo oficial; os valores não somam.

| Hierarquia | Ouros por dia |
|---|---|
| Aprendiz | 10 |
| Júnior: 5ª → 1ª | 15 / 20 / 25 / 30 / 35 |
| Intermediário: 5ª → 1ª | 40 / 45 / 50 / 55 / 60 |
| Sênior: 5ª → 1ª | 65 / 70 / 75 / 80 / 85 |
| Grande Cavaleiro | 100 |
| Vice-capitão | 150 |
| Capitão | 200 |
| Rei Mago | 300 |

Internados recebem; mortos e candidatos com ingresso pendente não. Ingressos e promoções posteriores à folha só afetam o próximo pagamento. Não há salário acumulado de dias antigos em caso de indisponibilidade. Na primeira ativação após o meio-dia, a folha começa no dia seguinte.

`/salario`, no grupo de fichas, mostra valor previsto e último recibo. O Boletim do Reino publica os beneficiários, os valores individuais e o total pago após a confirmação da folha.

## Comprar e vender
No **Mercado do Reino**:

```text
/loja
/item I02
/comprar I02 1
/vender I02 1
```

A compra debita o total do seu ouro e transfere esse valor ao tesouro do Reino. A recompra paga ao jogador com recursos do tesouro; se necessário, a diferença é emitida e registrada no extrato do Reino. Quantidade de 1 a 99, limitada a 99 unidades compráveis do mesmo item no inventário. É permitido comprar antes do nível exigido, mas não usar ou equipar antes dele. A loja recompra somente seus próprios itens por metade do preço, arredondada para baixo.

## Equipar é uma decisão de preparação
No grupo de fichas, use `/equipar I02`, `/desequipar arma` e `/equipamentos`. Você dispõe de uma arma/foco, uma proteção corporal, dois acessórios, uma ferramenta e uma joia. Use `acessorio1` ou `acessorio2` para escolher o espaço.

Compras, vendas e trocas são bloqueadas enquanto você participa de encontro ou está inscrito em um portal. Itens equipados precisam ser retirados antes da venda, mesmo quando há cópias. Guardar um objeto na bolsa não concede seu bônus.

## Tetos de equipamento
| Benefício | Teto total |
|---|---|
| Acerto físico / mágico | +2 em cada teste |
| Defesa física / mágica | +2 em cada defesa, incluindo fumaça |
| Dano adicional | +50 por ataque e alvo atingido |
| Mana máxima | +200 |

Dano adicional entra **depois dos multiplicadores da técnica e antes das reduções**. Equipar mana máxima não recupera mana; retirar limita a reserva atual ao novo máximo. Cópias do mesmo ID não ocupam dois espaços.

> **Antes de gastar.** Consulte `/item ID`: preço, origem, nível, espaço, custo e efeito são fixos. O nome do equipamento não autoriza usos mecânicos adicionais. Vassouras e ocultação têm efeitos limitados à exploração nesta versão.

## Ativações e consumíveis
No próprio turno do encontro, `/usar-item P01` ou `/usar-item I11 1` consome a ação principal. Ferramentas precisam estar equipadas. Falhar no ataque gasta ação, mana e tentativa.

Pelo comando /usar-item há uma poção por encontro, compartilhada entre HP e mana; uma absorção compartilhada entre urna e sifão; uma tentativa de faca; uma barreira de ferramenta; uma fumaça. Poção e fumaça consomem uma unidade. Nenhum item acorda um personagem inconsciente ou reduz internação.

Na exploração, uma ferramenta por personagem e sala prepara o próximo `/explorar`, por até três minutos. Não permite repetir investigação. O benefício deixa de valer ao mudar de sala ou iniciar o combate.

## Exemplo de compra e preparação
Akira já acumulou 125 ouros em aventuras e salários. Ele compra uma Varinha Mágica por 50 e uma Poção de Mana por 75. O saldo fica em zero; ambos os objetos entram no inventário.

No grupo de fichas, equipa a varinha como arma/foco. Seu ataque mágico passa de d20+3 para d20+4 no nível 1. O dano da Rajada permanece 300: a varinha melhora acerto, não Poder ou dano.

Depois de entrar no encontro, não pode vender ou trocar a varinha. Se usar a poção por /usar-item, gasta sua ação para recuperar até 100 mana, limitada ao máximo. Ainda precisa estar consciente, e não poderá repetir a categoria pelo comando /usar-item nesse encontro. A alternativa /acao-bonus mantém seu próprio limite por turno e exige estoque.

Se decidir revender a varinha mais tarde, precisa esperar o encontro terminar e desequipá-la. Recebe 25 ouros, não os 50 pagos na compra. Comprar e vender não cria dinheiro adicional.

## Onde consultar o catálogo
Os preços e fichas de todos os itens disponíveis estão na seção Esquadrões, festivais e reconhecimento. O catálogo distingue **loja**, **exclusivos de masmorra** e **referências reservadas**. Grimórios, armas de antimagia e artefatos sem regras não são mercadorias comuns.

## Trocas entre jogadores
No Mercado, `/trocar Yuna | I02 1 | ouro 100` oferece um item e pede 100 ouros. Você também pode combinar listas: `/trocar Yuna | I02 1, ouro 20 | I04 1, ouro 10`. Use nada em uma lista para propor doação com aceite.

A proposta mostra o ouro bruto, a taxa e o valor líquido antes da confirmação. Propostas anteriores à implantação dos impostos precisam ser refeitas para revisar a tributação. O destinatário confirma `/aceitar-troca ID` em até dez minutos ou recusa `/recusar-troca ID`. O remetente pode `/cancelar-troca ID`; `/trocas` lista pendências. Propostas não reservam recursos: no aceite, saldos e inventários são revalidados. Uma falha impede toda a operação.

Presentes imediatos, sem contrapartida: `/presentear Yuna | I02 1` e `/enviar-ouro Yuna | 100`. Confira o nome antes de enviar. Ambos devem estar vivos, disponíveis e fora da enfermaria, encontros ou inscrições. Itens equipados não podem ser enviados. Somente itens cadastrados de loja ou masmorra; não se negociam técnicas, espíritos ou grimórios.

Limites: cinco propostas enviadas por jogador, doze termos por oferta, 99 unidades por item após a transferência e até um milhão de ouros por lado. Trocas que envolvem itens e ouro recolhem 10% do ouro de cada lado ao tesouro. Presentes de ouro recolhem 5%; ofertas apenas de ouro também usam 5%, inclusive em /presentear. A taxa é descontada do valor enviado e arredondada para cima por lado, sem aumentar o débito do remetente. Trocas sem ouro não pagam imposto. Exemplo: 100 ouros em troca de item entregam 90 ao recebedor e 10 ao Reino; presente de 100 entrega 95 e 5. Enviar apenas 1 ouro recolhe 1 de imposto e entrega zero ao destinatário, devido ao arredondamento. Operações concluídas antes da regra não são tributadas retroativamente. Não há emissão de ouro. A aba Economia conserva o extrato e o histórico de itens transferidos.

## Banco do Reino
No grupo Banco, use /depositar VALOR para guardar ouro da carteira e /sacar VALOR para devolvê-lo à carteira. /saldo-banco mostra o saldo e /extrato-banco mostra as movimentações. O rendimento é de 1% por período completo de 24 horas da base remunerada, em moedas inteiras e condicionado à reserva do Tesouro.

## Mega da Virada Clover
Um sorteio por ano, no grupo Banco. Os bilhetes são vendidos de 15 de dezembro até 31 de dezembro às 21h, horário de São Paulo, quando acontece o sorteio.

| Regra | Valor |
|---|---|
| Preço do bilhete | 250 moedas, pagas da carteira |
| Limite | 5 bilhetes por ficha em cada edição |
| Prêmio | 25.000 moedas do Tesouro mais toda a arrecadação |
| Ganhador | Um único bilhete, entre os que foram vendidos |

`/mega` mostra a edição e o prêmio atual. `/comprar-bilhete` compra um bilhete e `/comprar-bilhete 3` compra três. `/meus-bilhetes` mostra seus números. O prêmio cai na carteira do ganhador. A edição só abre quando o Tesouro tem as 25.000 moedas da reserva.

## Tesouro e carteira
`/tesouro` mostra o saldo do Tesouro do Reino. `/gastos` mostra o saldo da sua carteira.

## Joias do baú final
A vitória final em uma masmorra dá a cada jogador elegível uma rolagem individual de joia. Em Fichas e Esquadrões, use /equipar ID e /desequipar joia. Há um espaço de joia, e seus bônus aparecem separados dos atributos treinados em /ficha.

Uma incomum dá +1 em um atributo. Uma rara dá +2 em um ou +1 em cada um de dois. Uma lendária dá +3 em um ou +1 em cada um de três.

| Masmorra | Incomum | Rara | Lendária | Sem joia |
|---|---:|---:|---:|---:|
| NV1 | 25% | 0% | 0% | 75% |
| NV2 | 30% | 8% | 0% | 62% |
| NV3 | 30% | 15% | 3% | 52% |

# Capítulo 20 — Profissões, coleta e fabricação

Materiais, receitas e comércio entre jogadores.

## Escolher e acompanhar
Use os comandos em Fichas e Esquadrões ou no Mercado do Reino. Uma profissão fica ativa por personagem; o nível profissional é independente do combate. Não é necessário ter profissão para comprar, vender ou trocar materiais e produtos.

```text
/profissoes
/profissao herbalista
/profissao
```

| Profissão | Atividade e fornecedores |
|---|---|
| Herbalista | Coleta ervas, flores, raízes e madeira no Bosque de Hage e nos Campos de Kikka. |
| Minerador | Extrai ferro, cobre e sílica na Mina de Clover; cristais e aço-mana nas Galerias de Cristal. |
| Alquimista | Compra plantas e materiais minerais para fabricar poções de HP, mana e frascos de fumaça. |
| Ferreiro | Compra metais, cristais e madeira para fabricar armas e proteções. |

## Nível e experiência

| Nível profissional | Grau |
|---|---|
| 1–10 | Aprendiz |
| 11–20 | Praticante |
| 21–30 | Profissional |
| 31–40 | Especialista |
| 41–50 | Mestre |

Cada avanço exige 30 + 5 × nível atual de XP. Trabalhos adequados concedem o XP indicado na consulta. Dez níveis acima do requisito, o XP cai pela metade; vinte níveis acima, deixa de conceder XP. Continua sendo possível produzir. Vendas, presentes, trocas e compras não concedem XP profissional. NV50 é o limite.

No NV21, /ramo-profissao NOME escolhe um ramo permanente para aquela profissão. O ramo dá +20% de XP nas atividades correspondentes; em coleta também acrescenta uma unidade do primeiro material. Não bloqueia outras receitas. Herbalista: medicinal ou botanica; Minerador: metais ou cristais; Alquimista: vitalidade ou mana; Ferreiro: armas ou protecoes.

## Trabalhos com tempo

```text
/locais-coleta
/coletar H01
/profissao
/recolher
```

Fabricantes consultam /receitas e iniciam com /fabricar A01 ou /trabalhar ID. São 54 trabalhos, incluindo 12 receitas exclusivas avançadas de Ferreiro e Alquimista. Apenas um trabalho pode ficar pendente. Cada personagem pode iniciar seis trabalhos por dia, contando todas as profissões, com renovação à meia-noite de São Paulo. A duração varia de 15 a 60 minutos.

Ingredientes são consumidos no início. Nenhum produto ou XP é concedido antes do prazo. Após o prazo, /recolher entrega os produtos e o XP uma única vez. A passagem do tempo não recolhe automaticamente. Trabalhos ficam preservados após reinício. Podem continuar enquanto o jogador realiza outras atividades, mas iniciar e recolher exige estar livre de combate, treino e internação. O limite de inventário é 99 por item; se ficar cheio, libere espaço e recolha novamente.

/cancelar-trabalho confirmar encerra sem produto ou XP. Não devolve ingredientes ou utilização diária. /trocar-profissao NOME confirmar muda a profissão ativa depois de sete dias desde a escolha anterior, sem trabalho pendente. Níveis e ramos de todas as profissões são preservados.

O Natal em Dobro também se aplica ao XP profissional: o fator é calculado pelo término previsto do trabalho e registrado no início. Recolher depois não altera o fator. Materiais e produtos não são duplicados.

## Comércio entre jogadores
Materiais e produtos usam o inventário comum. Consulte /inventario e /item ID. Não são vendidos nem recomprados pela loja do reino. Negocie preços diretamente; os impostos existentes continuam: 10% sobre ouro em troca com itens, 5% sobre presente de ouro, permuta sem ouro isenta.

```text
/trocar Nome | M01 3 | ouro 20
/trocas
/aceitar-troca P000001
```

Trocas exigem aceite do destinatário e revalidam estoque, saldo e espaço. Uma proposta não reserva recursos. O exemplo de ID de proposta deve ser substituído pelo ID recebido. Presentes usam /presentear Nome | M01 3.

## Matérias-primas como prêmios e tesouros
Novas quests, missões de objetivos, masmorras e atividades de eventos também premiam lotes variados de materiais cadastrados. Não é necessário escolher uma profissão para receber, guardar ou negociar esses recursos. A origem pode ser exploração, recuperação de suprimentos ou pagamento da missão; não depende de retirar componentes de um inimigo.

| Atividade | Materiais e entrega |
|---|---|
| Quests | Pelo menos dois tipos por lote; a região e o nível mínimo da missão orientam os materiais. Entrega na vitória aos participantes elegíveis. |
| Missões de objetivos | Suprimentos adequados ao tema. Sucesso parcial entrega metade da quantidade, arredondada para baixo, com mínimo de uma unidade por tipo. Exige contribuição válida. |
| Masmorra nível 1 | Lote de três tipos ligados às ruínas, podendo conter um fragmento adicional, além dos prêmios anteriores. Apenas na conclusão final. |
| Masmorra nível 2 | Lote de ruínas com pelo menos um componente raro. Apenas na conclusão final. |
| Masmorra nível 3 | Pode incluir aço-mana e cristais lapidáveis, com pelo menos um componente raro. Apenas na conclusão final. |
| Atividades de eventos | Lotes temáticos entregues na conclusão elegível da atividade; independem do pagamento posterior do ouro pelo Tesouro. Abrir um evento não entrega materiais. |

Florestas favorecem ervas, raízes e madeira; temas botânicos, plantas; minas e forjas, metais e sílica; ruínas, minerais e cristais. Operações com nível mínimo mais alto e masmorras superiores ampliam o conjunto para componentes raros. Os doze materiais possuem aplicação nas receitas existentes, incluindo M09 Fragmento de mana recuperado. Não há material novo sem receita.

O lote é definido e registrado na formação da atividade. Reiniciar, consultar ou repetir a entrega não refaz o sorteio nem repete o prêmio. Masmorras não entregam materiais ao passar de sala ou ao derrubar somente o boss: é necessário concluir toda a onda final. Sem entrega em derrota, fuga ou cancelamento. Materiais não concedem XP profissional e não são duplicados pelo Natal em Dobro.

Matérias-primas de quests, missões, masmorras e eventos não têm cota diária por personagem. Cada atividade elegível entrega seu lote uma vez; inventário cheio mantém o excedente guardado para recolhimento. Profissões de coleta mantêm seus seis trabalhos por dia, como regra separada das recompensas de aventuras.

O inventário comporta 99 unidades por material. Excedentes ficam guardados com recibo; libere espaço e use /recolher-materiais em Fichas ou no Mercado, fora de atividades incompatíveis. Esse comando não exige profissão e não concede XP. A retirada pode ser repetida para recolher o restante, sem duplicar unidades.

Encontros já iniciados mantêm o prêmio anterior: os que possuíam apenas fragmentos continuam com esses fragmentos; missões e eventos antigos não ganham sorteio retroativo. Equipamentos, tesouros, orçamento festivo e moedas mantêm suas regras próprias.

## Produtos e uso
Poções básicas fabricadas recuperam 150 HP ou 100 mana; elixires, 300 HP ou 200 mana; essências, 500 HP ou 350 mana. Cada produto tem requisito de nível de combate para uso, independente do nível necessário para fabricá-lo. /usar-item usa a ação e o limite de categoria por encontro; /acao-bonus usa uma poção por turno em Aventuras e Masmorras, sem ação extra de ataque. Não há uso na Arena, ressurreição ou alta antecipada. Armas e proteções usam os espaços e tetos existentes, sem conceder magias.

## Trabalhos e receitas

### Herbalista

| ID | Trabalho | NV | Minutos | Ingredientes | Produto |
|---|---|---:|---:|---|---|
| H01 | Bosque de Hage: ervas | 1 | 15 | Coleta | 4 Erva medicinal (M01) |
| H02 | Bosque de Hage: madeira | 1 | 15 | Coleta | 4 Madeira resistente (M07) |
| H03 | Campos de Kikka: flores | 11 | 20 | Coleta | 3 Flor de mana (M02) |
| H04 | Bosque de Hage: raízes | 11 | 20 | Coleta | 3 Raiz purificante (M03) |
| H05 | Coleta medicinal selecionada | 21 | 30 | Coleta | 6 Erva medicinal (M01), 2 Raiz purificante (M03) |
| H06 | Coleta botânica selecionada | 21 | 30 | Coleta | 4 Flor de mana (M02), 3 Madeira resistente (M07) |
| H07 | Campos de Kikka: flor de luar | 31 | 45 | Coleta | 2 Flor de luar (M10) |
| H08 | Reserva medicinal profunda | 31 | 45 | Coleta | 5 Raiz purificante (M03), 5 Erva medicinal (M01) |
| H09 | Colheita mestra medicinal | 41 | 60 | Coleta | 8 Erva medicinal (M01), 6 Raiz purificante (M03) |
| H10 | Colheita mestra de luar | 41 | 60 | Coleta | 4 Flor de luar (M10), 5 Flor de mana (M02) |

### Minerador

| ID | Trabalho | NV | Minutos | Ingredientes | Produto |
|---|---|---:|---:|---|---|
| N01 | Mina de Clover: ferro | 1 | 15 | Coleta | 4 Minério de ferro (M04) |
| N02 | Mina de Clover: cobre e sílica | 1 | 15 | Coleta | 3 Minério de cobre (M05), 3 Areia de sílica (M08) |
| N03 | Galerias: cristal bruto | 11 | 20 | Coleta | 3 Cristal bruto (M06) |
| N04 | Veio de ferro selecionado | 11 | 20 | Coleta | 6 Minério de ferro (M04) |
| N05 | Extração de metais mistos | 21 | 30 | Coleta | 6 Minério de ferro (M04), 4 Minério de cobre (M05) |
| N06 | Extração cristalina | 21 | 30 | Coleta | 4 Cristal bruto (M06), 4 Areia de sílica (M08) |
| N07 | Galerias: aço-mana | 31 | 45 | Coleta | 2 Minério de aço-mana (M11) |
| N08 | Galerias: cristal lapidável | 31 | 45 | Coleta | 2 Cristal lapidável (M12) |
| N09 | Extração mestra de aço-mana | 41 | 60 | Coleta | 4 Minério de aço-mana (M11), 6 Minério de ferro (M04) |
| N10 | Extração mestra de cristais | 41 | 60 | Coleta | 4 Cristal lapidável (M12), 5 Cristal bruto (M06) |

### Alquimista

| ID | Trabalho | NV | Minutos | Ingredientes | Produto |
|---|---|---:|---:|---|---|
| A01 | Tônico de Ervas | 1 | 15 | 3 Erva medicinal (M01), 1 Areia de sílica (M08) | 1 Tônico de Ervas (C01) |
| A02 | Frasco de Fumaça | 1 | 15 | 2 Erva medicinal (M01), 2 Madeira resistente (M07), 1 Areia de sílica (M08) | 1 Frasco de Fumaça Vegetal (C07) |
| A03 | Infusão de Mana | 11 | 20 | 3 Flor de mana (M02), 1 Cristal bruto (M06), 1 Areia de sílica (M08) | 1 Infusão de Mana (C02) |
| A04 | Lote de Tônicos | 11 | 20 | 6 Erva medicinal (M01), 2 Areia de sílica (M08) | 2 Tônico de Ervas (C01) |
| A05 | Elixir Restaurador | 21 | 30 | 5 Erva medicinal (M01), 3 Raiz purificante (M03), 2 Cristal bruto (M06), 1 Areia de sílica (M08) | 1 Elixir Restaurador (C03) |
| A06 | Elixir de Mana | 21 | 30 | 5 Flor de mana (M02), 2 Raiz purificante (M03), 3 Cristal bruto (M06), 1 Areia de sílica (M08) | 1 Elixir de Mana (C04) |
| A07 | Lote de Elixires Restauradores | 31 | 45 | 10 Erva medicinal (M01), 6 Raiz purificante (M03), 4 Cristal bruto (M06), 2 Areia de sílica (M08) | 2 Elixir Restaurador (C03) |
| A08 | Lote de Elixires de Mana | 31 | 45 | 10 Flor de mana (M02), 4 Raiz purificante (M03), 6 Cristal bruto (M06), 2 Areia de sílica (M08) | 2 Elixir de Mana (C04) |
| A09 | Essência Restauradora | 41 | 60 | 4 Flor de luar (M10), 6 Raiz purificante (M03), 2 Cristal lapidável (M12), 2 Fragmento de mana recuperado (M09), 1 Areia de sílica (M08) | 1 Essência Restauradora (C05) |
| A10 | Essência de Mana | 41 | 60 | 4 Flor de luar (M10), 6 Flor de mana (M02), 3 Cristal lapidável (M12), 2 Fragmento de mana recuperado (M09), 1 Areia de sílica (M08) | 1 Essência de Mana (C06) |

### Ferreiro

| ID | Trabalho | NV | Minutos | Ingredientes | Produto |
|---|---|---:|---:|---|---|
| F01 | Adaga de Oficina | 1 | 15 | 4 Minério de ferro (M04), 2 Madeira resistente (M07) | 1 Adaga de Oficina (C11) |
| F02 | Proteção de Ferro | 1 | 15 | 6 Minério de ferro (M04), 2 Minério de cobre (M05) | 1 Proteção de Ferro (C14) |
| F03 | Lança de Oficina | 11 | 20 | 6 Minério de ferro (M04), 4 Madeira resistente (M07) | 1 Lança de Oficina (C12) |
| F04 | Espada de Oficina | 11 | 20 | 8 Minério de ferro (M04), 2 Minério de cobre (M05), 2 Madeira resistente (M07) | 1 Espada de Oficina (C13) |
| F05 | Proteção de Aço-mana | 21 | 30 | 10 Minério de ferro (M04), 4 Cristal bruto (M06), 3 Minério de cobre (M05) | 1 Proteção de Aço-mana (C15) |
| F06 | Lote de Adagas | 21 | 30 | 12 Minério de ferro (M04), 6 Madeira resistente (M07) | 3 Adaga de Oficina (C11) |
| F07 | Proteção de Vanguarda | 31 | 45 | 4 Minério de aço-mana (M11), 8 Minério de ferro (M04), 4 Cristal bruto (M06) | 1 Proteção de Vanguarda (C16) |
| F08 | Proteção de Retaguarda | 31 | 45 | 3 Minério de aço-mana (M11), 3 Cristal lapidável (M12), 4 Minério de cobre (M05) | 1 Proteção de Retaguarda (C17) |
| F09 | Martelo de Ruptura | 41 | 60 | 6 Minério de aço-mana (M11), 4 Madeira resistente (M07), 2 Cristal lapidável (M12), 2 Fragmento de mana recuperado (M09) | 1 Martelo de Ruptura (C18) |
| F10 | Lâmina de Vanguarda | 41 | 60 | 6 Minério de aço-mana (M11), 4 Cristal lapidável (M12), 3 Madeira resistente (M07), 2 Fragmento de mana recuperado (M09) | 1 Lâmina de Vanguarda (C19) |

## Receitas exclusivas de alto nível

As seis receitas adicionais de Ferreiro e as seis de Alquimista são exclusivas de fabricação profissional. Os produtos podem ser negociados entre jogadores; nenhuma dessas peças é vendida pela loja. O nível profissional libera a receita e o nível do personagem libera o uso do produto.

| Receita | NV profissional | Minutos | Ingredientes | Produto (ID) | NV de combate |
|---|---:|---:|---|---|---:|
| F11 | 31 | 45 | 8 × M04, 4 × M11, 2 × M09, 3 × M07 | Sabre de Aço-mana (C20) | 25 |
| F12 | 31 | 45 | 12 × M04, 4 × M11, 3 × M06, 4 × M05 | Couraça do Bastião (C21) | 30 |
| F13 | 41 | 60 | 6 × M11, 4 × M12, 4 × M09, 4 × M07 | Manto de Cristal Forjado (C22) | 35 |
| F14 | 50 | 60 | 10 × M11, 5 × M12, 6 × M09, 4 × M07 | Cimitarra do Mestre (C23) | 40 |
| F15 | 50 | 60 | 10 × M11, 4 × M12, 6 × M09, 8 × M04 | Martelo do Mestre (C24) | 40 |
| F16 | 50 | 60 | 12 × M11, 6 × M12, 8 × M09, 6 × M05 | Armadura da Forja Real (C25) | 45 |
| A11 | 41 | 45 | 8 × M01, 6 × M03, 3 × M10, 2 × M12, 2 × M08 | Elixir Vital Superior (C26) | 30 |
| A12 | 41 | 45 | 8 × M02, 5 × M06, 3 × M10, 3 × M09, 2 × M08 | Elixir de Mana Superior (C27) | 30 |
| A13 | 50 | 60 | 7 × M10, 10 × M03, 5 × M12, 4 × M09, 3 × M08 | Essência Vital do Mestre (C28) | 45 |
| A14 | 50 | 60 | 7 × M10, 10 × M02, 6 × M12, 5 × M09, 3 × M08 | Essência de Mana do Mestre (C29) | 45 |
| A15 | 31 | 45 | 6 × M01, 6 × M03, 2 × M10, 2 × M08 | Soro Purificador Duplo (C30) | 25 |
| A16 | 41 | 60 | 5 × M03, 4 × M10, 3 × M09, 2 × M12, 2 × M08 | Soro de Equilíbrio Térmico (C31) | 35 |

| Produto | Efeito |
|---|---|
| C20 — Sabre de Aço-mana | +2 no acerto físico, +25 dano físico bruto e +1d10 no acerto. Alcance 2 m; respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C21 — Couraça do Bastião | +2 defesa física e +1 defesa mágica. Respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C22 — Manto de Cristal Forjado | +1 defesa física, +2 defesa mágica e +100 mana máxima. Respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C23 — Cimitarra do Mestre | +2 no acerto físico, +50 dano físico bruto e +2d6 no acerto. Alcance 2 m; respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C24 — Martelo do Mestre | +2 no acerto físico, +50 dano físico bruto e +1d12 no acerto. Alcance 2 m; respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C25 — Armadura da Forja Real | +2 defesa física, +2 defesa mágica e +150 mana máxima. Respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro. |
| C26 — Elixir Vital Superior | Recupera até 750 HP do usuário consciente, até seu máximo. Usa /acao-bonus ou /usar-item conforme as regras de poções. Fabricação exclusiva de Alquimista. |
| C27 — Elixir de Mana Superior | Recupera até 500 mana do usuário consciente, até seu máximo. Usa /acao-bonus ou /usar-item conforme as regras de poções. Fabricação exclusiva de Alquimista. |
| C28 — Essência Vital do Mestre | Recupera até 1000 HP do usuário consciente, até seu máximo. Usa /acao-bonus ou /usar-item conforme as regras de poções. Fabricação exclusiva de Alquimista. |
| C29 — Essência de Mana do Mestre | Recupera até 750 mana do usuário consciente, até seu máximo. Usa /acao-bonus ou /usar-item conforme as regras de poções. Fabricação exclusiva de Alquimista. |
| C30 — Soro Purificador Duplo | Remove envenenado e sangrando ativos do usuário consciente com uma ação principal. Não recupera HP. Fabricação exclusiva de Alquimista. |
| C31 — Soro de Equilíbrio Térmico | Remove queimando e congelado ativos do usuário consciente com uma ação principal. Não recupera HP. Fabricação exclusiva de Alquimista. |

Use /receitas para consultar o catálogo da profissão ativa, /fabricar ID para consumir os materiais e iniciar o trabalho, /recolher após o prazo, /item ID para conferir os efeitos e /equipar ID para armas ou proteções. As essências de HP e mana usam as regras comuns de poções. Os soros tratam condições com uma ação principal.

# Capítulo 21 — Festivais do Reino

Calendário, participação, premiação e Tesouro.

## Datas e eventos

O calendário tem treze eventos anuais. **Todas as datas numéricas são adaptações da campanha**, inclusive as dos eventos inspirados na obra. As edições anuais abrem às 10h de São Paulo e aceitam inscrições por 36 horas, até as 22h do dia seguinte. O catálogo não altera aniversários, idade, grimórios ou cargos das fichas.

| Data anual | Evento | Origem |
|---|---|---|
| 01/01, 10h | Celebração do Novo Ciclo | criado para a campanha |
| 14/02, 10h | Festival dos Laços Mágicos | criado para a campanha |
| 15/03, 10h | Cerimônia de Aceitação dos Grimórios | inspirado na obra; dia adaptado |
| 01/04, 10h | Abertura do Ciclo de Méritos | adaptação do calendário da campanha |
| 15/05, 10h | Festival das Flores de Mana | criado para a campanha |
| 21/06, 10h | Festival do Sol e do Fogo | criado para a campanha |
| 10/07, 10h | Dia dos Heróis do Reino | criado para a campanha |
| 20/08, 10h | Festival da Colheita Mágica | criado para a campanha |
| 15/09, 10h | Exame dos Cavaleiros Mágicos | inspirado na obra; mês estimado e dia adaptado |
| 31/10, 10h | Noite dos Espíritos | criado para a campanha |
| 15/11, 10h | Dia da Fundação de Clover | criado para a campanha |
| 20/12, 10h | Festival das Estrelas | festival da obra; data adaptada |
| 31/12, 10h | Banquete Real de Encerramento | criado para a campanha |

O calendário usa as edições atuais de cada festival. Não há premiação retroativa por eventos passados.

## Avisos no Boletim do Reino

Os festivais recebem lembretes sete dias e um dia antes, avisos de abertura, encerramento de inscrições e resultados. Consulte /eventos para acompanhar as edições atuais.

Os avisos são factuais, sem gastar tokens da IA. Seguem a política de até duas tentativas automáticas: se falharem, ficam em Pendência manual na aba Envios. A janela de inscrição é a do calendário; um aviso atrasado não cria outra edição nem aumenta o prazo automaticamente.

## Atividades dos treze eventos

Cada evento possui duas missões cooperativas temáticas. A cerimônia é anunciada; o jogo da atividade usa o motor de encontros existente, com monstros, rolagens, turnos e consequências. Não há torneio PvP automático nem novo sistema de minijogos.

| Festival | Apoio | Operação |
|---|---|---|
| Celebração do Novo Ciclo | Caravana do Recomeço | Reconstrução da Fronteira |
| Festival dos Laços Mágicos | Resgate em Dupla | Guardiões dos Laços |
| Cerimônia de Aceitação dos Grimórios | Demonstração de Controle | Proteção da Cerimônia |
| Abertura do Ciclo de Méritos | Patrulha de Abertura | Operação dos Estandartes |
| Festival das Flores de Mana | Jardins Ameaçados | Raízes Instáveis |
| Festival do Sol e do Fogo | Resgate nas Cinzas | Forja sob Ataque |
| Dia dos Heróis do Reino | Vigília da Aldeia | Memorial Protegido |
| Festival da Colheita Mágica | Celeiros Seguros | Caravana da Colheita |
| Exame dos Cavaleiros Mágicos | Prova de Trabalho em Equipe | Avaliação de Campo |
| Noite dos Espíritos | Luzes na Floresta | Eco de Mana |
| Dia da Fundação de Clover | Patrulha da Fundação | Defesa da Capital |
| Festival das Estrelas | Demonstração dos Esquadrões | Operação das Estrelas |
| Banquete Real de Encerramento | Suprimentos do Banquete | Última Vigília |

**Apoio:** NV1+, patente Aprendiz, encontro normal; 1 XP de missão, 2 méritos pessoais e 25 ouros por participante elegível. Concede 10 de fama e 2 méritos coletivos, divididos entre os esquadrões participantes.

**Operação:** normalmente NV10+, encontro difícil; 2 XP de missão, 3 méritos pessoais e 50 ouros por participante elegível. Concede 20 de fama e 3 méritos coletivos, divididos entre os esquadrões participantes.

As operações de Fundação e Estrelas exigem NV41+ e patente Sênior de 5ª classe. Podem conceder uma estrela a cada esquadrão com representante elegível, no máximo uma por esquadrão naquela edição anual. Outros grupos do mesmo esquadrão ainda podem participar, sem ganhar outra estrela. Edições extras manuais não concedem estrelas.

Demonstrações de apoio em Grimórios, Exame e Estrelas, além da operação do Exame, são não letais. Usam construtos de treinamento adaptados ao nível da formação. Esse perfil não aparece em sorteios comuns. As outras operações são aventuras reais, com as regras normais de ferimentos e morte; uma demonstração não letal ainda pode levar à enfermaria.

## Como participar

No grupo **Clover — Aventuras e Quests**, envie um comando por mensagem:

```text
/eventos
```

```text
/evento fundacao
```

Use o identificador exato exibido na consulta, por exemplo `fundacao-2026`:

```text
/participar-evento fundacao-2026 apoio
```

Esse comando confirma a fila da atividade e também a inscrição geral. `/inscrever-evento fundacao-2026` faz apenas a inscrição geral; ainda é necessário escolher a atividade. Não começa o encontro sozinho.

As filas aceitam até oito personagens e são separadas por faixa: 1 corresponde a NV1–20; 2, NV21–40; 3, NV41–60; 4, NV61–80; 5, NV81–100. Todos precisam de esquadrão aprovado, especialização, HP acima de 35% e mana positiva. Treino de atributo, enfermaria, outro encontro e outra inscrição incompatível impedem a participação.

Enquanto está na fila de atividade, o personagem não participa de outras atividades do RPG. Para retirar a inscrição antes do combate:

```text
/sair-evento fundacao-2026
```

Após iniciar o combate, sair segue as regras de fuga. Apenas registrar o nome no festival não rende prêmio.

## Recompensas e Tesouro

Uma mesma atividade recompensa cada personagem uma única vez por edição. Como existem duas atividades, cada personagem tem no máximo duas conclusões premiadas naquela edição. Elas substituem o prêmio comum de ouro e cristal do encontro: não são somadas por cima dele.

Na vitória, os participantes elegíveis recebem o XP e os méritos previstos. Cada edição concede uma lembrança colecionável sem bônus de combate. Há títulos cosméticos de participação e de esquadrão destaque; empates de desempenho concedem o destaque aos empatados. Os títulos recentes aparecem em `/perfil`.

Flores e Colheita concedem uma Poção Restauradora (P01) na atividade apoio. Sol e Fogo concede uma Poção de Mana (P02) na operação. São consumíveis comuns já existentes; itens exclusivos de masmorra continuam restritos às masmorras.

O orçamento padrão é de 10.000 ouros por edição: é um teto, não dinheiro criado. O início do encontro compromete a premiação máxima da formação. Em derrota ou fuga, a parte não devida é liberada. Os 25 ou 50 ouros individuais entram como um direito de pagamento após a vitória.

Relações, espíritos, patentes e provas usam as regras existentes; nenhuma festa concede casamento, contrato espiritual, Arcano, grimório raro ou cargo automaticamente. As vitórias conjuntas podem contar para relações e outras trilhas quando atenderem seus requisitos normais.

# Capítulo 22 — NPCs, diálogo e mentores

O que pode ser solicitado e o que depende de disponibilidade.

NPCs são personagens do mundo da campanha, com localização, objetivos e disponibilidade próprios. Conheça-os pelas conversas e fatos públicos registrados em jogo.

## Conversar e criar vínculos

Use em **Aventuras e Quests** ou **Masmorras**:

- `/npcs`: lista os NPCs conhecidos naquele grupo.
- `/npc N01`: consulta informações públicas e sua confiança com o NPC.
- `/dialogar N01`: recebe uma resposta coerente com a relação atual.
- `/prometer N01 | Voltarei para ajudar os moradores.`: registra compromisso pendente com um NPC presente na sua cena ativa. Até três promessas pendentes por jogador e grupo.

Falas livres não confirmam fatos nem cumprem promessas. Declarar uma promessa não dá confiança, ouro, itens ou acesso a contratos. O administrador valida seu cumprimento. Consultar ou conversar não avança turnos nem concede benefícios de combate.

## Continuidade já funcional

Estes NPCs são adaptações originais da campanha, não personagens apresentados como canônicos:

| Contrato | NPC | Objetivo conhecido |
| --- | --- | --- |
| O01 — Abrigo de Hage | N01 — Marta, guardiã do abrigo | Manter os moradores em segurança |
| O02 — Rastro dos Saqueadores | N02 — Vargo, intermediário dos saqueadores | Garantir uma saída negociada |
| O03 — Caravana Perdida | N03 — Lia, guia da caravana | Trazer os viajantes de volta |

O NPC é registrado quando a missão começa. Ao concluir, participantes elegíveis recebem **+2 confiança no sucesso completo** ou **+1 no parcial**. Fracasso reduz a confiança dos participantes que não fugiram em 1. Cancelamento administrativo não altera confiança. O resultado de cada execução só é aplicado uma vez, inclusive após reinício. Missões antigas concluídas antes desta funcionalidade não recebem consequências retroativas.

A confiança vai de **−5 a +5**:

- Negativa: resposta desconfiada; pede provas antes de confiar outra tarefa.
- 0 ou 1: resposta cautelosa.
- 2 ou mais: reconhece a ajuda e oferece orientação local.

**Exemplo:** antes de O01, Marta recebe Akira com cautela. Akira contribui para proteger o abrigo e o grupo obtém sucesso completo. Em outra visita, `/dialogar N01` reconhece sua ajuda e oferece orientação. Recarregar o serviço mantém a confiança em 2. Isso altera uma interação futura; ainda não cria um arco de novas quests ou recompensa econômica automática.

## Elenco oficial e mentores
Consulte /npc BC_ID e /formacao BC_ID para disponibilidade, cursos e missões. /treinar-com BC_ID CURSO | descrição registra treinamento; o nível, a prova e o aprendizado exigidos continuam valendo. Personagens memoriais não oferecem serviços. A presença de um NPC na ambientação não concede contrato ou cargo ao jogador.

## Mentores e aprendizado
/npcs-oficiais lista o elenco e a disponibilidade; acrescente o esquadrão para filtrar. /formacao BC_ID mostra os cursos. /treinar-com BC_ID CURSO | descrição registra um treino com o mentor escolhido e /aprender-com BC_ID G02 aprende uma técnica da escola que ele ensina, usando sua escolha daquele nível. /missao-npc BC_ID mostra a missão ligada a ele.

# Capítulo 23 — Guia dos canais da campanha

Onde consultar, interpretar e jogar.

## Onde jogar
Use o WhatsApp da própria ficha. O personagem e seus recursos são compartilhados entre os canais da campanha. Envie um comando por mensagem.

| Canal | Uso do jogador |
|---|---|
| Fichas e Esquadrões | /criar, /historia, /perfil, /treinar, /equipar, /esquadrao. |
| Páginas do Grimório | /especializacoes, /especializar, /grimorio, /tecnica, /batizar. |
| Aventuras e Quests | /quests, /quest ID, /entrar, /status, ações, movimento e reações. |
| Portões da Masmorra | /masmorra, /start durante a inscrição, exploração e combate. |
| Arena de Duelos | Desafios consentidos, /arena, /rank-arena, turnos e reações. |
| Clover - Despertar | /despertar, /despertar missao e /iniciar-despertar quando liberado. |
| Mercado do Reino | /loja, /arsenal, /item ID, compras, vendas, trocas e presentes. |
| Banco do Reino | /depositar VALOR, /sacar VALOR, /saldo-banco, /extrato-banco. |
| Igreja de Clover | Relações, pedidos e aceite de casamento. |
| Boletim do Reino | Receber avisos e resultados; não processa comandos de jogadores. |
| Enfermaria | Receber avisos de internação e alta; não processa comandos. |
| Punição e Banimentos | Receber avisos de moderação; não é canal de comandos do jogador. |

## Encontrar o próximo passo
Use /canais para consultar os destinos atuais e /passos para saber o próximo passo da sua ficha. /ajuda mostra as opções do canal.

## Regras de convivência
Links externos são removidos conforme a moderação da campanha. Spam pode resultar em suspensão de dois dias. Uma suspensão bloqueia interações durante a penalidade; banimentos seguem a decisão administrativa. Não tente contornar punições por convites ou outros canais. Fotos, nomes e descrições dos grupos são mantidos pelos administradores.

# Capítulo 24 — Referência rápida

Comandos frequentes, limites e sequência do turno.

## No seu turno
Uma ação principal, um movimento de até 6 + 2D m, antes ou depois da ação. Técnicas de movimento substituem esse movimento e podem ampliar seu limite. Em Aventuras e Masmorras, uma poção por turno pode ser usada por `/acao-bonus`; na Arena, não. `/fim` encerra; atacar sozinho não encerra.

## Para acertar
Físico: d20 + F + treinamento contra a defesa física do traje. Mágico: d20 + P + treinamento contra a defesa mágica do traje. Equipamentos válidos somam seus bônus. Casados juntos e ativos no encontro somam +2 ao ataque, sem aumentar dano ou defesa. Igualar acerta; natural 1 erra; natural 20 acerta.

## Para reagir
`/reagir esquiva`: uma reação, pior de dois d20 no ataque. `/reagir barreira`: uma reação e 100 mana, absorve 100 + 100P, até 60% do golpe de criaturas em quests, masmorras e aventuras. `/reagir aceitar`: recebe com reduções. Uma reação renovada no início do próprio turno e requisitos de velocidade.

## Para preservar recursos
Básico físico: metade do golpe, zero mana. Básico mágico: metade do projétil sem aprimoramentos, 25 mana. Comuns: físico zero, mágico 100. /usar-item usa ação principal e limite de categoria por encontro; /acao-bonus P01 ou P02 usa a reserva bônus por turno em Aventuras e Masmorras.

## Para alcançar
Físico: 2 m. Magia: 20 m. Proteção e recuperação: 10 m. Selo e absorção: 10 m. Coordenadas entre −30 e 30. Passo usa ação e desloca até 4 m, sem devolver o movimento normal.

## Para explorar
Um teste por jogador e sala. d20 + I + treinamento, dificuldade 11 + 2 × nível da masmorra. Uma ferramenta pode acrescentar bônus previsto. O líder confirma caminhos e avanços.

## Para saber se é fatal
Golpe letal com dano efetivo ≥ HP atual + máximo causa morte. Outros golpes que derrubam a zero HP internam. Não letal nunca mata. Internação: 24h ou 48h conforme gravidade. Mana zero não incapacita nem provoca retirada automática; permite combate físico e poções nos modos que aceitam itens.

## Glossário
**Ação principal.** Oportunidade de atacar, defender, fugir, usar técnica ou item no próprio turno.

**Av.** Reserva de aceleração e reação, dividida entre D e I.

**Dano bruto.** Valor antes das reduções. Bônus de equipamento entram após multiplicadores.

**Dano efetivo.** Valor após reduções, antes de limitar a perda ao HP restante. Determina gravidade da queda.

**Defesa.** Dificuldade que o ataque precisa igualar ou superar.

**Execução.** Uma tentativa registrada de uma missão; seu ID comprova participação e vitória.

**Mérito pessoal.** Progresso individual usado em requisitos de carreira e MVP. Diferente dos méritos coletivos do esquadrão.

**Patente.** Posição militar conquistada por nível, méritos e provas.

**Reação.** Resposta a um ataque pendente, limitada por rodada e recursos.

**Rodada.** Um ciclo completo da ordem de iniciativa.

**Treinamento.** Bônus derivado do nível. Não confundir com o XP de treinos diários.

**Vigor.** Atributo que soma 10% de HP por ponto e ajuda em resistências, sem aumentar a defesa.

## Comandos adicionados ao combate
| Comando | Uso |
|---|---|
| /magia Nome | Passiva e ativa de qualquer atributo. |
| /afinidade | Sua passiva, sua ativa, o custo e a recarga. |
| /afinidade usar 1 | Usa a ativa no inimigo 1; eu ou a2 para ativas de apoio. |
| /acao limpar | Limpa condições mágicas próprias; ação principal. |
| /acao-bonus P01 | Poção de HP como bônus; Aventuras e Masmorras. |
| /acao-bonus P02 | Poção de mana como bônus; Aventuras e Masmorras. |
| /ameacas | Preparações e respostas aos inimigos. |
| /zonas | Mapa e zonas do encontro. |
| /interagir foco N | Desativa foco próximo com uma ação. |
| /interagir nucleo N | Desativa núcleo próximo com uma ação. |
| /sessao resumo | Mostra encontro e próximo passo. |
| /retomar | Retoma uma sessão pausada. |

# Apêndice A — Catálogo dos 104 atributos mágicos

Identidades, efeitos operacionais e acesso.

Valores separados por barra seguem a ordem NV1/NV30/NV60/NV90.

## Natureza

### Fogo

**Acesso:** Escolha direta.

**Passiva — Brasas:** Seus ataques que acertam deixam brasas: 5/6/7/8% do dano por turno, por 2 turnos do alvo. Vale a maior brasa, sem somar.

**Ativa — Explosão de Brasas:** Explosão em até 2/2/3/3 inimigos a 3 m do alvo: 50/55/60/65% do ataque comum, metade se resistir com D. Consome as brasas do alvo e causa o que faltava ×1,5. Alcance 20 m.

### Água

**Acesso:** Escolha direta.

**Passiva — Maré Restauradora:** Recupera 2/2,4/2,8/3,2% do HP máximo no começo do seu turno.

**Ativa — Onda de Impacto:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 40/45/50/55% do ataque comum, metade se resistir com Força; se falhar na resistência de Força, o alvo é empurrado 3 m; remove as suas condições negativas. Alcance 20 m.

### Vento

**Acesso:** Escolha direta.

**Passiva — Passo do Vento:** Ataques contra você sofrem -1 no acerto a 8 m ou mais; +2 m de movimento.

**Ativa — Rajada Cortante:** Atinge até 2/2/3/3 inimigos em linha com 45/50/55/60% do ataque comum, metade se resistir com Destreza; se falhar na resistência de Destreza, o alvo é empurrado 4 m. Alcance 20 m.

### Terra

**Acesso:** Escolha direta.

**Passiva — Chão Firme:** Reduz 5/6/7/8% do dano físico; vantagem em resistências de Força.

**Ativa — Fissura:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 36/41/46/51% do ataque comum, metade se resistir com Destreza; se falhar na resistência de Destreza, o alvo principal fica Caído. Alcance 20 m.

### Gelo

**Acesso:** Escolha direta.

**Passiva — Pele de Geada:** Reduz 5/6/7/8% do dano mágico; quem você acerta perde 2 m de movimento.

**Ativa — Prisão Glacial:** Ataque com 85/90/95/100% do ataque comum; se falhar na resistência de Força, o alvo fica Congelado. Alcance 20 m.

### Raio

**Acesso:** Escolha direta.

**Passiva — Reflexo Elétrico:** +2/2/3/3 na iniciativa. Seu primeiro acerto em cada luta ou sala causa +10/12/14/16% de dano.

**Ativa — Descarga em Cadeia:** Ataque com 85/90/95/100% do ataque comum. Se acertar, salta para outro inimigo a até 6 m com 50/50/55/60% dessa força, metade se resistir com D. Sem segundo alvo, o golpe ganha +15%. Alcance 20 m.

### Plantas

**Acesso:** Escolha direta.

**Passiva — Seiva Viva:** Vantagem em resistências de Vigor; recupera 1,2/1,4/1,7/1,9% do HP máximo no começo do seu turno.

**Ativa — Raízes Vivas:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 35/40/45/50% do ataque comum, metade se resistir com Destreza; se falhar na resistência de Destreza, o alvo fica Contido. Alcance 20 m.

### Névoa

**Acesso:** Escolha direta.

**Passiva — Vulto na Névoa:** Ataques contra você sofrem -1 no acerto a 8 m ou mais.

**Ativa — Assalto Nebuloso:** Avança até 8/10/12/14 m, sem gastar movimento; ataque com 85/90/95/100% do ataque comum; se falhar na resistência de Vigor, o alvo fica Cego. Alcance 20 m.

### Areia

**Acesso:** Escolha direta.

**Passiva — Grãos Abrasivos:** Quem você acerta perde 2 m de movimento; quem você acerta sofre -1 no próximo ataque.

**Ativa — Tempestade de Areia:** Atinge até 2/2/3/3 inimigos em linha com 40/45/50/55% do ataque comum, metade se resistir com Vigor; se falhar na resistência de Vigor, o alvo fica Cego. Alcance 20 m.

### Cinzas

**Acesso:** Escolha direta.

**Passiva — Cinza Quente:** Acertos deixam 4/4,8/5,6/6,4% do dano por turno, por 2 turnos do alvo; quem você acerta sofre -1 no próximo ataque.

**Ativa — Nuvem Incandescente:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 40/45/50/55% do ataque comum, metade se resistir com Destreza; deixa 10/12/14/16% do dano por turno, por 2 turnos. Alcance 20 m.

### Fumaça

**Acesso:** Escolha direta.

**Passiva — Corpo Fumegante:** Ataques contra você sofrem -1 no acerto quando você está com até metade do HP; vantagem em resistências de Destreza.

**Ativa — Cortina Sufocante:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 45/50/55/60% do ataque comum, metade se resistir com Vigor; o alvo sofre -1 no próximo ataque; desfaz guarda, escudo e golpe preparado do alvo. Alcance 20 m.

### Neve

**Acesso:** Escolha direta.

**Passiva — Toque Gelado:** Quem você acerta perde 2 m de movimento e sofre -1 no próximo ataque, até o fim da rodada seguinte.

**Ativa — Avalanche:** Atinge até 2/2/3/3 inimigos a 3 m do alvo: 35/40/45/50% do ataque comum, metade se resistir com F. Quem falhar é empurrado 3 m e fica Caído. Alcance 20 m.

### Lama

**Acesso:** Escolha direta.

**Passiva — Solo Viscoso:** Reduz 4/4,8/5,6/6,4% do dano físico; quem você acerta perde 2 m de movimento.

**Ativa — Atoleiro:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 45/50/55/60% do ataque comum, metade se resistir com Força; se falhar na resistência de Força, o alvo é puxado 3 m; tira 2 m de movimento. Alcance 20 m.

### Pedra

**Acesso:** Escolha direta.

**Passiva — Punho de Pedra:** +5/6/7/8% de dano a até 4 m.

**Ativa — Projétil de Rocha:** Ataque com 90/95/100/105% do ataque comum; se falhar na resistência de Força, o alvo fica Caído. Alcance 20 m.

### Rocha

**Acesso:** Sorteio.

**Passiva — Couraça Rochosa:** O primeiro golpe sofrido em cada luta ou sala perde 20/24/28/32% do dano.

**Ativa — Colosso:** Ataque com 80/85/90/95% do ataque comum; você ganha escudo de 8/9,6/11,2/12,8% do HP máximo contra o próximo golpe. Alcance 20 m.

### Arenito

**Acesso:** Sorteio.

**Passiva — Erosão:** +5/6/7/8% de dano contra alvo com HP cheio; ignora 1 ponto de cobertura.

**Ativa — Desgaste Estrutural:** Ataque com 115/120/125/130% do ataque comum; desfaz guarda, escudo e golpe preparado do alvo. Alcance 20 m.

### Árvore

**Acesso:** Escolha direta.

**Passiva — Casca Ancestral:** O primeiro golpe sofrido em cada luta ou sala perde 18/21,6/25,2/28,8% do dano; recupera 1/1,2/1,4/1,6% do HP máximo no começo do seu turno.

**Ativa — Copa Guardiã:** Alcança você ou um aliado; recupera 6/7,2/8,4/9,6% do HP máximo; ganha escudo de 14/16,8/19,6/22,4% do HP máximo contra o próximo golpe. Alcance 20 m.

### Espinheiros

**Acesso:** Escolha direta.

**Passiva — Cerca de Espinhos:** Devolve 15/18/21/24% do dano físico sofrido de perto, sem derrubar o atacante.

**Ativa — Moita Cortante:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 50/55/60/65% do ataque comum, metade se resistir com Destreza; tira 2 m de movimento. Alcance 20 m.

### Trepadeiras

**Acesso:** Sorteio.

**Passiva — Cipós Atentos:** +6/7,2/8,4/9,6% de dano contra alvo sob alguma condição; vantagem em resistências de Destreza.

**Ativa — Cipó de Captura:** Ataque com 95/100/105/110% do ataque comum; se falhar na resistência de Força, o alvo é puxado 6 m e fica Agarrado. Alcance 20 m.

### Flores de Cerejeira

**Acesso:** Sorteio.

**Passiva — Pétalas de Escolta:** Ataques contra você sofrem -1 no acerto no primeiro ataque de cada rodada.

**Ativa — Dança das Pétalas:** Ataque com 80/85/90/95% do ataque comum; se acertar, salta para até 1/1/2/2 inimigo(s) a 6 m com 50% dessa força, metade se resistir com Destreza. Alcance 20 m.

### Fungos

**Acesso:** Escolha direta.

**Passiva — Esporos Parasitas:** Acertos deixam 3/3,6/4,2/4,8% do dano por turno, por 2 turnos do alvo; cada acerto drena até 12/24/36/48 de mana.

**Ativa — Nuvem de Esporos:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 35/40/45/50% do ataque comum, metade se resistir com Vigor; se falhar na resistência de Vigor, o alvo fica Envenenado. Alcance 20 m.

### Ar

**Acesso:** Sorteio.

**Passiva — Corrente Leve:** Vantagem em resistências de Força; +2 m de movimento.

**Ativa — Bala de Pressão:** Ataque com 95/100/105/110% do ataque comum; se falhar na resistência de Força, o alvo é empurrado 6 m e fica Caído. Alcance 20 m.

### Vórtice

**Acesso:** Sorteio.

**Passiva — Olho do Turbilhão:** +4/4,8/5,6/6,4% de dano a até 4 m; quem você acerta perde 2 m de movimento.

**Ativa — Redemoinho:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 50/55/60/65% do ataque comum, metade se resistir com Força; se falhar na resistência de Força, o alvo é puxado 4 m. Alcance 20 m.

## Materiais

### Vidro

**Acesso:** Sorteio.

**Passiva — Estilhaços:** Ignora 1 ponto de cobertura; devolve 8/9,6/11,2/12,8% do dano físico sofrido de perto, sem derrubar o atacante.

**Ativa — Chuva de Vidro:** Ataque com 85/90/95/100% do ataque comum; se acertar, salta para até 1/1/2/2 inimigo(s) a 6 m com 50% dessa força, metade se resistir com Destreza; deixa 10/12/14/16% do dano por turno, por 2 turnos. Alcance 20 m.

### Cristal

**Acesso:** Escolha direta.

**Passiva — Prisma Protetor:** Reduz 8/9,6/11,2/12,8% do dano mágico.

**Ativa — Raio Cristalino:** Atinge até 2/2/3/3 inimigos em linha com 42/47/52/57% do ataque comum, metade se resistir com Destreza; você ganha escudo de 6/7,2/8,4/9,6% do HP máximo contra o próximo golpe. Alcance 20 m.

### Coríndon

**Acesso:** Sorteio.

**Passiva — Dureza Mineral:** Reduz 5/6/7/8% do dano recebido.

**Ativa — Escudo Adamantino:** Alcança você ou um aliado; ganha escudo de 15/18/21/24% do HP máximo contra o próximo golpe. Não gasta a ação principal. Alcance 20 m.

### Ferro

**Acesso:** Sorteio.

**Passiva — Forja Pronta:** +12/14,4/16,8/19,2% de dano no primeiro acerto de cada luta ou sala.

**Ativa — Lança de Ferro:** Ataque com 105/110/115/120% do ataque comum; deixa 8/9,6/11,2/12,8% do dano por turno, por 2 turnos. Alcance 20 m.

### Aço

**Acesso:** Sorteio.

**Passiva — Fio Temperado:** +6/7,2/8,4/9,6% de dano contra alvo com HP cheio.

**Ativa — Investida de Aço:** Ataque com 90/95/100/105% do ataque comum; desfaz guarda, escudo e golpe preparado do alvo; você ganha escudo de 8/9,6/11,2/12,8% do HP máximo contra o próximo golpe. Alcance 20 m.

### Mercúrio

**Acesso:** Sorteio.

**Passiva — Metal Fluido:** Reduz 4/4,8/5,6/6,4% do dano físico; +2 m de movimento.

**Ativa — Corpo Mercurial:** Avança até 8/10/12/14 m, sem gastar movimento; ataque com 90/95/100/105% do ataque comum; se falhar na resistência de Vigor, o alvo fica Envenenado. Alcance 20 m.

### Bronze

**Acesso:** Sorteio.

**Passiva — Liga Resistente:** Vantagem em resistências de Força e Vigor.

**Ativa — Sino de Guerra:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 45/50/55/60% do ataque comum, metade se resistir com Vigor; se falhar na resistência de Vigor, o alvo fica Surdo; o alvo sofre -1 no próximo ataque. Alcance 20 m.

### Cobre

**Acesso:** Sorteio.

**Passiva — Condutor:** Recupera 1,5/1,8/2,1/2,4% da mana máxima no começo do seu turno.

**Ativa — Circuito de Cobre:** Ataque com 90/95/100/105% do ataque comum; se acertar, salta para até 1/1/2/2 inimigo(s) a 6 m com 50% dessa força, metade se resistir com Destreza; drena até 20/40/60/80 de mana. Alcance 20 m.

### Shakudo

**Acesso:** Sorteio.

**Passiva — Pátina:** Ataques contra você sofrem -1 no acerto no primeiro ataque de cada rodada; reduz 3/3,6/4,2/4,8% do dano mágico.

**Ativa — Golpe Oculto:** Ataque com 95/100/105/110% do ataque comum; o alvo sofre -1 no próximo ataque; desfaz guarda, escudo e golpe preparado do alvo. Alcance 20 m.

### Ocre Vermelho

**Acesso:** Sorteio.

**Passiva — Pigmento Revelador:** Quem você acerta fica marcado: +1 no acerto de você e dos aliados contra ele, até o fim da rodada seguinte.

**Ativa — Selo Carmesim:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 40/45/50/55% do ataque comum, metade se resistir com Inteligência; marca o alvo: +1 no acerto contra ele; desfaz guarda, escudo e golpe preparado do alvo. Alcance 20 m.

### Óleo Negro

**Acesso:** Sorteio.

**Passiva — Superfície Oleosa:** Quem você acerta perde 2 m de movimento; cada acerto drena até 8/16/24/32 de mana.

**Ativa — Mar Negro:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 32/37/42/47% do ataque comum, metade se resistir com Destreza; se falhar na resistência de Destreza, o alvo principal fica Caído; deixa 10/12/14/16% do dano por turno, por 2 turnos. Alcance 20 m.

### Algodão

**Acesso:** Sorteio.

**Passiva — Amortecimento:** Reduz 3/3,6/4,2/4,8% do dano físico; o primeiro golpe sofrido em cada luta ou sala perde 18/21,6/25,2/28,8% do dano.

**Ativa — Nuvem de Algodão:** Alcança você ou um aliado; ganha escudo de 12/14,4/16,8/19,2% do HP máximo contra o próximo golpe; remove as condições negativas. Não gasta a ação principal. Alcance 20 m.

### Gel

**Acesso:** Sorteio.

**Passiva — Rebote:** Reduz 5/6/7/8% do dano físico; devolve 5/6/7/8% do dano físico sofrido de perto, sem derrubar o atacante.

**Ativa — Impacto Elástico:** Ataque com 85/90/95/100% do ataque comum; se falhar na resistência de Força, o alvo é empurrado 4 m; você ganha escudo de 8/9,6/11,2/12,8% do HP máximo contra o próximo golpe. Alcance 20 m.

### Muco

**Acesso:** Sorteio.

**Passiva — Película Viscosa:** Vantagem em resistências de Vigor; quem você acerta perde 2 m de movimento.

**Ativa — Matriz Adesiva:** Ataque com 90/95/100/105% do ataque comum; se falhar na resistência de Destreza, o alvo fica Contido; deixa 8/9,6/11,2/12,8% do dano por turno, por 2 turnos. Alcance 20 m.

### Bolhas

**Acesso:** Sorteio.

**Passiva — Bolha de Emergência:** Ataques contra você sofrem -1 no acerto quando você está com até metade do HP; o primeiro golpe sofrido em cada luta ou sala perde 12/14,4/16,8/19,2% do dano.

**Ativa — Cápsulas Protetoras:** Alcança você e todos os aliados em combate; ganha escudo de 6/7,2/8,4/9,6% do HP máximo contra o próximo golpe. Não gasta a ação principal. Alcance 20 m.

## Corpo e criaturas

### Bestas

**Acesso:** Sorteio.

**Passiva — Caçador de Feridos:** +6/7,2/8,4/9,6% de dano contra alvo com até metade do HP.

**Ativa — Bote Selvagem:** Avança até 6/8/10/12 m, sem gastar movimento; ataque com 85/90/95/100% do ataque comum; se falhar na resistência de Força, o alvo fica Caído. Alcance 20 m.

### Sangue

**Acesso:** Sorteio.

**Passiva — Hemoabsorção:** Recupera em HP 4/4,8/5,6/6,4% do dano causado.

**Ativa — Lâmina Carmesim:** Ataque com 90/95/100/105% do ataque comum; recupera em HP 18/21,6/25,2/28,8% do dano. Alcance 20 m.

### Corpo

**Acesso:** Sorteio.

**Passiva — Corpo Adaptativo:** Reduz 3/3,6/4,2/4,8% do dano recebido; +2 m de movimento.

**Ativa — Golpe Supremo:** Ataque com 95/100/105/110% do ataque comum; você recupera 5/6/7/8% do HP máximo. Alcance 20 m.

### Ossos

**Acesso:** Sorteio.

**Passiva — Armadura Óssea:** O primeiro golpe sofrido em cada luta ou sala perde 15/18/21/24% do dano; devolve 6/7,2/8,4/9,6% do dano físico sofrido de perto, sem derrubar o atacante.

**Ativa — Lanças de Marfim:** Atinge até 2/2/3/3 inimigos em linha com 42/47/52/57% do ataque comum, metade se resistir com Destreza; deixa 10/12/14/16% do dano por turno, por 2 turnos. Alcance 20 m.

### Cabelos

**Acesso:** Sorteio.

**Passiva — Fios Protetores:** Seus fios amortecem 8/10/12/14% do dano físico. Vantagem em /escapar.

**Ativa — Laço de Fios:** Puxa um inimigo até 4/6/8/10 m e causa 55/60/65/70% do ataque comum, metade se resistir com F. Se falhar, chega ao seu lado e fica Agarrado. Alcance 12 m.

### Pele

**Acesso:** Sorteio.

**Passiva — Couraça Viva:** Reduz 5/6/7/8% do dano físico; vantagem em resistências de Vigor.

**Ativa — Troca de Pele:** Ataque com 85/90/95/100% do ataque comum; você ganha escudo de 10/12/14/16% do HP máximo contra o próximo golpe; remove as suas condições negativas. Alcance 20 m.

### Olhos

**Acesso:** Sorteio.

**Passiva — Leitura de Trajetória:** +1 no acerto a 8 m ou mais; ignora 1 ponto de cobertura.

**Ativa — Olhar Analítico:** Ataque com 105/110/115/120% do ataque comum; marca o alvo: +1 no acerto contra ele. Alcance 20 m.

### Globos Oculares

**Acesso:** Sorteio.

**Passiva — Vigilância:** +2/2/3/3 na iniciativa; quem você acerta fica marcado: +1 no acerto de você e dos aliados contra ele, até o fim da rodada seguinte.

**Ativa — Rede Ocular:** Ataque com 80/85/90/95% do ataque comum; se acertar, salta para até 1/1/2/2 inimigo(s) a 6 m com 50% dessa força, metade se resistir com Destreza; marca o alvo: +1 no acerto contra ele. Alcance 20 m.

### Unhas

**Acesso:** Sorteio.

**Passiva — Garras Mágicas:** +4/4,8/5,6/6,4% de dano a até 4 m; acertos deixam 3/3,6/4,2/4,8% do dano por turno, por 2 turnos do alvo.

**Ativa — Cem Garras:** Ataque com 95/100/105/110% do ataque comum; deixa 14/16,8/19,6/22,4% do dano por turno, por 2 turnos; tira 2 m de movimento. Alcance 20 m.

### Língua

**Acesso:** Sorteio.

**Passiva — Saliva Pegajosa:** +1 no acerto contra alvo sob alguma condição; cada acerto drena até 10/20/30/40 de mana.

**Ativa — Captura Lingual:** Ataque com 100/105/110/115% do ataque comum; se falhar na resistência de Força, o alvo é puxado 8 m; drena até 20/40/60/80 de mana. Alcance 20 m.

### Asas

**Acesso:** Sorteio.

**Passiva — Voo Curto:** +5/6/7/8% de dano a 8 m ou mais; +3 m de movimento.

**Ativa — Mergulho Alado:** Avança até 12/14/16/18 m, sem gastar movimento; ataque com 110/115/120/125% do ataque comum; se falhar na resistência de Força, o alvo é empurrado 3 m. Alcance 20 m.

### Veneno

**Acesso:** Sorteio.

**Passiva — Toxina:** Acertos deixam 5/6/7/8% do dano por turno, por 2 turnos do alvo.

**Ativa — Dose Concentrada:** Ataque com 80/85/90/95% do ataque comum; se falhar na resistência de Vigor, o alvo fica Envenenado; deixa 15/18/21/24% do dano por turno, por 2 turnos. Alcance 20 m.

### Plantas Venenosas

**Acesso:** Sorteio.

**Passiva — Seiva Tóxica:** Recupera 1/1,2/1,4/1,6% do HP máximo no começo do seu turno; acertos deixam 3/3,6/4,2/4,8% do dano por turno, por 2 turnos do alvo.

**Ativa — Jardim Venenoso:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 35/40/45/50% do ataque comum, metade se resistir com Vigor; se falhar na resistência de Vigor, o alvo fica Envenenado; deixa 8/9,6/11,2/12,8% do dano por turno, por 2 turnos. Alcance 20 m.

## Objetos e expressão

### Correntes

**Acesso:** Sorteio.

**Passiva — Elo Implacável:** +8/9,6/11,2/12,8% de dano contra alvo sob alguma condição.

**Ativa — Grilhões:** Ataque com 90/95/100/105% do ataque comum; se falhar na resistência de Destreza, o alvo fica Contido; drena até 15/30/45/60 de mana. Alcance 20 m.

### Espadas

**Acesso:** Sorteio.

**Passiva — Duelista:** +1 no acerto contra alvo com HP cheio.

**Ativa — Arsenal Flutuante:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 60/65/70/75% do ataque comum, metade se resistir com Destreza. Alcance 20 m.

### Corte

**Acesso:** Sorteio.

**Passiva — Fio Perfeito:** +3/3,6/4,2/4,8% de dano em todo ataque; ignora 1 ponto de cobertura.

**Ativa — Corte Absoluto:** Ataque com 120/125/130/135% do ataque comum. Alcance 20 m.

### Fios

**Acesso:** Sorteio.

**Passiva — Teia de Controle:** +1 no acerto contra alvo sob alguma condição; quem você acerta perde 2 m de movimento.

**Ativa — Marionetes:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 35/40/45/50% do ataque comum, metade se resistir com Destreza; se falhar na resistência de Destreza, o alvo é puxado 3 m e fica Contido. Alcance 20 m.

### Espelhos

**Acesso:** Sorteio.

**Passiva — Reflexo:** Reduz 4/4,8/5,6/6,4% do dano mágico; devolve 6/7,2/8,4/9,6% do dano físico sofrido de perto, sem derrubar o atacante.

**Ativa — Golpe Espelhado:** Ataque com 90/95/100/105% do ataque comum; o alvo sofre -1 no próximo ataque; você ganha escudo de 9/10,8/12,6/14,4% do HP máximo contra o próximo golpe. Alcance 20 m.

### Pintura

**Acesso:** Sorteio.

**Passiva — Traço Enganoso:** Ataques contra você sofrem -1 no acerto no primeiro ataque de cada rodada; quem você acerta fica marcado: +1 no acerto de você e dos aliados contra ele, até o fim da rodada seguinte.

**Ativa — Tela Viva:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 38/43/48/53% do ataque comum, metade se resistir com Inteligência; você ganha escudo de 7/8,4/9,8/11,2% do HP máximo contra o próximo golpe. Alcance 20 m.

### Comida

**Acesso:** Sorteio.

**Passiva — Ração Partilhada:** No começo do seu turno, o aliado mais ferido (ou você) recupera 1,5/1,8/2,1/2,4% do HP máximo.

**Ativa — Banquete:** Alcança você e todos os aliados em combate; recupera 7/8,4/9,8/11,2% do HP máximo. Alcance 20 m.

### Som

**Acesso:** Sorteio.

**Passiva — Ressonância:** Ignora 1 ponto de cobertura; quem você acerta sofre -1 no próximo ataque.

**Ativa — Onda de Ruptura:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 45/50/55/60% do ataque comum, metade se resistir com Vigor; se falhar na resistência de Vigor, o alvo fica Surdo; desfaz guarda, escudo e golpe preparado do alvo. Alcance 20 m.

### Canção

**Acesso:** Sorteio.

**Passiva — Cadência:** +2/2/3/3 na iniciativa; no começo do seu turno, o aliado mais ferido (ou você) recupera 1,2/1,4/1,7/1,9% do HP máximo.

**Ativa — Harmonia:** Alcança você e todos os aliados em combate; recupera 5/6/7/8% do HP máximo; remove as condições negativas. Alcance 20 m.

### Bússola

**Acesso:** Sorteio.

**Passiva — Rumo Certo:** +1 no acerto a 8 m ou mais; +2 m de movimento.

**Ativa — Rota de Perseguição:** Avança até 8/10/12/14 m, sem gastar movimento; ataque com 100/105/110/115% do ataque comum; marca o alvo: +1 no acerto contra ele. Alcance 20 m.

### Chaves

**Acesso:** Sorteio.

**Passiva — Sem Trancas:** Vantagem em resistências de Destreza e Força.

**Ativa — Chave Mestra:** Ataque com 110/115/120/125% do ataque comum; desfaz guarda, escudo e golpe preparado do alvo; remove as suas condições negativas. Alcance 20 m.

### Dados

**Acesso:** Sorteio.

**Passiva — Sorte de Principiante:** +1 no acerto quando você está com até metade do HP; +8/9,6/11,2/12,8% de dano no primeiro acerto de cada luta ou sala.

**Ativa — Aposta Arcana:** Ataque com 95/100/105/110% do ataque comum, multiplicado pela sorte (de ×0,6 a ×1,5). Alcance 20 m.

### Dança Butoh

**Acesso:** Sorteio.

**Passiva — Passo Ritual:** Ataques contra você sofrem -1 no acerto a até 4 m.

**Ativa — Dança das Formas:** Avança até 6/8/10/12 m, sem gastar movimento; ataque com 75/80/85/90% do ataque comum; se acertar, salta para até 1/1/2/2 inimigo(s) a 6 m com 50% dessa força, metade se resistir com Destreza. Alcance 20 m.

### Cunhas de Gelo

**Acesso:** Sorteio.

**Passiva — Estacas Frias:** +6/7,2/8,4/9,6% de dano no primeiro acerto de cada luta ou sala; quem você acerta perde 2 m de movimento.

**Ativa — Campo de Estacas:** Ataque com 70/75/80/85% do ataque comum; se acertar, salta para até 1/1/2/2 inimigo(s) a 6 m com 50% dessa força, metade se resistir com Força; se falhar na resistência de Força, o alvo fica Contido. Alcance 20 m.

## Especiais

### Luz

**Acesso:** Sorteio.

**Passiva — Olhar Luminoso:** Ignora 1 ponto de cobertura. Quem você acerta fica iluminado: +1 no acerto de você e dos aliados contra ele, até o fim da rodada seguinte.

**Ativa — Feixe Revelador:** Feixe em linha em até 2/2/3/3 inimigos na direção do alvo: 45/50/55/60% do ataque comum, metade se resistir com D. Tira invisibilidade e deixa todos iluminados. Alcance 20 m.

### Trevas

**Acesso:** Sorteio.

**Passiva — Absorção Sombria:** Quem você acerta sofre -1 no próximo ataque; cada acerto drena até 10/20/30/40 de mana.

**Ativa — Mar de Trevas:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 40/45/50/55% do ataque comum, metade se resistir com Vigor; se falhar na resistência de Vigor, o alvo fica Cego; desfaz guarda, escudo e golpe preparado do alvo. Alcance 20 m.

### Sombras

**Acesso:** Sorteio.

**Passiva — Emboscada:**

- NV1: Contra inimigo isolado (nenhum aliado dele a 4 m) ou com até metade do HP: +1 no acerto.
- NV30: Contra inimigo isolado (nenhum aliado dele a 4 m) ou com até metade do HP: +1 no acerto e +3% de dano.
- NV60: Contra inimigo isolado (nenhum aliado dele a 4 m) ou com até metade do HP: +1 no acerto e +5% de dano.
- NV90: Contra inimigo isolado (nenhum aliado dele a 4 m) ou com até metade do HP: +1 no acerto e +7% de dano.

**Ativa — Passo Sombrio:** Atravessa até 6/8/10/12 m pela sombra, sem gastar movimento nem provocar oportunidade, e ataca com 100/105/110/115% do ataque comum. Alcance 20 m.

### Espacial

**Acesso:** Sorteio.

**Passiva — Distorção Local:** +2/2/3/3 na iniciativa; +2 m de movimento.

**Ativa — Salto Espacial:** Avança até 16/18/20/22 m, sem gastar movimento; ataque com 105/110/115/120% do ataque comum. Alcance 20 m.

### Tempo

**Acesso:** Sorteio.

**Passiva — Antecipação:** +3/3/4/4 na iniciativa.

**Ativa — Campo Temporal:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 50/55/60/65% do ataque comum, metade se resistir com Inteligência; tira 2 m de movimento; adianta em 1 rodada a recarga de uma técnica sua. Alcance 20 m.

### Gravidade

**Acesso:** Sorteio.

**Passiva — Peso Oculto:** +4/4,8/5,6/6,4% de dano a 8 m ou mais; quem você acerta perde 2 m de movimento.

**Ativa — Poço Gravitacional:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 36/41/46/51% do ataque comum, metade se resistir com Força; se falhar na resistência de Força, o alvo principal é puxado 4 m e fica Caído. Alcance 20 m.

### Estrelas

**Acesso:** Sorteio.

**Passiva — Constelação:** Recupera 0,8/1/1,1/1,3% da mana máxima no começo do seu turno; quem você acerta fica marcado: +1 no acerto de você e dos aliados contra ele, até o fim da rodada seguinte.

**Ativa — Chuva Estelar:** Ataque com 75/80/85/90% do ataque comum; se acertar, salta para até 1/1/2/2 inimigo(s) a 6 m com 50% dessa força, metade se resistir com Destreza; você ganha escudo de 7/8,4/9,8/11,2% do HP máximo contra o próximo golpe. Alcance 20 m.

### Sonhos

**Acesso:** Sorteio.

**Passiva — Mente Desperta:** Vantagem em resistências de Inteligência; quem você acerta sofre -1 no próximo ataque.

**Ativa — Pesadelo:** Ataque com 75/80/85/90% do ataque comum; se falhar na resistência de Inteligência, o alvo fica Enfeitiçado. Alcance 20 m.

### Memória

**Acesso:** Sorteio.

**Passiva — Arquivo de Combate:** +1 no acerto contra alvo com até metade do HP; vantagem em resistências de Inteligência.

**Ativa — Recordar o Golpe:** Ataque com 100/105/110/115% do ataque comum; adianta em 1 rodada a recarga de uma técnica sua. Alcance 20 m.

### Imitação

**Acesso:** Sorteio.

**Passiva — Mimetismo:** Reduz 4/4,8/5,6/6,4% do dano mágico; +2/2/3/3 na iniciativa.

**Ativa — Cópia Parcial:** Ataque com 85/90/95/100% do ataque comum; desfaz guarda, escudo e golpe preparado do alvo; drena até 15/30/45/60 de mana; você ganha escudo de 8/9,6/11,2/12,8% do HP máximo contra o próximo golpe. Alcance 20 m.

### Modificação

**Acesso:** Sorteio.

**Passiva — Adaptação Arcana:** Vantagem em resistências de Destreza e Vigor.

**Ativa — Reconfiguração:** Ataque com 95/100/105/110% do ataque comum; se falhar na resistência de Força, o alvo fica Caído; remove as suas condições negativas. Alcance 20 m.

### Transmutação

**Acesso:** Sorteio.

**Passiva — Alquimia Menor:** Cada acerto drena até 12/24/36/48 de mana.

**Ativa — Decompor Matéria:** Ataque com 110/115/120/125% do ataque comum; desfaz guarda, escudo e golpe preparado do alvo; drena até 20/40/60/80 de mana. Alcance 20 m.

### Recombinação

**Acesso:** Sorteio.

**Passiva — Síntese:** Reduz 3/3,6/4,2/4,8% do dano recebido; recupera 0,8/1/1,1/1,3% do HP máximo no começo do seu turno.

**Ativa — Estrutura Recombinada:** Alcança você ou um aliado; recupera 6/7,2/8,4/9,6% do HP máximo; ganha escudo de 10/12/14/16% do HP máximo contra o próximo golpe; remove as condições negativas. Alcance 20 m.

### Permeação

**Acesso:** Sorteio.

**Passiva — Corpo Permeável:** Ignora 1 ponto de cobertura; ataques contra você sofrem -1 no acerto a até 4 m.

**Ativa — Passagem Intangível:** Avança até 8/10/12/14 m, sem gastar movimento; ataque com 95/100/105/110% do ataque comum; desfaz guarda, escudo e golpe preparado do alvo. Alcance 20 m.

### Selamento

**Acesso:** Sorteio.

**Passiva — Lacre Leve:** Reduz 4/4,8/5,6/6,4% do dano mágico; quem você acerta sofre -1 no próximo ataque.

**Ativa — Selo de Supressão:** Ataque com 100/105/110/115% do ataque comum; se falhar na resistência de Inteligência, o alvo fica Silenciado; drena até 20/40/60/80 de mana. Alcance 20 m.

### Barreira

**Acesso:** Sorteio.

**Passiva — Barreira Reflexa:** Reduz 3/3,6/4,2/4,8% do dano mágico; o primeiro golpe sofrido em cada luta ou sala perde 22/26,4/30,8/35,2% do dano.

**Ativa — Domo Protetor:** Alcança você e todos os aliados em combate; ganha escudo de 5/6/7/8% do HP máximo contra o próximo golpe; remove as condições negativas. Não gasta a ação principal. Alcance 20 m.

### Balança

**Acesso:** Sorteio.

**Passiva — Compensação:** +7/8,4/9,8/11,2% de dano quando você tem menos HP, em proporção, que o alvo.

**Ativa — Julgamento:** Ataque com 90/95/100/105% do ataque comum; recupera em HP 15/18/21/24% do dano; drena até 15/30/45/60 de mana. Alcance 20 m.

### Legião

**Acesso:** Sorteio.

**Passiva — Pressão da Formação:** +5/6/7/8% de dano contra inimigo isolado; +2/2/3/3 na iniciativa.

**Ativa — Pelotão Arcano:** Ataque com 80/85/90/95% do ataque comum; se acertar, salta para até 1/1/2/2 inimigo(s) a 6 m com 50% dessa força, metade se resistir com Força; se falhar na resistência de Força, o alvo é empurrado 2 m. Alcance 20 m.

### Alma

**Acesso:** Sorteio.

**Passiva — Vínculo de Essência:** Recupera em HP 3/3,6/4,2/4,8% do dano causado; cada acerto drena até 8/16/24/32 de mana.

**Ativa — Ressonância das Almas:** Ataque com 85/90/95/100% do ataque comum; se falhar na resistência de Inteligência, o alvo fica Amedrontado; recupera em HP 8/9,6/11,2/12,8% do dano. Alcance 20 m.

### Cadáveres de Alma

**Acesso:** Sorteio.

**Passiva — Vestígio Guardião:** O primeiro golpe sofrido em cada luta ou sala perde 10/12/14/16% do dano; recupera em HP 3/3,6/4,2/4,8% do dano causado.

**Ativa — Exército de Ecos:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 40/45/50/55% do ataque comum, metade se resistir com Inteligência; se falhar na resistência de Inteligência, o alvo fica Amedrontado. Alcance 20 m.

### Palavras

**Acesso:** Sorteio.

**Passiva — Verbo Firme:** +1 no acerto contra alvo com HP cheio; vantagem em resistências de Inteligência.

**Ativa — Comando Verbal:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 36/41/46/51% do ataque comum, metade se resistir com Inteligência; se falhar na resistência de Inteligência, o alvo principal fica Caído; o alvo sofre -1 no próximo ataque. Alcance 20 m.

### Maldições

**Acesso:** Sorteio.

**Passiva — Marca Amaldiçoada:** +4/4,8/5,6/6,4% de dano contra alvo com até metade do HP; acertos deixam 3/3,6/4,2/4,8% do dano por turno, por 2 turnos do alvo.

**Ativa — Maldição Vinculada:** Ataque com 85/90/95/100% do ataque comum; deixa 20/24/28/32% do dano por turno, por 2 turnos; o alvo sofre -1 no próximo ataque. Alcance 20 m.

### Árvore do Mundo

**Acesso:** Sorteio.

**Passiva — Rede de Raízes:** Recupera 0,8/1/1,1/1,3% da mana máxima no começo do seu turno; no começo do seu turno, o aliado mais ferido (ou você) recupera 1,2/1,4/1,7/1,9% do HP máximo.

**Ativa — Ramos da Vida:** Alcança você e todos os aliados em combate; recupera 5/6/7/8% do HP máximo; recupera 4/4,8/5,6/6,4% da mana máxima. Alcance 20 m.

## Anime adicional

### Papel

**Acesso:** Sorteio.

**Passiva — Folhas Guardiãs:** O primeiro golpe que você sofre em cada luta ou sala perde 30/35/40/45% do dano.

**Ativa — Origami:** Escolha: lanca N (100/105/110/115% do ataque comum); escudo eu ou aN (protege 18/20/22/24% do HP máximo contra o próximo golpe, até o turno do protegido); laco N (50/55/60/65% do ataque comum, metade se resistir com D; se falhar, fica Contido). Alcance 20 m.

### Catalisador

**Acesso:** Sorteio.

**Passiva — Reação Contínua:** +3/3,6/4,2/4,8% de dano a 8 m ou mais; recupera 1/1,2/1,4/1,6% da mana máxima no começo do seu turno.

**Ativa — Reação Catalítica:** Ataque com 105/110/115/120% do ataque comum; drena até 15/30/45/60 de mana; adianta em 1 rodada a recarga de uma técnica sua. Alcance 20 m.

## Referências de progressão

### Antimagia

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Anulação:** Ignora 1 ponto de cobertura; reduz 10/12/14/16% do dano mágico.

**Ativa — Lâmina Antimágica:** Ataque com 105/110/115/120% do ataque comum; se falhar na resistência de Inteligência, o alvo fica Silenciado; desfaz guarda, escudo e golpe preparado do alvo. Alcance 20 m.

### Fogo Demoníaco

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Chama Infernal:** Acertos deixam 5/6/7/8% do dano por turno, por 2 turnos do alvo; recupera em HP 2/2,4/2,8/3,2% do dano causado.

**Ativa — Combustão Profana:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 52/57/62/67% do ataque comum, metade se resistir com Destreza; deixa 12/14,4/16,8/19,2% do dano por turno, por 2 turnos; custa 4% do seu HP máximo. Alcance 20 m.

### Gelo Demoníaco

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Geada Abissal:** Reduz 3/3,6/4,2/4,8% do dano mágico; quem você acerta perde 2 m de movimento; quem você acerta sofre -1 no próximo ataque.

**Ativa — Inverno do Submundo:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 35/40/45/50% do ataque comum, metade se resistir com Força; se falhar na resistência de Força, o alvo fica Congelado. Alcance 20 m.

### Luz Demoníaca

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Radiação Profana:** Acertos deixam 3/3,6/4,2/4,8% do dano por turno, por 2 turnos do alvo; quem você acerta fica marcado: +1 no acerto de você e dos aliados contra ele, até o fim da rodada seguinte.

**Ativa — Facho de Ruptura:** Atinge até 2/2/3/3 inimigos em linha com 50/55/60/65% do ataque comum, metade se resistir com Destreza; marca o alvo: +1 no acerto contra ele; desfaz guarda, escudo e golpe preparado do alvo. Alcance 20 m.

### Água Demoníaca

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Corrente Drenante:** Reduz 3/3,6/4,2/4,8% do dano físico; quem você acerta perde 2 m de movimento; cada acerto drena até 12/24/36/48 de mana.

**Ativa — Maré Abissal:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 45/50/55/60% do ataque comum, metade se resistir com Força; se falhar na resistência de Força, o alvo é puxado 4 m; drena até 15/30/45/60 de mana. Alcance 20 m.

### Bestas Demoníacas

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Predação:** +6/7,2/8,4/9,6% de dano contra alvo com até metade do HP; recupera em HP 3/3,6/4,2/4,8% do dano causado.

**Ativa — Predador Infernal:** Avança até 8/10/12/14 m, sem gastar movimento; ataque com 95/100/105/110% do ataque comum; se falhar na resistência de Força, o alvo fica Agarrado; recupera em HP 8/9,6/11,2/12,8% do dano. Alcance 20 m.

### Espinheiros Verdadeiros

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Espinhos Primordiais:** Devolve 12/14,4/16,8/19,2% do dano físico sofrido de perto, sem derrubar o atacante; quem você acerta perde 2 m de movimento.

**Ativa — Cerca Primordial:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 35/40/45/50% do ataque comum, metade se resistir com Destreza; se falhar na resistência de Destreza, o alvo fica Contido; deixa 8/9,6/11,2/12,8% do dano por turno, por 2 turnos. Alcance 20 m.

### Algodão Verdadeiros

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Nuvem Primordial:** O primeiro golpe sofrido em cada luta ou sala perde 20/24/28/32% do dano; no começo do seu turno, o aliado mais ferido (ou você) recupera 1/1,2/1,4/1,6% do HP máximo.

**Ativa — Fortaleza das Nuvens:** Alcança você e todos os aliados em combate; recupera 3/3,6/4,2/4,8% do HP máximo; ganha escudo de 7/8,4/9,8/11,2% do HP máximo contra o próximo golpe. Alcance 20 m.

### Terra Verdadeiros

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Solo Primordial:** Reduz 5/6/7/8% do dano físico; o primeiro golpe sofrido em cada luta ou sala perde 10/12/14/16% do dano; vantagem em resistências de Força e Destreza.

**Ativa — Continente Primordial:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 34/39/44/49% do ataque comum, metade se resistir com Destreza; se falhar na resistência de Destreza, o alvo principal fica Caído; você ganha escudo de 5/6/7/8% do HP máximo contra o próximo golpe. Alcance 20 m.

### Fogo Verdadeiros

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Combustão Verdadeira:** Vantagem em resistências de Vigor; acertos deixam 5/6/7/8% do dano por turno, por 2 turnos do alvo.

**Ativa — Sol Primordial:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 45/50/55/60% do ataque comum, metade se resistir com Destreza; deixa 10/12/14/16% do dano por turno, por 2 turnos; remove as suas condições negativas. Alcance 20 m.

### Raio Verdadeiros

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Descarga Primordial:** +10/12/14/16% de dano no primeiro acerto de cada luta ou sala; +2/2/3/3 na iniciativa; quem você acerta sofre -1 no próximo ataque.

**Ativa — Arco Primordial:** Ataque com 85/90/95/100% do ataque comum; se acertar, salta para até 1/1/2/2 inimigo(s) a 6 m com 50% dessa força, metade se resistir com Destreza; desfaz guarda, escudo e golpe preparado do alvo; drena até 15/30/45/60 de mana. Alcance 20 m.

### Plantas Verdadeiros

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Flora Verdadeira:** Recupera 1,5/1,8/2,1/2,4% do HP máximo no começo do seu turno; quem você acerta perde 2 m de movimento.

**Ativa — Floresta Primordial:** Atinge até 2/2/3/3 inimigos a 3 m do alvo com 30/35/40/45% do ataque comum, metade se resistir com Destreza; se falhar na resistência de Destreza, o alvo fica Contido; recupera em HP 8/9,6/11,2/12,8% do dano. Alcance 20 m.

### Água Verdadeiros

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Oceano Interior:** Recupera 1,2/1,4/1,7/1,9% do HP máximo no começo do seu turno; recupera 0,8/1/1,1/1,3% da mana máxima no começo do seu turno.

**Ativa — Maré de Recomposição:** Alcança você ou um aliado; recupera 12/14,4/16,8/19,2% do HP máximo; recupera 5/6/7/8% da mana máxima; remove as condições negativas. Alcance 20 m.

### Vento Verdadeiros

**Acesso:** Restrito: exige aquisição e autorização da campanha.

**Passiva — Céu Primordial:** Ataques contra você sofrem -1 no acerto a 8 m ou mais; +2/2/3/3 na iniciativa; +2 m de movimento.

**Ativa — Tempestade Natural:** Avança até 8/10/12/14 m, sem gastar movimento; atinge até 2/2/3/3 inimigos em linha com 50/55/60/65% do ataque comum, metade se resistir com Destreza; se falhar na resistência de Destreza, o alvo é empurrado 4 m. Alcance 20 m.

# Apêndice B — Catálogo das técnicas

Movimentos atuais e referência de migração.

## Técnicas especializadas atuais

### G01 — Pulso

Especialização: Fundamentos compartilhados. Marco: inicial, NV1.
Função: Ataque econômico.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 25. Recarga: 0 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 50% do dano mágico comum.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G01 1

### G02 — Rajada de Pressão

Especialização: Fundamentos compartilhados. Marco: inicial, NV1.
Função: Pressionar a aproximação.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 100. Recarga: 1 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 100% do dano mágico comum.
Reduz movimento em 2 m, máximo combinado 4 m. Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 0.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G02 1

### G03 — Escudo Persistente

Especialização: Fundamentos compartilhados. Marco: inicial, NV1.
Função: Absorver uma ameaça.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 100. Recarga: 2 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 1, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G03 eu

### G12 — Impacto Concentrado

Especialização: Destruição. Marco: inicial, NV1.
Função: Explosão em alvo único.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 125. Recarga: 2 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 125% do dano mágico comum.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G12 1

### G13 — Guarda de Vanguarda

Especialização: Proteção. Marco: inicial, NV1.
Função: Sustentar dois impactos.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 100. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Reduz 40% do dano residual de 2 impacto(s); não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G13 eu

### G14 — Amarra de Aproximação

Especialização: Controle. Marco: inicial, NV1.
Função: Conter avanço físico.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 100. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 30% do dano mágico comum.
Contém movimento, sem retirar ataque. Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 0.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G14 1

### G15 — Quebra de Preparação

Especialização: Controle. Marco: inicial, NV1.
Função: Interromper golpe anunciado.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 100. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 40% do dano mágico comum.
interrupt Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir.
Empurra até 3 m. Resistência d20 + D + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G15 1

### G16 — Arrancada Mágica

Especialização: Mobilidade. Marco: inicial, NV1.
Função: Ampliar movimento sem perder ataque.
Tempo de conjuração: 1 movimento do turno, preserva a ação principal.
Alcance: movimento normal + 6 m; destino absoluto no mapa.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 50. Recarga: 2 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Usa o movimento do turno com 6 m adicionais; preserva a ação principal.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G16 6

### G17 — Passo Velado

Especialização: Mobilidade. Marco: inicial, NV1.
Função: Mover com proteção de acerto.
Tempo de conjuração: 1 movimento do turno, preserva a ação principal.
Alcance: movimento normal + 0 m; destino absoluto no mapa.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 75. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Usa o movimento do turno com 0 m adicionais; preserva a ação principal.
+1 nas defesas, teto combinado +2; 2 acerto(s) ou prazo. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G17 6

### G18 — Recomposição

Especialização: Recuperação. Marco: inicial, NV1.
Função: Curar aliado consciente.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 125. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Cura (100 + 50P) × 1; somente consciente.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G18 eu

### G19 — Amparo Preventivo

Especialização: Recuperação. Marco: inicial, NV1.
Função: Proteger e tratar lentidão.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 75. Recarga: 2 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 0.6, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Remove lentidão; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G19 eu

### G20 — Lança Perfurante

Especialização: Destruição. Marco: NV5.
Função: Dano perfurante.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 150. Recarga: 2 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 105% do dano mágico comum; +10% de dano perfurante.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G20 1

### G21 — Explosão de Cerco

Especialização: Destruição. Marco: NV5.
Função: Punir alvos agrupados.
Tempo de conjuração: 1 ação principal.
Alcance: 16 m.
Alvos: inimigo identificado pelo número; máximo 2; separação máxima 4 m.
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 80% do dano mágico comum.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G21 1,2

### G22 — Ruptura de Barreira

Especialização: Destruição. Marco: NV10.
Função: Abrir proteção antes do impacto.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 175. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Dissipa até 250 pontos de escudo, sem remover guarda.
Ataque: 100% do dano mágico comum.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G22 1

### G23 — Execução Arcana

Especialização: Destruição. Marco: NV10.
Função: Finalizar inimigo ferido.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 175. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 100% do dano mágico comum; +60 pontos percentuais contra alvo com HP até 50%.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G23 1

### G24 — Disparo de Supressão

Especialização: Destruição. Marco: NV20.
Função: Punir conjurador que prepara ataque.
Tempo de conjuração: 1 ação principal.
Alcance: 22 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 200. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 100% do dano mágico comum; +50 pontos percentuais contra alvo preparando golpe.
interrupt Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G24 1

### G25 — Estilhaços Cruzados

Especialização: Destruição. Marco: NV20.
Função: Distribuir dano e abrir defesas.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: inimigo identificado pelo número; máximo 3; separação máxima 5 m.
Custo de mana: 200. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 70% do dano mágico comum.
Alvo recebe +15% bruto por 1 tentativa(s) ofensiva(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G25 1,2

### G26 — Marca de Demolição

Especialização: Destruição. Marco: NV35.
Função: Preparar foco ofensivo do grupo.
Tempo de conjuração: 1 ação principal.
Alcance: 22 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 225. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 80% do dano mágico comum.
Alvo recebe +25% bruto por 3 tentativa(s) ofensiva(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G26 1

### G27 — Ponto de Ruptura

Especialização: Destruição. Marco: NV35.
Função: Explorar alvo contido ou lento.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 225. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 105% do dano mágico comum; +6% de dano perfurante; +60 pontos percentuais contra alvo contido/lento.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G27 1

### G28 — Bombardeio Dirigido

Especialização: Destruição. Marco: NV50.
Função: Alcançar posições separadas.
Tempo de conjuração: 1 ação principal.
Alcance: 24 m.
Alvos: inimigo identificado pelo número; máximo 3; separação máxima 60 m.
Custo de mana: 250. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 85% do dano mágico comum.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G28 1,2

### G29 — Colapso de Cobertura

Especialização: Destruição. Marco: NV50.
Função: Desmontar proteção e punir defesa.
Tempo de conjuração: 1 ação principal.
Alcance: 22 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 250. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Dissipa até 500 pontos de escudo, sem remover guarda.
Ataque: 110% do dano mágico comum; +40 pontos percentuais contra alvo protegido.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G29 1

### G30 — Detonação de Marca

Especialização: Destruição. Marco: NV65.
Função: Converter vulnerabilidade em dano.
Tempo de conjuração: 1 ação principal.
Alcance: 24 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 275. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 115% do dano mágico comum; +65 pontos percentuais contra alvo vulnerável.
Consome vulnerabilidade após acerto.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G30 1

### G31 — Varredura de Vanguarda

Especialização: Destruição. Marco: NV65.
Função: Quebrar linha de frente.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: inimigo identificado pelo número; máximo 3; separação máxima 6 m.
Custo de mana: 275. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 80% do dano mágico comum.
Empurra até 4 m. Resistência d20 + D + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G31 1,2

### G32 — Execução em Cadeia

Especialização: Destruição. Marco: NV80.
Função: Converter abate em pressão para a próxima ação.
Tempo de conjuração: 1 ação principal.
Alcance: 24 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 325. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 135% do dano mágico comum; +8% de dano perfurante.
Se o golpe derrotar o alvo, o conjurador recupera até 50 mana e prepara +25% bruto para a próxima tentativa; uma ativação por uso da técnica. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G32 1

### G33 — Fogo de Contenção

Especialização: Destruição. Marco: NV80.
Função: Punir agrupamento e reduzir resposta.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número; máximo 3; separação máxima 6 m.
Custo de mana: 300. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 85% do dano mágico comum.
Reduz próximo dano bruto em 20%; 1 ataque(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G33 1,2

### G34 — Cataclismo Coordenado

Especialização: Destruição. Marco: NV100.
Função: Abrir o caminho para o grupo.
Tempo de conjuração: 1 ação principal.
Alcance: 26 m.
Alvos: inimigo identificado pelo número; máximo 3; separação máxima 8 m.
Custo de mana: 450. Recarga: 6 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Dissipa até 400 pontos de escudo, sem remover guarda.
Ataque: 115% do dano mágico comum.
Alvo recebe +20% bruto por 2 tentativa(s) ofensiva(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Uma utilização desta técnica por expedição. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G34 1,2

### G35 — Sentença do Núcleo

Especialização: Destruição. Marco: NV100.
Função: Decidir uma janela contra o boss.
Tempo de conjuração: 1 ação principal.
Alcance: 24 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 450. Recarga: 6 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 150% do dano mágico comum; +9% de dano perfurante; +75 pontos percentuais contra alvo preparando golpe ou com HP até 50%.
interrupt Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir.
Limites: Uma utilização desta técnica por expedição. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G35 1

### G36 — Barreira de Reserva

Especialização: Proteção. Marco: NV5.
Função: Absorver dois ataques menores.
Tempo de conjuração: 1 ação principal.
Alcance: 15 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 125. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 0.8, 2 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G36 eu

### G37 — Vínculo de Interceptação

Especialização: Proteção. Marco: NV5.
Função: Dividir ameaça com o protetor.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: outro aliado consciente (aN).
Custo de mana: 125. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Encaminha 35% do dano residual ao protetor ativo a até 12 m como dano não letal; 2 impacto(s), sem cadeias. Prazo: até o fim da rodada de aplicação + 1.
Limites: Exige outro aliado; indisponível na Arena 1×1. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G37 a2

### G38 — Escudo de Resposta

Especialização: Proteção. Marco: NV10.
Função: Amortecer e devolver parte do impacto.
Tempo de conjuração: 1 ação principal.
Alcance: 15 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 0.8, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Se sobreviver ao dano, devolve 20% do HP perdido, máximo 150; 1 vez(es), sem cadeia ou propriedades extras. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G38 eu

### G39 — Abrigo Compartilhado

Especialização: Proteção. Marco: NV10.
Função: Proteger até três companheiros próximos.
Tempo de conjuração: 1 ação principal.
Alcance: 10 m.
Alvos: grupo ou aliados aN separados por vírgula; máximo 3; separação máxima 6 m.
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 0.6, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G39 grupo

### G40 — Guarda de Conjurador

Especialização: Proteção. Marco: NV20.
Função: Proteger preparação e reduzir pressão.
Tempo de conjuração: 1 ação principal.
Alcance: 15 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 175. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Reduz 40% do dano residual de 1 impacto(s); não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 1.
Escudo de (100 + 100P) × 0.7, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G40 eu

### G41 — Dissipação Defensiva

Especialização: Proteção. Marco: NV20.
Função: Dispersar marcas adversárias e refazer escudo.
Tempo de conjuração: 1 ação principal.
Alcance: 15 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Remove vulnerabilidade, marca adversária; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Escudo de (100 + 100P) × 0.8, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G41 eu

### G42 — Linha de Escudos

Especialização: Proteção. Marco: NV35.
Função: Cobrir aliados agrupados por dois impactos.
Tempo de conjuração: 1 ação principal.
Alcance: 14 m.
Alvos: grupo ou aliados aN separados por vírgula; máximo 3; separação máxima 5 m.
Custo de mana: 200. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 0.65, 2 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G42 grupo

### G43 — Sentinela de Retaguarda

Especialização: Proteção. Marco: NV35.
Função: Interceptar e bloquear o golpe restante.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: outro aliado consciente (aN).
Custo de mana: 200. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Encaminha 40% do dano residual ao protetor ativo a até 12 m como dano não letal; 2 impacto(s), sem cadeias. Prazo: até o fim da rodada de aplicação + 1.
Escudo de (100 + 100P) × 0.5, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Exige outro aliado; indisponível na Arena 1×1. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G43 a2

### G44 — Refúgio Contra Magia

Especialização: Proteção. Marco: NV50.
Função: Reduzir três ameaças mágicas.
Tempo de conjuração: 1 ação principal.
Alcance: 15 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 225. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Reduz 50% do dano residual de 3 impacto(s) mágico; não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G44 eu

### G45 — Bastião Corporal

Especialização: Proteção. Marco: NV50.
Função: Reduzir três ameaças físicas.
Tempo de conjuração: 1 ação principal.
Alcance: 15 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 225. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Reduz 50% do dano residual de 3 impacto(s) físico; não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G45 eu

### G46 — Círculo de Proteção

Especialização: Proteção. Marco: NV65.
Função: Sustentar posição defensiva do grupo.
Tempo de conjuração: 1 ação principal.
Alcance: 16 m.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 250. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Zona de guarda, centro escolhido, raio 6 m: 30% de redução; vale somente dentro da área e por 2 rodadas. Zonas hostis não tiram ação; sair do raio elimina o efeito.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G46 6

### G47 — Reversão de Pressão

Especialização: Proteção. Marco: NV65.
Função: Proteger com resposta aos agressores.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 250. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Reduz 35% do dano residual de 2 impacto(s); não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 1.
Se sobreviver ao dano, devolve 25% do HP perdido, máximo 250; 2 vez(es), sem cadeia ou propriedades extras. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G47 eu

### G48 — Muralha de Retomada

Especialização: Proteção. Marco: NV80.
Função: Limpar controle e refazer a proteção.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 300. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Remove lentidão, contenção, vulnerabilidade; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Escudo de (100 + 100P) × 1.4, 2 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G48 eu

### G49 — Âncora de Proteção

Especialização: Proteção. Marco: NV80.
Função: Preservar posição e preparação do aliado.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 300. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Impede 2 deslocamento(s) forçado(s), incluindo propriedades mágicas; não impede o movimento voluntário. Prazo: até o fim da rodada de aplicação + 2.
Reduz 35% do dano residual de 2 impacto(s); não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 2.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G49 eu

### G50 — Cidadela dos Companheiros

Especialização: Proteção. Marco: NV100.
Função: Fortificar o grupo por uma janela.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: grupo ou aliados aN separados por vírgula; máximo 3; separação máxima 10 m.
Custo de mana: 450. Recarga: 6 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 1, 2 impacto(s). Prazo: até o fim da rodada de aplicação + 2.
+1 nas defesas, teto combinado +2; 2 acerto(s) ou prazo. Prazo: até o fim da rodada de aplicação + 2.
Limites: Uma utilização desta técnica por expedição. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G50 grupo

### G51 — Última Linha

Especialização: Proteção. Marco: NV100.
Função: Sustentar aliado sob foco prolongado.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 425. Recarga: 6 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 1, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 2.
Reduz 50% do dano residual de 3 impacto(s); não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 2.
Remove lentidão, contenção, vulnerabilidade; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Limites: Uma utilização desta técnica por expedição. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G51 eu

### G52 — Prisão de Avanço

Especialização: Controle. Marco: NV5.
Função: Conter e reduzir a perseguição.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 125. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 30% do dano mágico comum.
Contém movimento, sem retirar ataque. Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 0.
Reduz movimento em 2 m, máximo combinado 4 m. Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G52 1

### G53 — Desarme de Ritmo

Especialização: Controle. Marco: NV5.
Função: Reduzir a próxima ofensiva.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 125. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 35% do dano mágico comum.
Reduz próximo dano bruto em 25%; 1 ataque(s). Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G53 1

### G54 — Arrasto Tático

Especialização: Controle. Marco: NV10.
Função: Trazer inimigo para a linha de frente.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 35% do dano mágico comum.
Puxa até 5 m, mantendo pelo menos 2 m do conjurador. Resistência d20 + D + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G54 1

### G55 — Quebra de Mira

Especialização: Controle. Marco: NV10.
Função: Prejudicar a precisão do inimigo.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 35% do dano mágico comum.
-2 no acerto, máximo -2; 2 tentativa(s). Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G55 1

### G56 — Campo de Lentidão

Especialização: Controle. Marco: NV20.
Função: Cobrar movimento ao atravessar posição.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 175. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Zona de lentidão, centro escolhido, raio 5 m: 4 m; vale somente dentro da área e por 2 rodadas. Zonas hostis não tiram ação; sair do raio elimina o efeito.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G56 6

### G57 — Silenciamento de Alcance

Especialização: Controle. Marco: NV20.
Função: Obrigar mago a se aproximar.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 175. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 30% do dano mágico comum.
Limita alcance mágico a 10 m. Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G57 1

### G58 — Rompimento de Canalização

Especialização: Controle. Marco: NV35.
Função: Interromper preparo e limitar resposta.
Tempo de conjuração: 1 ação principal.
Alcance: 22 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 200. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 50% do dano mágico comum.
interrupt Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir.
Reduz próximo dano bruto em 20%; 1 ataque(s). Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G58 1

### G59 — Separação de Vanguarda

Especialização: Controle. Marco: NV35.
Função: Afastar a linha inimiga agrupada.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: inimigo identificado pelo número; máximo 2; separação máxima 5 m.
Custo de mana: 200. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 35% do dano mágico comum.
Empurra até 6 m. Resistência d20 + D + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Reduz movimento em 2 m, máximo combinado 4 m. Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 0.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G59 1,2

### G60 — Cerco de Mana

Especialização: Controle. Marco: NV50.
Função: Conter vários inimigos sem tirar ataques.
Tempo de conjuração: 1 ação principal.
Alcance: 22 m.
Alvos: inimigo identificado pelo número; máximo 3; separação máxima 6 m.
Custo de mana: 225. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 25% do dano mágico comum.
Contém movimento, sem retirar ataque. Resistência d20 + V + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 0.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G60 1,2

### G61 — Abertura Coordenada

Especialização: Controle. Marco: NV50.
Função: Marcar alvo para os ataques dos aliados.
Tempo de conjuração: 1 ação principal.
Alcance: 22 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 225. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 40% do dano mágico comum.
Alvo recebe +20% bruto por 3 tentativa(s) ofensiva(s). Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G61 1

### G62 — Zona de Interdição

Especialização: Controle. Marco: NV65.
Função: Limitar alcance em uma região.
Tempo de conjuração: 1 ação principal.
Alcance: 22 m.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 250. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Zona de alcance limitado, centro escolhido, raio 6 m: 10 m; vale somente dentro da área e por 2 rodadas. Zonas hostis não tiram ação; sair do raio elimina o efeito.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G62 6

### G63 — Desorganização do Núcleo

Especialização: Controle. Marco: NV65.
Função: Apagar preparação e proteções do alvo.
Tempo de conjuração: 1 ação principal.
Alcance: 22 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 250. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 45% do dano mágico comum.
interrupt Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir.
Dissipa até 500 pontos de escudo, sem remover guarda.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G63 1

### G64 — Convergência Forçada

Especialização: Controle. Marco: NV80.
Função: Agrupar inimigos para ataques de área.
Tempo de conjuração: 1 ação principal.
Alcance: 24 m.
Alvos: inimigo identificado pelo número; máximo 3; separação máxima 60 m.
Custo de mana: 300. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 30% do dano mágico comum.
Puxa até 8 m, mantendo pelo menos 2 m do conjurador. Resistência d20 + D + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G64 1,2

### G65 — Esgotamento Ofensivo

Especialização: Controle. Marco: NV80.
Função: Reduzir impactos e precisão de um alvo.
Tempo de conjuração: 1 ação principal.
Alcance: 24 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 300. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 40% do dano mágico comum.
Reduz próximo dano bruto em 30%; 2 ataque(s). Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
-1 no acerto, máximo -2; 2 tentativa(s). Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G65 1

### G66 — Domínio de Interdição

Especialização: Controle. Marco: NV100.
Função: Dominar espaço sem remover turnos.
Tempo de conjuração: 1 ação principal.
Alcance: 24 m.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 425. Recarga: 6 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Zona de lentidão, centro escolhido, raio 8 m: 4 m; vale somente dentro da área e por 3 rodadas. Zonas hostis não tiram ação; sair do raio elimina o efeito.
Zona de alcance limitado, centro escolhido, raio 8 m: 10 m; vale somente dentro da área e por 3 rodadas. Zonas hostis não tiram ação; sair do raio elimina o efeito.
Limites: Uma utilização desta técnica por expedição. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G66 6

### G67 — Ruptura de Formação

Especialização: Controle. Marco: NV100.
Função: Desmontar preparos e dispersar três ameaças.
Tempo de conjuração: 1 ação principal.
Alcance: 24 m.
Alvos: inimigo identificado pelo número; máximo 3; separação máxima 8 m.
Custo de mana: 425. Recarga: 6 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 60% do dano mágico comum.
interrupt Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir.
Empurra até 8 m. Resistência d20 + D + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Alvo recebe +15% bruto por 1 tentativa(s) ofensiva(s). Resistência d20 + I + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Uma utilização desta técnica por expedição. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G67 1,2

### G68 — Investida Encadeada

Especialização: Mobilidade. Marco: NV5.
Função: Avançar e golpear na mesma ação.
Tempo de conjuração: 1 ação principal e movimento disponível.
Alcance: 10 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 100. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Avança até 8 m, ficando a 2 m do alvo; exige movimento livre.
Ataque: 80% do dano mágico comum.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G68 1

### G69 — Retirada Coberta

Especialização: Mobilidade. Marco: NV5.
Função: Afastar-se com proteção ao próximo impacto.
Tempo de conjuração: 1 movimento do turno, preserva a ação principal.
Alcance: movimento normal + 4 m; destino absoluto no mapa.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 75. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Usa o movimento do turno com 4 m adicionais; preserva a ação principal.
Reduz 30% do dano residual de 1 impacto(s); não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G69 6

### G70 — Extração Aliada

Especialização: Mobilidade. Marco: NV10.
Função: Retirar aliado de posição perigosa.
Tempo de conjuração: 1 ação principal.
Alcance: 14 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 125. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Extrai aliado até 10 m em direção ao conjurador; no próprio conjurador, retira-o da ameaça mais próxima.
Escudo de (100 + 100P) × 0.5, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G70 eu

### G71 — Troca de Flanco

Especialização: Mobilidade. Marco: NV10.
Função: Trocar lugar com aliado sem perder ação.
Tempo de conjuração: 1 movimento do turno, preserva a ação principal.
Alcance: 12 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 100. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Troca posição com outro aliado.
+1 nas defesas, teto combinado +2; 1 acerto(s) ou prazo. Prazo: até o fim da rodada de aplicação + 1.
Limites: Exige outro aliado; indisponível na Arena 1×1. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G71 a2

### G72 — Ruptura de Cerco

Especialização: Mobilidade. Marco: NV20.
Função: Atacar inimigos próximos e recuar.
Tempo de conjuração: 1 ação principal e movimento disponível.
Alcance: 12 m.
Alvos: inimigo identificado pelo número; máximo 2; separação máxima 4 m.
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 50% do dano mágico comum.
Após atacar, recua até 8 m; exige movimento livre.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G72 1,2

### G73 — Passagem Assistida

Especialização: Mobilidade. Marco: NV20.
Função: Avançar junto com um aliado.
Tempo de conjuração: 1 ação principal e movimento disponível.
Alcance: 14 m.
Alvos: outro aliado e coordenada (aN:POSIÇÃO).
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Conjurador e aliado deslocam até 10 m; use aN:POSIÇÃO.
Limites: Exige outro aliado; indisponível na Arena 1×1. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G73 a2:8

### G74 — Ataque de Passagem

Especialização: Mobilidade. Marco: NV35.
Função: Avançar sobre defesa resistente.
Tempo de conjuração: 1 ação principal e movimento disponível.
Alcance: 16 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 175. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Avança até 14 m, ficando a 2 m do alvo; exige movimento livre.
Ataque: 95% do dano mágico comum; +6% de dano perfurante.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G74 1

### G75 — Evasão de Contato

Especialização: Mobilidade. Marco: NV35.
Função: Mover-se com proteção contra acerto.
Tempo de conjuração: 1 movimento do turno, preserva a ação principal.
Alcance: movimento normal + 4 m; destino absoluto no mapa.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 125. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Usa o movimento do turno com 4 m adicionais; preserva a ação principal.
+2 nas defesas, teto combinado +2; 2 acerto(s) ou prazo. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G75 6

### G76 — Corredor de Retirada

Especialização: Mobilidade. Marco: NV50.
Função: Acelerar aliados dentro de uma região.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 200. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Zona de passo ampliado, centro escolhido, raio 6 m: 4 m; vale somente dentro da área e por 2 rodadas. Zonas hostis não tiram ação; sair do raio elimina o efeito.
Zona de evasão, centro escolhido, raio 6 m: 1 de defesa; vale somente dentro da área e por 2 rodadas. Zonas hostis não tiram ação; sair do raio elimina o efeito.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G76 6

### G77 — Desvio de Ameaça

Especialização: Mobilidade. Marco: NV50.
Função: Extrair e amortecer ataques contra aliado.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 200. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Extrai aliado até 14 m em direção ao conjurador; no próprio conjurador, retira-o da ameaça mais próxima.
Reduz 50% do dano residual de 1 impacto(s); não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G77 eu

### G78 — Intercâmbio de Vanguarda

Especialização: Mobilidade. Marco: NV65.
Função: Trocar posição com inimigo resistente.
Tempo de conjuração: 1 ação principal e movimento disponível.
Alcance: 18 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 225. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Ataque: 30% do dano mágico comum.
Troca posição com inimigo após resistência de D. Resistência d20 + D + treino (se for da especialização) contra 8 + P + treino; imunidade de 3 rodadas ao efeito, mesmo ao resistir. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G78 1

### G79 — Ataque e Retirada

Especialização: Mobilidade. Marco: NV65.
Função: Golpear e sair da resposta física.
Tempo de conjuração: 1 ação principal e movimento disponível.
Alcance: 20 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 225. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Ataque: 85% do dano mágico comum.
Após atacar, recua até 10 m; exige movimento livre.
+1 nas defesas, teto combinado +2; 1 acerto(s) ou prazo. Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G79 1

### G80 — Ponte de Evacuação

Especialização: Mobilidade. Marco: NV80.
Função: Trazer até três aliados para perto.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: grupo ou aliados aN separados por vírgula; máximo 3; separação máxima 10 m.
Custo de mana: 275. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Extrai aliado até 18 m em direção ao conjurador; no próprio conjurador, retira-o da ameaça mais próxima.
Escudo de (100 + 100P) × 0.5, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G80 grupo

### G81 — Fenda de Avanço

Especialização: Mobilidade. Marco: NV80.
Função: Romper contenção própria e reposicionar.
Tempo de conjuração: 1 movimento do turno, preserva a ação principal.
Alcance: movimento normal + 12 m; destino absoluto no mapa.
Alvos: coordenada inteira entre -30 e 30.
Custo de mana: 225. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Remove contenção, lentidão; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Usa o movimento do turno com 12 m adicionais; preserva a ação principal.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G81 6

### G82 — Assalto Coordenado

Especialização: Mobilidade. Marco: NV100.
Função: Abrir ofensiva conjunta sem ações extras.
Tempo de conjuração: 1 ação principal e movimento disponível.
Alcance: 24 m.
Alvos: inimigo identificado pelo número.
Custo de mana: 400. Recarga: 6 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Avança até 22 m, ficando a 2 m do alvo; exige movimento livre.
Ataque: 120% do dano mágico comum.
Aliados a 8 m ganham +20% bruto na próxima tentativa, sem ação extra.
Limites: Uma utilização desta técnica por expedição. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G82 1

### G83 — Retirada Impossível

Especialização: Mobilidade. Marco: NV100.
Função: Libertar e reunir aliados sob pressão.
Tempo de conjuração: 1 ação principal.
Alcance: 24 m.
Alvos: grupo ou aliados aN separados por vírgula; máximo 3; separação máxima 12 m.
Custo de mana: 400. Recarga: 6 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Remove contenção, lentidão; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Extrai aliado até 22 m em direção ao conjurador; no próprio conjurador, retira-o da ameaça mais próxima.
Reduz 40% do dano residual de 2 impacto(s); não soma com defesa: vale a maior redução. Prazo: até o fim da rodada de aplicação + 1.
Limites: Uma utilização desta técnica por expedição. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G83 grupo

### G84 — Sutura e Limpeza

Especialização: Recuperação. Marco: NV5.
Função: Curar e retirar dano persistente mágico.
Tempo de conjuração: 1 ação principal.
Alcance: 15 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 150. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Cura (100 + 50P) × 1; somente consciente.
Remove dano mágico gradual; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G84 eu

### G85 — Reserva Vital

Especialização: Recuperação. Marco: NV5.
Função: Proteger e restaurar aos poucos.
Tempo de conjuração: 1 ação principal.
Alcance: 15 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 125. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 0.5, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Restaura (100 + 50P) × 0.35 por turno próprio, 2 vezes; para se incapacitado. Prazo: até o fim da rodada de aplicação + 2.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G85 eu

### G86 — Tratamento de Choque

Especialização: Recuperação. Marco: NV10.
Função: Retomar aliado ferido e desacelerado.
Tempo de conjuração: 1 ação principal.
Alcance: 15 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 175. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Cura (100 + 50P) × 1.15; somente consciente.
Remove lentidão, contenção; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G86 eu

### G87 — Transfusão de Mana

Especialização: Recuperação. Marco: NV10.
Função: Devolver reserva a um aliado.
Tempo de conjuração: 1 ação principal.
Alcance: 12 m.
Alvos: outro aliado consciente (aN).
Custo de mana: 200. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Outro aliado recupera até 100 mana; nunca cria mana líquida.
Limites: Uma utilização desta técnica por expedição. Exige outro aliado; indisponível na Arena 1×1. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G87 a2

### G88 — Triagem Compartilhada

Especialização: Recuperação. Marco: NV20.
Função: Tratar dois aliados próximos.
Tempo de conjuração: 1 ação principal.
Alcance: 15 m.
Alvos: grupo ou aliados aN separados por vírgula; máximo 2; separação máxima 6 m.
Custo de mana: 225. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Cura (100 + 50P) × 0.75; somente consciente.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G88 grupo

### G89 — Amparo Purificante

Especialização: Recuperação. Marco: NV20.
Função: Retirar prejuízo ofensivo e proteger.
Tempo de conjuração: 1 ação principal.
Alcance: 16 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 175. Recarga: 3 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Remove precisão reduzida, ofensiva reduzida, alcance limitado; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Escudo de (100 + 100P) × 0.8, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G89 eu

### G90 — Recomposição de Emergência

Especialização: Recuperação. Marco: NV35.
Função: Priorizar aliado abaixo de metade do HP.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 250. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Cura (100 + 50P) × 1.2; bônus de escala 0.6 se o alvo tiver até 50% de HP; somente consciente.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G90 eu

### G91 — Vigília Restauradora

Especialização: Recuperação. Marco: NV35.
Função: Sustentar cura em três turnos próprios.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 225. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Restaura (100 + 50P) × 0.6 por turno próprio, 3 vezes; para se incapacitado. Prazo: até o fim da rodada de aplicação + 3.
Remove dano mágico gradual; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G91 eu

### G92 — Resposta Vital

Especialização: Recuperação. Marco: NV50.
Função: Restaurar quem sobreviver aos próximos impactos.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 275. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Cura (100 + 50P) × 0.5; somente consciente.
Após perder HP sem ficar incapacitado, restaura (100 + 50P) × 0.6; 2 impacto(s), sem reviver. Prazo: até o fim da rodada de aplicação + 2.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G92 eu

### G93 — Escudo de Convalescença

Especialização: Recuperação. Marco: NV50.
Função: Manter aliado tratado sob proteção.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 250. Recarga: 4 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Cura (100 + 50P) × 0.7; somente consciente.
Escudo de (100 + 100P) × 1, 2 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G93 eu

### G94 — Círculo de Recuperação

Especialização: Recuperação. Marco: NV65.
Função: Tratar três aliados sem reviver.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: grupo ou aliados aN separados por vírgula; máximo 3; separação máxima 8 m.
Custo de mana: 325. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Cura (100 + 50P) × 0.8; somente consciente.
Remove dano mágico gradual; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G94 grupo

### G95 — Reposição Assistida

Especialização: Recuperação. Marco: NV65.
Função: Dar reserva e liberar ataque enfraquecido.
Tempo de conjuração: 1 ação principal.
Alcance: 18 m.
Alvos: outro aliado consciente (aN).
Custo de mana: 300. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Outro aliado recupera até 150 mana; nunca cria mana líquida.
Remove ofensiva reduzida, precisão reduzida; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Limites: Uma utilização desta técnica por expedição. Exige outro aliado; indisponível na Arena 1×1. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G95 a2

### G96 — Restabelecimento Profundo

Especialização: Recuperação. Marco: NV80.
Função: Curar alvo sob múltiplas condições.
Tempo de conjuração: 1 ação principal.
Alcance: 22 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 350. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Cura (100 + 50P) × 1.5; bônus de escala 0.5 se o alvo estiver sob condição negativa; somente consciente.
Remove dano mágico gradual, lentidão, contenção, ofensiva reduzida, precisão reduzida, alcance limitado; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G96 eu

### G97 — Sustento da Retaguarda

Especialização: Recuperação. Marco: NV80.
Função: Proteger grupo e recuperar em dois turnos.
Tempo de conjuração: 1 ação principal.
Alcance: 20 m.
Alvos: grupo ou aliados aN separados por vírgula; máximo 3; separação máxima 8 m.
Custo de mana: 325. Recarga: 5 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Escudo de (100 + 100P) × 0.7, 1 impacto(s). Prazo: até o fim da rodada de aplicação + 1.
Restaura (100 + 50P) × 0.45 por turno próprio, 2 vezes; para se incapacitado. Prazo: até o fim da rodada de aplicação + 2.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G97 grupo

### G98 — Renovação dos Companheiros

Especialização: Recuperação. Marco: NV100.
Função: Recompor grupo consciente e retirar condições.
Tempo de conjuração: 1 ação principal.
Alcance: 24 m.
Alvos: grupo ou aliados aN separados por vírgula; máximo 3; separação máxima 10 m.
Custo de mana: 500. Recarga: 6 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea.
Efeito:
Cura (100 + 50P) × 1.3; somente consciente.
Remove dano mágico gradual, lentidão, contenção, ofensiva reduzida, precisão reduzida, alcance limitado; não altera internação/morte. Prazo: até o fim da rodada de aplicação + 1.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Uma utilização desta técnica por expedição. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G98 grupo

### G99 — Pacto de Continuidade

Especialização: Recuperação. Marco: NV100.
Função: Sustentar aliado sem cancelar regras clínicas.
Tempo de conjuração: 1 ação principal.
Alcance: 22 m.
Alvos: você (eu) ou aliado consciente (aN).
Custo de mana: 475. Recarga: 6 rodada(s), individual por técnica.
Conjuração: magia do personagem canalizada pela técnica aprendida. Sem componente material consumível ou concentração adicional no sistema atual.
Duração: Instantânea nas parcelas imediatas; parcelas persistentes têm prazos e cargas descritos no efeito.
Efeito:
Cura (100 + 50P) × 0.8; somente consciente.
Escudo de (100 + 100P) × 1.3, 2 impacto(s). Prazo: até o fim da rodada de aplicação + 2.
Restaura (100 + 50P) × 0.65 por turno próprio, 3 vezes; para se incapacitado. Prazo: até o fim da rodada de aplicação + 3.
Limites: Consome recuperação do limite compartilhado por conjurador: 1 até NV34, 2 em NV35–79 e 3 no NV80+. Uma utilização desta técnica por expedição. Sem ações extras, ressurreição ou alta clínica. Escudos e bônus do mesmo tipo não somam; versões mais fracas não renovam as mais fortes.
Evolução: usa as fórmulas de Poder e treinamento indicadas; marcos liberam novas escolhas. Não há ampliação por espaços de magia ou gasto livre de mana.
Uso: /usar G99 eu

## IDs legados

Os nomes antigos abaixo identificam a migração de fichas; não são desbloqueios novos.

| ID | Nome anterior |
|---|---|
| G01 | Pulso |
| G02 | Rajada |
| G03 | Escudo |
| G04 | Recomposição |
| G05 | Passo |
| G06 | Lança de Fogo |
| G07 | Leque de Chamas |
| G08 | Bastião de Pedra Quebrar |
| G09 | Cura Quente |
| G10 | Tempestade de Fogo |
| G11 | Canto do Sol |
| G12 | Impacto |
| G13 | Guarda Aliada |
| G14 | Contenção |
| G15 | Repulsão |
| G16 | Passo Ágil |
| G17 | Véu Evasivo |
| G18 | Recomposição |
| G19 | Amparo |
| G20 | Lança 5 |
| G21 | Leque 5 |
| G22 | Lança 10 |
| G23 | Leque 10 |
| G24 | Lança 20 |
| G25 | Leque 20 |
| G26 | Lança 35 |
| G27 | Leque 35 |
| G28 | Lança 50 |
| G29 | Leque 50 |
| G30 | Lança 65 |
| G31 | Leque 65 |
| G32 | Lança 80 |
| G33 | Leque 80 |
| G34 | Lança 100 |
| G35 | Leque 100 |
| G36 | Muralha 5 |
| G37 | Baluarte 5 |
| G38 | Muralha 10 |
| G39 | Baluarte 10 |
| G40 | Muralha 20 |
| G41 | Baluarte 20 |
| G42 | Muralha 35 |
| G43 | Baluarte 35 |
| G44 | Muralha 50 |
| G45 | Baluarte 50 |
| G46 | Muralha 65 |
| G47 | Baluarte 65 |
| G48 | Muralha 80 |
| G49 | Baluarte 80 |
| G50 | Muralha 100 |
| G51 | Baluarte 100 |
| G52 | Prisão 5 |
| G53 | Onda Repulsora 5 |
| G54 | Prisão 10 |
| G55 | Onda Repulsora 10 |
| G56 | Prisão 20 |
| G57 | Onda Repulsora 20 |
| G58 | Prisão 35 |
| G59 | Onda Repulsora 35 |
| G60 | Prisão 50 |
| G61 | Onda Repulsora 50 |
| G62 | Prisão 65 |
| G63 | Onda Repulsora 65 |
| G64 | Prisão 80 |
| G65 | Onda Repulsora 80 |
| G66 | Prisão 100 |
| G67 | Onda Repulsora 100 |
| G68 | Passo 5 |
| G69 | Miragem 5 |
| G70 | Passo 10 |
| G71 | Miragem 10 |
| G72 | Passo 20 |
| G73 | Miragem 20 |
| G74 | Passo 35 |
| G75 | Miragem 35 |
| G76 | Passo 50 |
| G77 | Miragem 50 |
| G78 | Passo 65 |
| G79 | Miragem 65 |
| G80 | Passo 80 |
| G81 | Miragem 80 |
| G82 | Passo 100 |
| G83 | Miragem 100 |
| G84 | Resguardo 5 |
| G85 | Restauração 5 |
| G86 | Resguardo 10 |
| G87 | Restauração 10 |
| G88 | Resguardo 20 |
| G89 | Restauração 20 |
| G90 | Restauração 35 |
| G91 | Resguardo 35 |
| G92 | Restauração 50 |
| G93 | Resguardo 50 |
| G94 | Restauração 65 |
| G95 | Resguardo 65 |
| G96 | Restauração 80 |
| G97 | Resguardo 80 |
| G98 | Restauração 100 |
| G99 | Resguardo 100 |

# Apêndice C — Catálogo de itens mágicos

Preços, equipamento, consumíveis e referências.

## Disponibilidade
**Loja** significa que o objeto pode ser comprado e revendido pelo comerciante. **Masmorra** significa saque exclusivo: não pode ser comprado nem vendido à loja. **Reservado** é uma referência de campanha sem concessão jogável automática.

A classificação de raridade organiza a disponibilidade; não concede um bônus genérico. Cada objeto tem sua própria ficha. Os efeitos são adaptações locais do catálogo fornecido pelo organizador.

## Como usar
No Mercado do Reino, consulte `/arsenal` e `/item W12`, depois envie `/comprar W12 1`. Em Fichas e Esquadrões, use `/equipar W12`. É preciso possuir a arma e cumprir seu nível. Há somente um espaço de arma/foco; equipar outra arma substitui a anterior, sem destruir o item. Não é possível trocar equipamentos durante encontros, inscrições ou treino ativo.

## Bônus e dano
Todas as armas do arsenal concedem **+1 no acerto físico**, dentro do teto de +2 de acerto por equipamentos. Ao acertar um ataque físico básico, comum ou acelerado, a arma equipada acrescenta o dado indicado. Não altera ataques mágicos, técnicas mágicas, combinações ou ativações de outros itens.

A rolagem é adicional ao dano físico existente. O básico divide o dano base pela metade e depois soma o dado inteiro. Some o dado após os multiplicadores de Ki/Zetten e controle de mana, antes de barreiras, escudos e outras reduções. O dado não garante dano mínimo nem ignora proteção. Não gasta mana nem cria uma ação adicional. Socos e chutes sem arma continuam com os danos atuais; para lutar sem a arma, desequipe antes do encontro. Enquanto a arma estiver equipada, os comandos físicos utilizam seu bônus; a descrição livre não muda isso.

Dano comum com arma = dano físico da ficha após modificadores + dado da arma + bônus fixos válidos; depois aplique as reduções. Exemplo de nível 1, Força 1 e adaga: 250 + 1d4. Se sair 3, são 253 de dano bruto; as proteções são descontadas depois. Um golpe básico nas mesmas condições causa 125 + 3 = 128 bruto.

Uma espada grande rola **2d6**, preservando os dois resultados no histórico. Acerto natural 20 não dobra dados. Na Arena o dado é rolado uma vez, guardado com o ataque pendente e reutilizado na resolução; esquiva ou reenvio não permite escolher outro resultado. Ataques errados não recebem dano adicional.

Alcance de todas as armas nesta adaptação: **2 metros**. Acerto continua usando Força + treinamento. Cortante, perfurante e concussivo descrevem o golpe, sem novas resistências. Não são implementados arremesso, acuidade, versatilidade, empunhadura dupla, alcance maior ou ataques extras de D&D.

## Catálogo
| ID | Arma | Acerto | Dano adicional | NV | Ouro |
|---|---|---|---|---|---|
| W01 | Adaga | +1 | +1d4 | 1 | 40 |
| W02 | Foice curta | +1 | +1d4 | 1 | 40 |
| W03 | Clava | +1 | +1d4 | 1 | 20 |
| W04 | Martelo leve | +1 | +1d4 | 1 | 45 |
| W05 | Espada curta | +1 | +1d6 | 1 | 100 |
| W06 | Cimitarra | +1 | +1d6 | 1 | 100 |
| W07 | Machadinha | +1 | +1d6 | 1 | 70 |
| W08 | Lança | +1 | +1d6 | 1 | 60 |
| W09 | Bordão | +1 | +1d6 | 1 | 35 |
| W10 | Maça | +1 | +1d6 | 1 | 65 |
| W11 | Tridente | +1 | +1d6 | 1 | 90 |
| W12 | Espada longa | +1 | +1d8 | 5 | 180 |
| W13 | Rapieira | +1 | +1d8 | 5 | 180 |
| W14 | Machado de batalha | +1 | +1d8 | 5 | 150 |
| W15 | Martelo de guerra | +1 | +1d8 | 5 | 150 |
| W16 | Mangual | +1 | +1d8 | 5 | 150 |
| W17 | Picareta de guerra | +1 | +1d8 | 5 | 150 |
| W18 | Estrela da manhã | +1 | +1d8 | 5 | 160 |
| W19 | Alabarda | +1 | +1d10 | 10 | 260 |
| W20 | Glaive | +1 | +1d10 | 10 | 260 |
| W21 | Pique | +1 | +1d10 | 10 | 240 |
| W22 | Machado grande | +1 | +1d12 | 10 | 340 |
| W23 | Espada grande | +1 | +2d6 | 10 | 400 |
| W24 | Malho | +1 | +2d6 | 10 | 360 |

Todas podem ser revendidas por metade do preço. Consulte `/item ID` para a ficha completa.

## Comandos no encontro
```text
/status
/acao atacar 1 nao-letal golpeio com minha arma
/fim
```
Para um golpe de menor dano, use `/acao atacar-basico 1 nao-letal golpe controlado`. O alvo é o número mostrado no estado do encontro. A intenção continua não letal por padrão; a Arena é sempre não letal.

## Compatibilidade
A nova rolagem vale para encontros novos de Aventuras, Masmorras, Despertar e Arena. Encontros já iniciados preservam a regra anterior. Os novos itens usam IDs W01–W24; itens, inventários, ouro e equipamentos anteriores são preservados. As armas da loja não entram no sorteio de itens exclusivos de masmorra.

## Referência dos dados
Os dados nominais se baseiam na tabela de armas das [Basic Rules de D&D 5e (2014)](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/equipment). Bônus de acerto, preços, níveis e integração com o dano base são adaptações próprias desta campanha.

## Preços do Mercado do Reino
| ID | Item | Compra | Revenda |
|---|---|---|---|
| I01 | Vassoura Mágica | 75 | 37 |
| I02 | Varinha Mágica | 50 | 25 |
| I03 | Ferramenta Mágica de Comunicação | 350 | 175 |
| I04 | Óculos Detectores de Mana | 400 | 200 |
| I06 | Ferramenta Geradora de Barreiras | 1500 | 750 |
| I08 | Spew-Smoke | 250 | 125 |
| I11 | Faca Paralisadora | 1200 | 600 |
| I13 | Anel Amplificador de Magia | 1500 | 750 |
| I14 | Colar Amplificador de Magia | 2000 | 1000 |
| P01 | Poção Restauradora | 50 | 25 |
| P02 | Poção de Mana | 75 | 37 |
| W01 | Adaga | 40 | 20 |
| W02 | Foice curta | 40 | 20 |
| W03 | Clava | 20 | 10 |
| W04 | Martelo leve | 45 | 22 |
| W05 | Espada curta | 100 | 50 |
| W06 | Cimitarra | 100 | 50 |
| W07 | Machadinha | 70 | 35 |
| W08 | Lança | 60 | 30 |
| W09 | Bordão | 35 | 17 |
| W10 | Maça | 65 | 32 |
| W11 | Tridente | 90 | 45 |
| W12 | Espada longa | 180 | 90 |
| W13 | Rapieira | 180 | 90 |
| W14 | Machado de batalha | 150 | 75 |
| W15 | Martelo de guerra | 150 | 75 |
| W16 | Mangual | 150 | 75 |
| W17 | Picareta de guerra | 150 | 75 |
| W18 | Estrela da manhã | 160 | 80 |
| W19 | Alabarda | 260 | 130 |
| W20 | Glaive | 260 | 130 |
| W21 | Pique | 240 | 120 |
| W22 | Machado grande | 340 | 170 |
| W23 | Espada grande | 400 | 200 |
| W24 | Malho | 360 | 180 |
| CN01 | Antídoto purificante | 40 | 20 |
| CN02 | Compressa hemostática | 30 | 15 |

Valores em ouro. A descrição e o nível mínimo estão nas fichas seguintes. Equipamentos não concedem poderes somente por seu nome.

## Fichas dos equipamentos
### J01 — Bracelete de Garra

Concede +1 F enquanto equipada. Obtida somente no baú final da masmorra.

### J02 — Bracelete de Vento

Concede +1 D enquanto equipada. Obtida somente no baú final da masmorra.

### J03 — Bracelete de Rocha

Concede +1 V enquanto equipada. Obtida somente no baú final da masmorra.

### J04 — Bracelete de Brasa

Concede +1 P enquanto equipada. Obtida somente no baú final da masmorra.

### J05 — Bracelete de Vigia

Concede +1 I enquanto equipada. Obtida somente no baú final da masmorra.

### J06 — Bracelete de Fonte

Concede +1 M enquanto equipada. Obtida somente no baú final da masmorra.

### J07 — Pingente Rúnico de Garra

Concede +2 F enquanto equipada. Obtida somente no baú final da masmorra.

### J08 — Pingente Rúnico de Vento

Concede +2 D enquanto equipada. Obtida somente no baú final da masmorra.

### J09 — Pingente Rúnico de Rocha

Concede +2 V enquanto equipada. Obtida somente no baú final da masmorra.

### J10 — Pingente Rúnico de Brasa

Concede +2 P enquanto equipada. Obtida somente no baú final da masmorra.

### J11 — Pingente Rúnico de Vigia

Concede +2 I enquanto equipada. Obtida somente no baú final da masmorra.

### J12 — Pingente Rúnico de Fonte

Concede +2 M enquanto equipada. Obtida somente no baú final da masmorra.

### J13 — Anel do Sentinela

Concede +1 V, +1 I enquanto equipada. Obtida somente no baú final da masmorra.

### J14 — Anel do Duelista

Concede +1 F, +1 D enquanto equipada. Obtida somente no baú final da masmorra.

### J15 — Anel do Conjurador

Concede +1 P, +1 M enquanto equipada. Obtida somente no baú final da masmorra.

### J16 — Anel do Vigia Arcano

Concede +1 I, +1 M enquanto equipada. Obtida somente no baú final da masmorra.

### J17 — Anel do Labareda

Concede +1 P, +1 I enquanto equipada. Obtida somente no baú final da masmorra.

### J18 — Anel do Corredor

Concede +1 D, +1 V enquanto equipada. Obtida somente no baú final da masmorra.

### J19 — Joia Primordial de Garra

Concede +3 F enquanto equipada. Obtida somente no baú final da masmorra.

### J20 — Joia Primordial de Vento

Concede +3 D enquanto equipada. Obtida somente no baú final da masmorra.

### J21 — Joia Primordial de Rocha

Concede +3 V enquanto equipada. Obtida somente no baú final da masmorra.

### J22 — Joia Primordial de Brasa

Concede +3 P enquanto equipada. Obtida somente no baú final da masmorra.

### J23 — Joia Primordial de Vigia

Concede +3 I enquanto equipada. Obtida somente no baú final da masmorra.

### J24 — Joia Primordial de Fonte

Concede +3 M enquanto equipada. Obtida somente no baú final da masmorra.

### J25 — Joia da Fênix

Concede +1 P, +1 I, +1 M enquanto equipada. Obtida somente no baú final da masmorra.

### J26 — Joia da Bastião

Concede +1 F, +1 D, +1 V enquanto equipada. Obtida somente no baú final da masmorra.

### J27 — Joia da Aurora

Concede +1 V, +1 I, +1 M enquanto equipada. Obtida somente no baú final da masmorra.

### J28 — Joia da Tempestade

Concede +1 D, +1 P, +1 M enquanto equipada. Obtida somente no baú final da masmorra.

### J29 — Joia da Legião

Concede +1 F, +1 V, +1 P enquanto equipada. Obtida somente no baú final da masmorra.

### J30 — Joia da Eclipse

Concede +1 D, +1 F, +1 I enquanto equipada. Obtida somente no baú final da masmorra.

### I01 — Vassoura Mágica

Observação aérea baixa em exploração: +1 no próximo /explorar da sala, por até 3 minutos. Não habilita voo em combate nem ignora portas.

### I02 — Varinha Mágica

+1 acerto mágico enquanto equipada.

### I03 — Ferramenta Mágica de Comunicação

Coordenação da formação: +1 no próximo /explorar da sala por até 3 minutos. Registra um sinal público; não envia mensagens privadas ou a outros grupos.

### I04 — Óculos Detectores de Mana

+1 no próximo /explorar da sala por até 3 minutos. Detecta traços locais, sem revelar fichas ou salas futuras.

### I06 — Ferramenta Geradora de Barreiras

Ação: absorve 150 do próximo golpe acertado antes do próximo turno. Uma vez por encontro; não acumula proteção.

### I08 — Spew-Smoke

Ação: +1 defesa física/mágica até o próximo turno, respeitando o teto total de equipamentos de +2. Consome uma unidade; uma vez por encontro.

### I10 — Ferramenta de Mana Skin

+1 defesa mágica; não concede habilidade nova nem treino gratuito.

### I11 — Faca Paralisadora

Ação: ataque físico a até 2 m. Ao acertar, resistência de Vigor pode impedir o movimento do próximo turno do alvo; preserva ação/reação. Uma tentativa por encontro.

### I12 — Crazy Cyclone

+2 no próximo /explorar da sala por até 3 minutos. Observação aérea baixa; sem voo de combate.

### I13 — Anel Amplificador de Magia

+25 dano mágico bruto por alvo acertado, depois de multiplicadores e antes das reduções.

### I14 — Colar Amplificador de Magia

+100 mana máxima. Equipar não recupera mana; retirar limita a mana atual ao novo máximo.

### I15 — Bracelete de Ocultação de Mana

+1 defesa mágica; ativar durante exploração dá +1 no próximo /explorar da sala, até 3 minutos.

### I16 — Manto do Desaparecimento

Ocultação na exploração: +2 no próximo /explorar da sala, até 3 minutos. Não oculta sons; termina ao trocar de sala ou iniciar combate. Sem invisibilidade em combate.

### I17 — Urna Absorvedora de Mana

Ação: teste de ataque mágico a até 10 m, sujeito a esquiva. Rouba até 100 mana disponível do inimigo e recupera até esse valor, sem passar do máximo. Uma tentativa por encontro.

### I18 — Sifão Mágico

Como a urna, rouba até 200 mana. Compartilha limite de uma tentativa de absorção por encontro.

### D01 — Anel Amplificador Ancestral

Variante local: +50 dano mágico bruto; respeita o teto total de +50 por ataque.

### D02 — Colar do Núcleo Ancestral

Variante local: +200 mana máxima; sem recuperação ao equipar. Teto total de +200.

### P01 — Poção Restauradora

Recupera até 150 HP do próprio usuário consciente, sem ultrapassar o máximo. /usar-item P01 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus P01 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### P02 — Poção de Mana

Recupera até 100 mana do próprio usuário consciente, sem ultrapassar o máximo. /usar-item P02 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus P02 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### W01 — Adaga

+1 no acerto físico enquanto equipada; acrescenta 1d4 de dano físico (perfurante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W02 — Foice curta

+1 no acerto físico enquanto equipada; acrescenta 1d4 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W03 — Clava

+1 no acerto físico enquanto equipada; acrescenta 1d4 de dano físico (concussivo) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W04 — Martelo leve

+1 no acerto físico enquanto equipada; acrescenta 1d4 de dano físico (concussivo) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W05 — Espada curta

+1 no acerto físico enquanto equipada; acrescenta 1d6 de dano físico (perfurante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W06 — Cimitarra

+1 no acerto físico enquanto equipada; acrescenta 1d6 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W07 — Machadinha

+1 no acerto físico enquanto equipada; acrescenta 1d6 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W08 — Lança

+1 no acerto físico enquanto equipada; acrescenta 1d6 de dano físico (perfurante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W09 — Bordão

+1 no acerto físico enquanto equipada; acrescenta 1d6 de dano físico (concussivo) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W10 — Maça

+1 no acerto físico enquanto equipada; acrescenta 1d6 de dano físico (concussivo) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W11 — Tridente

+1 no acerto físico enquanto equipada; acrescenta 1d6 de dano físico (perfurante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W12 — Espada longa

+1 no acerto físico enquanto equipada; acrescenta 1d8 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W13 — Rapieira

+1 no acerto físico enquanto equipada; acrescenta 1d8 de dano físico (perfurante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W14 — Machado de batalha

+1 no acerto físico enquanto equipada; acrescenta 1d8 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W15 — Martelo de guerra

+1 no acerto físico enquanto equipada; acrescenta 1d8 de dano físico (concussivo) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W16 — Mangual

+1 no acerto físico enquanto equipada; acrescenta 1d8 de dano físico (concussivo) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W17 — Picareta de guerra

+1 no acerto físico enquanto equipada; acrescenta 1d8 de dano físico (perfurante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W18 — Estrela da manhã

+1 no acerto físico enquanto equipada; acrescenta 1d8 de dano físico (perfurante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W19 — Alabarda

+1 no acerto físico enquanto equipada; acrescenta 1d10 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W20 — Glaive

+1 no acerto físico enquanto equipada; acrescenta 1d10 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W21 — Pique

+1 no acerto físico enquanto equipada; acrescenta 1d10 de dano físico (perfurante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W22 — Machado grande

+1 no acerto físico enquanto equipada; acrescenta 1d12 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W23 — Espada grande

+1 no acerto físico enquanto equipada; acrescenta 2d6 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### W24 — Malho

+1 no acerto físico enquanto equipada; acrescenta 2d6 de dano físico (concussivo) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### M01 — Erva medicinal

Matéria-prima profissional. Origem: Bosque de Hage. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M02 — Flor de mana

Matéria-prima profissional. Origem: Campos de Kikka. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M03 — Raiz purificante

Matéria-prima profissional. Origem: Bosque de Hage. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M04 — Minério de ferro

Matéria-prima profissional. Origem: Mina de Clover. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M05 — Minério de cobre

Matéria-prima profissional. Origem: Mina de Clover. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M06 — Cristal bruto

Matéria-prima profissional. Origem: Galerias de Cristal. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M07 — Madeira resistente

Matéria-prima profissional. Origem: Bosque de Hage. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M08 — Areia de sílica

Matéria-prima profissional. Origem: Mina de Clover. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M09 — Fragmento de mana recuperado

Matéria-prima profissional. Origem: Recompensas elegíveis de quests, missões, masmorras e eventos. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M10 — Flor de luar

Matéria-prima profissional. Origem: Campos de Kikka. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M11 — Minério de aço-mana

Matéria-prima profissional. Origem: Galerias de Cristal. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### M12 — Cristal lapidável

Matéria-prima profissional. Origem: Galerias de Cristal. Também pode integrar lotes de recompensa de atividades. Negociável entre jogadores; sem compra ou revenda pela loja, sem efeito direto em combate.

### C01 — Tônico de Ervas

Recupera até 150 HP do próprio usuário consciente, sem ultrapassar o máximo. /usar-item C01 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus C01 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### C02 — Infusão de Mana

Recupera até 100 mana do próprio usuário consciente, sem ultrapassar o máximo. /usar-item C02 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus C02 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### C03 — Elixir Restaurador

Recupera até 300 HP do próprio usuário consciente, sem ultrapassar o máximo. /usar-item C03 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus C03 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### C04 — Elixir de Mana

Recupera até 200 mana do próprio usuário consciente, sem ultrapassar o máximo. /usar-item C04 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus C04 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### C05 — Essência Restauradora

Recupera até 500 HP do próprio usuário consciente, sem ultrapassar o máximo. /usar-item C05 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus C05 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### C06 — Essência de Mana

Recupera até 350 mana do próprio usuário consciente, sem ultrapassar o máximo. /usar-item C06 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus C06 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### C07 — Frasco de Fumaça Vegetal

Ação: +1 defesa física/mágica até o próximo turno, respeitando o teto total de equipamentos de +2. Consome uma unidade; uma vez por encontro.

### C11 — Adaga de Oficina

+1 no acerto físico enquanto equipada; acrescenta 1d4 de dano físico (perfurante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### C12 — Lança de Oficina

+1 no acerto físico enquanto equipada; acrescenta 1d8 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### C13 — Espada de Oficina

+1 no acerto físico enquanto equipada; acrescenta 1d10 de dano físico (cortante) ao acertar um ataque físico básico, comum ou acelerado. Dado somado após multiplicadores e antes das reduções, uma vez por ataque. Alcance 2 m. Tipo de dano descritivo; sem arremesso, ataque extra ou mudança de atributo. Novos encontros.

### C14 — Proteção de Ferro

Enquanto equipada: +1 na defesa física. Respeita os tetos compartilhados de equipamento; não concede magia ou turno adicional.

### C15 — Proteção de Aço-mana

Enquanto equipada: +1 na defesa mágica. Respeita os tetos compartilhados de equipamento; não concede magia ou turno adicional.

### C16 — Proteção de Vanguarda

Enquanto equipada: +2 na defesa física. Respeita os tetos compartilhados de equipamento; não concede magia ou turno adicional.

### C17 — Proteção de Retaguarda

Enquanto equipada: +1 na defesa física, +1 na defesa mágica. Respeita os tetos compartilhados de equipamento; não concede magia ou turno adicional.

### C18 — Martelo de Ruptura

+1 no acerto físico e +1d12 dano físico no acerto. Alcance 2 m; dado somado depois de multiplicadores e antes de reduções; sem efeito em ataques mágicos.

### C19 — Lâmina de Vanguarda

+1 no acerto físico e +2d6 dano físico no acerto. Alcance 2 m; dado somado depois de multiplicadores e antes de reduções; sem efeito em ataques mágicos.

### CN01 — Antídoto purificante

Uma ação principal: remove envenenado do usuário consciente. Consome uma unidade; sem restaurar HP ou reduzir internação. Uso apenas em combates com condições unificadas; não usa a reserva bônus de poções.

### CN02 — Compressa hemostática

Uma ação principal: remove sangrando do usuário consciente. Consome uma unidade; sem restaurar HP ou reduzir internação. Uso apenas em combates com condições unificadas; não usa a reserva bônus de poções.

### CN03 — Antídoto artesanal

Uma ação principal: remove envenenado do usuário consciente. Consome uma unidade; sem restaurar HP ou reduzir internação. Uso apenas em combates com condições unificadas; não usa a reserva bônus de poções.

### CN04 — Compressa herbal

Uma ação principal: remove sangrando do usuário consciente. Consome uma unidade; sem restaurar HP ou reduzir internação. Uso apenas em combates com condições unificadas; não usa a reserva bônus de poções.

### C20 — Sabre de Aço-mana

+2 no acerto físico, +25 dano físico bruto e +1d10 no acerto. Alcance 2 m; respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro.

### C21 — Couraça do Bastião

+2 defesa física e +1 defesa mágica. Respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro.

### C22 — Manto de Cristal Forjado

+1 defesa física, +2 defesa mágica e +100 mana máxima. Respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro.

### C23 — Cimitarra do Mestre

+2 no acerto físico, +50 dano físico bruto e +2d6 no acerto. Alcance 2 m; respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro.

### C24 — Martelo do Mestre

+2 no acerto físico, +50 dano físico bruto e +1d12 no acerto. Alcance 2 m; respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro.

### C25 — Armadura da Forja Real

+2 defesa física, +2 defesa mágica e +150 mana máxima. Respeita os tetos de equipamento. Fabricação exclusiva de Ferreiro.

### C26 — Elixir Vital Superior

Recupera até 750 HP do próprio usuário consciente, sem ultrapassar o máximo. /usar-item C26 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus C26 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### C27 — Elixir de Mana Superior

Recupera até 500 mana do próprio usuário consciente, sem ultrapassar o máximo. /usar-item C27 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus C27 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### C28 — Essência Vital do Mestre

Recupera até 1000 HP do próprio usuário consciente, sem ultrapassar o máximo. /usar-item C28 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus C28 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### C29 — Essência de Mana do Mestre

Recupera até 750 mana do próprio usuário consciente, sem ultrapassar o máximo. /usar-item C29 consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus C29 usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.

### C30 — Soro Purificador Duplo

Remove envenenado e sangrando ativos do usuário consciente com uma ação principal. Não recupera HP. Fabricação exclusiva de Alquimista.

### C31 — Soro de Equilíbrio Térmico

Remove queimando e congelado ativos do usuário consciente com uma ação principal. Não recupera HP. Fabricação exclusiva de Alquimista.

### B71 — Baú de Premiação — Esquadrão Ouro

Uma recompensa: 5% lendário, 15% raro, 30% incomum, 35% consumíveis, 15% ouro. Consumíveis: 5 poções; ouro: 3000. /abrir-bau B71.

### B72 — Baú de Premiação — Esquadrão Prata

Uma recompensa: 3% lendário, 12% raro, 25% incomum, 40% consumíveis, 20% ouro. Consumíveis: 5 poções; ouro: 2000. /abrir-bau B72.

### B73 — Baú de Premiação — Esquadrão Bronze

Uma recompensa: 1% lendário, 9% raro, 20% incomum, 45% consumíveis, 25% ouro. Consumíveis: 5 poções; ouro: 1000. /abrir-bau B73.

### B74 — Baú de Premiação — Individual 1º

Uma recompensa: 10% lendário, 20% raro, 25% incomum, 30% consumíveis, 15% ouro. Consumíveis: 5 poções; ouro: 5000. /abrir-bau B74.

### B75 — Baú de Premiação — Individual 2º–3º

Uma recompensa: 5% lendário, 15% raro, 25% incomum, 35% consumíveis, 20% ouro. Consumíveis: 5 poções; ouro: 3000. /abrir-bau B75.

### B76 — Baú de Premiação — Individual 4º–10º

Uma recompensa: 2% lendário, 10% raro, 23% incomum, 40% consumíveis, 25% ouro. Consumíveis: 5 poções; ouro: 1500. /abrir-bau B76.

## Chances de tesouro extra
| Masmorra | Chance extra | Raridade ao encontrar |
|---|---|---|
| 1 | 20% | 100% raro |
| 2 | 35% | 60% raro; 40% épico |
| 3 | 60% | 20% raro; 60% épico; 20% lendário |

Dentro da raridade, os itens exclusivos têm chances iguais. Cada participante elegível recebe no máximo um equipamento extra por execução. As chances acima são independentes da chance de abrir o portal e não substituem o tesouro habitual.

## A faca paralisadora
O ataque é físico, a até 2 m. Ao acertar, o alvo testa d20 + Vigor (+ treinamento, se for resistência da especialização) contra **8 + Poder + treinamento do atacante**.

A falha impede o movimento do próximo turno, preservando ação e reação. A proteção contra nova aplicação dura até a rodada atual +3. Há uma tentativa por encontro, mesmo que erre o ataque. A faca não oferece uma paralisia completa de chefes.

## Referências reservadas
- **I05 — Espelho Mágico.** Fora da loja e dos sorteios.
- **I07 — Golem de Segurança.** Fora da loja e dos sorteios.
- **I09 — Cabine de Eilia.** Fora da loja e dos sorteios.
- **I19 — Pedra de Mago do Reino Diamond.** Fora da loja e dos sorteios.
- **I20 — Pedra Mágica dos Elfos.** Fora da loja e dos sorteios.
- **I21 — Conjunto das Onze Pedras Mágicas.** Fora da loja e dos sorteios.
- **I22 — Special Properties +α.** Fora da loja e dos sorteios.
- **I23 — Escorpião Mágico.** Fora da loja e dos sorteios.
- **I24 — Ferramenta Criadora de Monstros.** Fora da loja e dos sorteios.
- **I25 — Espada Matadora de Demônios.** Fora da loja e dos sorteios.
- **I26 — Espada Habitadora de Demônios.** Fora da loja e dos sorteios.
- **I27 — Espada Destruidora de Demônios.** Fora da loja e dos sorteios.
- **I28 — Katana Cortadora de Demônios.** Fora da loja e dos sorteios.
- **I29 — Espada Imperial Elsdocia.** Fora da loja e dos sorteios.
- **I30 — Grimório de Três Folhas.** Fora da loja e dos sorteios.
- **I31 — Grimório de Quatro Folhas.** Fora da loja e dos sorteios.
- **I32 — Grimório de Cinco Folhas.** Fora da loja e dos sorteios.
- **I33 — Grimório de Diamond.** Fora da loja e dos sorteios.
- **I34 — Grimório de Heart.** Fora da loja e dos sorteios.
- **I35 — Grimório de Spade.** Fora da loja e dos sorteios.
- **I36 — Pergaminho Mágico de Hino.** Fora da loja e dos sorteios.
- **I37 — Candelo.** Fora da loja e dos sorteios.
- **I38 — Boneca Ocha-ami.** Fora da loja e dos sorteios.
- **I39 — Tengentsu.** Fora da loja e dos sorteios.

Criações de Rades também não são mercadorias normais. Artefatos únicos, implantes, armas de antimagia e grimórios especiais dependem de saga e regras próprias antes de qualquer concessão.

Cristais e tesouros anteriores da campanha continuam no inventário. Sem uma regra de uso ou revenda definida, sua presença não autoriza recuperar mana, criar equipamentos ou ganhar ouro automaticamente.

# Apêndice D — Bestiário dos encontros

Perfis, ameaças, respostas e exemplos calculados.

## Bestiário dos encontros
O catálogo reúne 251 perfis adaptados, incluindo um construto exclusivo das demonstrações de festival. `/bestiario` resume e filtra; `/criatura B01` mostra habitat, faixa de nível, comportamento e habilidade. Consulte em Fichas, Aventuras ou Masmorras. Não são estatísticas oficiais da obra. Entidades únicas, espíritos contratáveis, Majin e demônios supremos ficam fora do sorteio.

### Criaturas novas: mortos-vivos, dragões e plantas
Cento e noventa criaturas (B63 a B252) ampliam os encontros, todas inspiradas no bestiário de D&D. Missões de ameaça desconhecida também podem revelar mortos-vivos, plantas hostis, dragões e serpes. Doze chefes aparecem somente em masmorras de nível 3: Tartaruga-Dragão, Esfinge do Valor, Kraken das Profundezas, Senhor do Fosso Infernal, Arauto do Sol, Tarrasca e os dragões anciões Vermelho, Branco, Negro, Verde, Azul e Dourado. São desafios, para grupos a partir do NV85. Mortos-vivos são imunes a envenenado, sangrando, inconsciente, enfeitiçado e amedrontado. Voo, veneno, petrificação e regeneração não fazem parte dessas fichas. Encontros já iniciados não mudam.

Consulta: `/bestiario` mostra o resumo; `/bestiario 40` lista as criaturas do nível 40; `/bestiario dragoes` filtra por categoria; acrescente o número da página, como `/bestiario 40 2`. `/criatura` aceita o código ou parte do nome, como `/criatura tarrasca`.

Créditos: nomes e histórias foram adaptados para a campanha. This work includes material from the System Reference Document 5.2 ("SRD 5.2") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.

Novos encontros selecionam pela faixa permitida ao integrante de menor nível, pelo habitat e pela categoria exigida pelo objetivo da quest. Saqueadores usam humanos, construtos usam construtos e feras de mana usam bestas mágicas. Sem opção local, usam outra criatura elegível da categoria exigida. O tamanho do grupo muda a quantidade de criaturas; HP, defesas e dano vêm da ficha de cada uma. Quem luta sozinho enfrenta criaturas mais leves. Não há garantia de vitória ou duração. Diferenças grandes de nível exigem cautela. O plano fica registrado; não se aumenta o HP porque o grupo está vencendo.

Animais sem magia têm mana zero e continuam atacando fisicamente. Humanos e criaturas mágicas usam as mesmas defesas, reações e custos do combate. Guarda é escolhida quando a criatura está ferida e sob ameaça, sem uma finalização imediata ao alcance. Consome uma ação e reduz à metade a perda de HP até o próximo turno próprio, com recarga de quatro rodadas. A seleção combina alcance, chance de acerto, proteções e dano esperado. Caçadores valorizam alvos isolados; conjuradores mantêm distância quando podem lançar e se aproximam para ataque físico quando falta mana. Golpes preparados são evitados quando um ataque comum é mais eficiente ou pode finalizar o alvo. Av ofensivo é poupado quando a aceleração não impediria uma reação disponível.

Investida e descarga consomem uma ação de preparação com alvo anunciado. No próximo turno próprio, fazem um ataque de 225% do dano; sair do alcance pode evitar a execução. Não há ataque extra; recarga de quatro rodadas após executar. No nível 3 de masmorra, o guardião do núcleo muda para golpes preparados quando chega à metade do HP, sem cura ou ações extras.

## Pressão e adaptação dos inimigos

O dano de cada criatura vem da ficha dela, por nível, função e ameaça, e não muda conforme o HP ou os atributos do alvo. Elites, chefes e golpes preparados batem mais forte.

Técnicas de dano reduzido e efeitos defensivos preservam sua função. Elites recebem +1 no acerto e chefes +2. A distribuição de ataques continua considerando a ameaça, o alcance e a pressão recente sobre cada jogador, respeitando diferenças de nível.

Preparações táticas de criaturas comuns são interrompidas após perda acumulada de 15% do HP máximo da criatura desde o início; elites e chefes exigem 20%. Selos, deslocamento, incapacidade e a desativação do núcleo continuam oferecendo contra-ataques. Criaturas inteligentes que observam um ataque completamente absorvido por barreira podem anunciar uma adaptação uma vez por alvo, ignorando 25% da absorção dessa barreira no próximo impacto bem-sucedido. Esquiva e outras proteções ainda se aplicam.

Controladores evitam gastar ações com lentidão quando ela não dificulta a luta. Demônios priorizam técnicas ofensivas disponíveis e utilizam controle quando há utilidade, evitando repetir apenas controle. Chefes alternam ataques e preparações anunciadas na segunda fase, com núcleo desativável. A quantidade de ações permanece a mesma. Encontros iniciados antes da melhoria preservam as regras congeladas na abertura.

Não há voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade apenas pelo nome. Uma manifestação demoníaca derrotada é dissipada: não se afirma morte definitiva de entidade do Submundo. XP, ouro, fama e loot continuam ligados à atividade, sem prêmio extra por abate. Encontros antigos preservam suas fichas anteriores.

| ID | Criatura | Faixa | Papel |
|---|---|---|---|
| B01 | Javali selvagem | 1–20 | Brutamontes |
| B02 | Lobo selvagem | 1–20 | Caçador |
| B03 | Urso territorial | 5–30 | Brutamontes |
| B04 | Aranha das cavernas | 1–20 | Combatente |
| B05 | Crocodilo do pântano | 8–30 | Brutamontes |
| B06 | Bandido da estrada | 1–35 | Combatente |
| B07 | Saqueador mágico | 1–40 | Conjurador |
| B08 | Mercenário de escolta | 10–50 | Sentinela |
| B09 | Mago renegado | 21–70 | Conjurador |
| B10 | Caçador de relíquias | 15–60 | Caçador |
| B11 | Lobo de Mana | 1–40 | Caçador |
| B12 | Javali de Pedra | 1–50 | Sentinela |
| B13 | Urso de Cristal | 25–65 | Brutamontes |
| B14 | Serpente Elétrica | 15–55 | Conjurador |
| B15 | Aranha de Mana | 1–55 | Conjurador |
| B16 | Lince de Vento | 1–50 | Combatente |
| B17 | Golem de ruínas | 21–75 | Sentinela |
| B18 | Sentinela arcana | 35–100 | Conjurador |
| B19 | Elemental de Água | 25–80 | Conjurador |
| B20 | Elemental de Terra | 35–90 | Sentinela |
| B21 | Demônio Rastejante | 41–75 | Caçador |
| B22 | Demônio de Garras | 51–90 | Brutamontes |
| B23 | Demônio Alado — manifestação terrestre | 61–100 | Conjurador |
| B24 | Demônio Devastador — manifestação contida | 71–100 | Brutamontes |
| B25 | Construto de treinamento | 1–100 | Conjurador |
| B26 | Coelho de Mana | 1–25 | Espectador |
| B27 | Cervo de Cristal | 10–45 | Guarda |
| B28 | Cometa Errante | 15–60 | Conjurador |
| B29 | Arqueiro Espectral | 8–40 | Caçador |
| B30 | Autômato de Cerâmica | 12–50 | Brutamontes |
| B31 | Gênese Infernal | 55–95 | Nível de higiene |
| B32 | Lorelei Coral | 8–30 | Combate |
| B33 | Fênix de Lama | 30–70 | Reborn |
| B34 | Dama do Fogo | 81–100 | Conjurador |
| B35 | Lich Rastejante | 91–100 | Chefe |
| B36 | Aberração do Limiar | 85–100 | Conjurador |
| B38 | Fenômeno de Clima | 80–100 | Chefe |
| B39 | Caracol de Garras | 85–100 | Chefe |
| B40 | Embarcação Fantasma | 85–100 | Chefe |
| B41 | Construto de patrulha | 1–100 | Guardião |
| B42 | Saqueador veterano | 41–100 | Conjurador |
| B43 | Fera de mana errante | 1–100 | Caçador |
| B44 | Manifestação do inferior do limiar | 25–100 | Caçador |
| B45 | Manifestação do intermediário do limiar | 50–100 | Conjurador |
| B46 | Manifestação do superior do limiar | 75–100 | Conjurador |
| B47 | Manifestação do supremo do limiar | 100–100 | Conjurador |
| B48 | Rastreador do eco de Zagred | 25–50 | Caçador |
| B49 | Sentinela do eco de Zagred | 50–75 | Brutamontes |
| B50 | Guardião élfico de pedra | 30–65 | Sentinela |
| B51 | Guardião élfico das raízes | 35–70 | Sentinela |
| B52 | Guardião élfico de luz | 40–75 | Conjurador |
| B53 | Lontra de mana dos Corações | 20–65 | Combatente |
| B54 | Garça de vento dos Corações | 30–75 | Combatente |
| B55 | Autômato de ronda de Diamante | 15–55 | Sentinela |
| B56 | Autômato de cerco de Diamante | 40–80 | Conjurador |
| B57 | Olho Mágico do selo | 55–90 | Conjurador |
| B58 | Vigia élfico reencarnado | 60–100 | Sentinela |
| B59 | Olho Mágico da reencarnação | 70–100 | Conjurador |
| B60 | Zagred | 75–100 | Brutamontes |
| B61 | Megicula | 85–100 | Conjurador |
| B62 | Lucifero | 95–100 | Conjurador |
| B63 | Esqueleto Vigia | 1–20 | Sentinela |
| B64 | Zumbi do Lodaçal | 1–20 | Brutamontes |
| B65 | Goblin Saqueador | 1–20 | Caçador |
| B66 | Cocatriz | 1–20 | Combatente |
| B67 | Harpia das Falésias | 1–20 | Conjurador |
| B68 | Urso-Coruja | 15–40 | Brutamontes |
| B69 | Lobo do Inverno | 15–40 | Caçador |
| B70 | Grifo Selvagem | 15–40 | Brutamontes |
| B71 | Múmia do Selo Antigo | 15–40 | Sentinela |
| B72 | Minotauro do Labirinto | 15–40 | Brutamontes |
| B73 | Cubo Gelatinoso | 15–40 | Sentinela |
| B74 | Fantasma da Promessa | 15–40 | Conjurador |
| B75 | Árvore Desperta | 15–40 | Sentinela |
| B76 | Bruxa do Pântano | 15–40 | Conjurador |
| B77 | Troll da Montanha | 35–60 | Brutamontes |
| B78 | Pântano Vivo | 35–60 | Sentinela |
| B79 | Elemental de Fogo | 35–60 | Conjurador |
| B80 | Elemental de Vento | 35–60 | Conjurador |
| B81 | Serpe dos Penhascos | 35–60 | Caçador |
| B82 | Medusa das Ruínas | 35–60 | Conjurador |
| B83 | Hidra do Pântano | 35–60 | Brutamontes |
| B84 | Quimera | 35–60 | Conjurador |
| B85 | Espectro Faminto | 35–60 | Conjurador |
| B86 | Carvalho Ancião | 55–75 | Sentinela |
| B87 | Gigante de Fogo | 55–75 | Brutamontes |
| B88 | Centopeia do Gelo Ardente | 55–75 | Conjurador |
| B89 | Serpente da Tempestade | 55–75 | Conjurador |
| B90 | Ave Roca | 55–75 | Caçador |
| B91 | Gênio dos Ventos | 55–75 | Conjurador |
| B92 | Dragão Vermelho Jovem | 55–75 | Conjurador |
| B93 | Vampiro da Noite Rubra | 70–90 | Conjurador |
| B94 | Soberano do Selo Eterno | 70–90 | Conjurador |
| B95 | Verme Colossal | 70–90 | Brutamontes |
| B96 | Dragão Branco das Nevascas | 70–90 | Conjurador |
| B97 | Dragão Negro do Pântano | 70–90 | Conjurador |
| B98 | Gigante da Tempestade | 70–90 | Conjurador |
| B99 | Tartaruga-Dragão | 85–100 | Sentinela |
| B100 | Esfinge do Valor | 85–100 | Sentinela |
| B101 | Kraken das Profundezas | 85–100 | Conjurador |
| B102 | Dragão Vermelho Ancião | 85–100 | Conjurador |
| B103 | Cultista do Limiar | 1–20 | Conjurador |
| B104 | Batedor da Fronteira | 1–20 | Caçador |
| B105 | Espião de Diamante | 1–20 | Caçador |
| B106 | Pirata do Litoral | 1–20 | Combatente |
| B107 | Valentão de Taverna | 1–20 | Brutamontes |
| B108 | Noviço Desviado | 1–20 | Sentinela |
| B109 | Sombra Errante | 1–20 | Caçador |
| B110 | Espectro Inquieto | 1–20 | Conjurador |
| B111 | Carniçal | 1–20 | Brutamontes |
| B112 | Cavalo de Guerra Esquelético | 1–20 | Brutamontes |
| B113 | Armadura Animada | 1–20 | Sentinela |
| B114 | Espada Dançante | 1–20 | Caçador |
| B115 | Homúnculo de Laboratório | 1–20 | Combatente |
| B116 | Fungo Violeta | 1–20 | Sentinela |
| B117 | Fungo Gritador | 1–20 | Conjurador |
| B118 | Arbusto Desperto | 1–20 | Combatente |
| B119 | Kobold das Minas | 1–20 | Caçador |
| B120 | Pseudodragão | 1–20 | Combatente |
| B121 | Filhote de Dragão de Latão | 1–20 | Conjurador |
| B122 | Filhote de Dragão de Cobre | 1–20 | Conjurador |
| B123 | Diabrete | 1–20 | Conjurador |
| B124 | Diabrete das Trevas | 1–20 | Caçador |
| B125 | Rastejante do Fosso | 1–20 | Brutamontes |
| B126 | Gnoll Saqueador | 1–20 | Brutamontes |
| B127 | Sahuagin das Marés | 1–20 | Brutamontes |
| B128 | Chefe Goblin | 1–20 | Sentinela |
| B129 | Bugbear da Mata | 1–20 | Brutamontes |
| B130 | Hobgoblin Legionário | 1–20 | Sentinela |
| B131 | Sátiro da Clareira | 1–20 | Conjurador |
| B132 | Dríade do Carvalho | 1–20 | Sentinela |
| B133 | Cão Teleportador | 1–20 | Caçador |
| B134 | Mephit de Gelo | 1–20 | Conjurador |
| B135 | Mephit de Magma | 1–20 | Conjurador |
| B136 | Limo Cinzento | 1–20 | Sentinela |
| B137 | Devorador de Ferrugem | 1–20 | Caçador |
| B138 | Cão de Duas Cabeças | 1–20 | Caçador |
| B139 | Hipogrifo | 1–20 | Brutamontes |
| B140 | Lobo Atroz | 1–20 | Caçador |
| B141 | Berserker do Norte | 15–40 | Brutamontes |
| B142 | Capitão dos Bandidos | 15–40 | Sentinela |
| B143 | Fanático do Selo | 15–40 | Conjurador |
| B144 | Druida da Floresta Primordial | 15–40 | Conjurador |
| B145 | Cavaleiro Renegado | 15–40 | Sentinela |
| B146 | Veterano de Três Guerras | 15–40 | Combatente |
| B147 | Servo do Vampiro | 15–40 | Caçador |
| B148 | Carniçal Ancião | 15–40 | Brutamontes |
| B149 | Ogro Zumbi | 15–40 | Brutamontes |
| B150 | Esqueleto de Minotauro | 15–40 | Brutamontes |
| B151 | Fogo-Fátuo | 15–40 | Conjurador |
| B152 | Inumano da Tumba | 15–40 | Conjurador |
| B153 | Enxame de Mãos Decepadas | 15–40 | Caçador |
| B154 | Tapete Sufocante | 15–40 | Conjurador |
| B155 | Azer da Forja | 15–40 | Sentinela |
| B156 | Gárgula da Catedral | 15–40 | Sentinela |
| B157 | Mímico do Tesouro | 15–40 | Conjurador |
| B158 | Basilisco | 15–40 | Sentinela |
| B159 | Mantícora | 15–40 | Conjurador |
| B160 | Aranha das Dimensões | 15–40 | Caçador |
| B161 | Ankheg dos Campos | 15–40 | Brutamontes |
| B162 | Duplo Sem Rosto | 15–40 | Caçador |
| B163 | Lobisomem | 15–40 | Caçador |
| B164 | Homem-Tigre | 15–40 | Caçador |
| B165 | Massa Balbuciante | 15–40 | Conjurador |
| B166 | Chuul das Ruínas Submersas | 15–40 | Sentinela |
| B167 | Pudim Negro | 15–40 | Sentinela |
| B168 | Ogro das Colinas | 15–40 | Brutamontes |
| B169 | Ettin | 15–40 | Brutamontes |
| B170 | Centauro Patrulheiro | 15–40 | Caçador |
| B171 | Bruxa do Mar | 15–40 | Conjurador |
| B172 | Cão Infernal | 15–40 | Conjurador |
| B173 | Corcel do Pesadelo | 15–40 | Brutamontes |
| B174 | Súcubo | 15–40 | Conjurador |
| B175 | Lâmia das Ruínas | 15–40 | Conjurador |
| B176 | Couatl | 15–40 | Sentinela |
| B177 | Pégaso Indomado | 15–40 | Brutamontes |
| B178 | Filhote de Dragão Branco | 15–40 | Conjurador |
| B179 | Filhote de Dragão Verde | 15–40 | Conjurador |
| B180 | Filhote de Dragão Azul | 15–40 | Conjurador |
| B181 | Filhote de Dragão Vermelho | 15–40 | Brutamontes |
| B182 | Gladiador da Arena Clandestina | 35–60 | Brutamontes |
| B183 | Mago de Batalha Proscrito | 35–60 | Conjurador |
| B184 | Assassino da Lâmina Muda | 35–60 | Caçador |
| B185 | Capitã dos Sete Portos | 35–60 | Sentinela |
| B186 | Cria Vampírica | 35–60 | Caçador |
| B187 | Golem de Carne | 35–60 | Brutamontes |
| B188 | Touro de Ferro | 35–60 | Brutamontes |
| B189 | Guardião do Escudo | 35–60 | Sentinela |
| B190 | Salamandra Ardente | 35–60 | Conjurador |
| B191 | Xorn Devorador de Joias | 35–60 | Sentinela |
| B192 | Caçador Invisível | 35–60 | Caçador |
| B193 | Tubarão da Terra | 35–60 | Brutamontes |
| B194 | Drider | 35–60 | Caçador |
| B195 | Homem-Urso | 35–60 | Sentinela |
| B196 | Otyugh dos Esgotos | 35–60 | Conjurador |
| B197 | Estalagmite Viva | 35–60 | Conjurador |
| B198 | Manto Vivo | 35–60 | Caçador |
| B199 | Gigante de Pedra | 35–60 | Sentinela |
| B200 | Gigante do Gelo | 35–60 | Brutamontes |
| B201 | Oni da Montanha | 35–60 | Conjurador |
| B202 | Bruxa da Noite | 35–60 | Conjurador |
| B203 | Abutre do Submundo | 35–60 | Brutamontes |
| B204 | Demônio das Correntes | 35–60 | Conjurador |
| B205 | Unicórnio da Floresta | 35–60 | Sentinela |
| B206 | Meio-Dragão | 35–60 | Brutamontes |
| B207 | Dragão Branco Jovem | 35–60 | Conjurador |
| B208 | Dragão Negro Jovem | 35–60 | Conjurador |
| B209 | Dragão Verde Jovem | 35–60 | Conjurador |
| B210 | Mamute de Guerra | 35–60 | Brutamontes |
| B211 | Gorila Colossal | 35–60 | Brutamontes |
| B212 | Tirano Ancestral | 35–60 | Brutamontes |
| B213 | Golem de Argila Sagrada | 55–75 | Sentinela |
| B214 | Golem de Pedra Rúnica | 55–75 | Conjurador |
| B215 | Gigante das Nuvens | 55–75 | Sentinela |
| B216 | Arquimago da Torre Oculta | 55–75 | Conjurador |
| B217 | Aboleth do Lago Profundo | 55–75 | Conjurador |
| B218 | Ifrit da Chama Eterna | 55–75 | Conjurador |
| B219 | Naga Guardiã | 55–75 | Sentinela |
| B220 | Esfinge do Saber | 55–75 | Conjurador |
| B221 | Mensageiro Celeste | 55–75 | Sentinela |
| B222 | Demônio de Ossos | 55–75 | Caçador |
| B223 | Demônio das Tentações | 55–75 | Conjurador |
| B224 | Erínia Vingadora | 55–75 | Caçador |
| B225 | Demônio Chifrudo | 55–75 | Brutamontes |
| B226 | Dragão Azul Jovem | 55–75 | Conjurador |
| B227 | Dragão Prateado Jovem | 55–75 | Sentinela |
| B228 | Dragão Dourado Jovem | 55–75 | Sentinela |
| B229 | Golem de Ferro Imperial | 70–95 | Sentinela |
| B230 | Rakshasa, o Nobre Falso | 70–95 | Conjurador |
| B231 | Juiz do Submundo | 70–95 | Conjurador |
| B232 | Demônio do Gelo | 70–95 | Conjurador |
| B233 | Marilith das Seis Lâminas | 70–95 | Brutamontes |
| B234 | Executor Celeste | 70–95 | Brutamontes |
| B235 | Dragão de Latão | 70–95 | Conjurador |
| B236 | Dragão de Cobre | 70–95 | Conjurador |
| B237 | Dragão de Bronze | 70–95 | Sentinela |
| B238 | Dragão Verde da Mata Fechada | 70–95 | Conjurador |
| B239 | Dragão Azul das Dunas | 70–95 | Conjurador |
| B240 | Dragão Prateado | 70–95 | Sentinela |
| B241 | Dragão Vermelho Soberano | 85–100 | Conjurador |
| B242 | Dragão Dourado | 85–100 | Sentinela |
| B243 | Lich do Grimório Proibido | 85–100 | Conjurador |
| B244 | Balor, General das Chamas | 85–100 | Brutamontes |
| B245 | Senhor do Fosso Infernal | 85–100 | Conjurador |
| B246 | Arauto do Sol | 85–100 | Conjurador |
| B247 | Tarrasca, a Fera do Fim | 85–100 | Brutamontes |
| B248 | Dragão Branco Ancião | 85–100 | Conjurador |
| B249 | Dragão Negro Ancião | 85–100 | Conjurador |
| B250 | Dragão Verde Ancião | 85–100 | Conjurador |
| B251 | Dragão Azul Ancião | 85–100 | Conjurador |
| B252 | Dragão Dourado Ancião | 85–100 | Sentinela |

## Fichas completas das criaturas
As fichas abaixo incluem cada perfil do catálogo e um exemplo numérico reproduzível calculado pelo próprio motor. Os números do exemplo não são valores fixos de espécie: na campanha, nível, ameaça e dificuldade definem os valores da abertura. Nenhuma ilustração é necessária para usar as fichas.

### Como ler atributos e recursos
No encontro, o nível do oponente é a mediana arredondada dos níveis do grupo. Atributos e as duas resistências treinadas vêm da função dela: brutamontes, sentinela, caçador, combatente ou conjurador. Criaturas sem magia têm P, I, M e mana zerados.

Treinamento varia de +2 a +6 conforme o nível. Ataque físico usa d20 + F + treinamento; mágico usa d20 + P + treinamento. A defesa das criaturas vem da ficha própria, por nível e função. Igualar acerta; natural 1 erra e natural 20 acerta. Nos novos encontros com críticos, 20 natural aumenta o dano bruto em 50% antes das proteções. O 1 natural erra mantendo os custos normais; não acrescenta punições.

HP, defesas e dano vêm da ficha da criatura, por nível, função, ameaça e dificuldade, e não dependem dos atributos, do equipamento ou do HP do grupo. Valores ficam congelados na abertura. Recursos atuais e condições continuam mudando.

Os exemplos assumem quatro personagens iguais no nível mínimo permitido à espécie, atributos P I M sem treinos extras e crescimento normal de HP/mana/dano por nível. Não incluem casamento, equipamentos ou fatores de elite. O menor nível do grupo limita a escolha da espécie; não é o nível do oponente em formações mistas. O guardião da masmorra 3 entra em segunda fase na metade do HP.

### Regras que valem para todas as fichas
- **Exemplo calculado:** encontro normal com quatro personagens no nível indicado, atributos P I M sem treinos extras, HP e mana completos e sem equipamentos, contra quatro oponentes da mesma espécie.
- **Magia:** quem usa magia gasta 100 mana por ataque mágico e precisa de reserva para isso. Ficar sem mana impede novos lançamentos, mas não derrota a criatura.
- **Reações:** cada criatura tem uma reação por turno próprio, para esquivar ou criar barreira quando seus atributos e sua mana permitem.
- **Derrota:** incapacitação ou derrota conforme a intenção registrada. O abate não dá XP, ouro ou saque extra; valem as recompensas da atividade.
- **Limites:** nenhuma criatura tem voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade, salvo o que a ficha declarar. Nome e descrição não concedem outros poderes.
- **Diálogo:** com as que falam, cite o nome ou o alvo em `/cena`. A resposta é narrativa, sem ação ou recompensa automática.
- **Consulta no jogo:** `/criatura` seguido do código ou do nome.

### B01 — Javali selvagem

**animal • Brutamontes • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 0 / 0 / 0 |
| Nível / treinamento | 1 / +2 |
| HP | 828 |
| Mana inicial | 0 |
| Defesa física / mágica | 10 / 10 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B02 — Lobo selvagem

**animal • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 0 / 0 / 0 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 0 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.



### B03 — Urso territorial

**animal • Brutamontes • comum**

**Faixa permitida:** NV5–30. **Habitat:** floresta, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV5.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 0 / 0 / 0 |
| Nível / treinamento | 5 / +2 |
| HP | 1150 |
| Mana inicial | 0 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 193 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 289 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B04 — Aranha das cavernas

**animal • Combatente • comum**

**Faixa permitida:** NV1–20. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 0 / 0 / 0 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 0 |
| Defesa física / mágica | 12 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 135 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.



### B05 — Crocodilo do pântano

**animal • Brutamontes • comum**

**Faixa permitida:** NV8–30. **Habitat:** pantano, agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV8.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 0 / 0 / 0 |
| Nível / treinamento | 8 / +2 |
| HP | 1461 |
| Mana inicial | 0 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 227 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 340 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B06 — Bandido da estrada

**humano • Combatente • comum**

**Faixa permitida:** NV1–35. **Habitat:** rural, ruinas, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 0 / 0 / 0 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 0 |
| Defesa física / mágica | 12 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 135 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Diálogo:** fala o idioma comum.


### B07 — Saqueador mágico

**humano • Conjurador • comum**

**Faixa permitida:** NV1–40. **Habitat:** qualquer habitat.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Diálogo:** fala o idioma comum.


### B08 — Mercenário de escolta

**humano • Sentinela • comum**

**Faixa permitida:** NV10–50. **Habitat:** rural, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV10.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 10 / +2 |
| HP | 1595 |
| Mana inicial | 650 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 193 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B09 — Mago renegado

**humano • Conjurador • incomum**

**Faixa permitida:** NV21–70. **Habitat:** qualquer habitat.

**Exemplo calculado, não ficha fixa:** quatro personagens NV21.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 2 / 2 / 2 |
| Nível / treinamento | 21 / +3 |
| HP | 2261 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 5 |
| Dano base | 376 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 1 |

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 564 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B10 — Caçador de relíquias

**humano • Caçador • incomum**

**Faixa permitida:** NV15–60. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1805 |
| Mana inicial | 800 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 294 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Diálogo:** fala o idioma comum.


### B11 — Lobo de Mana

**besta magica • Caçador • comum**

**Faixa permitida:** NV1–40. **Habitat:** floresta, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 550 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B12 — Javali de Pedra

**besta magica • Sentinela • comum**

**Faixa permitida:** NV1–50. **Habitat:** montanha, rural, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 792 |
| Mana inicial | 550 |
| Defesa física / mágica | 13 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 115 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B13 — Urso de Cristal

**besta magica • Brutamontes • incomum**

**Faixa permitida:** NV25–65. **Habitat:** caverna, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV25.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 2 / 1 / 2 / 2 / 0 / 2 |
| Nível / treinamento | 25 / +3 |
| HP | 3565 |
| Mana inicial | 1000 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 5 |
| Dano base | 429 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 643 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B14 — Serpente Elétrica

**besta magica • Conjurador • incomum**

**Faixa permitida:** NV15–55. **Habitat:** pantano, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B15 — Aranha de Mana

**besta magica • Conjurador • comum**

**Faixa permitida:** NV1–55. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B16 — Lince de Vento

**besta magica • Combatente • comum**

**Faixa permitida:** NV1–50. **Habitat:** floresta, montanha, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 12 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 135 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.



### B17 — Golem de ruínas

**construto • Sentinela • incomum**

**Faixa permitida:** NV21–75. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV21.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 2 / 0 / 2 / 2 / 1 / 2 |
| Nível / treinamento | 21 / +3 |
| HP | 2926 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 5 |
| Dano base | 291 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B18 — Sentinela arcana

**construto • Conjurador • incomum**

**Faixa permitida:** NV35–100. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B19 — Elemental de Água

**criatura magica • Conjurador • incomum**

**Faixa permitida:** NV25–80. **Habitat:** agua, pantano.

**Exemplo calculado, não ficha fixa:** quatro personagens NV25.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 2 / 2 / 2 |
| Nível / treinamento | 25 / +3 |
| HP | 2635 |
| Mana inicial | 1000 |
| Defesa física / mágica | 13 / 15 |
| Ataque disponível | Mágico: d20 + 5 |
| Dano base | 429 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 1 |

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.



### B20 — Elemental de Terra

**criatura magica • Sentinela • incomum**

**Faixa permitida:** NV35–90. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4290 |
| Mana inicial | 1000 |
| Defesa física / mágica | 17 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 378 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B21 — Demônio Rastejante

**demonio inferior • Caçador • rara**

**Faixa permitida:** NV41–75. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV41.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 2 / 1 / 3 / 1 / 3 |
| Nível / treinamento | 41 / +4 |
| HP | 4161 |
| Mana inicial | 1000 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 502 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.



### B22 — Demônio de Garras

**demonio inferior • Brutamontes • rara**

**Faixa permitida:** NV51–90. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV51.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 51 / +4 |
| HP | 6173 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 611 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 916 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.



### B23 — Demônio Alado — manifestação terrestre

**demonio inferior • Conjurador • rara**

**Faixa permitida:** NV61–100. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV61.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 61 / +5 |
| HP | 5141 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 668 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1002 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.



### B24 — Demônio Devastador — manifestação contida

**demonio intermediario • Brutamontes • rara**

**Faixa permitida:** NV71–100. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV71.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 71 / +5 |
| HP | 9672 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 16 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 870 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1305 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Diálogo:** fala o idioma comum.


### B25 — Construto de treinamento

**Construto de treinamento • Conjurador • comum**

**Faixa permitida:** NV1–100. **Habitat:** qualquer habitat.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

**Comportamento:** Segue instruções dos instrutores e encerra a atividade quando desativado. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Usa os ataques e a tática calculados pelo sistema, sem poderes fora da ficha.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Derrota:** É desativado ao chegar a zero HP; não concede recompensa adicional por abate.

**Limites:** Somente demonstrações de festival; dano e HP adaptados ao grupo; intenção não letal obrigatória.



### B26 — Coelho de Mana

**animal • Espectador • comum**

**Faixa permitida:** NV1–25. **Habitat:** rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 0 / 0 / 0 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 0 |
| Defesa física / mágica | 12 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 135 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Rasteja rápido, prioriza alvos distantes; usa movimento para evitar golpes. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B27 — Cervo de Cristal

**animal • Guarda • incomum**

**Faixa permitida:** NV10–45. **Habitat:** floresta, montanha, agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV10.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 0 / 0 / 0 |
| Nível / treinamento | 10 / +2 |
| HP | 1595 |
| Mana inicial | 0 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 193 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Janta em posturas de guarda, reduz HP até o próximo turno próprio. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Guarda defensiva: gasta a ação e reduz à metade a perda de HP até o próximo turno; recarga de quatro rodadas.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B28 — Cometa Errante

**besta magica • Conjurador • incomum**

**Faixa permitida:** NV15–60. **Habitat:** montanha, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 14 / 13 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 280 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Voa em altas altitudes; lança projéteis, aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Descarga preparada: uma ação de preparação; no turno seguinte, ataque mágico de 225% a até 20 m e 100 mana. Pode errar; recarga de quatro rodadas.

**Dano preparado no exemplo:** 420 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B29 — Arqueiro Espectral

**besta magica • Caçador • comum**

**Faixa permitida:** NV8–40. **Habitat:** floresta, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV8.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 8 / +2 |
| HP | 1080 |
| Mana inicial | 650 |
| Defesa física / mágica | 13 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 207 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Mantém distância de 3-5 m; lança flechas mágicas que não consomem mana extra. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B30 — Autômato de Cerâmica

**animal • Brutamontes • incomum**

**Faixa permitida:** NV12–50. **Habitat:** floresta, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV12.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 12 / +2 |
| HP | 1874 |
| Mana inicial | 650 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 273 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

**Comportamento:** Ataque certeiro: 80% de chance de acertar em defensores de 30+ HP. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Investida preparada: uma ação de preparação; no turno seguinte, ataque físico de 225% a até 2 m. Pode errar; recarga de quatro rodadas.

**Dano preparado no exemplo:** 409 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B31 — Gênese Infernal

**criatura magica • Nível de higiene • rara**

**Faixa permitida:** NV55–95. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

**Comportamento:** Cura 50 HP em 2 rodadas ao se preparar; não se confunde com uma técnica. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Descarga preparada: uma ação de preparação; no turno seguinte, ataque mágico de 225% a até 20 m e 100 mana. Pode errar; recarga de quatro rodadas.

**Dano preparado no exemplo:** 951 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B32 — Lorelei Coral

**besta magica • Combate • comum**

**Faixa permitida:** NV8–30. **Habitat:** agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV8.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 8 / +2 |
| HP | 1080 |
| Mana inicial | 650 |
| Defesa física / mágica | 13 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 207 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Move-se através da água, prioriza alvos distantes. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B33 — Fênix de Lama

**besta magica • Reborn • incomum**

**Faixa permitida:** NV30–70. **Habitat:** floresta, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV30.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 2 / 1 / 2 / 0 / 0 / 0 |
| Nível / treinamento | 30 / +3 |
| HP | 4025 |
| Mana inicial | 0 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 5 |
| Dano base | 459 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Fogo interno: 20% de dano de COA se a criatura tiver 0 HP restante. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Investida preparada: uma ação de preparação; no turno seguinte, ataque físico de 225% a até 2 m. Pode errar; recarga de quatro rodadas.

**Dano preparado no exemplo:** 688 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B34 — Dama do Fogo

**demonio inferior • Conjurador • rara**

**Faixa permitida:** NV81–100. **Habitat:** montanha, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV81.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 81 / +6 |
| HP | 8326 |
| Mana inicial | 1600 |
| Defesa física / mágica | 16 / 16 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 753 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Cura 30% do HP máximo em 3 rodadas após ataque quente. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Descarga preparada: uma ação de preparação; no turno seguinte, ataque mágico de 225% a até 20 m e 100 mana. Pode errar; recarga de quatro rodadas.

**Dano preparado no exemplo:** 1129 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B35 — Lich Rastejante

**demonio inferior • Chefe • rara**

**Faixa permitida:** NV91–100. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV91.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 4 / 3 / 1 / 4 / 1 / 4 |
| Nível / treinamento | 91 / +6 |
| HP | 7258 |
| Mana inicial | 2050 |
| Defesa física / mágica | 18 / 18 |
| Ataque disponível | Físico: d20 + 10 |
| Dano base | 727 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 12 m |
| Av D / Av I | 2 / 1 |

**Comportamento:** Agarra e injeta veneno: até 50% de chance de rolar; não recarrega. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 20 m; recarga 99 rodadas; limite 1 por encontro. Prepara em uma ação e materializa na seguinte; uma invocação por criatura.



### B36 — Aberração do Limiar

**demonio inferior • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 6290 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

**Comportamento:** Ataca próximo ao alvo, lança projéteis que podem ser desviados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Descarga preparada: uma ação de preparação; no turno seguinte, ataque mágico de 225% a até 20 m e 100 mana. Pode errar; recarga de quatro rodadas.

**Dano preparado no exemplo:** 1135 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B38 — Fenômeno de Clima

**criatura magica • Chefe • rara**

**Faixa permitida:** NV80–100. **Habitat:** floresta, montanha, agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV80.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 80 / +5 |
| HP | 9900 |
| Mana inicial | 1600 |
| Defesa física / mágica | 19 / 17 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 698 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

**Comportamento:** Nível master: 2 ações por turno; não recupera vida; tempo de duração 3 turnos. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Descarga preparada: uma ação de preparação; no turno seguinte, ataque mágico de 225% a até 20 m e 100 mana. Pode errar; recarga de quatro rodadas.

**Dano preparado no exemplo:** 1047 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B39 — Caracol de Garras

**demonio inferior • Chefe • rara**

**Faixa permitida:** NV85–100. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 8510 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 17 |
| Ataque disponível | Físico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Prestes a cair no chão: 100% de chance de dano de 150% em ataque físico. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Investida preparada: uma ação de preparação; no turno seguinte, ataque físico de 225% a até 2 m. Pode errar; recarga de quatro rodadas.

**Dano preparado no exemplo:** 1135 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B40 — Embarcação Fantasma

**criatura magica • Chefe • rara**

**Faixa permitida:** NV85–100. **Habitat:** agua, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 8510 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 17 |
| Ataque disponível | Físico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Nível master: 2 ações por turno; não recupera vida; tempo de duração 3 turnos. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Investida preparada: uma ação de preparação; no turno seguinte, ataque físico de 225% a até 2 m. Pode errar; recarga de quatro rodadas.

**Dano preparado no exemplo:** 1135 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Uma ação por turno. HP, dano e atributos são calculados para a formação e congelados no encontro. Perfil ativo; efeitos adicionais do conceito aguardam implementação e calibração.



### B41 — Construto de patrulha

**construto • Guardião • comum**

**Faixa permitida:** NV1–100. **Habitat:** qualquer habitat.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 792 |
| Mana inicial | 550 |
| Defesa física / mágica | 13 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 115 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

**Comportamento:** Protege a passagem indicada no objetivo; combate somente com as ações registradas. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Desativado ao chegar a zero HP; não deixa de ser um construto por intenção narrativa.

**Limites:** Uma ação por turno. HP e dano adaptados à formação; sem invulnerabilidade ou recompensa adicional por abate.



### B42 — Saqueador veterano

**humano • Conjurador • comum**

**Faixa permitida:** NV41–100. **Habitat:** qualquer habitat.

**Exemplo calculado, não ficha fixa:** quatro personagens NV41.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 41 / +4 |
| HP | 3723 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 526 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Diálogo:** fala o idioma comum.


### B43 — Fera de mana errante

**besta magica • Caçador • comum**

**Faixa permitida:** NV1–100. **Habitat:** qualquer habitat.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 550 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B44 — Manifestação do inferior do limiar

**demonio inferior • Caçador • rara**

**Faixa permitida:** NV25–100. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV25.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 2 / 1 / 1 / 2 / 1 / 2 |
| Nível / treinamento | 25 / +3 |
| HP | 2945 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 5 |
| Dano base | 410 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 1 |

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Sem invulnerabilidade, Antimagia ou pacto automático. Vitória subjuga/dispersa a manifestação; não destrói definitivamente o coração de demônio superior.

**Diálogo:** fala o idioma comum.


### B45 — Manifestação do intermediário do limiar

**demonio intermediario • Conjurador • rara**

**Faixa permitida:** NV50–100. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV50.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 50 / +4 |
| HP | 5631 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 726 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Sem invulnerabilidade, Antimagia ou pacto automático. Vitória subjuga/dispersa a manifestação; não destrói definitivamente o coração de demônio superior.

**Diálogo:** fala o idioma comum.


### B46 — Manifestação do superior do limiar

**demonio superior • Conjurador • rara**

**Faixa permitida:** NV75–100. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV75.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 75 / +5 |
| HP | 7438 |
| Mana inicial | 1600 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 898 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Sem invulnerabilidade, Antimagia ou pacto automático. Vitória subjuga/dispersa a manifestação; não destrói definitivamente o coração de demônio superior.

**Diálogo:** fala o idioma comum.


### B47 — Manifestação do supremo do limiar

**demonio supremo • Conjurador • rara**

**Faixa permitida:** NV100–100. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV100.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 4 / 4 / 4 |
| Nível / treinamento | 100 / +6 |
| HP | 8500 |
| Mana inicial | 2150 |
| Defesa física / mágica | 18 / 20 |
| Ataque disponível | Mágico: d20 + 10 |
| Dano base | 924 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Sem invulnerabilidade, Antimagia ou pacto automático. Vitória subjuga/dispersa a manifestação; não destrói definitivamente o coração de demônio superior.

**Diálogo:** fala o idioma comum.


### B48 — Rastreador do eco de Zagred

**demonio inferior • Caçador • rara**

**Faixa permitida:** NV25–50. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV25.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 2 / 1 / 1 / 2 / 1 / 2 |
| Nível / treinamento | 25 / +3 |
| HP | 2945 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 5 |
| Dano base | 410 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 1 |

Segue vibrações de mana em galerias que a campanha associa a Zagred.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.



### B49 — Sentinela do eco de Zagred

**demonio intermediario • Brutamontes • rara**

**Faixa permitida:** NV50–75. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV50.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 50 / +4 |
| HP | 7619 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 726 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Guarda uma fissura atribuída a resquícios do Submundo no arco da Capital.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1089 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Diálogo:** fala o idioma comum.


### B50 — Guardião élfico de pedra

**construto • Sentinela • incomum**

**Faixa permitida:** NV30–65. **Habitat:** floresta, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV30.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 2 / 0 / 2 / 2 / 1 / 2 |
| Nível / treinamento | 30 / +3 |
| HP | 3850 |
| Mana inicial | 1000 |
| Defesa física / mágica | 16 / 14 |
| Ataque disponível | Físico: d20 + 5 |
| Dano base | 355 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Um vigia nascido de um selo élfico mantém a guarda diante de marcos antigos.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B51 — Guardião élfico das raízes

**criatura magica • Sentinela • incomum**

**Faixa permitida:** NV35–70. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4290 |
| Mana inicial | 1000 |
| Defesa física / mágica | 17 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 378 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Raízes cercam o vigia junto a um antigo caminho da Floresta das Bruxas.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B52 — Guardião élfico de luz

**criatura magica • Conjurador • incomum**

**Faixa permitida:** NV40–75. **Habitat:** floresta, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV40.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 40 / +3 |
| HP | 3655 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 520 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

O brilho do selo identifica um vigia de uma trilha élfica desativada.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Diálogo:** fala o idioma comum.


### B53 — Lontra de mana dos Corações

**besta magica • Combatente • comum**

**Faixa permitida:** NV20–65. **Habitat:** agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV20.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 2 / 2 / 1 / 2 / 1 / 2 |
| Nível / treinamento | 20 / +2 |
| HP | 2168 |
| Mana inicial | 800 |
| Defesa física / mágica | 14 / 13 |
| Ataque disponível | Físico: d20 + 4 |
| Dano base | 330 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

A fera caça em águas ricas em mana nas rotas usadas por emissários de Corações.

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.



### B54 — Garça de vento dos Corações

**besta magica • Combatente • comum**

**Faixa permitida:** NV30–75. **Habitat:** agua, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV30.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 2 / 2 / 1 / 2 / 1 / 2 |
| Nível / treinamento | 30 / +3 |
| HP | 2975 |
| Mana inicial | 1000 |
| Defesa física / mágica | 15 / 14 |
| Ataque disponível | Físico: d20 + 5 |
| Dano base | 418 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

Uma ave territorial vigia os bancos de areia onde o vento marca as travessias.

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.



### B55 — Autômato de ronda de Diamante

**construto • Sentinela • incomum**

**Faixa permitida:** NV15–55. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Placas numeradas identificam uma máquina de patrulha abandonada na fronteira de Diamante.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B56 — Autômato de cerco de Diamante

**construto • Conjurador • incomum**

**Faixa permitida:** NV40–80. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV40.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 40 / +3 |
| HP | 3655 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 520 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Restos de um comboio de Diamante deixaram este mecanismo guardando a estrada.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 780 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B57 — Olho Mágico do selo

**construto • Conjurador • incomum**

**Faixa permitida:** NV55–90. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Um orbe de vigilância cobre um recinto inspirado na simbologia do Olho do Sol da Meia-Noite.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 951 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Sem voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade. Nome e descrição não concedem outros poderes. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.



### B58 — Vigia élfico reencarnado

**humano • Sentinela • comum**

**Faixa permitida:** NV60–100. **Habitat:** rural, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV60.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 60 / +4 |
| HP | 6578 |
| Mana inicial | 1300 |
| Defesa física / mágica | 18 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 512 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Vigia de uma facção élfica da campanha. Guarda as testemunhas do selo e responde às perguntas em comum.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B59 — Olho Mágico da reencarnação

**construto • Conjurador • incomum**

**Faixa permitida:** NV70–100. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 5661 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Núcleo de uma sala élfica. Ao chegar à metade dos PV, o núcleo fica exposto e pode ser interrompido por interação próxima.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque mágico comum. Na segunda fase, prepara a descarga de 225%; o núcleo pode ser interrompido a até 2 m.

**Dano preparado no exemplo:** 1078 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Chefe com segunda fase e núcleo interagível. Sem ação extra, invulnerabilidade ou contrato automático.



### B60 — Zagred

**demonio superior • Brutamontes • rara**

**Faixa permitida:** NV75–100. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV75.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 75 / +5 |
| HP | 10062 |
| Mana inicial | 1600 |
| Defesa física / mágica | 16 / 16 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 898 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Chefe de raid. Sua fala anuncia a descarga que o motor permite preparar. Feitiços de palavra sem efeito mecânico adicional.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque mágico comum. Na segunda fase, prepara a descarga de 225%; o núcleo pode ser interrompido a até 2 m.

**Dano preparado no exemplo:** 1347 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Chefe com segunda fase e núcleo interagível. Sem ação extra, invulnerabilidade ou contrato automático.

**Diálogo:** fala o idioma comum.


### B61 — Megicula

**demonio superior • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 7863 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 908 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Chefe de raid com conjuração e guarda do núcleo. As marcas da cena não aplicam maldições persistentes.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Chefe com segunda fase e núcleo interagível. Sem ação extra, invulnerabilidade ou contrato automático.

**Diálogo:** fala o idioma comum.


### B62 — Lucifero

**demonio supremo • Conjurador • rara**

**Faixa permitida:** NV95–100. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV95.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 4 / 4 / 4 |
| Nível / treinamento | 95 / +6 |
| HP | 8288 |
| Mana inicial | 2050 |
| Defesa física / mágica | 18 / 20 |
| Ataque disponível | Mágico: d20 + 10 |
| Dano base | 919 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Chefe de raid com pressão e ataques preparados. A gravidade é o tema da cena e usa os efeitos existentes.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Prepara uma zona de lentidão, com foco interagível. Quando o núcleo se expõe, passa a preparar descargas.

**Dano preparado no exemplo:** 1378 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Chefe com segunda fase e núcleo interagível. Sem ação extra, invulnerabilidade ou contrato automático.

**Diálogo:** fala o idioma comum.


### B63 — Esqueleto Vigia

**morto vivo • Sentinela • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 792 |
| Mana inicial | 550 |
| Defesa física / mágica | 13 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 115 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Soldado de uma guerra esquecida que ainda defende o posto onde caiu.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B64 — Zumbi do Lodaçal

**morto vivo • Brutamontes • comum**

**Faixa permitida:** NV1–20. **Habitat:** pantano, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 828 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 10 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Corpo erguido por mana estagnada; avança em linha reta atrás de calor.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B65 — Goblin Saqueador

**criatura magica • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 550 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Pequeno e astuto, segue caravanas e ataca quem fica para trás.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B66 — Cocatriz

**besta magica • Combatente • comum**

**Faixa permitida:** NV1–20. **Habitat:** rural, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 12 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 135 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Ave de escamas cinzentas que transforma celeiros abandonados em ninho.

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.



### B67 — Harpia das Falésias

**criatura magica • Conjurador • incomum**

**Faixa permitida:** NV1–20. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Seu canto carrega mana e deixa pesados os passos de quem o escuta.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B68 — Urso-Coruja

**besta magica • Brutamontes • comum**

**Faixa permitida:** NV15–40. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Fera territorial que protege clareiras ricas em mana natural.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B69 — Lobo do Inverno

**besta magica • Caçador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1805 |
| Mana inicial | 800 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 294 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Cresceu entre nevascas na fronteira de Diamante e caça viajantes isolados.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B70 — Grifo Selvagem

**besta magica • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Nenhum cavaleiro o domou; desce dos picos para defender o ninho.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B71 — Múmia do Selo Antigo

**morto vivo • Sentinela • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Foi enfaixada com selos de contenção e desperta quando um deles se rompe.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B72 — Minotauro do Labirinto

**criatura magica • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Percorre corredores subterrâneos e reconhece intrusos pelo som dos passos.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B73 — Cubo Gelatinoso

**criatura magica • Sentinela • comum**

**Faixa permitida:** NV15–40. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Massa transparente que limpa masmorras e guarda, sem querer, relíquias em seu interior.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B74 — Fantasma da Promessa

**morto vivo • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Permanece no mundo por uma promessa que não conseguiu cumprir em vida.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B75 — Árvore Desperta

**planta • Sentinela • comum**

**Faixa permitida:** NV15–40. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Ganhou consciência perto de um grimório perdido e protege as mudas ao redor.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.



### B76 — Bruxa do Pântano

**criatura magica • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** pantano, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Troca favores por lembranças e prende os devedores em raízes de lama.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B77 — Troll da Montanha

**criatura magica • Brutamontes • incomum**

**Faixa permitida:** NV35–60. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Cobra passagem nas trilhas altas e resolve qualquer discussão com os punhos.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B78 — Pântano Vivo

**planta • Sentinela • incomum**

**Faixa permitida:** NV35–60. **Habitat:** pantano.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4290 |
| Mana inicial | 1000 |
| Defesa física / mágica | 17 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 378 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Emaranhado de raízes e lodo que se fecha sobre quem pisa em seu território.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B79 — Elemental de Fogo

**criatura magica • Conjurador • incomum**

**Faixa permitida:** NV35–60. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Chama consciente libertada por um feitiço que ninguém conseguiu encerrar.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B80 — Elemental de Vento

**criatura magica • Conjurador • incomum**

**Faixa permitida:** NV35–60. **Habitat:** montanha, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Redemoinho de mana que muda de direção para barrar o caminho dos invasores.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B81 — Serpe dos Penhascos

**dragao • Caçador • incomum**

**Faixa permitida:** NV35–60. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 2 / 1 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3705 |
| Mana inicial | 1000 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 467 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

Parente menor dos dragões; escolhe a presa que se afasta do grupo.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B82 — Medusa das Ruínas

**criatura magica • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Guardiã de um templo vazio, cercada por estátuas que ninguém sabe explicar.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B83 — Hidra do Pântano

**besta magica • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** pantano, agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Suas cabeças disputam a mesma presa e atacam com fúria crescente.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B84 — Quimera

**besta magica • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Resultado de uma magia de criação proibida que uniu três feras em uma.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B85 — Espectro Faminto

**morto vivo • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Divide a própria sombra para cercar os vivos que ainda carregam esperança.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 20 m; recarga 99 rodadas; limite 1 por encontro. Prepara em uma ação e materializa na seguinte; uma invocação por criatura.



### B86 — Carvalho Ancião

**planta • Sentinela • rara**

**Faixa permitida:** NV55–75. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 6204 |
| Mana inicial | 1300 |
| Defesa física / mágica | 18 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Viu nascer os primeiros grimórios e não tolera machados nem incêndios.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B87 — Gigante de Fogo

**criatura magica • Brutamontes • rara**

**Faixa permitida:** NV55–75. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 6486 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Ferreiro das crateras que mede a força dos visitantes antes de ouvi-los.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 951 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B88 — Centopeia do Gelo Ardente

**besta magica • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Vive sob a neve, mas guarda no corpo um calor capaz de derreter armaduras.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 951 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B89 — Serpente da Tempestade

**besta magica • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** caverna, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Rasteja por fendas profundas e acumula relâmpagos entre as escamas.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 951 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B90 — Ave Roca

**besta magica • Caçador • rara**

**Faixa permitida:** NV55–75. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 2 / 1 / 3 / 1 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 5358 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 605 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

Tão grande que sua sombra é confundida com a chegada de uma tempestade.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B91 — Gênio dos Ventos

**criatura magica • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Nobre orgulhoso que só respeita magos capazes de resistir ao seu vendaval.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B92 — Dragão Vermelho Jovem

**dragao • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Acabou de reunir seu primeiro tesouro e desconfia de todos que se aproximam.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 951 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B93 — Vampiro da Noite Rubra

**morto vivo • Conjurador • rara**

**Faixa permitida:** NV70–90. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 5661 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Antigo nobre que trocou o nome da família por noites sem fim.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 20 m; recarga 99 rodadas; limite 1 por encontro. Prepara em uma ação e materializa na seguinte; uma invocação por criatura.

**Diálogo:** fala o idioma comum.


### B94 — Soberano do Selo Eterno

**morto vivo • Conjurador • rara**

**Faixa permitida:** NV70–90. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 5661 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Rei de um reino apagado dos mapas, mantido desperto pelo próprio juramento.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B95 — Verme Colossal

**besta magica • Brutamontes • rara**

**Faixa permitida:** NV70–90. **Habitat:** caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 7659 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 16 |
| Ataque disponível | Físico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Escava túneis tão largos que vilas inteiras já os usaram como estrada.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 1078 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B96 — Dragão Branco das Nevascas

**dragao • Conjurador • rara**

**Faixa permitida:** NV70–90. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 5661 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Guarda os picos congelados e lembra de cada cavaleiro que tentou vencê-lo.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1078 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B97 — Dragão Negro do Pântano

**dragao • Conjurador • rara**

**Faixa permitida:** NV70–90. **Habitat:** pantano, agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 5661 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Afunda ruínas inteiras no lodo para dormir sobre a história dos derrotados.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1078 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B98 — Gigante da Tempestade

**criatura magica • Conjurador • rara**

**Faixa permitida:** NV70–90. **Habitat:** agua, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 5661 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Eremita que lê o futuro nas nuvens e responde às ofensas com trovões.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1078 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B99 — Tartaruga-Dragão

**dragao • Sentinela • rara**

**Faixa permitida:** NV85–100. **Habitat:** agua, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 8140 |
| Mana inicial | 2050 |
| Defesa física / mágica | 20 / 18 |
| Ataque disponível | Físico: d20 + 9 |
| Dano base | 585 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Pescadores constroem lendas, e às vezes portos, sobre seu casco adormecido.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Sem voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade. Nome e descrição não concedem outros poderes. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.



### B100 — Esfinge do Valor

**criatura magica • Sentinela • rara**

**Faixa permitida:** NV85–100. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 8140 |
| Mana inicial | 2050 |
| Defesa física / mágica | 20 / 18 |
| Ataque disponível | Físico: d20 + 9 |
| Dano base | 585 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Testa a coragem dos cavaleiros e guarda um saber que nunca foi escrito.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.

**Diálogo:** fala o idioma comum.


### B101 — Kraken das Profundezas

**besta magica • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** agua, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 6290 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Desperta quando a mana do mar enfraquece e arrasta frotas para o fundo.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.



### B102 — Dragão Vermelho Ancião

**dragao • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** montanha, caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 6290 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Seu fogo antecede o reino, e seu nome só é dito em voz baixa.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1135 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Sem voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade. Nome e descrição não concedem outros poderes. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.

**Diálogo:** fala o idioma comum.


### B103 — Cultista do Limiar

**humano • Conjurador • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Ouve vozes de um selo rachado e chama isso de fé.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B104 — Batedor da Fronteira

**humano • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 0 / 0 / 0 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 0 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Vende rotas de patrulha a quem pagar primeiro.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B105 — Espião de Diamante

**humano • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** rural, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 0 / 0 / 0 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 0 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Usa um manto roubado e sabe o nome de todos os capitães.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B106 — Pirata do Litoral

**humano • Combatente • comum**

**Faixa permitida:** NV1–20. **Habitat:** agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 0 / 0 / 0 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 0 |
| Defesa física / mágica | 12 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 135 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Trocou a pesca por barcos carregados de pedras mágicas.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Diálogo:** fala o idioma comum.


### B107 — Valentão de Taverna

**humano • Brutamontes • comum**

**Faixa permitida:** NV1–20. **Habitat:** rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 0 / 0 / 0 |
| Nível / treinamento | 1 / +2 |
| HP | 828 |
| Mana inicial | 0 |
| Defesa física / mágica | 10 / 10 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Cobra respeito de todo mago que entra sem grimório.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B108 — Noviço Desviado

**humano • Sentinela • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 792 |
| Mana inicial | 550 |
| Defesa física / mágica | 13 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 115 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Protege os companheiros em nome de uma igreja que não o reconhece.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B109 — Sombra Errante

**morto vivo • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 550 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Separou-se do dono durante um feitiço e procura outro corpo.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B110 — Espectro Inquieto

**morto vivo • Conjurador • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Repete o último feitiço que tentou lançar em vida.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B111 — Carniçal

**morto vivo • Brutamontes • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 828 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 10 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Ronda cemitérios de antigos campos de batalha.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B112 — Cavalo de Guerra Esquelético

**morto vivo • Brutamontes • comum**

**Faixa permitida:** NV1–20. **Habitat:** rural, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 828 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 10 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Continua a última carga sem perceber que perdeu o cavaleiro.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B113 — Armadura Animada

**construto • Sentinela • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 792 |
| Mana inicial | 550 |
| Defesa física / mágica | 13 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 115 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Vigia o salão de uma família nobre extinta.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B114 — Espada Dançante

**construto • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 550 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Procura uma mão digna e testa todas à força.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B115 — Homúnculo de Laboratório

**construto • Combatente • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 12 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 135 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Fugiu do frasco antes de receber um nome.

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.



### B116 — Fungo Violeta

**planta • Sentinela • comum**

**Faixa permitida:** NV1–20. **Habitat:** caverna, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 792 |
| Mana inicial | 550 |
| Defesa física / mágica | 13 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 115 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Cresce onde a mana apodrece.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B117 — Fungo Gritador

**planta • Conjurador • comum**

**Faixa permitida:** NV1–20. **Habitat:** caverna, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Seu berro atordoa os passos de quem invade a colônia.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B118 — Arbusto Desperto

**planta • Combatente • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 12 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 135 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Ganhou vontade própria e está furioso com os jardineiros.

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.



### B119 — Kobold das Minas

**criatura magica • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** caverna, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 550 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Cava túneis sob a Mina de Clover e jura servir a um dragão.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B120 — Pseudodragão

**dragao • Combatente • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 12 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 135 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Pequeno, curioso e apaixonado por fitas de grimório.

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Diálogo:** fala o idioma comum.


### B121 — Filhote de Dragão de Latão

**dragao • Conjurador • comum**

**Faixa permitida:** NV1–20. **Habitat:** rural, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Fala sem parar e cospe fogo quando é interrompido.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B122 — Filhote de Dragão de Cobre

**dragao • Conjurador • comum**

**Faixa permitida:** NV1–20. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Prega peças em viajantes e guarda o que eles deixam cair.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B123 — Diabrete

**criatura magica • Conjurador • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Oferece pactos ruins com um sorriso ótimo.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B124 — Diabrete das Trevas

**criatura magica • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** ruinas, pantano.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 550 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Escapou por uma fresta do submundo e não pretende voltar.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B125 — Rastejante do Fosso

**criatura magica • Brutamontes • comum**

**Faixa permitida:** NV1–20. **Habitat:** pantano, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 828 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 10 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

O mais fraco dos seres do submundo, e o mais irritado com isso.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B126 — Gnoll Saqueador

**criatura magica • Brutamontes • comum**

**Faixa permitida:** NV1–20. **Habitat:** rural, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 828 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 10 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Segue o cheiro de batalhas para chegar depois delas.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B127 — Sahuagin das Marés

**criatura magica • Brutamontes • comum**

**Faixa permitida:** NV1–20. **Habitat:** agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 828 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 10 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Sobe com a maré alta para saquear vilas de pescadores.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B128 — Chefe Goblin

**criatura magica • Sentinela • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 792 |
| Mana inicial | 550 |
| Defesa física / mágica | 13 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 115 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Usa uma panela como coroa e exige ser chamado de majestade.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B129 — Bugbear da Mata

**criatura magica • Brutamontes • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 828 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 10 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Grande demais para se esconder, mas insiste em tentar.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B130 — Hobgoblin Legionário

**criatura magica • Sentinela • comum**

**Faixa permitida:** NV1–20. **Habitat:** montanha, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 792 |
| Mana inicial | 550 |
| Defesa física / mágica | 13 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 115 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Marcha em formação mesmo quando está sozinho.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Diálogo:** fala o idioma comum.


### B131 — Sátiro da Clareira

**criatura magica • Conjurador • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Sua música faz os pés esquecerem o caminho.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B132 — Dríade do Carvalho

**criatura magica • Sentinela • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 792 |
| Mana inicial | 550 |
| Defesa física / mágica | 13 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 115 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Está ligada a uma árvore da Floresta das Bruxas.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B133 — Cão Teleportador

**criatura magica • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 550 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Aparece ao lado da presa antes de o latido terminar.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B134 — Mephit de Gelo

**criatura magica • Conjurador • comum**

**Faixa permitida:** NV1–20. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Nasceu de um sopro de mana preso em uma geleira.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B135 — Mephit de Magma

**criatura magica • Conjurador • comum**

**Faixa permitida:** NV1–20. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 612 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 12 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Ri alto enquanto derrete tudo o que toca.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B136 — Limo Cinzento

**criatura magica • Sentinela • comum**

**Faixa permitida:** NV1–20. **Habitat:** caverna, pantano.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 792 |
| Mana inicial | 550 |
| Defesa física / mágica | 13 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 115 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Parece pedra molhada até alguém se apoiar nele.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B137 — Devorador de Ferrugem

**besta magica • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 550 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Fareja armaduras novas a grande distância.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B138 — Cão de Duas Cabeças

**besta magica • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** rural, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 550 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Uma cabeça rastreia, a outra discorda do caminho.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B139 — Hipogrifo

**besta magica • Brutamontes • comum**

**Faixa permitida:** NV1–20. **Habitat:** montanha, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 1 / +2 |
| HP | 828 |
| Mana inicial | 550 |
| Defesa física / mágica | 10 / 10 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 149 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Parente arisco do grifo, comum nas encostas de Clover.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 223 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B140 — Lobo Atroz

**animal • Caçador • comum**

**Faixa permitida:** NV1–20. **Habitat:** floresta, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV1.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 0 / 0 / 0 |
| Nível / treinamento | 1 / +2 |
| HP | 684 |
| Mana inicial | 0 |
| Defesa física / mágica | 11 / 11 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 142 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Lidera caçadas longas durante o inverno.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B141 — Berserker do Norte

**humano • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 0 / 0 / 0 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 0 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Transforma dor em força e não sabe recuar.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B142 — Capitão dos Bandidos

**humano • Sentinela • incomum**

**Faixa permitida:** NV15–40. **Habitat:** rural, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Já usou o manto de um esquadrão e ainda sabe comandar.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B143 — Fanático do Selo

**humano • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Acredita que o submundo cumprirá o que prometeu.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B144 — Druida da Floresta Primordial

**humano • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Fecha as trilhas com raízes antes de fazer perguntas.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B145 — Cavaleiro Renegado

**humano • Sentinela • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 0 / 0 / 0 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 0 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Manteve a honra e perdeu o reino que a justificava.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Diálogo:** fala o idioma comum.


### B146 — Veterano de Três Guerras

**humano • Combatente • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 0 / 0 / 0 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 0 |
| Defesa física / mágica | 14 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 280 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Lutou por três reinos e não sente falta de nenhum.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Diálogo:** fala o idioma comum.


### B147 — Servo do Vampiro

**humano • Caçador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 0 / 0 / 0 |
| Nível / treinamento | 15 / +2 |
| HP | 1805 |
| Mana inicial | 0 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 294 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Traz visitantes ao castelo e nunca explica o motivo do convite.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B148 — Carniçal Ancião

**morto vivo • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Lidera os menores pelo medo e pela fome.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B149 — Ogro Zumbi

**morto vivo • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** pantano, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Morreu de teimosia e voltou pelo mesmo motivo.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B150 — Esqueleto de Minotauro

**morto vivo • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Ainda guarda um labirinto do qual só restam as paredes.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B151 — Fogo-Fátuo

**morto vivo • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** pantano, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Luz bonita que sempre leva para o lado errado.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B152 — Inumano da Tumba

**morto vivo • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Jurou lutar para sempre, e alguém aceitou o juramento.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 20 m; recarga 99 rodadas; limite 1 por encontro. Prepara em uma ação e materializa na seguinte; uma invocação por criatura.

**Diálogo:** fala o idioma comum.


### B153 — Enxame de Mãos Decepadas

**morto vivo • Caçador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1805 |
| Mana inicial | 800 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 294 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Pertenciam a magos que falsificaram grimórios.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B154 — Tapete Sufocante

**construto • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Presente de casamento que nenhuma família quis manter.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B155 — Azer da Forja

**criatura magica • Sentinela • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Corpo de bronze e barba de chamas, vigia uma bigorna eterna.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Diálogo:** fala o idioma comum.


### B156 — Gárgula da Catedral

**criatura magica • Sentinela • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Observou séculos de orações antes de descer do telhado.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B157 — Mímico do Tesouro

**criatura magica • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Aprendeu que cavaleiros abrem qualquer baú.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B158 — Basilisco

**besta magica • Sentinela • incomum**

**Faixa permitida:** NV15–40. **Habitat:** caverna, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Seu olhar pesado faz até veteranos hesitarem.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B159 — Mantícora

**besta magica • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Lança espinhos de mana e zomba de quem erra a esquiva.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B160 — Aranha das Dimensões

**besta magica • Caçador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** caverna, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1805 |
| Mana inicial | 800 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 294 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Caça entre um passo e outro do mundo.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B161 — Ankheg dos Campos

**besta magica • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** rural, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Emerge sob as plantações de Kikka na época da colheita.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B162 — Duplo Sem Rosto

**criatura magica • Caçador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** rural, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1805 |
| Mana inicial | 800 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 294 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Já foi três nobres e sente saudade de um deles.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B163 — Lobisomem

**criatura magica • Caçador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** floresta, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1805 |
| Mana inicial | 800 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 294 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Culpa a lua por escolhas que faz sozinho.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B164 — Homem-Tigre

**criatura magica • Caçador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** floresta, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1805 |
| Mana inicial | 800 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 294 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Mora longe das vilas para protegê-las de si mesmo.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B165 — Massa Balbuciante

**criatura magica • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** caverna, pantano.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Todas as suas bocas falam, e nenhuma concorda.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B166 — Chuul das Ruínas Submersas

**criatura magica • Sentinela • incomum**

**Faixa permitida:** NV15–40. **Habitat:** agua, pantano.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Recolhe relíquias para senhores que já não existem.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B167 — Pudim Negro

**criatura magica • Sentinela • incomum**

**Faixa permitida:** NV15–40. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Limpa masmorras inteiras, inclusive de exploradores.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B168 — Ogro das Colinas

**criatura magica • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Resolve charadas quebrando a mesa.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B169 — Ettin

**criatura magica • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Suas duas cabeças não se falam desde o último inverno.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B170 — Centauro Patrulheiro

**criatura magica • Caçador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** floresta, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 1 / 0 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1805 |
| Mana inicial | 800 |
| Defesa física / mágica | 13 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 294 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Percorre as fronteiras da mata sem servir a nenhum rei.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B171 — Bruxa do Mar

**criatura magica • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** agua, pantano.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Coleciona reflexos de quem se debruça sobre a água.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B172 — Cão Infernal

**demonio inferior • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Solto por uma fenda do submundo, guarda uma porta que se fechou.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B173 — Corcel do Pesadelo

**demonio inferior • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Seus cascos deixam brasas e sonhos ruins.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B174 — Súcubo

**demonio inferior • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Descobre a ambição de cada mago e a usa contra ele.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B175 — Lâmia das Ruínas

**demonio inferior • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Governa um palácio que só parece inteiro à noite.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B176 — Couatl

**criatura magica • Sentinela • incomum**

**Faixa permitida:** NV15–40. **Habitat:** floresta, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2090 |
| Mana inicial | 800 |
| Defesa física / mágica | 15 / 13 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 238 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Serpente de penas que guarda uma promessa dos elfos.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B177 — Pégaso Indomado

**criatura magica • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Recusou montaria até de capitães.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B178 — Filhote de Dragão Branco

**dragao • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Congela pequenos lagos para admirar o próprio reflexo.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B179 — Filhote de Dragão Verde

**dragao • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Já mente com a elegância de um adulto.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B180 — Filhote de Dragão Azul

**dragao • Conjurador • incomum**

**Faixa permitida:** NV15–40. **Habitat:** rural, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 0 / 0 / 1 / 1 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 1615 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 14 |
| Ataque disponível | Mágico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Persegue relâmpagos como se fossem borboletas.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B181 — Filhote de Dragão Vermelho

**dragao • Brutamontes • incomum**

**Faixa permitida:** NV15–40. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV15.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 1 / 0 / 1 / 1 / 0 / 1 |
| Nível / treinamento | 15 / +2 |
| HP | 2185 |
| Mana inicial | 800 |
| Defesa física / mágica | 12 / 12 |
| Ataque disponível | Físico: d20 + 3 |
| Dano base | 308 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 0 |

Acredita que já é o mais forte do reino.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 462 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B182 — Gladiador da Arena Clandestina

**humano • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 0 / 0 / 0 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 0 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Comprou a liberdade e voltou por vontade própria.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B183 — Mago de Batalha Proscrito

**humano • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Perdeu a licença, mas não o grimório.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B184 — Assassino da Lâmina Muda

**humano • Caçador • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 2 / 1 / 0 / 1 / 0 |
| Nível / treinamento | 35 / +3 |
| HP | 3705 |
| Mana inicial | 0 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 467 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

Só o próximo alvo conhece seu rosto.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B185 — Capitã dos Sete Portos

**humano • Sentinela • rara**

**Faixa permitida:** NV35–60. **Habitat:** agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4290 |
| Mana inicial | 1000 |
| Defesa física / mágica | 17 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 378 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Nunca perdeu um tripulante e faz questão de dizer isso.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B186 — Cria Vampírica

**morto vivo • Caçador • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 2 / 1 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3705 |
| Mana inicial | 1000 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 467 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

Obedece a uma voz que ouve apenas depois do pôr do sol.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B187 — Golem de Carne

**construto • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Costurado em Diamante com pedaços de soldados esquecidos.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B188 — Touro de Ferro

**construto • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Seu sopro cobre de pó cinzento o campo inteiro.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B189 — Guardião do Escudo

**construto • Sentinela • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4290 |
| Mana inicial | 1000 |
| Defesa física / mágica | 17 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 378 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Procura o amuleto que o ligava ao seu mestre.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.



### B190 — Salamandra Ardente

**criatura magica • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Forja lanças em lava e as testa nos visitantes.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B191 — Xorn Devorador de Joias

**criatura magica • Sentinela • rara**

**Faixa permitida:** NV35–60. **Habitat:** caverna, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4290 |
| Mana inicial | 1000 |
| Defesa física / mágica | 17 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 378 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Sente o cheiro das pedras mágicas através da rocha.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B192 — Caçador Invisível

**criatura magica • Caçador • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 2 / 1 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3705 |
| Mana inicial | 1000 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 467 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

Vento com uma ordem antiga para cumprir.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B193 — Tubarão da Terra

**besta magica • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** rural, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Os lavradores medem sua passagem pelas casas que faltam.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B194 — Drider

**criatura magica • Caçador • rara**

**Faixa permitida:** NV35–60. **Habitat:** caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 2 / 1 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3705 |
| Mana inicial | 1000 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 467 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

Metade mago, metade aranha, inteiro ressentimento.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B195 — Homem-Urso

**criatura magica • Sentinela • rara**

**Faixa permitida:** NV35–60. **Habitat:** floresta, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4290 |
| Mana inicial | 1000 |
| Defesa física / mágica | 17 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 378 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Guardião solitário de uma vila que o teme.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B196 — Otyugh dos Esgotos

**criatura magica • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** pantano, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Vive sob a Capital e conhece os segredos que ela descarta.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B197 — Estalagmite Viva

**criatura magica • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Espera décadas pela visita certa.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B198 — Manto Vivo

**criatura magica • Caçador • rara**

**Faixa permitida:** NV35–60. **Habitat:** caverna, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 2 / 1 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3705 |
| Mana inicial | 1000 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 467 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

Pendurado entre os mantos de um esquadrão, passa despercebido.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.



### B199 — Gigante de Pedra

**criatura magica • Sentinela • rara**

**Faixa permitida:** NV35–60. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4290 |
| Mana inicial | 1000 |
| Defesa física / mágica | 17 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 378 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Esculpe montanhas e não gosta de ser interrompido.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Diálogo:** fala o idioma comum.


### B200 — Gigante do Gelo

**criatura magica • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Desce de Espadas quando o inverno fica longo demais.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B201 — Oni da Montanha

**demonio inferior • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** montanha, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Assume rosto de viajante para jantar com as próprias vítimas.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B202 — Bruxa da Noite

**demonio inferior • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas, pantano.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Compra pesadelos e revende arrependimentos.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B203 — Abutre do Submundo

**demonio inferior • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Circula campos de batalha antes de a luta começar.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B204 — Demônio das Correntes

**demonio inferior • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Cada elo pertence a alguém que quebrou um pacto.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B205 — Unicórnio da Floresta

**criatura magica • Sentinela • rara**

**Faixa permitida:** NV35–60. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4290 |
| Mana inicial | 1000 |
| Defesa física / mágica | 17 / 15 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 378 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Aceita morrer pela mata, mas prefere vencer.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B206 — Meio-Dragão

**dragao • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Recebeu sangue de dragão em um ritual que não escolheu.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B207 — Dragão Branco Jovem

**dragao • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Caça sozinho em nevascas que ele mesmo provoca.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B208 — Dragão Negro Jovem

**dragao • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** pantano, agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Coleciona brasões de quem se perdeu no pântano.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B209 — Dragão Verde Jovem

**dragao • Conjurador • rara**

**Faixa permitida:** NV35–60. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 35 / +3 |
| HP | 3315 |
| Mana inicial | 1000 |
| Defesa física / mágica | 14 / 16 |
| Ataque disponível | Mágico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Prefere negociar, desde que você já esteja cercado.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B210 — Mamute de Guerra

**animal • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 0 / 0 / 0 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 0 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Carregou fortalezas inteiras nas campanhas do norte.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B211 — Gorila Colossal

**animal • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** floresta, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 0 / 0 / 0 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 0 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Rei da Floresta Primordial, sem interesse em súditos humanos.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B212 — Tirano Ancestral

**animal • Brutamontes • rara**

**Faixa permitida:** NV35–60. **Habitat:** floresta, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV35.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 0 / 0 / 0 |
| Nível / treinamento | 35 / +3 |
| HP | 4485 |
| Mana inicial | 0 |
| Defesa física / mágica | 14 / 14 |
| Ataque disponível | Físico: d20 + 6 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Despertou de um cristal de mana mais velho que os reinos.

**Sem magia:** mana zero; age só fisicamente.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 735 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.



### B213 — Golem de Argila Sagrada

**construto • Sentinela • rara**

**Faixa permitida:** NV55–75. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 6204 |
| Mana inicial | 1300 |
| Defesa física / mágica | 18 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Moldado por fiéis e abandonado quando começou a responder.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B214 — Golem de Pedra Rúnica

**construto • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Suas runas pesam sobre quem pisa no templo.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.



### B215 — Gigante das Nuvens

**criatura magica • Sentinela • rara**

**Faixa permitida:** NV55–75. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 6204 |
| Mana inicial | 1300 |
| Defesa física / mágica | 18 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Mora acima da tempestade e cobra pela vista.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B216 — Arquimago da Torre Oculta

**humano • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Estuda uma magia que o Rei Mago proibiu de ser escrita.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 951 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B217 — Aboleth do Lago Profundo

**criatura magica • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** agua, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Lembra de tudo desde antes do primeiro grimório.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B218 — Ifrit da Chama Eterna

**criatura magica • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Concede desejos apenas a quem consegue feri-lo.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 951 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B219 — Naga Guardiã

**criatura magica • Sentinela • rara**

**Faixa permitida:** NV55–75. **Habitat:** ruinas, floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 6204 |
| Mana inicial | 1300 |
| Defesa física / mágica | 18 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Protege textos élficos de leitores apressados.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B220 — Esfinge do Saber

**criatura magica • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Troca uma resposta por outra que você ainda não tem.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B221 — Mensageiro Celeste

**criatura magica • Sentinela • rara**

**Faixa permitida:** NV55–75. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 6204 |
| Mana inicial | 1300 |
| Defesa física / mágica | 18 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Veio julgar um reino e ficou para entendê-lo.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B222 — Demônio de Ossos

**demonio intermediario • Caçador • rara**

**Faixa permitida:** NV55–75. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 2 / 1 / 3 / 1 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 6698 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 726 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

Fiscaliza pactos e nunca aceita atraso.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B223 — Demônio das Tentações

**demonio intermediario • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 5993 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 760 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Promete poder com a voz de alguém querido.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1140 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B224 — Erínia Vingadora

**demonio intermediario • Caçador • rara**

**Faixa permitida:** NV55–75. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 2 / 1 / 3 / 1 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 6698 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 726 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 10 m |
| Av D / Av I | 2 / 1 |

Caça quem traiu o próprio esquadrão.

**Comportamento:** Entre alvos ao alcance de movimento, prioriza o mais isolado dos aliados. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno próprio; sem dano extra.

**Diálogo:** fala o idioma comum.


### B225 — Demônio Chifrudo

**demonio intermediario • Brutamontes • rara**

**Faixa permitida:** NV55–75. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 8107 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 15 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 760 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Guarda os portões do submundo e detesta visitas.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 1140 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B226 — Dragão Azul Jovem

**dragao • Conjurador • rara**

**Faixa permitida:** NV55–75. **Habitat:** rural, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 4794 |
| Mana inicial | 1300 |
| Defesa física / mágica | 15 / 17 |
| Ataque disponível | Mágico: d20 + 7 |
| Dano base | 634 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Marca o território com vidro feito de areia e raio.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 951 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B227 — Dragão Prateado Jovem

**dragao • Sentinela • rara**

**Faixa permitida:** NV55–75. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 6204 |
| Mana inicial | 1300 |
| Defesa física / mágica | 18 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Já caminhou disfarçado entre os cavaleiros mágicos.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B228 — Dragão Dourado Jovem

**dragao • Sentinela • rara**

**Faixa permitida:** NV55–75. **Habitat:** floresta, agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV55.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 55 / +4 |
| HP | 6204 |
| Mana inicial | 1300 |
| Defesa física / mágica | 18 / 16 |
| Ataque disponível | Físico: d20 + 7 |
| Dano base | 490 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Testa a honestidade antes de testar a força.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Diálogo:** fala o idioma comum.


### B229 — Golem de Ferro Imperial

**construto • Sentinela • rara**

**Faixa permitida:** NV70–95. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 7326 |
| Mana inicial | 1300 |
| Defesa física / mágica | 19 / 17 |
| Ataque disponível | Físico: d20 + 8 |
| Dano base | 556 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Orgulho militar de Diamante, sem ninguém que saiba desligá-lo.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.



### B230 — Rakshasa, o Nobre Falso

**demonio intermediario • Conjurador • rara**

**Faixa permitida:** NV70–95. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 7076 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 863 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Frequenta bailes da Capital há mais de um século.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1294 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B231 — Juiz do Submundo

**demonio intermediario • Conjurador • rara**

**Faixa permitida:** NV70–95. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 7076 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 863 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Dá a sentença primeiro e escuta a defesa depois.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B232 — Demônio do Gelo

**demonio intermediario • Conjurador • rara**

**Faixa permitida:** NV70–95. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 7076 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 863 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Comandou o inverno em que Espadas perdeu duas cidades.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B233 — Marilith das Seis Lâminas

**demonio intermediario • Brutamontes • rara**

**Faixa permitida:** NV70–95. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 9574 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 16 |
| Ataque disponível | Físico: d20 + 8 |
| Dano base | 863 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

General do submundo que considera a guerra uma dança.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 1294 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B234 — Executor Celeste

**criatura magica • Brutamontes • rara**

**Faixa permitida:** NV70–95. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 7659 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 16 |
| Ataque disponível | Físico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Sua espada desce apenas quando a mentira é dita.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 1078 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B235 — Dragão de Latão

**dragao • Conjurador • rara**

**Faixa permitida:** NV70–95. **Habitat:** rural, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 5661 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Aceita poupar quem contar uma história inédita.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1078 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B236 — Dragão de Cobre

**dragao • Conjurador • rara**

**Faixa permitida:** NV70–95. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 5661 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Seu covil é um labirinto de piadas perigosas.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B237 — Dragão de Bronze

**dragao • Sentinela • rara**

**Faixa permitida:** NV70–95. **Habitat:** agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 7326 |
| Mana inicial | 1300 |
| Defesa física / mágica | 19 / 17 |
| Ataque disponível | Físico: d20 + 8 |
| Dano base | 556 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Escolta navios que nem sabem de sua presença.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B238 — Dragão Verde da Mata Fechada

**dragao • Conjurador • rara**

**Faixa permitida:** NV70–95. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 5661 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Governa a floresta por meio de segredos.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte.

**Diálogo:** fala o idioma comum.


### B239 — Dragão Azul das Dunas

**dragao • Conjurador • rara**

**Faixa permitida:** NV70–95. **Habitat:** rural, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 5661 |
| Mana inicial | 1300 |
| Defesa física / mágica | 16 / 18 |
| Ataque disponível | Mágico: d20 + 8 |
| Dano base | 719 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Sua chegada é anunciada por um céu sem nuvens.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1078 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B240 — Dragão Prateado

**dragao • Sentinela • rara**

**Faixa permitida:** NV70–95. **Habitat:** montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV70.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 70 / +5 |
| HP | 7326 |
| Mana inicial | 1300 |
| Defesa física / mágica | 19 / 17 |
| Ataque disponível | Físico: d20 + 8 |
| Dano base | 556 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Lutou ao lado de um antigo Rei Mago.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano.

**Diálogo:** fala o idioma comum.


### B241 — Dragão Vermelho Soberano

**dragao • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** montanha, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 6290 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Três reinos já lhe pagaram tributo.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1135 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B242 — Dragão Dourado

**dragao • Sentinela • rara**

**Faixa permitida:** NV85–100. **Habitat:** floresta, agua.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 8140 |
| Mana inicial | 2050 |
| Defesa física / mágica | 20 / 18 |
| Ataque disponível | Físico: d20 + 9 |
| Dano base | 585 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Guarda um juramento mais antigo que Clover.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Postura de guarda: uma ação a cada quatro rodadas; reduz pela metade a perda de HP até o próximo turno próprio, depois das demais reduções. Não acumula nem reflete dano.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Diálogo:** fala o idioma comum.


### B243 — Lich do Grimório Proibido

**morto vivo • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** ruinas, caverna.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 6290 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Escondeu a própria alma entre páginas que ninguém deve abrir.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Derrota:** Manifestação contida: vitória dispersa a manifestação, sem afirmar morte definitiva de demônio.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 20 m; recarga 99 rodadas; limite 1 por encontro. Prepara em uma ação e materializa na seguinte; uma invocação por criatura.

**Diálogo:** fala o idioma comum.


### B244 — Balor, General das Chamas

**demonio intermediario • Brutamontes • rara**

**Faixa permitida:** NV85–100. **Habitat:** ruinas, montanha.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 10638 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 17 |
| Ataque disponível | Físico: d20 + 9 |
| Dano base | 908 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

O chão do submundo queima por onde seu exército passou.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 1362 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Diálogo:** fala o idioma comum.


### B245 — Senhor do Fosso Infernal

**demonio intermediario • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 7863 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 908 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Assina pactos com o fogo e nunca perdeu um processo.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1362 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Sem voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade. Nome e descrição não concedem outros poderes. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.

**Diálogo:** fala o idioma comum.


### B246 — Arauto do Sol

**criatura magica • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 6290 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Última luz que alguns reinos chegaram a ver.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1135 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Sem voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade. Nome e descrição não concedem outros poderes. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.

**Diálogo:** fala o idioma comum.


### B247 — Tarrasca, a Fera do Fim

**besta magica • Brutamontes • rara**

**Faixa permitida:** NV85–100. **Habitat:** ruinas, rural.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 1 / 3 / 3 / 0 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 8510 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 17 |
| Ataque disponível | Físico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 0 |

Dorme sob o continente; os terremotos são seus sonhos.

**Comportamento:** Prioriza o alvo mais próximo; prepara golpe pesado, permitindo reposicionamento. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar investida: gasta uma ação e anuncia o alvo. No próximo turno próprio, golpe físico de 225% com alcance 2 m, sem dano se o alvo sair do alcance. Recarga de quatro rodadas, sem ataque extra.

**Dano preparado no exemplo:** 1135 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Sem voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade. Nome e descrição não concedem outros poderes. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.



### B248 — Dragão Branco Ancião

**dragao • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** montanha, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 6290 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

O inverno de Espadas começa quando ele acorda.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1135 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Sem voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade. Nome e descrição não concedem outros poderes. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.

**Diálogo:** fala o idioma comum.


### B249 — Dragão Negro Ancião

**dragao • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** pantano, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 6290 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Afogou um reino para dormir em silêncio.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.

**Diálogo:** fala o idioma comum.


### B250 — Dragão Verde Ancião

**dragao • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** floresta.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 6290 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Reis o consultaram e nenhum voltou o mesmo.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.

**Limites:** Uma ação por turno. Custo 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 por encontro. Prepara em uma ação; ativa na seguinte, até o próximo turno da fonte. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.

**Diálogo:** fala o idioma comum.


### B251 — Dragão Azul Ancião

**dragao • Conjurador • rara**

**Faixa permitida:** NV85–100. **Habitat:** rural, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 0 / 1 / 1 / 3 / 3 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 6290 |
| Mana inicial | 2050 |
| Defesa física / mágica | 17 / 19 |
| Ataque disponível | Mágico: d20 + 9 |
| Dano base | 757 |
| Alcance / custo | 20 m / 100 mana |
| Movimento por turno | 8 m |
| Av D / Av I | 1 / 2 |

Raios caem onde ele aponta o olhar.

**Comportamento:** Mantém distância quando possível e lança projéteis; aproxima-se se faltar mana. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Preparar descarga: gasta uma ação e anuncia o alvo. No próximo turno próprio, projétil mágico de 225%, alcance 20 m e custo 100 mana. Se faltar alcance ou mana, perde a preparação. Recarga de quatro rodadas.

**Dano preparado no exemplo:** 1135 antes de barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.

**Limites:** Sem voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade. Nome e descrição não concedem outros poderes. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.

**Diálogo:** fala o idioma comum.


### B252 — Dragão Dourado Ancião

**dragao • Sentinela • rara**

**Faixa permitida:** NV85–100. **Habitat:** floresta, ruinas.

**Exemplo calculado, não ficha fixa:** quatro personagens NV85.

| Estatística | Valor no exemplo |
|---|---|
| Atributos F / D / V / P / I / M | 3 / 0 / 3 / 3 / 1 / 3 |
| Nível / treinamento | 85 / +6 |
| HP | 8140 |
| Mana inicial | 2050 |
| Defesa física / mágica | 20 / 18 |
| Ataque disponível | Físico: d20 + 9 |
| Dano base | 585 |
| Alcance / custo | 2 m / sem mana |
| Movimento por turno | 6 m |
| Av D / Av I | 0 / 1 |

Conheceu os elfos e guarda luto por eles.

**Comportamento:** Prioriza o mais próximo; intercala postura de guarda com ataque. Escolhe alvo e ação por alcance e dano esperado.

**Habilidade:** Protetor — guarda de aliado. Protege um aliado, gastando a ação. Resposta: ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.

**Limites:** Uma ação por turno. Custo 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 por encontro. Até o próximo turno do protetor ou primeiro golpe com dano. Selecionado como chefe apenas em masmorras de elite compatíveis.

**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.

**Diálogo:** fala o idioma comum.


## Arquétipos e respostas táticas

Nos encontros com táticas ativadas, os inimigos podem proteger aliados, perseguir alvos isolados, preparar zonas de controle ou dividir HP com uma invocação. A preparação anuncia alvo, posição e resposta possível. Dano ao HP, selo e deslocamento podem interrompê-la.

### protector

**Aviso:** Protege um aliado, gastando a ação.. **Resposta:** ataque outro alvo, consuma a proteção, use dissipação ou derrote o protetor.

**Parâmetros:** 50 mana; alcance 6 m; recarga 3 rodadas; limite 2 usos.

### hunter

**Aviso:** Marca um alvo isolado; perseguirá no próximo turno.. **Resposta:** aproxime-se a até 3 m de um aliado, saia do alcance de movimento + 2 m, cause dano ao HP, desloque, contenha ou sele o perseguidor.

**Parâmetros:** 0 mana; alcance 20 m; recarga 3 rodadas; limite 2 usos.

### controller

**Aviso:** Prepara lentidão de raio 3 m no ponto anunciado.. **Resposta:** saia da área antes de ativar, cause dano ao HP, desloque ou sele a fonte; ativa: /interagir foco N a até 2 m custa uma ação e desfaz.

**Parâmetros:** 100 mana; alcance 10 m; recarga 4 rodadas; limite 2 usos.

### summoner

**Aviso:** Prepara uma invocação com HP retirado do próprio corpo.. **Resposta:** cause dano ao HP, desloque ou sele durante o preparo; depois, ataque a invocação ou derrote seu invocador.

**Parâmetros:** 100 mana; alcance 20 m; recarga 99 rodadas; limite 1 usos.

### boss

**Aviso:** Prepara golpe de 225% com alvo anunciado; alcance físico 2 m ou mágico 20 m.. **Resposta:** saia do alcance, cause dano ao HP, desloque, contenha ou sele; /interagir nucleo N a até 2 m desativa novas preparações, custa uma ação.

**Parâmetros:** 0 mana; alcance 20 m; recarga 3 rodadas; limite 3 usos.

Invocações não criam turno nem recompensas: dividem HP e substituem a ação do invocador. Chefes podem expor um núcleo na segunda fase; /interagir nucleo N a até 2 m consome ação e desativa o objetivo. /interagir foco N remove a zona de controle correspondente. O piloto de zonas conectadas usa oeste, centro e leste e depende de habilitação do encontro.

# Apêndice E — Elenco oficial e serviços

87 personagens por facção e disponibilidade.

Anime até o episódio 170; disponibilidade de mentores em continuidade alternativa da campanha.

Cargos de referência não substituem cargos dos jogadores. Facção e disponibilidade são mostradas separadamente dos serviços.

## Touro Negro

### Asta — BC_ASTA

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Condicionamento físico e coragem sob pressão.

**Local:** Sede do Touro Negro.

**Cursos:** F, V, destruicao. **Missão:** Q01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Yami Sukehiro — BC_YAMI

**Cargo de referência:** Capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Combate próximo e leitura de adversários.

**Local:** Sede do Touro Negro.

**Cursos:** F, I, destruicao, zona, arcano, ki. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Nacht Faust — BC_NACHT

**Cargo de referência:** Vice-capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Infiltração e disciplina contra ameaças demoníacas.

**Local:** Sede do Touro Negro.

**Cursos:** D, I, controle, mobilidade. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Noelle Silva — BC_NOELLE

**Cargo de referência:** Cavaleira Mágica. **Disponibilidade:** disponivel.

**Função na campanha:** Controle de mana e proteção de civis.

**Local:** Sede do Touro Negro.

**Cursos:** P, M, protecao, pele. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Finral Roulacase — BC_FINRAL

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Extração de equipes e rotas de resgate.

**Local:** Sede do Touro Negro.

**Cursos:** D, I, mobilidade. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Magna Swing — BC_MAGNA

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Precisão com recursos limitados.

**Local:** Sede do Touro Negro.

**Cursos:** F, P, destruicao. **Missão:** Q01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Luck Voltia — BC_LUCK

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Velocidade e perseguição controlada.

**Local:** Sede do Touro Negro.

**Cursos:** D, P, mobilidade, destruicao, pele. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Gauche Adlai — BC_GAUCHE

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Ângulos de ataque e cobertura de aliados.

**Local:** Sede do Touro Negro.

**Cursos:** I, P, protecao, destruicao. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Vanessa Enoteca — BC_VANESSA

**Cargo de referência:** Cavaleira Mágica. **Disponibilidade:** disponivel.

**Função na campanha:** Controle fino e prevenção de riscos.

**Local:** Sede do Touro Negro.

**Cursos:** I, M, controle. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Charmy Pappitson — BC_CHARMY

**Cargo de referência:** Cavaleira Mágica. **Disponibilidade:** disponivel.

**Função na campanha:** Logística de expedições e gestão de reservas.

**Local:** Sede do Touro Negro.

**Cursos:** V, M, recuperacao. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Gordon Agrippa — BC_GORDON

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Reconhecimento de maldições e investigação.

**Local:** Sede do Touro Negro.

**Cursos:** I, M, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Grey — BC_GREY

**Cargo de referência:** Cavaleira Mágica. **Disponibilidade:** disponivel.

**Função na campanha:** Adaptação de materiais e apoio de campo.

**Local:** Sede do Touro Negro.

**Cursos:** I, P, protecao. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Zora Ideale — BC_ZORA

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Armadilhas e análise de padrões inimigos.

**Local:** Sede do Touro Negro.

**Cursos:** I, D, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Henry Legolant — BC_HENRY

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Fortificações e organização de abrigos.

**Local:** Sede do Touro Negro.

**Cursos:** V, M, protecao. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Secre Swallowtail (Nero) — BC_SECRE

**Cargo de referência:** Cavaleira Mágica. **Disponibilidade:** disponivel.

**Função na campanha:** Selamento e estudo de artefatos.

**Local:** Sede do Touro Negro.

**Cursos:** I, M, controle, arcano. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Amanhecer Dourado

### William Vangeance — BC_WILLIAM

**Cargo de referência:** Capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Coordenação de equipes e proteção territorial.

**Local:** Sede do Amanhecer Dourado.

**Cursos:** M, P, protecao, pele. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Yuno — BC_YUNO

**Cargo de referência:** Vice-capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Controle atmosférico e combate móvel.

**Local:** Sede do Amanhecer Dourado.

**Cursos:** D, P, mobilidade, zona, espirito. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Langris Vaude — BC_LANGRIS

**Cargo de referência:** Ex-vice-capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Precisão ofensiva e avaliação de alcance.

**Local:** Sede do Amanhecer Dourado.

**Cursos:** P, I, destruicao. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Mimosa Vermillion — BC_MIMOSA

**Cargo de referência:** Cavaleira Mágica. **Disponibilidade:** disponivel.

**Função na campanha:** Triagem e suporte a equipes feridas.

**Local:** Sede do Amanhecer Dourado.

**Cursos:** I, M, recuperacao. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Klaus Lunettes — BC_KLAUS

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Disciplina e fundamentos de defesa.

**Local:** Sede do Amanhecer Dourado.

**Cursos:** V, I, protecao, pele. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Letoile Becquerel — BC_LETOILE

**Cargo de referência:** Cavaleira Mágica. **Disponibilidade:** disponivel.

**Função na campanha:** Orientação e leitura de terreno.

**Local:** Sede do Amanhecer Dourado.

**Cursos:** I, D, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Hamon Caseus — BC_HAMON

**Cargo de referência:** Cavaleiro Mágico — registro histórico. **Disponibilidade:** memorial.

**Função na campanha:** Estudo histórico de precisão e cristais.

**Local:** Sede do Amanhecer Dourado.

**Cursos:** Nenhum curso registrado. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Shiren Tium — BC_SHIREN

**Cargo de referência:** Cavaleiro Mágico — registro histórico. **Disponibilidade:** memorial.

**Função na campanha:** Estudo histórico de defesa territorial.

**Local:** Sede do Amanhecer Dourado.

**Cursos:** Nenhum curso registrado. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Águia Prateada

### Nozel Silva — BC_NOZEL

**Cargo de referência:** Capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Controle preciso e defesa de autoridades.

**Local:** Sede da Águia Prateada.

**Cursos:** P, I, protecao, pele. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Nebra Silva — BC_NEBRA

**Cargo de referência:** Cavaleira Mágica. **Disponibilidade:** disponivel.

**Função na campanha:** Ocultação e reconhecimento.

**Local:** Sede da Águia Prateada.

**Cursos:** I, D, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Solid Silva — BC_SOLID

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Pontaria e disciplina ofensiva.

**Local:** Sede da Águia Prateada.

**Cursos:** P, D, destruicao. **Missão:** Q01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Leões Carmesins

### Fuegoleon Vermillion — BC_FUEGOLEON

**Cargo de referência:** Capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Liderança tática e domínio elemental.

**Local:** Sede dos Leões Carmesins.

**Cursos:** P, V, destruicao, pele, espirito. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Mereoleona Vermillion — BC_MEREOLEONA

**Cargo de referência:** Ex-capitã interina. **Disponibilidade:** disponivel.

**Função na campanha:** Resistência em ambientes de mana e Zona de Mana.

**Local:** Sede dos Leões Carmesins.

**Cursos:** V, P, destruicao, pele, zona. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Leopold Vermillion — BC_LEOPOLD

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Persistência e precisão em exercícios de fogo.

**Local:** Sede dos Leões Carmesins.

**Cursos:** F, P, destruicao, pele. **Missão:** Q01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Randall Luftair — BC_RANDALL

**Cargo de referência:** Vice-capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Coordenação de patrulhas e movimentação.

**Local:** Sede dos Leões Carmesins.

**Cursos:** D, I, mobilidade, pele. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Rosa Azul

### Charlotte Roselei — BC_CHARLOTTE

**Cargo de referência:** Capitã. **Disponibilidade:** disponivel.

**Função na campanha:** Contenção e proteção de rotas.

**Local:** Sede da Rosa Azul.

**Cursos:** I, P, controle, protecao, pele. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Sol Marron — BC_SOL

**Cargo de referência:** Cavaleira Mágica. **Disponibilidade:** disponivel.

**Função na campanha:** Defesa terrestre e escolta.

**Local:** Sede da Rosa Azul.

**Cursos:** F, V, protecao. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Puli Angel — BC_PULI

**Cargo de referência:** Cavaleira Mágica. **Disponibilidade:** disponivel.

**Função na campanha:** Reconhecimento e sinais de patrulha.

**Local:** Sede da Rosa Azul.

**Cursos:** D, I, mobilidade. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Louva-a-Deus

### Jack, o Estripador — BC_JACK

**Cargo de referência:** Capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Adaptação ofensiva e aproximação.

**Local:** Sede do Louva-a-Deus.

**Cursos:** F, D, destruicao, pele. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Sekke Bronzazza — BC_SEKKE

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Patrulha urbana e rotinas de guarda.

**Local:** Sede do Louva-a-Deus.

**Cursos:** V, D, protecao. **Missão:** Q01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### En Ringard — BC_EN

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Reconhecimento e comunicação em campo.

**Local:** Sede do Louva-a-Deus.

**Cursos:** I, M, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Cervo Ciano

### Rill Boismortier — BC_RILL

**Cargo de referência:** Capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Criatividade aplicada a técnicas conhecidas.

**Local:** Sede do Cervo Ciano.

**Cursos:** P, I, controle, destruicao, pele. **Missão:** Q01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Walter — BC_WALTER

**Cargo de referência:** Assistente de Rill; não é capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Preparação de materiais e disciplina de estudo.

**Local:** Sede do Cervo Ciano.

**Cursos:** I, M. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Pavão Coral

### Dorothy Unsworth — BC_DOROTHY

**Cargo de referência:** Capitã. **Disponibilidade:** disponivel.

**Função na campanha:** Simulações táticas e controle de cenário.

**Local:** Sede do Pavão Coral.

**Cursos:** I, M, controle, pele. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Kirsch Vermillion — BC_KIRSCH

**Cargo de referência:** Vice-capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Coordenação, camuflagem e disciplina.

**Local:** Sede do Pavão Coral.

**Cursos:** I, D, controle, pele. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Rick Cornell — BC_RICK

**Cargo de referência:** Cavaleiro Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Comunicação de equipe e reconhecimento.

**Local:** Sede do Pavão Coral.

**Cursos:** I, M, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Orca Púrpura

### Kaiser Granvorka — BC_KAISER

**Cargo de referência:** Capitão. **Disponibilidade:** disponivel.

**Função na campanha:** Barreiras e defesa de posições.

**Local:** Sede da Orca Púrpura.

**Cursos:** V, M, protecao, pele. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Xerx Lugner — BC_XERX

**Cargo de referência:** Vice-capitão de referência. **Disponibilidade:** disponivel.

**Função na campanha:** Avaliação de defesa e contenção.

**Local:** Sede da Orca Púrpura.

**Cursos:** V, P, controle. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Gueldre Poizot — BC_GUELDRE

**Cargo de referência:** Ex-capitão destituído. **Disponibilidade:** restrito.

**Função na campanha:** Dossiês de corrupção; contato restrito.

**Local:** Sede da Orca Púrpura.

**Cursos:** Nenhum curso registrado. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Clover — comando central

### Julius Novachrono — BC_JULIUS

**Cargo de referência:** Rei Mago. **Disponibilidade:** disponivel.

**Função na campanha:** Avaliação de domínio mágico e operações do reino.

**Local:** Clover — comando central.

**Cursos:** I, M, controle, zona, arcano. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Marx Francois — BC_MARX

**Cargo de referência:** Assessor do Rei Mago. **Disponibilidade:** disponivel.

**Função na campanha:** Despacho de contratos e organização de provas.

**Local:** Clover — comando central.

**Cursos:** I. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Owen — BC_OWEN

**Cargo de referência:** Médico dos Cavaleiros Mágicos. **Disponibilidade:** disponivel.

**Função na campanha:** Triagem e formação em recuperação.

**Local:** Clover — comando central.

**Cursos:** I, M, recuperacao. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Clover — Parlamento Mágico

### Damnatio Kira — BC_DAMNATIO

**Cargo de referência:** Presidente do Parlamento Mágico. **Disponibilidade:** disponivel.

**Função na campanha:** Investigação e instrução de processos.

**Local:** Clover — Parlamento Mágico.

**Cursos:** I. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Clover — Coroa

### Augustus Kira Clover XIII — BC_AUGUSTUS

**Cargo de referência:** Rei de Clover. **Disponibilidade:** disponivel.

**Função na campanha:** Audiências e missões de protocolo.

**Local:** Clover — Coroa.

**Cursos:** Nenhum curso registrado. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Hage — igreja

### Irmã Lily — BC_LILY

**Cargo de referência:** Religiosa. **Disponibilidade:** disponivel.

**Função na campanha:** Assistência a moradores e resgate.

**Local:** Hage — igreja.

**Cursos:** M, recuperacao. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Padre Orsi — BC_ORSI

**Cargo de referência:** Responsável pela igreja. **Disponibilidade:** disponivel.

**Função na campanha:** Acolhimento e proteção do abrigo.

**Local:** Hage — igreja.

**Cursos:** V. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Clover — civis

### Rebecca Scarlet — BC_REBECCA

**Cargo de referência:** Civil. **Disponibilidade:** disponivel.

**Função na campanha:** Suprimentos e assistência às famílias.

**Local:** Clover — civis.

**Cursos:** Nenhum curso registrado. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Clover — igreja

### Irmã Theresa — BC_THERESA

**Cargo de referência:** Ex-Cavaleira Mágica; religiosa. **Disponibilidade:** disponivel.

**Função na campanha:** Formação básica e segurança infantil.

**Local:** Clover — igreja.

**Cursos:** I, M, protecao, pele. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Aliados — exilados de Diamond

### Fanzell Kruger — BC_FANZELL

**Cargo de referência:** Ex-instrutor militar de Diamond. **Disponibilidade:** disponivel.

**Função na campanha:** Esgrima e deslocamento disciplinado.

**Local:** Aliados — exilados de Diamond.

**Cursos:** F, D, mobilidade. **Missão:** Q01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Dominante Code — BC_DOMINANTE

**Cargo de referência:** Artesã de ferramentas mágicas. **Disponibilidade:** disponivel.

**Função na campanha:** Inspeção e recuperação de equipamentos.

**Local:** Aliados — exilados de Diamond.

**Cursos:** I. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Mariella — BC_MARIELLA

**Cargo de referência:** Ex-assassina de Diamond. **Disponibilidade:** disponivel.

**Função na campanha:** Reconhecimento discreto e prevenção de emboscadas.

**Local:** Aliados — exilados de Diamond.

**Cursos:** D, I, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Heart

### Loropechika — BC_LOROPECHIKA

**Cargo de referência:** Rainha do Reino Heart. **Disponibilidade:** disponivel.

**Função na campanha:** Coordenação de defesa e estudo de mana natural.

**Local:** Heart.

**Cursos:** I, M, protecao, espirito. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Gadjah — BC_GADJAH

**Cargo de referência:** Guardião Espiritual. **Disponibilidade:** disponivel.

**Função na campanha:** Condicionamento mágico e controle de mana.

**Local:** Heart.

**Cursos:** P, I, destruicao, pele. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Floga — BC_FLOGA

**Cargo de referência:** Guardião Espiritual. **Disponibilidade:** disponivel.

**Função na campanha:** Controle de fogo e treino de resistência.

**Local:** Heart.

**Cursos:** P, V, destruicao, pele. **Missão:** Q01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Potrof — BC_POTROF

**Cargo de referência:** Guardião Espiritual. **Disponibilidade:** disponivel.

**Função na campanha:** Suporte territorial e proteção vegetal.

**Local:** Heart.

**Cursos:** M, I, protecao, pele. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Smurik — BC_SMURIK

**Cargo de referência:** Guardião Espiritual. **Disponibilidade:** disponivel.

**Função na campanha:** Deslocamento e leitura de correntes de ar.

**Local:** Heart.

**Cursos:** D, I, mobilidade, pele. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Sarado — BC_SARADO

**Cargo de referência:** Guardiã Espiritual. **Disponibilidade:** disponivel.

**Função na campanha:** Controle de terreno e coordenação.

**Local:** Heart.

**Cursos:** I, P, controle, pele. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Heart — espíritos

### Undine — BC_UNDINE

**Cargo de referência:** Espírito da Água. **Disponibilidade:** disponivel.

**Função na campanha:** Orientação de portadores de contrato existente.

**Local:** Heart — espíritos.

**Cursos:** espirito. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Espíritos — Vento

### Bell (Sylph) — BC_BELL

**Cargo de referência:** Espírito do Vento. **Disponibilidade:** disponivel.

**Função na campanha:** Orientação de sincronização espiritual.

**Local:** Espíritos — Vento.

**Cursos:** espirito. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Espíritos — Fogo

### Salamander — BC_SALAMANDER

**Cargo de referência:** Espírito do Fogo. **Disponibilidade:** disponivel.

**Função na campanha:** Referência de domínio elemental.

**Local:** Espíritos — Fogo.

**Cursos:** espirito. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Aliados — vínculo com Asta

### Liebe — BC_LIEBE

**Cargo de referência:** Demônio aliado de Asta. **Disponibilidade:** restrito.

**Função na campanha:** Estudo dos limites da antimagia; sem concessão automática.

**Local:** Aliados — vínculo com Asta.

**Cursos:** Nenhum curso registrado. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Floresta das Bruxas

### Rainha das Bruxas — BC_WITCH_QUEEN

**Cargo de referência:** Soberana das bruxas. **Disponibilidade:** disponivel.

**Função na campanha:** Investigação de maldições e medicina de campo.

**Local:** Floresta das Bruxas.

**Cursos:** I, M, recuperacao. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Templo Subaquático

### Kahono — BC_KAHONO

**Cargo de referência:** Sacerdotisa. **Disponibilidade:** disponivel.

**Função na campanha:** Coordenação por voz e suporte de equipe.

**Local:** Templo Subaquático.

**Cursos:** M, I, recuperacao. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Kiato — BC_KIATO

**Cargo de referência:** Sacerdote. **Disponibilidade:** disponivel.

**Função na campanha:** Equilíbrio corporal e movimentação.

**Local:** Templo Subaquático.

**Cursos:** D, F, mobilidade. **Missão:** Q01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Gifso — BC_GIFSO

**Cargo de referência:** Sumo sacerdote. **Disponibilidade:** disponivel.

**Função na campanha:** Organização de provas e proteção do templo.

**Local:** Templo Subaquático.

**Cursos:** I. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Diamond

### Mars — BC_MARS

**Cargo de referência:** Guerreiro de Diamond. **Disponibilidade:** disponivel.

**Função na campanha:** Resistência e proteção de companheiros.

**Local:** Diamond.

**Cursos:** V, P, protecao. **Missão:** O01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Ladros — BC_LADROS

**Cargo de referência:** Guerreiro de Diamond. **Disponibilidade:** disponivel.

**Função na campanha:** Gestão de reservas e pressão ofensiva.

**Local:** Diamond.

**Cursos:** M, P, destruicao. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Lotus Whomalt — BC_LOTUS

**Cargo de referência:** Comandante militar. **Disponibilidade:** disponivel.

**Função na campanha:** Retirada tática e reconhecimento.

**Local:** Diamond.

**Cursos:** D, I, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Diamond — aliados

### Fana (humana) — BC_FANA_HUMANA

**Cargo de referência:** Maga de Diamond. **Disponibilidade:** disponivel.

**Função na campanha:** Recuperação e reconstrução após conflitos.

**Local:** Diamond — aliados.

**Cursos:** M, P, recuperacao. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Elfos — aliados

### Patry — BC_PATRY

**Cargo de referência:** Líder dos remanescentes élficos. **Disponibilidade:** disponivel.

**Função na campanha:** Memória do conflito e investigação.

**Local:** Elfos — aliados.

**Cursos:** I, P, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Rhya — BC_RHYA

**Cargo de referência:** Membro do Terceiro Olho. **Disponibilidade:** disponivel.

**Função na campanha:** Análise de técnicas; não copia poderes para jogadores.

**Local:** Elfos — aliados.

**Cursos:** I, M, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Vetto — BC_VETTO

**Cargo de referência:** Membro do Terceiro Olho. **Disponibilidade:** disponivel.

**Função na campanha:** Resistência e disciplina em combate próximo.

**Local:** Elfos — aliados.

**Cursos:** F, V, destruicao. **Missão:** Q02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Fana (elfa) — BC_FANA_ELFA

**Cargo de referência:** Membro do Terceiro Olho. **Disponibilidade:** disponivel.

**Função na campanha:** Controle de pressão mágica.

**Local:** Elfos — aliados.

**Cursos:** P, M, destruicao. **Missão:** Q01.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Elfos — memória histórica

### Licht — BC_LICHT

**Cargo de referência:** Líder élfico — registro histórico. **Disponibilidade:** memorial.

**Função na campanha:** Arquivo histórico sobre cooperação e grimórios.

**Local:** Elfos — memória histórica.

**Cursos:** Nenhum curso registrado. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Clover — memória histórica

### Lumiere Silvamillion Clover — BC_LUMIERE

**Cargo de referência:** Primeiro Rei Mago — registro histórico. **Disponibilidade:** memorial.

**Função na campanha:** Arquivo histórico de ferramentas e proteção do reino.

**Local:** Clover — memória histórica.

**Cursos:** Nenhum curso registrado. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Clover — colaboradores supervisionados

### Sally — BC_SALLY

**Cargo de referência:** Pesquisadora; ex-Olho do Sol da Meia-Noite. **Disponibilidade:** disponivel.

**Função na campanha:** Pesquisa supervisionada e recuperação de amostras.

**Local:** Clover — colaboradores supervisionados.

**Cursos:** I, controle. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Rades Spirito — BC_RADES

**Cargo de referência:** Ex-Olho do Sol da Meia-Noite. **Disponibilidade:** disponivel.

**Função na campanha:** Investigação de ameaças e vestígios mágicos.

**Local:** Clover — colaboradores supervisionados.

**Cursos:** I. **Missão:** O02.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Valtos — BC_VALTOS

**Cargo de referência:** Ex-Olho do Sol da Meia-Noite. **Disponibilidade:** disponivel.

**Função na campanha:** Rotas de transporte e extração.

**Local:** Clover — colaboradores supervisionados.

**Cursos:** D, I, mobilidade. **Missão:** O03.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Spade — Tríade Negra

### Dante Zogratis — BC_DANTE

**Cargo de referência:** Líder da Tríade Negra. **Disponibilidade:** restrito.

**Função na campanha:** Antagonista de arcos; sem mentoria pública.

**Local:** Spade — Tríade Negra.

**Cursos:** Nenhum curso registrado. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Vanica Zogratis — BC_VANICA

**Cargo de referência:** Membro da Tríade Negra. **Disponibilidade:** restrito.

**Função na campanha:** Antagonista de investigação de maldições.

**Local:** Spade — Tríade Negra.

**Cursos:** Nenhum curso registrado. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

### Zenon Zogratis — BC_ZENON

**Cargo de referência:** Membro da Tríade Negra. **Disponibilidade:** restrito.

**Função na campanha:** Antagonista de defesa e resgate.

**Local:** Spade — Tríade Negra.

**Cursos:** Nenhum curso registrado. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

## Demônios — memória histórica

### Zagred — BC_ZAGRED

**Cargo de referência:** Demônio — registro histórico. **Disponibilidade:** memorial.

**Função na campanha:** Dossiê de ameaça; sem contrato automático.

**Local:** Demônios — memória histórica.

**Cursos:** Nenhum curso registrado. **Missão:** Nenhuma missão registrada.

Funções, disponibilidade e serviços são adaptações da campanha; cargo de referência não ocupa cargo de jogador.

# Apêndice F — Todos os comandos por canal

A lista completa do /menu, por assunto.

Tudo o que você encontra em `/menu` → **Todos os comandos**, na mesma ordem. O menu pergunta um campo por vez o que aparece entre chaves; quem preferir digitar substitui a chave pelo valor.

## 🍀 Fichas e Esquadrões

**Minha ficha**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Registrar história: `/historia {historia}`
- Informar sexo do personagem: `/sexo {sexo}`
- Redistribuir atributos iniciais: `/redistribuir {atributo1} {atributo2} {atributo3}`
- Histórico de alterações: `/historico`
- Meu alinhamento: `/alinhamento`
- Descansar: `/descansar`
- Inventário: `/inventario`
- Equipamentos: `/equipamentos`
- Equipar item: `/equipar {equipavel}`
- Desequipar item: `/desequipar {espaco}`
- Ver traje e defesas: `/traje`
- Escolher traje: `/traje {traje}`
- Abrir baú de premiação: `/abrir-bau {bau}`
- Minhas caixas de Natal: `/caixas`
- Abrir caixa de Natal: `/abrir-caixa`

**Criação e regras da ficha**

- Criar personagem: `/criar`
- Atributos: `/atributos`
- Magias disponíveis: `/elementos`
- Modelos de ficha: `/modelos`
- Tipos de ataque: `/ataques`
- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`
- Bestiário: `/bestiario`
- Ficha de uma criatura: `/criatura {criatura}`

**Treinos e mentores**

- Treino em andamento: `/treino`
- Treinar atributo: `/treinar {atributo} {treino}`
- Treinar com mentor: `/treinar-com {npc} {curso} | {treino}`
- Aprender técnica com mentor: `/aprender-com {npc} {aprendivel}`
- Mentores oficiais: `/npcs-oficiais`
- Mentores por esquadrão: `/npcs-oficiais {esquadrao}`
- Cursos de um mentor: `/formacao {npc}`
- Missão de um mentor: `/missao-npc {npc}`
- Treinar Pele ou Zona de Mana: `/controle treinar {controle} | {treino}`
- Treinar Ki ou Zetten: `/ki treinar {ki} | {treino}`
- Aprender Ki ou Zetten: `/ki aprender {ki}`

**Magia e especialização**

- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Magias combinadas: `/combinacoes`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Escolas de especialização: `/especializacoes`
- Escolher especialização: `/especializar {especializacao}`
- Técnicas para aprender: `/aprender`
- Aprender técnica: `/aprender {aprendivel}`
- Rever técnica de marco antigo: `/rever-tecnica {marco} {revisao}`
- Aprimorar feitiço: `/aprimorar`
- Trilha de Antimagia: `/antimagia`

**Carreira e esquadrão**

- Minha carreira: `/carreira`
- Requisitos de promoção: `/promover`
- Salário: `/salario`
- Meu esquadrão: `/esquadrao`
- Lista de esquadrões: `/esquadroes`
- Pedir ingresso em esquadrão: `/esquadrao {esquadrao}`
- Ranking dos esquadrões: `/ranking`
- Ordens vigentes: `/ordens`
- Publicar uma ordem: `/ordem {ordem}`
- Tesouro do Reino: `/tesouro`
- Minha carteira: `/gastos`

**Despertar e Selo Arcano**

- Meus despertares: `/despertar`
- Próxima missão de despertar: `/despertar missao`
- Resumo do arco pessoal: `/arco-pessoal`
- Escolher bônus do despertar: `/despertar {bonus}`
- Treino arcano: `/treino-arcano {treino}`

**Espíritos**

- Meu espírito: `/espirito`
- Técnicas espirituais: `/tecnicas-espirituais`
- Mentoria de Dríade: `/mentoria`
- Treino espiritual: `/treino-espiritual {treino}`

**Pactos demoníacos**

- Entidades e escalões: `/demonios`
- Detalhes de uma entidade: `/demonio {demonio}`
- Minhas relíquias: `/reliquias`
- Meu pacto: `/pacto`
- Meus estudos proibidos: `/estudo-proibido`
- Preparar ritual: `/preparar-ritual {demonio}`
- Aceitar proposta de pacto: `/aceitar-pacto {termos}`
- Recusar proposta de pacto: `/recusar-pacto`
- Treino demoníaco: `/treino-demonio {treino}`
- Evoluir o pacto: `/evoluir-pacto`
- Romper o pacto: `/romper-pacto confirmar`

**Profissões e materiais**

- Minha profissão: `/profissao`
- Conhecer as profissões: `/profissoes`
- Escolher profissão: `/profissao {profissao}`
- Trocar de profissão: `/trocar-profissao {profissao} confirmar`
- Escolher ramo: `/ramo-profissao {ramo}`
- Coletar materiais: `/coletar {coleta}`
- Fabricar receita: `/fabricar {receita}`
- Iniciar um trabalho: `/trabalhar {trabalho}`
- Recolher trabalho pronto: `/recolher`
- Cancelar trabalho: `/cancelar-trabalho confirmar`
- Recolher materiais guardados: `/recolher-materiais`
- Receitas: `/receitas`
- Locais de coleta: `/locais-coleta`
- Lista de materiais: `/materiais`

**Eventos**

- Calendário de eventos: `/eventos`
- Detalhes de um evento: `/evento {evento}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## 📜 Páginas do Grimório

**Meu grimório**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Magias combinadas: `/combinacoes`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Nomear técnica: `/batizar {tecnica} | {nome}`

**Aprender técnicas**

- Escolas de especialização: `/especializacoes`
- Escolher especialização: `/especializar {especializacao}`
- Técnicas para aprender: `/aprender`
- Aprender técnica: `/aprender {aprendivel}`
- Rever técnica de marco antigo: `/rever-tecnica {marco} {revisao}`

**Treinos e mentores**

- Treinar com mentor: `/treinar-com {npc} {curso} | {treino}`
- Aprender técnica com mentor: `/aprender-com {npc} {aprendivel}`
- Mentores oficiais: `/npcs-oficiais`
- Mentores por esquadrão: `/npcs-oficiais {esquadrao}`
- Cursos de um mentor: `/formacao {npc}`
- Missão de um mentor: `/missao-npc {npc}`
- Treinar Pele ou Zona de Mana: `/controle treinar {controle} | {treino}`
- Treinar Ki ou Zetten: `/ki treinar {ki} | {treino}`
- Aprender Ki ou Zetten: `/ki aprender {ki}`

**Espíritos**

- Meu espírito: `/espirito`
- Técnicas espirituais: `/tecnicas-espirituais`
- Mentoria de Dríade: `/mentoria`

**Pactos demoníacos**

- Entidades e escalões: `/demonios`
- Detalhes de uma entidade: `/demonio {demonio}`
- Minhas relíquias: `/reliquias`
- Meu pacto: `/pacto`
- Meus estudos proibidos: `/estudo-proibido`
- Preparar ritual: `/preparar-ritual {demonio}`
- Aceitar proposta de pacto: `/aceitar-pacto {termos}`
- Recusar proposta de pacto: `/recusar-pacto`
- Treino demoníaco: `/treino-demonio {treino}`
- Evoluir o pacto: `/evoluir-pacto`
- Romper o pacto: `/romper-pacto confirmar`

**Condições e criaturas**

- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`
- Ficha de uma criatura: `/criatura {criatura}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## ⚔️ Aventuras e Quests

**Quests e expedições**

- Quests para mim: `/quests`
- Mais quests: `/quests proxima`
- Quests diárias: `/quests diarias`
- Todas as quests: `/quests todas`
- Quests bloqueadas: `/quests bloqueadas`
- Histórico de quests: `/quests historico`
- Detalhes de uma quest: `/quest {quest}`
- Selecionar quest: `/selecionar {quest}`
- Fila de expedições: `/fila`
- Entrar numa expedição: `/entrar {expedicao}`
- Entrar na formação tradicional: `/entrar`
- Sair da formação: `/sair`
- Cancelar expedição: `/cancelar-expedicao {expedicao}`
- Risco da formação: `/risco`
- Ranking dos esquadrões: `/ranking`
- Lista de esquadrões: `/esquadroes`

**Eventos e caixas**

- Calendário de eventos: `/eventos`
- Detalhes de um evento: `/evento {evento}`
- Inscrever-me num evento: `/inscrever-evento {evento}`
- Entrar na fila de atividade: `/participar-evento {evento} {atividade}`
- Sair de um evento: `/sair-evento {evento}`
- Minhas caixas de Natal: `/caixas`
- Abrir caixa de Natal: `/abrir-caixa`

**Cena, mapa e sessão**

- Situação do encontro: `/status`
- Falar ou narrar na cena: `/cena {cena}`
- Ameaças especiais: `/ameacas`
- Zonas do mapa: `/zonas`
- Terreno da cena: `/mapa`
- Desativar núcleo do chefe: `/interagir nucleo {alvo}`
- Desfazer foco de controle: `/interagir foco {alvo}`
- Risco da formação: `/risco`
- Memória pública: `/memoria`
- Registrar rumor: `/rumor {registro}`
- Confirmar ação sugerida: `/confirmar`
- Cancelar ação sugerida: `/cancelar`
- Situação e política da sessão: `/sessao`
- Resumo da sessão: `/sessao resumo`
- Pausar a sessão: `/sessao pausar`
- Retomar a sessão: `/retomar`
- Aceitar política proposta: `/sessao aceitar {proposta}`
- Recusar política proposta: `/sessao recusar {proposta}`

**NPCs e mentores**

- NPCs conhecidos aqui: `/npcs`
- Detalhes de um NPC: `/npc {npccena}`
- Conversar com um NPC: `/dialogar {npccena}`
- Fazer uma promessa: `/prometer {npccena} | {compromisso}`
- Mentores oficiais: `/npcs-oficiais`
- Mentores por esquadrão: `/npcs-oficiais {esquadrao}`
- Cursos de um mentor: `/formacao {npc}`
- Missão de um mentor: `/missao-npc {npc}`

**Meu personagem**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Inventário: `/inventario`
- Equipamentos: `/equipamentos`
- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Magias combinadas: `/combinacoes`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Tipos de ataque: `/ataques`
- Trilha de Antimagia: `/antimagia`
- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`
- Bestiário: `/bestiario`
- Ficha de uma criatura: `/criatura {criatura}`

**Pactos demoníacos**

- Entidades e escalões: `/demonios`
- Detalhes de uma entidade: `/demonio {demonio}`
- Minhas relíquias: `/reliquias`
- Meu pacto: `/pacto`
- Meus estudos proibidos: `/estudo-proibido`
- Preparar ritual: `/preparar-ritual {demonio}`
- Aceitar proposta de pacto: `/aceitar-pacto {termos}`
- Recusar proposta de pacto: `/recusar-pacto`
- Treino demoníaco: `/treino-demonio {treino}`
- Evoluir o pacto: `/evoluir-pacto`
- Romper o pacto: `/romper-pacto confirmar`
- Invocar entidade no ritual: `/ritual-amarracao {demonio}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## 🗝️ Portões da Masmorra

**Portal e expedição**

- Situação do portal: `/masmorra`
- Entrar no portal aberto: `/start`
- Risco da formação: `/risco`
- Descansar entre salas: `/descansar`

**Cena, mapa e sessão**

- Situação do encontro: `/status`
- Falar ou narrar na cena: `/cena {cena}`
- Ameaças especiais: `/ameacas`
- Zonas do mapa: `/zonas`
- Terreno da cena: `/mapa`
- Desativar núcleo do chefe: `/interagir nucleo {alvo}`
- Desfazer foco de controle: `/interagir foco {alvo}`
- Risco da formação: `/risco`
- Memória pública: `/memoria`
- Registrar rumor: `/rumor {registro}`
- Confirmar ação sugerida: `/confirmar`
- Cancelar ação sugerida: `/cancelar`
- Situação e política da sessão: `/sessao`
- Resumo da sessão: `/sessao resumo`
- Pausar a sessão: `/sessao pausar`
- Retomar a sessão: `/retomar`
- Aceitar política proposta: `/sessao aceitar {proposta}`
- Recusar política proposta: `/sessao recusar {proposta}`

**NPCs e mentores**

- NPCs conhecidos aqui: `/npcs`
- Detalhes de um NPC: `/npc {npccena}`
- Conversar com um NPC: `/dialogar {npccena}`
- Fazer uma promessa: `/prometer {npccena} | {compromisso}`
- Mentores oficiais: `/npcs-oficiais`
- Mentores por esquadrão: `/npcs-oficiais {esquadrao}`
- Cursos de um mentor: `/formacao {npc}`
- Missão de um mentor: `/missao-npc {npc}`

**Meu personagem**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Inventário: `/inventario`
- Equipamentos: `/equipamentos`
- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Magias combinadas: `/combinacoes`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Tipos de ataque: `/ataques`
- Entidades e escalões: `/demonios`
- Detalhes de uma entidade: `/demonio {demonio}`
- Minhas relíquias: `/reliquias`
- Meu pacto: `/pacto`
- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`
- Bestiário: `/bestiario`
- Ficha de uma criatura: `/criatura {criatura}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## 🛒 Mercado do Reino

**Loja e catálogo**

- Loja do Reino: `/loja`
- Arsenal de armas: `/arsenal`
- Catálogo de itens: `/catalogo-itens`
- Detalhes de um item: `/item {item}`
- Comprar item: `/comprar {comprar} {quantidade}`
- Vender item à loja: `/vender {vender} {quantidade}`

**Trocas e presentes**

- Propostas de troca: `/trocas`
- Trocar item por ouro: `/trocar {outro} | {negociavel} {quantidade} | ouro {ouro}`
- Trocar item por item: `/trocar {outro} | {negociavel} {quantidade} | {pedido} {quantidade2}`
- Presentear com item: `/presentear {outro} | {negociavel} {quantidade}`
- Enviar ouro: `/enviar-ouro {outro} | {ouro}`
- Aceitar proposta: `/aceitar-troca {trocarecebida}`
- Recusar proposta: `/recusar-troca {trocarecebida}`
- Cancelar minha proposta: `/cancelar-troca {trocaenviada}`

**Profissões e materiais**

- Minha profissão: `/profissao`
- Conhecer as profissões: `/profissoes`
- Escolher profissão: `/profissao {profissao}`
- Trocar de profissão: `/trocar-profissao {profissao} confirmar`
- Escolher ramo: `/ramo-profissao {ramo}`
- Coletar materiais: `/coletar {coleta}`
- Fabricar receita: `/fabricar {receita}`
- Iniciar um trabalho: `/trabalhar {trabalho}`
- Recolher trabalho pronto: `/recolher`
- Cancelar trabalho: `/cancelar-trabalho confirmar`
- Recolher materiais guardados: `/recolher-materiais`
- Receitas: `/receitas`
- Locais de coleta: `/locais-coleta`
- Lista de materiais: `/materiais`

**Minha mochila**

- Inventário: `/inventario`
- Equipamentos: `/equipamentos`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Abrir baú de premiação: `/abrir-bau {bau}`
- Tesouro do Reino: `/tesouro`
- Minha carteira: `/gastos`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## ⛪ Igreja

**Relações e casamento**

- Minhas relações: `/relacao`
- Relação com alguém: `/relacao {outro}`
- Meu casamento: `/casamento`
- Pedir em casamento: `/casar {outro} | {alianca}`
- Aceitar pedido: `/aceitar-casamento {pedidorecebido}`
- Recusar pedido: `/recusar-casamento {pedidorecebido}`
- Cancelar meu pedido: `/cancelar-casamento`

**Meu personagem**

- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## ⚔️ Arena de Duelos

**Duelos e ranking**

- Como funciona a Arena: `/arena`
- Ranking: `/rank-arena`
- Outra página do ranking: `/rank-arena {pagina}`
- Meu desempenho: `/arena-perfil`
- Histórico de duelos: `/duelos`
- Detalhes de um duelo: `/duelo {duelo}`
- Desafiar jogador: `/desafiar {outro}`
- Aceitar desafio: `/aceitar-duelo {desafiorecebido}`
- Recusar desafio: `/recusar-duelo {desafiorecebido}`
- Cancelar meu desafio: `/cancelar-duelo {desafioenviado}`

**Duelo em andamento**

- Situação do duelo: `/status`
- Falar ou narrar na cena: `/cena {cena}`
- Desistir do duelo: `/desistir-duelo`
- Situação e política da sessão: `/sessao`
- Resumo da sessão: `/sessao resumo`
- Pausar a sessão: `/sessao pausar`
- Retomar a sessão: `/retomar`
- Aceitar política proposta: `/sessao aceitar {proposta}`
- Recusar política proposta: `/sessao recusar {proposta}`

**Meu personagem**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Inventário: `/inventario`
- Equipamentos: `/equipamentos`
- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Magias combinadas: `/combinacoes`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Entidades e escalões: `/demonios`
- Detalhes de uma entidade: `/demonio {demonio}`
- Minhas relíquias: `/reliquias`
- Meu pacto: `/pacto`
- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## ✨ Clover - Despertar

**Meu despertar**

- Etapas e requisitos: `/despertar`
- Próxima missão: `/despertar missao`
- Resumo do arco pessoal: `/arco-pessoal`
- Iniciar despertar: `/iniciar-despertar`
- Escolher bônus da etapa: `/despertar {bonus}`

**Batalha em andamento**

- Situação da batalha: `/status`
- Avançar à próxima fase: `/avancar`
- Falar ou narrar na cena: `/cena {cena}`
- Encerrar a vez: `/fim`
- Poupar o rival: `/despertar poupar`
- Finalizar o rival: `/despertar finalizar`
- Ameaças especiais: `/ameacas`
- Zonas do mapa: `/zonas`
- Terreno da cena: `/mapa`
- Desativar núcleo do chefe: `/interagir nucleo {alvo}`
- Desfazer foco de controle: `/interagir foco {alvo}`
- Risco da batalha: `/risco`
- Memória pública: `/memoria`
- Situação e política da sessão: `/sessao`
- Resumo da sessão: `/sessao resumo`
- Pausar a sessão: `/sessao pausar`
- Retomar a sessão: `/retomar`
- Aceitar política proposta: `/sessao aceitar {proposta}`
- Recusar política proposta: `/sessao recusar {proposta}`

**Meu personagem**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Tipos de ataque: `/ataques`
- Meu pacto: `/pacto`
- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## 🏦 Clover - Banco

**Conta**

- Saldo: `/saldo-banco`
- Extrato: `/extrato-banco`
- Depositar ouro: `/depositar {ouro}`
- Sacar ouro: `/sacar {ouro}`
- Ajuda do Banco: `/ajuda`

**Mega da Virada**

- Edição e prêmio: `/mega`
- Comprar bilhetes: `/comprar-bilhete {bilhetes}`
- Meus bilhetes: `/meus-bilhetes`
