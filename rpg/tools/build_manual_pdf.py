#!/usr/bin/env python3
"""Livro do Jogador: edição editorial, PDF navegável, catálogo sincronizado.
Dependências: reportlab e markdown. Sem acesso a credenciais, conversas ou banco.
"""
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
import html,json,re,shutil,subprocess,textwrap,math,os,xml.etree.ElementTree as ET
import markdown
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER,TA_JUSTIFY
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate,PageTemplate,Frame,Paragraph,Spacer,PageBreak,NextPageTemplate,Table,TableStyle,Preformatted,KeepTogether,Flowable
from reportlab.platypus.tableofcontents import TableOfContents
from book_content import chapters
from book_revision import chapter_label,PARTS
from current_rules import current_rules
from manual_bestiary import references, creature_sheet
ROOT=Path(__file__).resolve().parents[2];DOCS=ROOT/'rpg/docs';OUT=ROOT/'Manual_Ampliado_Black_Clover_RPG.pdf'
CAT=json.loads((ROOT/'rpg/nodered/src/catalog.json').read_text());STAMP=(datetime.fromisoformat(os.environ['RPG_BOOK_DATE']) if os.environ.get('RPG_BOOK_DATE') else datetime.now(ZoneInfo('America/Sao_Paulo'))).strftime('%d/%m/%Y')
W,H=A4;M=48;GAP=20;FULL=W-2*M;COL=(FULL-GAP)/2
INK=colors.HexColor('#302b25');GREEN=colors.HexColor('#174b3b');GOLD=colors.HexColor('#ac8546');PAPER=colors.HexColor('#fcf8ed');MUTED=colors.HexColor('#6b6559')
for name,file in [('Book','FreeSerif.ttf'),('Book-Bold','FreeSerifBold.ttf'),('Book-Italic','FreeSerifItalic.ttf'),('Book-BoldItalic','FreeSerifBoldItalic.ttf')]:pdfmetrics.registerFont(TTFont(name,'/usr/share/fonts/truetype/freefont/'+file))
for name,file in [('BookSans','DejaVuSans.ttf'),('BookSans-Bold','DejaVuSans-Bold.ttf'),('BookMono','DejaVuSansMono.ttf')]:pdfmetrics.registerFont(TTFont(name,'/usr/share/fonts/truetype/dejavu/'+file))
pdfmetrics.registerFontFamily('Book',normal='Book',bold='Book-Bold',italic='Book-Italic',boldItalic='Book-BoldItalic')
ST={}
ST['body']=ParagraphStyle('BookBody',fontName='Book',fontSize=10.1,leading=13.4,textColor=INK,spaceAfter=6,alignment=TA_JUSTIFY,allowWidows=0,allowOrphans=0)
ST['h2']=ParagraphStyle('BookHeading2',fontName='Book-Bold',fontSize=15,leading=17,textColor=GREEN,spaceBefore=12,spaceAfter=7,keepWithNext=True)
ST['h3']=ParagraphStyle('BookHeading3',fontName='Book-Bold',fontSize=11.3,leading=13.5,textColor=colors.HexColor('#80552d'),spaceBefore=9,spaceAfter=5,keepWithNext=True)
ST['cell']=ParagraphStyle('BookCell',fontName='Book',fontSize=8.2,leading=10.4,textColor=INK,spaceAfter=0,splitLongWords=True)
ST['thead']=ParagraphStyle('BookTableHead',parent=ST['cell'],fontName='BookSans-Bold',fontSize=7,leading=9,textColor=colors.white)
ST['code']=ParagraphStyle('BookCode',fontName='BookMono',fontSize=7.2,leading=10,textColor=GREEN,spaceBefore=6,spaceAfter=9,backColor=colors.HexColor('#eee9db'),borderPadding=5)
ST['cardtitle']=ParagraphStyle('CardTitle',fontName='Book-Bold',fontSize=12,leading=14,textColor=GREEN,spaceAfter=4)
ST['cardmeta']=ParagraphStyle('CardMeta',fontName='BookSans',fontSize=7.2,leading=10,textColor=MUTED,spaceAfter=6)
ST['cardbody']=ParagraphStyle('CardBody',parent=ST['body'],fontSize=9.2,leading=12,alignment=0,spaceAfter=0)
ST['front']=ParagraphStyle('FrontTitle',fontName='Book-Bold',fontSize=27,leading=31,textColor=GREEN,spaceAfter=20)
ST['intro']=ParagraphStyle('FrontIntro',parent=ST['body'],fontSize=11,leading=16,alignment=0)
ST['small']=ParagraphStyle('BookSmall',parent=ST['body'],fontSize=8.5,leading=11,alignment=0)

