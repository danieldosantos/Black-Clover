import json
import random
import unittest
import test_rpg
import test_quests
from engine import RuleError, create, encounter, act, board
import combat


def battle(attrs=('F', 'D', 'P'), size=1, difficulty='normal'):
    party = {str(i): create(f'Mago{i}', 'Fogo', attrs) for i in range(size)}
    e = encounter(list(party.values()), difficulty)
    combat.begin(e, party, random.Random(5))
    return e, party


def drive(e, party, rng):
    if e['pending']:
        combat.react(e, party, e['pending']['target'], 'aceitar', rng)
        return
    uid = combat.current(e)[2:]
    target = next(n['id'] for n in e['enemies'] if n['hp'] > 0)
    if not e['turn_action']:
        # Poupa a última centena para não desmaiar por mana zero.
        action = 'magia' if party[uid]['mana'] > 100 else 'atacar'
        if action == 'atacar':
            dest = e['positions']['e:' + str(target)]
            old = e['positions']['p:' + uid]
            stride = 6 + 2 * party[uid]['stats']['D']
            combat.move(e, party, uid, old + max(-stride, min(stride, dest - old)))
            if abs(e['positions']['p:' + uid] - dest) > 2:
                combat.end_turn(e, party, uid, rng)
                return
        act(e, party, uid, action, target, rng=rng)
    if not e['outcome']:
        combat.end_turn(e, party, uid, rng)


