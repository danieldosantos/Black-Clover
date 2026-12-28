#!/usr/bin/env python3
"""Edição em duas colunas, ilustrações integradas, notas e paginação espelhada.
O PDF de referência orienta o projeto gráfico; o conteúdo vem da campanha.
"""
from pathlib import Path
import html,json,re,subprocess,textwrap,xml.etree.ElementTree as ET
import markdown
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT,TA_JUSTIFY
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.platypus import (BaseDocTemplate,PageTemplate,Frame,Flowable,Paragraph,
    Table,TableStyle,Spacer,PageBreak,NextPageTemplate,KeepTogether,FrameSplitter,ActionFlowable)
from reportlab.platypus.tableofcontents import TableOfContents
import build_manual_pdf as m
from current_rules import current_rules
from book_revision import chapter_label,PARTS
from player_book_content import player_chapters
from manual_bestiary import references,creature_sheet

ROOT=m.ROOT;W,H=m.W,m.H;M=38;GAP=22;FULL=W-2*M;COL=(FULL-GAP)/2
ART=ROOT/'rpg/assets/player-book/editorial'
OUT=ROOT/'Livro_do_Jogador_Black_Clover_RPG.pdf'
PAPER=colors.HexColor('#fffdf7');INK=colors.HexColor('#292720');COPPER=colors.HexColor('#91432b')
GOLD=colors.HexColor('#b59a5a');SAGE=colors.HexColor('#e7eddf');MUTED=colors.HexColor('#746b5d')
STYLE={
 'body':ParagraphStyle('BookBody',fontName='Book',fontSize=10,leading=12.3,textColor=INK,spaceAfter=5,alignment=TA_JUSTIFY,allowWidows=0,allowOrphans=0),
 'h2':ParagraphStyle('BookHeading2',fontName='Book-Bold',fontSize=13.2,leading=15,textColor=COPPER,spaceBefore=10,spaceAfter=7,keepWithNext=True),
 'h3':ParagraphStyle('BookHeading3',fontName='Book-Bold',fontSize=11.3,leading=13,textColor=COPPER,spaceBefore=8,spaceAfter=4,keepWithNext=True),
 'cell':ParagraphStyle('BookCell',fontName='BookSans',fontSize=7.4,leading=9.7,textColor=INK,spaceAfter=0),
 'thead':ParagraphStyle('BookTableHead',fontName='BookSans-Bold',fontSize=7.3,leading=9.5,textColor=INK),
 'cardtitle':ParagraphStyle('CardTitle',fontName='Book-Bold',fontSize=11.3,leading=13,textColor=COPPER,spaceAfter=4),
 'cardmeta':ParagraphStyle('CardMeta',fontName='BookSans',fontSize=7,leading=9.5,textColor=MUTED,spaceAfter=5),
 'cardbody':ParagraphStyle('CardBody',fontName='Book',fontSize=9.4,leading=11.8,textColor=INK,spaceAfter=0),
 'front':ParagraphStyle('FrontTitle',fontName='Book-Bold',fontSize=30,leading=34,textColor=COPPER,spaceAfter=16),
 'small':ParagraphStyle('BookSmall',fontName='Book',fontSize=8,leading=10.5,textColor=MUTED,spaceAfter=5),
 'note':ParagraphStyle('NoteBody',fontName='BookSans',fontSize=8.1,leading=10.8,textColor=INK,spaceAfter=5),
 'notetitle':ParagraphStyle('NoteTitle',fontName='BookSans-Bold',fontSize=7.5,leading=10,textColor=COPPER,spaceAfter=5),
 'code':ParagraphStyle('CommandText',fontName='BookMono',fontSize=6.8,leading=9.5,textColor=INK,spaceAfter=0),
}
m.ST.update(STYLE);m.FULL=COL

class RuleHeading(Paragraph):
 def draw(self):
  super().draw()
  if self.style.name=='BookHeading2':
   self.canv.saveState();self.canv.setStrokeColor(GOLD);self.canv.setLineWidth(.45)
   self.canv.line(0,-2,self.width,-2);self.canv.restoreState()

