#!/usr/bin/env python3
"""Confere conteúdo, público, navegação e margens dos dois PDFs atuais."""
from pathlib import Path
import json,re,subprocess,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[2]
CAT=json.loads((ROOT/'rpg/nodered/src/catalog.json').read_text())

def inspect(pdf):
 text=subprocess.check_output(['pdftotext','-raw',str(pdf),'-'],text=True);flat=' '.join(text.split())
 tree=ET.fromstring(subprocess.check_output(['pdftohtml','-xml','-stdout','-i',str(pdf)],text=True));pages=tree.findall('page');outside=[];links=0
 for p in pages:
  w,h=float(p.get('width')),float(p.get('height'))
  for t in p.findall('text'):
   x,y,bw,bh=map(float,[t.get('left'),t.get('top'),t.get('width'),t.get('height')])
   if x<20 or x+bw>w-15 or y<8 or y+bh>h-12:outside.append((p.get('number'),''.join(t.itertext())[:70]))
   links+=len(t.findall('.//a'))
 assert not outside,outside
 assert '{{' not in text and 'CONTENTS NOT BUILT' not in text
 assert tree.find('outline') is not None
 return text,flat,tree,pages,links

def check_player(pdf=ROOT/'Livro_do_Jogador_Black_Clover_RPG.pdf'):
 from player_book_content import player_chapters
 text,flat,tree,pages,links=inspect(pdf)
 for required in ['Livro do Jogador','Guia rápido de criação','/criar Akira','/acao atacar','/equipar W12','/arsenal','/despertar','Festivais do Reino','Punição e Banimentos','Continuidade das sessões','97,99%','0,01%','/acao-bonus P01','500 pontos','/redistribuir P I M','não redistribuída']:
  assert required in flat,required
 for bad in ['PostgreSQL','Node-RED','Docker','REDIS_URL','DATABASE_URL','WEBHOOK_SECRET','/rpg/admin/','Painel de economia','Casamentos no dashboard','Ferramentas do organizador','/validar-prova','/nomear','magic_effects_version','unique_magic_catalog']:
  assert bad not in flat,'Conteúdo técnico no jogador: '+bad
 assert 'dashboard' not in flat.lower()
 for e in CAT['MAGIC_CATALOG']:assert e['name'] in flat,e['name']
 for key in ['ITEMS','BESTIARY','SPECIALIZED_TECHNIQUES','TECHNIQUES']:
  for e in CAT[key]:assert re.search(r'\b'+re.escape(e['id'])+r'\b',text),e['id']
 for e in CAT['OFFICIAL_NPCS']['entries']:assert e['id'] in flat,e['id']
 expected=len(player_chapters(CAT));assert len(tree.find('outline').findall('item'))==expected
 for n,p in enumerate(pages,1):
  if n in (1,len(pages)):continue
  footer=[t for t in p.findall('text') if float(t.get('top'))>float(p.get('height'))*.94]
  assert any(''.join(t.itertext()).strip()==str(n-1) for t in footer),('Numeração',n)
 assert links>100
 print(f'OK jogador: {len(pages)} páginas; {expected} divisões; {links} links; catálogos completos e sem infraestrutura/administração.')
 return len(pages)

def check_technical(pdf=ROOT/'Manual_Tecnico_Black_Clover_RPG.pdf'):
 text,flat,tree,pages,links=inspect(pdf)
 for term in ['Manual Técnico','Instalação independente','Node-RED','PostgreSQL','Redis','Evolution','Docker','rpg/deploy/configure.py','rpg/deploy/compose.yaml','x-webhook-secret','SEND_ENABLED','DATABASE_URL','ADMIN_JIDS','pg_dump','pg_restore','backup','X-RPG-Admin','state','outbox','update_flow.js','Diagnóstico','Referência administrativa','Inventário público de variáveis']:
  assert term.lower() in flat.lower(),term
 assert 'SUBSTITUA_POR_OUTRO_HEX' not in flat
 assert 'As chamas que guardam a fronteira' not in flat
 assert len(pages)>=15 and links>40
 print(f'OK técnico: {len(pages)} páginas; {links} links; instalação, estrutura, configuração, backup e diagnóstico presentes.')
 return len(pages)
if __name__=='__main__':check_player();check_technical()