class CombatTests(unittest.TestCase):
    def test_initiative_persisted_and_wrong_actor_cannot_act(self):
        e, p = battle(size=2)
        order = list(e['order'])
        uid = combat.current(e)[2:]
        other = next(u for u in p if u != uid)
        with self.assertRaises(RuleError):
            act(e, p, other, 'magia', 1)
        restored = json.loads(json.dumps(e))
        self.assertEqual(restored['order'], order)
        self.assertEqual(combat.current(restored), combat.current(e))

    def test_move_before_or_after_action_and_ranges(self):
        e, p = battle()
        with self.assertRaises(RuleError):
            act(e, p, '0', 'atacar', 1)
        self.assertFalse(e['turn_action'])
        combat.move(e, p, '0', 4)
        act(e, p, '0', 'atacar', 1)
        with self.assertRaises(RuleError):
            act(e, p, '0', 'magia', 1)
        with self.assertRaises(RuleError):
            combat.move(e, p, '0', 5)
        e, p = battle()
        act(e, p, '0', 'magia', 1)
        combat.move(e, p, '0', -4)
        self.assertTrue(e['turn_action'])
        self.assertTrue(e['turn_moved'])

    def test_invalid_move_and_spell_range_do_not_spend_resources(self):
        e, p = battle()
        with self.assertRaises(RuleError):
            combat.move(e, p, '0', 9)
        self.assertEqual(e['positions']['p:0'], 0)
        e['positions']['e:1'] = 25
        mana = p['0']['mana']
        with self.assertRaises(RuleError):
            act(e, p, '0', 'magia-av', 1)
        self.assertEqual(p['0']['mana'], mana)

    def test_pending_attack_dodge_and_wrong_player_rejected(self):
        e, p = battle(size=2)
        # Passa turnos até um inimigo anunciar ataque, sem causar dano.
        while not e['pending']:
            combat.end_turn(e, p, combat.current(e)[2:], random.Random(1))
        uid = e['pending']['target']
        other = next(u for u in p if u != uid)
        hp = p[uid]['hp']
        self.assertEqual(hp, p[uid]['max_hp'])
        with self.assertRaises(RuleError):
            combat.react(e, p, other, 'aceitar')
        with self.assertRaises(RuleError):
            combat.move(e, p, uid, 1)
        combat.react(e, p, uid, 'esquiva', random.Random(1))
        self.assertEqual(e['reactions'][uid], 1)
        self.assertEqual(e['av']['p:' + uid]['D']['left'], 0)

    def test_av_waits_full_cooldown_and_replenishes(self):
        e, p = battle()
        combat.end_turn(e, p, '0')
        combat.react(e, p, '0', 'esquiva')
        self.assertEqual(e['av']['p:0']['D']['ready'], 5)
        while e['round'] < 5:
            if e['pending']:
                combat.react(e, p, '0', 'aceitar')
            else:
                combat.end_turn(e, p, '0')
        self.assertEqual(e['av']['p:0']['D']['left'], 1)

    def test_barrier_cost_absorption_and_zero_mana_incapacity(self):
        e, p = battle(('P', 'I', 'M'))
        combat.end_turn(e, p, '0')
        old = p['0']['mana']
        combat.react(e, p, '0', 'barreira')
        self.assertEqual(p['0']['mana'], old - 100)
        self.assertEqual(p['0']['hp'], 750)
        e, p = battle(('P', 'I', 'M'))
        p['0']['mana'] = 100
        combat.end_turn(e, p, '0')
        combat.react(e, p, '0', 'barreira')
        self.assertEqual(p['0']['mana'], 0)
        self.assertIsNotNone(e['outcome'])

    def test_one_reaction_per_round_even_when_av_remaining(self):
        e, p = battle(size=2)
        for c in p.values():
            c['stats']['D'] = 2
        for uid in p:
            e['av']['p:' + uid]['D']['left'] = 2
        while not e['pending']:
            combat.end_turn(e, p, combat.current(e)[2:], random.Random(1))
        uid = e['pending']['target']
        combat.react(e, p, uid, 'esquiva', random.Random(1))
        self.assertEqual(e['av']['p:' + uid]['D']['left'], 1)
        # Mesmo com Av restante, o alvo não pode abrir outra reação nesta rodada.
        e['round'] = e['reactions'][uid]
        e['pending'] = dict(target=uid, raw=75, speed=0, boosted=False)
        with self.assertRaises(RuleError):
            combat.react(e, p, uid, 'esquiva')

    def test_defend_halves_damage_and_expires_at_own_turn(self):
        e, p = battle()
        act(e, p, '0', 'defender', 0)
        combat.end_turn(e, p, '0')
        combat.react(e, p, '0', 'aceitar')
        self.assertEqual(p['0']['hp'], 750 - 75 // 2)
        self.assertNotIn('0', e['defended'])

    def test_acceleration_consumes_av_and_suppresses_enemy_av_once(self):
        e, p = battle(('D', 'I', 'P'))
        # Inimigo com Av para verificar a pressão do ataque acelerado.
        e['enemies'][0]['stats']['D'] = 1
        e['av']['e:1']['D']['left'] = 1
        act(e, p, '0', 'magia-av', 1)
        self.assertEqual(e['av']['p:0']['I']['left'], 0)
        combat.end_turn(e, p, '0')
        self.assertFalse(e['pending']['boosted'])
        self.assertEqual(e['av']['e:1']['D']['left'], 1)

    def test_solo_and_group_balance_with_no_reactions(self):
        for size in (1, 2, 4, 8):
            for difficulty in ('normal', 'dificil'):
                for attrs in (('F', 'D', 'P'), ('V', 'M', 'I')):
                    e, p = battle(attrs, size, difficulty)
                    rng = random.Random(7)
                    for _ in range(400):
                        if e['outcome']:
                            break
                        drive(e, p, rng)
                    self.assertEqual(e['outcome'], 'vitória', (size, difficulty, attrs))
                    self.assertLess(sum(c['hp'] for c in p.values()), 750 * size)


class CombatServiceTests(unittest.TestCase):
    setUp = test_rpg.ServiceTests.setUp
    tearDown = test_rpg.ServiceTests.tearDown
    state = test_rpg.ServiceTests.state
    payload = test_rpg.ServiceTests.payload
    send = test_quests.QuestTests.send
    setup_party = test_quests.QuestTests.setup_party
    weaken_enemies = test_quests.QuestTests.weaken_enemies

    def test_joint_quest_v2_turns_finish_and_rewards_once(self):
        self.s.cfg['COMBAT_VERSION'] = '2'
        users = self.setup_party(('touros-negros', 'touros-negros', 'rosa-azul'), 2)
        self.send('/iniciar-quest Q06', group='a@g.us')
        self.weaken_enemies()
        for _ in range(30):
            e = self.state()['encounter']
            if e['outcome']:
                break
            if e['pending']:
                self.send('/reagir aceitar', e['pending']['target'], 'a@g.us')
            else:
                uid = combat.current(e)[2:]
                target = next(n['id'] for n in e['enemies'] if n['hp'] > 0)
                self.send('/fim' if e['turn_action'] else f'/acao magia {target}', uid, 'a@g.us')
        self.assertEqual(self.state()['encounter']['outcome'], 'vitória')
        self.assertEqual(self.state()['squads']['rosa-azul']['fame'], 10)
        self.assertEqual(self.state()['squads']['touros-negros']['stars'], 1)
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM squad_awards').fetchone()[0], 2)
        for uid in users:
            self.assertEqual(self.state()['chars'][uid]['merits'], 6)

    def test_pending_reaction_restart_dedup_and_history(self):
        self.s.cfg['COMBAT_VERSION'] = '2'
        self.cfg['COMBAT_VERSION'] = '2'
        for i, (text, jid) in enumerate([
            ('/criar Yuno | Fogo | F D P', 's@g.us'), ('/entrar', 'a@g.us'),
            ('/iniciar normal', 'a@g.us'), ('/acao magia 1', 'a@g.us'), ('/fim', 'a@g.us')]):
            self.s.receive(self.payload(text, str(i), jid))
        before = self.state()
        self.assertIsNotNone(before['encounter']['pending'])
        self.assertEqual(before['chars']['admin@s.whatsapp.net']['hp'], 750)
        self.s.db.close()
        from service import Service
        self.s = Service(self.cfg)
        self.assertEqual(self.state()['encounter'], before['encounter'])
        p = self.payload('/reagir aceitar', 'reaction', 'a@g.us')
        self.assertEqual(self.s.receive(p), 'accepted')
        hp = self.state()['chars']['admin@s.whatsapp.net']['hp']
        self.assertLess(hp, 750)
        self.assertEqual(self.s.receive(p), 'duplicate')
        self.assertEqual(self.state()['chars']['admin@s.whatsapp.net']['hp'], hp)
        changes = [json.loads(r[0]) for r in self.s.db.execute('SELECT changes FROM character_events').fetchall()]
        self.assertTrue(any('hp' in c for c in changes))
