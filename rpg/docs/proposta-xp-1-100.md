# Tabela de XP do nível 1 ao 100

**Situação:** o administrador escolheu a **opção normal**. As colunas da opção rápida ficam só para comparação. O código está em `nodered/src/progression.js`.

## Como funciona

1. Cada missão paga um **XP fixo**, calculado pelo nível mínimo dela: 50 + 5 × nível mínimo.
2. O tipo ajusta esse valor: normal 70%, difícil 100%, repetível 60%.
3. A exigência de cada nível cresce, então o jogador precisa avançar para missões melhores.
4. **Missão abaixo do nível rende menos:** até 10 níveis de diferença, 100%; de 11 a 20, 60%; de 21 a 30, 30%; acima de 30, 10%.
5. **Bônus de grupo:** +5% por companheiro que terminar a missão, até +20%.
6. Encontros livres, eventos e masmorras acompanham o nível do personagem.
7. Vitória parcial continua pagando metade. Morrer não tira XP.
8. XP em dobro de fim de semana, Natal e ano-novo continua como hoje.
9. Níveis atuais são preservados. O XP já guardado vira a mesma porcentagem na regra nova.

## Simulação: vitórias do nível 1 ao 100

Sempre fazendo a melhor missão disponível, sem bônus de grupo e supondo a patente exigida.

| Cenário | Opção normal | Opção rápida |
|---|---|---|
| Melhor missão, sem dobro | 485 | 252 |
| Melhor missão, sempre com XP em dobro | 244 | 127 |
| Só missões repetíveis (R01 a R21) | 776 | 404 |
| Só masmorras de nível 1 | 301 | 157 |

Para o Trevor, do 91 ao 100: 110 vitórias na normal e 55 na rápida. Para Raiyami, do 50 ao 100: 376 e 189.

## XP exigido por nível

"Vitórias previstas" considera missão difícil adequada ao nível, na opção normal.

