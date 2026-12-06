"""Seleção editorial para jogadores. A fonte completa continua em book_content.py."""
import re
from book_content import chapters

EXCLUDED={'Ferramentas do organizador','Estado das regras e limites'}
DROP_SECTIONS={'Contexto e isolamento','Administrador: como iniciar e controlar','Dashboard e classificação','Administração','Criação de NPCs pelos agentes','Painel e compatibilidade','Histórico e compatibilidade','Canais, compatibilidade e persistência'}
ADMIN_COMMANDS=r'/(?:validar-[\w-]+|avaliar-magia|nomear|aprovar-[\w-]+|criar-masmorra|iniciar-quest|iniciar-missao-npc|iniciar-evento|abrir-evento|encerrar-evento|orcamento-evento|resolver-promessa|npc-(?:criar|editar|nota|revelar|vincular|fugitivo)|classificar-inimigo|set-faction|banir|punir|revogar-punicao|encerrar-duelo|fato)\b'

CHANNELS='''
## Onde jogar
Use o WhatsApp da própria ficha. O personagem e seus recursos são compartilhados entre os canais da campanha. Envie um comando por mensagem.

| Canal | Uso do jogador |
|---|---|
| Fichas e Esquadrões | /criar, /historia, /perfil, /treinar, /equipar, /esquadrao. |
| Páginas do Grimório | /especializacoes, /especializar, /grimorio, /tecnica, /batizar. |
| Aventuras e Quests | /quests, /quest ID, /entrar, /status, ações, movimento e reações. |
| Portões da Masmorra | /masmorra, /start durante a inscrição, exploração e combate. |
| Arena de Duelos | Desafios consentidos, /arena, /rank-arena, turnos e reações. |
| Clover - Despertar | /despertar, /despertar missao e /iniciar-despertar quando liberado. |
| Mercado do Reino | /loja, /arsenal, /item ID, compras, vendas, trocas e presentes. |
| Banco do Reino | /depositar VALOR, /sacar VALOR, /saldo-banco, /extrato-banco. |
| Igreja de Clover | Relações, pedidos e aceite de casamento. |
| Boletim do Reino | Receber avisos e resultados; não processa comandos de jogadores. |
| Enfermaria | Receber avisos de internação e alta; não processa comandos. |
| Punição e Banimentos | Receber avisos de moderação; não é canal de comandos do jogador. |

## Encontrar o próximo passo
Use /canais para consultar os destinos atuais e /passos para saber o próximo passo da sua ficha. /ajuda mostra as opções do canal.

## Regras de convivência
Links externos são removidos conforme a moderação da campanha. Spam pode resultar em suspensão de dois dias. Uma suspensão bloqueia interações durante a penalidade; banimentos seguem a decisão administrativa. Não tente contornar punições por convites ou outros canais. Fotos, nomes e descrições dos grupos são mantidos pelos administradores.
'''


