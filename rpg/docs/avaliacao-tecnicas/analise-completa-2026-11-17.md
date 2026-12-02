> Auditoria da versão anterior. A reformulação implementada está no [catálogo tático v2](../tecnicas-taticas-v2.md).

# Auditoria de todas as técnicas de especialização — 17/11/2026

**Conclusão:** as 91 técnicas atuais são executáveis em condições favoráveis, mas não representam 91 decisões táticas distintas. São 11 tipos mecânicos. As 80 escolhas de marcos repetem duas linhas por escola; quase todas mudam números, e não função. Mobilidade tem aplicações reais, porém a economia de ação e a falta de diversidade prejudicam a escola. Há escolhas avançadas que são iguais ou piores que versões anteriores já aprendidas.

## Escopo e evidência

- Catálogo completo `SPECIALIZED_TECHNIQUES`: 91 entradas, incluindo três compartilhadas. Os IDs G04–G11 não pertencem ao catálogo atual de especializações e não foram incluídos como novas escolhas; fichas legadas têm tabela própria.
- 91 execuções pelo motor PvE e 91 pelo motor da Arena: nenhuma técnica foi rejeitada por falta de implementação nos cenários legais preparados.
- Cenários adicionais: duração de proteção segundo iniciativa, retirada com e sem Passo, contenção a 2/10 m, empurrão seguido de aproximação inimiga, interrupção de preparação do boss, cura de aliado sem mana, ataque comum de Recuperação e guarda própria versus defesa gratuita.
- São ensaios controlados em memória: P=3, D=3, V=0 no conjurador, reserva elevada de HP/mana para isolar a execução; inimigos com V=0 e estresse V=3. Acertos são forçados e a resistência ao controle é forçada a falhar. Atributos/crescimento não reproduzem uma ficha inicial legal nem uma progressão completa. Os resultados numéricos servem para comparar fórmulas, não estimar chance de vitória. Reações especiais de NPC foram neutralizadas; os custos de oportunidade e a dependência da iniciativa foram examinados separadamente.
- Nenhuma ficha, regra de combate, catálogo de produção ou serviço foi alterado. A auditoria não concede habilidades aos jogadores.

## Onde Mobilidade realmente funciona hoje

1. **Retirada de um inimigo físico:** personagem com D=0 a 2 m do inimigo, inimigo com movimento de 6 m. Movimento normal leva o personagem a 8 m; o inimigo alcança 6 m e ataca a 2 m. Passo de 6 m seguido de movimento normal leva a 14 m; o inimigo chega a 6 m e não consegue atacar fisicamente. Reproduzido pelo motor.
2. **Sair de um golpe preparado:** se a ameaça depende de alcance/proximidade, afastamento suficiente pode fazê-la falhar. Não desfaz um acerto já resolvido nem substitui uma reação pendente.
3. **Reorganizar a distância:** aproxima ou afasta além do movimento normal; não há ataque de oportunidade genérico implementado. A técnica usa uma posição absoluta e mantém o movimento normal disponível.

**Limites:** o mapa padrão é uma linha de -30 a 30 m; ataques comuns mágicos alcançam 20 m. A maioria das cenas não tem objetivo territorial. Não há benefício automático de altura, flanco ou cobertura visual. Terreno conectado é um piloto, não uma promessa aplicável a toda masmorra. Nas missões de objetivos, as ações são próprias daquela modalidade; as magias de movimento não se convertem em progresso de escolta ou evacuação. `/acao fugir` já permite fuga da atividade sem exigir correr até uma saída. O Passo consome a ação: chegar perto do núcleo não permite interagir com ele naquele mesmo turno se a interação também exige ação.

**Casos de progressão ruim:** G69 repete G17 (75 mana, +1 defesa, recarga 3). G71/G73 mantêm +1 e ficam mais caros. G75 oferece +2 por 90 mana; G77/G79/G81/G83 mantêm +2 por 95/100/105/110. Para quem já conhece G75, não melhoram defesa nem duração. G80/G82 movem 20 m com recarga 2, mas custam 80/85. Para quem não aprendeu a versão anterior, uma posterior pode abrir acesso, porém continua sem novo papel tático.

## Destruição

Golpes concentrados têm função clara: mais dano numa ação e melhor retorno contra redução fixa de Vigor. A versão inicial G12 causa 125% por 125 mana; G34 chega a 205% por 325. O dano por mana piora, mas dano por ação pode melhorar — portanto não é correto declarar todo golpe caro inútil.