def panel(parts,width=COL,command=False):
 t=Table([[parts]],colWidths=[width],hAlign='LEFT')
 t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,-1),SAGE if not command else colors.HexColor('#f0ebdf')),
   ('LINEABOVE',(0,0),(-1,0),.7,GOLD),('LINEBELOW',(0,-1),(-1,-1),.7,GOLD),
   ('LEFTPADDING',(0,0),(-1,-1),9),('RIGHTPADDING',(0,0),(-1,-1),9),
   ('TOPPADDING',(0,0),(-1,-1),8),('BOTTOMPADDING',(0,0),(-1,-1),7)]))
 return t
m.box=lambda parts:panel(parts)

def note(title,text):
 return KeepTogether([panel([Paragraph(m.esc(title.upper()),STYLE['notetitle']),Paragraph(text,STYLE['note'])]),Spacer(1,9)])

class WideBlock:
 def __init__(self,parts):self.parts=parts

def make_table(el,width):
 rows=[]
 for idx,row in enumerate(el.iter('tr')):
  rows.append([Paragraph(m.inline(cell),STYLE['thead' if idx==0 else 'cell']) for cell in row])
 n=max(map(len,rows));heads=[p.getPlainText() for p in rows[0]]
 if n==2:fractions=[.38,.62] if heads[0] in ('Atributo','ID','Estatística','Letra') else [.48,.52]
 elif n==3:
  if heads[0]=='Ação':fractions=[.47,.17,.36]
  elif heads[0]=='Atributo':fractions=[.22,.39,.39]
  else:fractions=[.23,.27,.50] if heads[0] not in ('Data anual','Festival') else [.18,.42,.40]
 elif n==4:fractions=[.13,.47,.20,.20]
 elif n==6 and heads[0]=='ID':fractions=[.08,.34,.12,.20,.08,.18]
 else:fractions=[1/n]*n
 if n==4 and 'Dano ganho' in ' '.join(heads):fractions=[.12,.28,.33,.27]
 t=Table(rows,colWidths=[width*f for f in fractions],repeatRows=1,hAlign='LEFT')
 t.setStyle(TableStyle([('ROWBACKGROUNDS',(0,1),(-1,-1),[SAGE,PAPER]),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#d8e0cb')),
  ('LINEBELOW',(0,0),(-1,0),.5,GOLD),('LINEBELOW',(0,-1),(-1,-1),.4,GOLD),('VALIGN',(0,0),(-1,-1),'TOP'),
  ('LEFTPADDING',(0,0),(-1,-1),4),('RIGHTPADDING',(0,0),(-1,-1),4),('TOPPADDING',(0,0),(-1,-1),4),('BOTTOMPADDING',(0,0),(-1,-1),4)]))
 return t

def blocks(source,width=COL):
 tree=ET.fromstring('<root>'+markdown.markdown(m.clean(source),extensions=['tables','fenced_code'])+'</root>');out=[]
 def emit(el):
  if el.tag in ('h1','h2','h3','h4'):
   out.append(RuleHeading(m.inline(el),STYLE['h2' if el.tag in ('h1','h2') else 'h3']))
  elif el.tag=='p':out.append(Paragraph(m.inline(el),STYLE['body']))
  elif el.tag in ('ul','ol'):
   for n,item in enumerate(el.findall('li'),1):out.append(Paragraph((str(n)+'. ' if el.tag=='ol' else '• ')+m.inline(item),STYLE['body']))
  elif el.tag=='pre':
   raw=''.join(el.itertext()).strip();lines=[]
   limit=int((width-18)/m.pdfmetrics.stringWidth('M','BookMono',6.8))
   for line in raw.splitlines():lines.extend(textwrap.wrap(line,width=limit,replace_whitespace=False,drop_whitespace=True,break_long_words=True,break_on_hyphens=False) or [''])
   for offset in range(0,len(lines),18):
    body='<br/>'.join(html.escape(line).replace(' ','&#160;') for line in lines[offset:offset+18])
    out.append(KeepTogether([panel([Paragraph('COMANDOS',STYLE['notetitle']),Paragraph(body,STYLE['code'])],width,True),Spacer(1,8)]))
  elif el.tag=='blockquote':
   parts=[Paragraph(m.inline(p),STYLE['note']) for p in el.findall('p')]
   if parts:out.extend([panel([Paragraph('NOTA DE JOGO',STYLE['notetitle'])]+parts,width),Spacer(1,8)])
  elif el.tag=='table':
   n=max(len(list(row)) for row in el.iter('tr'))
   if n>=4 and width==COL:
    parts=[]
    if out and isinstance(out[-1],RuleHeading):parts.append(out.pop())
    parts.extend([make_table(el,FULL),Spacer(1,8)])
    out.append(WideBlock(parts))
   else:out.extend([make_table(el,width),Spacer(1,9)])
  else:
   for child in el:emit(child)
 for child in tree:emit(child)
 return out