def clean(s):return ''.join(c for c in s if ord(c)<=0xffff and c not in '\ufe0f⚔🪙')
def esc(s):return html.escape(clean(str(s)))
def inline(el):
    text=esc(el.text or '')
    for child in el:
        value=inline(child)
        if child.tag in ('strong','b'):value='<b>'+value+'</b>'
        elif child.tag in ('em','i'):value='<i>'+value+'</i>'
        elif child.tag=='code':value='<font name="BookMono" size="7.5">'+value+'</font>'
        elif child.tag=='a' and child.get('href','').startswith(('http://','https://','#')):value='<link href="'+html.escape(child.get('href'),quote=True)+'" color="#174b3b">'+value+'</link>'
        elif child.tag=='br':value='<br/>'
        text+=value+esc(child.tail or '')
    return text
def clover(canvas, x, y, size, color, alpha=1):
    """Trevo vetorial original; três folhas em forma de coração e haste."""
    canvas.saveState();canvas.translate(x,y);canvas.scale(size,size)
    canvas.setFillColor(color);canvas.setStrokeColor(color)
    canvas.setFillAlpha(alpha);canvas.setStrokeAlpha(alpha)
    for angle in (0,120,240):
        canvas.saveState();canvas.rotate(angle)
        p=canvas.beginPath();p.moveTo(0,0)
        p.curveTo(-.07,.15,-.34,.27,-.29,.44)
        p.curveTo(-.24,.61,-.06,.59,0,.47)
        p.curveTo(.06,.59,.24,.61,.29,.44)
        p.curveTo(.34,.27,.07,.15,0,0)
        canvas.drawPath(p,fill=1,stroke=0);canvas.restoreState()
    p=canvas.beginPath();p.moveTo(-.025,-.02);p.curveTo(.04,-.16,.03,-.4,-.1,-.56)
    p.lineTo(.01,-.56);p.curveTo(.11,-.35,.1,-.13,.025,.01);p.close()
    canvas.drawPath(p,fill=1,stroke=0);canvas.restoreState()


def crest(canvas,x,y,size,alpha=1):
    """Brasão ornamental inspirado em Clover, sem reproduzir arte oficial."""
    canvas.saveState();canvas.translate(x,y);canvas.scale(size,size)
    canvas.setStrokeAlpha(alpha);canvas.setFillAlpha(alpha)
    gold=colors.HexColor('#af8a42');green=colors.HexColor('#155343')
    canvas.setStrokeColor(gold);canvas.setLineWidth(.012)
    p=canvas.beginPath();p.moveTo(-.46,.46);p.lineTo(.46,.46);p.lineTo(.43,-.03)
    p.curveTo(.4,-.37,.14,-.56,0,-.65);p.curveTo(-.14,-.56,-.4,-.37,-.43,-.03);p.close()
    canvas.setFillColor(colors.HexColor('#faf6e9'));canvas.drawPath(p,fill=1,stroke=1)
    clover(canvas,0,-.02,.62,green,alpha)
    canvas.setFillAlpha(alpha);canvas.setStrokeAlpha(alpha);canvas.setFillColor(gold)
    crown=canvas.beginPath();crown.moveTo(-.3,.55);crown.lineTo(-.37,.81)
    crown.lineTo(-.17,.71);crown.lineTo(0,.94);crown.lineTo(.17,.71)
    crown.lineTo(.37,.81);crown.lineTo(.3,.55);crown.close();canvas.drawPath(crown,fill=1,stroke=0)
    canvas.setLineWidth(.015);canvas.line(-.29,.51,.29,.51)
    for sign in (-1,1):
        canvas.saveState();canvas.scale(sign,1);canvas.setLineWidth(.009)
        p=canvas.beginPath();p.moveTo(.1,-.69);p.curveTo(.61,-.57,.7,-.16,.6,.32);canvas.drawPath(p)
        for step in range(7):
            canvas.saveState();canvas.translate(.47+step*.021,-.48+step*.11);canvas.rotate(32-step*9)
            canvas.ellipse(-.03,-.065,.03,.065,fill=1,stroke=0);canvas.restoreState()
        canvas.restoreState()
    canvas.restoreState()



# Ornamentos vetoriais da edição: grimórios e selos, sem imagens raster ou fontes externas.
def mana_seal(c,x,y,r,color,alpha=1):
    c.saveState();c.translate(x,y);c.setStrokeColor(color);c.setFillColor(color);c.setStrokeAlpha(alpha);c.setFillAlpha(alpha)
    for radius in (r,r*.92,r*.73):
        c.setLineWidth(.65);c.circle(0,0,radius,stroke=1,fill=0)
    for step in range(24):
        a=math.tau*step/24
        c.line(math.cos(a)*r*.93,math.sin(a)*r*.93,math.cos(a)*r*.99,math.sin(a)*r*.99)
    for offset in (0,math.pi):
        path=c.beginPath()
        for k in range(3):
            a=offset+math.pi/2+math.tau*k/3;xx,yy=math.cos(a)*r*.71,math.sin(a)*r*.71
            if k==0:path.moveTo(xx,yy)
            else:path.lineTo(xx,yy)
        path.close();c.drawPath(path,fill=0,stroke=1)
    for k in range(8):
        a=math.tau*k/8;c.saveState();c.translate(math.cos(a)*r*.82,math.sin(a)*r*.82);c.rotate(k*45)
        q=c.beginPath();q.moveTo(0,4);q.lineTo(2.5,0);q.lineTo(0,-4);q.lineTo(-2.5,0);q.close();c.drawPath(q,fill=0,stroke=1);c.restoreState()
    c.restoreState()