| Nível | XP hoje | XP novo | XP acumulado | Vitórias previstas | XP na opção rápida |
|---|---|---|---|---|---|
| 1 → 2 | 3 | 40 | 40 | 1 | 40 |
| 2 → 3 | 6 | 60 | 100 | 1 | 60 |
| 3 → 4 | 9 | 65 | 165 | 1 | 65 |
| 4 → 5 | 12 | 70 | 235 | 1 | 70 |
| 5 → 6 | 15 | 75 | 310 | 1 | 75 |
| 6 → 7 | 18 | 80 | 390 | 1 | 80 |
| 7 → 8 | 21 | 85 | 475 | 1 | 85 |
| 8 → 9 | 24 | 90 | 565 | 1 | 90 |
| 9 → 10 | 27 | 95 | 660 | 1 | 95 |
| 10 → 11 | 30 | 100 | 760 | 1 | 100 |
| 11 → 12 | 33 | 185 | 945 | 2 | 105 |
| 12 → 13 | 36 | 190 | 1.135 | 2 | 110 |
| 13 → 14 | 39 | 195 | 1.330 | 2 | 115 |
| 14 → 15 | 42 | 200 | 1.530 | 2 | 120 |
| 15 → 16 | 45 | 205 | 1.735 | 2 | 125 |
| 16 → 17 | 48 | 210 | 1.945 | 2 | 130 |
| 17 → 18 | 51 | 215 | 2.160 | 2 | 135 |
| 18 → 19 | 54 | 220 | 2.380 | 2 | 140 |
| 19 → 20 | 57 | 225 | 2.605 | 2 | 145 |
| 20 → 21 | 60 | 270 | 2.875 | 2 | 150 |
| 21 → 22 | 63 | 275 | 3.150 | 2 | 155 |
| 22 → 23 | 66 | 285 | 3.435 | 2 | 160 |
| 23 → 24 | 69 | 290 | 3.725 | 2 | 165 |
| 24 → 25 | 72 | 295 | 4.020 | 2 | 170 |
| 25 → 26 | 75 | 305 | 4.325 | 2 | 175 |
| 26 → 27 | 78 | 310 | 4.635 | 2 | 180 |
| 27 → 28 | 81 | 315 | 4.950 | 2 | 185 |
| 28 → 29 | 84 | 325 | 5.275 | 2 | 190 |
| 29 → 30 | 87 | 330 | 5.605 | 2 | 195 |
| 30 → 31 | 90 | 360 | 5.965 | 2 | 200 |
| 31 → 32 | 93 | 555 | 6.520 | 3 | 280 |
| 32 → 33 | 96 | 565 | 7.085 | 3 | 285 |
| 33 → 34 | 99 | 580 | 7.665 | 3 | 290 |
| 34 → 35 | 102 | 595 | 8.260 | 3 | 300 |
| 35 → 36 | 105 | 605 | 8.865 | 3 | 305 |
| 36 → 37 | 108 | 620 | 9.485 | 3 | 310 |
| 37 → 38 | 111 | 635 | 10.120 | 3 | 320 |
| 38 → 39 | 114 | 645 | 10.765 | 3 | 325 |
| 39 → 40 | 117 | 660 | 11.425 | 3 | 330 |
| 40 → 41 | 120 | 675 | 12.100 | 3 | 340 |
| 41 → 42 | 123 | 690 | 12.790 | 3 | 345 |
| 42 → 43 | 126 | 710 | 13.500 | 3 | 355 |
| 43 → 44 | 129 | 725 | 14.225 | 3 | 365 |
| 44 → 45 | 132 | 740 | 14.965 | 3 | 370 |
| 45 → 46 | 135 | 760 | 15.725 | 3 | 380 |
| 46 → 47 | 138 | 775 | 16.500 | 3 | 390 |
| 47 → 48 | 141 | 790 | 17.290 | 3 | 395 |
| 48 → 49 | 144 | 810 | 18.100 | 3 | 405 |
| 49 → 50 | 147 | 825 | 18.925 | 3 | 415 |
| 50 → 51 | 150 | 830 | 19.755 | 3 | 420 |
| 51 → 52 | 153 | 1.385 | 21.140 | 5 | 695 |
| 52 → 53 | 156 | 1.415 | 22.555 | 5 | 710 |
| 53 → 54 | 159 | 1.450 | 24.005 | 5 | 725 |
| 54 → 55 | 162 | 1.485 | 25.490 | 5 | 745 |
| 55 → 56 | 165 | 1.515 | 27.005 | 5 | 760 |
| 56 → 57 | 168 | 1.550 | 28.555 | 5 | 775 |
| 57 → 58 | 171 | 1.585 | 30.140 | 5 | 795 |
| 58 → 59 | 174 | 1.615 | 31.755 | 5 | 810 |
| 59 → 60 | 177 | 1.650 | 33.405 | 5 | 825 |
| 60 → 61 | 180 | 1.655 | 35.060 | 5 | 830 |
| 61 → 62 | 183 | 1.660 | 36.720 | 5 | 835 |
| 62 → 63 | 186 | 1.665 | 38.385 | 5 | 840 |
| 63 → 64 | 189 | 1.690 | 40.075 | 5 | 845 |
| 64 → 65 | 192 | 1.730 | 41.805 | 5 | 865 |
| 65 → 66 | 195 | 1.770 | 43.575 | 5 | 885 |
| 66 → 67 | 198 | 1.810 | 45.385 | 5 | 905 |
| 67 → 68 | 201 | 1.845 | 47.230 | 5 | 925 |
| 68 → 69 | 204 | 1.885 | 49.115 | 5 | 945 |
| 69 → 70 | 207 | 1.925 | 51.040 | 5 | 965 |
| 70 → 71 | 210 | 1.930 | 52.970 | 5 | 970 |
| 71 → 72 | 213 | 2.950 | 55.920 | 8 | 1.475 |
| 72 → 73 | 216 | 3.020 | 58.940 | 8 | 1.510 |
| 73 → 74 | 219 | 3.095 | 62.035 | 8 | 1.550 |
| 74 → 75 | 222 | 3.165 | 65.200 | 8 | 1.585 |
| 75 → 76 | 225 | 3.235 | 68.435 | 8 | 1.620 |
| 76 → 77 | 228 | 3.305 | 71.740 | 8 | 1.655 |
| 77 → 78 | 231 | 3.380 | 75.120 | 8 | 1.690 |
| 78 → 79 | 234 | 3.450 | 78.570 | 8 | 1.725 |
| 79 → 80 | 237 | 3.520 | 82.090 | 8 | 1.760 |
| 80 → 81 | 240 | 3.525 | 85.615 | 8 | 1.765 |
| 81 → 82 | 243 | 3.530 | 89.145 | 8 | 1.770 |
| 82 → 83 | 246 | 3.535 | 92.680 | 8 | 1.775 |
| 83 → 84 | 249 | 3.540 | 96.220 | 8 | 1.780 |
| 84 → 85 | 252 | 3.560 | 99.780 | 8 | 1.785 |
| 85 → 86 | 255 | 3.640 | 103.420 | 8 | 1.820 |
| 86 → 87 | 258 | 3.720 | 107.140 | 8 | 1.860 |
| 87 → 88 | 261 | 3.800 | 110.940 | 8 | 1.900 |
| 88 → 89 | 264 | 3.880 | 114.820 | 8 | 1.940 |
| 89 → 90 | 267 | 3.960 | 118.780 | 8 | 1.980 |
| 90 → 91 | 270 | 3.965 | 122.745 | 8 | 1.985 |
| 91 → 92 | 273 | 5.535 | 128.280 | 12 | 2.770 |
| 92 → 93 | 276 | 5.665 | 133.945 | 12 | 2.835 |
| 93 → 94 | 279 | 5.800 | 139.745 | 12 | 2.900 |
| 94 → 95 | 282 | 5.935 | 145.680 | 12 | 2.970 |
| 95 → 96 | 285 | 6.065 | 151.745 | 12 | 3.035 |
| 96 → 97 | 288 | 6.200 | 157.945 | 12 | 3.100 |
| 97 → 98 | 291 | 6.335 | 164.280 | 12 | 3.170 |
| 98 → 99 | 294 | 6.465 | 170.745 | 12 | 3.235 |
| 99 → 100 | 297 | 6.600 | 177.345 | 12 | 3.300 |

