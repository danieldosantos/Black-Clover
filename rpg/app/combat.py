"""Combate v2: iniciativa persistida, distância linear, reação e Av/Desc locais."""
import random
import statistics
from engine import RuleError, magic_damage, physical_damage

AV = {'D': ((0, 0), (1, 3), (2, 7), (2, 6), (3, 5), (3, 4)),
      'I': ((0, 0), (1, 3), (1, 5), (2, 4), (2, 3), (3, 3))}


def alive(e, party, uid):
    c = party[uid]
    return c['hp'] > 0 and c['mana'] > 0 and uid not in e.get('escaped', [])


def resources(stats):
    return {a: dict(left=AV[a][stats[a]][0], ready=0) for a in ('D', 'I')}


def spend(e, token, stat, stats):
    r = e['av'][token][stat]
    if r['left'] <= 0:
        if not r['ready']:
            raise RuleError(f'Sem Av de {stat} neste nível de atributo.')
        raise RuleError(f"Sem Av de {stat}; disponível a partir da rodada {r['ready']}.")
    r['left'] -= 1
    if not r['left']:
        r['ready'] = e['round'] + AV[stat][stats[stat]][1] + 1


def current(e):
    return e['order'][e['cursor']]


def begin(e, party, rng=None):
    if 'order' in e or e['outcome']:
        return ''
    rng = rng or random.SystemRandom()
    tokens = ['p:' + u for u in party] + ['e:' + str(n['id']) for n in e['enemies']]
    stats = {'p:' + u: c['stats'] for u, c in party.items()}
    for n in e['enemies']:
        n['stats'] = {a: max(0, int(statistics.median(c['stats'][a] for c in party.values())) - 1) for a in ('D', 'I')}
        stats['e:' + str(n['id'])] = n['stats']
    rng.shuffle(tokens)  # desempate sorteado uma vez, salvo na ordem.
    tokens.sort(key=lambda t: (-stats[t]['D'], -stats[t]['I']))
    e.update(order=tokens, cursor=0, turn_action=False, turn_moved=False, pending=None,
             positions={t: (0 if t.startswith('p:') else 6) for t in tokens},
             av={t: resources(stats[t]) for t in tokens}, reactions={}, defended=[])
    return advance(e, party, rng)


def enemy_by_token(e, token):
    return next(n for n in e['enemies'] if str(n['id']) == token[2:])


def outcome(e, party):
    if all(n['hp'] <= 0 for n in e['enemies']):
        e['outcome'] = 'vitória'
    elif not any(alive(e, party, u) for u in party):
        e['outcome'] = 'retirada ou derrota; resgate narrativo, sem morte automática'
    return bool(e['outcome'])


def step(e):
    e['cursor'] += 1
    if e['cursor'] == len(e['order']):
        e['cursor'] = 0
        e['round'] += 1
        for token, stats in e['av'].items():
            for a, r in stats.items():
                if r['ready'] and e['round'] >= r['ready']:
                    # limite de usos permanece o mesmo do início do encontro.
                    r['left'] = e['av_limits'][token][a]
                    r['ready'] = 0


def damage(e, party, pending, reduction=0):
    uid = pending['target']
    c = party[uid]
    effective = max(0, pending['raw'] - c['stats']['V'] * 100 - reduction)
    if uid in e['defended']:
        effective //= 2
    c['hp'] = max(0, c['hp'] - effective)
    return f"{c['name']} recebe {effective} dano (Vigor/barreira aplicados)."


