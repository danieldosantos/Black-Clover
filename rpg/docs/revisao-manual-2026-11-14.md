# Revisão editorial e de coerência — 14/11/2026

## Base da revisão

O manual foi reorganizado a partir do catálogo executável e dos módulos de regras de `rpg/nodered/src`. Esta revisão altera documentação e geração editorial; não publica alterações no Node-RED, não modifica personagens e não opera a Evolution.

Cobertura: 104 atributos, 104 efeitos automáticos nominais, dez perfis de afinidade, nove mecânicas automáticas, 91 técnicas especializadas, 43 itens, 39 perfis do bestiário, nove esquadrões e 87 NPCs oficiais. As 14 referências mágicas continuam bloqueadas na criação.

## Organização entregue

25 capítulos em cinco partes: primeiros passos; magia; combate e jornadas; progressão e Reino; consulta e organização. Cinco apêndices concentram os catálogos: A atributos; B técnicas; C itens; D bestiário; E elenco oficial.

Os capítulos antes dispersos em 55 divisões foram reunidos em 30. O elenco agora é agrupado por facção no mesmo apêndice. Ki/Zetten não é repetido em outro capítulo. Catálogos extensos deixaram as regras introdutórias e usam página com uma coluna ampla. O sumário e os marcadores usam rótulos consistentes, com apêndices A a E.

## Contradições corrigidas

| Texto anterior | Regra documentada após conferir o código |
|---|---|
| Não existe ação bônus | Poções P01/P02 por /acao-bonus, uma por turno em Aventuras/Masmorras; Arena sem esse comando. |
| Toda poção ocupa ação e só uma por encontro | /usar-item mantém ação principal e limite antigo; /acao-bonus usa reserva por turno e estoque. |
| Identidades são apenas propostas | Todos os 104 atributos têm registro operacional; nove regras compartilhadas com gatilho, resistência e recarga. |
| Tabela extensa e estreita de magias | Fichas individuais com acesso, afinidade, efeito e comando de consulta. |
| Zetten separado e repetido | Uma única regra: ação principal e 100 mana; Ki básico custa zero mana. |
| Guia dos nove grupos | Dez canais, incluindo Desperta; comandos agrupados por destino. |
| Catálogo com 25 criaturas | 39 perfis, com exemplos numéricos e conceitos pendentes identificados. |
| Memorial com instruções universais de treinamento | NPCs agrupados por facção com disponibilidade e serviços registrados; regras gerais de mentoria ficam no capítulo próprio. |
| Apêndices rotulados pelo índice bruto | Capítulos 01 a 25 e apêndices A a E, sem caracteres inválidos depois de Z. |

## Limites preservados

- A ação bônus não foi generalizada para Arena ou habilidades avançadas. O manual documenta o suporte atual.
- O efeito automático é uma adaptação limitada; não concede todos os poderes de anime/mangá. Identidade individual não significa 104 resoluções numéricas diferentes.
- Invocação conserva orçamento de HP e ações. Zonas conectadas continuam piloto; o mapa padrão é linear.
- Ausência exige política aceita; não permite jogar, reagir, cobrar recursos ou aplicar dano pelo participante ausente.
- Testes funcionais e regressões não são comprovação universal de equilíbrio. Notas históricas de balanceamento ficam identificadas como calibração.

## Validação

O verificador editorial exige presença dos 104 atributos, 87 NPCs, 39 criaturas, 43 itens e 91 técnicas; rejeita frases obsoletas sobre ação bônus e magia declarativa; confere sumário, links, marcadores e margens pelo texto posicionado no PDF.

Foram executados os testes de regras, catálogo completo dos efeitos (312 cenários), condições, Arena, itens, continuidade, táticas de criaturas e masmorras. Os testes passaram. Páginas de combate, magias e NPCs foram renderizadas e inspecionadas visualmente. Os dois guias rápidos foram sincronizados e regenerados.

Cópias dos três PDFs anteriores à revisão estão em `rpg/docs/arquivo/revisao-editorial-2026-11-14/`.