def player_chapters(cat):
 result=[]
 for title,subtitle,body in chapters(cat):
  if title in EXCLUDED:continue
  if title=='Guia dos dez canais':title='Guia dos canais da campanha';subtitle='Onde consultar, interpretar e jogar.';body=CHANNELS
  if title=='Continuidade das sessões':
   body='''
## Consultar e retomar
/sessao e /sessao resumo mostram o acordo, a rodada e a ação ou reação pendente. /retomar retoma uma sessão pausada sem refazer ataques, sorteios ou recompensas.

## Acordo entre participantes
O grupo pode receber uma proposta de ritmo síncrono ou assíncrono, lembretes ou pausa por ausência e modo de resposta. Leia as condições antes de decidir. Cada participante aceita com /sessao aceitar ID ou recusa com /sessao recusar ID. Ninguém pode aceitar por outro jogador. Silêncio não é aceite.

## Ausência e pausa
Em combate e em objetivos por turno, o prazo é de 3 minutos. O turno avança ao fim do prazo, inclusive se você já agiu e esqueceu /fim. Consultar /status não reinicia o prazo. Uma reação pendente expira em 3 minutos e segue como /reagir aceitar, sem defesa. Uma pausa suspende a contagem. Consulte o resumo ao voltar.
'''
  if title=='NPCs, diálogo e mentores':
   public=body.split('## Para jogadores',1)[1].split('## Administração',1)[0]
   body='## Conversar e criar vínculos\n'+public+'\n\n## Elenco oficial e mentores\nConsulte /npc BC_ID e /formacao BC_ID para disponibilidade, cursos e missões. /treinar-com BC_ID CURSO | descrição registra treinamento; o nível, a prova e o aprendizado exigidos continuam valendo. Personagens memoriais não oferecem serviços. A presença de um NPC na ambientação não concede contrato ou cargo ao jogador.'
  sections=re.split(r'(?m)(?=^## )',body);kept=[]
  for sec in sections:
   heading=sec.splitlines()[0].removeprefix('## ').strip() if sec.startswith('## ') else ''
   if heading in DROP_SECTIONS:continue
   if title=='Despertares pessoais' and heading=='Geração automática':
    sec='''## Quando a missão fica disponível
O histórico elegível e o nível da próxima etapa permitem a análise do despertar. Quando a missão estiver disponível, o personagem recebe um aviso em Clover - Despertar. Consulte /despertar missao. A origem informada na ficha contextualiza a missão, mas não substitui experiências registradas.

'''
   # Remove blocos de comandos privativos sem alterar fórmulas ou requisitos do jogador.
   sec=re.sub(r'```[^\n]*\n([\s\S]*?)```',lambda m:'```text\n'+'\n'.join(l for l in m[1].splitlines() if not re.search(ADMIN_COMMANDS,l))+'\n```',sec)
   sec=re.sub(r'```text\s*```','',sec)
   lines=[]
   for line in sec.splitlines():
    if line.startswith('| Mestre |'):continue
    if line.startswith('Implementação v1 local'):continue
    if 'magic_effects_version' in line:line='Novos encontros usam as 104 propriedades individuais atuais. Encontros anteriores preservam as regras com que começaram; consultar ou reenviar uma mensagem não repete seus efeitos.'
    if line.startswith('Desistência antes de qualquer ataque é comunicada'):line='O Boletim anuncia resultados confirmados da Arena, sem inventar golpes quando houver desistência antes do combate. Avisos clínicos são publicados na Enfermaria.'
    if title=='Festivais do Reino' and line.startswith('O relógio verifica o calendário'):line='Os festivais recebem lembretes sete dias e um dia antes, avisos de abertura, encerramento de inscrições e resultados. Consulte /eventos para acompanhar as edições atuais.'
    if title=='Festivais do Reino' and 'durante uma instalação nova' in line:line='O calendário usa as edições atuais de cada festival. Não há premiação retroativa por eventos passados.'
    if 'painel Atributos mágicos' in line:line='Consulte /magia Nome para o efeito automático e /afinidade para a ativação voluntária.'
    line=re.sub(r',? com recibo no painel de Economia','',line)
    line=line.replace('e registrada no painel econômico','e registrada no extrato do Reino')
    if re.search(ADMIN_COMMANDS,line):continue
    if re.search(r'dashboard|PostgreSQL|Node-RED|\bRedis\b|\bSQL\b|\bAPI[s]?\b|/data/|rpg/docs|\b312\b',line,re.I):
     if line.startswith('| Mestre |'):continue
     if 'custos' in line.lower() and 'PostgreSQL' in line:continue
     if 'painel' in line.lower() and '/magia' in line:line='Consulte /magia Nome para o efeito automático e /afinidade para a ativação voluntária.'
     elif any(w in line for w in ['A cobrança acontece','A compra debita','Recompensas','recibo']):line=re.sub(r',? com recibo no painel[^.]*','',line);line=re.sub(r'O painel[^.]*\.','',line)
     else:continue
    if re.search(r'prévia privada|fontes privadas|segredos|notas privadas',line,re.I):continue
    line=line.replace('Clover - Desperta','Clover - Despertar').replace('Clover - Despertarr','Clover - Despertar')
    lines.append(line)
   kept.append('\n'.join(lines))
  body='\n\n'.join(kept)
  if title=='NPCs, diálogo e mentores':
   body='''NPCs são personagens do mundo da campanha, com localização, objetivos e disponibilidade próprios. Conheça-os pelas conversas e fatos públicos registrados em jogo.

'''+body
  if title=='Aventuras e masmorras':
   body+="""

## Estudos Proibidos
Em Aventuras e Quests, abra /menu e escolha Estudos Proibidos para consultar seu progresso e a fila. Envie /selecionar O02 para escolher a edição disponível de Rastro dos Saqueadores. Use /iniciar CÓDIGO quando a expedição for a primeira da fila e o canal estiver livre.

Reúna as três pistas e feche o acordo para concluir a investigação. Sucesso parcial pode premiar a missão, mas deixa o estudo pendente. Se precisar refazer, /selecionar O02 procura a edição renovada. Depois de concluir a investigação, use /selecionar O03 para Caravana Perdida. Resgate as testemunhas e complete a escolta. /estudo-proibido mostra o progresso e os requisitos do ritual.

## Masmorra Demoníaca
Nos Portões da Masmorra, o portal demoníaco tem 10% de chance por tentativa automática às 10h, 14h, 16h e 20h de São Paulo, quando o canal está livre. A chance do portal normal continua a mesma. A inscrição dura cinco minutos após a entrega do aviso. Para aceitar o risco, cada jogador envia /start aceitar.

A dificuldade fica oculta. A expedição tem três salas, com chefe na última, e pode encontrar demônios de escalão inferior a supremo. Cair a 0 HP causa a perda permanente da ficha, mesmo que o grupo vença. A conta pode criar outro personagem de nível 1 com /criar em Fichas e Esquadrões.

A ficha perdida é arquivada e o personagem vira um receptáculo. Em futuras masmorras demoníacas, um receptáculo pode aparecer na sala final ao lado do chefe. Ele pode usar técnicas do antigo grimório e poderes do demônio que o possuiu. Sua fala combina traços da ficha original e da entidade.

A vitória final concede 4 a 6 vezes o XP e os ouros da base, além de tesouros como equipamentos e consumíveis. Há uma rolagem de relíquia para a expedição. Quando cai, ela é vinculada a um sobrevivente elegível sorteado.

| Resultado | Chance |
|---|---:|
| Relíquia inferior | 35% |
| Relíquia intermediária | 20% |
| Relíquia superior | 10% |
| Relíquia suprema | 5% |
| Sem relíquia | 30% |
"""
  if title=='Ouro, comércio e equipamentos':
   body+="""

## Banco do Reino
No grupo Banco, use /depositar VALOR para guardar ouro da carteira e /sacar VALOR para devolvê-lo à carteira. /saldo-banco mostra o saldo e /extrato-banco mostra as movimentações. O rendimento é de 1% por período completo de 24 horas da base remunerada, em moedas inteiras e condicionado à reserva do Tesouro.

## Joias do baú final
A vitória final em uma masmorra dá a cada jogador elegível uma rolagem individual de joia. Em Fichas e Esquadrões, use /equipar ID e /desequipar joia. Há um espaço de joia, e seus bônus aparecem separados dos atributos treinados em /ficha.

Uma incomum dá +1 em um atributo. Uma rara dá +2 em um ou +1 em cada um de dois. Uma lendária dá +3 em um ou +1 em cada um de três.

| Masmorra | Incomum | Rara | Lendária | Sem joia |
|---|---:|---:|---:|---:|
| NV1 | 25% | 0% | 0% | 75% |
| NV2 | 30% | 8% | 0% | 62% |
| NV3 | 30% | 15% | 3% | 52% |
"""
  # Explicações operacionais não pertencem ao público jogador.
  body=body.replace('Encontros anteriores sem `mana_control_version: 1` preservam suas regras.','Encontros anteriores podem preservar as regras com que foram iniciados.')
  body=re.sub(r'(?im)^.*(?:painel administrativo|configurar dez destinos|variáveis de ambiente|teste de regressão|projeç[ãõ]es no banco).*$','',body)
  result.append((title,subtitle,re.sub(r'\n{3,}','\n\n',body).strip()))
 return result
