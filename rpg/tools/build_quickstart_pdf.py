#!/usr/bin/env python3
"""Guia derivado do Markdown de primeiros passos, com paginação automática."""
from pathlib import Path
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,PageBreak
from build_manual_pdf import ST,blocks,FULL,M,W,H,GREEN,GOLD,PAPER
ROOT=Path(__file__).resolve().parents[2]
source=ROOT/'rpg/docs/primeiros-passos.md';out=ROOT/'Guia_Rapido_Black_Clover_RPG.pdf'
parts=source.read_text().split('\n---\n');assert len(parts)==2
story=[]
for i,part in enumerate(parts):
 if i:story.append(PageBreak())
 story+=blocks(part,width=FULL)
def page(c,d):
 c.saveState();c.setFillColor(PAPER);c.rect(0,0,W,H,fill=1,stroke=0);c.setStrokeColor(GOLD);c.line(M,38,W-M,38);c.setFillColor(GREEN);c.setFont('Book',9);c.drawString(M,25,'Clover • Guia rápido do jogador');c.drawRightString(W-M,25,str(d.page));c.restoreState()
doc=SimpleDocTemplate(str(out),pagesize=(W,H),leftMargin=M,rightMargin=M,topMargin=36,bottomMargin=50,title='Black Clover RPG — Primeiros passos',author='Campanha Clover')
doc.build(story,onFirstPage=page,onLaterPages=page)
print(out)
