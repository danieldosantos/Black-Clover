"""Consolida resultados sintéticos e mantém um manifesto de reprodução. Sem rede."""
from pathlib import Path
import json,hashlib
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'docs/avaliacao-balanceamento'
def load(name):return json.loads((OUT/name).read_text())
b=load('combate.json');p=load('progressao.json');a=load('arena.json');d=load('masmorras3.json');e=load('economia.json');edge=load('casos-limite.json');obs=load('observacoes.json')
def table(head,rows):return '| '+' | '.join(head)+' |\n|'+'|'.join('---' for _ in head)+'|\n'+'\n'.join('| '+' | '.join(str(v) for v in row)+' |' for row in rows)+'\n'
def pct(v):return f'{v*100:.1f}%'.replace('.',',')
def num(v):return f'{v:,.0f}'.replace(',','.')
def avg(rows,k):return sum(r[k] for r in rows)/len(rows)
parts=['# Avaliação de balanceamento, progressão e economia','',
'**Estado: avaliação concluída; ajustes propostos ainda não aplicados.** Regras e saldos da campanha foram preservados. Referência: 08/11/2026.','',
'## Escopo e conclusão','',
f'Foram executados **{num(b["total_battles"]+a["total_duels"]+d["total_battles"]+edge["total_battles"])} combates/duelos sintéticos em 356 cenários**, além de projeções de progressão, treino, disponibilidade e economia. Há também uma reprodução adicional do problema de posição dos NPCs. As simulações usam o motor atual e sementes fixas; não representam resultados garantidos para jogadores humanos.','',
f'A amostra real consultada contém **{obs["players"]} personagem, {obs["completed_quests"]} quest concluída e {obs["arena_duels"]} duelos**. Ela é insuficiente para calibrar probabilidades de vitória ou retenção. Nenhum personagem, saldo ou resultado de teste foi criado na campanha real.','',
'Os principais riscos são a proteção dos integrantes mais fracos de grupos heterogêneos, as diferenças de dificuldade conforme composição, o Elo inicial em duelos desnivelados e a dependência da progressão em relação às promoções. A contabilidade preservou valores, mas há emissão automática para obrigações do Tesouro e uma classificação de receita a corrigir.','',
'## Método e limites','',
table(['Ensaio','Cenários','Amostras por cenário','Total'],[['Aventura com bestiário',len(b['scenarios']),40,b['total_battles']],['Arena',len(a['scenarios']),100,a['total_duels']],['Masmorra 3',len(d['scenarios']),40,d['total_battles']],['Grupos heterogêneos detalhados',len(edge['scenarios']),100,edge['total_battles']]]),
'- Aventureiros nos níveis 1, 20, 50 e 100; grupos de 1, 4 e 8. Masmorra 3 usa NV71/NV100 e patente 16, pelo módulo real de fechamento do portal.\n- Sem equipamentos, consumíveis, espíritos ou benefícios conjugais. São referências de combate sem esses recursos, não um retrato de capitães plenamente equipados.\n- Cinco escolas com P/I/M e uma referência física F/D/V. Grupos homogêneos de uma escola são ensaios artificiais; não estabelecem um ranking universal de especializações.\n- Sem treino: os três atributos escolhidos continuam em 1. Referência: eles ficam em 1 antes do NV20, 3 no NV20–49 e 5 a partir do NV50; os outros permanecem em zero. Testes adicionais colocam os seis atributos em 5. Essas distribuições são premissas, não aumentos automáticos por nível.\n- Cada marco aprende uma técnica principal, alternando a primeira/segunda opção; créditos disponíveis são considerados aplicados ao projétil.\n- Bot de PvE prioriza dano esperado, cura abaixo de 60% de HP e proteção abaixo de 50%. Reage com esquiva elegível, depois barreira sem gastar a última mana. Evita zerar mana ao atacar. Não usa toda a criatividade ou todas as táticas humanas.\n- Arena usa ataques comuns e técnicas concentradas aprendidas, com movimento e reações legais; sem cura.\n- Todos iniciam com HP/mana completos. Não há perdas acumuladas entre combates independentes. O limite diagnóstico é 60 rodadas; casos sem desfecho seriam separados como censurados.\n- Normal/difícil correspondem ao núcleo de combate das masmorras 1/2, mas não incluem exploração nem o benefício da rota segura. A masmorra 3 foi avaliada separadamente.\n- As duas distribuições de atributos coincidem no NV1 e usam sementes independentes: pequenas diferenças ali são variação amostral, não efeito de treino.\n- Quarenta amostras por célula servem à triagem; perto de 50% a margem amostral aproximada de 95% é ±15 pontos percentuais. Zero vitórias não prova impossibilidade e 100% não garante sucesso.\n- Nenhuma morte foi observada nos cenários medidos; isso não elimina a regra ou o risco de dano fatal em outras condições.','',
'## 1. Combate com bestiário','',
'Resultados abaixo usam a distribuição de referência e agregam seis perfis e três tamanhos de grupo: 720 combates por linha. A média não substitui os resultados individuais do CSV.','']
rows=[]
for level in [1,20,50,100]:
 for difficulty in ['normal','dificil']:
  group=[r for r in b['scenarios'] if r['levels'][0]==level and len(set(r['levels']))==1 and r['mode']=='referencia' and r['difficulty']==difficulty]
  rows.append([level,difficulty,pct(avg(group,'win_rate')),f'{pct(min(r["win_rate"] for r in group))}–{pct(max(r["win_rate"] for r in group))}',f'{avg(group,"mean_rounds"):.1f}',pct(avg(group,'hospitalization_per_player')),pct(avg(group,'mean_hp_fraction')),pct(avg(group,'mean_mana_fraction'))])
