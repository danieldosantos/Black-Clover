#!/usr/bin/env python3
"""Guia de mesa independente, com a identidade visual do livro da campanha."""
from pathlib import Path
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from build_manual_pdf import ROOT, W, H, M, FULL, ST, blocks, background
SOURCE=ROOT/'rpg/docs/guia-rapido-aventuras.md'
OUT=ROOT/'Guia_Rapido_Aventuras_Black_Clover_RPG.pdf'
def main():
    source=SOURCE.read_text().split('\n',1)[1]
    doc=SimpleDocTemplate(str(OUT),pagesize=(W,H),leftMargin=M,rightMargin=M,topMargin=55,bottomMargin=54,title='Black Clover — Guia rápido de Aventuras e Quests',author='Campanha Clover')
    story=[Paragraph('Aventuras e Quests',ST['front']),Paragraph('Guia rápido para jogadores e administrador',ST['intro']),Spacer(1,12)]+blocks(source,FULL)
    doc.build(story,onFirstPage=background,onLaterPages=background)
    print('Guia gerado:',OUT.name)
if __name__=='__main__':main()
