import json
import unittest
from datetime import datetime
from unittest.mock import patch
import test_rpg
import test_quests
from engine import create, reward, RuleError
from progression import career, RANKS
from quests import catalog, ensure


class ProgressionTests(unittest.TestCase):
    setUp = test_rpg.ServiceTests.setUp
    tearDown = test_rpg.ServiceTests.tearDown
    state = test_rpg.ServiceTests.state
    payload = test_rpg.ServiceTests.payload
    send = test_quests.QuestTests.send
    setup_party = test_quests.QuestTests.setup_party
    weaken_enemies = test_quests.QuestTests.weaken_enemies
    complete_combat = test_quests.QuestTests.complete_combat

    def edit(self, fn):
        with self.s.db:
            s = self.state()
            fn(s)
            self.s.db.execute('UPDATE state SET body=? WHERE id=1', (json.dumps(s),))
            self.s.db.project(s)

    def proof(self, ident, uid='admin@s.whatsapp.net', quest='R21'):
        def apply(s):
            ensure(s)
            sid = s['chars'][uid]['squad']
            s['quest_runs'][ident] = dict(id=ident, quest_id=quest, squad_id=sid,
                members=[uid], eligible_members=[uid], status='completed', awarded=True, rewards=catalog()[quest])
        self.edit(apply)

    def test_level_100_milestones_and_no_double_reward(self):
        c = create('Yuno', 'Vento', ['F', 'D', 'P'])
        reward(c, mission_xp=20000)
        self.assertEqual(c['level'], 100)
        self.assertEqual(c['max_hp'], 750 + 99 * 25)
        self.assertEqual(c['upgrade_credits'], 5)
        before = (c['max_hp'], c['max_mana'], c['level_damage'], c['upgrade_credits'])
        reward(c, mission_xp=20000)
        self.assertEqual((c['max_hp'], c['max_mana'], c['level_damage'], c['upgrade_credits']), before)

    def test_rank_payment_upgrade_and_tier_access(self):
        self.setup_party()
        def ready(s):
            c = s['chars']['admin@s.whatsapp.net']
            c.update(level=30, upgrade_credits=1)
            career(c)['rank'] = 0
        self.edit(ready)
        self.assertIn('patente superior', self.send('/iniciar-quest R07', group='a@g.us'))
        self.send('/aprimorar')
        c = self.state()['chars']['admin@s.whatsapp.net']
        self.assertEqual(c['spell_bonus'], 25)
        self.assertIn('Sem crédito', self.send('/aprimorar'))
        baseline = create('Baseline', 'Fogo', ['F', 'D', 'P'])
        captain = create('Capitao', 'Fogo', ['F', 'D', 'P'])
        career(captain)['rank'] = 16
        reward(baseline)
        reward(captain)
        self.assertEqual(captain['coins'], baseline['coins'] * 2)

    def test_arcane_seal_cost_skip_and_anti_permanent_control(self):
        from test_combat import battle
        import combat
        e, party = battle(('D', 'I', 'P'))
        c = party['0']
        old = c['mana']
        with self.assertRaises(RuleError):
            combat.action(e, party, '0', 'arcana', 1)
        career(c)['arcane'] = True
        combat.action(e, party, '0', 'arcana', 1)
        self.assertEqual(c['mana'], old - 250)
        combat.end_turn(e, party, '0')
        self.assertIsNone(e['pending'])
        self.assertEqual(c['hp'], 750)
        self.assertFalse(e['enemies'][0]['sealed'])
        with self.assertRaises(RuleError):
            combat.action(e, party, '0', 'arcana', 1)
        e['arcane_ready']['0'] = 0  # Mesmo outro lançador seria barrado pela resistência do alvo.
        with self.assertRaises(RuleError):
            combat.action(e, party, '0', 'arcana', 1)

    def test_promotion_needs_approval_and_real_evidence(self):
        self.setup_party()
        self.assertIn('Promoção exige', self.send('/promover'))
        self.assertIn('Prova exige ID', self.send('/validar-prova Mago0 | fake'))
        self.edit(lambda s: s['chars']['admin@s.whatsapp.net'].update(level=2, merits=2))
        self.proof('run', quest='Q01')
        self.assertIn('Somente administradores', self.send('/validar-prova Mago0 | run', 'second@s.whatsapp.net'))
        self.assertIn('validada', self.send('/validar-prova Mago0 | run'))
        self.assertIn('promovido', self.send('/promover'))
        self.assertEqual(self.state()['chars']['admin@s.whatsapp.net']['career']['rank'], 1)
        self.assertIn('exige', self.send('/promover').lower())
        self.assertEqual(self.s.db.execute('SELECT rank_index FROM character_careers').fetchone()[0], 1)

    def test_all_sixteen_promotions_and_no_reuse(self):
        self.setup_party()
        self.edit(lambda s: s['chars']['admin@s.whatsapp.net'].update(level=100, merits=2000))
        for index in range(1, len(RANKS)):
            self.proof(str(index))
            self.assertIn('validada', self.send(f'/validar-prova Mago0 | {index}'))
            self.assertIn('promovido', self.send('/promover'))
        self.assertEqual(self.state()['chars']['admin@s.whatsapp.net']['career']['rank'], 16)
        self.assertIn('máxima', self.send('/promover'))

    def test_arcane_saga_training_three_days_and_independent_stage(self):
        self.setup_party()
        self.proof('discovery', quest='Q01')
        self.send('/validar-saga Mago0 | descoberta | discovery')
        self.edit(lambda s: s['chars']['admin@s.whatsapp.net']['stats'].update(I=2, P=2))
        self.proof('training', quest='Q02')
        self.assertIn('três dias', self.send('/validar-saga Mago0 | treinamento | training'))
        for day in (1, 2, 3):
            with patch('progression.datetime') as clock:
                clock.now.return_value = datetime(2026, 11, day)
                self.send('/treino-arcano Concentro meu elemento e exercito o selo ao redor de um alvo de treino.')
                self.assertIn('já registrado', self.send('/treino-arcano Concentro meu elemento e exercito o selo ao redor de um alvo de treino.'))
        self.send('/validar-saga Mago0 | treinamento | training')
        self.proof('arcane', quest='R05')
        self.assertIn('Despertou', self.send('/validar-saga Mago0 | prova-arcana | arcane'))
        c = self.state()['chars']['admin@s.whatsapp.net']
        self.assertTrue(c['career']['arcane'])
        self.assertEqual(c['career']['stage'], 9)
        self.assertEqual(self.s.db.execute('SELECT arcane FROM character_careers').fetchone()[0], 1)
        self.assertIn('já utilizada', self.send('/validar-saga Mago0 | prova-arcana | arcane'))

    def test_magic_stages_require_separate_evaluations(self):
        self.setup_party()
        def upgrade(s):
            c = s['chars']['admin@s.whatsapp.net']
            c.update(level=100, merits=2000)
            c['stats'] = {a: 5 for a in c['stats']}
        self.edit(upgrade)
        for stage in range(8, -1, -1):
            self.proof('stage-' + str(stage))
            self.assertIn('reconhecido', self.send(f'/avaliar-magia Mago0 | stage-{stage}'))
        c = self.state()['chars']['admin@s.whatsapp.net']
        self.assertEqual(c['career']['stage'], 0)
        self.assertFalse(c['career'].get('arcane', False))

    def test_repeatable_daily_limits_and_no_stars(self):
        users = self.setup_party()
        for q in ('R01', 'R02'):
            if q == 'R02':
                self.edit(lambda s: s['chars'][users[0]].update(level=5))
                self.send('/entrar', group='a@g.us')
            self.send('/iniciar-quest ' + q, group='a@g.us')
            self.weaken_enemies()
            self.complete_combat(users)
        self.assertEqual(self.state()['daily_contracts']['players'][users[0]], 2)
        self.assertEqual(self.state()['squads']['touros-negros']['stars'], 0)
        self.send('/entrar', group='a@g.us')
        self.assertIn('duas operações', self.send('/iniciar-quest R01', group='a@g.us'))

    def test_wizard_king_unique_and_orders_scoped(self):
        users = self.setup_party(('touros-negros', 'rosa-azul'))
        def ready(s):
            for uid in users:
                c = s['chars'][uid]
                c.update(level=100, merits=2000, office='capitao')
                career(c)['rank'] = 16
                s.setdefault('offices', {})['capitao:' + c['squad']] = uid
        self.edit(ready)
        for uid in users:
            for i in range(3):
                self.proof(uid + str(i), uid)
            self.send(f'/validar-saga Mago{users.index(uid)} | sucessao | {uid}0')
        self.assertIn('nomeado', self.send('/nomear Mago0 | rei-mago | ' + users[0] + '1'))
        self.assertIn('ocupado', self.send('/nomear Mago1 | rei-mago | ' + users[1] + '1'))
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM command_offices WHERE id=?', ('rei-mago',)).fetchone()[0], 1)
        self.send('/ordem Proteger os civis de todas as regiões do reino.')
        self.assertIn('Proteger os civis', self.send('/ordens', users[1]))
