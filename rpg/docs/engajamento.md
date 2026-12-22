# Engajamento e ataques de oportunidade

## Quando você está engajado

Nos novos combates de Aventuras, Masmorras e Arena, adversários vivos a até **2 m** estão engajados automaticamente. Não exige comando, acerto anterior ou escolha de um alvo único. Pode haver vários adversários ao mesmo tempo. Aliados não se engajam entre si. `/status` e o quadro de turno mostram os confrontos próximos.

## Sair do alcance

Ao usar `/mover POSIÇÃO` e sair da faixa de 2 m de um adversário, ele executa automaticamente **um ataque físico comum de oportunidade**, caso ainda tenha sua reação disponível. Isso também vale para os inimigos quando andam e para atravessar a faixa de um adversário, entrando por um lado e saindo pelo outro. Entrar na faixa e permanecer nela não provoca.

O golpe ocorre na borda do alcance, antes de concluir o deslocamento. Usa d20 contra Defesa Física, dano físico normal, bônus e dado da arma equipada quando aplicáveis, Vigor e proteções existentes. Na Arena é sempre não letal. Se incapacitar quem se move, o deslocamento para na borda. Não há dano garantido nem golpe mágico gratuito.

O ataque gasta **a reação disponível**, compartilhada com esquiva e barreira, mesmo se errar. Não gasta Av, mana, ação principal ou movimento de quem reage. Quem já reagiu, está incapacitado, sob Selo ou concentrando uma combinação não faz esse golpe. Cada adversário próximo pode ter sua própria reação; não há limite de um atacante por deslocamento. A reação volta na rodada seguinte.

O ataque de oportunidade é resolvido automaticamente, sem abrir outra janela de `/reagir` ou gerar uma cadeia de ataques de oportunidade. As proteções passivas já ativas continuam funcionando. Usar sua reação ofensivamente pode impedir sua esquiva ou barreira na mesma rodada.

## Desengajar

Na sua vez, envie **`/acao desengajar`**. Isso gasta sua ação principal e impede ataques de oportunidade durante seu movimento normal pelo restante daquela vez. Depois envie `/mover POSIÇÃO` e `/fim`. Não aumenta o deslocamento, não remove contenção, não devolve movimento já usado e não permite atacar com outra ação principal. A proteção termina ao encerrar a vez e não passa para outra sala.

Exemplo: você está na posição 0 e o inimigo na 2. `/mover -4` pode provocar o golpe dele. `/acao desengajar` seguido de `/mover -4` permite sair com segurança, gastando a ação e o movimento.

## Mobilidade e deslocamentos forçados

Deslocamentos executados por técnicas, como arrancada, investida, retirada, extração, troca e passagem assistida, não provocam ataques de oportunidade. Continuam exigindo aprendizado, mana, recarga, alcance, ação e/ou movimento conforme a ficha. Isso permite que Mobilidade retire aliados e reposicione o personagem preservando recursos quando a técnica permitir. A proteção vale para o deslocamento da técnica, não para outro `/mover` no mesmo turno.

Empurrões, puxões e trocas forçadas também não provocam: não podem ser usados para fabricar golpes gratuitos de todo o grupo. Bônus de metros ao movimento normal, por si só, não concedem essa proteção. `/acao fugir` conserva sua retirada garantida com perda das recompensas; na Arena, desistir continua encerrando o duelo.

## Compatibilidade

A regra é registrada na formação como `engagement_version: 1`. Encontros já existentes conservam suas regras até terminar, inclusive as próximas salas da mesma masmorra antiga. Consultas, cenas e reinícios não criam ataques ou restauram reações. A narração acompanha somente os resultados confirmados.
