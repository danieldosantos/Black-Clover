"""Fichas editoriais do bestiário; exemplos numéricos vêm do motor JavaScript."""
import json
from pathlib import Path

COMMON_LIMITS='Sem voo mecânico, veneno, petrificação, regeneração ou invulnerabilidade. Nome e descrição não concedem outros poderes.'
COMMON_DEFEAT='Incapacitação ou derrota conforme intenção registrada.'

def references():
    return {r['id']:r for r in json.loads((Path(__file__).resolve().parents[1]/'docs/bestiario-referencias.json').read_text())}

def creature_sheet(b,r):
    def row(k,v):return '| '+str(k)+' | '+str(v)+' |'
    st=r['stats'];df=r['defenses'];physical=b['attack']=='physical'
    rows=[('Atributos F / D / V / P / I / M',' / '.join(str(st[k]) for k in ['F','D','V','P','I','M'])),('Nível / treinamento',str(r['reference_level'])+' / +'+str(df['training'])),('HP',r['hp']),('Mana inicial',r['mana']),('Defesa física / mágica',str(df['physical_defense'])+' / '+str(df['magic_defense'])),('Ataque disponível','Físico: d20 + '+str(df['physical_attack']) if physical else 'Mágico: d20 + '+str(df['magic_attack'])),('Dano base',r['damage']),('Alcance / custo','2 m / sem mana' if physical else '20 m / 100 mana'),('Movimento por turno',str(r['movement'])+' m'),('Av D / Av I',str(r['av']['D'][0])+' / '+str(r['av']['I'][0]))]
    habitat=', '.join(b['habitats']).replace('qualquer','qualquer habitat');cat=b['category'].replace('_',' ')
    text=f"### {b['id']} — {b['name']}\n\n**{cat} • {b['role_label']} • {b['rarity']}**\n\n**Faixa permitida:** NV{b['min_level']}–{b['max_level']}. **Habitat:** {habitat}.\n\n**Exemplo calculado, não ficha fixa:** quatro personagens NV{r['reference_level']}.\n\n| Estatística | Valor no exemplo |\n|---|---|\n"+'\n'.join(row(k,v) for k,v in rows)+'\n\n'
    if b.get('lore'):text+=b['lore']+'\n\n'
    if not b['magical']:text+='**Sem magia:** mana zero; age só fisicamente.\n\n'
    ability=b['ability'] if b['skill']!='basic' else ('Ataque comum físico: uma ação, alcance 2 m, sem custo de mana; usa o dano base e a jogada de ataque da ficha.' if physical else 'Ataque comum mágico: uma ação, alcance 20 m, custo 100 mana; usa o dano base e a jogada de ataque da ficha.')
    text+='**Comportamento:** '+b['behavior']+' Escolhe alvo e ação por alcance e dano esperado.'+'\n\n**Habilidade:** '+ability+'\n\n'
    if b['skill'] in ['charge','surge']:text+=f"**Dano preparado no exemplo:** {r['prepared_damage']} antes de Vigor, barreiras e defesa; exige acerto. Pode ser esquivado ou bloqueado. Selo interrompe a preparação.\n\n"
    elif b['skill']=='guard':text+='**Guarda:** aplica-se também a técnicas de grimório, itens e técnicas espirituais; termina no começo do próximo turno, mesmo se esse turno for perdido.\n\n'
    if b['defeat']!=COMMON_DEFEAT:text+='**Derrota:** '+b['defeat']+'\n\n'
    if b['limits']!=COMMON_LIMITS:text+='**Limites:** '+b['limits']+'\n\n'
    if b.get('dungeon_boss_only'):text+='**Aparição:** somente como chefe de masmorra de nível 3 ou na última fase de um despertar NV90.\n\n'
    if b.get('communication',{}).get('can_speak'):text+='**Diálogo:** fala o idioma comum.\n'
    return text
