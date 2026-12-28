# Afinidades adicionais — AF089 e AF090

> **Regra anterior.** Vale só para lutas iniciadas antes de 27/12/2026. As atuais estão em [Afinidades: passiva e ativa](afinidades.md).

Papel e Catalisador têm oito manifestações, nos níveis 1, 30, 60 e 90. Use `/afinidade` para consultar, `/menu` para escolher com confirmação ou `/afinidade usar NÍVEL ALVO`. Uma ativação por expedição inteira, compartilhada pelas salas. Custos: 50/100/175/300 mana e uma ação; duração: 2/2/3/3 rodadas. NV90 cobra manutenção de 50 por turno seguinte e pode perder concentração. Controles usam uma ação e 25 mana, ou 50 em NV90; mantenha sempre 1 mana.

Papel representa centenas de folhas por conjuntos controláveis de HP finitos; os estágios avançados já começam com figuras preparadas. Dobrar e guiar não renovam HP ou prazo. Aves e folhas atacam por ordem do jogador; escudos consomem seus próprios HP ao interceptar dano físico; pontes reduzem somente custos adicionais de terreno. Laços exigem resistência e podem ser rompidos para libertar o alvo. Paredes de papel mantêm os HP restantes do conjunto e podem ser desdobradas novamente. Não existem turnos autônomos, munição infinita, papel vendável ou recursos de profissão gerados pela afinidade.

Catalisador melhora somente tentativas mágicas pagas com rolagem de acerto. Físico, ataque gratuito, dano periódico e afinidade de dano direto ficam fora do repertório de amplificação. Potência acrescenta dano bruto fixo; precisão acrescenta +1 respeitando o teto combinado do motor. Críticos e falhas naturais continuam seguindo as regras normais. Não multiplica o efeito por quantidade de vínculos, não concede ações extras nem reinicia recargas ou limites de cura.

Cada tentativa compatível consome uma carga e 25/40/50/75 mana adicionais do dono do Catalisador, inclusive quando o beneficiado é um aliado ou quando o ataque erra. O custo mágico normal do ataque continua sendo pago por quem ataca. O dono precisa estar ativo, ter mana para manter ao menos 1 e estar a até 6 m do beneficiado. Sem combustível ou fora do alcance, o ataque normal continua sem bônus e sem gasto catalítico. Ataques de área pagam por cada rolagem beneficiada. Recalcular o mesmo ataque ou receber mensagem duplicada não paga outra amplificação. Havendo vários catalisadores aptos, aplica-se um só, priorizando o estágio mais alto.

O controle vincular grupo prepara os aliados elegíveis em uma ação, respeitando alcance e capacidade. Até NV30 o efeito é próprio; NV60 permite três vínculos incluindo o dono, e NV90 quatro. Em NV90, dono e beneficiado ficam dentro da região do reator, que tem 150 HP destrutíveis; cada amplificação também consome 25 HP, mantendo ao menos 1. Destruir a fonte ou encerrar a manifestação impede novas amplificações. `/afinidade controlar regular desligado` suspende a catálise; mudar modo ou vínculo não recupera recursos.

`/afinidade areas` mostra conjuntos, funções, cargas, vínculos e HP do reator. `/afinidade romper N1` usa uma ação contra estrutura próxima, sem XP; romper prisão remove apenas sua fonte de Contido. `/afinidade encerrar` encerra efeitos próprios sem reembolso. As mesmas condições não duplicam penalidade ou dano gradual com técnicas.

Os 90 atributos iniciais possuem agora 360 manifestações. As 14 referências restritas têm progressão condicional e continuam bloqueadas na criação, exigindo aquisição e autorização da campanha. Encontros já iniciados mantêm suas regras salvas; estas evoluções valem para encontros novos.


## Catálogo das oito manifestações

## Papel — AF089

### NV1 — Folhas Animadas

50 mana; ação principal; alvo posição inteira; alcance 10 m; raio 1 m; 2 rodadas; manutenção 0 mana.

