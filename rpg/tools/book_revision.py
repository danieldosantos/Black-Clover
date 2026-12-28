"""Edição temática do manual; mantém catálogos ligados ao código executável."""
from pathlib import Path
import re

DOCS=Path(__file__).resolve().parents[1]/'docs'
PARTS={}
APPENDICES=[]

def passive_description(x):
    if not any(o['op']=='dot' for o in x['program']):
        return x['description']
    return 'Condições e dano gradual dependem de uma técnica que os declare; não são passivos. Outras parcelas de bônus, recursos e proteção do programa permanecem. Consulte /tecnica ID.'

def read(name):
    return (DOCS/name).read_text().split('\n',1)[1].strip()

def split_at(text, heading):
    marker='\n## '+heading
    before,sep,after=text.partition(marker)
    if not sep:
        raise ValueError('Seção editorial ausente: '+heading)
    return before, '## '+heading+after

def revised_chapters(legacy,cat):
    old={title:body for title,_,body in legacy}
    out=[]
    def add(title,subtitle,body,part,appendix=False):
        PARTS[title]=part
        if appendix: APPENDICES.append(title)
        out.append((title,subtitle,body.strip()))
    PARTS.clear();APPENDICES.clear()
    add('Comece por aqui','O que o sistema entrega e como começar a jogar.', '''
## Como usar este manual
Consulte o [mundo de Clover](mundo-clover.md) e os [arcos da campanha](arcos-campanha.md).

Leia Criação, Grimório e Combate para jogar sua primeira sessão. Use o índice lateral ou o sumário clicável para consultar um assunto. Os catálogos completos ficam no final: atributos, técnicas, equipamentos, criaturas, elenco oficial e todos os comandos por canal.

Este manual descreve as adaptações executáveis da campanha pelo WhatsApp. A IA narra resultados confirmados; o motor valida turnos, rolagens, recursos e recompensas. Nome de magia, folhas raras e descrição de cena não concedem poderes adicionais aos explicitamente registrados.

## O que você encontra hoje
'''+f'''
| Área | Entrega do projeto |
|---|---|
| Personagem | Criação, grimório, cinco especializações, treino, níveis, patentes e cargos. |
| Magias | {len(cat['MAGIC_CATALOG'])} atributos: {len(cat['ELEMENTS'])} jogáveis e 14 referências; cada um com uma passiva e uma ativa próprias. |
| Técnicas | {len(cat['SPECIALIZED_TECHNIQUES'])} técnicas especializadas; aparência e nome personalizados sem alterar seus custos. |
| Combate | Iniciativa, ação principal, movimento, reações, condições e poções como ação bônus em Aventuras e Masmorras. |
| Jornadas | Quests, exploração de masmorras, objetivos de missão, Arena e despertares pessoais. |
| Mundo | {len(cat['BESTIARY'])} perfis de criaturas e {len(cat['OFFICIAL_NPCS']['entries'])} personagens oficiais com disponibilidade registrada. |
| Reino | Nove esquadrões, festivais, relações, casamento, comércio e economia auditável. |
| Mestre | Painel Clover, continuidade, filas de entrega, consumo de IA, memória e auditoria. |

## Três regras para evitar confusão
1. Um turno é a vez de um participante; uma rodada percorre a iniciativa.
2. Nível, patente, cargo, estágio e reconhecimento arcano são progressos diferentes.
3. O atributo mágico dá uma passiva, sempre ligada, e uma ativa, usada com /afinidade; as técnicas vêm da especialização.

## Guia rápido de criação
Envie cada comando em uma mensagem no grupo indicado:

```text
/criar Akira | masculino | Fogo | P I M
/historia Sou Akira, um aprendiz de Hage que deseja proteger sua aldeia e aprender a controlar as chamas.
/especializar destruicao
/grimorio
/batizar G02 | Centelha da Fornalha
/esquadrao touros-negros
```

Criação e pedido de esquadrão ficam em Fichas; especialização e grimório também podem ser consultados no grupo próprio. Aguarde a aprovação do ingresso. Depois, use /selecionar ID em Aventuras e /iniciar quando sua expedição chegar ao início da fila. /passos e /canais ajudam a encontrar o próximo comando.

## Convenções
P significa Poder. Treinamento é o bônus derivado do nível. Distâncias são em metros; horários seguem São Paulo. Exemplos de nomes e alvos devem ser adaptados à sua ficha. Envie um comando por mensagem. Personagens de referência não ocupam cargos dos jogadores.
''','I · PRIMEIROS PASSOS')
    add('Criação do personagem','Ficha, escolhas iniciais e sorteios definitivos.',old['Criando seu cavaleiro'],'I · PRIMEIROS PASSOS')
    magic,spirits=split_at(old['Magia e grimórios'],'Vínculos espirituais na criação')
    magic=magic.replace('{{SPECIALIZATION_CARDS}}','Consulte o catálogo completo de técnicas no apêndice B.')
    magic+='\n\n## Elemento, especialização e fichas v3\n\nO elemento define o tema e os efeitos próprios do atributo. A especialização define o repertório de técnicas. Em fichas novas, Água, Plantas e Luz permitem técnicas de Recuperação de HP. Os demais elementos seguem as opções de Destruição, Proteção, Controle e Mobilidade. Fichas anteriores conservam seu repertório. Consulte /magia e /antimagia.'
    add('Grimório e especializações','Escolher, aprender, consultar e batizar técnicas.',magic,'II · MAGIA')
    afinidades=read('afinidades.md').split('\n',1)[1];corte=re.search(r'(?m)^## Catálogo dos \d+ atributos$',afinidades)
    add('Afinidades','A passiva e a ativa de cada atributo mágico.',afinidades[:corte.start()]+'\nA passiva e a ativa de cada atributo estão no apêndice A.','II · MAGIA')
    add('Espíritos e mentoria','Contrato, sintonia, técnicas espirituais e Mergulho.',spirits,'II · MAGIA')
    add('Controle de mana, Ki e Zetten','Aprendizado avançado, custo e limites.',read('controle-de-mana.md'),'II · MAGIA')
    add('Magias combinadas','Preparação e cooperação sem multiplicar turnos.',read('magias-combinadas.md'),'II · MAGIA')
    add('Testes e defesas','d20, treinamento e proteção.',old['Testes e defesas'],'III · COMBATE E JORNADAS')
    combat=old['Combate'].replace('Não existe ação bônus.','Existe uma ação bônus de poção por turno nos combates de Aventuras e Masmorras; veja a seção seguinte.')
    combat=combat.replace('Usar técnica ou item ocupa a mesma ação principal dos ataques.','Usar técnica ou /usar-item ocupa a ação principal. /acao-bonus P01 ou P02 usa a reserva bônus nas modalidades suportadas.')
    combat=combat.replace('Leia o capítulo 8 antes de assumir riscos.','Leia Ferimentos e consequências antes de assumir riscos.')
    combat+='\n\n'+read('escolhas-numeradas.md')
    combat+='\n\n'+read('engajamento.md')
    combat+='\n\n'+read('acertos-criticos.md')
    combat+='\n\n'+read('surpresa-e-aproximacao.md')
    combat+='\n\n'+read('lideranca-de-expedicoes.md')
    combat+='\n\n'+read('grimorios-raros.md')
    combat+='\n\n'+read('contratos-demoniacos.md')
    combat+='\n\n'+read('catalogo-contratos-demoniacos.md')
    combat+='\n\n'+read('falas-dos-inimigos.md')
    combat+='\n\n'+read('xp-fim-de-semana.md')
    combat+='\n\n'+read('avisos-de-turno.md')
    combat+='\n\n'+read('condicoes-de-combate.md')
    combat+='\n\n'+read('descanso-e-participacao.md')
    combat+='''

## Intenção, comandos e narração
A narração de combate segue as ações confirmadas pelo motor, com nomes, posições, recursos e proteções atuais. Um escudo consumido ou expirado não continua protegendo o personagem. Frases livres como “avanço” ou “dou um soco” recebem orientação; não executam ataques ou deslocamentos. Uma posição explícita pode gerar uma proposta que exige /confirmar com o código informado. /cena permanece interpretação sem efeito mecânico.

Use /acao atacar 1 para ataque físico, /acao magia 1 para magia básica, /usar ID ALVO para técnica aprendida e /mover POSIÇÃO para movimento. /fim encerra a vez mesmo sem atacar. Durante um ataque pendente, o painel oferece as reações que seus atributos, Av e mana permitem. Sem reação legal, o motor informa a indisponibilidade e resolve o ataque.

## Ação bônus: poções
Durante sua vez em Aventuras ou Masmorras, use /acao-bonus P01 para recuperar até 150 HP ou /acao-bonus P02 para recuperar até 100 mana. É preciso possuir a poção e cumprir seu nível. Uma unidade é consumida e o uso fica registrado. A reserva bônus é liberada no turno próprio seguinte; não acumula de turnos anteriores.

O comando não gasta nem recupera sua ação principal ou movimento. Pode ser usado antes ou depois da ação principal, enquanto a vez ainda for sua. Não funciona durante reação pendente, fora de combate, fora da vez ou com a ficha incapacitada. HP/mana completos recusam o gasto. Cura e mana compartilham a mesma reserva bônus por turno.

O caminho /usar-item continua usando ação principal e seus limites de categoria por encontro. A ação bônus não usa esse limite antigo: sua restrição é uma poção por turno e o estoque. A Arena não oferece /acao-bonus nesta edição; outras habilidades ainda não foram marcadas como bônus. Não use ação bônus para presumir ativação de Ki, Zona, espírito ou técnica.

## Depois do dano: efeitos automáticos
A técnica declara se exige acerto e resistência, acerto com dano efetivo e resistência, somente resistência ou aplicação em si. A ativa da afinidade também pode causar uma condição, se o alvo falhar na resistência indicada. Dano gradual é processado uma vez no início do turno; várias fontes do mesmo estado não somam seus danos. Pode incapacitar, respeitando as regras não letais da Enfermaria.

/acao limpar usa a ação principal para remover as condições mágicas próprias deste módulo. Não desfaz internação, Selo Arcano ou os controles antigos de técnicas. Consulte Afinidades e o apêndice A para os valores de cada atributo.
'''
    add('Combate e economia de ações','Ação principal, bônus, movimento e reação.',combat,'III · COMBATE E JORNADAS')
    add('Continuidade das sessões','Retomar, combinar ausências e aguardar reações.', '''
## Consultar e retomar
/sessao, /sessao resumo e /retomar mostram o encontro e o próximo participante. Retomar preserva recursos, resultados e a reação pendente; não refaz sorteios ou concede recompensa novamente.

## Política escolhida pelo grupo
O administrador propõe /sessao propor sincrona lembrar 5 normal ou /sessao propor assincrona pausar 720 factual. Os participantes aceitam com /sessao aceitar ID; /sessao recusar ID cancela a proposta. Ela só vale depois do aceite de toda a formação.

Síncrona aceita intervalos de 2 a 60 minutos; assíncrona, de 60 a 10.080 minutos. A política pode lembrar ou pausar. Ausência nunca autoriza gastar mana, escolher reação, aceitar dano ou agir pelo jogador. /sessao pausar e /retomar controlam a continuidade depois de uma política acordada.

## Entrega factual
No modo factual, os resultados de comandos podem ser entregues sem esperar a narração. /cena mantém a encenação. A fila de entrega continua independente da conexão do WhatsApp: estar conectado não comprova que uma mensagem foi processada e enviada.
''','III · COMBATE E JORNADAS')
    adventure,bestiary=split_at(old['Aventuras e masmorras'],'Bestiário dos encontros')
    add('Aventuras e masmorras','Formação, portais, exploração, combate e recompensas.',adventure+'\n\n'+read('mural-renovavel.md'),'III · COMBATE E JORNADAS')
    add('Missões de objetivos','Investigar, proteger, resgatar e negociar.',read('objetivos-missao.md'),'III · COMBATE E JORNADAS')
    groupbody=old['Guia dos nove grupos']
    arena=groupbody.split('## Arena de Duelos',1)[1].split('\n## Enfermaria',1)[0]
    add('Arena de Duelos','Consentimento, ranking e consequências não letais.','## Desafios e turnos\n'+arena+'\n\nA ação bônus de poção não está disponível na Arena nesta edição. /acao limpar usa as mesmas regras das aventuras. A ativa da afinidade é um ataque que o oponente pode esquivar ou barrar; veja o capítulo Afinidades.','III · COMBATE E JORNADAS')
    add('Ferimentos e consequências','Incapacidade, risco clínico, internação e recuperação.',old['Ferimentos e consequências'],'III · COMBATE E JORNADAS')
    add('Treinamento, evolução e carreira','Nível, patente, cargo e estágio têm requisitos distintos.',old['Evolução e carreira'],'IV · PROGRESSÃO E REINO')
    add('Despertares pessoais','Missões próprias com evidência e validação.',read('despertares-pessoais.md'),'IV · PROGRESSÃO E REINO')
    squads,rest=split_at(old['Esquadrões, festivais e reconhecimento'],'Relações e casamento')
    relations,_=split_at(rest,'Calendário do Reino e festivais')
    add('Esquadrões e reconhecimento','Representação, feitos, cargos e boletins.',squads,'IV · PROGRESSÃO E REINO')
    add('Relações e casamento','Vínculos, consentimento, celebração e custos.',relations,'IV · PROGRESSÃO E REINO')
    add('Ouro, comércio e equipamentos','Mercado, trocas, impostos, poções e preparação.',old['Ouro e equipamentos'],'IV · PROGRESSÃO E REINO')
    add('Profissões, coleta e fabricação','Materiais, receitas e comércio entre jogadores.',read('profissoes.md'),'IV · PROGRESSÃO E REINO')
    add('Festivais do Reino','Calendário, participação, premiação e Tesouro.',read('festivais.md'),'IV · PROGRESSÃO E REINO')
    add('NPCs, diálogo e mentores','O que pode ser solicitado e o que depende de disponibilidade.',read('npcs-consequencias.md')+'''

## Elenco oficial e serviços
O apêndice E reúne os 87 personagens com facção, cargo de referência, disponibilidade, cursos e missão. /npc BC_ID consulta o personagem; /formacao BC_ID consulta sua formação. Treinos usam /treinar-com BC_ID CURSO | descrição. /missao-npc BC_ID consulta missões; /iniciar-missao-npc BC_ID exige autoridade administrativa.

Pele e Zona exigem três dias de treino e são aprendidas automaticamente ao completar os requisitos, sem prova. Personagens memoriais não oferecem serviços; personagens restritos dependem das regras de disponibilidade. Cargos canônicos não tomam cargos dos jogadores.
''','IV · PROGRESSÃO E REINO')
    add('Guia dos dez canais','Onde consultar, jogar e administrar.',groupbody.replace('nove grupos','dez canais'),'V · CONSULTA E ORGANIZAÇÃO')
    add('Referência rápida','Comandos frequentes, limites e sequência do turno.',old['Referência rápida']+'''

## Comandos adicionados ao combate
| Comando | Uso |
|---|---|
| /magia Nome | Passiva e ativa de qualquer atributo. |
| /afinidade | Sua passiva, sua ativa, o custo e a recarga. |
| /afinidade usar 1 | Usa a ativa no inimigo 1; eu ou a2 para ativas de apoio. |
| /acao limpar | Limpa condições mágicas próprias; ação principal. |
| /acao-bonus P01 | Poção de HP como bônus; Aventuras e Masmorras. |
| /acao-bonus P02 | Poção de mana como bônus; Aventuras e Masmorras. |
| /ameacas | Preparações e respostas aos inimigos. |
| /zonas | Mapa e zonas do encontro. |
| /interagir foco N | Desativa foco próximo com uma ação. |
| /interagir nucleo N | Desativa núcleo próximo com uma ação. |
| /sessao resumo | Mostra encontro e próximo passo. |
| /retomar | Retoma uma sessão pausada. |
''','V · CONSULTA E ORGANIZAÇÃO')
    add('Ferramentas do organizador','Painel, permissões, provas e operação da campanha.',old['Ferramentas do organizador'],'V · CONSULTA E ORGANIZAÇÃO')
    add('Estado das regras e limites','Como interpretar adaptações, testes e disponibilidade.', '''
## Implementado e dependente de configuração
O catálogo registra 104 atributos, cada um com uma passiva e uma ativa. Existem 90 opções iniciais, sendo 18 de escolha direta e 72 de sorteio sem elemento. Os outros 14 poderes são referências bloqueadas na criação. As 10.800 combinações temáticas não são 10.800 efeitos diferentes.

Novos módulos podem exigir um encontro criado com sua versão de regras. A presença do nome de um comando no livro não elimina requisitos de nível, grupo, aprendizado, disponibilidade e permissão. Serviços de IA, agenda e WhatsApp dependem da configuração e execução do serviço.

## Limites conhecidos
A ação bônus atual suporta apenas poções em Aventuras e Masmorras. Não existe turno autônomo de espírito ou invocação. O mapa de combate padrão é linear. Zonas conectadas e obstáculos são um piloto, não um mapa tático geral. Ausência não autoriza ações automáticas do personagem.

Cada atributo faz somente o que a sua passiva e a sua ativa descrevem. Não se infere teleporte irrestrito, imunidade, ressurreição ou anulação completa a partir de identidade narrativa. Chefes e monstros usam somente os poderes com implementação registrada.

## Balanceamento e comprovação
Os testes de regressão verificam execução; não certificam equilíbrio para toda formação. O catálogo completo de efeitos passou por 312 cenários de aplicação: cada atributo em Aventuras, Masmorras e Arena. A proteção contra duplicação, resistência e duração tem testes próprios. Ainda é necessário acompanhar dano, gasto, duração e risco individual em campanha.

## Notas de calibração
'''+read('ajustes-balanceamento.md'),'V · CONSULTA E ORGANIZAÇÃO')
    # Gerado por tools/build_affinity_docs.js a partir das regras em execução.
    magictext=afinidades[corte.end():]
    add('Catálogo dos 104 atributos mágicos','Identidades, efeitos operacionais e acesso.',magictext,'CATÁLOGOS',True)
    add('Catálogo das técnicas','Movimentos atuais e referência de migração.','## Técnicas especializadas atuais\n\n{{SPECIALIZATION_CARDS}}\n\n## IDs legados\n\nOs nomes antigos abaixo identificam a migração de fichas; não são desbloqueios novos.\n\n'+table(['ID','Nome anterior'],[(t['id'],t['name']) for t in cat['TECHNIQUES']]),'CATÁLOGOS',True)
    add('Catálogo de itens mágicos','Preços, equipamento, consumíveis e referências.',old['Catálogo de itens mágicos'],'CATÁLOGOS',True)
    add('Bestiário dos encontros','Perfis, ameaças, respostas e exemplos calculados.',bestiary+'\n\n'+tactics_text(cat),'CATÁLOGOS',True)
    official=cat['OFFICIAL_NPCS'];text=official['reference']+'\n\nCargos de referência não substituem cargos dos jogadores. Facção e disponibilidade são mostradas separadamente dos serviços.\n'
    for faction in dict.fromkeys(n['faction'] for n in official['entries']):
        text+='\n## '+faction+'\n'
        for n in (x for x in official['entries'] if x['faction']==faction):
            courses=', '.join(n['attributes']+n['schools']+n['advanced']) or 'Nenhum curso registrado'
            text+=f"\n### {n['name']} — {n['id']}\n\n**Cargo de referência:** {n['canonical_role']}. **Disponibilidade:** {n['status']}.\n\n**Função na campanha:** {n['campaign_role']}.\n\n**Local:** {n['location']}.\n\n**Cursos:** {courses}. **Missão:** {n['mission_template'] or 'Nenhuma missão registrada'}.\n\n{n['adaptation']}\n"
    add('Elenco oficial e serviços','87 personagens por facção e disponibilidade.',text,'CATÁLOGOS',True)
    # Lista completa do /menu, sem as seções de administrador.
    commands=re.sub(r'(?ms)^\*\*Admin[^\n]*\*\*\n.*?(?=^\*\*|^## |\Z)','',read('grupos/comandos-por-grupo.md'))
    commands=commands[commands.index('## '):]
    add('Todos os comandos por canal','A lista completa do /menu, por assunto.','Tudo o que você encontra em `/menu` → **Todos os comandos**, na mesma ordem. O menu pergunta um campo por vez o que aparece entre chaves; quem preferir digitar substitui a chave pelo valor.\n\n'+commands,'CATÁLOGOS',True)
    # Referências numéricas antigas ficaram inválidas após a reorganização.
    original_titles={i:t for i,(t,_,_) in enumerate(legacy,1)}
    def refs(match):
        num=int(match.group(1));title=original_titles.get(num)
        return 'a seção '+title if title else match.group(0)
    def final_copy(body):
        body=re.sub(r'o capítulo (\d+)\b',refs,body)
        body=body.replace('Sem ação bônus.','Poções podem usar a ação bônus em Aventuras e Masmorras; na Arena ela não está disponível.')
        body=body.replace('Usar uma poção ocupa a ação e o limite compartilhado do encontro.','/usar-item usa ação principal e limite de categoria por encontro; /acao-bonus P01 ou P02 usa a reserva bônus por turno em Aventuras e Masmorras.')
        body=body.replace('Há uma poção por encontro, compartilhada entre HP e mana;','Pelo comando /usar-item há uma poção por encontro, compartilhada entre HP e mana;')
        body=body.replace('Se usar a poção, gasta sua ação','Se usar a poção por /usar-item, gasta sua ação')
        body=body.replace('e não poderá usar outra poção de HP ou mana no mesmo encontro.','e não poderá repetir a categoria pelo comando /usar-item nesse encontro. A alternativa /acao-bonus mantém seu próprio limite por turno e exige estoque.')
        body=body.replace('Veja os exemplos líquidos na seção Ki: percepção e Zetten.','Veja os exemplos líquidos na seção Ouro, comércio e equipamentos.')
        body=body.replace('O catálogo reúne 25 perfis adaptados',f'O catálogo reúne {len(cat["BESTIARY"])} perfis adaptados')
        return body
    out=[(t,sub,final_copy(body)) for t,sub,body in out]
    return out