def leaf_seal(c,x,y,size,leaves,color,alpha=1):
    c.saveState();c.translate(x,y);c.scale(size,size);c.setFillColor(color);c.setFillAlpha(alpha)
    for k in range(leaves):
        c.saveState();c.rotate(k*360/leaves)
        q=c.beginPath();q.moveTo(0,.035);q.curveTo(-.06,.16,-.31,.3,-.25,.47);q.curveTo(-.20,.62,-.045,.60,0,.48);q.curveTo(.045,.60,.20,.62,.25,.47);q.curveTo(.31,.3,.06,.16,0,.035);c.drawPath(q,fill=1,stroke=0);c.restoreState()
    c.restoreState()

def grimoire_art(c,x,y,w,h,angle,leaves,base,accent):
    c.saveState();c.translate(x,y);c.rotate(angle)
    c.setFillColor(colors.HexColor('#080b10'));c.roundRect(-w/2+7,-h/2-8,w,h,5,fill=1,stroke=0)
    c.setFillColor(colors.HexColor('#ddd1b2'));c.rect(-w/2+7,-h/2-3,w-9,h-4,fill=1,stroke=0)
    c.setFillColor(base);c.setStrokeColor(accent);c.setLineWidth(1.3);c.roundRect(-w/2,-h/2,w,h,4,fill=1,stroke=1)
    c.rect(-w/2+9,-h/2+11,w-18,h-22,fill=0,stroke=1);c.setLineWidth(.4);c.rect(-w/2+13,-h/2+15,w-26,h-30,fill=0,stroke=1)
    c.line(-w/2+6,-h/2+4,-w/2+6,h/2-4)
    mana_seal(c,0,4,w*.34,accent,.65);leaf_seal(c,0,4,w*.32,leaves,accent)
    for sx in (-1,1):
        for sy in (-1,1):
            c.saveState();c.translate(sx*(w/2-15),sy*(h/2-17));c.scale(sx,sy)
            q=c.beginPath();q.moveTo(-15,0);q.lineTo(0,0);q.lineTo(0,-18);q.lineTo(-4,-7);q.close();c.setFillColor(accent);c.drawPath(q,fill=1,stroke=0);c.restoreState()
    c.setFillColor(accent);c.setFont('BookSans',5.5);c.drawCentredString(0,-h/2+28,'C L O V E R');c.restoreState()

class Cover(Flowable):
    def __init__(self):super().__init__();self.width=self.height=1
    def draw(self):
        c=self.canv;c.saveState();c.resetTransforms()
        night=colors.HexColor('#10151e');ivory=colors.HexColor('#fff5db');gold=colors.HexColor('#d6b46b')
        c.setFillColor(night);c.rect(0,0,W,H,fill=1,stroke=0)
        # Raios de composição de mangá, limitados ao fundo da ilustração.
        c.setStrokeColor(colors.HexColor('#26313a'))
        for k in range(64):
            a=math.tau*k/64;r=190+(k%5)*9
            c.setLineWidth(.5 if k%3 else 1.4);c.line(W/2+math.cos(a)*r,390+math.sin(a)*r,W/2+math.cos(a)*650,390+math.sin(a)*650)
        mana_seal(c,W/2,390,220,gold,.4)
        c.setFillColor(night);c.rect(0,H-241,W,241,fill=1,stroke=0);c.rect(0,0,W,168,fill=1,stroke=0)
        c.setStrokeColor(gold);c.setLineWidth(.7);c.rect(22,22,W-44,H-44,fill=0,stroke=1)
        c.setFont('BookSans-Bold',8);c.setFillColor(gold);c.drawCentredString(W/2,H-67,'REINO DE CLOVER  /  GRIMÓRIO DA CAMPANHA')
        c.setFillColor(ivory);c.setFont('Book-Bold',57);c.drawCentredString(W/2,H-130,'BLACK CLOVER')
        c.setFont('BookSans-Bold',14);c.drawCentredString(W/2,H-163,'L I V R O   D O   J O G A D O R')
        c.setStrokeColor(gold);c.line(90,H-183,W-90,H-183)
        leaf_seal(c,W/2,H-202,18,4,gold)
        grimoire_art(c,173,383,155,215,19,3,colors.HexColor('#273f34'),gold)
        grimoire_art(c,425,382,155,215,-18,4,colors.HexColor('#e9dfc2'),colors.HexColor('#52624e'))
        grimoire_art(c,294,342,178,244,0,5,colors.HexColor('#201d27'),colors.HexColor('#bf7e68'))
        c.setFillColor(ivory);c.setFont('Book-Italic',14);c.drawCentredString(W/2,137,'Sua magia. Seu esquadrão. Sua história.')
        c.setFillColor(gold);c.setFont('BookSans',7.8);c.drawCentredString(W/2,101,'GRIMÓRIOS  /  CAVALEIROS MÁGICOS  /  MASMORRAS  /  REINO')
        c.setFont('BookSans',7);c.drawCentredString(W/2,67,'EDIÇÃO DA CAMPANHA  •  '+STAMP);c.restoreState()


