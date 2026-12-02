"""Páginas ilustradas da edição do jogador; textos compostos sobre arte sem letras."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.platypus import Flowable, Paragraph
from reportlab.lib.utils import ImageReader

ROOT=Path(__file__).resolve().parents[2]
ART=ROOT/'rpg/assets/player-book'
W,H=A4
GOLD=colors.HexColor('#dfbd75')
IVORY=colors.HexColor('#fff5df')
NIGHT=colors.HexColor('#111b1a')

class ArtPage(Flowable):
    def __init__(self,key):
        super().__init__();self.key=key;self.width=self.height=1
    def draw(self):
        c=self.canv;c.saveState();c.resetTransforms()
        image=ImageReader(str(ART/(self.key+'-v1.png')))
        if self.key in ('capa','contracapa'):
            iw,ih=image.getSize();scale=max(W/iw,H/ih)
            c.drawImage(image,(W-iw*scale)/2,(H-ih*scale)/2,width=iw*scale,height=ih*scale)
            panel=235 if self.key=='capa' else 315
            c.setFillColor(NIGHT);c.setFillAlpha(.82);c.rect(0,H-panel,W,panel,fill=1,stroke=0);c.setFillAlpha(1)
            c.setStrokeColor(GOLD);c.setLineWidth(.8);c.rect(25,25,W-50,H-50,fill=0,stroke=1)
            c.setFillColor(GOLD);c.setFont('BookSans-Bold',10)
            c.drawCentredString(W/2,H-63,'C L O V E R   •   R P G')
            if self.key=='capa':
                c.setFillColor(IVORY);c.setFont('Book-Bold',47)
                c.drawCentredString(W/2,H-123,'LIVRO DO JOGADOR')
                c.setFont('Book-Italic',16);c.drawCentredString(W/2,H-158,'Sua magia. Seu esquadrão. Sua história.')
                c.setFillColor(GOLD);c.setFont('BookSans',9);c.drawCentredString(W/2,H-193,'EDIÇÃO ILUSTRADA DA CAMPANHA')
            else:
                self.paragraph(c,'Toda jornada começa<br/>com uma escolha.',48,H-132,W-96,25,29,IVORY)
                self.paragraph(c,'Crie seu cavaleiro, descubra seu grimório e aprenda a lutar ao lado do seu esquadrão. Das primeiras missões aos portões das masmorras, encontre as regras e os comandos para escrever sua história em Clover.',65,H-210,W-130,12,17,IVORY)
            c.setFillColor(NIGHT);c.setFillAlpha(.85);c.rect(26,26,W-52,48,fill=1,stroke=0);c.setFillAlpha(1)
            c.setFillColor(IVORY);c.setFont('BookSans',7.5)
            c.drawCentredString(W/2,47,'BLACK CLOVER RPG  /  CAMPANHA PELO WHATSAPP')
        else:
            c.setFillColor(colors.HexColor('#fcf8ed'));c.rect(0,0,W,H,fill=1,stroke=0)
            titles={'grimorios':('O despertar da magia','Um grimório revela possibilidades. Suas escolhas dão forma ao caminho.'),'combate':('Força em conjunto','Ataque, proteção e movimento: cada escolha muda o próximo turno.'),'masmorra':('Além dos portões','Explore com seu grupo. Descubra os desafios e conquiste sua próxima história.')}
            title,caption=titles[self.key]
            c.setFillColor(NIGHT);c.rect(0,H-188,W,188,fill=1,stroke=0)
            c.setFillColor(GOLD);c.setFont('BookSans',9);c.drawCentredString(W/2,H-74,'L I V R O   D O   J O G A D O R')
            self.paragraph(c,title,45,H-133,W-90,32,37,IVORY)
            iw,ih=image.getSize();width=W-64;height=width*ih/iw
            c.drawImage(image,32,H-220-height,width=width,height=height)
            c.setStrokeColor(GOLD);c.setLineWidth(1);c.rect(32,H-220-height,width,height,fill=0,stroke=1)
            self.paragraph(c,caption,65,H-260-height,W-130,15,21,NIGHT)
            self.paragraph(c,'Ilustração de ambientação. Efeitos e resultados seguem as regras da campanha.',70,78,W-140,8,11,colors.HexColor('#6b6559'))
        c.restoreState()
    @staticmethod
    def paragraph(c,text,x,top,width,size,leading,color):
        p=Paragraph(text,ParagraphStyle('ArtText',fontName='Book',fontSize=size,leading=leading,textColor=color,alignment=TA_CENTER))
        _,height=p.wrap(width,H);p.drawOn(c,x,top-height)