def table(headers,rows):
    return '\n'.join(['| '+' | '.join(headers)+' |','|'+'|'.join('---' for _ in headers)+'|']+['| '+' | '.join(map(str,row))+' |' for row in rows])

def tactics_text(cat):
    text='\n## Arquétipos e respostas táticas\n\nNos encontros com táticas ativadas, os inimigos podem proteger aliados, perseguir alvos isolados, preparar zonas de controle ou dividir HP com uma invocação. A preparação anuncia alvo, posição e resposta possível. Dano ao HP, selo e deslocamento podem interrompê-la.\n\n'
    for key,p in cat.get('CREATURE_TACTICS',{}).items():
        text+=f"### {key}\n\n**Aviso:** {p.get('warning','Consulte /ameacas')}. **Resposta:** {p.get('counter','Consulte o aviso do encontro')}.\n\n**Parâmetros:** {p.get('cost',0)} mana; alcance {p.get('reach',0)} m; recarga {p.get('cooldown',0)} rodadas; limite {p.get('limit',0)} usos.\n\n"
    return text+'Invocações não criam turno nem recompensas: dividem HP e substituem a ação do invocador. Chefes podem expor um núcleo na segunda fase; /interagir nucleo N a até 2 m consome ação e desativa o objetivo. /interagir foco N remove a zona de controle correspondente. O piloto de zonas conectadas usa oeste, centro e leste e depende de habilitação do encontro.\n'

def chapter_label(index,title):
    return 'Apêndice '+chr(65+APPENDICES.index(title)) if title in APPENDICES else f'Capítulo {index:02}'