class ChapterStart(Flowable):
    def __init__(self,index,title,subtitle):super().__init__();self.index=index;self.title=title;self.subtitle=subtitle;self.height=1;self.width=1;self.keepWithNext=True
    def draw(self):
        c=self.canv;c.saveState();c.resetTransforms();n=self.index
        label=chapter_label(n,self.title).upper()
        part=PARTS.get(self.title,'MANUAL DA CAMPANHA')
        c.setFillColor(colors.HexColor('#16242a'));c.rect(M-12,H-139,FULL+24,97,fill=1,stroke=0)
        c.saveState();clip=c.beginPath();clip.rect(M-12,H-139,FULL+24,97);c.clipPath(clip,stroke=0)
        mana_seal(c,W-M-39,H-98,81,GOLD,.28);c.restoreState()
        c.setFont('BookSans',7);c.setFillColor(colors.HexColor('#d6b46b'));c.drawString(M,H-59,part)
        c.setFillColor(GOLD);c.setFont('BookSans-Bold',8);c.drawString(M,H-78,label)
        title=Paragraph(esc(self.title),ParagraphStyle('Banner',fontName='Book-Bold',fontSize=25,leading=27,textColor=colors.HexColor('#fff5db')));_,h=title.wrap(FULL-70,80);title.drawOn(c,M,H-85-h)
        leaf_seal(c,W-M-20,H-112,25,4,colors.HexColor('#d6b46b'))
        c.setFillColor(MUTED);c.setFont('Book-Italic',9.5);c.drawString(M,H-154,self.subtitle)
        c.setStrokeColor(GOLD);c.setLineWidth(1);c.line(M,H-161,W-M,H-161);c.restoreState()


class BookDoc(BaseDocTemplate):
    def beforeDocument(self):self.chapter='';self.ch_id=None;self.subnum=0;self.chapter_pages={}
    def afterFlowable(self,f):
        if isinstance(f,ChapterStart):
            self.chapter=f.title;self.ch_id=f.index;self.subnum=0;key=f'ch-{f.index:02}';self.chapter_pages[f.index]=self.page
            title=chapter_label(f.index,f.title)+' — '+f.title
            self.canv.bookmarkPage(key);self.canv.addOutlineEntry(title,key,0);self.notify('TOCEntry',(0,title,self.page,key))
        elif isinstance(f,Paragraph) and f.style.name in ('BookHeading2','CreatureHeading') and self.ch_id:
            self.subnum+=1;key=f'ch-{self.ch_id:02}-s-{self.subnum}';title=f.getPlainText();self.canv.bookmarkPage(key);self.canv.addOutlineEntry(title,key,1);
            if f.style.name=='BookHeading2':self.notify('TOCEntry',(1,title,self.page,key))

def background(c,doc):
    c.saveState();c.setFillColor(PAPER);c.rect(0,0,W,H,fill=1,stroke=0)
    # Marca d'água vetorial, original e leve, fora do eixo central do texto.
    mana_seal(c,W-31,92,104,GOLD,.11)
    c.saveState();c.setFillAlpha(.035);leaf_seal(c,W-31,92,67,4,GREEN,.035);c.restoreState()
    c.setFillColor(colors.HexColor('#16242a'));c.rect(0,0,7,H,fill=1,stroke=0);c.setFillColor(GOLD);c.rect(7,0,2,H,fill=1,stroke=0)
    c.setStrokeColor(colors.HexColor('#d5c4a3'));c.setLineWidth(.45);c.line(M,H-28,W-M,H-28);c.line(M,39,W-M,39)
    c.setFont('BookSans',7);c.setFillColor(MUTED);c.drawString(M,H-21,'CLOVER  /  LIVRO DO JOGADOR')
    if doc.pageTemplate.id=='body':
        label=doc.chapter
        while pdfmetrics.stringWidth(label,'BookSans',7)>230:label=label[:-2]
        c.drawRightString(W-M,H-21,label)
    clover(c,M-12,31,9,GOLD,.8);c.setFont('Book',9);c.drawCentredString(W/2,25,str(doc.page));c.setFont('BookSans',6.4);c.drawRightString(W-M,25,'EDIÇÃO DA CAMPANHA • '+STAMP);c.restoreState()

