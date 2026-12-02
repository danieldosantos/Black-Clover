"""Sincroniza os 15 materiais e documenta as 60 manifestações executáveis."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1];p=root/'src/catalog.json';d=json.loads(p.read_text());spec=json.loads((root/'src/material-affinities-catalog.json').read_text())
assert len(spec['entries'])==15 and spec['version']==1
assert [x['element'] for x in spec['entries']]==[x['name'] for x in d['MAGIC_CATALOG'][23:38]]
assert all([s['level'] for s in x['stages']]==[1,30,60,90] for x in spec['entries'])
assert len({json.dumps(s['features']) for x in spec['entries'] for s in x['stages']})==60
assert all(s['behavior']['tier']==i for x in spec['entries'] for i,s in enumerate(x['stages']))
d['MATERIAL_AFFINITIES']=spec;p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
intro='''# Afinidades dos materiais — AF024 a AF038

Os 15 materiais possuem 60 manifestações, desbloqueadas em NV1, NV30, NV60 e NV90. Escolha uma por encontro/expedição inteira; não acumula os quatro estágios nem restaura o uso ao mudar de sala. Use `/afinidade`, `/afinidade usar NÍVEL ALVO` ou `/menu`. Os 23 atributos naturais continuam com suas 92 manifestações; os 12 atributos do corpo e criaturas também têm 48 manifestações; os 15 atributos de objetos e expressão também têm evoluções; os 23 especiais também têm evoluções; as 14 referências restritas preservam suas afinidades anteriores. As 14 referências especiais continuam bloqueadas.

Custos de ativação: 50/100/175/300 mana. Todas as ativações usam ação principal. Prazos: 2/2/3/3 rodadas. NV90 cobra 50 mana em cada turno seguinte e segue a regra de concentração dos domínios naturais. Controles usam ação principal e 25 mana, ou 50 em NV90; gastos extras e reservas são informados em cada regra. Movimento por controle também usa o movimento normal; não existe ação extra de construto ou arma autônoma.

As reservas pertencem à manifestação e são compartilhadas entre os seus pontos; não se duplicam por criar conexões. Só a maior interceptação material absorve cada impacto. Energia armazenada é somente a parcela compatível realmente absorvida ou o dano efetivo expressamente declarado. Dano devolvido e dano gradual não geram nova carga. Refração, ressonância e rebote exigem uma nova ação e podem ser resistidos; não são ataques extras gratuitos.

Ferro e Aço criam ou reforçam construções temporárias de combate. Não geram itens no inventário, equipamento permanente, matéria-prima, ouro ou produtos vendáveis. Mercúrio mágico não causa intoxicação por narrativa. A denominação Núcleo Indestrutível não concede imunidade: placas, segmentos e estruturas são finitos e podem ser esgotados.

Cristal conserva energia defensiva; Cobre transmite mana com perdas e só intercepta magia de Raio; Vidro refrata Luz; Bronze e Gel dependem dos impactos compatíveis declarados. Algodão pode amortecer Caído e Muco pode impedir Agarrado, somente após falha na resistência e gastando reserva. Não removem condições já existentes nem concedem imunidade geral. Prisões usam o registro canônico das técnicas, sem duplicar condições ou dano periódico.

Todos os pontos usam o mapa linear de -30 a 30 m; não existe voo tridimensional, passagem por parede sólida ou posição secreta inventada. Shakudo dificulta leitura mecânica, sem ocultar coordenadas já publicadas no chat. Pigmento pode localizar um alvo marcado sem apagar Invisível. Bolhas protegem ou reposicionam alvos conforme a manifestação; não criam ou transferem itens de inventário. Pontos de referência de uma rede não são esferas ou reservas adicionais.

Consulte `/afinidade areas` para ver reservas, energia e estruturas. `/afinidade romper N1` gasta uma ação física contra estrutura a até 2 m; não concede XP. `/afinidade encerrar` encerra os efeitos próprios sem reembolso. Destruir uma fonte remove as proteções sustentadas por ela; romper uma cápsula remove apenas sua própria fonte de Contido. Combates já iniciados preservam seus snapshots: materiais evoluídos valem para encontros novos.

'''
lines=[intro,'## Catálogo das 60 manifestações','']
for e in spec['entries']:
 lines += ['## '+e['element']+' — '+e['id'],'']
 for s in e['stages']:
  target={'self':'eu','position':'posição inteira','enemy':'inimigo numérico','creature':'eu, aliado aN ou inimigo numérico'}[s['target']]
  lines += [f"### NV{s['level']} — {s['name']}",'',f"{s['cost']} mana e ação principal; alvo {target}; alcance {s['reach']} m; raio {s['radius']} m; {s['duration']} rodadas; manutenção {s['upkeep']} mana nos turnos seguintes.",'',s['rule'],'']
(root.parent/'docs/afinidades-materiais.md').write_text('\n'.join(lines)+'\n')
print('15 materiais, 60 manifestações e documentação sincronizados.')
