#!/usr/bin/env python3
"""Manual de instalação e operação. Lê somente documentação e pacote público."""
from pathlib import Path
import html,json,re,subprocess,textwrap,xml.etree.ElementTree as ET
import markdown
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import BaseDocTemplate,PageTemplate,Frame,Flowable,Paragraph,Spacer,PageBreak,NextPageTemplate,Table,TableStyle,Preformatted
from reportlab.platypus.tableofcontents import TableOfContents
import build_manual_pdf as common
ROOT=common.ROOT;W,H=common.W,common.H;M=44;FULL=W-2*M
OUT=ROOT/'Manual_Tecnico_Black_Clover_RPG.pdf'
GREEN=colors.HexColor('#183d34');GOLD=colors.HexColor('#ae8b48');INK=colors.HexColor('#252d2b');GRAY=colors.HexColor('#65736b')
ST={
 'body':ParagraphStyle('TechBody',fontName='BookSans',fontSize=9.2,leading=13.4,textColor=INK,spaceAfter=7),
 'h1':ParagraphStyle('TechChapter',fontName='Book-Bold',fontSize=25,leading=29,textColor=GREEN,spaceAfter=17,keepWithNext=True),
 'h2':ParagraphStyle('TechSection',fontName='BookSans-Bold',fontSize=12,leading=15,textColor=GREEN,spaceBefore=11,spaceAfter=7,keepWithNext=True),
 'cell':ParagraphStyle('TechCell',fontName='BookSans',fontSize=7.6,leading=10.5,textColor=INK),
 'thead':ParagraphStyle('TechTableHead',fontName='BookSans-Bold',fontSize=7.6,leading=10.5,textColor=colors.white),
 'code':ParagraphStyle('TechCode',fontName='BookMono',fontSize=7.6,leading=10.6,textColor=GREEN,backColor=colors.HexColor('#edf1ec'),borderPadding=7,spaceBefore=5,spaceAfter=12),
 'small':ParagraphStyle('TechSmall',fontName='BookSans',fontSize=7.5,leading=10.5,textColor=GRAY,spaceAfter=5)}