Áreas exigem alvos separados por no máximo 3 m e aplicam defesa, reação e Vigor individualmente. A propriedade exclusiva do atributo não é aplicada livremente a todos: existe sua regra própria de recarga e primeiro alvo elegível. Em Arena 1×1, não existe retorno de atingir vários. Na referência padronizada de dano comum 500: G20 faz 675 em um alvo por 150 mana; G21 faz 300 em cada um de dois, total 600, pelo mesmo custo. Com V=3 em cada alvo, G21 fez zero e G20 fez 375. Isso não significa que área nunca compensa: três alvos nos níveis altos e alvos com pouca redução mudam o resultado.

G02 é um atalho para o ataque mágico comum, que outras escolas também podem realizar com `/acao magia`. Recuperação sem G02 executou esse ataque no ensaio: 500 por 100 mana. Assim, a Rajada não diferencia muito a identidade ofensiva inicial.

**Rever:** parte dos oito marcos deve oferecer função nova (explosão contra alvo único, área com formato diferente, pressão sobre proteção ou preparação anunciada), com resistência e custos definidos. Apenas aumentar o multiplicador mantém o grimório repetitivo.

## Proteção

Absorção e guarda funcionam, mas dependem da ordem dos turnos. G03 aplicado no aliado que age logo depois do protetor foi apagado no começo da vez desse aliado, antes dos ataques inimigos. O mesmo ocorreu com G13. Para proteger através da fase inimiga, o aliado precisa ter sua próxima vez depois da ameaça. A duração atual é implementada conforme sua regra, mas torna muitas ações de suporte pouco intuitivas e às vezes desperdiçadas.

Usar G13 em si mesmo e usar `/acao defender` resultou na mesma perda de 500 HP diante de 1.000 de dano efetivo antes da defesa. G13 gastou 100 mana; defender gastou zero. Guarda tem valor ao proteger outro personagem, não oferece uma vantagem própria no autouso. Muralhas escalam a absorção e só protegem um golpe; Baluartes continuam metade do dano, variando principalmente custo e alcance. Na Arena, o autouso torna essa redundância mais evidente.

**Rever:** janela de duração que inclua uma ameaça real, interceptação limitada para proteger aliado, proteção coletiva menor ou proteção de área. Essas funções ainda não estão disponíveis por causa do nome da técnica.

## Controle

Contenção impede movimento, não impede ataque. A 2 m, o inimigo contido atacou; a 10 m, o inimigo estritamente físico não atacou. Contra magos dentro de 20 m, prender os pés não resolve o ataque à distância. Acerto e resistência são etapas distintas; imunidade de controle por três rodadas é aplicada mesmo quando o alvo resiste, impedindo repetição imediata por aliados.

Repulsão de 3 m levou o inimigo de 2 a 5 m. Na vez dele, voltou a 2 m e atacou. Os empurrões atuais chegam a 6 m, iguais ao movimento mínimo de muitos inimigos: afastamento sozinho frequentemente não tira a próxima ação ofensiva. **Uso real confirmado:** empurrar um boss interrompeu sua preparação tática ligada à posição. Controle continua podendo aplicar contenção/empurrão após acerto mesmo quando Vigor zera a pequena parcela de dano; não se deve confundir dano zero com ausência de controle.

**Rever:** uma seleção de funções distintas — interromper preparação, dificultar aproximação, limitar alcance, reduzir precisão ou criar zona temporária — em vez de nove versões de prender e nove de empurrar. Evitar perda repetida e irrestrita de turnos.

## Mobilidade: evasão e custo de ação

Evasão +1/+2 funciona, mas divide o teto +2 com outros bônus de defesa. Pode não acrescentar nada com bônus existentes. No exemplo de ataque +5 contra defesa 14, sem outros efeitos e dano efetivo 1.000: dano esperado normal 600; evasão +1, 550; evasão +2, 500; defender, 300. Isso mede apenas HP esperado: evitar um acerto também pode evitar consequências que a simples redução de dano não impede, então não é prova de inutilidade universal da evasão.

**Rever:** retirada defensiva, reposicionamento de aliado, avanço com ataque limitado, resposta a preparação e troca de posição seriam papéis distintos. Precisam ser programados e balanceados; atualmente o Passo apenas move o próprio conjurador e a Miragem apenas altera defesa. Não conceder ações extras indiscriminadas.