def advance(e, party, rng=None):
    rng = rng or random.SystemRandom()
    if 'av_limits' not in e:
        e['av_limits'] = {t: {a: r['left'] for a, r in rs.items()} for t, rs in e['av'].items()}
    lines = []
    while not outcome(e, party):
        token = current(e)
        if token.startswith('p:'):
            uid = token[2:]
            if not alive(e, party, uid):
                step(e)
                continue
            e['turn_action'], e['turn_moved'] = False, False
            if uid in e['defended']:
                e['defended'].remove(uid)
            lines.append('Turno de ' + party[uid]['name'] + '.')
            break
        enemy = enemy_by_token(e, token)
        if enemy['hp'] <= 0:
            step(e)
            continue
        if enemy.get('sealed', False):
            enemy['sealed'] = False
            lines.append(f"{enemy['name']} perde o turno sob o Selo Arcano.")
            step(e)
            continue
        targets = [u for u in party if alive(e, party, u)]
        nearest = min(abs(e['positions'][token] - e['positions']['p:' + u]) for u in targets)
        uid = rng.choice([u for u in targets if abs(e['positions'][token] - e['positions']['p:' + u]) == nearest])
        destination = e['positions']['p:' + uid]
        old = e['positions'][token]
        # NPCs também têm movimento limitado; aproximam-se até alcance de contato.
        stride = min(max(0, abs(old - destination) - 2), 6 + 2 * enemy['stats']['D'])
        e['positions'][token] += stride if destination > old else -stride
        distance = abs(e['positions'][token] - destination)
        if distance > 20:
            lines.append(f"{enemy['name']} avança {stride} m, mas ainda está fora de alcance.")
            step(e)
            continue
        stat = 'I' if distance > 2 or enemy['stats']['I'] > enemy['stats']['D'] else 'D'
        suppressed = enemy.pop('av_suppressed', False)
        boosted = e['av'][token][stat]['left'] > 0 and not suppressed
        if boosted:
            spend(e, token, stat, enemy['stats'])
        p = dict(enemy=enemy['id'], target=uid, raw=enemy['damage'], speed=enemy['stats'][stat],
                 boosted=boosted, kind='físico' if stat == 'D' else 'mágico')
        c = party[uid]
        can_react = e['reactions'].get(uid) != e['round'] and (
            e['av']['p:' + uid]['D']['left'] > 0 or
            (e['av']['p:' + uid]['I']['left'] > 0 and c['mana'] >= 100))
        lines.append(f"{enemy['name']} ameaça {c['name']} com ataque {p['kind']}: dano bruto {p['raw']}, velocidade {p['speed']}, Av {'sim' if boosted else 'não'}.")
        if can_react:
            e['pending'] = p
            lines.append('Dano ainda não aplicado. O alvo deve usar /reagir esquiva, /reagir barreira ou /reagir aceitar.')
            break
        lines.append(damage(e, party, p))
        step(e)
    return '\n'.join(lines) + ('\n' if lines else '')


def own_turn(e, party, uid):
    if e['outcome'] or not alive(e, party, uid):
        raise RuleError('Você não pode agir neste encontro.')
    if e['pending']:
        raise RuleError('Há um ataque aguardando reação do alvo. Consulte /status.')
    if current(e) != 'p:' + uid:
        raise RuleError('Ainda não é seu turno. Consulte /status.')


def action(e, party, uid, action, target, scene='', rng=None):
    own_turn(e, party, uid)
    if e['turn_action']:
        raise RuleError('Sua ação principal já foi usada. Você pode mover e usar /fim.')
    c, token = party[uid], 'p:' + uid
    if action == 'arcana':
        if not c.get('career', {}).get('arcane'):
            raise RuleError('Você ainda não despertou a técnica arcana.')
        enemy = next((n for n in e['enemies'] if n['id'] == target and n['hp'] > 0), None)
        if not enemy or abs(e['positions'][token] - e['positions']['e:' + str(target)]) > 10:
            raise RuleError('Selo Arcano exige alvo vivo a até 10 m.')
        if c['mana'] < 250 or e.get('arcane_ready', {}).get(uid, 0) > e['round']:
            raise RuleError('Selo exige 250 mana e recarga de quatro rodadas.')
        if enemy.get('seal_immune_until', 0) > e['round']:
            raise RuleError('O alvo está resistente a novo selo por quatro rodadas.')
        c['mana'] -= 250
        e.setdefault('arcane_ready', {})[uid] = e['round'] + 4
        enemy['sealed'] = True
        enemy['seal_immune_until'] = e['round'] + 4
        e['turn_action'] = True
        e['actions'][uid] = dict(action=action, scene=scene[:1500])
        result = f"{c['name']} aplica Selo de {c['element']}: alvo perde seu próximo turno. Custo 250 mana."
        if not alive(e, party, uid) and not outcome(e, party):
            step(e)
            result += '\n' + advance(e, party, rng)
        return result + '\n' + board(e, party)
    if action not in ('magia', 'atacar', 'magia-av', 'atacar-av', 'defender', 'fugir'):
        raise RuleError('Ações: atacar, magia, atacar-av, magia-av, defender, fugir.')
    boost = action in ('magia-av', 'atacar-av')
    basic = action.removesuffix('-av')
    if basic not in ('magia', 'atacar', 'defender', 'fugir'):
        raise RuleError('Ações: atacar, magia, atacar-av, magia-av, defender, fugir.')
    if basic in ('magia', 'atacar'):
        enemy = next((n for n in e['enemies'] if n['id'] == target and n['hp'] > 0), None)
        if not enemy:
            raise RuleError('Escolha um alvo vivo em /status.')
        distance = abs(e['positions'][token] - e['positions']['e:' + str(target)])
        reach = 20 if basic == 'magia' else 2
        if distance > reach:
            raise RuleError(f'Alvo a {distance} m; alcance {reach} m. Use /mover antes do ataque.')
        if basic == 'magia' and c['mana'] < 100:
            raise RuleError('Mana insuficiente.')
        if boost:
            spend(e, token, 'I' if basic == 'magia' else 'D', c['stats'])
        if basic == 'magia':
            c['mana'] -= 100
        amount = magic_damage(c) if basic == 'magia' else physical_damage(c)
        # Av causa pressão adicional explícita; não acrescenta dano nem alcance.
        enemy['hp'] = max(0, enemy['hp'] - amount)
        result = f"{c['name']} causa {amount} ao alvo {target}." + (' Ataque acelerado: inibe Av do alvo até seu próximo turno.' if boost else '')
        if boost:
            enemy['av_suppressed'] = True
    elif basic == 'defender':
        e['defended'].append(uid)
        result = f"{c['name']} se protege: metade do dano até o início do próximo turno."
    else:
        e.setdefault('escaped', []).append(uid)
        result = f"{c['name']} recua em segurança e deixa o encontro."
    e['turn_action'] = True
    e['actions'][uid] = dict(action=action, scene=scene[:1500])
    if not outcome(e, party) and (basic == 'fugir' or not alive(e, party, uid)):
        step(e)
        result += '\n' + advance(e, party, rng)
    return result + '\n' + board(e, party)


