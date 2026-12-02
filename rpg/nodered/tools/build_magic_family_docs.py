"""Gera a referência das afinidades a partir do catálogo executável atual."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
d=json.loads((root/'src/catalog.json').read_text())
intro=(root.parent/'docs/familias-magicas.md').read_text().split('A tabela completa abaixo')[0]
economy={'aux':'Auxiliar (preserva ação e bônus)','action':'Ação principal','move':'Movimento normal'}
lines=[intro,'## Catálogo executável','', '| ID | Atributo | Afinidade | Mana | Economia | Alvo | Resistência | Regra | Acesso |','|---|---|---|---|---|---|---|---|---|']
for e in d['MAGIC_CATALOG']:
 natural=next((x for x in d.get('NATURAL_AFFINITIES',{}).get('entries',[])+d.get('MATERIAL_AFFINITIES',{}).get('entries',[])+d.get('BODILY_AFFINITIES',{}).get('entries',[])+d.get('EXPRESSION_AFFINITIES',{}).get('entries',[])+d.get('SPECIAL_AFFINITIES',{}).get('entries',[])+d.get('ADDITIONAL_AFFINITIES',{}).get('entries',[])+d.get('RESTRICTED_AFFINITIES',{}).get('entries',[]) if x['element']==e['name']),None)
 if natural:
  for stage in natural['stages']:
   lines.append(f"| {natural['id']}/NV{stage['level']} | {e['name']} | {stage['name']} | {stage['cost']} | {economy[stage['economy']]} | {dict(self='pessoal',enemy='inimigo',position='posição',creature='aliado ou inimigo')[stage['target']]} | Por efeito | {stage['rule']} | {'Autorização de campanha + atributo obtido; criação bloqueada' if natural.get('category')=='restricted' else 'Jogável'}; requer NV{stage['level']} |")
  continue
 a=d['INDIVIDUAL_AFFINITIES'][e['name']]
 lines.append(f"| {a['id']} | {e['name']} | {a['name']} | {a['cost']} | {economy[a['economy']]} | {dict(self='pessoal',enemy='inimigo',ally='aliado',position='posição')[a['target']]} | {a['save'] or '—'} | {a['effect']} | {'Jogável' if e['availability']=='initial' else 'Referência bloqueada'} |")
for name in ['familias-magicas-catalogo.md','afinidades-individuais.md']:
 (root.parent/'docs'/name).write_text('\n'.join(lines)+'\n')
print('Referência das 104 afinidades gerada.')
