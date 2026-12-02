"""Esquadrões canônicos; regras de mérito e contratos são adaptações locais."""
import uuid
from datetime import datetime
from zoneinfo import ZoneInfo
from collections import Counter
from engine import RuleError, encounter

SQUADS = (
    ('touros-negros', 'Touro Negro'), ('alvorecer-dourado', 'Amanhecer Dourado'),
    ('aguias-de-prata', 'Águia Prateada'), ('leoes-carmesins', 'Leões Carmesins'),
    ('rosa-azul', 'Rosa Azul'), ('louva-a-deus-verdes', 'Louva-a-Deus'),
    ('pavoes-corais', 'Pavão Coral'), ('orcas-purpuras', 'Orca Púrpura'),
    ('cervos-cianos', 'Cervo Ciano'),
)

# id, título, nível mínimo individual, grupo mínimo, dificuldade, fama, méritos, estrelas, objetivo
QUESTS = (
    ('Q01', 'Patrulha de Hage', 1, 1, 'normal', 10, 2, 0, 'Derrote as feras que bloqueiam a estrada de Hage.'),
    ('Q02', 'Suprimentos da fronteira', 1, 1, 'normal', 12, 2, 0, 'Neutralize os saqueadores que impedem a entrega de provisões.'),
    ('Q03', 'Colheita ameaçada', 1, 1, 'normal', 10, 2, 0, 'Dissipe os construtos hostis que ocupam os campos.'),
    ('Q04', 'Passagem do desfiladeiro', 2, 2, 'normal', 20, 4, 0, 'Derrote os bandidos que cobram um pedágio ilegal.'),
    ('Q05', 'Arquivo selado', 2, 1, 'normal', 18, 3, 0, 'Desative os guardiões arcanos do arquivo abandonado.'),
    ('Q06', 'Defesa de Kikka', 2, 2, 'dificil', 30, 6, 1, 'Repila o destacamento invasor que ameaça Kikka.'),
    ('Q07', 'Feras da nascente', 3, 2, 'normal', 25, 5, 0, 'Derrote as feras de mana que impedem o acesso à nascente.'),
    ('Q08', 'Ruptura da barreira', 3, 2, 'dificil', 40, 8, 1, 'Destrua os sentinelas responsáveis pela barreira hostil.'),
    ('Q09', 'Comboio real', 3, 3, 'dificil', 45, 9, 1, 'Derrote os assaltantes mágicos antes de liberar a rota real.'),
    ('Q10', 'Fortaleza clandestina', 4, 3, 'dificil', 55, 11, 1, 'Neutralize os magos da fortaleza clandestina.'),
    ('Q11', 'Cerco à torre', 5, 3, 'dificil', 70, 14, 2, 'Derrote a guarnição arcana que tomou a torre de vigia.'),
    ('Q12', 'Proteção de Clover', 5, 4, 'dificil', 90, 18, 2, 'Elimine os construtos do ataque coordenado à fronteira.'),
)

QUESTS += tuple((f'Q{i+13:02}', title, level, 2 if level < 40 else 3,
                 'dificil', level * 3, level * 2, 2 if level < 50 else 3 if level < 90 else 5,
                 f'Derrote a força hostil responsável por {title.lower()}.')
                for i, (level, title) in enumerate(zip((10, 20, 30, 40, 50, 60, 70, 80, 90, 100),
                    ('Incursão na fronteira', 'Ameaça dos selos', 'Defesa das províncias', 'Proteção dos arquivos reais',
                     'Cerco regional', 'Defesa da capital', 'Conspiração dos generais', 'Crise dos reinos',
                     'Prova de sucessão', 'Última defesa de Clover'))))

