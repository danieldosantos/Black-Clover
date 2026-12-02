# Autorizações de progressão restrita

O catálogo AF091–AF104 não altera o conjunto inicial. Para usar uma dessas progressões, a ficha precisa já possuir o atributo por decisão específica da campanha e ter um registro ativo de autorização. O nível só libera estágios depois desses requisitos.

Comandos exclusivos de administradores, no canal de Fichas e Esquadrões:

- `/autorizar-afinidade Nome | AF091 | 1 | Regra da campanha | Evidência do evento`
- `/revogar-afinidade Nome | AF091 | Motivo da decisão`

Também podem ser preparados nas ações administrativas do painel autenticado. Nomes ambíguos exigem o identificador exato da ficha. A regra e a evidência são atestadas pelo administrador; o motor não interpreta um texto narrativo como prova automática de aquisição.

O terceiro campo é o teto autorizado (1, 30, 60 ou 90), sem superar o nível atual. O formato antigo sem teto autoriza somente NV1. Para ampliar, repita o comando com teto maior e nova regra/evidência; subir de nível sozinho nunca amplia acesso. A história das decisões é preservada.

Autorizar não muda o atributo da ficha, suas folhas, o pacto, os itens, os atributos numéricos ou a reserva de energia. A aquisição precisa de procedimento próprio da campanha. Um registro feito enquanto o personagem ainda possui Fogo, por exemplo, não permite usar Antimagia. Autorizações novas ficam bloqueadas enquanto houver encontro ativo do personagem.

Revogar é permitido durante encontro e encerra manifestações restritas sustentadas e condições vinculadas a suas fontes sem devolver recursos; outras fontes de contenção e efeitos de aliados são preservadas. Decisões, autores, regra e evidência permanecem registradas; o painel mostra os registros apenas na visão autenticada de administração.

O conjunto inicial continua com 90 atributos; as 14 referências ficam fora da criação e do sorteio. Não há concessão por nível, cinco folhas, contrato demoníaco, treinamento, narração livre ou simples consulta ao catálogo. Nenhum registro de autorização é criado pelo deploy desta atualização.