Dois conjuntos de folhas compartilham 100 HP reais. lancar ALVO consome 25 HP de um conjunto para ataque mágico reduzido, com resistência D; guiar N:POS desloca um conjunto até 2 m sem atravessar paredes. Não cria inventário ou ações autônomas.

### NV30 — Origami Arcano

100 mana; ação principal; alvo posição inteira; alcance 12 m; raio 2 m; 2 rodadas; manutenção 0 mana.

Três origamis dividem 150 HP e começam como folha, ave e escudo. dobrar N:folha, N:ave ou N:escudo troca função sem reparar HP; aves projetam até 12 m, folhas até 6 m. Escudos próximos interceptam 30% físico, máximo 50, consumindo HP do próprio origami. Guiar permite até 4 m.

### NV60 — Biblioteca de Papel

175 mana; ação principal; alvo posição inteira; alcance 15 m; raio 3 m; 3 rodadas; manutenção 0 mana.

Quatro conjuntos dividem 200 HP, começando como folha, escudo, ponte e laço; centenas de folhas são representadas por esses conjuntos, sem centenas de turnos. Ponte reduz custos adicionais do terreno na região preparada. Laco permite aprisionar N:ALVO por Contido, com D, nova resistência ao fim e custo de 25 HP, mantendo ao menos 1 HP na prisão.

### NV90 — Mundo do Origami

300 mana; ação principal; alvo posição inteira; alcance 18 m; raio 4 m; 3 rodadas; manutenção 50 mana.

Quatro conjuntos dividem 250 HP, começando como folha, ave, escudo e laço, e podem alternar funções. erguer N:POS transforma um conjunto livre em parede de papel em ponto vazio até 4 m, preservando HP; dobrar pode desfazer a parede. Romper uma prisão remove somente sua própria contenção. Sem gerar matéria, recursos permanentes ou ataques gratuitos.

## Catalisador — AF090

### NV1 — Amplificação Controlada

50 mana; ação principal; alvo eu; alcance 10 m; raio 1 m; 2 rodadas; manutenção 0 mana.

Duas cargas preparam amplificação de +25 bruto para a próxima tentativa mágica própria paga que tenha rolagem de acerto. Cada amplificação consome 25 mana adicionais do autor da afinidade, mantendo 1. Erro também gasta a carga; físico, afinidade de dano direto, dano gradual e ataque gratuito não recebem bônus.

### NV30 — Reação Catalítica

100 mana; ação principal; alvo eu; alcance 12 m; raio 2 m; 2 rodadas; manutenção 0 mana.

Três cargas; regular potencia ou precisao escolhe +50 bruto ou +1 na precisão, respeitando o teto comum. Cada tentativa compatível consome 40 mana adicionais do catalisador. Não multiplica dano nem adianta turnos ou recargas; alterar modo não restaura cargas.

### NV60 — Catalisação Compartilhada

175 mana; ação principal; alvo eu; alcance 15 m; raio 3 m; 3 rodadas; manutenção 0 mana.

Quatro cargas permitem vincular até três jogadores, incluindo o autor, a até 6 m. vincular grupo conecta os aliados elegíveis em uma ação, dentro desse limite. Uma tentativa mágica paga vinculada recebe +50 bruto ou +1 de precisão, consumindo 50 mana do autor da afinidade, nunca do aliado. A mesma tentativa recebe no máximo um catalisador; ficar fora do alcance suspende o bônus.

### NV90 — Grande Reator Arcano

300 mana; ação principal; alvo posição inteira; alcance 18 m; raio 4 m; 3 rodadas; manutenção 50 mana.

Reator destrutível de 150 HP, cinco cargas e até quatro vínculos na região; vincular grupo prepara os aliados elegíveis em uma ação. Cada amplificação consome 75 mana e 25 HP do reator, mantendo 1 HP e 1 mana, para +75 bruto ou +1 precisão. Autor e beneficiado precisam permanecer na região. Destruir o reator encerra os bônus; nenhum recurso, limite de cura ou ação extra é restaurado.

