# Combate no estilo D&D 5e

Regras em vigor nos novos encontros. Uma luta que já estava aberta na virada termina nas regras em que começou.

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

HP, defesas e dano das criaturas dependem do nível, da função e da ameaça delas. Não são mais calculados pelos atributos, pelo equipamento ou pelo HP do grupo: melhorar a ficha melhora de verdade o resultado. Bater menos vezes e com mais força é esperado, assim como receber golpes mais pesados. A dificuldade de quests, aventuras e masmorras acompanha o nível mediano e o tamanho do grupo. Sozinho, também considera a especialização: Proteção e Recuperação enfrentam criaturas um pouco mais leves. O golpe preparado, sempre anunciado um turno antes, causa 225% do dano comum: saia do alcance, defenda ou interrompa.

Nas masmorras, as duas primeiras salas também desgastam e o chefe luta com força inteira mesmo contra um jogador só. O receptáculo demoníaco usa a força da sala, não o nível antigo da ficha copiada. Nas demoníacas, a dificuldade oculta vai de 1 a 4.

Contra criaturas em quests, masmorras e aventuras, `/reagir barreira` segura no máximo 60% do golpe. A Arena, os despertares e os rituais não têm esse limite.

Técnicas que ignoravam parte do Vigor agora causam dano perfurante: um bônus de dano de um quarto daquela porcentagem.
