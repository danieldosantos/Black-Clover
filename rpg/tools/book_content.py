"""Organização editorial do Livro do Jogador. Números vêm do catálogo executável."""
import json
from manual_bestiary import references, creature_sheet
from pathlib import Path

def table(headers, rows):
    return '\n'.join(['| '+' | '.join(headers)+' |','|'+'|'.join('---' for _ in headers)+'|']+['| '+' | '.join(map(str,row))+' |' for row in rows])

def chapters(cat):
    C=[]
    def index(title): return next(i for i,c in enumerate(C) if c[0]==title)
    def add(title,subtitle,text): C.append((title,subtitle,text.strip()))
    add('Bem-vindo a Clover','Seu primeiro passo entre os Cavaleiros Mágicos.',r'''
## Uma campanha pelo WhatsApp
Você cria um personagem, recebe seu grimório e participa de missões com outros jogadores. O mestre apresenta as cenas e os resultados; os comandos confirmam ações, gastos e escolhas. A mesma ficha acompanha você por todos os grupos.

Este livro descreve a campanha implementada, com suas adaptações numéricas. Nomes de técnicas e equipamentos orientam a fantasia, mas seus efeitos são os que as regras definem. Uma descrição criativa não concede dano, alcance ou poderes adicionais.

## Como usar este livro
Comece pela criação, no capítulo 2. Conheça seu grimório no capítulo 3 e aprenda a administrar ouro e equipamentos no capítulo 4. Os capítulos Testes e defesas e Combate explicam as jogadas. Depois, explore aventuras, masmorras, consequências e progressão.

Comandos aparecem junto da regra que executam. No fim, há um guia dos nove grupos, glossário e referência rápida. O apêndice administrativo separa as ferramentas do organizador das escolhas do jogador.

> **Três trilhas diferentes.** Nível mede experiência; patente mede carreira e mérito; estágio mágico mede avaliação de domínio. Arcano é um reconhecimento independente. Subir em uma trilha não avança automaticamente nas outras.

## Sua primeira sessão
1. No grupo de fichas, crie o personagem e confira o resultado.
2. Registre sua história e escolha a especialização; depois consulte e batize as três técnicas iniciais.
3. Solicite ingresso em um esquadrão e aguarde aprovação.
4. Prepare equipamentos fora de encontros, se possuir algum.
5. No grupo de aventuras, use `/selecionar ID` e depois `/iniciar` quando sua expedição chegar ao início da fila.
6. Consulte `/status`, respeite sua vez, declare a ação e encerre com `/fim`.

## Onde consultar e como continuar
`/ajuda` apresenta os comandos do grupo atual; `/passos` considera a preparação, pedido de esquadrão, formação, inscrição ou encontro já em andamento; `/canais` mostra os destinos. `/regras` resume as regras atuais da campanha. No combate, `/grimorio` e `/tecnica ID` podem ser consultados no próprio grupo. Equipar e desequipar é em Fichas; comprar e vender é no Mercado. `/salario` é consultado em Fichas.

Envie um comando por mensagem. `/fim` vem sozinho; falas usam `/cena`. `/start` confirma participação apenas em portal de Masmorras aberto. Para quests: `/entrar`, depois início pelo administrador com `/iniciar-quest ID`. Bloqueios de treino e internação continuam valendo para consultas e orientações conforme suas regras.

## O que você escolhe
Você escolhe nome, três atributos iniciais, história e decisões durante a aventura. Pode escolher uma das dezoito magias elementais ou deixar o atributo mágico ser sorteado entre as outras opções. As folhas do grimório são sempre sorteadas.

Você não escolhe o resultado dos dados, o HP dos inimigos, recompensas não previstas ou efeitos livres para uma técnica. A narração acompanha as consequências confirmadas.

## Continuidade da campanha
Resultados e recursos ficam registrados. Consultar a ficha não refaz sorteios, não restaura mana e não reinicia sua ação. Mensagens duplicadas não deveriam conceder duas recompensas ou cobrar a mesma ação duas vezes.

Encontros já iniciados preservam a versão de regras com que começaram. Se um comando novo estiver indisponível em uma luta antiga, ele passa a valer no próximo encontro; não é necessário recriar a ficha.
''')
    add('Criando seu cavaleiro','Nome, atributos e a cerimônia do grimório.',r'''
## 1. Informe nome e sexo
Use seu próprio WhatsApp no grupo **Fichas e Esquadrões**. A identidade reconhecida pelo sistema vincula o personagem à sua conta. Não crie fichas para outros participantes usando seu número.

O nome aceita de 2 a 60 caracteres. Cada identidade mantém um personagem; repetir o comando não troca a ficha nem refaz o sorteio.

O sexo é obrigatório: informe **masculino** ou **feminino** depois do nome, separado por barras verticais. Não altera atributos ou sorteios. Exemplo feminino: `/criar Yuna | feminino | Água | P I M`. Sem magia escolhida: `/criar Yuna | feminino | P I M`.

Fichas antigas usam `/sexo masculino` ou `/sexo feminino` uma única vez no grupo de fichas, fora de encontros e inscrições, sem perder progresso ou refazer sorteios.

## 2. Distribua os atributos
Escolha três atributos diferentes. Cada escolhido começa em 1; os demais começam em 0. Todos podem chegar ao máximo de 5 por treinamento.

'''+table(['Atributo','O que influencia'],[
('F — Força','Acerto e dano físico.'),('D — Destreza','Defesa física conforme o traje, iniciativa, movimento e Av físico.'),('V — Vigor','+10% de HP máximo por ponto e resistências; não aumenta a defesa.'),('P — Poder','Acerto e dano mágico; potência das proteções.'),('I — Inteligência','Defesa mágica conforme o traje, desempate da iniciativa e Av mágico.'),('M — Mana','Aumenta a reserva máxima de mana.')])+r'''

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

As elementais disponíveis para escolha são: '''+', '.join(cat['CHOOSEABLE_ELEMENTS'])+r'''. O formato sem magia exclui essas dezoito opções do sorteio e usa as outras 72 do catálogo.

A base temática combina 90 atributos, 12 manifestações e 10 estilos: **10.800 combinações**, das quais 8.640 participam do sorteio sem escolha elemental. Não são 10.800 efeitos diferentes ou atributos oficiais. Manifestação e estilo mudam a aparência, não as regras do combate.

## 4. Receba o grimório
'''+table(['Folhas','Chance'],[('3 folhas','97,99%'),('4 folhas','2%'),('5 folhas','0,01%')])+r'''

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
'''+table(['Estilo','Escolha','Ponto forte'],[('Físico','F D V','Golpe físico, mobilidade e redução de dano.'),('Mágico','P I M','Acerto mágico, defesa mágica e mana.'),('Híbrido','D P I','Duas defesas e acerto mágico.')])+r'''

Não são classes obrigatórias. Um personagem P I M começa com 950 mana; F D V e D P I começam com 850. Escolha considerando também as reações e o estilo de seus aliados.

## História e uma correção inicial
Use `/historia` seguido de 20 a 1.500 caracteres. A história inspira a narração, sem conceder poderes por texto.

`/redistribuir P I M` permite uma alteração inicial se você ainda estiver no nível 1, sem vitórias, treinos ou XP de atributo, com os três pontos iniciais intactos, HP e mana completos e fora de encontro. Preserva nome, magia, grimório e progresso restante. Só pode ser usada uma vez.

## Exemplo de ficha inicial
Akira escolhe Fogo e P I M. Sem equipamento, começa com Força 0, Destreza 0, Vigor 0, Poder 1, Inteligência 1 e Mana 1. O treinamento de nível 1 é +2.

Seu HP é 750 e a mana é 950. O ataque físico soma +2; o mágico, +3. Com o traje médio, defesa física 12 e mágica 11. O golpe comum causa 150 físico ou 300 mágico antes das reduções; os básicos causam 75 e 150.

Ao escolher Destruição, Akira recebe G01 Pulso (25 mana), G02 Rajada de Pressão (100) e G12 Impacto Concentrado (125). O Impacto causa 375 de dano bruto nesse exemplo e tem recarga de duas rodadas. Ele não recebe cura nem Escudo por essa escolha; outras especializações têm repertórios próprios.

O exemplo não promete uma quantidade de folhas: o resultado da cerimônia permanece aleatório. Folhas raras não mudam os atributos nem os máximos iniciais; suas vantagens de custo e potência são aplicadas às técnicas conforme o capítulo de grimórios raros. Equipamentos e avanços posteriores podem modificar a ficha conforme as regras.
''')
    add('Magia e grimórios','Escolha uma identidade, desenvolva seu repertório.',r'''
## Elemento e especialização
O elemento determina a aparência da magia; a especialização determina suas técnicas. Nem todo mago cura ou recebe os mesmos ataques. Técnicas, especializações e números são adaptações da campanha.

Após criar a ficha, em Fichas ou Páginas do Grimório:

```text
/especializacoes
/especializar destruicao
/grimorio
```

'''+table(['Especialização','Três técnicas iniciais'],[(x['name'],', '.join(x['initial'])) for x in cat['MAGIC_SPECIALIZATIONS']])+r'''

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

{{SPECIALIZATION_CARDS}}

## Transição das fichas antigas
Fora de encontro e inscrição, uma ficha antiga passa a pedir /especializar, preservando nível, recursos, ouro, magia, folhas, atributos, inventário e espírito. Escolhas dos marcos alcançados ficam disponíveis. Nomes antigos são arquivados e os compatíveis podem ser reaproveitados; as técnicas seguem os novos efeitos e custos.

Encontros/inscrições já ativos preservam o repertório legado até terminar. A tabela abaixo identifica os IDs anteriores; não é uma lista de desbloqueios atuais:

'''+table(['ID legado','Movimento anterior'],[(t['id'],t['name']) for t in cat['TECHNIQUES']])+r'''
''')
    

    add('Ki: percepção e Zetten','Regras de aprendizado e combate da campanha.','# Ki e Zetten — regra da campanha\n\nKi básico exige NV20. Zetten exige NV60 e Ki aprendido. Cada disciplina exige três treinos em dias distintos, validação administrativa e aprendizado em Fichas ou Grimório. Descrições de treino e prova precisam ter 40–1000 caracteres.\n\n- `/ki treinar ki | descrição`; para Zetten substitua `ki` por `zetten`.\n- `/validar-ki jogador | ki | mentor | evidência`: somente administrador em Fichas.\n- `/ki aprender ki` ou `/ki aprender zetten`.\n- `/ki usar basico`: consome a ação, custa zero mana e concede +1 nas defesas até o início do próximo turno próprio. Compartilha o teto de +2 com equipamentos, cobertura e controle de mana.\n- `/ki usar zetten`: consome a ação e **100 mana imediatamente**, deixando pelo menos 1. Prepara +25% de dano bruto no próximo `/acao atacar` ou `/acao magia`, incluindo variantes básicas e Av. É consumido na tentativa, mesmo se errar. Não amplifica `/usar` nem combinações. Expira no início do terceiro próximo turno próprio: há dois turnos seguintes para atacar.\n\nO ataque mantém seu alcance (2 m físico, 20 m mágico), custo habitual de mana, d20, Vigor, proteções e reações. Cada disciplina só pode ser ativada uma vez por encontro. Estado e uso persistem após reinício; encontros antigos não recebem a regra retroativamente. Ki não revela pensamentos nem garante acertos. A derrota encerra efeitos sem devolver a ativação.\n\nZetten é uma adaptação numérica desta campanha, separada do recorte anime até o episódio 170 usado no elenco. O funcionamento é verificável por testes; os números ainda exigem calibração em campanha.\n')
    add('Ouro e equipamentos','Prepare-se no mercado antes de cruzar o portal.',r'''
## Um saldo, uma moeda
Uma moeda do saldo existente vale **um ouro**. Você começa com zero e ganha por vitórias, bônus de masmorras e salário do esquadrão. Para consultar, use `/inventario`.

Uma vitória normal paga 25 ouros; difícil, 50, antes do bônus da patente. Aprendiz recebe a base; Júnior, +10%; Intermediário, +25%; Sênior, +50%; Grande Cavaleiro, +100%, arredondando para baixo. Quem foge ou está morto não recebe a recompensa individual.

## Salário diário
Personagens vivos com esquadrão aprovado recebem às **12h de São Paulo**. Vale o maior valor aplicável entre patente e cargo oficial; os valores não somam.

'''+table(['Hierarquia','Ouros por dia'],[('Aprendiz',cat['PAYROLL']['ranks'][0]),('Júnior: 5ª → 1ª',' / '.join(map(str,cat['PAYROLL']['ranks'][1:6]))),('Intermediário: 5ª → 1ª',' / '.join(map(str,cat['PAYROLL']['ranks'][6:11]))),('Sênior: 5ª → 1ª',' / '.join(map(str,cat['PAYROLL']['ranks'][11:16]))),('Grande Cavaleiro',cat['PAYROLL']['ranks'][16]),('Vice-capitão',cat['PAYROLL']['offices']['vice-capitao']),('Capitão',cat['PAYROLL']['offices']['capitao']),('Rei Mago',cat['PAYROLL']['offices']['rei-mago'])])+r'''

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

A compra debita o total do seu ouro e transfere esse valor ao tesouro do Reino. A recompra paga ao jogador com recursos do tesouro; se necessário, a diferença é emitida e registrada no painel econômico. Quantidade de 1 a 99, limitada a 99 unidades compráveis do mesmo item no inventário. É permitido comprar antes do nível exigido, mas não usar ou equipar antes dele. A loja recompra somente seus próprios itens por metade do preço, arredondada para baixo.

## Equipar é uma decisão de preparação
No grupo de fichas, use `/equipar I02`, `/desequipar arma` e `/equipamentos`. Você dispõe de uma arma/foco, uma proteção corporal, dois acessórios, uma ferramenta e uma joia. Use `acessorio1` ou `acessorio2` para escolher o espaço.

Compras, vendas e trocas são bloqueadas enquanto você participa de encontro ou está inscrito em um portal. Itens equipados precisam ser retirados antes da venda, mesmo quando há cópias. Guardar um objeto na bolsa não concede seu bônus.

## Tetos de equipamento
'''+table(['Benefício','Teto total'],[('Acerto físico / mágico','+2 em cada teste'),('Defesa física / mágica','+2 em cada defesa, incluindo fumaça'),('Dano adicional','+50 por ataque e alvo atingido'),('Mana máxima','+200')])+r'''

Dano adicional entra **depois dos multiplicadores da técnica e antes das reduções**. Equipar mana máxima não recupera mana; retirar limita a reserva atual ao novo máximo. Cópias do mesmo ID não ocupam dois espaços.

> **Antes de gastar.** Consulte `/item ID`: preço, origem, nível, espaço, custo e efeito são fixos. O nome do equipamento não autoriza usos mecânicos adicionais. Vassouras e ocultação têm efeitos limitados à exploração nesta versão.

## Ativações e consumíveis
No próprio turno do encontro, `/usar-item P01` ou `/usar-item I11 1` consome a ação principal. Ferramentas precisam estar equipadas. Falhar no ataque gasta ação, mana e tentativa.

Há uma poção por encontro, compartilhada entre HP e mana; uma absorção compartilhada entre urna e sifão; uma tentativa de faca; uma barreira de ferramenta; uma fumaça. Poção e fumaça consomem uma unidade. Nenhum item acorda um personagem inconsciente ou reduz internação.

Na exploração, uma ferramenta por personagem e sala prepara o próximo `/explorar`, por até três minutos. Não permite repetir investigação. O benefício deixa de valer ao mudar de sala ou iniciar o combate.

## Exemplo de compra e preparação
Akira já acumulou 125 ouros em aventuras e salários. Ele compra uma Varinha Mágica por 50 e uma Poção de Mana por 75. O saldo fica em zero; ambos os objetos entram no inventário.

No grupo de fichas, equipa a varinha como arma/foco. Seu ataque mágico passa de d20+3 para d20+4 no nível 1. O dano da Rajada permanece 300: a varinha melhora acerto, não Poder ou dano.

Depois de entrar no encontro, não pode vender ou trocar a varinha. Se usar a poção, gasta sua ação para recuperar até 100 mana, limitada ao máximo. Ainda precisa estar consciente, e não poderá usar outra poção de HP ou mana no mesmo encontro.

Se decidir revender a varinha mais tarde, precisa esperar o encontro terminar e desequipá-la. Recebe 25 ouros, não os 50 pagos na compra. Comprar e vender não cria dinheiro adicional.

## Onde consultar o catálogo
Os preços e fichas de todos os itens disponíveis estão no capítulo 11. O catálogo distingue **loja**, **exclusivos de masmorra** e **referências reservadas**. Grimórios, armas de antimagia e artefatos sem regras não são mercadorias comuns.
''')
    add('Testes e defesas','Entenda os números antes de declarar sua ação.',r'''
## O dado de vinte faces
Ataques usam d20. Some o atributo apropriado e o treinamento; igualar ou superar a defesa acerta. O dado considerado sendo 1 sempre erra e, sendo 20, sempre acerta. Novos encontros com críticos aumentam o dano bruto em 50% no 20 natural, antes das proteções; o 1 natural erra mantendo os custos normais. Encontros anteriores conservam a regra registrada.

'''+table(['Ataque','Conta','Defesa do alvo'],[('Físico','d20 + F + treino','Defesa física do traje'),('Mágico','d20 + P + treino','Defesa mágica do traje')])+r'''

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
'''+table(['Nível','Bônus'],[('1–20','+2'),('21–40','+3'),('41–60','+4'),('61–80','+5'),('81–100','+6')])+r'''

Esse bônus é derivado do nível. Não é a quantidade de treinos diários e não é somado duas vezes.

## Exemplo: a rajada de Akira
Akira tem P=1 e treinamento +2. Seu ataque mágico é d20+3. Contra defesa 14, um dado 11 resulta em 14 e acerta. Um dado 8 resulta em 11 e erra. Uma varinha com +1 de acerto mudaria a conta para d20+4.

## Acertar não é causar dano integral
Após o acerto, proteções e reações podem reduzir ou evitar o dano. O ataque que falha não devolve ação, mana ou Av utilizados. Um comando inválido por alvo, alcance, turno ou recursos é recusado sem executar a ação.

Vigor não soma à Defesa de Combate nem desconta golpes: cada ponto soma 10% ao HP de nível. Defesa alta ajuda a não ser atingido; Vigor ajuda a aguentar o que passou.

## Investigar uma sala
Em masmorras antigas com exploração, `/explorar` usa **d20 + I + treinamento**, acrescido do bônus válido de ferramenta. A dificuldade é **11 + 2 × nível da masmorra**. Natural 1 falha; natural 20 tem sucesso.

Cada jogador investiga uma vez por sala. Sucesso revela uma pista prevista; não cria tesouros, cura, XP ou novas salas por decisão da IA. Veja o capítulo 7.
''')
    add('Combate','Uma ação, um movimento e escolhas que importam.',r'''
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
'''+table(['Ação','Mana','Alcance'],[('atacar-basico','0','2 m'),('magia-basica','25','20 m'),('atacar / atacar-av','0','2 m'),('magia / magia-av','100','20 m')])+r'''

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

Inimigos dos novos combates clínicos usam intenção letal por padrão. Para personagens, uma queda a zero HP pode internar ou matar conforme o dano efetivo; não há testes de morte adicionais. NPCs derrotados mantêm suas condições narrativas próprias. Leia o capítulo 8 antes de assumir riscos.

## Reação antes do dano
Você dispõe de uma reação, renovada no início do próprio turno, compartilhada entre esquiva e barreira. Quando um inimigo acerta e há recursos para reagir, o mestre pausa antes de descontar HP. Apenas o alvo responde.

'''+table(['Resposta','Custo','Resultado'],[('esquiva','1 reação','Outro d20; vale o menor para o ataque.'),('barreira','1 reação + 100 mana','Absorve 100 + 100 × P. Contra criaturas em quests, masmorras e aventuras, segura no máximo 60% do golpe.'),('aceitar','Sem reação','Recebe com as reduções aplicáveis.')])+r'''

Use `/reagir esquiva` (também aceita `/reagir esquivar`), `/reagir barreira` ou `/reagir aceitar`. Esquivar só evita dano se o novo resultado errar a defesa. Aceitar não gasta a reação. Se já a usou, isso não cria outra.

A reação exige velocidade suficiente: contra ataque acelerado, seu atributo de reação precisa igualar ou superar o atributo anunciado. Sem aceleração, admite até um nível inferior. Sem reação possível, o dano é aplicado automaticamente. Você tem 3 minutos para responder. Ao fim do prazo, a reação segue como /reagir aceitar, sem defesa.

## Av e descanso
Av D é usado para ataques físicos acelerados. Av I, por magia acelerada. Ataque acelerado não aumenta dano: ao acertar, impede o alvo de usar Av no próximo ataque dele.

'''+table(['Atributo','Av D / espera','Av I / espera'],[(i,f'{cat["AV"]["D"][i][0]} / {cat["AV"]["D"][i][1]}',f'{cat["AV"]["I"][i][0]} / {cat["AV"]["I"][i][1]}') for i in range(6)])+r'''

A espera é em rodadas completas e começa quando a reserva se esgota. Se gastar o último Av D=1 na rodada 1, espere as rodadas 2, 3 e 4; ele retorna na 5. Nova missão reinicia Av, mas não recupera HP e mana.

## A ordem do dano
Subtraia do dano bruto: proteção ativa e barreira de reação. O resultado mínimo é zero. Se estiver defendendo, divida o restante por dois, arredondando para baixo.

> **Exemplo de redução.** Um golpe de 500, contra V=1 e uma barreira de 200, deixa 200 de dano efetivo. Se o alvo também estiver defendendo, recebe 100. Proteção excedente não vira cura.

Inimigos também podem esquivar ou criar barreiras com reservas finitas. Gastos, ordem e ataques pendentes permanecem registrados. Reiniciar não resolve uma reação pelo jogador nem fornece nova tentativa.
''')
    add('Aventuras e masmorras','Reúna a formação e escolha onde arriscar sua vida.',r'''
## Formando um grupo
No grupo **Aventuras e Quests**, use `/quests`, consulte `/quest 1` e escolha `/selecionar 1`. Isso cria sua expedição e confirma você. Os demais participantes usam `/entrar E001`, substituindo E001 pelo código recebido. `/fila` mostra o encontro ativo e os próximos grupos. Antes do início, `/sair` deixa sua expedição; o próximo integrante assume se o líder sair. Quem propôs a expedição pode usar `/iniciar CÓDIGO` quando ela estiver em primeiro lugar, o canal estiver livre e os requisitos forem atendidos. Contratos despachados por um NPC usam a formação separada de `/entrar tradicional`, com início administrativo. Há um encontro ativo nesse grupo; a masmorra possui seu próprio encontro, mas o mesmo jogador não pode participar de ambos ao mesmo tempo.

As missões R01–R21 e Q01–Q28 aceitam qualquer número de jogadores, e o desafio se ajusta ao grupo no `/iniciar`; os demais encontros aceitam de um a oito, conforme os requisitos. O desafio considera fichas reais; HP, dano e inimigos são fixados ao iniciar. A dificuldade é uma estimativa, não uma garantia de vitória ou duração.

## Contratos e operações
`/quests` mostra até cinco opções compatíveis com seus requisitos individuais; `/quests proxima` mostra outra página; `/quests diarias` mostra operações diárias. `/quests bloqueadas` explica requisitos e `/quests todas` mantém o mural completo. `/quest 1` consulta a opção da sua própria página, que vale por quinze minutos. `/quests historico` mostra os resultados anteriores. `/quest ID` apresenta requisitos e recompensa da edição indicada no mural. Há 22 modelos de combate, três de objetivos e 21 modelos diários. Todos precisam cumprir nível e patente e possuir esquadrão aprovado para um contrato de esquadrão.

Cada edição concluída ou parcialmente concluída é encerrada e uma nova edição variada aparece com outro ID. Edições originais mantêm a recompensa prevista; renovações concedem estrelas por vitória completa e não têm cota diária por jogador ou esquadrão. Cada edição paga uma vez e libera uma nova edição. Diárias não concedem estrelas.

## Sua expedição na fila
Jogadores livres podem organizar a próxima expedição enquanto outro grupo está em missão. Cada jogador participa de uma única expedição na fila e só confirma a si mesmo. Quem propôs a primeira expedição ou um administrador pode usar `/iniciar` quando o canal estiver livre. Todos os requisitos são conferidos novamente; a fila não reserva HP, mana ou recursos. Não há início automático nem passagem automática à frente de um grupo com pendências.

O líder pode cancelar com `/cancelar-expedicao E001`. Uma edição finalizada não é trocada por outra silenciosamente: consulte a nova oferta e forme uma nova expedição. Reiniciar o serviço não apaga a ordem dos grupos.

O administrador também pode cancelar a expedição ou iniciar uma formação sem fila com `/iniciar-quest ID`.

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

'''+table(['Masmorra','Ouro extra','Méritos pessoais'],[(i+1,t['coins'],t['merits']) for i,t in enumerate(cat['DUNGEONS']['tiers'])])+r'''

O total de fama de referência é 20 / 60 / 180, dividido pelas representações; cada esquadrão elegível ganha 1 / 2 / 3 estrelas na vitória final, conforme o nível, com uma estrela extra por chefe extraordinário; masmorras demoníacas concedem 3 a 6 conforme a dificuldade. O tesouro habitual é preservado. Cada jogador elegível ainda tem chance de um equipamento extra: **20% / 35% / 60%** por nível. Veja o catálogo no capítulo 11.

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
''')
    add('Ferimentos e consequências','Sobreviver também faz parte da aventura.',r'''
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
''')
    milestones=[];damage_sum=mana_sum=0
    for level,(damage_gain,mana_gain) in sorted(cat['MILESTONES'].items(),key=lambda x:int(x[0])):
        damage_sum+=damage_gain;mana_sum+=mana_gain;milestones.append((level,f'+{damage_gain}',f'+{damage_sum}',f'+{mana_gain}'))
    add('Evolução e carreira','Da primeira missão às responsabilidades do reino.',r'''
## Experiência e nível
O personagem evolui do nível 1 ao 100, e cada nível exige mais XP que o anterior: 40 XP no nível 1, 270 no 20, 830 no 50, 3.525 no 80 e 6.600 no 99. O custo é descontado e o excedente permanece. Cada missão paga um XP fixo, conforme o nível mínimo dela: a difícil vale 50 + 5 × nível mínimo, a normal 70% disso e a repetível 60%. Missões muito abaixo do seu nível rendem menos: 60% de 11 a 20 níveis de diferença, 30% de 21 a 30 e 10% acima disso. Em grupo, cada companheiro que terminar a missão soma 5%, até 20%. Encontros livres, eventos e masmorras acompanham o nível do personagem. Vitória parcial paga metade. Não há XP retroativo sem registro.

Cada nível concede **+25 HP máximo**. Do nível 1 ao 100, o HP base passa de 750 a 3.225. Ao subir de nível, HP e mana são recuperados até seus máximos atuais. A morte permanece definitiva e personagens internados recuperam os recursos na alta clínica.

## Marcos de poder
Os valores de cada marco são **ganhos adicionais naquele nível**, e não substituições do que já foi conquistado. A tabela distingue o ganho de dano do seu acumulado. A mana também soma cada ganho ao máximo anterior.

'''+table(['NV','Dano ganho','Dano acumulado','Mana ganha'],milestones)+r'''

O dano acumulado acima é o acréscimo dos marcos, além da fórmula inicial. Não inclui atributo, aprimoramento ou equipamento. Nos níveis '''+', '.join(map(str,cat['UPGRADES']))+r''', você recebe um crédito. `/aprimorar` gasta um para +25 no projétil comum, sem aumentar o básico mágico.

'''+(Path(__file__).resolve().parents[1]/'docs/treinamento.md').read_text().replace('\n## ', '\n### ').replace('# Treinamento: onde fazer e para que serve','## Treinamento: onde fazer e para que serve',1)+r'''

## Patente não é nível
A promoção é **automática**: ela acontece quando você cumpre o nível, os méritos pessoais acumulados e tem esquadrão aprovado. Méritos não são gastos e não é preciso apresentar prova de missão. `/promover` mostra o que falta para a próxima patente.

'''+table(['Patente','NV mínimo','Méritos'],[(r[0].removeprefix('Cavaleiro '),r[1],r[2]) for r in cat['RANKS']])+r'''

As provas de missão continuam valendo para estágio mágico, saga e cargos. Cada uma exige vitória elegível, sem fuga, e só pode ser usada uma vez. Consulte os IDs recentes em `/carreira`.

Operações de nível mínimo 10 exigem Júnior 5ª; 30, Intermediário 5ª; 50, Sênior 5ª; 75, Grande Cavaleiro. Cumprir o nível sozinho não ignora a patente.

## Capitão, vice e Rei Mago
Vice exige NV65, Sênior 1ª, 550 méritos e prova de missão NV40+. Capitão exige NV71, Grande Cavaleiro, 700 méritos e prova NV40+. Ambos dependem de nomeação e vaga no próprio esquadrão.

Rei Mago exige NV100, Grande Cavaleiro, 1.500 méritos, ser capitão, saga de sucessão, três vitórias em missões NV41+, prova NV90+ e vaga no cargo único. A sucessão tem etapa narrativa validada a partir de NV91, com 1.000 méritos e prova NV90+.

Os cargos permitem registrar ordens de esquadrão ou de reino e alteram o salário. Não concedem dano, itens livres ou administração do sistema. Uma nomeação superior libera o posto anterior. Não há transferência, demissão ou rebaixamento automático de cargos.

## Estágios e reconhecimento arcano
O estágio inicial é 9; avaliações podem levá-lo até 0. Cada etapa exige nível, soma de atributos e vitória apropriada, validada pelo administrador. Uma vitória só vale uma vez nessa trilha.

'''+table(['Estágio','NV mínimo','Soma dos atributos'],[(9-i,cat['STAGE_LEVELS'][i],cat['STAGE_STATS'][i]) for i in range(1,10)])+r'''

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
''')
    add('Esquadrões e reconhecimento','O que você conquista também transforma sua companhia.',r'''
## Os nove esquadrões
'''+table(['Esquadrão','Identificador'],[(name,sid) for sid,name in cat['SQUADS']])+r'''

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

A aba Ranking do Reino no Dashboard Clover apresenta a classificação coletiva histórica, a classificação do mês e o ranking individual. Estrelas, fama e méritos dos contratos e masmorras concluídos são atribuídos aos integrantes elegíveis em partes iguais dentro de cada esquadrão, incluindo participações de suporte. Sucessos parciais contabilizam os reconhecimentos efetivamente recebidos. Cada estrela atribuída vale 50 pontos, cada mérito coletivo vale 2 e cada ponto de fama vale 1. Os totais históricos coletivos permanecem os registrados pelo Reino.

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

'''+table(['Conquista','Pontos'],[('Cada mérito pessoal ganho','5'),('Quest concluída','10'),('Masmorra NV1 / NV2 / NV3','10 / 25 / 50')])+r'''

Masmorra não soma também o bônus de quest. Seus méritos contam separadamente. Cada execução entra uma vez por jogador elegível, com vínculo comprovado. Empates compartilham o título; sem pontuação positiva, não há vencedor.

Quatro méritos, uma quest e uma masmorra NV2 rendem **55 pontos**. O título é honorífico: não concede XP, ouro, itens ou estrelas automaticamente.

O boletim de domingo anuncia esse período já encerrado, sem contar o domingo ainda em andamento.
''')
    add('Catálogo de itens mágicos','Objetos com regras claras, origens distintas e limites próprios.',r'''
## Disponibilidade
**Loja** significa que o objeto pode ser comprado e revendido pelo comerciante. **Masmorra** significa saque exclusivo: não pode ser comprado nem vendido à loja. **Reservado** é uma referência de campanha sem concessão jogável automática.

A classificação de raridade organiza a disponibilidade; não concede um bônus genérico. Cada objeto tem sua própria ficha. Os efeitos são adaptações locais do catálogo fornecido pelo organizador.

'''+(Path(__file__).resolve().parents[1]/'docs/arsenal-armas-brancas.md').read_text().split('\n',1)[1]+r'''

## Preços do Mercado do Reino
'''+table(['ID','Item','Compra','Revenda'],[(i['id'],i['name'],i['price'],i['sale']) for i in cat['ITEMS'] if i['source']=='shop'])+r'''

Valores em ouro. A descrição e o nível mínimo estão nas fichas seguintes. Equipamentos não concedem poderes somente por seu nome.

## Fichas dos equipamentos
{{ITEM_CARDS}}

## Chances de tesouro extra
'''+table(['Masmorra','Chance extra','Raridade ao encontrar'],[('1','20%','100% raro'),('2','35%','60% raro; 40% épico'),('3','60%','20% raro; 60% épico; 20% lendário')])+r'''

Dentro da raridade, os itens exclusivos têm chances iguais. Cada participante elegível recebe no máximo um equipamento extra por execução. As chances acima são independentes da chance de abrir o portal e não substituem o tesouro habitual.

## A faca paralisadora
O ataque é físico, a até 2 m. Ao acertar, o alvo testa d20 + Vigor (+ treinamento, se for resistência da especialização) contra **8 + Poder + treinamento do atacante**.

A falha impede o movimento do próximo turno, preservando ação e reação. A proteção contra nova aplicação dura até a rodada atual +3. Há uma tentativa por encontro, mesmo que erre o ataque. A faca não oferece uma paralisia completa de chefes.

## Referências reservadas
'''+ '\n'.join('- **'+i['id']+' — '+i['name']+'.** Fora da loja e dos sorteios.' for i in cat['ITEMS'] if i['source']=='reserved')+r'''

Criações de Rades também não são mercadorias normais. Artefatos únicos, implantes, armas de antimagia e grimórios especiais dependem de saga e regras próprias antes de qualquer concessão.

Cristais e tesouros anteriores da campanha continuam no inventário. Sem uma regra de uso ou revenda definida, sua presença não autoriza recuperar mana, criar equipamentos ou ganhar ouro automaticamente.
''')
    add('Guia dos nove grupos','Leve cada comando ao lugar certo.',r'''
## Fichas e Esquadrões
Criação, história, treinos, descanso, carreira, solicitação de esquadrão e preparação de equipamentos.

```text
/criar Akira | masculino | Fogo | P I M
/ficha
/esquadrao touros-negros
/treinar P Descrição com 40 caracteres
/carreira
/salario
/equipar I02
```

Outras consultas úteis neste grupo são `/elementos`, `/atributos`, `/modelos`, `/inventario` e `/historico`. Quando elegível, `/redistribuir P I M` corrige os pontos iniciais uma vez. `/promover` mostra o que falta para a próxima patente, que é concedida automaticamente; `/aprimorar` usa um crédito disponível.

Vice-capitães, capitães e Rei Mago podem registrar `/ordem` seguido de um texto de 10 a 1.000 caracteres. `/ordens` consulta as ordens do reino e do próprio esquadrão. São orientações narrativas: não obrigam ações de outros jogadores nem modificam números.

## Páginas do Grimório
Escolha de especialização, aprendizado e batismo de técnicas. Use /especializacoes, /especializar e /aprender. Consulte `/magia`, `/grimorio`, `/tecnica G02` e `/batizar G02 | Arco do Vendaval`.

## Mercado do Reino
Compras, vendas, trocas e presentes. `/loja`, `/catalogo-itens`, `/item I02`, `/comprar I02 1`, `/vender I02 1`, `/inventario` e `/equipamentos`.

Entre jogadores: `/trocar Yuna | I02 1 | ouro 100`, `/aceitar-troca ID`, `/recusar-troca ID`, `/cancelar-troca ID` e `/trocas`. Presentes imediatos: `/presentear Yuna | I02 1` e `/enviar-ouro Yuna | 100`.

Itens por ouro recolhem 10%; presentes ou ofertas só de ouro recolhem 5%. A taxa é descontada do valor enviado e arredondada para cima. Só itens, sem ouro, são isentos. `/ajuda` mostra os comandos desse grupo. Não é o local para equipar, criar ficha ou iniciar encontro. Veja os exemplos líquidos no capítulo 4.

## Aventuras e Quests
Formação e combate comum. `/entrar`, `/sair`, `/quest Q01`, `/status`, `/usar G02 1`, `/usar-item P01`, `/mover 4`, `/fim` e respostas de reação. Quem propôs a expedição pode iniciá-la com `/iniciar` quando ela chegar ao começo da fila e o canal estiver livre. `/cena descrição` registra interpretação sem alterar posição ou recursos; `/ataques` e `/regras` consultam instruções. `/memoria termo` consulta o histórico público e `/rumor texto` registra uma informação não confirmada na sessão ativa.

## Portões da Masmorra
Portais e inscrição com `/start`. Novas masmorras têm três salas: onda, segunda onda e onda com boss. Use `/masmorra` para consultar e `/avancar` após limpar uma sala intermediária. No combate, use os comandos usuais de turno.

## Igreja
Relações e casamento: `/relacao Nome`, `/casamento`, `/casar Nome | ouro` ou `diamante`. O destinatário aceita com `/aceitar-casamento ID`. Exige 500 pontos e pagamento conforme a aliança.

## Clover - Desperta
Missões pessoais de despertar NV30, NV60 e NV90, em sessão própria: uma missão individual por vez. `/despertar` consulta as etapas, `/despertar missao` apresenta a missão e `/iniciar-despertar` começa quando você estiver livre. Use `/objetivo` ou `/status` para ver a rodada e as ações; `/cena texto` registra interpretação. Após vitória completa, escolha `/despertar refinamento`, `/despertar vitalidade` ou `/despertar mana`, exclusivamente neste grupo. As consultas de `/despertar` também funcionam em Fichas. Aventuras de outros jogadores continuam; o dono não participa de outra atividade simultânea.

## Arena de Duelos
PvP consentido, com ficha e recursos reais. `/desafiar Nome` gera um ID; o adversário usa `/aceitar-duelo ID` ou `/recusar-duelo ID` em cinco minutos. `/cancelar-duelo ID` cancela o pedido do desafiante.

A arena informa rodada e vez em `/status`. Use `/grimorio`, `/tecnica ID`, `/usar G02 1` contra o oponente ou `/usar G03 eu` para uma proteção aprendida. Ataques comuns: `/acao atacar 1`, `/acao magia 1` e suas versões básicas. Movimento: `/mover 4`; falas: `/cena texto`; termine com `/fim`. Só o alvo responde `/reagir aceitar`, `esquivar` ou `barreira`, conforme as opções oferecidas.

Os níveis não são igualados. Cada turno tem uma ação e um movimento. Equipamentos passivos valem; consumíveis, poderes de entidades e Selo Arcano ficam fora dos duelos. Áreas atingem o adversário uma vez. Não há bônus conjugal contra o oponente. Só participa quem está livre de encontros, filas e treinos, com mais de 35% do HP máximo e mana positiva.

**Nunca há morte na arena**, nem por intenção letal ou dano massivo. Queda a zero HP causa 24 horas de internação; são 48 horas quando o golpe causa dano efetivo de pelo menos 75% do HP máximo ou excesso de pelo menos 25% além do HP restante. Proteções são descontadas antes. O sistema anuncia entrada, diagnóstico e alta na Enfermaria; cura não antecipa a alta e comandos permanecem bloqueados.

Mana zero não encerra a participação; o duelista continua podendo atacar fisicamente, mover e defender. Magias e barreiras exigem mana suficiente. `/desistir-duelo` permite desistir sem ataque pendente. Recursos gastos permanecem gastos. Não há XP, ouro, méritos, fama, estrelas ou pontos de relação. `/duelos` mostra os últimos resultados. Após 30 minutos sem ação, o duelo é cancelado sem novo dano.

O administrador pode usar `/encerrar-duelo`.

### Resultado da Arena no Boletim
Ao concluir um duelo com vencedor, o Boletim do Reino anuncia quem venceu e qual foi o adversário. O resumo informa rodadas, acertos, dano ao HP, mana gasta e motivo do fim; quando registrado, identifica a técnica que retirou os últimos HP. Mostra a alteração do ranking ou o motivo de não pontuar, e eventual internação.

Desistência antes de qualquer ataque é comunicada sem inventar troca de golpes. Esgotamento de mana é distinguido de derrota por dano. Cancelamentos administrativos, inatividade e resultados sem vencedor não produzem anúncio de vitória. O informativo usa o registro confirmado, sem custo de tokens de IA, e é enfileirado uma única vez por duelo. Falhas seguem as duas tentativas automáticas e o reenvio manual do painel. Avisos clínicos continuam na Enfermaria. Não há publicação retroativa de duelos antigos.

### Taxa e ranking da Arena
O desafiante precisa de 25 ouros. A cobrança acontece apenas no aceite do adversário e transfere o valor para o Tesouro do Reino, com recibo no painel de Economia. O desafiado não paga. Recusas e expirações não cobram; após o início não há reembolso por desistência, cancelamento ou inatividade. Pedidos antigos preservam a oferta anterior. A taxa não é prêmio do vencedor.

`/rank-arena` mostra os dez primeiros; `/rank-arena 2` abre a página seguinte. `/arena-perfil` consulta seu desempenho, ou acrescente o nome exato de outro personagem. `/duelo ID` detalha um resultado concluído.

A aba Arena do painel administrativo apresenta classificação, histórico por participante e rolagens.

Cada jogador começa com 1.000 pontos Elo, fator 32. Entre pontuações iguais, a vitória altera +16/−16. Vencer um adversário com mais pontos vale mais; vencer alguém com menos pontos vale menos. Empates usam resultado 0,5. A ordem considera pontos, vitórias, percentual de vitórias e nome. Níveis não são igualados.

Só o primeiro duelo válido de cada dupla por dia de São Paulo pontua. É preciso ao menos uma tentativa de ataque. Desistir após ataque vale derrota; desistir sem ataque, cancelamento administrativo e inatividade não pontuam. Revanche no mesmo dia continua tendo taxa e registro, mas não novos pontos. Não há premiação automática ou reinício do ranking.

O histórico guarda participantes, nível e esquadrão no início, vencedor, motivo, duração, rodadas, recursos antes/depois, acertos, dano efetivo ao HP, mana gasta, internação, cobrança e variação de pontos. Guarda até as últimas 200 rolagens; os contadores preservam o total completo. Excesso de dano não aumenta a estatística. Pontos, V/D/E e sequências consideram só duelos rankeados; dano, acertos e mana incluem todos os duelos novos. O histórico anterior permanece sem pontuação retroativa.

## Enfermaria
Avisos automáticos de entrada e alta. Não há comando para antecipar a alta. Internação bloqueia os comandos do jogador em todos os grupos.

## Boletim do Reino
Avisos automáticos: folha de salários, óbitos, contratos espirituais sorteados, casamentos, reconhecimento dos esquadrões e MVP. Não processa comandos de jogadores.

> **Uma ficha para todos os grupos.** Os mesmos HP, mana, ouro, inventário e progresso são usados em toda a campanha. Entrar em outro grupo não cria uma reserva nova de recursos.
''')
    add('Referência rápida','As decisões que você consulta durante a sessão.',r'''
## No seu turno
Uma ação principal, um movimento de até 6 + 2D m, antes ou depois da ação. Técnicas de movimento substituem esse movimento e podem ampliar seu limite. Em Aventuras e Masmorras, uma poção por turno pode ser usada por `/acao-bonus`; na Arena, não. `/fim` encerra; atacar sozinho não encerra.

## Para acertar
Físico: d20 + F + treinamento contra a defesa física do traje. Mágico: d20 + P + treinamento contra a defesa mágica do traje. Equipamentos válidos somam seus bônus. Casados juntos e ativos no encontro somam +2 ao ataque, sem aumentar dano ou defesa. Igualar acerta; natural 1 erra; natural 20 acerta.

## Para reagir
`/reagir esquiva`: uma reação, pior de dois d20 no ataque. `/reagir barreira`: uma reação e 100 mana, absorve 100 + 100P, até 60% do golpe de criaturas em quests, masmorras e aventuras. `/reagir aceitar`: recebe com reduções. Uma reação renovada no início do próprio turno e requisitos de velocidade.

## Para preservar recursos
Básico físico: metade do golpe, zero mana. Básico mágico: metade do projétil sem aprimoramentos, 25 mana. Comuns: físico zero, mágico 100. Usar uma poção ocupa a ação e o limite compartilhado do encontro.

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
''')
    add('Ferramentas do organizador','Administração da campanha, separada das regras do jogador.',r'''
## Autoridade e limites
Ser administrador de um grupo do WhatsApp não basta: o número precisa estar autorizado como administrador do RPG. Nomear um capitão é um cargo de personagem; não concede acesso administrativo.

Use o painel em **http://localhost:1880/dashboard/clover**, com o login do editor Node-RED. As consultas não enviam mensagens. Ações confirmadas publicam o resultado no destino escolhido e deixam auditoria. Não há editor livre de HP, mana, XP, inventário ou regras nesta versão.

## Preparar e encerrar sessões
Nos grupos apropriados, `/iniciar normal`, `/iniciar dificil`, `/iniciar-quest Q01` e `/encerrar`. Encerrar administrativamente não concede recompensas. `/criar-masmorra 1`, `2` ou `3` abre um portal sem sorteio de chance, preservando inscrições e requisitos; não substitui masmorra ativa.

## Ingresso e provas
No grupo de fichas:

```text
/aprovar-esquadrao Nome
/avaliar-magia Nome | ID_DA_EXECUCAO
/validar-saga Nome | descoberta | ID
/validar-saga Nome | treinamento | ID
/validar-saga Nome | prova-arcana | ID
/validar-saga Nome | sucessao | ID
/nomear Nome | vice-capitao | ID
/nomear Nome | capitao | ID
/nomear Nome | rei-mago | ID
```

`Q01` identifica um contrato; não substitui o ID de execução usado como prova. Os requisitos do capítulo 9 continuam valendo. As patentes são automáticas e não usam prova; a validação vale para estágio, saga e cargos. Nomes ambíguos impedem uma escolha segura de personagem.

## Memória de ambientação
`/fato` registra um fato público de 10 a 500 caracteres no grupo de aventura ou masmorra. Não use para segredos. O texto não concede cargo, item, bônus ou vitória. Rumores são separados dos fatos confirmados.

## Exclusão com confirmação
No grupo de fichas, use `/delete Nome exato` ou o ID completo do jogador. Revise a prévia e envie `/delete confirmar CODIGO` em até cinco minutos. Só quem pediu a prévia pode confirmar. Se a ficha mudar, é necessária outra prévia.

Participação em encontro ou inscrição ativa bloqueia a exclusão. Após confirmar, são removidos ficha, inventário, carreira, cargos, casos clínicos, recibos de salário, equipamentos, transações e histórico individual. Participações compartilhadas são anonimizadas, preservando os outros jogadores e os totais dos esquadrões.

O mesmo número pode criar um novo personagem no nível 1, sem herdar progresso, com novos sorteios. Mensagens já enviadas no WhatsApp, exportações e backups antigos não são apagados. Não há comando de desfazer. A permissão administrativa do número permanece. O administrador pode usar `/delete` mesmo sob bloqueio clínico; os demais comandos seguem a regra de internação.

## Grupos e configurações
O painel permite configurar dez destinos: Fichas, Grimório, Aventuras, Boletim, Masmorras, Enfermaria, Mercado, Igreja, Arena e Clover - Desperta. O grupo de despertar recebe as missões pessoais e tem sessão própria. Os grupos configurados precisam ser distintos e ter o número da Evolution participante. Igreja e Arena podem ficar sem destino até ser conectada. Alterações são bloqueadas durante encontros, duelos ou portais ativos. O mercado é dedicado ao comércio; equipamentos são preparados no grupo de fichas.

Agendas padrão: portais às 10h, 14h, 16h e 20h (45% por tentativa), salário às 12h, boletim domingo às 10h; tudo em São Paulo. Operações automáticas usam registros persistentes para evitar repetição. Indisponibilidade não é uma autorização para repetir recompensas manualmente.

## Evolução e MVP no painel
A aba Evolução agrupa por dia, semana ou mês, com período de até 366 dias e comparação de até doze participantes. A opção **Total acumulado** apresenta o último valor conhecido; **Ganhos no período** mostra aumentos positivos. Ganho não é saldo líquido.

Histórico anterior só é reconstruído onde há registros confiáveis. Lacunas não significam zero. Excluir uma ficha remove sua série individual. A janela do MVP é sempre a última semana completa, independente do filtro do gráfico.

''')
    spirit_text=r"""

## Vínculos espirituais na criação
A cerimônia tem **1% de chance quando há uma entidade compatível livre**. O bilhete espiritual é separado da magia e das folhas. Um vínculo nível 1 é contato narrativo: não aumenta dano, mana, atributos ou poder do grimório.

"""+table(['Entidade','Afinidade','Natureza'],[(e['name'],e['element'],'Ancestral original da campanha' if e['origin']=='original' else 'Elemental') for e in cat['SPIRITS']['entities']])+r"""

Há um hospedeiro por entidade na campanha. Água tem 1% no total: se Undine e Leviathan estiverem livres, a escolha entre ambos é uniforme após vencer o bilhete. Mortos mantêm a vaga até liberação administrativa ou exclusão. Outras magias e ausência de vaga não concorrem.

O formato sem magia sorteia entre as outras 72 opções e, portanto, não produz essas quatro afinidades. O formato `/criar Akira | masculino | Fogo | P I M` pode concorrer à Salamandra. Repetir criação ou redistribuir não refaz o bilhete; fichas antigas não recebem sorteio retroativo.

O Boletim do Reino anuncia o personagem e a entidade que o escolheu. O aviso é confirmado junto da ficha; mensagens repetidas não duplicam o vínculo ou anúncio.

## Sincronização e etapas do vínculo
`/espirito` mostra o contrato; `/tecnicas-espirituais` apresenta os efeitos. No grupo de fichas, `/treino-espiritual` exige descrição de 40–1000 caracteres, uma vez por dia e fora de encontros. Concede +1 sincronização. Vitórias elegíveis concedem +2, uma vez por execução, com limite combinado de 5 por dia e máximo 100.

Contratos usados para sincronizar precisam de nível mínimo de pelo menos metade inteira do nível atual, com mínimo 1. Masmorras elegíveis também podem pontuar. O treino não concede XP extra de atributo.

"""+table(['Contrato','NV / sintonia','Prova nova'],[(level,str(req['level'])+' / '+str(req['sync']),str(req['proof'])+'+') for level,req in cat['SPIRITS']['levels'].items()])+r"""

Cada avanço exige validação administrativa e uma execução concluída com participação elegível. Não repita prova dentro da trilha. O nível da prova é o mínimo do contrato; em masmorra, considera-se o nível da ficha salvo no início.

## Técnicas espirituais
Contrato 2 libera E01, que usa uma ação e compartilha a recarga da família com o grimório:

"""+table(['Espírito','E01','Mana'],[(e['name'],e['effect'],e['mana']) for e in cat['SPIRITS']['entities']])+r"""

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
"""
    title,subtitle,body=C[index('Magia e grimórios')];C[index('Magia e grimórios')]=(title,subtitle,body+spirit_text)
    title,subtitle,body=C[index('Guia dos nove grupos')];C[index('Guia dos nove grupos')]=(title,subtitle,body+'\nConsultas espirituais: `/espirito`, `/tecnicas-espirituais` e `/mentoria`, em Fichas ou Grimório. Treine com `/treino-espiritual descrição` no grupo de fichas; ative técnicas e Mergulho no grupo do combate.\n')
    title,subtitle,body=C[index('Ferramentas do organizador')];C[index('Ferramentas do organizador')]=(title,subtitle,body+r"""

## Administração dos vínculos
No grupo de fichas:

```text
/vincular-espirito Nome | salamandra | ID
/validar-espirito Nome | ID_EXECUCAO
/liberar-espirito Nome | motivo detalhado
/validar-mentoria Nome | ID_EXECUCAO
```

Vínculo por saga exige NV25, execução NV20+, entidade compatível livre e ausência de outro contrato. Começa no nível 1, sem pular etapas. Liberação registra o motivo, perde o vínculo e libera a vaga; não refaz a criação. Não opere durante encontro ou inscrição. Mortos ou internados não recebem novas validações; o vínculo de um morto pode ser liberado após encerrar a atividade.

No grupo do encontro, `/classificar-inimigo 1 | demonio` ou `comum` registra a condição para a ressonância final. Somente o administrador altera esse campo; nome e narrativa não bastam. Não existe classificação livre concedida pela IA.
""")
    title,subtitle,body=C[index('Esquadrões e reconhecimento')];C[index('Esquadrões e reconhecimento')]=(title,subtitle,body+"""

## Relações e casamento
Cada vitória conjunta em aventura, quest ou masmorra dá 1 ponto para cada par de personagens de sexos opostos, vivos e que não fugiram. Uma quest conta uma única vez. Derrotas, cancelamentos e mensagens não dão pontos; não existe crédito retroativo. Consulte `/relacao Nome`. A meta de 500 exige 500 vitórias conjuntas.

Com 500 pontos, ambos solteiros, disponíveis, vivos e fora da enfermaria, um envia `/casar Nome | ouro` na Igreja do Reino. O destinatário aceita com `/aceitar-casamento ID` em até dez minutos ou recusa com `/recusar-casamento ID`. O remetente pode `/cancelar-casamento`. Os dois precisam concordar. O casamento é anunciado no Boletim; consulte `/casamento`.

Cônjuges presentes e ativos no mesmo encontro ganham +2 nas jogadas de ataque físico e mágico, incluindo técnicas e itens que testam acerto. Não aumenta dano ou defesa. Ausência, fuga, zero HP/mana e internação suspendem o bônus. Morte encerra o vínculo.
""")
    title,subtitle,body=C[index('Guia dos nove grupos')];C[index('Guia dos nove grupos')]=(title,subtitle,body+"""

## Igreja do Reino
Grupo ⛪ Clover — Igreja do Reino: `/relacao Nome`, `/casamento`, `/casar Nome | ouro` ou `/casar Nome | diamante`, `/aceitar-casamento ID`, `/recusar-casamento ID` e `/cancelar-casamento`. Ouro custa 1.000 moedas; diamante com gala custa 2.500 no total. Exige 500 pontos de relação e aceite do destinatário. Quem propõe paga uma única vez no aceite. A igreja depende de configurar seu grupo; os demais canais continuam disponíveis.
""")
    title,subtitle,body=C[index('Ferramentas do organizador')];C[index('Ferramentas do organizador')]=(title,subtitle,body+"""

## Configurar a igreja
Adicione o número da Evolution ao grupo Igreja do Reino e informe seu ID em CHURCH_GROUP_JID no painel. O campo pode ficar vazio até a criação do grupo. Relações, eventos e casamentos são persistidos no PostgreSQL. A exclusão administrativa remove relações, pedidos e casamentos do personagem e limpa o vínculo do parceiro.
""")
    title,subtitle,body=C[index('Esquadrões e reconhecimento')];C[index('Esquadrões e reconhecimento')]=(title,subtitle,body+"""

## Alianças e celebração
Além dos 500 pontos, quem faz o pedido paga o casamento: `/casar Nome | ouro` custa 1.000 moedas de ouro, com aliança de ouro e cerimônia tradicional. `/casar Nome | diamante` custa 2.500 moedas no total, incluindo aliança de diamante e cerimônia de gala.

O valor e o pagador aparecem no pedido. A cobrança acontece uma única vez, junto do aceite, com nova verificação do saldo; insuficiência de ouro impede o casamento. Recusa, cancelamento e expiração não cobram. A gala recebe anúncio detalhado no Boletim, com decoração luxuosa, entrada solene e banquete. Ambos os pacotes concedem o mesmo bônus conjugal; a aliança não é um item negociável e não dá outros atributos. `/casamento` mostra a escolha registrada. Casamentos anteriores não recebem cobrança retroativa; pedidos anteriores devem ser refeitos.
""")
    title,subtitle,body=C[index('Ferramentas do organizador')];C[index('Ferramentas do organizador')]=(title,subtitle,body+"""

## Painel de economia do Reino
Na aba Economia, consulte ouro nas carteiras, tesouro, total existente, emissão e retirada de circulação. Cada compra no mercado e casamento transfere ouro ao tesouro. Salários e recompras saem dele; se faltar saldo, a diferença é emitida e registrada explicitamente para manter os pagamentos. Recompensas de aventura e masmorra também registram sua emissão.

O livro financeiro mostra origem, destino, valor, jogador e detalhes de item ou cerimônia, com filtros de período, jogador e agrupamento diário, semanal ou mensal. As carteiras mostram saldo atual; os filtros afetam os movimentos. A contabilidade começa com os saldos de abertura, sem inventar gastos anteriores. A conferência emitido menos retirado menos carteiras menos tesouro deve ser zero. Exclusões retiram o saldo de circulação e anonimizam o histórico financeiro.
""")
    title,subtitle,body=C[index('Ouro e equipamentos')];C[index('Ouro e equipamentos')]=(title,subtitle,body+"""

## Trocas entre jogadores
No Mercado, `/trocar Yuna | I02 1 | ouro 100` oferece um item e pede 100 ouros. Você também pode combinar listas: `/trocar Yuna | I02 1, ouro 20 | I04 1, ouro 10`. Use nada em uma lista para propor doação com aceite.

A proposta mostra o ouro bruto, a taxa e o valor líquido antes da confirmação. Propostas anteriores à implantação dos impostos precisam ser refeitas para revisar a tributação. O destinatário confirma `/aceitar-troca ID` em até dez minutos ou recusa `/recusar-troca ID`. O remetente pode `/cancelar-troca ID`; `/trocas` lista pendências. Propostas não reservam recursos: no aceite, saldos e inventários são revalidados. Uma falha impede toda a operação.

Presentes imediatos, sem contrapartida: `/presentear Yuna | I02 1` e `/enviar-ouro Yuna | 100`. Confira o nome antes de enviar. Ambos devem estar vivos, disponíveis e fora da enfermaria, encontros ou inscrições. Itens equipados não podem ser enviados. Somente itens cadastrados de loja ou masmorra; não se negociam técnicas, espíritos ou grimórios.

Limites: cinco propostas enviadas por jogador, doze termos por oferta, 99 unidades por item após a transferência e até um milhão de ouros por lado. Trocas que envolvem itens e ouro recolhem 10% do ouro de cada lado ao tesouro. Presentes de ouro recolhem 5%; ofertas apenas de ouro também usam 5%, inclusive em /presentear. A taxa é descontada do valor enviado e arredondada para cima por lado, sem aumentar o débito do remetente. Trocas sem ouro não pagam imposto. Exemplo: 100 ouros em troca de item entregam 90 ao recebedor e 10 ao Reino; presente de 100 entrega 95 e 5. Enviar apenas 1 ouro recolhe 1 de imposto e entrega zero ao destinatário, devido ao arredondamento. Operações concluídas antes da regra não são tributadas retroativamente. Não há emissão de ouro. A aba Economia conserva o extrato e o histórico de itens transferidos.
""")
    title,subtitle,body=C[index('Ferramentas do organizador')];C[index('Ferramentas do organizador')]=(title,subtitle,body+"""

## Casamentos no dashboard
A aba Casamentos lista os casais, data e tempo de casamento em dias, horas e minutos, aliança, cerimônia, custo e pontos de relação. Filtre por nome ou mostre somente uniões ativas. Uniões encerradas por falecimento aparecem ao desmarcar o filtro, com duração encerrada na data do óbito. A atualização acompanha o painel, aproximadamente a cada dez segundos.

Na Economia, impostos de trocas e presentes entram no tesouro, com categoria, percentual, valor bruto e ID da transferência. A taxa sai do valor enviado; o restante entra na carteira do destinatário. Não se cobram impostos retroativos de operações concluídas.
""")
    title,subtitle,body=C[index('Aventuras e masmorras')];C[index('Aventuras e masmorras')]=(title,subtitle,body+"""

## Bestiário dos encontros
O catálogo reúne 25 perfis adaptados, incluindo um construto exclusivo das demonstrações de festival. `/bestiario` resume e filtra; `/criatura B01` mostra habitat, faixa de nível, comportamento e habilidade. Consulte em Fichas, Aventuras ou Masmorras. Não são estatísticas oficiais da obra. Entidades únicas, espíritos contratáveis, Majin e demônios supremos ficam fora do sorteio.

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

"""+table(['ID','Criatura','Faixa','Papel'],[(b['id'],b['name'],str(b['min_level'])+'–'+str(b['max_level']),b['role_label']) for b in cat['BESTIARY']]))
    title,subtitle,body=C[index('Ferramentas do organizador')];C[index('Ferramentas do organizador')]=(title,subtitle,body+"""

## Bestiário no painel
A aba Bestiário permite buscar perfis por nome, ID ou categoria e consultar o plano de aventuras e masmorras: formação, habitat, oponentes, HP, dano base, mana e habilidades registradas. O catálogo não concede permissão administrativa aos jogadores nem à IA. Quests e recompensas continuam sendo validadas pelas regras existentes.
""")
    title,subtitle,body=C[index('Aventuras e masmorras')];C[index('Aventuras e masmorras')]=(title,subtitle,body+"""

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

{{BESTIARY_CARDS}}
""")
    title,subtitle,body=C[index('Ferramentas do organizador')];C[index('Ferramentas do organizador')]=(title,subtitle,body+"""

## Central do Mestre
O dashboard abre uma central operacional com seis áreas: Sessões ao vivo, Pendências, Saúde, Consumo de IA, Agenda e Auditoria. As consultas não enviam mensagens; ações continuam exigindo revisão, confirmação e validação das permissões.

Sessões mostram participantes, rodada, vez, reação pendente, HP/mana e última alteração observada. Pendências apresentam ingressos e requisitos comprovados de patente/estágio, sem concessão automática. As patentes são concedidas automaticamente.

Saúde consulta PostgreSQL, Evolution e Redis, com verificações de leitura das duas últimas a cada sessenta segundos. Observações antigas não confirmam conexão atual. Mostra último webhook processado, última entrega, fila e falhas recentes. Não confunda ausência de mensagens com desconexão.

Consumo registra tentativas reais por provedor, modelo, agente e grupo; usa somente tokens informados pelas APIs. Dados ausentes ficam identificados. Filtros abrangem até 366 dias. Não há reconstrução de consumo antigo, estimativa de créditos ou chamadas extras à IA. A telemetria operacional não substitui o extrato de cobrança dos provedores.

Agenda informa os próximos horários previstos de portal, folha e boletim em São Paulo, com habilitação e último registro. Horários dependem da execução do serviço e das regras; o portal continua sujeito ao sorteio.

Auditoria reúne ações do painel e tentativas administrativas do WhatsApp, incluindo recusas, com autor, data, resultado e personagens alterados quando houver. Não guarda o texto completo do comando. Há filtro de período e páginas de cinquenta registros. Registros associados à exclusão de personagem são anonimizados.
""")
    title,subtitle,body=C[index('Ferramentas do organizador')];C[index('Ferramentas do organizador')]=(title,subtitle,body+"""

## DeepSeek local de reserva
Quando Gemini, Groq e Mistral falham ou estão sem configuração, o fluxo tenta o DeepSeek local instalado no Ollama, desde que esteja aquecido e liberado pelo administrador no painel. A alternativa local fica por último, sem chave de API externa. Erros de cota 402/429 pausam aquele provedor remoto por quinze minutos antes de uma nova tentativa. O sistema reage aos erros da API; não consulta um saldo universal de créditos.

A geração local pode ser mais lenta e tem capacidade limitada. Cenas passam pelo mesmo validador de comandos, sem autoridade para alterar HP, ouro, cargos ou resultados. Se todas as alternativas falharem, o registro factual continua disponível. Pensamento privado não é publicado. Somente o contexto enviado ao modelo local é reduzido para caber; histórico persistente e chamadas remotas permanecem iguais.

O consumo local aparece na Central do Mestre, filtrado como DeepSeek local (Ollama), com contadores do próprio servidor, sem representar tokens cobrados das APIs externas. O serviço depende de o PC e o Ollama estarem disponíveis. A ponte está restrita ao gateway Docker. O limite local é noventa segundos, com reserva de envio de cinco minutos para evitar concorrência na mesma entrega.
""")
    title,subtitle,body=C[index('Ferramentas do organizador')];C[index('Ferramentas do organizador')]=(title,subtitle,body+"""

## Ligar e liberar o DeepSeek pelo painel
Na aba DeepSeek local, clique Ligar e aquecer e aguarde Pronto. O sistema carrega e faz uma requisição privada curta, sem liberar chats. Depois, se desejar, use Fazer requisição de teste: a resposta aparece somente no painel. Por fim, clique Liberar para os chats para autorizar a última alternativa local. Testar ou aquecer bloqueia qualquer liberação anterior.

Bloquear respostas mantém o modelo na memória, mas revoga o uso nos chats. Descarregar da memória também solicita a liberação dos recursos. O modelo fica carregado até descarregamento ou interrupção do serviço. Esses controles não instalam nem encerram o servidor Ollama.

A permissão fica persistida e auditada. Verificações a cada trinta segundos revogam a liberação ao detectar que o modelo foi descarregado ou está indisponível; observações antigas impedem novas chamadas locais. A configuração inicial exige liberação explícita. Requisições de aquecimento/teste não enviam WhatsApp nem alteram a campanha, e seus tokens locais aparecem como agente local-admin.
""")
    add('Guia rápido de criação', 'Da primeira ficha ao ingresso em um esquadrão.', (Path(__file__).resolve().parents[1]/'docs/guia-criacao-personagem.md').read_text().split('\n',1)[1])
    title,subtitle,body=C[index('Esquadrões e reconhecimento')];C[index('Esquadrões e reconhecimento')]=('Esquadrões, festivais e reconhecimento',subtitle,body+'\n\n'+(Path(__file__).resolve().parents[1]/'docs/festivais.md').read_text().replace('\n## ', '\n### ').replace('# Calendário do Reino e festivais','## Calendário do Reino e festivais',1))
    add('Mural de quests','Histórico claro e novas edições para continuar a aventura.', (Path(__file__).resolve().parents[1] / 'docs/mural-renovavel.md').read_text())
    add('Magias combinadas','Cooperação com preparação, risco e consentimento.', (Path(__file__).resolve().parents[1] / 'docs/magias-combinadas.md').read_text())
    signature_overrides={'Fogo':'combustão','Água':'fluxo','Vento':'vetor','Terra':'fortificação','Gelo':'congelamento','Raio':'condução','Plantas':'raízes','Névoa':'difusão','Fumaça':'cortina','Sombras':'isolamento','Luz':'revelação','Tempo':'ritmo','Espacial':'âncora','Gravidade':'peso','Sangue':'sacrifício','Veneno':'toxina','Trevas':'selamento'}
    js_signatures=(Path(__file__).resolve().parents[1]/'nodered/src/magic-signatures.js').read_text()
    for name,identity,_tags in __import__('re').findall(r"'([^']+)':\['([^']+)',\[([^\]]+)\]\]",js_signatures): signature_overrides[name]=identity
    profile_names={'pressao':'Pressão','escudo':'Fortificação','ocultacao':'Ocultação','mobilidade':'Movimento','precisao':'Marcação','impacto':'Força','apoio':'Suporte','deslocamento':'Controle de terreno','dissipacao':'Negação','reserva':'Fluxo'}
    profile_tags={'pressao':'dano · calor','escudo':'barreira · terreno','ocultacao':'informação · linha de visão','mobilidade':'posição · alcance','precisao':'acerto · informação','impacto':'dano · empurrão','apoio':'aliado · coordenação','deslocamento':'posição · controle','dissipacao':'barreira · selamento','reserva':'mana · conversão'}
    rows=[]
    for e in cat['MAGIC_CATALOG']:
        profile=e.get('combat_profile','')
        identity=signature_overrides.get(e['name'],profile_names.get(profile,'Manifestação'))
        effect=cat['MAGIC_AUTOMATIC_EFFECTS'][e['name']]
        mechanic=effect['name'].capitalize()+': '+effect['description']+' Recarga automática compartilhada: 3 rodadas por autor.'
        rows.append([e['name'],identity,profile_names.get(profile,'Manifestação'),profile_tags.get(profile,'dano'),mechanic])
    magic_cards='\n\n'.join(f'### {name} — {identity}\n\n**Perfil:** {profile}  \n**Tags:** {tags}  \n**Mecânica v1:** {mechanic}' for name,identity,profile,tags,mechanic in rows)
    magic_table='\n\n## Catálogo completo de efeitos automáticos — 104 atributos\n\n'+magic_cards+'\n\nCada entrada possui um efeito automático limitado, executado pelo motor após um ataque elegível com dano. As identidades narrativas não concedem outros poderes. As 14 referências continuam bloqueadas na criação.'
    add('Afinidades mágicas','Identidade tática para todo o catálogo.', (Path(__file__).resolve().parents[1] / 'docs/familias-magicas.md').read_text()+'\n\n'+(Path(__file__).resolve().parents[1] / 'docs/familias-magicas-catalogo.md').read_text()+'\n\n'+(Path(__file__).resolve().parents[1] / 'docs/identidades-magicas-v1.md').read_text()+magic_table+'\n\n'+(Path(__file__).resolve().parents[1] / 'docs/condicoes-magicas.md').read_text())
    add('Ajustes de balanceamento','Mapa, recibos e risco individual.', (Path(__file__).resolve().parents[1] / 'docs/ajustes-balanceamento.md').read_text())
    add('Despertares pessoais','Sua história como caminho de evolução.', (Path(__file__).resolve().parents[1] / 'docs/despertares-pessoais.md').read_text())
    add('NPCs e consequências','Pessoas que lembram das suas escolhas.', (Path(__file__).resolve().parents[1] / 'docs/npcs-consequencias.md').read_text())
    add('Missões além do combate','Proteção, investigação e resgate.', (Path(__file__).resolve().parents[1] / 'docs/objetivos-missao.md').read_text())
    add('Controle de mana','Pele protetora e domínio tático da Zona.', (Path(__file__).resolve().parents[1] / 'docs/controle-de-mana.md').read_text())
    official = cat['OFFICIAL_NPCS']
    for faction in dict.fromkeys(n['faction'] for n in official['entries']):
        rows = [n for n in official['entries'] if n['faction']==faction]
        text = official['reference']+'\n\nCargos canônicos são referências dos NPCs; não substituem cargos dos jogadores.\n'
        for n in rows:
            text += '\n## '+n['name']+' — '+n['id']+'\n'+n['canonical_role']+' | '+n['status']+'\n\n'+n['campaign_role']+'\n\nLocal: '+n['location']+'. Treinos: '+(', '.join(n['attributes']+n['schools']+n['advanced']) or 'nenhum')+'. Missão: '+(n['mission_template'] or 'nenhuma')+'.\n\n'+n['adaptation']+'\n'
        text += '\nConsulte /formacao BC_ID. Treinos: /treinar-com BC_ID CURSO | descrição. Missões: /missao-npc BC_ID; início administrativo: /iniciar-missao-npc BC_ID. Pele/Zona exigem três dias de treino e são aprendidas automaticamente, sem prova.\n'
        add('Elenco oficial: '+faction,'Personagens, cargos e serviços da campanha.',text)
    from book_revision import revised_chapters
    return revised_chapters(C,cat)
