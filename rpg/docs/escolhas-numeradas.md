# Menus interativos por jogador

## Abrir e navegar

Envie **`/menu`** ou **`/opcoes`** no canal em que deseja jogar. O sistema abre uma lista com seu nome e um código, por exemplo M42. Toque em um botão ou em **Abrir menu**, escolha uma opção da lista e confirme em **Selecionar**. Também é possível responder com o número. **0** volta, **cancelar** fecha e **/menu** retorna ao início. Listas longas têm Mais opções e Página anterior.

Cada jogador tem sua própria lista em cada canal. A mensagem “Escolhas de Trevor” orienta Trevor; outra pessoa não executa as escolhas dele. Quem quiser usar o código pode enviar `/escolher M42 2`. Os comandos tradicionais continuam funcionando. Números sem uma lista pessoal aberta não executam ações.

A lista vale por cinco minutos. Durante a criação da ficha, cada etapa vale quinze minutos. Mudanças no turno, alvos, inventário ou recursos exigem opções atualizadas; o sistema informa e não executa a escolha antiga. Mudar de página, consultar opções ou montar uma seleção não gasta HP, mana, itens, ouro ou sorteios do jogo.

## Criação guiada da ficha

Abra `/criar` ou `/start` em Fichas e Esquadrões se ainda não tiver personagem. O cadastro tem sete etapas:

1. Nome, enviado com `/responder Nome do personagem`.
2. Sexo.
3. Magia inicial escolhida ou sorteada entre as demais disponíveis.
4. Primeiro atributo inicial.
5. Segundo atributo inicial.
6. Terceiro atributo inicial.
7. Revisão e confirmação.

Cada atributo escolhido recebe um ponto. O menu explica a função de cada atributo. Os sorteios e a gravação da ficha ocorrem na confirmação final. `/cancelar-menu` cancela o cadastro antes dessa confirmação. Se outra pessoa interagir com o jogo, o seu rascunho permanece disponível durante o prazo da etapa.

Após criar a ficha, o menu **Completar sua ficha** orienta o registro da história, a escolha da especialização e a solicitação de ingresso num esquadrão, que depende da aprovação administrativa. Envie `/criar` novamente para retomar a preparação de uma ficha existente.

## No combate

O menu aparece automaticamente para o próximo jogador que deve agir ou reagir. `/menu` e `/status` permitem consultar novamente. Quando não for sua vez, aparecem consultas e o nome de quem está jogando. Enquanto houver ataque pendente, o alvo recebe somente as reações disponíveis.

Escolha ataque físico, magia ou técnica, poção/item, movimento, defesa, desengajamento, outras habilidades ou fim do turno, conforme seus recursos e condições. Técnicas são filtradas por aprendizado, ação/movimento, mana, alcance, recarga, alvos e limites. A falta de alcance físico é explicada. Opções são verificadas pelas mesmas regras dos comandos.

Magias seguem seleção de técnica e alvo. Para técnicas com vários alvos, monte a seleção e escolha continuar. Depois confira nome, custo e consumo da ação/movimento antes de confirmar. A rolagem real acontece apenas na execução. Um resultado de ataque continua dependendo do d20, das defesas e das proteções.

Movimento oferece posições sugeridas, digitação do destino e consulta das demais posições válidas. O sistema avisa sobre oportunidade antes da confirmação. Digitar uma posição é informar o destino absoluto, não a quantidade de metros. Finalizar com ação livre pede confirmação e avisa que você estará passando a vez sem atacar.

Punições, sessões pausadas, treino, internação, concentração e requisitos continuam sendo verificados. O menu não concede ações extras, recursos ou permissões administrativas.

## Nos canais de jogo

| Canal | Navegação oferecida |
|---|---|
| Fichas e Esquadrões | Criação guiada, ficha, história, solicitação de esquadrão, treino, equipamentos e profissão. |
| Páginas do Grimório | Consulta, especialização, aprendizado, nomeação e informações do atributo. |
| Aventuras e Quests | Escolher quest, entrar em expedição, fila, formação, eventos e ações da atividade. |
| Portões da Masmorra | Consultar portal, confirmar inscrição válida, explorar, avançar salas e combater. |
| Mercado do Reino | Compra e revenda de uma unidade por confirmação, inventário, profissões, trabalhos e propostas de item por ouro. |
| Igreja | Relações, casamento, pedidos e respostas elegíveis, preservando consentimento e cobrança no aceite. |
| Arena | Desafios, respostas, consultas, ranking e escolhas do duelo não letal. |
| Despertar | Consulta, início de missão disponível e escolhas dos objetivos pessoais. |
| Banco | Saldo, extrato, depósito e saque com valor informado e confirmação. |

Quando um cadastro ou treino precisar de texto, envie `/responder texto`. O botão **Voltar** permite retornar à etapa anterior. Não é preciso montar o comando inteiro. Criação e escolhas permanentes pedem confirmação; sorteios de criação acontecem somente após confirmar.

Boletim, Enfermaria e Punições mantêm sua função de avisos. OFF-TOPIC continua sendo conversa livre com moderação. Esses canais não recebem menus para executar atividades do RPG.