## Recuperação

A cura restaura de fato HP, mas somente de personagens conscientes e sem bloqueio clínico. Limite por conjurador: uma cura por expedição até NV34; duas do NV35 ao 79; três do NV80 em diante. Todas as versões compartilham esse limite, inclusive nas três salas da masmorra. Não revive, não dá alta e não recupera mana.

A descrição atual de `/tecnica` exige mana positiva no alvo, mas o motor permite curar aliado consciente com mana zero: reproduzido. É uma divergência de orientação. No teste de P=3, G18 recuperou 250 HP por 125 mana; G98, 537 por 290. Uma poção P01 restaura até 150 HP como ação bônus se houver estoque: as magias de cura competem com ela pelo resultado, mas gastam ação principal e recursos diferentes. A cura pode ser aplicada a aliados e não exige que estes tenham comprado a poção.

Resguardos são absorção igual à de Proteção em uma escala diferente; não representam tratamento, recuperação contínua ou limpeza de condições. Não há essas funções por interpretação narrativa.

**Rever:** cura imediata, tratamento de efeitos negativos e prevenção limitada, mantendo limites e regras clínicas. A escola precisa de decisões além de escolher cura maior ou escudo maior.

## Problemas transversais e prioridade de revisão

1. Remover escolhas sem ganho real: duplicatas de evasão e G82 diante de G80 já aprendido.
2. Rever duração de suporte e sua relação com iniciativa antes de aumentar os números.
3. Dar consequência objetiva ao movimento/controle: alcance, preparação, aliado resgatado ou zona. Sem situação no mapa, metros adicionais têm pouco valor.
4. Dar aos marcos funções diferentes; aprimoramentos puramente numéricos não deveriam consumir a maioria dos oito espaços permanentes de aprendizagem.
5. Definir orçamento de ação, mana, duração, alcance, resistência, recarga, teto e contrajogo para cada nova função. Custos e recargas compartilhadas não podem ser ignorados.
6. Validar separadamente PvE, Arena, grupo e masmorra de três ondas. Um efeito de área excelente em grupo pode ser uma escolha fraca em duelo.
7. A propriedade exclusiva do atributo tem gatilhos ofensivos: escudo, guarda e cura não acionam automaticamente esses mesmos efeitos. A identidade temática não concede efeitos novos de suporte. Considerar interações próprias e limitadas na revisão.
8. Preservar fichas e encontros iniciados em qualquer implementação futura; avaliar reescolha dos espaços afetados. Esta auditoria não alterou nada no servidor.

## Matriz completa — 91 técnicas

Todos os valores abaixo são os do catálogo atual. Recarga em rodadas, alcance em metros. “Pior” é relativo ao efeito de outra versão **já aprendida** e disponível na mesma situação; não presume que o personagem aprendeu todas as opções. Sucesso de execução não equivale a equilíbrio.

### Compartilhadas — 3 entradas

| ID | Técnica | NV | Mana | Alcance | Recarga | Efeito | Avaliação |
|---|---|---:|---:|---:|---:|---|---|
| G01 | Pulso | 1 | 25 | 20 | 0 | 50% do mágico comum, sem aprimoramento de projétil | Útil |
| G02 | Rajada | 1 | 100 | 20 | 0 | 100% do mágico comum | Útil, identidade fraca |
| G03 | Escudo | 1 | 100 | 10 | 2 | (100 + 100P) × 1; 1 golpe | Útil com risco de desperdício |

### Destruição — 17 entradas