parts += [table(['Nível','Modo','Vitórias','Faixa entre células','Rodadas médias','Internações/participante','HP restante','Mana restante'],rows),
'**Leitura:** o normal foi permissivo para a política testada. O difícil apresentou grande dispersão entre composições, tamanhos e níveis. Vitória do grupo pode coexistir com internação; portanto, taxa de vitória isolada não mede segurança nem qualidade do desafio. Consulte `combate.csv` para acertos, recursos e picos por composição.','',
f'Casos censurados: **{sum(r["censored"] for r in b["scenarios"])}**. As estatísticas contam tentativas e acertos finais após reações; dano é HP perdido, sem inflar excesso.','',
'### Masmorra de nível 3','',
'Sem equipamento ou espíritos, a preparação exigida no anúncio precisa ser mais explícita. Resultados de grupos físicos e de equipes mistas mostraram riscos elevados, sobretudo no requisito mínimo. “Equipe mista” neste ensaio alterna escolas; não é uma composição otimizada por jogadores.','']
rows=[]
for lv in [71,100]:
 for size in [1,4,8]:
  group={r['profile']:r for r in d['scenarios'] if r['level']==lv and r['size']==size}
  rows.append([lv,size,pct(group['destruicao']['win_rate']),pct(group['fisico']['win_rate']),pct(group['equipe_mista']['win_rate']),pct(group['equipe_mista']['hospitalization_per_player'])])
parts += [table(['Nível','Grupo','Vitórias: Destruição','Vitórias: físico','Vitórias: misto','Internações: misto'],rows),
'**Proposta:** repetir a calibração com equipamentos recomendados e diferentes políticas de suporte antes de alterar os multiplicadores. Informar a preparação esperada no portal; não usar somente nível/patente como indicação de segurança.','',
'## 2. Grupos com níveis diferentes','',
'Os ensaios detalhados separam o participante de menor nível dos demais. As linhas abaixo são do modo normal, com a distribuição de referência.','']
rows=[]
for r in edge['scenarios']:
 if r['difficulty']=='normal' and not isinstance(r['profile'],list):
  rows.append([', '.join(map(str,r['levels'])),pct(r['win_rate']),pct(r['participants'][0]['hospitalization_rate']),pct(r['participants'][-1]['hospitalization_rate'])])
