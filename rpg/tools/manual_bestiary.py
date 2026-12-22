"""Fichas editoriais do bestiário; exemplos numéricos vêm do motor JavaScript."""
import json
from pathlib import Path

def references():
    return {r['id']:r for r in json.loads((Path(__file__).resolve().parents[1]/'docs/bestiario-referencias.json').read_text())}

def creature_sheet(b,r):
    def row(k,v):return '| '+str(k)+' | '+str(v)+' |'
    st=r['stats'];df=r['defenses'];physical=b['attack']=='physical'
    rows=[('Atributos F / D / V / P / I / M',' / '.join(str(st[k]) for k in ['F','D','V','P','I','M'])),('Nível / treinamento',str(r['reference_level'])+' / +'+str(df['training'])),('HP inicial / máximo',str(r['hp'])+' / '+str(r['hp'])),('Mana inicial',r['mana']),('Defesa física / mágica',str(df['physical_defense'])+' / '+str(df['magic_defense'])),('Ataque disponível','Físico: d20 + '+str(df['physical_attack']) if physical else 'Mágico: d20 + '+str(df['magic_attack'])),('Dano base',r['damage']),('Alcance / custo','2 m / sem mana' if physical else '20 m / 100 mana'),('Movimento por turno',str(r['movement'])+' m'),('Av D / Av I',str(r['av']['D'][0])+' / '+str(r['av']['I'][0]))]
    habitat=', '.join(b['habitats']).replace('qualquer','qualquer habitat');cat=b['category'].replace('_',' ')
    text=f"### {b['id']} — {b['name']}\n\n**{cat} • {b['role_label']} • {b['rarity']}**\n\n**Faixa permitida:** NV{b['min_level']}–{b['max_level']}. **Habitat:** {habitat}.\n\n**Exemplo calculado, não ficha fixa:** encontro normal com quatro personagens NV{r['reference_level']}, todos P I M, atributos iniciais sem treinos extras, HP/mana completos, sem equipamentos; quatro oponentes desta espécie.\n\n| Estatística | Valor no exemplo |\n|---|---|\n"+'\n'.join(row(k,v) for k,v in rows)+'\n\n'
    if b.get('lore'):text+=b['lore']+'\n\n'
    if not b['magical']:text+='**Sem magia:** mana zero; pode agir fisicamente, não lança magia nem cria barreira. Sua defesa mágica continua existindo.\n\n'
    else:text+='**Recursos mágicos:** mana variável conforme a formação. Lançar ou preparar magia exige reserva acima de 100; o ataque consome 100 mana. Reserva insuficiente impede novos lançamentos, sem causar derrota automática do oponente.\n\n'
    ability=b['ability'] if b['skill']!='basic' else ('Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.' if physical else 'Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.')
    text+='**Comportamento:** '+b['behavior']+' Escolhe alvo e ação por alcance e dano esperado.'+'\n\n**Habilidade:** '+ability+'\n\n'
    if b['skill'] in ['charge','surge']:text+=f"**Dano preparado no exemplo:** {r['prepared_damage']} antes de Vigor, barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.\n\n"
    elif b['skill']=='guard':text+='**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.\n\n'
    text+='**Reações:** usa uma reação compartilhada, renovada no início do próprio turno; esquiva quando elegível. Barreira exige Inteligência e mana suficientes.\n\n**Derrota:** '+b['defeat']+' Sem XP, ouro ou saque adicional por abate; valem as recompensas da atividade.\n\n**Limites:** '+b['limits']+'\n\n**Consulta:** `/criatura '+b['id']+'`. Adaptação mecânica da campanha.\n'
    if b.get('communication',{}).get('can_speak'):text+='\n**Diálogo:** compreende e fala o idioma comum. Em uma cena, cite seu nome completo ou alvo N para dirigir-lhe a fala. A resposta é narrativa, sem ação ou recompensa automática.\n'
    if b.get('proposed_ability'):text+='\n**Conceito adicional pendente (não executado):** '+b['proposed_ability']+'\n'
    return text