class SetChapter(ActionFlowable):
 def __init__(self,index,title,subtitle):super().__init__(());self.data=index,title,subtitle
 def apply(self,doc):doc.chapter_index,doc.chapter,doc.subtitle=self.data

class ChapterMark(Flowable):
 def __init__(self,index,title):super().__init__();self.index=index;self.title=title;self.width=self.height=1;self.keepWithNext=True
 def draw(self):pass

class BookDoc(BaseDocTemplate):
 def beforeDocument(self):self.chapter='';self.subtitle='';self.chapter_index=0;self.section_index=0
 def afterFlowable(self,f):
  if isinstance(f,ChapterMark):
   self.section_index=0;key=f'ch-{f.index:02}';label=chapter_label(f.index,f.title)+' — '+f.title
   self.canv.bookmarkPage(key);self.canv.addOutlineEntry(label,key,0);self.notify('TOCEntry',(0,label,self.page-1,key))
  elif isinstance(f,Paragraph) and f.style.name in ('BookHeading2','CreatureHeading') and self.chapter_index:
   self.section_index+=1;key=f'ch-{self.chapter_index:02}-s-{self.section_index}'
   title=f.getPlainText();self.canv.bookmarkPage(key);self.canv.addOutlineEntry(title,key,1)
   if f.style.name=='BookHeading2':self.notify('TOCEntry',(1,title,self.page-1,key))

def fit_image(c,path,x,y,width,height):
 im=ImageReader(str(path));iw,ih=im.getSize();scale=min(width/iw,height/ih)
 c.drawImage(im,x+(width-iw*scale)/2,y,width=iw*scale,height=ih*scale,mask='auto')

def background(c,doc):
 c.saveState();c.setFillColor(PAPER);c.rect(0,0,W,H,fill=1,stroke=0)
 c.setStrokeColor(colors.HexColor('#d6cdbd'));c.setLineWidth(.4);c.line(M,41,W-M,41)
 page=doc.page-1;right=page%2==1
 c.setFillColor(COPPER);c.setFont('Book-Bold',11)
 if right:c.drawRightString(W-M,26,str(page))
 else:c.drawString(M,26,str(page))
 label=(doc.chapter or 'Livro do Jogador').upper()
 while m.pdfmetrics.stringWidth(label,'BookSans',6.2)>360:label=label[:-1]
 c.setFont('BookSans',6.2);c.setFillColor(MUTED)
 if right:c.drawRightString(W-M-24,27,label)
 else:c.drawString(M+24,27,label)
 if doc.pageTemplate.id=='toc':
  c.setFillColor(COPPER);c.setFont('Book-Bold',28);c.drawString(M,H-53,'Sumário')
  c.setStrokeColor(GOLD);c.line(M,H-65,W-M,H-65)
 if doc.pageTemplate.id.startswith('chapter'):
  c.setFillColor(COPPER);c.setFont('BookSans-Bold',8)
  c.drawString(M,H-39,chapter_label(doc.chapter_index,doc.chapter).upper())
  title=Paragraph(m.esc(doc.chapter),ParagraphStyle('ChapterTitle',fontName='Book-Bold',fontSize=27,leading=29,textColor=COPPER))
  _,h=title.wrap(FULL,80);title.drawOn(c,M,H-53-h)
  subtitle=Paragraph(m.esc(doc.subtitle),ParagraphStyle('ChapterSubtitle',fontName='Book-Italic',fontSize=10,leading=12,textColor=MUTED))
  _,sh=subtitle.wrap(FULL,40);subtitle.drawOn(c,M,H-62-h-sh)
  c.setStrokeColor(GOLD);c.setLineWidth(.7);c.line(M,H-147,W-M,H-147)
  if doc.pageTemplate.id.startswith('chapter-art-'):
   key=doc.pageTemplate.id.removeprefix('chapter-art-')
   fit_image(c,ART/(key+'-v1.png'),M-18,53,COL+20,H-214)
 else:
  c.setFillColor(MUTED);c.setFont('BookSans',6.3);c.drawString(M,H-25,'CLOVER • LIVRO DO JOGADOR')
  c.drawRightString(W-M,H-25,'EDIÇÃO '+m.STAMP)
 c.restoreState()

