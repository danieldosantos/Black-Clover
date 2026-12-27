# Combate 5e — versão de teste (regras, trajes, Arena e masmorras)

**Estado: protótipo. Não publicado, não anunciado e sem efeito no jogo.** Nada em `src/` foi alterado: `montar.js` copia o motor para uma pasta temporária e aplica as regras de teste. Se `src/` mudar nos trechos usados, a montagem falha.

## Regras testadas

| Tema | Regra |
|---|---|
| CA | Traje + melhoria por nível + equipamento; sem treino. Criaturas usam a CA da ficha |
| Traje leve | Física 10 + D; mágica 10 + I |
| Traje médio | Física 12 + D (até 2); mágica 10 + I (até 4) |
| Traje pesado | Física 14; mágica 11 + I (até 2). Exige F3 |
| Melhoria do traje | +1 no NV25, +2 no NV45, +3 no NV65 e +4 no NV85, sem custo |
| Proteções da loja | Continuam somando até +2 sobre o traje |
| Ataque | d20 + atributo + treino, como antes |
| CD | 8 + atributo + treino (antes, base 10) |
| Resistências | Treino em só duas: Destruição V/I, Proteção F/V, Controle D/I, Mobilidade D/F, Recuperação I/V. Sem 20 e 1 automáticos |
| Vigor | Cada ponto soma 10% ao HP de nível; não reduz mais o golpe |
| Criaturas | CA, HP, dano, atributos e resistências vêm de nível, função e ameaça (`perfis.js`). O nível é a mediana do grupo, limitada à faixa da criatura |
| Tamanho do grupo | Muda só a quantidade de criaturas |
| Difícil | HP ×1,3 e dano ×1,3 |
| Golpe preparado | Dano ×1,5 a mais, porque a criatura gasta um turno preparando |
| Masmorra | HP e dano das criaturas por portal: 1 ×0,85/×0,7; 2 ×0,75/×0,56; 3 ×0,8/×0,64. Chefe do núcleo mantém HP ×1,5 e dano ×1,15 |
| Masmorra sozinho | A última sala tem só o chefe |
| Arena | Dano físico ×0,9 e mágico ×0,7. O mago tem técnicas mais fortes e barreira |

O traje é escolha do jogador (`c.traje`). Sem escolha, vale o de maior soma de CA permitido pela Força. Ainda não existe comando para escolher: isso fica para a versão definitiva.

Só 39 das 251 criaturas tinham ficha no catálogo, com escalas incompatíveis entre si. Por isso as fichas saem de uma tabela por nível e função.

## Resultado

100 combates por cenário nas aventuras e 60 nas masmorras e na Arena, em cada versão, com o mesmo robô. A versão de teste foi medida com sementes que não entraram na calibração. Média simples dos cenários:

<!-- resumo -->
| Conteúdo | Vitórias atual | Vitórias teste | Quedas atual | Quedas teste |
|---|---|---|---|---|
| Aventura normal | 90,2% | 99,1% | 15,0% | 1,7% |
| Aventura difícil | 63,4% | 83,8% | 42,3% | 21,4% |
| Portal 1 | 73,0% | 92,0% | 29,8% | 11,2% |
| Portal 2 | 53,9% | 85,6% | 53,7% | 18,7% |
| Portal 3 | 7,5% | 71,7% | 93,6% | 33,8% |
| Demoníaca | 28,3% | 82,5% | 76,1% | 21,9% |
<!-- /resumo -->

### Aventuras

