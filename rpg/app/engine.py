"""Regras da campanha; nenhuma decisão mecânica é delegada ao modelo."""
import math
import random
import statistics
from datetime import datetime
from zoneinfo import ZoneInfo

ATTRS = ('F', 'D', 'V', 'P', 'I', 'M')
ELEMENTS = ('Fogo', 'Água', 'Vento', 'Terra', 'Gelo', 'Raio', 'Vidro', 'Plantas', 'Névoa', 'Areia')
XP = (3, 5, 10, 15, 25)
SCENARIOS = (
    ('Ruína esquecida', 'Desativem os guardiões para recuperar uma bússola mágica.', 'Guardião de argila'),
    ('Estrada de Clover', 'Protejam a carroça e abram passagem pelo bloqueio.', 'Saqueador com grimório'),
    ('Bosque de mana', 'Contenham as criaturas e recuperem o selo da nascente.', 'Fera de raízes'),
    ('Torre abandonada', 'Interrompam a defesa arcana antes de alcançar o arquivo.', 'Sentinela de mana'),
)


class RuleError(ValueError):
    pass


def create(name, element, attrs):
    attrs = [a.upper() for a in attrs]
    if not 2 <= len(name) <= 60 or element not in ELEMENTS:
        raise RuleError('Nome: 2–60 caracteres. Escolha um dos elementos oferecidos.')
    if len(set(attrs)) != 3 or any(a not in ATTRS for a in attrs):
        raise RuleError('Escolha três atributos diferentes entre F D V P I M.')
    stats = {a: int(a in attrs) for a in ATTRS}
    # Nível 1 por instrução do usuário. Bônus NV1 +50 dano / +100 mana.
    return dict(name=name, level=1, element=element, stats=stats,
                xp={a: 0 for a in ATTRS}, hp=750, max_hp=750,
                mana=850 + stats['M'] * 100, max_mana=850 + stats['M'] * 100,
                training={}, history='', missions=0, mission_xp=0, level_damage=50, coins=0, inventory={}, growth_version=2)


def sheet(c):
    rows = [f"[NV {c['level']:02}] — {c['name']} | XP de missão {c.get('mission_xp', 0)}/{c['level'] * 3}", f"Grimório: 3 trevos | {c['element']}",
            f"HP {c['hp']}/{c['max_hp']} | Mana {c['mana']}/{c['max_mana']}"]
    for a in ATTRS:
        n = c['stats'][a]
        rows.append(f"{a} [{n:02}] ({c['xp'][a]}/{XP[n] if n < 5 else 'máximo desta versão'})")
    rows += ['Feitiço inicial: Projétil de ' + c['element'],
             f"Dano {magic_damage(c)} | Custo 100 mana",
             'Habilidade básica: manipulação cosmética do elemento, sem dano ou vantagem em combate.']
    if c['history']:
        rows.append('História: ' + c['history'])
    from quests import SQUADS
    rows.append('Esquadrão: ' + dict(SQUADS).get(c.get('squad'), 'sem vínculo'))
    rows.append(f"Méritos pessoais: {c.get('merits', 0)}")
    from progression import info
    rows.append(info(c))
    return '\n'.join(rows)


def magic_damage(c):
    return 150 + c['stats']['P'] * 100 + c.get('level_damage', 50) + c.get('spell_bonus', 0)


def physical_damage(c):
    return 100 + c['stats']['F'] * 100 + c.get('level_damage', 50)