def box(contents):
    t=Table([[contents]],colWidths=[FULL],hAlign='LEFT');t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,-1),colors.HexColor('#eee8d6')),('BOX',(0,0),(-1,-1),.4,colors.HexColor('#d0bd94')),('LINEBEFORE',(0,0),(0,-1),2,GOLD),('LEFTPADDING',(0,0),(-1,-1),9),('RIGHTPADDING',(0,0),(-1,-1),9),('TOPPADDING',(0,0),(-1,-1),8),('BOTTOMPADDING',(0,0),(-1,-1),8)]));return t

def technique_description(t):
    if t.get('version') == 2:
        description = t['description']
        movement = next((op for op in t['program'] if op['op'] == 'move'), None)
        if movement is not None and t.get('target_mode') == 'position':
            description = description.replace(f"alcance {t['reach']} m", f"deslocamento normal acrescido de {movement.get('bonus', 0)} m")
        return description
    kind=t['kind'];effects={
      'root':f'Ataque mágico de {round(t.get("scale",1)*100)}% do dano comum; após acerto, resistência de V + treino contra 10 + P + treino. Falha impede só movimento no próximo turno; imunidade de 3 rodadas após a tentativa.',
      'control':f'Ataque mágico de {round(t.get("scale",1)*100)}% do dano comum; após acerto, resistência de V + treino contra 10 + P + treino. Falha impede só movimento no próximo turno; imunidade de 3 rodadas após a tentativa.',
      'push':f'Ataque de {round(t.get("scale",1)*100)}% do dano mágico; resistência de D + treino contra 10 + P + treino. Falha empurra até {t.get("distance",0)} m, limitado ao mapa, sem ataque extra; imunidade de 3 rodadas.',
      'guard':'Aliado recebe metade do dano até o início do próximo turno dele. Não acumula com defender nem concede ação extra.',
      'evasion':f'Somente eu: +{t.get("bonus",1)} nas duas defesas até o próximo turno próprio. Compartilha teto +2 com equipamentos e fumaça.',
      'basic':'Ataque mágico básico: metade do projétil sem aprimoramentos. Mantém acerto, defesa, reação e intenção dos ataques básicos.',
      'projectile':'Projétil mágico comum, incluindo aprimoramentos. Usa o teste de ataque mágico e as reduções usuais.',
      'ward':f'Absorve piso((100 + 100 × P) × {t.get("scale",1)}) do próximo golpe acertado antes do próximo turno do alvo. Não acumula proteção.',
      'heal':f'Recupera até piso((100 + 50 × P) × {t.get("scale",1)}) HP. Exige aliado consciente. Exclusiva de Recuperação. Limite compartilhado: 1 por encontro, 2 no NV35 e 3 no NV80; sem cura de inconscientes, mana ou internação.',
      'dash':f'Deslocamento extra de até {t["reach"]} m. Usa a ação principal; não restitui o movimento normal, não é teleporte e não remove condições.',
      'strike':f'Causa {round(t.get("scale",1)*100)}% do dano mágico comum, antes de reduções. Compartilha a recarga de golpes concentrados.',
      'area':f'Até {t.get("targets",1)} inimigos, a até 3 m entre si: {round(t.get("scale",1)*100)}% do dano comum por alvo. Testes e reações individuais; uma cobrança de mana.'}
    return effects[kind]

def technique_card(t):
    kind=t['kind']
    target='8' if kind=='dash' else 'eu' if kind in ('ward','guard','evasion') else 'a2' if kind=='heal' else '1,2' if kind=='area' else '1'
    if t.get('version') == 2:
        target={'enemy':'1,2' if t.get('targets',1)>1 else '1','ally':'a2' if t.get('ally_only') or any(x['op']=='swap' for x in t['program']) else 'eu','allies':'grupo','position':'6','ally_position':'a2:8'}[t['target_mode']]
    meta=f'{t.get("specialization","legado")} • '+('opção de marco' if t.get('choice_level') else 'inicial conforme escola')+' • '+f'NV{t["level"]} • {t["mana"]} mana • {t["reach"]} m • recarga {t["cooldown"]}'
    if t.get('version') == 2:
        action = 'movimento' if t['action'] == 'movement' else 'ação e movimento' if t.get('uses_movement') else 'ação principal'
        movement = next((op for op in t['program'] if op['op'] == 'move'), None)
        distance = f"movimento +{movement.get('bonus', 0)} m" if movement is not None and t['target_mode'] == 'position' else f"alcance {t['reach']} m"
        meta = f"{t['specialization']} • NV{t['level']} • {action} • {t['mana']} mana • {distance} • recarga {t['cooldown']}"
    content=[Paragraph(esc(t['id']+' — '+t['name']),ST['cardtitle']),Paragraph(esc(meta),ST['cardmeta']),Paragraph(esc(technique_description(t)).replace('\n', '<br/>'),ST['cardbody']),Spacer(1,6),Paragraph('<font name="BookMono" size="7.3">'+esc('/usar '+t['id']+' '+target)+'</font>',ST['cardbody'])]
    return [KeepTogether([box(content),Spacer(1,10)])]