class Cover(Flowable):
 def __init__(self,back=False):super().__init__();self.back=back;self.width=self.height=1
 def draw(self):
  c=self.canv;c.saveState();c.resetTransforms()
  path=ROOT/'rpg/assets/player-book/contracapa-v1.png' if self.back else ART/'capa-editorial-v1.png'
  im=ImageReader(str(path));iw,ih=im.getSize();scale=max(W/iw,H/ih)
  c.drawImage(im,(W-iw*scale)/2,(H-ih*scale)/2,width=iw*scale,height=ih*scale)
  c.setFillColor(colors.HexColor('#14251e'));c.setFillAlpha(.82)
  panel_height=300 if self.back else 215;c.rect(0,H-panel_height,W,panel_height,fill=1,stroke=0);c.setFillAlpha(1)
  c.setStrokeColor(colors.HexColor('#dfc28a'));c.setLineWidth(.6);c.rect(25,25,W-50,H-50,fill=0,stroke=1)
  c.setFillColor(colors.HexColor('#f9edce'));c.setFont('BookSans-Bold',9);c.drawCentredString(W/2,H-57,'C L O V E R   •   R P G')
  if self.back:
   content='Toda jornada começa com uma escolha.<br/><br/>Crie seu cavaleiro, descubra seu grimório e lute ao lado do seu esquadrão. Encontre as regras, os comandos e as possibilidades para escrever sua história no Reino de Clover.'
   p=Paragraph(content,ParagraphStyle('Back',fontName='Book',fontSize=17,leading=23,textColor=colors.HexColor('#f9edce')))
   _,ph=p.wrap(FULL-50,200);p.drawOn(c,M+25,H-105-ph)
  else:
   c.setFont('Book-Bold',46);c.drawCentredString(W/2,H-122,'LIVRO DO JOGADOR')
   c.setFont('Book-Italic',15);c.drawCentredString(W/2,H-155,'Sua magia. Seu esquadrão. Sua história.')
   c.setFont('BookSans',8);c.drawCentredString(W/2,H-184,'EDIÇÃO EDITORIAL ILUSTRADA • '+m.STAMP)
  c.restoreState()

NOTES={
 'Comece por aqui':('Como consultar','Os comandos acompanham as regras. Use o sumário clicável e os marcadores do PDF para voltar ao assunto durante a sessão.'),
 'Criação do personagem':('Escolhas que importam','Você começa distribuindo três pontos entre atributos diferentes. Uma descrição criativa dá identidade ao personagem; os bônus vêm da ficha e das regras.'),
 'Grimório e especializações':('Três camadas da magia','O atributo mágico traz uma passiva e uma ativa. As técnicas vêm da especialização. Consulte sua ficha antes de escolher a ação.'),
 'Combate e economia de ações':('Uma ação, uma decisão','O ataque consome a ação principal. Movimento e reação têm suas próprias regras. Uma descrição de vários golpes não concede ataques adicionais.'),
 'Aventuras e masmorras':('Jogue em equipe','Confirme sua presença no canal indicado, acompanhe a fase da missão e aguarde sua vez antes de executar uma ação.'),
 'Catálogo de itens mágicos':('Prepare seu equipamento','Compre no Mercado e equipe em Fichas antes do encontro. Possuir um item no inventário não significa que ele está equipado.'),
}
ART_CHAPTERS={'Criação do personagem':'cavaleiro','Grimório e especializações':'grimorio','Combate e economia de ações':'cavaleiro','Aventuras e masmorras':'expedicao','Catálogo de itens mágicos':'arsenal'}

