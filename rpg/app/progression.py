"""Carreira e despertar: adaptações da campanha, comprovadas por missões reais."""
from datetime import datetime
from zoneinfo import ZoneInfo
from engine import RuleError

RANKS = [('Aprendiz', 1, 0)]
for title, levels, merits in (
    ('Júnior', (2, 6, 10, 14, 18), (2, 10, 20, 35, 50)),
    ('Intermediário', (21, 25, 29, 33, 37), (75, 100, 130, 160, 200)),
    ('Sênior', (41, 47, 53, 59, 65), (250, 310, 380, 460, 550)),
):
    RANKS.extend((f'Cavaleiro {title} — {5-i}ª classe', lv, merit) for i, (lv, merit) in enumerate(zip(levels, merits)))
RANKS.append(('Grande Cavaleiro Mágico', 71, 700))
STAGE_LEVELS = (1, 10, 20, 30, 40, 50, 60, 70, 85, 100)
STAGE_STATS = (0, 3, 5, 7, 10, 13, 16, 20, 25, 30)
# Marcos publicados no manual, com interpretação cumulativa da campanha.
MILESTONES = {5: (100, 150), 15: (200, 250), 25: (300, 350),
              45: (400, 450), 75: (500, 550), 85: (650, 750), 100: (0, 100)}
UPGRADES = (10, 20, 30, 60, 99)


def ensure_growth(c):
    if c.get('growth_version') != 2:
        bonus = 25 * (c['level'] - 1)
        c['max_hp'] += bonus
        if c['hp'] > 0:
            c['hp'] += bonus
        c['growth_version'] = 2


def initialize(state):
    e = state.get('encounter')
    for uid, c in state['chars'].items():
        if not e or e['outcome'] or uid not in e['members']:
            ensure_growth(c)


def career(c):
    return c.setdefault('career', dict(rank=0, proofs={}, used_runs=[], stage=9, stage_runs=[], sagas={}, arcane_days=[]))


def info(c):
    r = career(c)
    next_rank = RANKS[r['rank'] + 1] if r['rank'] < len(RANKS)-1 else None
    lines = [f"Patente: {RANKS[r['rank']][0]}", f"Cargo: {c.get('office', 'nenhum')}",
             f"Estágio mágico: {r['stage']} | Arcano: {'sim' if r.get('arcane') else 'não'}"]
    if next_rank:
        lines.append(f"Próxima: {next_rank[0]} — NV{next_rank[1]}, {next_rank[2]} méritos e prova validada.")
    lines.append(f"Aprimoramentos de feitiço disponíveis: {c.get('upgrade_credits', 0)}")
    if r.get('arcane'):
        lines.append('Técnica arcana: Selo de ' + c['element'] + ' — 250 mana, 10 m, perde 1 turno inimigo, recarga 4 rodadas.')
    if 'sucessao' in r['sagas']:
        lines.append('Saga de sucessão validada: candidato ao cargo de Rei Mago, sujeito à nomeação e aos requisitos finais.')
    return '\n'.join(lines)


def eligible_run(s, uid, run_id):
    run = s.get('quest_runs', {}).get(run_id)
    if not run or run['status'] != 'completed' or uid not in run.get('eligible_members', []):
        raise RuleError('Prova exige ID de contrato concluído por esse personagem sem fugir, após esta atualização.')
    return run


def find(s, name):
    matches = [(u, c) for u, c in s['chars'].items() if c['name'].casefold() == name.casefold()]
    if len(matches) != 1:
        raise RuleError('Informe um nome de personagem exato e único.')
    return matches[0]