parts += [table(['Níveis do grupo','Vitória do grupo','Internação do primeiro','Internação do último'],rows),
'**Problema:** o orçamento considera a capacidade do grupo, mas vitória coletiva não protege o integrante com poucos HP e defesas. O catálogo selecionado pela faixa do menor nível também não garante dano seguro para ele.','',
'**Proposta:** medir risco por personagem na preparação do encontro; emitir aviso de formação desigual e oferecer faixas de nível ou encontros de mentoria com regras próprias. Critérios de contribuição precisam reconhecer cura, proteção e objetivos, além de dano, para evitar premiar apenas presença ou apenas ataque.','',
'## 3. Posição dos inimigos','',
f'O caso foi reproduzido com semente **{edge["boundary_reproducer"]["seed"]}**: físico NV20, atributos de referência, difícil, solo. O inimigo atingiu **{edge["boundary_reproducer"]["max_enemy_position"]} m**, enquanto o jogador é limitado a −30/+30 m.','',
'**Proposta técnica prioritária:** aplicar o mesmo limite de mapa ao deslocamento do inimigo e validar recuo, aproximação, empurrão e preparo nas bordas. Acrescentar um teste que comprove respeito aos limites; a reprodução atual é um diagnóstico, não uma regra a preservar.','',
'## 4. Arena e classificação','',
'Duelos abaixo usam Destruição em ambos os lados, sem equipamentos, e Elo inicial igual. São 100 amostras por linha.','']
rows=[]
for r in a['scenarios']:
 if r['builds']==['destruicao','destruicao']:rows.append([r['levels'][0],r['levels'][1],r['a_wins'],r['b_wins'],r['censored'],f'+{r["mean_winner_rating_gain"]:.0f}'])
