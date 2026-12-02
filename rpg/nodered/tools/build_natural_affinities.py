"""Sincroniza as 92 manifestações naturais a partir do catálogo versionado do projeto."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
spec=json.loads((root/'src/natural-affinities-catalog.json').read_text())
p=root/'src/catalog.json';d=json.loads(p.read_text())
assert spec['version']==1 and len(spec['entries'])==23
assert {e['element'] for e in spec['entries']}=={e['name'] for e in d['MAGIC_CATALOG'][:23]}
assert all([s['level'] for s in e['stages']]==[1,30,60,90] for e in spec['entries'])
assert len({json.dumps(s['features']) for e in spec['entries'] for s in e['stages']})==92
assert all(f in spec['feature_rules'] for e in spec['entries'] for s in e['stages'] for f in s['features'])
assert all(s['upkeep']==(50 if s['level']==90 else 0) for e in spec['entries'] for s in e['stages'])
d['NATURAL_AFFINITIES']=spec
p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
lines=['# Manifestações dos 23 atributos naturais','',(root.parent/'docs/afinidades-naturais.md').read_text().split('## Catálogo das 92 manifestações')[0].split('\n',1)[1],'## Catálogo das 92 manifestações','']
for e in spec['entries']:
 lines.extend(['## '+e['element']+' — '+e['id'],''])
 for s in e['stages']:
  lines.extend([f"### NV{s['level']} — {s['name']}",'',f"{s['cost']} mana; {'movimento normal' if s['economy']=='move' else 'ação principal'}; alvo {dict(self='pessoal',position='posição inteira',enemy='inimigo')[s['target']]}; alcance {s['reach']} m; raio {s['radius']} m; {s['duration']} rodadas; manutenção {s['upkeep']} mana por turno seguinte.",'',s['rule'],''])
(root.parent/'docs/afinidades-naturais.md').write_text('\n'.join(lines)+'\n')
print('23 naturezas, 92 manifestações e fontes de condições sincronizadas.')
