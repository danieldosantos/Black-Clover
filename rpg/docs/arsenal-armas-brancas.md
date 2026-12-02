# Arsenal de armas brancas

## Como usar
No Mercado do Reino, consulte `/arsenal` e `/item W12`, depois envie `/comprar W12 1`. Em Fichas e Esquadrões, use `/equipar W12`. É preciso possuir a arma e cumprir seu nível. Há somente um espaço de arma/foco; equipar outra arma substitui a anterior, sem destruir o item. Não é possível trocar equipamentos durante encontros, inscrições ou treino ativo.

## Bônus e dano
Todas as armas do arsenal concedem **+1 no acerto físico**, dentro do teto de +2 de acerto por equipamentos. Ao acertar um ataque físico básico, comum ou acelerado, a arma equipada acrescenta o dado indicado. Não altera ataques mágicos, técnicas mágicas, combinações ou ativações de outros itens.

A rolagem é adicional ao dano físico existente. O básico divide o dano base pela metade e depois soma o dado inteiro. Some o dado após os multiplicadores de Ki/Zetten e controle de mana, antes de Vigor, barreiras, escudos e outras reduções. O dado não garante dano mínimo nem ignora proteção. Não gasta mana nem cria uma ação adicional. Socos e chutes sem arma continuam com os danos atuais; para lutar sem a arma, desequipe antes do encontro. Enquanto a arma estiver equipada, os comandos físicos utilizam seu bônus; a descrição livre não muda isso.

Dano comum com arma = dano físico da ficha após modificadores + dado da arma + bônus fixos válidos; depois aplique as reduções. Exemplo de nível 1, Força 1 e adaga: 250 + 1d4. Se sair 3, são 253 de dano bruto; contra Vigor 1, restam 153 antes de outras proteções. Um golpe básico nas mesmas condições causa 125 + 3 = 128 bruto.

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