## XP de cada missão

Valor cheio, até 10 níveis acima do mínimo. Missões com 0 já não pagam XP hoje e continuam assim.

| ID | Missão | Mínimo | Patente | Tipo | XP por vitória |
|---|---|---|---|---|---|
| Q01 | Patrulha de Hage | NV1 | Aprendiz | Normal | 40 |
| Q02 | Suprimentos da fronteira | NV1 | Aprendiz | Normal | 40 |
| Q03 | Colheita ameaçada | NV1 | Aprendiz | Normal | 40 |
| Q04 | Passagem do desfiladeiro | NV2 | Aprendiz | Normal | 40 |
| Q05 | Arquivo selado | NV2 | Aprendiz | Normal | 40 |
| Q06 | Defesa de Kikka | NV2 | Aprendiz | Difícil | 60 |
| Q07 | Feras da nascente | NV3 | Aprendiz | Normal | 45 |
| Q08 | Ruptura da barreira | NV3 | Aprendiz | Difícil | 65 |
| Q09 | Comboio real | NV3 | Aprendiz | Difícil | 65 |
| Q10 | Fortaleza clandestina | NV4 | Aprendiz | Difícil | 70 |
| Q11 | Cerco à torre | NV5 | Aprendiz | Difícil | 75 |
| Q12 | Proteção de Clover | NV5 | Aprendiz | Difícil | 75 |
| Q13 | Incursão na fronteira | NV10 | Cavaleiro Júnior — 5ª classe | Difícil | 100 |
| Q14 | Ameaça dos selos | NV20 | Cavaleiro Júnior — 5ª classe | Difícil | 150 |
| Q15 | Defesa das províncias | NV30 | Cavaleiro Intermediário — 5ª classe | Difícil | 200 |
| Q16 | Proteção dos arquivos reais | NV40 | Cavaleiro Intermediário — 5ª classe | Difícil | 250 |
| Q17 | Cerco regional | NV50 | Cavaleiro Sênior — 5ª classe | Difícil | 300 |
| Q18 | Defesa da capital | NV60 | Cavaleiro Sênior — 5ª classe | Difícil | 350 |
| Q19 | Conspiração dos generais | NV70 | Cavaleiro Sênior — 5ª classe | Difícil | 400 |
| Q20 | Crise dos reinos | NV80 | Grande Cavaleiro Mágico | Difícil | 450 |
| Q21 | Prova de sucessão | NV90 | Grande Cavaleiro Mágico | Difícil | 500 |
| Q22 | Última defesa de Clover | NV100 | Grande Cavaleiro Mágico | Difícil | 550 |
| R01 | Patrulha da Fronteira | NV1 | Aprendiz | Repetível | 35 |
| R02 | Escolta de Suprimentos | NV5 | Aprendiz | Repetível | 45 |
| R03 | Ninho de Feras | NV10 | Cavaleiro Júnior — 5ª classe | Repetível | 60 |
| R04 | Estrada Bloqueada | NV15 | Cavaleiro Júnior — 5ª classe | Repetível | 75 |
| R05 | Ruínas do Selo | NV20 | Cavaleiro Júnior — 5ª classe | Repetível | 90 |
| R06 | Caçada ao Saqueador | NV25 | Cavaleiro Júnior — 5ª classe | Repetível | 105 |
| R07 | Guarda da Ponte | NV30 | Cavaleiro Intermediário — 5ª classe | Repetível | 120 |
| R08 | Mina Contaminada | NV35 | Cavaleiro Intermediário — 5ª classe | Repetível | 135 |
| R09 | Torre Abandonada | NV40 | Cavaleiro Intermediário — 5ª classe | Repetível | 150 |
| R10 | Confronto na Floresta | NV45 | Cavaleiro Intermediário — 5ª classe | Repetível | 165 |
| R11 | Círculo de Pedras | NV50 | Cavaleiro Sênior — 5ª classe | Repetível | 180 |
| R12 | Ataque ao Comboio | NV55 | Cavaleiro Sênior — 5ª classe | Repetível | 195 |
| R13 | Defesa do Vilarejo | NV60 | Cavaleiro Sênior — 5ª classe | Repetível | 210 |
| R14 | Cripta dos Ecos | NV65 | Cavaleiro Sênior — 5ª classe | Repetível | 225 |
| R15 | Fenda de Mana | NV70 | Cavaleiro Sênior — 5ª classe | Repetível | 240 |
| R16 | Cerco à Fortaleza | NV75 | Grande Cavaleiro Mágico | Repetível | 255 |
| R17 | Incursão ao Submundo | NV80 | Grande Cavaleiro Mágico | Repetível | 270 |
| R18 | Guardiões do Abismo | NV85 | Grande Cavaleiro Mágico | Repetível | 285 |
| R19 | Tempestade Arcana | NV90 | Grande Cavaleiro Mágico | Repetível | 300 |
| R20 | Portão do Limiar | NV95 | Grande Cavaleiro Mágico | Repetível | 315 |
| R21 | Última Patrulha | NV100 | Grande Cavaleiro Mágico | Repetível | 330 |
| O01 | Abrigo de Hage | NV1 | Aprendiz | Normal | 40 |
| O02 | Rastro dos Saqueadores | NV1 | Aprendiz | Normal | 40 |
| O03 | Caravana Perdida | NV1 | Aprendiz | Normal | 40 |
| Q23 | Vestígio do Submundo — Inferior | NV25 | Aprendiz | Repetível | 105 |
| Q24 | Vestígio do Submundo — Intermediário | NV50 | Aprendiz | Repetível | 180 |
| Q25 | Vestígio do Submundo — Superior | NV75 | Aprendiz | Repetível | 255 |
| Q26 | Vestígio do Submundo — Supremo | NV100 | Grande Cavaleiro Mágico | Repetível | 330 |
| Q27 | Vigília dos reencarnados | NV60 | Aprendiz | Difícil | 0 |
| Q28 | O Olho da memória élfica | NV70 | Aprendiz | Difícil | 0 |
| Q29 | Raid · Zagred e o eco das palavras | NV75 | Aprendiz | Difícil | 0 |
| Q30 | Raid · Megicula e a câmara dos selos | NV85 | Aprendiz | Difícil | 0 |
| Q31 | Raid · Lucifero na fronteira | NV95 | Aprendiz | Difícil | 0 |