parts += [table(['Nível A','Nível B','Vitórias A','Vitórias B','Sem desfecho','Ganho médio do vencedor'],rows),
f'Mortes na Arena: **{sum(r["deaths"] for r in a["scenarios"])}**. A regra não letal foi preservada. A taxa de 25 ouros e a restrição de uma pontuação por dupla/dia não corrigem desigualdade de poder entre jogadores com o mesmo Elo inicial.','',
'**Propostas:** separar duelo casual de duelo ranqueado; avaliar faixas de poder para os ranqueados e uma classificação provisória por número mínimo de partidas. Exibir nível, treino e preparação junto ao Elo. Manter a cobrança no aceite e a transferência ao Tesouro já auditadas. Não recalcular o histórico existente sem uma decisão explícita sobre migração.','',
'## 5. Progressão do personagem e dependência administrativa','',
f'A soma exata para chegar do NV1 ao NV100 é **{num(p["exact_xp_to_level"]["100"])} XP de missão**. Encontros livres concedem 1 XP; os contratos diários aumentam a recompensa por faixa e podem exigir patente e grupo. Por isso, extrapolar apenas 1 XP por combate produz uma estimativa inadequada da rota por contratos.','',
'As projeções abaixo assumem vitórias, recursos recuperados entre atividades e, quando indicado, validação administrativa imediata de provas realmente elegíveis. Não incluem internações, derrotas, dias ausentes, masmorras ou festivais. Diárias respeitam um mesmo contrato por esquadrão/dia e duas vitórias premiadas por jogador/dia. Na política com únicos, o orçamento voluntário é de até duas atividades totais por dia.','']
labels={'livre_1_dia':'1 livre/dia','livre_2_dia':'2 livres/dia','diarias_sem_promocao':'Diárias solo, sem promoções','diarias_com_promocao':'Diárias solo, com promoções','diarias_grupo4_com_promocao':'Diárias em 4, com promoções','contratos_e_diarias_grupo4':'Únicos + diárias em 4','diarias_mais_livre':'Diárias solo + 1 livre/dia'}
parts += [table(['Rotina','Dias até NV5','Dias até NV20','Dias até NV50','Dias até NV100'],[[labels[r['policy']]]+[num(r['milestones'][str(lv)]['day']) for lv in [5,20,50,100]] for r in p['progression']]),
'**Leitura:** na rotina diária simples há somente R01 antes do NV5. Promoções e disponibilidade de companheiros abrem contratos melhores; aprovação demorada pode se tornar um gargalo. Encontros livres não possuem o teto de recompensas das diárias, embora dependam de início pelo administrador. Não se deve confundir isso com acesso ilimitado por iniciativa do jogador.','',
'**Propostas:** definir a duração desejada da campanha em meses; preparar um SLA para avaliações administrativas; acompanhar metas de XP por faixa e contribuição das diferentes atividades. Somente depois comparar ajustes de XP ou limites de recompensas em novos cenários.','',
'### Masmorras e festivais na oferta de XP','',
'A chance automática é por tentativa, não por jogador: duas tentativas/dia ×25% resultam em 0,5 portal esperado/dia quando o sistema estiver livre. A conta de nível 3 nos NV71/100 pressupõe também patente 16. Um portal ativo pode suprimir novas aberturas; a conta abaixo é um teto de oportunidade que ignora essa ocupação. Também pressupõe inscrição em todos os portais elegíveis e vitória em todos, não uma renda garantida.','',
table(['Nível','XP esperado/dia: teto dos portais automáticos'],[[r['level'],f'{r["maximum_expected_xp_per_day"]:.2f}'] for r in p['automatic_dungeon_xp_upper_bound']]),
f'O catálogo de festivais soma **{p["annual_festival_xp_upper_bound"]} XP** nas atividades das 13 edições anuais, caso o personagem cumpra todos os requisitos e vença todas. Edições administrativas extras alteram essa oferta. Esses números não foram somados às projeções de diárias.','',
'## 6. Atributos, mana e tempo de preparação','',
table(['Alvo de treino','Sessões de 1h','Dias mínimos com 2/dia','Horas de bloqueio somadas'],[[r['target'],r['sessions'],r['days'],r['blocked_hours']] for r in p['training']]),
'P começa em 1 no exemplo; F começa em 0. Não é necessário ficar conectado durante cada hora: o prazo é persistido e o jogador fica bloqueado para outras atividades do RPG. O custo é de agenda e indisponibilidade, não de digitação contínua.','',
'O motor permite chegar aos seis atributos em 5 independentemente do nível do personagem. Com rotina perfeita, isso acontece em 170 dias, antes do NV100 nas projeções por contratos. Há risco de convergência dos atributos entre personagens, embora especializações continuem diferentes.','',
table(['Nível do mago de referência','HP','Mana','Dano mágico comum','Dano físico com F=0','Custo mágico','Casts comuns sem zerar mana'],[[r['level'],r['hp'],r['mana'],r['magic'],r['physical'],r['common_magic_cost'],r['full_common_casts_while_remaining_active']] for r in p['reference_stats'] if r['level'] in [1,20,50,100]]),
table(['Nível','P da referência','G03: proteção','Mana G03','G18: cura','Mana G18'],[[r['level'],r['P'],r['ward'],r['ward_cost'],r['heal'],r['heal_cost']] for r in p['support_initial_techniques']]),
'Esses efeitos são medidos executando as técnicas iniciais no motor, não representam o máximo de técnicas avançadas. Vigor reduz 100 por ponto: V1 reduz 100, V3 reduz 300, V5 reduz 500. A redução fixa pesa muito nos ataques iniciais e proporcionalmente menos nos golpes dos níveis altos. A cura também tem limite por conjurador e não funciona sobre um personagem já incapacitado ou internado.', '',
'**Propostas:** avaliar orçamento de atributos ou escolhas de especialização de treino para preservar identidade; comparar o crescimento do dano geral com o peso de F/P e o custo relativo de mana. Não aumentar custos isoladamente: testar duração, ataques básicos, cura e esgotamento em conjunto.','',
'### Efeito dos períodos de enfermaria','',
'Este ensaio separado não estima a incidência real de ferimentos. Assume 1.000 jogadores sintéticos, duas oportunidades fixas/dia, 90 dias e uma probabilidade estipulada de internação após cada participação. Ele mostra o efeito do prazo sobre a disponibilidade.','',
table(['Risco hipotético por participação','Prazo','Oportunidades aproveitadas'],[[pct(r['risk_per_participation']),f'{r["hospital_hours"]}h',pct(r['participation_fraction'])] for r in p['availability']]),
'**Proposta:** conservar os prazos definidos pelo administrador e melhorar a prevenção: aviso de risco, formação adequada e alternativas de missão compatíveis com a preparação. A política de bloqueio deve ser considerada ao escolher a frequência de eventos.','',
'## 7. Economia em 30 e 90 dias','',
'Os ensaios usam oito personagens por cenário, carteira e Tesouro iniciais zero, cargos/patentes fixos. Ativos vencem uma R01 por dia. A hierarquia mistura Aprendiz, Júnior, Intermediário, Sênior, Grande Cavaleiro, vice, capitão e Rei Mago, com cargos devidamente registrados. Não se trata de uma previsão da composição real da comunidade.','',
'Compras programadas: uma I02 por personagem no dia 3 e uma P01 semanal; revenda de uma P01 quinzenal. Há presente de 100 ouros semanal, uma troca por 100 no dia 14 e entrada semanal na Arena seguida de desistência. Operações exigem saldo e inventário. Nenhuma luta de Arena gera prêmio.','',
'O trigger e o extrato reais de economia são executados em PostgreSQL descartável. Projeções complementares são desabilitadas nesse banco para isolar a contabilidade. Os dias são do modelo; timestamps do ledger representam a execução do ensaio e não devem ser usados como histórico temporal da campanha.','']
rows=[]
for case in e['cases']:
 for snap in case['snapshots']:rows.append([case['name'],snap['days'],num(snap['issued']),num(snap['wallets']),num(snap['treasury']),num(snap['retired']),snap['difference']])
