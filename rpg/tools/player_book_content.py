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
Ausência não executa ações, não aceita dano e não gasta recursos automaticamente. O turno e a reação pendente permanecem. Consulte o resumo ao voltar; não repita ataques para tentar recuperar uma resposta que demorou.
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
  # Explicações operacionais não pertencem ao público jogador.
  body=body.replace('Encontros anteriores sem `mana_control_version: 1` preservam suas regras.','Encontros anteriores podem preservar as regras com que foram iniciados.')
  body=re.sub(r'(?im)^.*(?:painel administrativo|configurar dez destinos|variáveis de ambiente|teste de regressão|projeç[ãõ]es no banco).*$','',body)
  result.append((title,subtitle,re.sub(r'\n{3,}','\n\n',body).strip()))
 return result