def reward(c, difficulty='normal', mission_xp=1):
    from progression import MILESTONES, UPGRADES, ensure_growth
    ensure_growth(c)
    rank = c.get('career', {}).get('rank', 0)
    multiplier = 2 if rank >= 16 else 1.5 if rank >= 11 else 1.25 if rank >= 6 else 1.1 if rank >= 1 else 1
    coins = int((50 if difficulty == 'dificil' else 25) * multiplier)
    c['coins'] = c.get('coins', 0) + coins
    bag = c.setdefault('inventory', {})
    bag['Cristal de mana'] = bag.get('Cristal de mana', 0) + 1
    loot = f"{c['name']}: +{coins} moedas e +1 Cristal de mana (sem efeito mecânico nesta versão).\n"
    c['missions'] += 1
    if c['level'] >= 100:
        return loot + 'Nível máximo: 100. A patente e o cargo ainda exigem reconhecimento próprio.'
    c['mission_xp'] = c.get('mission_xp', 0) + mission_xp
    while c['level'] < 100 and c['mission_xp'] >= c['level'] * 3:
        c['mission_xp'] -= c['level'] * 3
        c['level'] += 1
        c['max_hp'] += 25
        if c['hp'] > 0:
            c['hp'] += 25
        damage, mana = MILESTONES.get(c['level'], (0, 0))
        c['level_damage'] = c.get('level_damage', 50) + damage
        c['max_mana'] += mana
        if c['mana'] > 0:
            c['mana'] += mana
        if c['level'] in UPGRADES:
            c['upgrade_credits'] = c.get('upgrade_credits', 0) + 1
        loot += f"{c['name']} avançou ao nível {c['level']}!\n"
    if c['level'] == 100:
        c['mission_xp'] = 0
    return loot + f"XP de missão: +{mission_xp}; saldo {c['mission_xp']}/{c['level'] * 3}."


def train(c, attr, scene, now=None):
    attr = attr.upper()
    if attr not in ATTRS or len(scene.strip()) < 40:
        raise RuleError('Use /treinar F descrição do treino com pelo menos 40 caracteres.')
    if c['stats'][attr] >= 5:
        raise RuleError('Atributo no limite implementado. Habilidades especiais exigem regra aprovada.')
    day = (now or datetime.now(ZoneInfo('America/Sao_Paulo'))).date().isoformat()
    used = c['training'].get(day, 0)
    if used >= 2:
        raise RuleError('Você já realizou os dois treinos de hoje (horário de São Paulo).')
    c['training'] = {day: used + 1}
    c['xp'][attr] += 1
    if c['xp'][attr] >= XP[c['stats'][attr]]:
        c['xp'][attr] -= XP[c['stats'][attr]]
        c['stats'][attr] += 1
        if attr == 'M':
            c['max_mana'] += 100
            c['mana'] += 100
    return sheet(c)


def encounter(chars, difficulty, previous=None, version=2):
    """Planejamento determinístico: 4–6 rodadas e pressão limitada por ação."""
    if difficulty not in ('normal', 'dificil'):
        raise RuleError('Dificuldade: normal ou dificil.')
    if not chars or len(chars) > 8:
        raise RuleError('Encontros aceitam de 1 a 8 personagens.')
    if any(c['hp'] <= c['max_hp'] * .35 or c['mana'] <= 0 for c in chars):
        raise RuleError('Grupo debilitado: recupere-se antes de iniciar uma nova missão.')
    rounds = 4 if difficulty == 'normal' else 6
    # Combate sem dados: consistência com as fontes narrativas e danos visíveis.
    dpr = sum(max(physical_damage(c), magic_damage(c)) for c in chars)
    count = len(chars)
    total_hp = sum(c['hp'] for c in chars)
    pressure = .10 if difficulty == 'normal' else .13
    # Um inimigo por jogador limita a economia de ações, inclusive no solo.
    hit = math.ceil(total_hp * pressure / count) + int(statistics.median(c['stats']['V'] * 100 for c in chars))
    choices = [s for s in SCENARIOS if s[0] != previous]
    setting, objective, creature = random.SystemRandom().choice(choices)
    enemies = [dict(id=i+1, name=f'{creature} {i+1}',
                    hp=math.ceil(dpr * rounds / count),
                    damage=hit, max_hp=math.ceil(dpr * rounds / count)) for i in range(count)]
    return dict(combat_version=version, phase='combat', round=1, difficulty=difficulty, enemies=enemies, setting=setting, objective=objective,
                actions={}, defended=[], outcome=None,
                plan=dict(target_rounds=rounds, party_dpr=dpr, enemy_actions=count,
                          pressure=pressure, origin='adaptação local v1; estimativa, não garantia'))