parts += [table(['Cenário','Dias','Ouro emitido','Nas carteiras','No Tesouro','Retirado','Diferença'],rows),
f'**{sum(c["checks"] for c in e["cases"])} verificações de conservação passaram.** Em cada transição, emissão = carteiras + Tesouro + ouro retirado. Os snapshots do extrato também deram diferença zero.','',
'### Destino das moedas no cenário ativo de aprendizes — 90 dias','']
active=next(c for c in e['cases'] if c['name']=='aprendizes_ativos')['snapshots'][-1];totals={}
for r in active['categories']:totals[r['kind']]=totals.get(r['kind'],0)+r['amount']
parts += [table(['Movimentação','Ouros'],[[k,num(v)] for k,v in totals.items()]),
'As linhas são movimentos, não parcelas independentes para somar como nova riqueza: a mesma moeda pode ir ao Tesouro e voltar como salário ou revenda. Compras, impostos e taxa da Arena transferem ouro; não o destroem. Salários e recompras usam saldo do Tesouro e emitem a diferença quando ele é insuficiente. Recompensas de missão também introduzem ouro. A emissão é registrada, o que é um ponto positivo de rastreabilidade.','',
'**Risco a acompanhar:** crescimento da oferta monetária e acúmulo em personagens inativos. Isto não demonstra inflação de preços: o catálogo tem preços definidos e a simulação não modela demanda ou negociação de preços.','',
'**Propostas:** painel de emissão líquida por período e origem, previsão de cobertura de salários, distribuição dos saldos e tempo para comprar itens por patente. Definir uma política de emissão e usos do Tesouro antes de aumentar recompensas. Manter os salários combinados até uma decisão sobre eventual revisão.','',
'### Classificação da recompensa livre','',
f'Uma vitória livre normal creditou **{e["free_encounter_reward_ledger"]["amount"]} ouros**, mas o ledger registrou **`{e["free_encounter_reward_ledger"]["kind"]}`**. O valor foi conservado; o problema é a categoria. O reconciliador usa mudança em XP de atributo ou méritos como indício de recompensa, enquanto o encontro livre altera XP de missão.','',
'**Proposta técnica:** registrar um recibo explícito de recompensa com tipo e ID da atividade, mantendo a mesma transferência e a deduplicação. Não reclassificar ajustes antigos automaticamente sem evidência suficiente.','',
'## Ordem recomendada dos ajustes','',
table(['Ordem','Ação proposta','Efeito esperado','Validação antes de publicar'],[
[1,'Corrigir limite de posição dos NPCs e recibo de recompensa livre','Regras de mapa simétricas e extrato corretamente classificado','Reprodução por semente, bordas e teste do ledger sem mudar valores'],
[2,'Adicionar avaliação de risco por participante e política de duelos ranqueados','Reduzir vitórias coletivas com sacrifício do iniciante e transferências previsíveis de Elo','Repetir grupos heterogêneos e partidas por faixa'],
[3,'Calibrar difícil e masmorra 3 com preparação explicitada','Curva mais consistente entre composições','Repetir cenários com equipamento e políticas alternativas'],
[4,'Escolher metas de duração e organizar avaliações de patente','Progressão previsível sem gargalo administrativo','Refazer projeções de XP, ausências e internações'],
[5,'Avaliar identidade dos atributos e custo relativo de mana','Preservar decisões de construção do personagem','Simulações de mana, suporte, dano e custos por faixa'],
[6,'Definir política econômica e indicadores de emissão','Renda e Tesouro sustentáveis para o tamanho da comunidade','Repetir 30/90 dias com novas premissas e diferença zero']]),
'Todas as ações acima são propostas. Esta etapa entrega a avaliação; não modifica salários, XP, preços, danos, probabilidades, personagens ou encontros publicados.','',
'## Critérios de dificuldade para o próximo piloto','',
'Como proposta de referência, avaliar equipes da faixa recomendada com a preparação anunciada: normal com alta chance de sucesso e pressão de recursos; difícil com risco perceptível e alternativas táticas; masmorra 3 como desafio de elite com preparação explícita. Acompanhamento deve registrar vitória, internação por jogador, recursos restantes, duração e objetivos.','',
'Faixas quantitativas candidatas para discutir: normal 80–95% de vitórias e até 10% de internação por participante; difícil 60–80% e até 25%; elite 40–65% de sucesso de equipes preparadas. São metas propostas para novos ensaios, não alterações ou garantias. Também não se deve forçar resultados ajustando inimigos durante a luta.','',
'Primeiro repetir estratégias alternativas e testar com pequenos grupos reais. As sugestões de balanceamento devem ser aprovadas como regras da campanha e versionadas antes de alterar encontros novos. Encontros ativos preservam seu registro.','',
'## Dados e reprodução','',
'- [Combate por cenário](combate.csv) e [JSON completo](combate.json).\n- [Arena](arena.json), [masmorras 3](masmorras3.json), [casos-limite e reprodução](casos-limite.json).\n- [Progressão, treino e disponibilidade](progressao.json).\n- [Economia e categorias](economia.json).\n- [Observação agregada da campanha](observacoes.json), sem nomes ou identificadores de jogadores.\n- [Manifesto de fontes](manifesto.json).\n- [Como executar os ensaios](reproducao.md).','']
if (OUT/'p2/relatorio.md').exists():
    parts.insert(2, '> **Atualização P2 — 13/11/2026:** consulte a [avaliação por ação, mana e composição](p2/relatorio.md). Os números abaixo são históricos e não incluem os novos ensaios.\n')
(OUT/'relatorio.md').write_text('\n'.join(parts))
files=list((ROOT/'nodered/src').glob('*.js'))+list((ROOT/'nodered/src').glob('*.sql'))+[ROOT/'nodered/src/catalog.json']+list((ROOT/'nodered/tools').glob('evaluate_*.js'))+[Path(__file__)]
manifest={'version':1,'date':'2026-11-08','runtime':'Node.js 20 / nodered/node-red:4.1.1; PostgreSQL 16-alpine para economia','files':{str(f.relative_to(ROOT.parent)):hashlib.sha256(f.read_bytes()).hexdigest() for f in sorted(files)},'data_files':[f.name for f in OUT.glob('*.json') if f.name!='manifesto.json'],'mechanical_values_changed':False}
(OUT/'manifesto.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print('Relatório consolidado:',OUT/'relatorio.md')