| ID | Técnica | NV | Mana | Alcance | Recarga | Efeito | Avaliação |
|---|---|---:|---:|---:|---:|---|---|
| G12 | Impacto | 1 | 125 | 20 | 2 | 125% do dano mágico | Útil, repetitivo |
| G20 | Lança 5 | 5 | 150 | 20 | 2 | 135% do dano mágico | Útil, repetitivo |
| G21 | Leque 5 | 5 | 150 | 15 | 3 | 60% do dano mágico × até 2 alvos | Situacional |
| G22 | Lança 10 | 10 | 175 | 20 | 2 | 145% do dano mágico | Útil, repetitivo |
| G23 | Leque 10 | 10 | 175 | 15 | 3 | 64% do dano mágico × até 2 alvos | Situacional |
| G24 | Lança 20 | 20 | 200 | 20 | 2 | 155% do dano mágico | Útil, repetitivo |
| G25 | Leque 20 | 20 | 200 | 15 | 3 | 68% do dano mágico × até 2 alvos | Situacional |
| G26 | Lança 35 | 35 | 225 | 20 | 2 | 165% do dano mágico | Útil, repetitivo |
| G27 | Leque 35 | 35 | 225 | 15 | 3 | 72% do dano mágico × até 2 alvos | Situacional |
| G28 | Lança 50 | 50 | 250 | 20 | 2 | 175% do dano mágico | Útil, repetitivo |
| G29 | Leque 50 | 50 | 250 | 15 | 3 | 76% do dano mágico × até 2 alvos | Situacional |
| G30 | Lança 65 | 65 | 275 | 20 | 2 | 185% do dano mágico | Útil, repetitivo |
| G31 | Leque 65 | 65 | 275 | 15 | 3 | 80% do dano mágico × até 2 alvos | Situacional |
| G32 | Lança 80 | 80 | 300 | 20 | 2 | 195% do dano mágico | Útil, repetitivo |
| G33 | Leque 80 | 80 | 300 | 15 | 3 | 84% do dano mágico × até 3 alvos | Situacional |
| G34 | Lança 100 | 100 | 325 | 20 | 2 | 205% do dano mágico | Útil, repetitivo |
| G35 | Leque 100 | 100 | 325 | 15 | 3 | 88% do dano mágico × até 3 alvos | Situacional |

### Proteção — 17 entradas

| ID | Técnica | NV | Mana | Alcance | Recarga | Efeito | Avaliação |
|---|---|---:|---:|---:|---:|---|---|
| G13 | Guarda Aliada | 1 | 100 | 10 | 3 | 50% do dano após reduções; até a vez do alvo | Situacional; autouso redundante |
| G36 | Muralha 5 | 5 | 125 | 15 | 3 | (100 + 100P) × 1.25; 1 golpe | Útil com risco de desperdício |
| G37 | Baluarte 5 | 5 | 125 | 15 | 3 | 50% do dano após reduções; até a vez do alvo | Situacional; autouso redundante |
| G38 | Muralha 10 | 10 | 145 | 15 | 3 | (100 + 100P) × 1.4; 1 golpe | Útil com risco de desperdício |
| G39 | Baluarte 10 | 10 | 120 | 15 | 3 | 50% do dano após reduções; até a vez do alvo | Situacional; autouso redundante |
| G40 | Muralha 20 | 20 | 165 | 15 | 3 | (100 + 100P) × 1.55; 1 golpe | Útil com risco de desperdício |
| G41 | Baluarte 20 | 20 | 115 | 15 | 3 | 50% do dano após reduções; até a vez do alvo | Situacional; autouso redundante |
| G42 | Muralha 35 | 35 | 185 | 15 | 3 | (100 + 100P) × 1.7; 1 golpe | Útil com risco de desperdício |
| G43 | Baluarte 35 | 35 | 110 | 15 | 3 | 50% do dano após reduções; até a vez do alvo | Situacional; autouso redundante |
| G44 | Muralha 50 | 50 | 205 | 15 | 3 | (100 + 100P) × 1.85; 1 golpe | Útil com risco de desperdício |
| G45 | Baluarte 50 | 50 | 105 | 20 | 3 | 50% do dano após reduções; até a vez do alvo | Situacional; autouso redundante |
| G46 | Muralha 65 | 65 | 225 | 15 | 3 | (100 + 100P) × 2; 1 golpe | Útil com risco de desperdício |
| G47 | Baluarte 65 | 65 | 100 | 20 | 2 | 50% do dano após reduções; até a vez do alvo | Situacional; autouso redundante |
| G48 | Muralha 80 | 80 | 245 | 15 | 3 | (100 + 100P) × 2.15; 1 golpe | Útil com risco de desperdício |
| G49 | Baluarte 80 | 80 | 95 | 20 | 2 | 50% do dano após reduções; até a vez do alvo | Situacional; autouso redundante |
| G50 | Muralha 100 | 100 | 265 | 15 | 3 | (100 + 100P) × 2.3; 1 golpe | Útil com risco de desperdício |
| G51 | Baluarte 100 | 100 | 90 | 20 | 2 | 50% do dano após reduções; até a vez do alvo | Situacional; autouso redundante |

### Controle — 18 entradas