<!-- geral -->
| Cenário | Modo | Vitórias atual → teste | Quedas atual → teste | Rodadas | Acerto do jogador | Acerto do inimigo |
|---|---|---|---|---|---|---|
| NV1 x1 destruicao | normal | 96 → 97 | 4 → 3 | 8.5 → 6.3 | 32.6 → 43.9 | 29.8 → 39.7 |
| NV1 x1 fisico | normal | 100 → 99 | 0 → 1 | 8.3 → 7.9 | 35.2 → 42 | 29.1 → 31 |
| NV1 x1 destruicao | dificil | 90 → 78 | 10 → 22 | 13.4 → 8 | 31.6 → 42 | 30.3 → 38.2 |
| NV1 x1 fisico | dificil | 93 → 87 | 7 → 13 | 12.3 → 8.4 | 30.7 → 43.9 | 30.8 → 35.8 |
| NV1 x4 misto | normal | 94 → 100 | 11.3 → 0 | 8.8 → 6.4 | 43.5 → 49.9 | 34 → 45.2 |
| NV1 x4 misto | dificil | 83 → 98 | 27.3 → 4.3 | 12.8 → 8.1 | 41.9 → 51.4 | 31.7 → 42.4 |
| NV1 x8 misto | normal | 99 → 100 | 10.5 → 1 | 9.2 → 6 | 45.8 → 52 | 32.2 → 46.4 |
| NV1 x8 misto | dificil | 96 → 100 | 18.1 → 3.3 | 12.5 → 7.7 | 44.3 → 53.3 | 32.2 → 44.1 |
| NV20 x1 destruicao | normal | 79 → 97 | 21 → 3 | 10.8 → 5.5 | 59.8 → 59.4 | 32.8 → 59.4 |
| NV20 x1 fisico | normal | 89 → 97 | 11 → 3 | 8.1 → 6.3 | 35.4 → 59.7 | 31.7 → 31.9 |
| NV20 x1 destruicao | dificil | 63 → 78 | 37 → 22 | 7.9 → 6.5 | 53.9 → 59.7 | 32.3 → 55.5 |
| NV20 x1 fisico | dificil | 44 → 83 | 56 → 17 | 9.8 → 7.5 | 29.8 → 59.7 | 28.8 → 35.1 |
| NV20 x4 misto | normal | 90 → 99 | 20 → 2.3 | 9.7 → 6.8 | 64.9 → 64.1 | 30.9 → 47.2 |
| NV20 x4 misto | dificil | 48 → 72 | 61.3 → 36.8 | 12.9 → 9.8 | 63.6 → 62.6 | 31 → 46.9 |
| NV20 x8 misto | normal | 98 → 100 | 16.5 → 3 | 9 → 6.3 | 64.1 → 62.7 | 33.4 → 50.3 |
| NV20 x8 misto | dificil | 44 → 85 | 69.6 → 32.4 | 12.8 → 9 | 59.8 → 63.2 | 34.1 → 51.5 |
| NV50 x1 destruicao | normal | 95 → 99 | 5 → 1 | 6.7 → 4.4 | 60.6 → 69.4 | 33.5 → 51.8 |
| NV50 x1 fisico | normal | 87 → 100 | 13 → 0 | 7.8 → 5 | 36.3 → 68.8 | 30.6 → 31.8 |
| NV50 x1 destruicao | dificil | 63 → 87 | 37 → 13 | 7.1 → 5 | 56.3 → 73.6 | 36 → 60 |
| NV50 x1 fisico | dificil | 44 → 86 | 56 → 14 | 9.1 → 5.2 | 31.9 → 69.8 | 28.6 → 42.3 |
| NV50 x4 misto | normal | 93 → 100 | 12.5 → 1.8 | 7.8 → 5.5 | 70.5 → 72.6 | 37.1 → 58.6 |
| NV50 x4 misto | dificil | 59 → 80 | 52 → 27.3 | 12.3 → 8.1 | 67.5 → 72.7 | 35.1 → 58.3 |
| NV50 x8 misto | normal | 91 → 100 | 22.9 → 3.1 | 8.2 → 5.2 | 66.3 → 70.2 | 37.2 → 57.6 |
| NV50 x8 misto | dificil | 47 → 79 | 66.8 → 38.5 | 12.4 → 8 | 61.6 → 69.3 | 36.9 → 57.2 |
| NV100 x1 destruicao | normal | 100 → 97 | 0 → 3 | 4.9 → 4.3 | 60.9 → 67.2 | 42.3 → 63.6 |
| NV100 x1 fisico | normal | 86 → 100 | 14 → 0 | 6.8 → 4.6 | 37.1 → 63.2 | 35.3 → 46.9 |
| NV100 x1 destruicao | dificil | 84 → 98 | 16 → 2 | 7 → 4.7 | 46.3 → 64.9 | 41.3 → 65 |
| NV100 x1 fisico | dificil | 58 → 89 | 42 → 11 | 8.6 → 5.3 | 31.5 → 68.2 | 33.3 → 50 |
| NV100 x4 misto | normal | 74 → 100 | 32.5 → 1.3 | 8.2 → 5.9 | 68.8 → 66.4 | 39.7 → 68.8 |
| NV100 x4 misto | dificil | 71 → 69 | 38.3 → 41.5 | 12 → 8.5 | 64.5 → 68 | 38 → 65.9 |
| NV100 x8 misto | normal | 72 → 100 | 46.4 → 1.3 | 8.3 → 5.4 | 65.5 → 65.3 | 41.5 → 68.2 |
| NV100 x8 misto | dificil | 28 → 72 | 82.4 → 43.6 | 10.7 → 8.2 | 61.9 → 64.1 | 46.5 → 62.9 |
<!-- /geral -->