def frame(name,x,y,w,h):return Frame(x,y,w,h,id=name,leftPadding=0,rightPadding=0,topPadding=0,bottomPadding=0)
def columns(top):return [frame('left',M,54,COL,top-54),frame('right',M+COL+GAP,54,COL,top-54)]

def append_parts(story,parts):
 for part in parts:
  if isinstance(part,WideBlock):story.extend([NextPageTemplate('wide'),PageBreak(),*part.parts,FrameSplitter('body',['left','right'],gap=15,required=110)])
  else:story.append(part)

def book_rules(text):return re.sub(r'(?m)^> \*\*Regras atuais:\*\*.*\n+','',current_rules(text))

def build(output=None):
 out=Path(output) if output else OUT
 content=player_chapters(m.CAT)
 text=['# Black Clover RPG — Livro do Jogador','',f'Edição de {m.STAMP}. Regras e orientações para jogadores.','']
 for index,(title,subtitle,source) in enumerate(content,1):
  source=source.replace('{{SPECIALIZATION_CARDS}}','\n\n'.join('### '+t['id']+' — '+t['name']+'\n\n'+m.technique_description(t) for t in m.CAT['SPECIALIZED_TECHNIQUES']))
  source=source.replace('{{TECHNIQUE_CARDS}}','\n\n'.join('### '+t['id']+' — '+t['name']+'\n\n'+m.technique_description(t) for t in m.CAT['TECHNIQUES']))
  source=source.replace('{{ITEM_CARDS}}','\n\n'.join('### '+i['id']+' — '+i['name']+'\n\n'+m.item_description(i) for i in m.CAT['ITEMS'] if i['source']!='reserved'))
  source=source.replace('{{BESTIARY_CARDS}}','\n\n'.join(creature_sheet(b,references()[b['id']]) for b in m.CAT['BESTIARY']))
  source=book_rules(source);content[index-1]=(title,subtitle,source)
  text.extend(['# '+chapter_label(index,title)+' — '+title,'',subtitle,'',source,''])
 (ROOT/'rpg/docs/livro-jogador.md').write_text('\n'.join(text))
 for name in ['cavaleiro','grimorio','arsenal','expedicao','capa-editorial']:
  if not (ART/(name+'-v1.png')).exists():raise FileNotFoundError('Ilustração ausente: '+name)
 candidate=out.with_suffix('.novo.pdf')
 doc=BookDoc(str(candidate),pagesize=(W,H),leftMargin=M,rightMargin=M,topMargin=47,bottomMargin=54,title='Clover — Livro do Jogador • Edição Editorial',author='Campanha Clover',subject='Regras da campanha, edição ilustrada em duas colunas',pageCompression=1)
 templates=[PageTemplate(id='cover',frames=[frame('cover',M,54,FULL,H-108)]),PageTemplate(id='front',frames=[frame('front',M,54,FULL,H-104)],onPage=background),PageTemplate(id='toc',frames=columns(H-89),onPage=background),PageTemplate(id='body',frames=columns(H-47),onPage=background),PageTemplate(id='wide',frames=[frame('wide',M,54,FULL,H-101)],onPage=background),PageTemplate(id='chapter',frames=columns(H-170),onPage=background,autoNextPageTemplate='body')]
 for key in ['cavaleiro','grimorio','arsenal','expedicao']:
  iw,ih=ImageReader(str(ART/(key+'-v1.png'))).getSize()
  art_height=min((COL+20)*ih/iw,H-214)
  top_text_bottom=54+art_height+20
  art_frames=[frame('art-intro',M,top_text_bottom,COL,H-170-top_text_bottom),frame('art-text',M+COL+GAP,54,COL,H-224)]
  templates.append(PageTemplate(id='chapter-art-'+key,frames=art_frames,onPage=background,autoNextPageTemplate='body'))
 doc.addPageTemplates(templates)
 story=[Cover(),NextPageTemplate('front'),PageBreak(),Paragraph('Antes de abrir seu grimório',STYLE['front'])]
 for text in ['Este é o Livro do Jogador da campanha Clover: um guia para criar seu personagem, entender suas opções e consultar as regras durante a sessão.',
  'Leia os primeiros passos, a criação e o grimório antes da primeira missão. Depois, use este livro como referência para combate, jornadas, carreira e equipamentos.',
  'As colunas organizam a leitura de cima para baixo: termine a coluna esquerda antes de seguir para a direita. As tabelas maiores ocupam a largura da página. Caixas verdes reúnem notas; caixas claras mostram comandos para enviar no canal indicado.',
  'A numeração começa após a capa. O sumário usa o número impresso no rodapé, com páginas pares à esquerda e ímpares à direita. Os marcadores e links levam diretamente à página correspondente.',
  'As regras e os catálogos refletem a campanha. A aparência de uma magia, arma ou ilustração não concede efeitos além dos registrados. A narração acompanha os resultados validados pelo motor.',
  'Esta é uma adaptação de campanha, sem vínculo editorial com os titulares de Black Clover ou Dungeons &amp; Dragons. As artes desta edição foram produzidas para Clover.']:
  story.extend([Paragraph(text,STYLE['body']),Spacer(1,8)])
 story.extend([note('Durante a sessão','Envie um comando por mensagem. Se houver uma reação pendente, aguarde sua resolução. Consulte <b>/status</b> antes de agir e <b>/canais</b> para encontrar o grupo correto.'),Paragraph('Edição '+m.STAMP+' • Campanha pelo WhatsApp',STYLE['small']),NextPageTemplate('toc'),PageBreak()])
 toc=TableOfContents();toc.levelStyles=[ParagraphStyle('TOCChapter',fontName='Book-Bold',fontSize=10.5,leading=13,spaceBefore=8,textColor=COPPER),ParagraphStyle('TOCSection',fontName='Book',fontSize=8.3,leading=10.3,leftIndent=12,textColor=INK)]
 story.append(toc)
 for index,(title,subtitle,source) in enumerate(content,1):
  template='chapter-art-'+ART_CHAPTERS[title] if title in ART_CHAPTERS else 'chapter'
  story.extend([SetChapter(index,title,subtitle),NextPageTemplate(template),PageBreak(),ChapterMark(index,title)])
  if title in NOTES:story.extend([note(*NOTES[title])])
  for chunk in re.split(r'(\{\{TECHNIQUE_CARDS\}\}|\{\{ITEM_CARDS\}\}|\{\{BESTIARY_CARDS\}\}|\{\{SPECIALIZATION_CARDS\}\})',source):
   if chunk in ('{{SPECIALIZATION_CARDS}}','{{TECHNIQUE_CARDS}}'):
    for t in m.CAT['SPECIALIZED_TECHNIQUES' if chunk=='{{SPECIALIZATION_CARDS}}' else 'TECHNIQUES']:story.extend(m.technique_card(t))
   elif chunk=='{{ITEM_CARDS}}':
    for i in m.CAT['ITEMS']:
     if i['source']!='reserved':story.extend(m.item_card(i))
   elif chunk=='{{BESTIARY_CARDS}}':
    ref=references()
    for b in m.CAT['BESTIARY']:
     parts=blocks(creature_sheet(b,ref[b['id']]))
     if parts and isinstance(parts[0],Paragraph):parts[0].style=ParagraphStyle('CreatureHeading',parent=STYLE['h3'])
     append_parts(story,parts);story.append(Spacer(1,10))
   elif chunk.strip():append_parts(story,blocks(chunk))
 story.extend([NextPageTemplate('cover'),PageBreak(),Cover(back=True)])
 doc.multiBuild(story,maxPasses=8)
 extracted=subprocess.run(['pdftotext','-layout','-enc','UTF-8',str(candidate),'-'],check=True,capture_output=True)
 if extracted.stderr:
  raise RuntimeError(extracted.stderr.decode('utf-8',errors='replace'))
 if 'Sua magia. Seu esquadrão. Sua história.' not in extracted.stdout.decode('utf-8'):
  raise RuntimeError('O texto extraído do PDF perdeu caracteres acentuados.')
 candidate.replace(out)
 (ROOT/'rpg/docs/livro-jogador-editorial-consulta.txt').write_bytes(extracted.stdout)
 print('Edição editorial criada:',out)

if __name__=='__main__':build()