| ID | Técnica | NV | Mana | Alcance | Recarga | Efeito | Avaliação |
|---|---|---:|---:|---:|---:|---|---|
| G14 | Contenção | 1 | 100 | 15 | 3 | 25% do dano mágico; prende movimento | Situacional |
| G15 | Repulsão | 1 | 100 | 15 | 3 | 35% do dano mágico; empurra 3 m | Situacional |
| G52 | Prisão 5 | 5 | 100 | 20 | 3 | 25% do dano mágico; prende movimento | Situacional |
| G53 | Onda Repulsora 5 | 5 | 100 | 20 | 3 | 35% do dano mágico; empurra 3 m | Situacional |
| G54 | Prisão 10 | 10 | 115 | 20 | 3 | 29% do dano mágico; prende movimento | Situacional |
| G55 | Onda Repulsora 10 | 10 | 115 | 20 | 3 | 40% do dano mágico; empurra 3 m | Situacional |
| G56 | Prisão 20 | 20 | 130 | 20 | 3 | 32% do dano mágico; prende movimento | Situacional |
| G57 | Onda Repulsora 20 | 20 | 130 | 20 | 3 | 45% do dano mágico; empurra 4 m | Situacional |
| G58 | Prisão 35 | 35 | 145 | 20 | 3 | 35% do dano mágico; prende movimento | Situacional |
| G59 | Onda Repulsora 35 | 35 | 145 | 20 | 3 | 50% do dano mágico; empurra 4 m | Situacional |
| G60 | Prisão 50 | 50 | 160 | 20 | 3 | 39% do dano mágico; prende movimento | Situacional |
| G61 | Onda Repulsora 50 | 50 | 160 | 20 | 3 | 55% do dano mágico; empurra 5 m | Situacional |
| G62 | Prisão 65 | 65 | 175 | 20 | 3 | 43% do dano mágico; prende movimento | Situacional |
| G63 | Onda Repulsora 65 | 65 | 175 | 20 | 3 | 60% do dano mágico; empurra 5 m | Situacional |
| G64 | Prisão 80 | 80 | 190 | 20 | 3 | 46% do dano mágico; prende movimento | Situacional |
| G65 | Onda Repulsora 80 | 80 | 190 | 20 | 3 | 65% do dano mágico; empurra 6 m | Situacional |
| G66 | Prisão 100 | 100 | 205 | 20 | 3 | 49% do dano mágico; prende movimento | Situacional |
| G67 | Onda Repulsora 100 | 100 | 205 | 20 | 3 | 70% do dano mágico; empurra 6 m | Situacional |

### Mobilidade — 18 entradas

| ID | Técnica | NV | Mana | Alcance | Recarga | Efeito | Avaliação |
|---|---|---:|---:|---:|---:|---|---|
| G16 | Passo Ágil | 1 | 50 | 6 | 2 | até 6 m extras; ação principal | Situacional; progressão fraca |
| G17 | Véu Evasivo | 1 | 75 | 0 | 3 | +1 defesa; teto +2 | Revisão prioritária |
| G68 | Passo 5 | 5 | 50 | 8 | 2 | até 8 m extras; ação principal | Situacional; progressão fraca |
| G69 | Miragem 5 | 5 | 75 | 0 | 3 | +1 defesa; teto +2 | Duplicata do inicial G17 |
| G70 | Passo 10 | 10 | 55 | 10 | 2 | até 10 m extras; ação principal | Situacional; progressão fraca |
| G71 | Miragem 10 | 10 | 80 | 0 | 3 | +1 defesa; teto +2 | Pior que o inicial G17 |
| G72 | Passo 20 | 20 | 60 | 12 | 2 | até 12 m extras; ação principal | Situacional; progressão fraca |
| G73 | Miragem 20 | 20 | 85 | 0 | 3 | +1 defesa; teto +2 | Pior que o inicial G17 |
| G74 | Passo 35 | 35 | 65 | 14 | 2 | até 14 m extras; ação principal | Situacional; progressão fraca |
| G75 | Miragem 35 | 35 | 90 | 0 | 3 | +2 defesa; teto +2 | Revisão prioritária |
| G76 | Passo 50 | 50 | 70 | 16 | 2 | até 16 m extras; ação principal | Situacional; progressão fraca |
| G77 | Miragem 50 | 50 | 95 | 0 | 3 | +2 defesa; teto +2 | Pior que G75 se já aprendido |
| G78 | Passo 65 | 65 | 75 | 18 | 2 | até 18 m extras; ação principal | Situacional; progressão fraca |
| G79 | Miragem 65 | 65 | 100 | 0 | 3 | +2 defesa; teto +2 | Pior que G75 se já aprendido |
| G80 | Passo 80 | 80 | 80 | 20 | 2 | até 20 m extras; ação principal | Situacional; progressão fraca |
| G81 | Miragem 80 | 80 | 105 | 0 | 3 | +2 defesa; teto +2 | Pior que G75 se já aprendido |
| G82 | Passo 100 | 100 | 85 | 20 | 2 | até 20 m extras; ação principal | Pior que G80 se já aprendido |
| G83 | Miragem 100 | 100 | 110 | 0 | 3 | +2 defesa; teto +2 | Pior que G75 se já aprendido |