### Masmorras completas (três salas)

O robô descansa entre salas quando está abaixo de 70% de HP ou 50% de mana, até quatro vezes.

<!-- masmorra -->
| Cenário | Modo | Vitórias atual → teste | Quedas atual → teste | Rodadas | Acerto do jogador | Acerto do inimigo |
|---|---|---|---|---|---|---|
| Portal 1 NV20 x1 | normal | 8.3 → 83.3 | 91.7 → 16.7 | 23.9 → 14.7 | 60.3 → 60.1 | 37.5 → 57.2 |
| Portal 1 NV20 x4 | normal | 90 → 85 | 15.4 → 21.3 | 23.4 → 18.1 | 63.5 → 62.9 | 33.9 → 52.2 |
| Portal 1 NV20 x8 | normal | 100 → 96.7 | 2.5 → 10.2 | 20.3 → 15.8 | 63.4 → 62.6 | 34.4 → 52.8 |
| Portal 1 NV50 x1 | normal | 43.3 → 91.7 | 56.7 → 8.3 | 17.2 → 11.1 | 60.4 → 69.4 | 39.8 → 61.5 |
| Portal 1 NV50 x4 | normal | 96.7 → 95 | 10 → 8.8 | 19.4 → 14.3 | 68.4 → 71.7 | 37.1 → 57.5 |
| Portal 1 NV50 x8 | normal | 100 → 100 | 2.3 → 1.9 | 17.4 → 12.4 | 67.1 → 70 | 38.3 → 57.6 |
| Portal 2 NV50 x1 | dificil | 20 → 75 | 80 → 25 | 21.5 → 12.8 | 50.7 → 66.8 | 37.4 → 65.1 |
| Portal 2 NV50 x4 | dificil | 63.3 → 76.7 | 48.3 → 28.8 | 27.7 → 16.6 | 63.8 → 70.4 | 38.2 → 58.9 |
| Portal 2 NV50 x8 | dificil | 90 → 98.3 | 22.3 → 7.1 | 24.8 → 14.1 | 62.6 → 70.9 | 37 → 58.7 |
| Portal 2 NV75 x1 | dificil | 26.7 → 86.7 | 73.3 → 13.3 | 20 → 13.3 | 50.1 → 68.3 | 46.8 → 61.5 |
| Portal 2 NV75 x4 | dificil | 55 → 76.7 | 55.8 → 31.7 | 26.5 → 17.4 | 62.2 → 70.1 | 43.7 → 61.3 |
| Portal 2 NV75 x8 | dificil | 68.3 → 100 | 42.7 → 6 | 24.3 → 14.4 | 60.8 → 69.7 | 43.9 → 61.1 |
| Portal 3 NV75 x1 | dificil | 5 → 61.7 | 95 → 38.3 | 22.3 → 13.9 | 51.8 → 65.7 | 45.9 → 63 |
| Portal 3 NV75 x4 | dificil | 8.3 → 50 | 91.7 → 55.8 | 32.1 → 18.6 | 62.1 → 70 | 44.6 → 60 |
| Portal 3 NV75 x8 | dificil | 11.7 → 88.3 | 92.7 → 22.9 | 28.8 → 16.2 | 61.8 → 69.6 | 44.7 → 60.8 |
| Portal 3 NV100 x1 | dificil | 13.3 → 73.3 | 86.7 → 26.7 | 19.7 → 14.2 | 48.4 → 62.2 | 44.7 → 66 |
| Portal 3 NV100 x4 | dificil | 1.7 → 70 | 98.3 → 37.9 | 26.2 → 19 | 64.3 → 65.1 | 45.5 → 66.6 |
| Portal 3 NV100 x8 | dificil | 5 → 86.7 | 97.5 → 21 | 27.1 → 16.3 | 61.6 → 64.9 | 43.7 → 65.6 |
| Demoníaca NV50 x4 | dificil | 38.3 → 80 | 66.7 → 25 | 31.4 → 18.5 | 62.5 → 69 | 52.9 → 64 |
| Demoníaca NV100 x4 | dificil | 18.3 → 85 | 85.4 → 18.8 | 28.5 → 17.7 | 60.8 → 63.9 | 56 → 72.3 |
<!-- /masmorra -->

### Arena