## XP de encontros livres, eventos e masmorras

Valores para o nível do personagem. A masmorra N3 exige NV71.

| Nível | Livre normal (40%) | Livre difícil (60%) | Evento apoio (70%) | Evento operação (100%) | Masmorra N1 (150%) | N2 (200%) | N3 (250%) | Demoníaca (300%) |
|---|---|---|---|---|---|---|---|---|
| 1 | 20 | 35 | 40 | 55 | 85 | 110 | — | 165 |
| 10 | 40 | 60 | 70 | 100 | 150 | 200 | — | 300 |
| 20 | 60 | 90 | 105 | 150 | 225 | 300 | — | 450 |
| 30 | 80 | 120 | 140 | 200 | 300 | 400 | — | 600 |
| 40 | 100 | 150 | 175 | 250 | 375 | 500 | — | 750 |
| 50 | 120 | 180 | 210 | 300 | 450 | 600 | — | 900 |
| 60 | 140 | 210 | 245 | 350 | 525 | 700 | — | 1.050 |
| 70 | 160 | 240 | 280 | 400 | 600 | 800 | — | 1.200 |
| 80 | 180 | 270 | 315 | 450 | 675 | 900 | 1.125 | 1.350 |
| 90 | 200 | 300 | 350 | 500 | 750 | 1.000 | 1.250 | 1.500 |
| 99 | 220 | 325 | 380 | 545 | 820 | 1.090 | 1.365 | 1.635 |