def item_description(i):
    if i.get('active') in ('heal','mana'):
        amount=i.get('restore_amount',150 if i['active']=='heal' else 100)
        resource='HP' if i['active']=='heal' else 'mana'
        return f'Recupera até {amount} {resource} do próprio usuário consciente, sem ultrapassar o máximo. /usar-item {i["id"]} consome ação principal e compartilha o limite de uma poção por encontro. /acao-bonus {i["id"]} usa a reserva de uma poção por turno em Aventuras e Masmorras, sem gastar ação principal. Exige estoque e nível; não funciona durante reação pendente ou na Arena. Não reduz internação.'
    return i['description']

def item_card(i):
    origin='LOJA • '+str(i['price'])+' ouros' if i['source']=='shop' else {'dungeon':'EXCLUSIVO DE MASMORRA','material':'MATÉRIA-PRIMA PROFISSIONAL','crafted':'FABRICAÇÃO PROFISSIONAL','ranking':'PREMIAÇÃO DO RANKING'}[i['source']]
    meta=f'{origin}<br/>NV{i["level"]} • {i["rarity"]} • '+{'weapon':'arma/foco','body':'proteção','accessory':'acessório','jewel':'joia','tool':'ferramenta','consumable':'consumível','material':'material','chest':'baú'}[i['slot']]
    content=[Paragraph(esc(i['id']+' — '+i['name']),ST['cardtitle']),Paragraph(meta,ST['cardmeta']),Paragraph(esc(item_description(i)),ST['cardbody'])]
    if i['active']:content += [Spacer(1,6),Paragraph(f'<b>Ativação:</b> {i["mana"]} mana. '+esc('/usar-item '+i['id']+(' ALVO' if i['active'] in ['root','absorb','absorb2'] else '')),ST['cardbody'])]
    return [KeepTogether([box(content),Spacer(1,10)])]

