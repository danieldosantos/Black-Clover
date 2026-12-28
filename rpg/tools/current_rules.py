#!/usr/bin/env python3
"""Troca frases anteriores às regras de docs/combate-5e.md.

O Livro do Jogador usa current_rules(). Executado diretamente, atualiza as páginas de docs/ geradas de catálogos;
rode de novo sempre que uma delas for gerada. Repetir não altera nada."""
from pathlib import Path
import re
DOCS=Path(__file__).resolve().parents[1]/'docs'
T=' (se for da especialização)'
PHRASES=[
 (' + treinamento contra 10 + Poder + treinamento do autor',f' + treinamento{T} contra 8 + Poder + treinamento do autor'),
 (' + treino contra 10 + P + treino',f' + treino{T} contra 8 + P + treino'),
 ('condições podem alterar o teste. Natural 20 resiste e 1 falha.','condições podem alterar o teste. 20 e 1 naturais não decidem sozinhos.'),
 ('`d20 + Vigor + treinamento` contra `10 + Poder + treinamento do atacante`. Natural 20 resiste, natural 1 falha.',f'`d20 + Vigor + treinamento`{T} contra `8 + Poder + treinamento do atacante`. 20 e 1 naturais não decidem sozinhos.'),
 ('antes de Vigor e proteções','antes das proteções'),('antes de Vigor, barreira','antes de barreira'),('após Vigor, escudos','após escudos'),('após Vigor/barreiras','após barreiras'),
 ('efetivo de um golpe após Vigor','efetivo de um golpe'),('Vigor e barreiras entram','barreiras entram'),('Vigor e barreira podem absorver','A barreira pode absorver'),
 ('d20, Vigor, proteções','d20, proteções'),('aplicáveis, Vigor e proteções','aplicáveis e proteções'),('reação normal. Vigor, barreira,','reação normal. Barreira,'),
 ('contra Vigor 1, restam 153 antes de outras proteções','as proteções são descontadas depois'),
 ('Contra Vigor 1, ficam **350** antes das outras proteções. Sem crítico, seriam 200.','As proteções são descontadas depois.'),
 ('parte da redução de Vigor','parte das defesas, com dano perfurante'),('Função: Vencer Vigor','Função: Dano perfurante'),
 ('Redução de dano recebido e resistências que usam Vigor. Não aumenta HP máximo diretamente.','+10% de HP máximo por ponto e resistências que usam Vigor.'),
 ('| V | Vigor | Redução de dano |','| V | Vigor | +10% de HP máximo por ponto |'),
 # Golpe preparado: 150% com o multiplicador de preparo (×1,5) das regras atuais.
 ('golpe físico de 150% com alcance','golpe físico de 225% com alcance'),('projétil mágico de 150%, alcance 20 m e custo 100 mana. Se falt','projétil mágico de 225%, alcance 20 m e custo 100 mana. Se falt'),
 ('Prepara golpe de 150% com alvo','Prepara golpe de 225% com alvo'),
 ('prepara a descarga de 150%','prepara a descarga de 225%'),('ataque físico de 150% a até 2 m','ataque físico de 225% a até 2 m'),('ataque mágico de 150% a até 20 m e 100 mana','ataque mágico de 225% a até 20 m e 100 mana'),
 ('próximo turno próprio, ataque de 150% do dano','próximo turno próprio, ataque de 225% do dano'),('golpe preparado de 150%','golpe preparado de 225%'),
]
def current_rules(text):
 for a,b in PHRASES:text=text.replace(a,b)
 return re.sub(r'ignora (\d+)% da redução de Vigor',lambda x:f'+{int(int(x[1])/4+.5)}% de dano perfurante',text)
# Páginas das manifestações anteriores às regras de docs/afinidades.md.
ANTERIORES=['familias-magicas','familias-magicas-catalogo','propriedades-magicas-v2',*('afinidades-'+x for x in 'individuais naturais materiais corpo-criaturas objetos-expressao especiais adicionais restritas'.split())]
AVISO='> **Regra anterior.** Vale só para lutas iniciadas antes de 27/12/2026. As atuais estão em [Afinidades: passiva e ativa](afinidades.md).'
# Registros datados e propostas guardam o que valia na época.
HISTORY=re.compile(r'^(valida|proposta|correcao|revisao|adaptacao|virada|separacao|recuperacao|protecao-|combate-5e)')
if __name__=='__main__':
 for p in sorted([*DOCS.glob('*.md'),DOCS/'tecnicas-taticas-v2.csv']):
  if HISTORY.match(p.name):continue
  old=p.read_bytes().decode();new=current_rules(old)
  if p.stem in ANTERIORES and AVISO not in new:new=re.sub(r'(?m)^(# .*)$',lambda x:x[1]+'\n\n'+AVISO,new,count=1)
  if new!=old:p.write_bytes(new.encode());print('Atualizado:',p.name)