### Recuperação — 18 entradas

| ID | Técnica | NV | Mana | Alcance | Recarga | Efeito | Avaliação |
|---|---|---:|---:|---:|---:|---|---|
| G18 | Recomposição | 1 | 125 | 10 | 3 | (100 + 50P) × 1 HP | Útil, pouca variedade |
| G19 | Amparo | 1 | 75 | 10 | 2 | (100 + 100P) × 0.5; 1 golpe | Útil com risco de desperdício |
| G84 | Restauração 5 | 5 | 150 | 15 | 3 | (100 + 50P) × 1.1 HP | Útil, pouca variedade |
| G85 | Resguardo 5 | 5 | 100 | 15 | 3 | (100 + 100P) × 0.75; 1 golpe | Útil com risco de desperdício |
| G86 | Restauração 10 | 10 | 170 | 15 | 3 | (100 + 50P) × 1.25 HP | Útil, pouca variedade |
| G87 | Resguardo 10 | 10 | 110 | 15 | 3 | (100 + 100P) × 0.83; 1 golpe | Útil com risco de desperdício |
| G88 | Restauração 20 | 20 | 190 | 15 | 3 | (100 + 50P) × 1.4 HP | Útil, pouca variedade |
| G89 | Resguardo 20 | 20 | 120 | 15 | 3 | (100 + 100P) × 0.91; 1 golpe | Útil com risco de desperdício |
| G90 | Restauração 35 | 35 | 210 | 15 | 3 | (100 + 50P) × 1.55 HP | Útil, pouca variedade |
| G91 | Resguardo 35 | 35 | 130 | 15 | 3 | (100 + 100P) × 0.99; 1 golpe | Útil com risco de desperdício |
| G92 | Restauração 50 | 50 | 230 | 15 | 3 | (100 + 50P) × 1.7 HP | Útil, pouca variedade |
| G93 | Resguardo 50 | 50 | 140 | 15 | 3 | (100 + 100P) × 1.07; 1 golpe | Útil com risco de desperdício |
| G94 | Restauração 65 | 65 | 250 | 15 | 3 | (100 + 50P) × 1.85 HP | Útil, pouca variedade |
| G95 | Resguardo 65 | 65 | 150 | 15 | 3 | (100 + 100P) × 1.15; 1 golpe | Útil com risco de desperdício |
| G96 | Restauração 80 | 80 | 270 | 15 | 3 | (100 + 50P) × 2 HP | Útil, pouca variedade |
| G97 | Resguardo 80 | 80 | 160 | 15 | 3 | (100 + 100P) × 1.23; 1 golpe | Útil com risco de desperdício |
| G98 | Restauração 100 | 100 | 290 | 15 | 3 | (100 + 50P) × 2.15 HP | Útil, pouca variedade |
| G99 | Resguardo 100 | 100 | 170 | 15 | 3 | (100 + 100P) × 1.31; 1 golpe | Útil com risco de desperdício |

## Arquivos e reprodução

- Matriz CSV: `matriz-91-tecnicas-2026-11-17.csv`, uma linha por técnica com função, custo, limitação e proposta.
- Evidência JSON: `execucao-91-tecnicas-2026-11-17.json`, resultados por técnica em PvE/Arena e experimentos.
- Reproduzir as execuções: `node rpg/tools/audit_specialized_techniques.js`.
- Regenerar este relatório e o CSV: `python3 rpg/tools/build_technique_audit.py`.
- Fontes principais: `nodered/src/catalog.json`, `rules.js`, `specializations.js`, `arena.js`, `bestiary.js`, `creature-tactics.js`, `objectives.js` e `items.js`.
