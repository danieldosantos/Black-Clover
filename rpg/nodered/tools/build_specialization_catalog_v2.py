"""Catálogo tático explícito; IDs e marcos estáveis, versão anterior preservada."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
p=root/'src/catalog.json';d=json.loads(p.read_text());old=d.get('SPECIALIZED_TECHNIQUES_V1',d['SPECIALIZED_TECHNIQUES']);d['SPECIALIZED_TECHNIQUES_V1']=old
rows=[]
def op(name,**kw):return {'op':name,**kw}
def spell(id,name,spec,kind,mana,reach,cd,role,program,action='primary',**kw):
 prior=next(x for x in old if x['id']==id)
 rows.append(dict(id=id,name=name,specialization=spec,kind=kind,level=prior['level'],choice_level=prior['choice_level'],mana=mana,reach=reach,cooldown=cd,role=role,program=program,action=action,version=2,**kw))
A=lambda s=1,**kw:op('attack',scale=s,**kw)
W=lambda s=1,**kw:op('ward',scale=s,**kw)
H=lambda s=1,**kw:op('heal',scale=s,**kw)
E=lambda name,**kw:op(name,**kw)
spell('G01','Pulso','shared','basic',25,20,0,'Ataque econômico',[A(.5)])
spell('G02','Rajada de Pressão','shared','projectile',100,20,1,'Pressionar a aproximação',[A(1),E('slow',amount=2,save='V',duration=1)])
spell('G03','Escudo Persistente','shared','ward',100,12,2,'Absorver uma ameaça',[W(1,charges=1,duration=2)])
spell('G12','Impacto Concentrado','destruicao','strike',125,20,2,'Explosão em alvo único',[A(1.25)])
spell('G13','Guarda de Vanguarda','protecao','guard',100,12,3,'Sustentar dois impactos',[E('guard',amount=.4,charges=2,duration=2)])
spell('G14','Amarra de Aproximação','controle','root',100,18,3,'Conter avanço físico',[A(.3),E('root',save='V',duration=1)])
spell('G15','Quebra de Preparação','controle','push',100,18,3,'Interromper golpe anunciado',[A(.4),E('interrupt',save='I'),E('push',distance=3,save='D')])
spell('G16','Arrancada Mágica','mobilidade','dash',50,6,2,'Ampliar movimento sem perder ataque',[E('move',bonus=6)],action='movement',target_mode='position')
spell('G17','Passo Velado','mobilidade','evasion',75,0,3,'Mover com proteção de acerto',[E('move',bonus=0),E('cover',amount=1,charges=2,duration=2)],action='movement',target_mode='position')
spell('G18','Recomposição','recuperacao','heal',125,12,3,'Curar aliado consciente',[H(1)],recovery=True)
spell('G19','Amparo Preventivo','recuperacao','ward',75,12,2,'Proteger e tratar lentidão',[W(.6,duration=2),E('cleanse',types=['slow'])])
# Cada marco oferece duas decisões, preservando os 80 IDs e os espaços já aprendidos.
def pair(start,spec,defs):
 for i,x in enumerate(defs):
  name,kind,mana,reach,cd,role,program,*extra=x
  spell(f'G{start+i:02}',name,spec,kind,mana,reach,cd,role,program,**(extra[0] if extra else {}))
pair(20,'destruicao',[
 ('Lança Perfurante','strike',150,20,2,'Vencer Vigor',[A(1.05,pierce=.4)]),
 ('Explosão de Cerco','area',150,16,3,'Punir alvos agrupados',[A(.8)],{'targets':2,'radius':4}),
 ('Ruptura de Barreira','strike',175,20,3,'Abrir proteção antes do impacto',[E('shatter',amount=250),A(1)]),
 ('Execução Arcana','strike',175,20,3,'Finalizar inimigo ferido',[A(1,condition='wounded',bonus=.6)]),
 ('Disparo de Supressão','strike',200,22,3,'Punir conjurador que prepara ataque',[A(1,condition='prepared',bonus=.5),E('interrupt',save='I')]),
 ('Estilhaços Cruzados','area',200,18,3,'Distribuir dano e abrir defesas',[A(.7),E('expose',amount=.15,charges=1,duration=2)],{'targets':3,'radius':5}),
 ('Marca de Demolição','strike',225,22,4,'Preparar foco ofensivo do grupo',[A(.8),E('expose',amount=.25,charges=3,duration=2)]),
 ('Ponto de Ruptura','strike',225,20,3,'Explorar alvo contido ou lento',[A(1.05,condition='controlled',bonus=.6,pierce=.25)]),
 ('Bombardeio Dirigido','area',250,24,4,'Alcançar posições separadas',[A(.85)],{'targets':3,'radius':60}),
 ('Colapso de Cobertura','strike',250,22,4,'Desmontar proteção e punir defesa',[E('shatter',amount=500),A(1.1,condition='guarded',bonus=.4)]),
 ('Detonação de Marca','strike',275,24,4,'Converter vulnerabilidade em dano',[A(1.15,condition='marked',bonus=.65),E('consume_mark')]),
 ('Varredura de Vanguarda','area',275,18,4,'Quebrar linha de frente',[A(.8),E('push',distance=4,save='D')],{'targets':3,'radius':6}),
 ('Execução em Cadeia','strike',325,24,4,'Converter abate em pressão para a próxima ação',[A(1.35,pierce=.3),E('on_defeat',amount=.25,mana=50,duration=2)]),
 ('Fogo de Contenção','area',300,20,4,'Punir agrupamento e reduzir resposta',[A(.85),E('weaken',amount=.2,charges=1,duration=2)],{'targets':3,'radius':6}),
 ('Cataclismo Coordenado','area',450,26,6,'Abrir o caminho para o grupo',[E('shatter',amount=400),A(1.15),E('expose',amount=.2,charges=2,duration=2)],{'targets':3,'radius':8,'limit':1}),
 ('Sentença do Núcleo','strike',450,24,6,'Decidir uma janela contra o boss',[A(1.5,condition='prepared_or_wounded',bonus=.75,pierce=.35),E('interrupt',save='I')],{'limit':1}),
])
pair(36,'protecao',[
 ('Barreira de Reserva','ward',125,15,3,'Absorver dois ataques menores',[W(.8,charges=2,duration=2)]),
 ('Vínculo de Interceptação','guard',125,12,3,'Dividir ameaça com o protetor',[E('intercept',amount=.35,charges=2,duration=2)],{'ally_only':True}),
 ('Escudo de Resposta','ward',150,15,3,'Amortecer e devolver parte do impacto',[W(.8,duration=2),E('retaliate',amount=.2,cap=150,charges=1,duration=2)]),
 ('Abrigo Compartilhado','ward',150,10,3,'Proteger até três companheiros próximos',[W(.6,duration=2)],{'target_mode':'allies','targets':3,'radius':6}),
 ('Guarda de Conjurador','guard',175,15,4,'Proteger preparação e reduzir pressão',[E('guard',amount=.4,charges=1,duration=2),W(.7,duration=2)]),
 ('Dissipação Defensiva','ward',150,15,3,'Dispersar marcas adversárias e refazer escudo',[E('cleanse',types=['expose','mark']),W(.8,duration=2)]),
 ('Linha de Escudos','ward',200,14,4,'Cobrir aliados agrupados por dois impactos',[W(.65,charges=2,duration=2)],{'target_mode':'allies','targets':3,'radius':5}),
 ('Sentinela de Retaguarda','guard',200,18,4,'Interceptar e bloquear o golpe restante',[E('intercept',amount=.4,charges=2,duration=2),W(.5,duration=2)],{'ally_only':True}),
 ('Refúgio Contra Magia','ward',225,15,4,'Reduzir três ameaças mágicas',[E('guard',amount=.5,charges=3,duration=2,damage_kind='magic')]),
 ('Bastião Corporal','guard',225,15,4,'Reduzir três ameaças físicas',[E('guard',amount=.5,charges=3,duration=2,damage_kind='physical')]),
 ('Círculo de Proteção','ward',250,16,4,'Sustentar posição defensiva do grupo',[E('zone',mode='guard',amount=.3,radius=6,duration=2)],{'target_mode':'position'}),
 ('Reversão de Pressão','guard',250,18,4,'Proteger com resposta aos agressores',[E('guard',amount=.35,charges=2,duration=2),E('retaliate',amount=.25,cap=250,charges=2,duration=2)]),
 ('Muralha de Retomada','ward',300,20,5,'Limpar controle e refazer a proteção',[E('cleanse',types=['slow','root','expose']),W(1.4,charges=2,duration=2)]),
 ('Âncora de Proteção','guard',300,18,5,'Preservar posição e preparação do aliado',[E('anchor',charges=2,duration=3),E('guard',amount=.35,charges=2,duration=3)]),
 ('Cidadela dos Companheiros','ward',450,20,6,'Fortificar o grupo por uma janela',[W(1,charges=2,duration=3),E('cover',amount=1,charges=2,duration=3)],{'target_mode':'allies','targets':3,'radius':10,'limit':1}),
 ('Última Linha','guard',425,20,6,'Sustentar aliado sob foco prolongado',[W(1,duration=3),E('guard',amount=.5,charges=3,duration=3),E('cleanse',types=['slow','root','expose'])],{'limit':1}),
])
pair(52,'controle',[
 ('Prisão de Avanço','root',125,20,3,'Conter e reduzir a perseguição',[A(.3),E('root',save='V',duration=1),E('slow',amount=2,save='V',duration=2)]),
 ('Desarme de Ritmo','push',125,18,3,'Reduzir a próxima ofensiva',[A(.35),E('weaken',amount=.25,charges=1,save='I',duration=2)]),
 ('Arrasto Tático','push',150,18,3,'Trazer inimigo para a linha de frente',[A(.35),E('pull',distance=5,save='D')]),
 ('Quebra de Mira','root',150,20,3,'Prejudicar a precisão do inimigo',[A(.35),E('accuracy_down',amount=2,charges=2,save='I',duration=2)]),
 ('Campo de Lentidão','root',175,18,4,'Cobrar movimento ao atravessar posição',[E('zone',mode='slow',amount=4,radius=5,duration=2)],{'target_mode':'position'}),
 ('Silenciamento de Alcance','root',175,20,4,'Obrigar mago a se aproximar',[A(.3),E('range_lock',amount=10,save='I',duration=2)]),
 ('Rompimento de Canalização','push',200,22,3,'Interromper preparo e limitar resposta',[A(.5),E('interrupt',save='I'),E('weaken',amount=.2,charges=1,save='I',duration=2)]),
 ('Separação de Vanguarda','push',200,20,4,'Afastar a linha inimiga agrupada',[A(.35),E('push',distance=6,save='D'),E('slow',amount=2,save='V',duration=1)],{'targets':2,'radius':5}),
 ('Cerco de Mana','root',225,22,4,'Conter vários inimigos sem tirar ataques',[A(.25),E('root',save='V',duration=1)],{'targets':3,'radius':6}),
 ('Abertura Coordenada','push',225,22,4,'Marcar alvo para os ataques dos aliados',[A(.4),E('expose',amount=.2,charges=3,save='I',duration=2)]),
 ('Zona de Interdição','root',250,22,4,'Limitar alcance em uma região',[E('zone',mode='range_lock',amount=10,radius=6,duration=2)],{'target_mode':'position'}),
 ('Desorganização do Núcleo','push',250,22,4,'Apagar preparação e proteções do alvo',[A(.45),E('interrupt',save='I'),E('shatter',amount=500)]),
 ('Convergência Forçada','push',300,24,5,'Agrupar inimigos para ataques de área',[A(.3),E('pull',distance=8,save='D')],{'targets':3,'radius':60}),
 ('Esgotamento Ofensivo','root',300,24,5,'Reduzir impactos e precisão de um alvo',[A(.4),E('weaken',amount=.3,charges=2,save='I',duration=2),E('accuracy_down',amount=1,charges=2,save='I',duration=2)]),
 ('Domínio de Interdição','root',425,24,6,'Dominar espaço sem remover turnos',[E('zone',mode='slow',amount=4,radius=8,duration=3),E('zone',mode='range_lock',amount=10,radius=8,duration=3)],{'target_mode':'position','limit':1}),
 ('Ruptura de Formação','push',425,24,6,'Desmontar preparos e dispersar três ameaças',[A(.6),E('interrupt',save='I'),E('push',distance=8,save='D'),E('expose',amount=.15,charges=1,save='I',duration=2)],{'targets':3,'radius':8,'limit':1}),
])
pair(68,'mobilidade',[
 ('Investida Encadeada','strike',100,10,3,'Avançar e golpear na mesma ação',[E('approach',distance=8),A(.8)],{'uses_movement':True}),
 ('Retirada Coberta','dash',75,4,3,'Afastar-se com proteção ao próximo impacto',[E('move',bonus=4),E('guard',amount=.3,charges=1,duration=2)],{'action':'movement','target_mode':'position'}),
 ('Extração Aliada','dash',125,14,3,'Retirar aliado de posição perigosa',[E('rescue',distance=10),W(.5,duration=2)]),
 ('Troca de Flanco','dash',100,12,3,'Trocar lugar com aliado sem perder ação',[E('swap'),E('cover',amount=1,charges=1,duration=2)],{'action':'movement'}),
 ('Ruptura de Cerco','area',150,12,3,'Atacar inimigos próximos e recuar',[A(.5),E('retreat',distance=8)],{'targets':2,'radius':4,'uses_movement':True}),
 ('Passagem Assistida','dash',150,14,3,'Avançar junto com um aliado',[E('carry',distance=10)],{'target_mode':'ally_position','uses_movement':True,'ally_only':True}),
 ('Ataque de Passagem','strike',175,16,3,'Avançar sobre defesa resistente',[E('approach',distance=14),A(.95,pierce=.25)],{'uses_movement':True}),
 ('Evasão de Contato','evasion',125,4,3,'Mover-se com proteção contra acerto',[E('move',bonus=4),E('cover',amount=2,charges=2,duration=2)],{'action':'movement','target_mode':'position'}),
 ('Corredor de Retirada','dash',200,18,4,'Acelerar aliados dentro de uma região',[E('zone',mode='haste',amount=4,radius=6,duration=2),E('zone',mode='cover',amount=1,radius=6,duration=2)],{'target_mode':'position'}),
 ('Desvio de Ameaça','dash',200,18,4,'Extrair e amortecer ataques contra aliado',[E('rescue',distance=14),E('guard',amount=.5,charges=1,duration=2)]),
 ('Intercâmbio de Vanguarda','push',225,18,4,'Trocar posição com inimigo resistente',[A(.3),E('swap_hostile',save='D')],{'uses_movement':True}),
 ('Ataque e Retirada','strike',225,20,4,'Golpear e sair da resposta física',[A(.85),E('retreat',distance=10),E('cover',amount=1,charges=1,duration=2)],{'uses_movement':True}),
 ('Ponte de Evacuação','dash',275,20,4,'Trazer até três aliados para perto',[E('rescue',distance=18),W(.5,duration=2)],{'target_mode':'allies','targets':3,'radius':10}),
 ('Fenda de Avanço','dash',225,12,4,'Romper contenção própria e reposicionar',[E('cleanse',types=['root','slow']),E('move',bonus=12)],{'action':'movement','target_mode':'position','escape_root':True}),
 ('Assalto Coordenado','strike',400,24,6,'Abrir ofensiva conjunta sem ações extras',[E('approach',distance=22),A(1.2),E('rally',amount=.2,charges=1,duration=2)],{'uses_movement':True,'limit':1}),
 ('Retirada Impossível','dash',400,24,6,'Libertar e reunir aliados sob pressão',[E('cleanse',types=['root','slow']),E('rescue',distance=22),E('guard',amount=.4,charges=2,duration=2)],{'target_mode':'allies','targets':3,'radius':12,'limit':1}),
])
pair(84,'recuperacao',[
 ('Sutura e Limpeza','heal',150,15,3,'Curar e retirar dano persistente mágico',[H(1),E('cleanse',types=['dot'])],{'recovery':True}),
 ('Reserva Vital','ward',125,15,3,'Proteger e restaurar aos poucos',[W(.5,duration=2),E('regen',scale=.35,charges=2,duration=3)],{'recovery':True}),
 ('Tratamento de Choque','heal',175,15,3,'Retomar aliado ferido e desacelerado',[H(1.15),E('cleanse',types=['slow','root'])],{'recovery':True}),
 ('Transfusão de Mana','ward',200,12,4,'Devolver reserva a um aliado',[E('mana',amount=100)],{'limit':1,'ally_only':True}),
 ('Triagem Compartilhada','heal',225,15,4,'Tratar dois aliados próximos',[H(.75)],{'target_mode':'allies','targets':2,'radius':6,'recovery':True}),
 ('Amparo Purificante','ward',175,16,3,'Retirar prejuízo ofensivo e proteger',[E('cleanse',types=['accuracy_down','weaken','range_lock']),W(.8,duration=2)]),
 ('Recomposição de Emergência','heal',250,18,4,'Priorizar aliado abaixo de metade do HP',[H(1.2,condition='wounded',bonus=.6)],{'recovery':True}),
 ('Vigília Restauradora','heal',225,18,4,'Sustentar cura em três turnos próprios',[E('regen',scale=.6,charges=3,duration=4),E('cleanse',types=['dot'])],{'recovery':True}),
 ('Resposta Vital','heal',275,20,4,'Restaurar quem sobreviver aos próximos impactos',[H(.5),E('mend',scale=.6,charges=2,duration=3)],{'recovery':True}),
 ('Escudo de Convalescença','ward',250,18,4,'Manter aliado tratado sob proteção',[H(.7),W(1,charges=2,duration=2)],{'recovery':True}),
 ('Círculo de Recuperação','heal',325,20,5,'Tratar três aliados sem reviver',[H(.8),E('cleanse',types=['dot'])],{'target_mode':'allies','targets':3,'radius':8,'recovery':True}),
 ('Reposição Assistida','ward',300,18,5,'Dar reserva e liberar ataque enfraquecido',[E('mana',amount=150),E('cleanse',types=['weaken','accuracy_down'])],{'limit':1,'ally_only':True}),
 ('Restabelecimento Profundo','heal',350,22,5,'Curar alvo sob múltiplas condições',[H(1.5,condition='debuffed',bonus=.5),E('cleanse',types=['dot','slow','root','weaken','accuracy_down','range_lock'])],{'recovery':True}),
 ('Sustento da Retaguarda','ward',325,20,5,'Proteger grupo e recuperar em dois turnos',[W(.7,duration=2),E('regen',scale=.45,charges=2,duration=3)],{'target_mode':'allies','targets':3,'radius':8,'recovery':True}),
 ('Renovação dos Companheiros','heal',500,24,6,'Recompor grupo consciente e retirar condições',[H(1.3),E('cleanse',types=['dot','slow','root','weaken','accuracy_down','range_lock'])],{'target_mode':'allies','targets':3,'radius':10,'recovery':True,'limit':1}),
 ('Pacto de Continuidade','ward',475,22,6,'Sustentar aliado sem cancelar regras clínicas',[H(.8),W(1.3,charges=2,duration=3),E('regen',scale=.65,charges=3,duration=4)],{'recovery':True,'limit':1}),
])
assert len(rows)==91 and {x['id'] for x in rows}=={x['id'] for x in old}
assert all(x['program'] and x['role'] for x in rows)
for x in rows:
 if x['action']=='movement':assert not any(p['op']=='attack' for p in x['program'])
 x['target_mode']=x.get('target_mode','enemy' if any(p['op']=='attack' for p in x['program']) else 'ally')
 x['description']=x['role']+'. Consulte /tecnica '+x['id']+' para regras, duração e alvos.'
d['SPECIALIZATION_TACTICS_VERSION']=2;d['SPECIALIZED_TECHNIQUES']=rows
for spec in d['MAGIC_SPECIALIZATIONS']:
 spec['description']={'destruicao':'Pressão ofensiva, ruptura de proteção e exploração de janelas; sem cura.','protecao':'Absorção persistente, interceptação e defesa dos companheiros; sem cura.','controle':'Interromper preparos e limitar movimento, precisão e alcance; sem retirar turnos.','mobilidade':'Ataques em movimento, extração de aliados e reposicionamento; sem cura.','recuperacao':'Cura de conscientes, tratamento de condições e reserva de mana; sem reviver ou antecipar alta.'}[spec['id']]
p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
import subprocess
program="const fs=require('fs'),D=require('./src/catalog.json'),R=require('./src/rules').createRules(D);const rows=JSON.parse(fs.readFileSync(0,'utf8'));process.stdout.write(JSON.stringify(rows.map(t=>({...t,description:R.tactics.describe(t)}))));"
result=subprocess.run(['node','-e',program],cwd=root,input=json.dumps(rows,ensure_ascii=False),text=True,capture_output=True,check=True)
rows=json.loads(result.stdout);d['SPECIALIZED_TECHNIQUES']=rows
p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n');(root/'catalogs/specializations-v2.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
print('91 técnicas táticas v2; IDs/marcos preservados e catálogo v1 arquivado no pacote.')
