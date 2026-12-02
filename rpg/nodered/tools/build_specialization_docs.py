from pathlib import Path
import csv,json
root=Path(__file__).resolve().parents[2];d=json.loads((root/'nodered/src/catalog.json').read_text());rows=d['SPECIALIZED_TECHNIQUES'];old={t['id']:t for t in d['SPECIALIZED_TECHNIQUES_V1']};names={s['id']:s['name'] for s in d['MAGIC_SPECIALIZATIONS']};names['shared']='Compartilhadas'
header='''# Técnicas táticas das cinco especializações — versão 2

Catálogo de 91 técnicas, com IDs e marcos preservados. Destruição cria pressão e ruptura; Proteção sustenta e intercepta; Controle limita ameaças sem tirar turnos indefinidamente; Mobilidade organiza aproximação, retirada e extração; Recuperação trata HP, condições e reserva de aliados.

Use `/grimorio` para o repertório aprendido e `/tecnica ID` para o efeito exato. Uma técnica usa ação principal ou movimento; técnicas de movimento preservam a ação e consomem o movimento único. Investidas com ataque exigem os dois recursos. Não há ações extras. Novas batalhas de participantes com especialização usam esta versão; encontros já iniciados preservam o catálogo anterior.

Escudos/guardas duram por rodadas e impactos, não desaparecem no começo do turno do aliado. Bônus iguais não somam; um mais fraco não renova o mais forte. Defender e guarda usam a maior redução. Controles hostis indicam resistência e imunidade de três rodadas ao mesmo efeito; não retiram o turno inteiro. Zonas afetam somente sua área e não atravessam salas de masmorra.

Cura, regeneração e resposta vital compartilham 1/2/3 usos por conjurador na expedição (NV1/35/80) e exigem Recuperação principal. Não curam mortos, inconscientes ou internados. Não reduzem internação. Transferência de mana exige outro aliado, custa mais do que devolve e tem limite de uma vez por técnica/expedição.

Seis técnicas exigem outro aliado e não são válidas na Arena 1×1: G37, G43, G71, G73, G87 e G95. Essa restrição é mostrada na consulta antes do gasto.

## Revisar escolhas anteriores

`/rever-tecnica NIVEL ID`, em Fichas ou Grimório, permite uma revisão por marco que já estava escolhido antes da atualização, fora de atividades. Respeita os requisitos da escola e o limite secundário. Os nomes batizados ficam preservados no cadastro. Escolhas novas não recebem revisões extras.

## Catálogo completo

'''
text=header
for spec in ['shared','destruicao','protecao','controle','mobilidade','recuperacao']:
 text+='## '+names[spec]+'\n\n'
 for t in rows:
  if t['specialization']!=spec:continue
  text+=f"### {t['id']} — {t['name']}\n\nNV{t['level']} · {t['mana']} mana · marco {t['choice_level'] or 'inicial'}\n\n"+t['description']+'\n\n'
(root/'docs/tecnicas-taticas-v2.md').write_text(text)
with (root/'docs/tecnicas-taticas-v2.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['ID','Escola','Marco','Nome anterior','Nome atual','Ação','Mana','Alcance','Recarga','Função','Programa','Regras'])
 for t in rows:w.writerow([t['id'],names[t['specialization']],t['choice_level'] or 1,old[t['id']]['name'],t['name'],t['action'],t['mana'],t['reach'],t['cooldown'],t['role'],json.dumps(t['program'],ensure_ascii=False),t['description']])
for name in ['especializacoes.md','tecnicas-grimorio.md']:
 p=root/'docs'/name;archive=root/'docs/arquivo'/('antes-taticas-v2-'+name)
 if not archive.exists():archive.write_text(p.read_text())
 p.write_text('# Especializações e técnicas táticas\n\nO catálogo atual é a [versão tática 2](tecnicas-taticas-v2.md), com 91 técnicas e funções por especialização.\n\nUse `/especializacoes`, `/grimorio`, `/aprender` e `/tecnica ID`. Revisão dos marcos antigos: `/rever-tecnica NIVEL ID`, uma vez por marco elegível e fora de atividades. Encontros iniciados anteriormente mantêm suas regras até terminar.\n')
print('Documentação e matriz de 91 técnicas geradas.')