def legacy_board(e, party):
    if e['outcome']:
        return 'Encontro encerrado: ' + e['outcome']
    rows = [f"Rodada {e['round']} | {e['difficulty']}"]
    rows += [f"Alvo {n['id']}: {n['name']} — HP {n['hp']}/{n['max_hp']}" for n in e['enemies'] if n['hp'] > 0]
    rows += [f"{c['name']}: HP {c['hp']}/{c['max_hp']}, Mana {c['mana']}/{c['max_mana']}" for c in party.values()]
    rows += ['Aguardando: ' + ', '.join(c['name'] for uid, c in party.items() if c['hp'] > 0 and c['mana'] > 0 and uid not in e['actions'] and uid not in e.get('escaped', []))]
    return '\n'.join(rows)


def legacy_act(e, party, uid, action, target, scene='', rng=None):
    if e['outcome'] or uid not in party or party[uid]['hp'] <= 0:
        raise RuleError('Você não pode agir neste encontro.')
    if uid in e['actions']:
        raise RuleError('Sua ação já foi registrada nesta rodada.')
    if action not in ('atacar', 'magia', 'defender', 'fugir'):
        raise RuleError('Ações: atacar, magia, defender, fugir.')
    c = party[uid]
    if action in ('atacar', 'magia'):
        enemy = next((n for n in e['enemies'] if n['id'] == target and n['hp'] > 0), None)
        if not enemy:
            raise RuleError('Escolha o número de um alvo vivo em /status.')
        if action == 'magia':
            if c['mana'] < 100:
                raise RuleError('Mana insuficiente. Ataque físico, defenda ou fuja.')
            c['mana'] -= 100
        damage = magic_damage(c) if action == 'magia' else physical_damage(c)
        enemy['hp'] = max(0, enemy['hp'] - damage)
        result = f"{c['name']} causa {damage} ao alvo {target}."
        if c['mana'] == 0:
            result += ' Mana esgotada: personagem inconsciente até o fim do encontro.'
    elif action == 'defender':
        e['defended'].append(uid)
        result = f"{c['name']} se protege: metade do dano recebido nesta rodada."
    else:
        result = f"{c['name']} recua em segurança e deixa o encontro."
        # Sai da lista ativa, mas a ficha é mantida pelo chamador.
        e.setdefault('escaped', []).append(uid)
    e['actions'][uid] = dict(action=action, scene=scene[:1500])
    if all(n['hp'] == 0 for n in e['enemies']):
        e['outcome'] = 'vitória'
    active = lambda: {u: p for u, p in party.items() if p['hp'] > 0 and p['mana'] > 0 and u not in e.get('escaped', [])}
    if not active() and not e['outcome']:
        e['outcome'] = 'retirada ou derrota; resgate narrativo, sem morte automática'
    if not e['outcome'] and all(u in e['actions'] for u in active()):
        choose = (rng or random.SystemRandom()).choice
        for enemy in e['enemies']:
            if enemy['hp'] <= 0 or not active():
                continue
            target_uid = choose(list(active()))
            defender = party[target_uid]
            damage = max(0, enemy['damage'] - defender['stats']['V'] * 100)
            if target_uid in e['defended']:
                damage //= 2
            defender['hp'] = max(0, defender['hp'] - damage)
            result += f"\n{enemy['name']} atinge {defender['name']}: {damage} dano."
        e['round'] += 1
        e['actions'] = {}
        e['defended'] = []
        if not active():
            e['outcome'] = 'derrota; resgate narrativo, sem morte automática'
    return result + '\n' + legacy_board(e, party)


def board(e, party):
    if e.get('combat_version', 1) == 2:
        import combat
        opening = combat.begin(e, party) if 'order' not in e else ''
        return opening + combat.board(e, party)
    return legacy_board(e, party)


def act(e, party, uid, action, target, scene='', rng=None):
    if e.get('combat_version', 1) == 2:
        import combat
        if 'order' not in e:
            combat.begin(e, party, rng)
        return combat.action(e, party, uid, action, target, scene, rng)
    return legacy_act(e, party, uid, action, target, scene, rng)
