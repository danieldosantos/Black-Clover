"""Sincroniza corpo/criaturas e gera documentação a partir das regras executáveis."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1];p=root/'src/catalog.json';d=json.loads(p.read_text());spec=json.loads((root/'src/bodily-affinities-catalog.json').read_text())
assert len(spec['entries'])==12 and spec['version']==1
assert [x['element'] for x in spec['entries']]==[x['name'] for x in d['MAGIC_CATALOG'][38:50]]
assert all([s['level'] for s in x['stages']]==[1,30,60,90] for x in spec['entries'])
assert len({json.dumps(s['features']) for x in spec['entries'] for s in x['stages']})==48
assert all(s['behavior']['tier']==i for x in spec['entries'] for i,s in enumerate(x['stages']))
d['BODILY_AFFINITIES']=spec;p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
intro='''# Afinidades do corpo e das criaturas — AF039 a AF050

Os 12 atributos têm 48 manifestações, nos níveis 1, 30, 60 e 90. Use `/afinidade` para consultar sua ficha, `/menu` para escolher ou `/afinidade usar NÍVEL ALVO`. Só uma manifestação por expedição inteira, sem renovar ao mudar de sala. Ações de controle usam `/afinidade controlar OPÇÃO ALVO`; o menu mostra as opções aplicáveis. Ativações custam 50/100/175/300 mana e uma ação; duram 2/2/3/3 rodadas. Controles custam 25 mana, ou 50 em NV90, e uma ação. Mantenha ao menos 1 mana. NV90 exige manutenção de 50 nos turnos seguintes e pode ser interrompido por dano significativo ou incapacidade.

Reservas, cargas e capturas são finitas e compartilhadas entre os pontos. Trocar configuração não renova recursos ou prazo. As funções básicas declaradas continuam nas evoluções que as aprimoram; a evolução escolhida usa somente suas próprias cargas e reserva, sem somar os quatro estágios. Golpes aprimorados consomem carga na tentativa, mesmo ao errar. Não há ataques, ações ou equipamentos permanentes gratuitos.

Bestas usa instinto, forma e combate desarmado; Sangue gasta HP próprio para uma reserva controlada; Corpo alterna configurações físicas; Ossos divide reserva entre placas, arsenal e paredes; Cabelos captura e resgata; Pele adapta revestimentos. Olhos lê ataques observados; Globos Oculares cria observadores destrutíveis; Unhas exige mãos sem arma equipada; Língua cria vínculos rompíveis; Asas introduz altitude limitada; Veneno usa toxinas e condições canônicas. Nenhum desses atributos controla livremente a ficha, pensamentos ou sangue de outro personagem.

O mapa continua linear de -30 a 30 m, com altitude discreta exclusiva das Asas: 0, 3 ou 6 m. Teto padrão de masmorra é 3 m, nos demais encontros 6 m, podendo ser menor se definido no encontro. Voo usa o movimento normal e impede golpes físicos entre alturas cuja diferença supera 2 m; magia à distância continua válida. Não atravessa paredes, resolve salas, gera tesouros ou concede imunidade a áreas. Ao acabar, a manifestação pousa no mesmo ponto horizontal; Caído derruba e mantém a condição. Planar não cria altitude.

Percepção respeita paredes e fumaça opaca. Leitura de ataques revela apenas informações de golpes já registrados, nunca técnicas secretas ou pensamentos. Emissões e movimento recentes referem-se à rodada atual ou anterior. Olhos próprios não anulam Cego; olhos externos íntegros podem observar por sua posição enquanto o autor permanece consciente. Detectar Invisível não apaga a condição.

Capturas exigem resistência, têm prazo e novo teste ao final; romper uma extensão remove somente a contenção sustentada por ela. Puxões e resgates respeitam âncoras e paredes. Veneno não duplica dano gradual ou penalidade de Envenenado já aplicado por técnica; antídotos e resistências continuam válidos. Toxina lenta afeta o orçamento de movimento, sem criar outra condição com o mesmo nome.

`/afinidade areas` mostra posições, estruturas, reservas e altitude. `/afinidade romper N1` permite atacar estruturas próximas com uma ação, sem XP. `/afinidade encerrar` termina sua manifestação sem reembolso. Os 23 naturais e 15 materiais mantêm suas evoluções; os 15 atributos de objetos e expressão também têm evoluções; os 23 especiais também têm evoluções; as 14 referências restritas mantêm seus perfis individuais, incluindo 14 referências de acesso restrito. Encontros anteriores conservam seus snapshots e não recebem estas regras retroativamente.

'''
lines=[intro,'## Catálogo das 48 manifestações','']
for e in spec['entries']:
 lines += ['## '+e['element']+' — '+e['id'],'']
 for s in e['stages']:
  target={'self':'eu','position':'posição inteira','enemy':'inimigo numérico'}[s['target']]
  lines += [f"### NV{s['level']} — {s['name']}",'',f"{s['cost']} mana; ação principal; alvo {target}; alcance {s['reach']} m; raio {s['radius']} m; {s['duration']} rodadas; manutenção {s['upkeep']} mana.",'',s['rule'],'']
(root.parent/'docs/afinidades-corpo-criaturas.md').write_text('\n'.join(lines)+'\n')
print('12 atributos, 48 manifestações e documentação sincronizados.')
