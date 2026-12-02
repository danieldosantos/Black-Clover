# Revisão das regras e instruções — prioridade 1

**Estado:** concluída e publicada no Node-RED em 08/11/2026. Testes de orientação, regressão e integração passaram. O código publicado foi conferido com 21 consultas de ajuda, passos e regras nos sete canais de jogo, sem gravar personagens ou enviar mensagens reais.

Escopo: coerência entre regras atuais, orientação dos agentes, comandos por grupo, guias e PDFs. Não altera números de balanceamento, sorteios, recompensas ou progressão.

## Inconsistências corrigidas

| Antes | Comportamento/instrução revisada |
|---|---|
| `/regras` afirmava que especializações não estavam implementadas | Explica as cinco escolas, três iniciais, escolhas por marco e limites atuais |
| A ajuda geral acumulava instruções antigas, inclusive “sem taxa” e exemplos de técnicas legadas | Guia organizado pelos nove canais, com impostos, Arena e IDs condicionados ao aprendizado |
| Atributos do catálogo diziam genericamente que técnicas especiais ainda precisavam ser implementadas | Distingue técnicas atuais de futuros efeitos exclusivos das famílias |
| Ajuda do Mercado sugeria equipar naquele canal | Equipar/desequipar em Fichas; comprar/vender no Mercado, com quantidade |
| Consultas de grimório e técnicas eram redirecionadas durante o combate | Funcionam em Fichas, Grimório, Aventuras, Masmorras e Arena |
| `/salario` era indicado em canais que o comando não aceitava | Consulta em Fichas |
| `/perfil` da Arena devolvia somente a ficha | Mesmo perfil completo de progressão e requisitos dos demais grupos de jogo |
| `/passos` repetia a preparação mesmo com pedido ou atividade em andamento | Identifica pedido de esquadrão, formação, fila, portal, exploração e combate |
| Exemplo literal de sexo “masculino ou feminino” podia ser copiado como campo inválido | Usa um formato executável e explica a alternativa separadamente |
| Arena e aventuras aceitavam grafias diferentes da reação | `esquiva` e `esquivar` são sinônimos em ambos, sem mudar custo ou efeito |
| `/fim` com descrição podia encerrar a vez apesar da orientação para enviá-lo sozinho | Rejeita texto adicional e orienta usar `/cena`; não gasta turno |
| Exemplos G04/G05/G07 pareciam movimentos universais atuais | Exemplos atuais G18/G16/G21, com escola, marco e aprendizado explicitados; repertório legado identificado |
| Guia inicial pulava história, especialização ou ingresso aprovado | Percurso organizado da ficha ao primeiro turno |
| Textos técnicos falavam em seis grupos e ignoravam linguagem natural | Nove grupos; interpretação natural limitada e confirmada conforme o modo e a fase |

## Referência dos canais

- **Fichas:** criação, história, sexo, treinos, perfil, carreira, esquadrão, salário e preparação de equipamentos.
- **Grimório:** especialização, aprendizado, consulta e batismo das técnicas.
- **Aventuras:** contratos, formação, início administrativo, encontros e participação em festivais.
- **Masmorras:** inscrição com `/start`, exploração e combate conforme a fase.
- **Mercado:** compras, revendas, trocas e presentes.
- **Igreja:** relações e casamento.
- **Arena:** desafios consentidos, combate não letal e ranking.
- **Boletim e Enfermaria:** avisos automáticos; não processam comandos de jogadores.

Nos sete grupos de jogo, `/ajuda`, `/passos`, `/canais` e `/regras` fornecem orientação factual quando habilitada. Treino e internação mantêm seus bloqueios: a orientação não libera comandos proibidos durante essas condições.

## Origem das regras e versões

A ambientação, os esquadrões e os conceitos mágicos são inspirados em Black Clover. O catálogo é uma adaptação para a campanha; não certifica como canônica cada combinação. Probabilidades, números de combate, especializações, calendários adaptados, economia, vínculos e rotinas automatizadas são identificados como regras da campanha.

Encontros já abertos conservam suas versões e recursos. Repertórios G04–G11 e funcionamento de combates antigos só devem ser apresentados como legado. O jogador consulta `/grimorio` e `/tecnica ID` para sua ficha e `/status` para o encontro vigente.

História e batismos são recomendações de preparação e identidade narrativa. Não concedem benefícios mecânicos. Especialização, esquadrão, nível, patente e outros requisitos exigidos pelo motor continuam sendo verificados normalmente.

## Verificação

O teste `rpg/nodered/tests/guidance-consistency.test.js` percorre criação, história, especialização, batismo, solicitação, aprovação administrativa, consulta de quest, formação e primeiro turno. Verifica também consultas durante o combate, redirecionamento sem mutação, perfil da Arena, grafias de reação e bloqueios de treino/internação.

Os testes existentes de orientação, regras, Arena e anúncios continuam aplicáveis. A integração é verificada em Node-RED isolado com PostgreSQL e Redis descartáveis e Evolution simulada. Exemplos e mensagens de teste não são enviados à campanha real.

Fontes principais: `rpg/nodered/src/catalog.json`, `guidance.js`, `rules.js` e `arena.js`; documentação em `rpg/docs/`; fonte editorial em `rpg/tools/book_content.py`. Os três PDFs da raiz são regenerados após alinhar essas fontes.