class Cover(Flowable):
 def __init__(self):super().__init__();self.width=self.height=1
 def draw(self):
  c=self.canv;c.saveState();c.resetTransforms();c.setFillColor(GREEN);c.rect(0,0,W,H,fill=1,stroke=0)
  c.setStrokeColor(GOLD);c.setLineWidth(.7);c.rect(24,24,W-48,H-48,fill=0,stroke=1)
  c.setFillColor(colors.HexColor('#ead3a0'));c.setFont('BookSans-Bold',10);c.drawString(M,H-80,'CLOVER • DOCUMENTAÇÃO DO PROJETO')
  c.setFont('Book-Bold',46);c.drawString(M,H-161,'MANUAL TÉCNICO')
  c.setFont('Book',18);c.drawString(M,H-201,'Da infraestrutura à campanha em funcionamento')
  c.setFont('BookSans',9);c.drawString(M,H-236,'INSTALAÇÃO  /  CONFIGURAÇÃO  /  OPERAÇÃO  /  RECUPERAÇÃO')
  labels=['WhatsApp','Evolution API','Node-RED','PostgreSQL','Redis','Dashboard']
  x=M;y=H-358;width=(FULL-24)/3
  for n,label in enumerate(labels):
   xx=x+(n%3)*(width+12);yy=y-(n//3)*86
   c.setFillColor(colors.HexColor('#244f43'));c.setStrokeColor(GOLD);c.roundRect(xx,yy,width,54,4,fill=1,stroke=1)
   c.setFillColor(colors.HexColor('#fff2d3'));c.setFont('BookSans-Bold',9);c.drawCentredString(xx+width/2,yy+23,label)
  c.setFillColor(colors.HexColor('#e3e9d8'));c.setFont('Book',13)
  c.drawString(M,235,'Estrutura de arquivos, Docker, banco, webhooks e segurança.')
  c.drawString(M,211,'Administração, testes, backups e atualização conservadora.')
  c.setFillColor(colors.HexColor('#ead3a0'));c.setFont('BookSans',8);c.drawString(M,80,'EDIÇÃO '+common.STAMP+' • ARQUIVOS PÚBLICOS E MARCADORES DE CONFIGURAÇÃO')
  c.restoreState()

class TechDoc(BaseDocTemplate):
 def beforeDocument(self):self.section='Instalação e operação';self.chapter_no=0;self.sub_no=0
 def afterFlowable(self,f):
  if isinstance(f,Paragraph) and f.style.name=='TechChapter':
   self.chapter_no+=1;self.sub_no=0;key='tech-'+str(self.chapter_no);title=f.getPlainText();self.section=title
   self.canv.bookmarkPage(key);self.canv.addOutlineEntry(title,key,0);self.notify('TOCEntry',(0,title,self.page-1,key))
  elif isinstance(f,Paragraph) and f.style.name=='TechSection' and self.chapter_no:
   self.sub_no+=1;key=f'tech-{self.chapter_no}-{self.sub_no}';title=f.getPlainText();self.canv.bookmarkPage(key);self.canv.addOutlineEntry(title,key,1);self.notify('TOCEntry',(1,title,self.page-1,key))

def background(c,doc):
 c.saveState();c.setFillColor(colors.HexColor('#fcfdfb'));c.rect(0,0,W,H,fill=1,stroke=0)
 c.setStrokeColor(GOLD);c.setLineWidth(.6);c.line(M,H-32,W-M,H-32);c.line(M,39,W-M,39)
 c.setFillColor(GRAY);c.setFont('BookSans',6.8);c.drawString(M,H-24,'CLOVER / MANUAL TÉCNICO')
 c.drawRightString(W-M,H-24,'EDIÇÃO '+common.STAMP);c.setFont('BookSans',7.5);c.drawRightString(W-M,25,str(doc.page-1))
 c.setFont('BookSans',6.8);label='INSTALAÇÃO • CONFIGURAÇÃO • OPERAÇÃO'
 while common.pdfmetrics.stringWidth(label,'BookSans',6.8)>FULL-30:label=label[:-1]
 c.drawString(M,25,label);c.restoreState()

def inline(el):
 text=html.escape(el.text or '')
 for child in el:
  value=inline(child)
  if child.tag in ('strong','b'):value='<b>'+value+'</b>'
  elif child.tag in ('em','i'):value='<i>'+value+'</i>'
  elif child.tag=='code':value='<font name="BookMono" size="7.4">'+value+'</font>'
  elif child.tag=='a' and child.get('href','').startswith('https://'):value='<link href="'+html.escape(child.get('href'),quote=True)+'" color="#183d34">'+value+'</link>'
  text+=value+html.escape(child.tail or '')
 return text

def blocks(source):
 tree=ET.fromstring('<root>'+markdown.markdown(source,extensions=['tables','fenced_code'])+'</root>');out=[]
 def emit(el):
  if el.tag in ('h1','h2','h3'):out.append(Paragraph(inline(el),ST['h1' if el.tag=='h1' else 'h2']))
  elif el.tag=='p':out.append(Paragraph(inline(el),ST['body']))
  elif el.tag in ('ul','ol'):
   for i,e in enumerate(el.findall('li'),1):out.append(Paragraph((str(i)+'. ' if el.tag=='ol' else '• ')+inline(e),ST['body']))
  elif el.tag=='pre':
   lines=[]
   for line in ''.join(el.itertext()).strip().splitlines():lines.extend(textwrap.wrap(line,width=106,replace_whitespace=False,drop_whitespace=False,break_long_words=True,break_on_hyphens=False) or [''])
   out.append(Preformatted('\n'.join(lines),ST['code']))
  elif el.tag=='table':
   rows=[[Paragraph(inline(c),ST['thead' if i==0 else 'cell']) for c in tr] for i,tr in enumerate(el.iter('tr'))]
   n=max(map(len,rows));frac=[.35,.65] if n==2 else [.42,.18,.40] if n==3 else [1/n]*n
   t=Table(rows,colWidths=[FULL*f for f in frac],repeatRows=1,hAlign='LEFT');t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),GREEN),('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.HexColor('#edf1e9'),colors.HexColor('#fafcf7')]),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5)]));out.extend([t,Spacer(1,9)])
  else:
   for e in el:emit(e)
 for el in tree:emit(el)
 return out

def variable_appendix():
 flow=json.loads((ROOT/'rpg/nodered/black-clover-completo.json').read_text());tab=next(n for n in flow if n['id']=='bc-full-tab')
 sensitive={'DATABASE_URL','WEBHOOK_SECRET','EVOLUTION_API_KEY','GEMINI_API_KEY','GROQ_API_KEY','MISTRAL_API_KEY'}
 rows=[]
 for v in tab['env']:
  value=v.get('value','')
  if v['name'] in sensitive:
   if value:raise ValueError('O pacote público contém configuração sensível: '+v['name'])
   value='Configurar de forma privada'
  elif not value:value='Vazio; configurar se usado'
  rows.append('| '+v['name']+' | '+str(value).replace('|',' / ')+' |')
 return '\n# Apêndice — Inventário público de variáveis\n\nO pacote desta revisão contém '+str(len(flow))+' nós. Os valores abaixo são os padrões do gerador público, não uma exportação da campanha em execução. A instalação independente adota outros padrões iniciais para manter serviços opcionais desligados até a configuração.\n\n| Variável | Padrão do pacote público |\n|---|---|\n'+'\n'.join(rows)

def build():
 text=(ROOT/'rpg/docs/manual-tecnico.md').read_text();chapters=re.split(r'(?m)(?=^# )',text)[2:]
 organizer=next(body for title,_,body in common.chapters(common.CAT) if title=='Ferramentas do organizador')
 organizer=re.sub(r'(?ms)^## Grupos e configurações\n.*?(?=^## |\Z)','## Grupos e configurações\n\nConfigure os 11 destinos da campanha na tela Grupos, usando IDs diferentes e completos. Arcos pessoais e análises privadas continuam exclusivos do painel; consulte as regras de autorização nos capítulos anteriores.\n\n',organizer)
 organizer=organizer.replace('Clover - Desperta','Clover - Despertar').replace('Clover - Despertarr','Clover - Despertar')
 chapters.append('# Apêndice — Referência administrativa da campanha\n\nAs operações abaixo são do organizador. Não substituem os requisitos do sistema nem autorizam editar a ficha livremente.\n\n'+organizer)
 chapters.append(variable_appendix())
 candidate=OUT.with_suffix('.novo.pdf');doc=TechDoc(str(candidate),pagesize=(W,H),leftMargin=M,rightMargin=M,topMargin=47,bottomMargin=55,title='Black Clover RPG — Manual Técnico',author='Projeto Clover',subject='Instalação, configuração, estrutura e operação do projeto',pageCompression=1)
 def fr(name):return Frame(M,55,FULL,H-105,id=name,leftPadding=0,rightPadding=0,topPadding=0,bottomPadding=0)
 doc.addPageTemplates([PageTemplate(id='cover',frames=[fr('cover')]),PageTemplate(id='body',frames=[fr('body')],onPage=background)])
 story=[Cover(),NextPageTemplate('body'),PageBreak(),Paragraph('Como usar este manual',ST['h1'])]
 story+=blocks('Comece pela escolha entre instalação independente e Node-RED existente. Siga os capítulos de configuração antes de habilitar envio. As senhas reais permanecem nos arquivos privados do operador. As regras da campanha estão no Livro do Jogador.\n\nOs exemplos de comandos indicam quando a execução parte da raiz do projeto. A configuração inicial independente mantém envio e serviços de agenda desligados. A geração deste PDF não instala nem altera os serviços em execução.')
 story += [PageBreak(),Paragraph('Sumário',ST['h2'])]
 toc=TableOfContents();toc.levelStyles=[ParagraphStyle('TechTOC0',fontName='BookSans-Bold',fontSize=9.5,leading=13,spaceBefore=8,textColor=GREEN),ParagraphStyle('TechTOC1',fontName='BookSans',fontSize=8,leading=11,leftIndent=12,textColor=INK)];story.append(toc)
 for chapter in chapters:story.extend([PageBreak(),*blocks(chapter)])
 doc.multiBuild(story,maxPasses=6);candidate.replace(OUT)
 subprocess.run(['pdftotext','-layout',str(OUT),str(ROOT/'rpg/docs/manual-tecnico-consulta.txt')],check=True)
 print('Manual técnico criado:',OUT.name)
if __name__=='__main__':build()
