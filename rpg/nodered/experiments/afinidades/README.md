# Teste: afinidades com passiva e ativa

Código em `src/affinity-kit.js`, desligado por padrão. Liga com `AFFINITY_KIT_ENABLED='true'`; cada luta termina na regra em que começou. Vale para os 104 atributos: Fogo, Sombras, Papel, Neve, Raio, Cabelos e Luz têm regras próprias em `affinity-kit.js`; os outros 97 são dados em `src/affinity-kit-catalog.js`.

- **Passiva:** sempre ligada, sem comando nem mana. Melhora nos NV30, 60 e 90.
- **Ativa:** `/afinidade usar 1` (Papel: `lanca 1`, `escudo eu`, `laco 1`). Ação principal, 60/110/160/220 de mana, recarga de 4 rodadas.
- **Tipos de ativa:** golpe, área, linha, cadeia e apoio. Apoio usa `eu` ou `aN`. Barreira, Bolhas, Algodão e Coríndon não gastam a ação principal.
- **Restritos (14):** passiva e ativa só valem até o estágio autorizado pela campanha; sem autorização, nada muda.
- **Suprema (NV90):** `/afinidade usar 90 1`, 300 de mana, força ×1,5 e mais alvos, uma vez por expedição.
- **Arena:** a ativa é um ataque normal, de 95% a 110% do ataque comum (`DUELO`), com jogada de acerto e reação do oponente. O efeito extra só vem se o golpe entrar e, para derrubar, agarrar ou conter, se a resistência falhar.

## Medir

    node simular.js 45 lutas      # também: masmorra, arena

`base` não usa afinidade. `controle` faz só um ataque comum nos momentos em que a ativa sairia; o ganho real em grupo é `completa` menos `controle`, porque o robô ganha só por atacar em vez de curar. `SEMENTE`, `PROCESSOS` e `VERSOES` ajustam a execução. Resultados finais: `lutas.json`, `masmorra.json`, `arena-nv5-50.json` e `arena-nv65-95.json` (`NIVEIS=5,35,50` e `NIVEIS=65,80,95`, 130 lutas por cenário).

No duelo, o robô desconta a barreira do oponente ao escolher o golpe (`politica.barreira`). Sem isso, magos do NV65 insistiam em golpes que a barreira zerava, e qualquer afinidade parecia valer +25 a +50 pontos.

`ELEMENTOS=catalogo` mede os 97, com resultados em `catalogo-lutas.json` (NV35 e 80) e `catalogo-arena.json` (NV35, 65 e 90), 40 lutas por cenário. `ELEMENTOS=Gelo,Vento` mede só os citados.

Limites: em grupo, todos têm o mesmo atributo; no duelo, o oponente não tem afinidade. A base não simula as manifestações anteriores.
