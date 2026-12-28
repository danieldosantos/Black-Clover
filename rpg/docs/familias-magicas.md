# Perfis de família mágica

> **Regra anterior.** Vale só para lutas iniciadas antes de 27/12/2026. As atuais estão em [Afinidades: passiva e ativa](afinidades.md).

Os **perfis de família** são a camada tática comum que um personagem pode acionar gastando mana, independentemente do elemento. Eles representam gestos de controle ensinados no treinamento de Cavaleiro Mágico — não substituem a magia do elemento nem a especialização, e não são hereditários.

Este documento descreve os dez perfis disponíveis no catálogo executável (`nodered/src/catalog.json → MAGIC_FAMILY_PROFILES`). As regras completas de ativação, custo e limites estão em [controle-de-mana.md](controle-de-mana.md) e no livro do jogador. Os valores abaixo são a referência rápida; em caso de divergência, vale o catálogo.

> **Cânone × adaptação:** a existência de um repertório tático comum é uma **adaptação** da campanha para o motor d20. Na obra, o que define o poder é o elemento, a quantidade de mana, o grimório e a criatividade do usuário — não uma "família" de gestos padronizados.

## Os dez perfis

| Chave | Perfil | Custo | Alvo | Efeito resumido |
|---|---|---:|---|---|
| `pressao` | Pressão mágica | 75 | eu | +50 de dano bruto no próximo ataque mágico, antes das proteções; consumido mesmo se errar. |
| `escudo` | Escudo material | 75 | eu ou aliado a até 6 m | Proteção de 100 contra o próximo golpe que acertar; não acumula com outra proteção. |
| `ocultacao` | Ocultação limitada | 75 | eu | +2 de defesa contra o próximo ataque recebido; respeita o teto +2 com equipamentos e cobertura. |
| `mobilidade` | Passo de mana | 50 | posição inteira | Deslocamento adicional de até 6 m (−30 a 30 m); não atravessa contenção. |
| `precisao` | Foco mágico | 75 | eu | +2 na próxima jogada de ataque mágico; não garante acerto. |
| `impacto` | Reforço de impacto | 75 | eu | +50 de dano bruto no próximo ataque físico, antes das proteções. |
| `apoio` | Sintonia de apoio | 75 | eu ou aliado a até 6 m | +1 na próxima jogada de ataque físico ou mágico de um aliado; não acumula com outra fonte. |
| `deslocamento` | Pressão de posição | 100 | inimigo a até 10 m | Teste mágico contra defesa mágica; se acertar, afasta o inimigo até 3 m. |
| `dissipacao` | Ruptura de proteção | 100 | inimigo protegido a até 10 m | Teste mágico contra defesa mágica; remove uma proteção temporária (ward, defesa, escudo). |
| `reserva` | Reequilíbrio de mana | 0 | eu | Recupera até 50 de mana, respeitando o máximo; não recupera HP nem reanima. |

## Como se relacionam com elemento e especialização

- **Elemento:** define o tema visual e narrativo da magia (fogo, água, luz, trevas, espacial etc.).
- **Especialização:** define a função principal de combate (Destruição, Proteção, Controle, Mobilidade, Recuperação).
- **Perfil de família:** é um gesto tático avulso, disponível a qualquer personagem treinado, com custo e limite próprios.

Os perfis **não** transformam um mago de Fogo em curador nem concedem efeitos permanentes. Eles apenas oferecem ferramentas pontuais de combate, coerentes com o treinamento de um Cavaleiro Mágico.

## Limites de uso

- Cada ativação informa custo, alvo, gatilho e consequência próprios.
- Uma ativação por personagem por encontro; masmorras compartilham o mesmo uso entre as três salas.
- Mantém pelo menos 1 de mana.
- Tentativas hostis resistidas consomem custo e uso.
- Falta de requisito ou ausência de qualquer efeito aplicável preserva os recursos.
- Um lacre de afinidade consome a próxima ativação inteira e expira ao fazê-lo.

## Documentos relacionados

- [controle-de-mana.md](controle-de-mana.md) — Pele de Mana, Zona de Mana e economia de recursos.
- [afinidades-individuais.md](afinidades-individuais.md) — afinidades por atributo mágico.
- [afinidades-naturais.md](afinidades-naturais.md), [afinidades-materiais.md](afinidades-materiais.md) — manifestações por categoria.
- [carreira.md](carreira.md) — treinamento e patentes que liberam o repertório.