<!-- arena -->
| Duelo (A × B) | A vence, atual → teste | Rodadas | Acerto de A | Acerto de B | Quem começa vence |
|---|---|---|---|---|---|
| NV1 destruicao × destruicao | 50 → 41.7 | 7.6 → 8.2 | 30.1 → 39.6 | 27.5 → 41 | 61.7 → 56.7 |
| NV1 fisico × fisico | 46.7 → 45 | 12.9 → 10.1 | 31.6 → 34.9 | 30.4 → 35.2 | 53.3 → 55 |
| NV1 destruicao × fisico | 21.7 → 56.7 | 8.3 → 7.7 | 35.1 → 48.5 | 32.4 → 39.1 | 78.3 → 41.7 |
| NV20 destruicao × destruicao | 53.3 → 58.3 | 4.6 → 10.7 | 45.3 → 67.7 | 47.1 → 60.7 | 56.7 → 55 |
| NV20 fisico × fisico | 41.7 → 48.3 | 7.1 → 6.4 | 28.9 → 32.6 | 33.5 → 33.3 | 53.3 → 60 |
| NV20 destruicao × fisico | 80 → 60 | 3.2 → 4.7 | 61.2 → 54.4 | 70.3 → 71.5 | 66.7 → 60 |
| NV50 destruicao × destruicao | 50 → 50 | 2.9 → 18.6 | 45.2 → 72.2 | 45.2 → 68.5 | 46.7 → 51.7 |
| NV50 fisico × fisico | 43.3 → 46.7 | 4.8 → 3.2 | 27.4 → 44.4 | 30.1 → 47.1 | 56.7 → 61.7 |
| NV50 destruicao × fisico | 28.3 → 46.7 | 2.1 → 3.1 | 73.9 → 84.5 | 84.2 → 77.5 | 73.3 → 70 |
| NV100 destruicao × destruicao | 61.7 → 38.3 | 2.8 → 4.6 | 51.7 → 68.4 | 38.8 → 71.5 | 43.3 → 60 |
| NV100 fisico × fisico | 28.3 → 40 | 4.4 → 3.6 | 25.8 → 40.7 | 36 → 42.5 | 70 → 60 |
| NV100 destruicao × fisico | 63.3 → 75 | 1.7 → 2 | 76.8 → 84.3 | 87.3 → 85.9 | 60 → 75 |
| NV20 × NV25 destruicao | 25 → 3.3 | 3.3 → 9.6 | 42.1 → 58.3 | 50.3 → 70.6 | 35 → 20 |
| NV50 × NV60 destruicao | 45 → 35 | 2.9 → 18.3 | 40.6 → 69 | 48.1 → 71.6 | 53.3 → 58.3 |
| NV20 × NV50 destruicao | 0 → 0 | 1.3 → 1.3 | 30.8 → 52.1 | 80 → 80 | 60 → 45 |
<!-- /arena -->

### Efeito dos atributos (grupo de 4, normal)

Todos os outros atributos ficam fixos: F3 D2 V1 P3 I2 M2. No NV50 e NV100 isso é treino abaixo do esperado, de propósito.

<!-- atributo -->
| Cenário | Modo | Vitórias atual → teste | Quedas atual → teste | Rodadas | Acerto do jogador | Acerto do inimigo |
|---|---|---|---|---|---|---|
| NV20 x4 V0 | normal | 83 → 97 | 27.3 → 6.5 | 9.4 → 7.9 | 49.7 → 56.3 | 38.1 → 33.9 |
| NV20 x4 V3 | normal | 58 → 100 | 53.8 → 2.3 | 9.7 → 7.9 | 48.3 → 57.4 | 39.4 → 36.4 |
| NV20 x4 V5 | normal | 76 → 100 | 38.3 → 1.8 | 9.9 → 7 | 49.4 → 56.7 | 36.2 → 36.7 |
| NV20 x4 D0 I0 | normal | 50 → 91 | 60.3 → 15.3 | 9.4 → 8.5 | 54.9 → 51 | 49.4 → 39.7 |
| NV20 x4 D3 I3 | normal | 74 → 100 | 36.5 → 0.5 | 9.9 → 6 | 44.1 → 64.5 | 32.6 → 34.8 |
| NV20 x4 D5 I5 | normal | 86 → 100 | 22 → 0.5 | 11.2 → 5.4 | 33.1 → 66.5 | 21.3 → 25.7 |
| NV50 x4 V0 | normal | 86 → 58 | 22 → 49 | 9.3 → 9.6 | 49 → 50.5 | 38.6 → 44.1 |
| NV50 x4 V3 | normal | 81 → 81 | 27 → 24.3 | 9 → 10.1 | 49.9 → 53.9 | 40 → 43.9 |
| NV50 x4 V5 | normal | 69 → 93 | 42.3 → 10 | 10.1 → 9.5 | 46.2 → 52.9 | 39.2 → 43.8 |
| NV50 x4 D0 I0 | normal | 61 → 23 | 48.3 → 80.3 | 9.5 → 9.8 | 56.5 → 49.7 | 52.6 → 54.5 |
| NV50 x4 D3 I3 | normal | 81 → 88 | 24.8 → 16.5 | 9.1 → 8.3 | 46.2 → 58.2 | 35.2 → 43.2 |
| NV50 x4 D5 I5 | normal | 85 → 100 | 22.8 → 4.5 | 11.5 → 6.7 | 34 → 63 | 20.9 → 35.7 |
| NV100 x4 V0 | normal | 73 → 39 | 35 → 67 | 9.5 → 8.9 | 49.6 → 43.8 | 38.4 → 59.6 |
| NV100 x4 V3 | normal | 73 → 74 | 37.3 → 29.8 | 9.9 → 8.7 | 47.5 → 44 | 38 → 59.6 |
| NV100 x4 V5 | normal | 61 → 85 | 50.2 → 19.8 | 9.9 → 8.8 | 46.8 → 44.6 | 36.5 → 58.8 |
| NV100 x4 D0 I0 | normal | 42 → 40 | 66.3 → 65 | 8.2 → 10.2 | 55.9 → 39.2 | 54.5 → 59.2 |
| NV100 x4 D3 I3 | normal | 70 → 89 | 39 → 15 | 9.3 → 8.4 | 43.5 → 51.9 | 33.5 → 48.1 |
| NV100 x4 D5 I5 | normal | 67 → 100 | 40.5 → 0 | 10.7 → 5.5 | 32.2 → 56.3 | 23.8 → 40.6 |
<!-- /atributo -->