def command(s, uid, cmd, args, admin):
    if cmd in ('/carreira', '/promover', '/aprimorar', '/treino-arcano', '/ordem', '/ordens'):
        if uid not in s['chars']:
            raise RuleError('Crie sua ficha primeiro.')
        c = s['chars'][uid]
        r = career(c)
        if cmd == '/carreira':
            lines = [info(c)]
            runs = [run for run in s.get('quest_runs', {}).values() if uid in run.get('eligible_members', [])]
            lines += ['Provas de missão disponíveis (ID):'] + [f"{run['quest_id']}: {run['id']}" for run in runs[-5:]]
            return '\n'.join(lines)
        if cmd == '/ordens':
            visible = [o for o in s.get('orders', []) if o['scope'] == 'reino' or o['scope'] == c.get('squad')]
            return '\n'.join(f"{o['issuer']} ({o['office']}): {o['text']}" for o in visible[-10:]) or 'Nenhuma ordem vigente.'
        if s.get('encounter') and not s['encounter']['outcome'] and uid in s['encounter']['members']:
            raise RuleError('Aguarde o fim do encontro para alterar carreira ou treinamento.')
        if cmd == '/ordem':
            if c.get('office') not in ('vice-capitao', 'capitao', 'rei-mago') or not 10 <= len(args) <= 1000:
                raise RuleError('Ordens exigem cargo de comando e texto de 10–1000 caracteres.')
            s.setdefault('orders', []).append(dict(issuer=c['name'], office=c['office'], text=args,
                                                  scope='reino' if c['office'] == 'rei-mago' else c['squad']))
            return 'Ordem registrada para o reino.' if c['office'] == 'rei-mago' else 'Ordem registrada para seu esquadrão.'
        if cmd == '/promover':
            if not c.get('squad') or r['rank'] == len(RANKS)-1:
                raise RuleError('Ingresso em esquadrão necessário ou patente máxima já atingida.')
            index = r['rank'] + 1
            title, level, merits = RANKS[index]
            if c['level'] < level or c.get('merits', 0) < merits or str(index) not in r['proofs']:
                raise RuleError(f'Promoção exige NV{level}, {merits} méritos e prova validada para esta patente.')
            r['rank'] = index
            return f"{c['name']} promovido a {title}!\n" + info(c)
        if cmd == '/aprimorar':
            if c.get('upgrade_credits', 0) < 1:
                raise RuleError('Sem crédito de aprimoramento. Marcos: NV10,20,30,60,99.')
            c['upgrade_credits'] -= 1
            c['spell_bonus'] = c.get('spell_bonus', 0) + 25
            return 'Feitiço inicial aprimorado: +25 dano mágico permanente. Crédito consumido.'
        if len(args) < 40 or 'descoberta' not in r['sagas'] or r.get('arcane'):
            raise RuleError('Após a descoberta validada, descreva um treino arcano de 40 caracteres ou mais.')
        day = datetime.now(ZoneInfo('America/Sao_Paulo')).date().isoformat()
        if day in r['arcane_days']:
            raise RuleError('Treino arcano de hoje já registrado.')
        r['arcane_days'].append(day)
        return f"Treino arcano registrado: {len(r['arcane_days'])}/3 dias necessários. Não concede XP."
    if not admin:
        raise RuleError('Somente administradores podem validar provas ou nomear cargos.')
    parts = [p.strip() for p in args.split('|')]
    if len(parts) != (2 if cmd in ('/validar-prova', '/avaliar-magia') else 3):
        raise RuleError('Use Nome | ID da missão, ou Nome | etapa/cargo | ID da missão. Consulte /ajuda.')
    target, c = find(s, parts[0])
    if s.get('encounter') and not s['encounter']['outcome'] and target in s['encounter']['members']:
        raise RuleError('Aguarde o fim do encontro para avaliar ou nomear esse personagem.')
    r = career(c)
    run_id = parts[-1]
    run = eligible_run(s, target, run_id)
    if cmd == '/validar-prova':
        index = r['rank'] + 1
        if not c.get('squad') or index >= len(RANKS):
            raise RuleError('Esquadrão necessário ou patente máxima atingida.')
        title, level, merits = RANKS[index]
        if c['level'] < level or c.get('merits', 0) < merits or run_id in r['used_runs']:
            raise RuleError(f'Exige NV{level}, {merits} méritos e uma missão ainda não usada em promoção.')
        if run['rewards']['min_level'] < max(1, level // 2):
            raise RuleError('A missão é simples demais para comprovar esta promoção.')
        if str(index) in r['proofs']:
            raise RuleError('Prova desta patente já validada.')
        r['proofs'][str(index)] = run_id
        r['used_runs'].append(run_id)
        return f'Prova validada para {title}. O jogador pode usar /promover.'
    if cmd == '/avaliar-magia':
        stage = r['stage'] - 1
        if stage < 0:
            raise RuleError('Estágio zero já atingido.')
        index = 9 - stage
        if c['level'] < STAGE_LEVELS[index] or sum(c['stats'].values()) < STAGE_STATS[index]:
            raise RuleError(f'Avaliação exige NV{STAGE_LEVELS[index]} e {STAGE_STATS[index]} pontos de atributo somados.')
        if run_id in r['stage_runs'] or run['rewards']['min_level'] < STAGE_LEVELS[index]:
            raise RuleError('Exige missão compatível com o nível da avaliação, ainda não usada para estágio.')
        r['stage'] = stage
        r['stage_runs'].append(run_id)
        return f"{c['name']} reconhecido no estágio {stage}. Classificação não concede bônus automático de dano."
    if cmd == '/validar-saga':
        step = parts[1]
        if step in r['sagas'] or run_id in r['sagas'].values():
            raise RuleError('Etapa ou missão de saga já utilizada.')
        if step == 'descoberta':
            pass
        elif step == 'treinamento':
            if 'descoberta' not in r['sagas'] or len(r['arcane_days']) < 3 or c['stats']['I'] < 2 or c['stats']['P'] < 2:
                raise RuleError('Exige descoberta, três dias de treino arcano e I/P no mínimo 2.')
        elif step == 'prova-arcana':
            if 'treinamento' not in r['sagas'] or run['rewards']['min_level'] < 20:
                raise RuleError('Exige treinamento validado e vitória em missão de nível mínimo 20 ou mais.')
            r['arcane'] = True
        elif step == 'sucessao':
            if c['level'] < 91 or r['rank'] != 16 or c.get('merits', 0) < 1000 or run['rewards']['min_level'] < 90:
                raise RuleError('Sucessão exige NV91, Grande Cavaleiro, 1000 méritos e missão NV90 ou superior.')
        else:
            raise RuleError('Etapas: descoberta, treinamento, prova-arcana, sucessao.')
        r['sagas'][step] = run_id
        return f"Etapa {step} validada para {c['name']}." + (' Despertou Selo Arcano!' if step == 'prova-arcana' else '')
    if cmd == '/nomear':
        post = parts[1]
        sid = c.get('squad')
        requirements = {'vice-capitao': (65, 15, 550), 'capitao': (71, 16, 700), 'rei-mago': (100, 16, 1500)}
        if post not in requirements or not sid:
            raise RuleError('Cargo inválido ou personagem sem esquadrão.')
        order = {'vice-capitao': 1, 'capitao': 2, 'rei-mago': 3}
        if order.get(c.get('office'), 0) >= order[post]:
            raise RuleError('O personagem já ocupa cargo igual ou superior.')
        level, rank, merits = requirements[post]
        if c['level'] < level or r['rank'] < rank or c.get('merits', 0) < merits:
            raise RuleError(f'Cargo exige NV{level}, patente adequada e {merits} méritos.')
        if run['rewards']['min_level'] < (90 if post == 'rei-mago' else 40):
            raise RuleError('Missão apresentada não comprova operação de comando compatível.')
        if post == 'rei-mago':
            leadership = sum(target in x.get('eligible_members', []) and x['rewards']['min_level'] >= 41
                             for x in s.get('quest_runs', {}).values() if x['status'] == 'completed')
            if 'sucessao' not in r['sagas'] or c.get('office') != 'capitao' or leadership < 3:
                raise RuleError('Rei Mago exige saga de sucessão, cargo de capitão e três vitórias estratégicas.')
        offices = s.setdefault('offices', {})
        key = post if post == 'rei-mago' else post + ':' + sid
        if key in offices:
            raise RuleError('Esse cargo já está ocupado. Não é possível substituir o ocupante por este comando.')
        for old, holder in list(offices.items()):
            if holder == target:
                del offices[old]
        offices[key] = target
        c['office'] = post
        return f"{c['name']} nomeado {post}!"
    raise RuleError('Comando de carreira desconhecido.')