def move(e, party, uid, destination):
    own_turn(e, party, uid)
    if e['turn_moved']:
        raise RuleError('Você já usou o movimento deste turno.')
    token = 'p:' + uid
    limit = 6 + 2 * party[uid]['stats']['D']
    if not -30 <= destination <= 30 or abs(destination - e['positions'][token]) > limit:
        raise RuleError(f'Movimento máximo {limit} m, dentro da área de -30 a 30 m.')
    e['positions'][token] = destination
    e['turn_moved'] = True
    return f"{party[uid]['name']} se move para a posição {destination} m.\n" + board(e, party)


def end_turn(e, party, uid, rng=None):
    own_turn(e, party, uid)
    step(e)
    return advance(e, party, rng) + board(e, party)


def react(e, party, uid, kind, rng=None):
    p = e['pending']
    if e['outcome'] or not p or p['target'] != uid:
        raise RuleError('Não há ataque aguardando sua reação.')
    if kind not in ('esquiva', 'barreira', 'aceitar'):
        raise RuleError('Use /reagir esquiva, barreira ou aceitar.')
    c, token = party[uid], 'p:' + uid
    required = max(0, p['speed'] - (0 if p['boosted'] else 1))
    if kind != 'aceitar':
        if e['reactions'].get(uid) == e['round']:
            raise RuleError('Sua reação desta rodada já foi usada.')
        stat = 'D' if kind == 'esquiva' else 'I'
        if c['stats'][stat] < required:
            raise RuleError(f'Reação insuficiente: requer {stat} {required}. Use outra defesa ou /reagir aceitar.')
        if kind == 'barreira' and c['mana'] < 100:
            raise RuleError('Mana insuficiente para barreira.')
        spend(e, token, stat, c['stats'])
        e['reactions'][uid] = e['round']
    if kind == 'esquiva':
        result = c['name'] + ' esquiva: nenhum dano.'
    elif kind == 'barreira':
        c['mana'] -= 100
        result = damage(e, party, p, 100 + 100 * c['stats']['P']) + ' Barreira: custo 100 mana.'
    else:
        result = damage(e, party, p)
    e['pending'] = None
    step(e)
    return result + '\n' + advance(e, party, rng) + board(e, party)


def board(e, party):
    if e['outcome']:
        return 'Encontro encerrado: ' + e['outcome']
    def name(token):
        return party[token[2:]]['name'] if token.startswith('p:') else enemy_by_token(e, token)['name']
    rows = [f"Rodada {e['round']} | {e['difficulty']}", 'Iniciativa: ' + ' → '.join(name(t) for t in e['order'])]
    for n in e['enemies']:
        if n['hp'] > 0:
            rows.append(f"Alvo {n['id']}: {n['name']} — HP {n['hp']}/{n['max_hp']}, posição {e['positions']['e:' + str(n['id'])]} m")
    for uid, c in party.items():
        rs = e['av']['p:' + uid]
        rows.append(f"{c['name']}: HP {c['hp']}/{c['max_hp']}, Mana {c['mana']}/{c['max_mana']}, posição {e['positions']['p:' + uid]} m; "
                    + ' | '.join(f"Av {a}: {r['left']} (retorno R{r['ready']})" if r['ready'] else f"Av {a}: {r['left']}" for a, r in rs.items()))
    if e['pending']:
        rows.append('Aguardando reação de ' + party[e['pending']['target']]['name'] + ': /reagir esquiva|barreira|aceitar')
    else:
        rows.append(f"Vez de {name(current(e))}. Ação: {'usada' if e['turn_action'] else 'livre'}; movimento: {'usado' if e['turn_moved'] else 'livre'}. Use /fim para encerrar.")
    return '\n'.join(rows)