### Equipamento e níveis desiguais

<!-- outros -->
| Cenário | Modo | Vitórias atual → teste | Quedas atual → teste | Rodadas | Acerto do jogador | Acerto do inimigo |
|---|---|---|---|---|---|---|
| NV50 x4 sem proteção | normal | 90 → 100 | 18 → 1.5 | 8.9 → 5.6 | 67.4 → 72.1 | 38.3 → 54.9 |
| NV50 x4 com C25 (+2/+2) | normal | 99 → 100 | 6.5 → 0.5 | 8 → 5.4 | 68.8 → 70.5 | 27.4 → 44.1 |
| Níveis 1, 20, 20, 20 | normal | 95 → 78 | 10.3 → 30.5 | 7.6 → 9.9 | 59.2 → 55.7 | 33 → 51.1 |
| Níveis 20, 50, 50, 50 | normal | 95 → 100 | 11.8 → 0.8 | 7.7 → 4.5 | 66.5 → 72.1 | 30.5 → 48.5 |
<!-- /outros -->

## Defeitos encontrados no motor atual

Dois erros paravam o turno dos demônios em `src/specialization-tactics.js` (escolha de técnica de controle e interceptação entre inimigos): 119 de 160 masmorras demoníacas simuladas terminavam em erro. Corrigidos em `src/` em 27/12/2026, com `tests/demon-turn.test.js`. As medições acima usaram cópias já corrigidas.

## Limites e pendências

- Margem aproximada de ±10 pontos nas aventuras e ±13 nas masmorras e na Arena. O robô não usa toda a tática humana, nem poções, espíritos ou combinações.
- D e I zerados em nível alto continuam muito arriscados, mesmo com traje.
- Duelo no NV50 e NV100 entre mago e físico ainda acaba em 2 ou 3 rodadas; quem começa leva vantagem.
- Portal 3 com quatro personagens de NV75 vence 50%; é o cenário mais apertado das masmorras.
- **Não calibrados:** missões de despertar e expedições Q27/Q28, que têm multiplicadores próprios.
- A versão definitiva precisa de comando de traje, marcador por encontro para preservar lutas em andamento, migração do HP das fichas e revisão dos textos de ajuda e de risco.

## Testes

`regras.test.js`: 14 de 14. Dos 38 arquivos de teste de combate existentes, 16 já falham no motor atual e continuam falhando na cópia. Outros 7 passam a falhar só na cópia: `basic-attacks`, `bestiary`, `defense`, `enemy-pressure`, `mana-control`, `medical` e `open-party`. Eles verificam as regras trocadas; em `mana-control` a diferença é o ajuste de dano da Arena. Todos teriam de ser reescritos na versão definitiva.

## Reproduzir

```bash
node --test regras.test.js
node simular.js 100 gerais.json geral,atributo,equipamento,desigual
node simular.js 60 novos.json arena,masmorra,demoniaca
node relatorio.js gerais.json novos.json gerais.json novos.json
SO_TESTE=1 node simular.js 40 "" geral   # calibração rápida
```
