#!/usr/bin/env python3
"""Verificação do artefato editorial; requer utilitários Poppler locais."""
from pathlib import Path
import json,re,subprocess,sys,xml.etree.ElementTree as ET
from book_content import chapters
# Compatibilidade: a conferência normal agora aponta para o livro de jogadores separado.
if len(sys.argv)>1 and 'Manual_Tecnico' in Path(sys.argv[1]).name:
 from check_split_documents import check_technical
 check_technical(Path(sys.argv[1]).resolve())
 raise SystemExit(0)
if len(sys.argv)==1 or 'Livro_do_Jogador' in Path(sys.argv[1]).name:
 from check_split_documents import check_player
 check_player(Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[2]/'Livro_do_Jogador_Black_Clover_RPG.pdf')
 raise SystemExit(0)
ROOT=Path(__file__).resolve().parents[2];pdf=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT/'Manual_Ampliado_Black_Clover_RPG.pdf'
cat=json.loads((ROOT/'rpg/nodered/src/catalog.json').read_text())
text=subprocess.check_output(['pdftotext','-raw',str(pdf),'-'],text=True)
assert 'Livro do Jogador' in text
for term in ['Festivais do Reino','/participar-evento','/iniciar-evento','sem emissão automática','Premiação de festival','B25']:
 assert term in ' '.join(text.split()),term
for term in ['uma hora real','/treino','dois inícios','Treinamento: onde fazer e para que serve','Poder de Trevor de 1 para 2','Quatro usos diferentes da palavra treino','XP de treino','/treinar M','/perfil']:
 assert term in ' '.join(text.split()),term
assert 'Guia rápido de criação' in text
assert '/esquadrao touros-negros' in ' '.join(text.split())
assert 'Centelha da Fornalha' in text
assert '/historia Sou Akira' in ' '.join(text.split())
for term in ['97,99%','0,01%','Mercado do Reino','Selo Arcano','Grande Cavaleiro','Total acumulado','/delete confirmar']:
 assert term in ' '.join(text.split()),term
for term in ['masculino', 'feminino', '/sexo feminino', 'dez destinos', '/trocar Yuna', '/aceitar-troca', '/enviar-ouro', '10%', '5%', 'arredondada para cima', '/casar Nome | diamante', '500 pontos', '2.500', '1.000', 'Painel de economia', 'Casamentos no dashboard', 'dias, horas e minutos']:
 assert term in ' '.join(text.split()),term
assert 'configurar sete destinos' not in text
assert 'Não há taxa nem emissão' not in text
for item in cat['ITEMS']:assert re.search(r'\b'+item['id']+r'\b',text),item['id']
for creature in cat.get('BESTIARY',[]):assert re.search(r'\b'+creature['id']+r'\b',text),creature['id']
assert 'Bestiário dos encontros' in text
assert text.count('Exemplo calculado, não ficha fixa:')==len(cat.get('BESTIARY',[]))
for term in ['HP inicial / máximo','Mana inicial','Av D / Av I','Dano preparado no exemplo']:
 assert term in ' '.join(text.split()),term
for t in cat.get('SPECIALIZED_TECHNIQUES',[]):assert t['id'] in text and t['name'] in ' '.join(text.split()),t['id']
assert 'Cura exige Recuperação' in ' '.join(text.split())
flat=' '.join(text.split())
for t in cat['TECHNIQUES']:assert t['id'] in text and t['name'] in flat,t['id']
assert '{{' not in text and 'CONTENTS NOT BUILT' not in text
assert 'Inimigos usam intenção não letal.' not in text
xml=subprocess.check_output(['pdftohtml','-xml','-stdout','-i',str(pdf)],text=True)
root=ET.fromstring(xml);pages=root.findall('page');outline=root.find('outline')
expected_chapters=len(chapters(cat))
assert outline is not None and len(outline.findall('item'))==expected_chapters
for term in ['/acao-bonus P01','/acao-bonus P02','/acao limpar','312','104 propriedades','Guia dos dez canais','Continuidade das sessões']:
 assert term in flat,term
for e in cat['MAGIC_CATALOG']:
 assert e['name'] in flat,e['name']
for n in cat['OFFICIAL_NPCS']['entries']:
 assert n['id'] in flat,n['id']
for stale in ['Não existe ação bônus.','Sem ação bônus.','gatilho exclusivo declarado pela técnica','O catálogo reúne 25 perfis','Mana zero incapacita','Mana zero encerra a participação','Mana zero continua incapacitando']:
 assert stale not in flat,stale
assert len(pages)>=20
links=0;outside=[]
for p in pages:
 width=float(p.get('width'));height=float(p.get('height'))
 for block in p.findall('text'):
  left=float(block.get('left'));top=float(block.get('top'));bw=float(block.get('width'));bh=float(block.get('height'))
  if left<20 or left+bw>width-15 or top<8 or top+bh>height-12:outside.append((p.get('number'),''.join(block.itertext())[:65]))
  links+=len(block.findall('.//a'))
assert not outside,outside
assert links>50,links
print(f'OK livro: {len(pages)} páginas; {expected_chapters} divisões; {links} links; {len(cat["MAGIC_CATALOG"])} atributos, {len(cat["OFFICIAL_NPCS"]["entries"])} NPCs, {len(cat["BESTIARY"])} criaturas, {len(cat["ITEMS"])} itens e {len(cat["SPECIALIZED_TECHNIQUES"])} técnicas; texto pesquisável; sem blocos fora da página.')