def blocks(source,width=COL):
    root=ET.fromstring('<root>'+markdown.markdown(clean(source),extensions=['tables','fenced_code'])+'</root>');out=[]
    def emit(el):
        if el.tag in ('h1','h2','h3','h4'):out.append(Paragraph(inline(el),ST['h2' if el.tag in ('h1','h2') else 'h3']))
        elif el.tag=='p':out.append(Paragraph(inline(el),ST['body']))
        elif el.tag in ('ul','ol'):
            entries=[Paragraph((f'{n}. ' if el.tag=='ol' else '• ')+inline(item),ST['body']) for n,item in enumerate(el.findall('li'),1)]
            if el.tag=='ol' and len(entries)<=6:out.append(KeepTogether(entries))
            else:out.extend(entries)
        elif el.tag=='pre':
            raw=''.join(el.itertext()).rstrip();lines=[];limit=max(25,int((width-12)/pdfmetrics.stringWidth('M','BookMono',7.2)))
            for line in raw.splitlines():lines.extend(textwrap.wrap(line,width=limit,replace_whitespace=False,drop_whitespace=False) or [''])
            out.append(Preformatted('\n'.join(lines),ST['code']))
        elif el.tag=='blockquote':
            inside=[]
            for p in el.findall('p'):inside.append(Paragraph(inline(p),ST['cardbody']))
            out.extend([KeepTogether([box(inside),Spacer(1,10)])])
        elif el.tag=='table':
            rows=[]
            for idx,row in enumerate(el.iter('tr')):rows.append([Paragraph(inline(cell),ST['thead' if idx==0 else 'cell']) for cell in row])
            count=max(map(len,rows));headers=[c.getPlainText() for c in rows[0]];fractions=[.5,.5] if count==2 else [.49,.25,.26] if count==3 else [.13,.49,.19,.19] if count==4 else [1/count]*count
            if count==2:
                fractions=[.30,.70] if headers[0] in ('Atributo','ID') else [.62,.38]
            if count==3:
                if headers[0] in ('Estilo','Ataque','Resposta'):fractions=[.23,.25,.52] if headers[0]!='Ataque' else [.18,.40,.42]
                elif headers[0]=='Data anual':fractions=[.16,.48,.36]
                elif headers[0]=='Festival':fractions=[.36,.32,.32]
                elif headers[0]=='Letra':fractions=[.10,.27,.63]
                elif headers[0]=='Nome' and headers[1]=='Comando ou origem':fractions=[.22,.34,.44]
                elif headers[0]=='Aumento':fractions=[.24,.38,.38]
                elif headers[0]=='Masmorra':fractions=[.18,.25,.57]
                elif headers[0]=='Patente':fractions=[.60,.17,.23]
                elif headers[0]=='Estágio':fractions=[.22,.27,.51]
            # Marco de evolução tem quatro campos numéricos; não reserve espaço para nome.
            if count==4 and 'Dano ganho' in ' '.join(headers):fractions=[.12,.28,.33,.27]
            t=Table(rows,colWidths=[width*f for f in fractions],repeatRows=1,hAlign='LEFT');t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),GREEN),('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.HexColor('#f1eadb'),colors.HexColor('#fbf8f0')]),('LINEBELOW',(0,0),(-1,0),.7,GOLD),('LINEBELOW',(0,-1),(-1,-1),.5,GOLD),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),4),('RIGHTPADDING',(0,0),(-1,-1),4),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5)]));out.extend([KeepTogether([t]) if headers[0]=='Aumento' else t,Spacer(1,10)])
        else:
            for child in el:emit(child)
    for child in root:emit(child)
    return out

def creature_card(b,r):
    parts=blocks(creature_sheet(b,r),FULL)
    for part in parts:
        if isinstance(part,Paragraph):
            if part.style.name=='BookBody':
                part.style=ParagraphStyle('CreatureBody',parent=part.style,fontSize=9,leading=11.6,spaceAfter=5)
            elif part.style.name=='BookHeading3':
                part.style=ParagraphStyle('CreatureHeading',parent=part.style)
        elif isinstance(part,Table):
            part.setStyle(TableStyle([('TOPPADDING',(0,0),(-1,-1),4),('BOTTOMPADDING',(0,0),(-1,-1),4)]))
    return [KeepTogether(parts),Spacer(1,12)]

def document(output=None, illustrated=False):
    out=Path(output) if output else OUT
    content=chapters(CAT)
    (DOCS/'bestiario-fichas.md').write_text(current_rules('# Fichas completas do bestiário\n\nExemplos numéricos calculados pelo motor; valores reais variam com o encontro.\n\n'+'\n\n'.join(creature_sheet(b,references()[b['id']]) for b in CAT['BESTIARY'])))
    text=['# Black Clover RPG — Livro do Jogador','',f'Edição de {STAMP}. Regras da campanha.','']
    for n,(title,subtitle,source) in enumerate(content,1):
        text += [f'# {chapter_label(n,title)} — {title}','',subtitle,'',source.replace('{{TECHNIQUE_CARDS}}','\n\n'.join('### '+t['id']+' — '+t['name']+'\n'+f'NV{t["level"]}; {t["mana"]} mana; {t["reach"]} m; recarga {t["cooldown"]}.\n\n'+technique_description(t) for t in CAT['TECHNIQUES'])).replace('{{SPECIALIZATION_CARDS}}','\n\n'.join('### '+t['id']+' — '+t['name']+'\n'+f'NV{t["level"]}; escola {t["specialization"]}; {t["mana"]} mana; {t["reach"]} m; recarga {t["cooldown"]}.\n\n'+technique_description(t) for t in CAT['SPECIALIZED_TECHNIQUES'])).replace('{{BESTIARY_CARDS}}','\n\n'.join(creature_sheet(b,references()[b['id']]) for b in CAT['BESTIARY'])).replace('{{ITEM_CARDS}}','\n\n'.join('### '+i['id']+' — '+i['name']+'\n'+f'NV{i["level"]}; origem {i["source"]}; espaço {i["slot"]}; ativação {i["mana"]} mana.\n\n'+i['description'] for i in CAT['ITEMS'] if i['source']!='reserved')),'']
    # livro-jogador.md pertence a build_editorial_player_book.py.
    (DOCS/'manual-atualizado.md').write_text(current_rules('\n'.join(text)))
    candidate=out.with_suffix('.novo.pdf');doc=BookDoc(str(candidate),pagesize=A4,leftMargin=M,rightMargin=M,topMargin=55,bottomMargin=54,title='Black Clover RPG — Livro do Jogador',author='Campanha Clover',subject='Criação, magia, combate, carreira e equipamentos — regras da campanha',pageCompression=1,allowSplitting=1)
    def frame(id,x,y,w,h):return Frame(x,y,w,h,id=id,leftPadding=0,rightPadding=0,topPadding=0,bottomPadding=0)
    doc.addPageTemplates([PageTemplate(id='cover',frames=[frame('coverframe',M,54,FULL,H-108)]),PageTemplate(id='front',frames=[frame('frontframe',M,54,FULL,H-110)],onPage=background),PageTemplate(id='chapter',frames=[frame('chapterfull',M,54,FULL,H-223)],onPage=background,autoNextPageTemplate='body'),PageTemplate(id='body',frames=[frame('bodyfull',M,54,FULL,H-110)],onPage=background)])
    if illustrated:
        from player_book_art import ArtPage
        cover=ArtPage('capa')
    else:
        cover=Cover()
    story=[cover,NextPageTemplate('front'),PageBreak(),Paragraph('Antes de abrir seu grimório',ST['front'])]
    for para in [
       'Este é o Livro do Jogador da campanha Clover: um guia para criar seu personagem, entender suas opções e consultar regras durante a sessão.',
       'A edição foi reorganizada por assunto. Comandos acompanham as regras que executam, técnicas e itens recebem fichas de consulta, e os procedimentos de administração ficam reunidos no apêndice.',
       'As regras numéricas são adaptações desta campanha e refletem a implementação local. Este livro não é uma publicação oficial de Black Clover ou Dungeons &amp; Dragons, nem reproduz texto ou arte desses livros.',
       '<b>Como navegar:</b> o sumário é clicável. O PDF também contém marcadores de capítulos e seções para os leitores que oferecem navegação lateral. Os títulos, o texto e os comandos são pesquisáveis.',
       '<b>Convenção:</b> P é Poder; treinamento é o bônus derivado do nível. Ouro é o saldo de moedas existente. Todos os horários seguem São Paulo.',
       '<b>Para começar:</b> leia Comece por aqui e Criação do personagem; depois consulte Grimório e especializações e mantenha a seção Referência rápida à mão.',
    ]:story.append(Paragraph(para,ST['intro']))
    story += [Spacer(1,12),Paragraph('Fontes e edição',ST['h3']),Paragraph('As tabelas de técnicas, itens, patentes, salários e marcos são geradas a partir do catálogo executável da campanha. A documentação em rpg/docs conserva as instruções de instalação, operação e validação; essas informações técnicas ficam fora da leitura inicial do jogador.',ST['small']),Paragraph('Referências de ambientação: <link href="https://rpgblackclover.wixsite.com/bcrpg/sistemas" color="#174b3b">RPG Black Clover — Sistemas</link> e <link href="https://blackclover.fandom.com/wiki/Category:Magic_Attributes" color="#174b3b">Black Clover Wiki — atributos</link>. As fontes não são reproduzidas integralmente. Ornamentos vetoriais e composição desta edição são próprios da campanha.',ST['small'])]
    story += [Spacer(1,15),Paragraph('Edição '+STAMP+' • Campanha pelo WhatsApp',ST['small']),NextPageTemplate('front'),PageBreak(),Paragraph('Sumário',ST['front'])]
    toc=TableOfContents();toc.levelStyles=[ParagraphStyle('TOC0',fontName='Book-Bold',fontSize=11,leading=14,spaceBefore=8,textColor=GREEN),ParagraphStyle('TOC1',fontName='Book',fontSize=8.7,leading=11,leftIndent=14,textColor=INK)]
    story.append(toc)
    art_sections={'Grimório e especializações':'grimorios','Combate e economia de ações':'combate','Aventuras e masmorras':'masmorra'}
    for n,(title,subtitle,source) in enumerate(content,1):
        if illustrated and title in art_sections:
            story += [NextPageTemplate('cover'),PageBreak(),ArtPage(art_sections[title])]
        story += [NextPageTemplate('chapter'),PageBreak(),ChapterStart(n,title,subtitle)]
        for chunk in re.split(r'(\{\{TECHNIQUE_CARDS\}\}|\{\{ITEM_CARDS\}\}|\{\{BESTIARY_CARDS\}\}|\{\{SPECIALIZATION_CARDS\}\})',source):
            if chunk=='{{SPECIALIZATION_CARDS}}':
                for t in CAT['SPECIALIZED_TECHNIQUES']:story += technique_card(t)
            elif chunk=='{{BESTIARY_CARDS}}':
                ref=references()
                for b in CAT['BESTIARY']:story += creature_card(b,ref[b['id']])
            elif chunk=='{{TECHNIQUE_CARDS}}':
                for t in CAT['TECHNIQUES']:story += technique_card(t)
            elif chunk=='{{ITEM_CARDS}}':
                for i in CAT['ITEMS']:
                    if i['source']!='reserved':story += item_card(i)
            elif chunk.strip():story += blocks(chunk,FULL)
    if illustrated:
        story += [NextPageTemplate('cover'),PageBreak(),ArtPage('contracapa')]
    doc.multiBuild(story,maxPasses=5)
    candidate.replace(out)
    consultation=DOCS/('livro-jogador-ilustrado-consulta.txt' if illustrated else 'manual-consulta.txt')
    subprocess.run(['pdftotext','-layout',str(out),str(consultation)],check=True)
    print('Livro atualizado:',out.name);print('Capítulos:',len(content),'• coluna ampla, catálogos, sumário e marcadores.');print('Fonte editorial: rpg/tools/book_content.py; leitura em rpg/docs/livro-jogador.md')

if __name__=='__main__':
    # Nome antigo preservado como entrada compatível para o manual técnico.
    from build_technical_manual_pdf import build
    build()