DAILY_TITLES = (
    'Patrulha da Fronteira', 'Escolta de Suprimentos', 'Ninho de Feras', 'Estrada Bloqueada',
    'Ruínas do Selo', 'Caçada ao Saqueador', 'Guarda da Ponte', 'Mina Contaminada',
    'Torre Abandonada', 'Confronto na Floresta', 'Círculo de Pedras', 'Ataque ao Comboio',
    'Defesa do Vilarejo', 'Cripta dos Ecos', 'Fenda de Mana', 'Cerco à Fortaleza',
    'Incursão ao Submundo', 'Guardiões do Abismo', 'Tempestade Arcana', 'Portão do Limiar',
    'Última Patrulha',
)
REPEATABLE = tuple((f'R{i:02}', title, level, 1 if level < 40 else 2,
                    'normal' if level < 20 else 'dificil', 10 + level, 2 + level // 2, 0,
                    f'Neutralize a força hostil de nível {level} na região designada.')
                   for i, (level, title) in enumerate(zip((1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100), DAILY_TITLES), 1))
QUESTS += REPEATABLE


def catalog():
    result = {q[0]: dict(zip(('id', 'title', 'min_level', 'min_party', 'difficulty', 'fame', 'merits', 'stars', 'objective'), q)) for q in QUESTS}
    for q in result.values():
        q['repeatable'] = q['id'].startswith('R')
        q['mission_xp'] = max(1, q['min_level'] // 2)
        q['min_rank'] = 16 if q['min_level'] >= 75 else 11 if q['min_level'] >= 50 else 6 if q['min_level'] >= 30 else 1 if q['min_level'] >= 10 else 0
    return result


def daily(state):
    day = datetime.now(ZoneInfo('America/Sao_Paulo')).date().isoformat()
    if state.get('daily_contracts', {}).get('day') != day:
        state['daily_contracts'] = dict(day=day, players={}, squads={})
    return state['daily_contracts']


def ensure(state):
    squads = state.setdefault('squads', {})
    for sid, name in SQUADS:
        squads.setdefault(sid, dict(name=name, fame=0, merits=0, stars=0, completed=[]))
    state.setdefault('quest_runs', {})


def split_points(total, counts):
    """Maiores restos: soma exata, empate estável pelo ID do esquadrão."""
    size = sum(counts.values())
    shares = {sid: total * count // size for sid, count in counts.items()}
    remaining = total - sum(shares.values())
    order = sorted(counts, key=lambda sid: (-(total * counts[sid] % size), sid))
    for sid in order[:remaining]:
        shares[sid] += 1
    return shares


def participation(run):
    # Contratos anteriores à atualização conservam integralmente seus valores.
    if 'squads' in run:
        return run['squads']
    q = run['rewards']
    return {run['squad_id']: dict(members=run['members'], fame=q['fame'], merits=q['merits'], stars=q['stars'])}


def preview(state):
    e = state.get('encounter')
    if not e or not e.get('quest_run'):
        return ''
    run = state['quest_runs'][e['quest_run']]
    lines = ['\nDivisão registrada no início do contrato:']
    for sid, share in participation(run).items():
        lines.append(f"{state['squads'][sid]['name']} ({len(share['members'])} jogadores): "
                     f"{share['fame']} fama, {share['merits']} méritos coletivos, {share['stars']} estrelas.")
    lines.append('Para receber, pelo menos um representante do esquadrão deve permanecer até a vitória. Cotas de esquadrões que fugirem integralmente não são redistribuídas.')
    return '\n'.join(lines)


def start(state, quest_id, version=2):
    ensure(state)
    q = catalog().get(quest_id.upper())
    if not q:
        raise RuleError('Missão desconhecida. Consulte /quests.')
    e = state['encounter']
    if e and not e['outcome']:
        raise RuleError('Já existe um encontro ativo.')
    members = list(state['lobby'])
    if not q['min_party'] <= len(members) <= 8:
        raise RuleError(f"Esta missão exige {q['min_party']}–8 jogadores na formação.")
    chars = [state['chars'][u] for u in members]
    squads = {c.get('squad') for c in chars}
    if any(sid not in state['squads'] for sid in squads):
        raise RuleError('Todos os participantes precisam pertencer a um esquadrão aprovado.')
    if any(c['level'] < q['min_level'] for c in chars):
        raise RuleError(f"Todos precisam estar no nível {q['min_level']} ou superior.")
    if any(c.get('career', {}).get('rank', 0) < q['min_rank'] for c in chars):
        raise RuleError('A operação exige patente superior. Consulte /carreira e /quest.')
    if q['repeatable']:
        log = daily(state)
        if any(log['players'].get(u, 0) >= 2 for u in members):
            raise RuleError('Limite de duas operações diárias recompensadas por jogador.')
        if any(q['id'] in log['squads'].get(sid, []) for sid in squads):
            raise RuleError('Um dos esquadrões já recebeu este contrato diário hoje.')
    elif any(q['id'] in state['squads'][sid]['completed'] for sid in squads):
        raise RuleError('Um dos esquadrões já concluiu esse contrato. Escolha outra missão.')
    counts = Counter(c['squad'] for c in chars)
    fame, merits = split_points(q['fame'], counts), split_points(q['merits'], counts)
    shares = {sid: dict(members=[u for u in members if state['chars'][u]['squad'] == sid],
                        fame=fame[sid], merits=merits[sid], stars=q['stars']) for sid in sorted(squads)}
    e = encounter(chars, q['difficulty'], e.get('setting') if e else None, version=version)
    foes = ('Fera da estrada', 'Saqueador', 'Construto dos campos', 'Bandido do desfiladeiro',
            'Guardião arcano', 'Mago invasor', 'Fera de mana', 'Sentinela da barreira',
            'Assaltante mágico', 'Mago clandestino', 'Guardião da torre', 'Construto invasor')
    for i, enemy in enumerate(e['enemies'], 1):
        index = int(q['id'][1:]) - 1
        enemy['name'] = f"{foes[index] if not q['repeatable'] and index < len(foes) else 'Mago hostil regional'} {i}"
    run = uuid.uuid4().hex
    # Recompensas e afiliação são congeladas na aceitação, não escolhidas pela IA.
    e.update(members=members, quest_run=run, setting=q['title'], objective=q['objective'])
    state['quest_runs'][run] = dict(id=run, quest_id=q['id'], squad_id=sorted(squads)[0], squads=shares, members=members,
                                    status='active', rewards=q, awarded=False)
    state['encounter'] = e
    state['lobby'] = []
    return e


def finish(state):
    e = state.get('encounter')
    if not e or not e.get('quest_run') or not e['outcome']:
        return ''
    run = state['quest_runs'][e['quest_run']]
    if run['status'] != 'active':
        return ''
    if e['outcome'] != 'vitória':
        run['status'] = 'failed'
        return '\nContrato encerrado sem fama, méritos ou estrelas.'
    run['status'] = 'completed'
    run['awarded'] = True
    run['eligible_members'] = [u for u in run['members'] if u not in e.get('escaped', [])]
    q = run['rewards']
    lines = [f"\nContrato {q['id']} concluído!"]
    run['awards'] = {}
    escaped = set(e.get('escaped', []))
    for sid, share in participation(run).items():
        squad = state['squads'][sid]
        if not any(uid not in escaped for uid in share['members']):
            lines.append(f"{squad['name']}: sem reconhecimento; todos os representantes fugiram.")
            continue
        squad['fame'] += share['fame']
        squad['merits'] += share['merits']
        squad['stars'] += share['stars']
        if q.get('repeatable'):
            daily(state)['squads'].setdefault(sid, []).append(q['id'])
        else:
            squad['completed'].append(q['id'])
        run['awards'][sid] = {k: share[k] for k in ('fame', 'merits', 'stars')}
        lines.append(f"{squad['name']}: +{share['fame']} fama, +{share['merits']} méritos coletivos, +{share['stars']} estrelas.")
    for uid in run['members']:
        if uid not in e.get('escaped', []):
            char = state['chars'][uid]
            char['merits'] = char.get('merits', 0) + q['merits']
            if q.get('repeatable'):
                log = daily(state)
                log['players'][uid] = log['players'].get(uid, 0) + 1
    lines.append(f"Cada participante que não fugiu recebe +{q['merits']} méritos pessoais.")
    return '\n'.join(lines)


def handle(state, uid, group, sheets_group, admin, cmd, args):
    ensure(state)
    chars, squads = state['chars'], state['squads']
    if cmd == '/esquadroes':
        return '\n'.join(f'{sid} — {name}' for sid, name in SQUADS)
    if cmd == '/ranking':
        ordered = sorted(squads.values(), key=lambda s: (-s['stars'], -s['fame'], -s['merits'], s['name']))
        return '\n'.join(f"{i}. {s['name']}: {s['stars']} estrelas | {s['fame']} fama | {s['merits']} méritos" for i, s in enumerate(ordered, 1))
    if cmd in ('/quests', '/quest'):
        from progression import RANKS
        quests = catalog()
        if cmd == '/quest':
            q = quests.get(args.upper())
            if not q:
                raise RuleError('Use /quest Q01. Consulte /quests.')
            return (f"{q['id']} — {q['title']}\n{q['objective']}\nNível mínimo de cada personagem: {q['min_level']}; "
                    f"grupo: {q['min_party']}–8; {q['difficulty']}.\nRecompensa coletiva: {q['fame']} fama, "
                    f"{q['merits']} méritos, {q['stars']} estrelas. Méritos pessoais: {q['merits']}.\n"
                    f"XP de missão: {q['mission_xp']}; patente mínima: {RANKS[q['min_rank']][0]}. "
                    + ('Contrato diário: duas operações premiadas por jogador/dia; sem estrelas. ' if q['repeatable'] else '') +
                    'Equipes podem reunir esquadrões diferentes. Fama e méritos coletivos são divididos por número de representantes no início; estrelas são integrais por esquadrão elegível. '
                    'Conclusão: vitória contra os inimigos do contrato. Uma conclusão premiada por esquadrão.')
        sid = chars.get(uid, {}).get('squad')
        completed = squads.get(sid, {}).get('completed', [])
        return '\n'.join(f"{q['id']} {q['title']} | NV{q['min_level']} | {q['min_party']}–8 | "
                         f"{q['difficulty']} | {q['fame']} fama/{q['merits']} méritos/{q['stars']} estrelas"
                         + (' [diária]' if q['repeatable'] else ' [concluída pelo seu esquadrão]' if q['id'] in completed else '')
                         for q in quests.values() if q['repeatable'] == (args.lower() == 'diarias'))
    if group != sheets_group:
        raise RuleError('Solicitações e aprovações de esquadrão são feitas no grupo de fichas.')
    if cmd == '/esquadrao':
        if uid not in chars:
            raise RuleError('Crie sua ficha primeiro.')
        c = chars[uid]
        if not args:
            sid = c.get('squad')
            return f"Esquadrão: {squads[sid]['name'] if sid else 'sem vínculo'}. Méritos pessoais: {c.get('merits', 0)}. Solicitação: {c.get('squad_request', 'nenhuma')}."
        if c.get('squad'):
            raise RuleError('Você já pertence a um esquadrão. Transferências ainda não estão disponíveis.')
        if args not in squads:
            raise RuleError('Use o identificador mostrado em /esquadroes.')
        c['squad_request'] = args
        return f"Solicitação para {squads[args]['name']} registrada. Aguarde aprovação do administrador."
    if cmd == '/aprovar-esquadrao':
        if not admin:
            raise RuleError('Somente administradores podem aprovar o ingresso.')
        matches = [c for c in chars.values() if c['name'].casefold() == args.casefold()]
        if len(matches) != 1:
            raise RuleError('Informe o nome exato e único do personagem; nomes ambíguos não são aprovados.')
        c = matches[0]
        if c.get('squad') or c.get('squad_request') not in squads:
            raise RuleError('Não há solicitação pendente válida para este personagem.')
        c['squad'] = c.pop('squad_request')
        return f"{c['name']} ingressou em {squads[c['squad']]['name']}!"
    raise RuleError('Comando de esquadrão desconhecido.')
