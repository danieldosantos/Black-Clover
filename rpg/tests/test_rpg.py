import json
import os
import random
import sys
import tempfile
import unittest
import uuid
from datetime import datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'app'))
from engine import RuleError, act, create, encounter, reward, train
from service import Service


class EngineTests(unittest.TestCase):
    def test_progression_applies_level_five_bonus_once(self):
        c = create('Yuno', 'Vento', ['F', 'D', 'P'])
        initial_mana = c['max_mana']
        for _ in range(30):
            reward(c)
        self.assertEqual(c['level'], 5)
        self.assertEqual(c['max_mana'], initial_mana + 150)
        self.assertEqual(c['level_damage'], 150)
        reward(c)
        self.assertEqual(c['max_mana'], initial_mana + 150)

    def test_level_and_distinct_attributes(self):
        c = create('Asta', 'Vento', ['F', 'D', 'P'])
        self.assertEqual(c['level'], 1)
        self.assertEqual(sum(c['stats'].values()), 3)
        with self.assertRaises(RuleError):
            create('Asta', 'Vento', ['F', 'F', 'D'])

    def test_training_daily_limit_and_progress(self):
        c = create('Noelle', 'Água', ['V', 'M', 'P'])
        scene = 'Concentro a energia e pratico movimentos precisos no pátio.'
        now = datetime(2026, 11, 7)
        train(c, 'F', scene, now)
        train(c, 'F', scene, now)
        with self.assertRaises(RuleError):
            train(c, 'F', scene, now)
        train(c, 'F', scene, datetime(2026, 11, 8))
        self.assertEqual(c['stats']['F'], 1)
        self.assertEqual(c['xp']['F'], 0)

    def test_one_action_per_round_and_enemies_wait(self):
        p = {u: create(u, 'Terra', ['F', 'D', 'P']) for u in ('aa', 'bb')}
        e = encounter(list(p.values()), 'normal', version=1)
        act(e, p, 'aa', 'magia', 1)
        self.assertEqual(e['round'], 1)
        self.assertEqual(p['aa']['hp'], 750)
        with self.assertRaises(RuleError):
            act(e, p, 'aa', 'magia', 1)
        act(e, p, 'bb', 'magia', 1, rng=random.Random(1))
        self.assertEqual(e['round'], 2)
        self.assertLess(sum(c['hp'] for c in p.values()), 1500)

    def test_invalid_target_does_not_spend_mana(self):
        p = {'aa': create('aa', 'Terra', ['F', 'D', 'P'])}
        e = encounter(list(p.values()), 'normal', version=1)
        mana = p['aa']['mana']
        with self.assertRaises(RuleError):
            act(e, p, 'aa', 'magia', 999)
        self.assertEqual(p['aa']['mana'], mana)

    def test_baseline_solo_and_group_can_win_with_real_damage(self):
        for size in (1, 2, 4, 8):
            for difficulty in ('normal', 'dificil'):
                for attrs in (['F', 'D', 'P'], ['V', 'M', 'I']):
                    p = {str(i): create(f'Mago{i}', 'Vento', attrs) for i in range(size)}
                    e = encounter(list(p.values()), difficulty, version=1)
                    rng = random.Random(12)
                    for _ in range(30):
                        if e['outcome']:
                            break
                        for uid, c in p.items():
                            if e['outcome']:
                                break
                            if c['hp'] <= 0 or c['mana'] <= 0 or uid in e['actions']:
                                continue
                            target = next(n['id'] for n in e['enemies'] if n['hp'] > 0)
                            act(e, p, uid, 'magia' if c['mana'] > 100 else 'atacar', target, rng=rng)
                    self.assertEqual(e['outcome'], 'vitória', (size, difficulty, attrs))
                    self.assertLess(sum(c['hp'] for c in p.values()), size * 750)


class ServiceTests(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.cfg = dict(RPG_DB=self.folder.name + '/test.db', RULESET_APPROVED='true', COMBAT_VERSION='1',
                        EVOLUTION_INSTANCE='test', SHEETS_GROUP_JID='s@g.us',
                        ADVENTURE_GROUP_JID='a@g.us', ADMIN_JIDS='admin@s.whatsapp.net')
        self.pg_schema = None
        if os.environ.get('RPG_TEST_DATABASE_URL'):
            import psycopg
            from urllib.parse import urlencode
            self.pg_schema = 'test_rpg_' + uuid.uuid4().hex
            self.pg_admin = psycopg.connect(os.environ['RPG_TEST_DATABASE_URL'], autocommit=True)
            self.pg_admin.execute('CREATE SCHEMA ' + self.pg_schema)
            self.cfg['DATABASE_URL'] = os.environ['RPG_TEST_DATABASE_URL'] + '?' + urlencode({'options': '-csearch_path=' + self.pg_schema})
        self.s = Service(self.cfg)

    def tearDown(self):
        self.s.db.close()
        if self.pg_schema:
            self.pg_admin.execute('DROP SCHEMA ' + self.pg_schema + ' CASCADE')
            self.pg_admin.close()
        self.folder.cleanup()

    def payload(self, text, ident='1', jid='s@g.us', uid='admin@s.whatsapp.net'):
        return dict(instance='test', event='messages.upsert', data=dict(
            key=dict(id=ident, remoteJid=jid, participant=uid, fromMe=False),
            message=dict(conversation=text)))

    def state(self):
        return json.loads(self.s.db.execute('SELECT body FROM state').fetchone()[0])

    def test_dedup_restart_and_identity_isolation(self):
        p = self.payload('/criar Yuno | Vento | F D P')
        self.assertEqual(self.s.receive(p), 'accepted')
        self.assertEqual(self.s.receive(p), 'duplicate')
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM outbox').fetchone()[0], 1)
        self.s.db.close()
        self.s = Service(self.cfg)
        self.assertEqual(self.s.receive(p), 'duplicate')
        self.s.receive(self.payload('/ficha', '2', uid='outro@s.whatsapp.net'))
        self.assertIn('Crie sua ficha', self.s.db.execute('SELECT body FROM outbox ORDER BY id DESC').fetchone()[0])

    def test_group_allowlist_bot_and_instance(self):
        self.assertEqual(self.s.receive(self.payload('/ajuda', jid='outro@g.us')), 'ignored')
        p = self.payload('/ajuda')
        p['data']['key']['fromMe'] = True
        self.assertEqual(self.s.receive(p), 'ignored')
        p['instance'] = 'outra'
        self.assertEqual(self.s.receive(p), 'ignored')

    def test_wrong_group_and_admin_permission(self):
        self.s.receive(self.payload('/criar Yuno | Vento | F D P', jid='a@g.us'))
        self.assertEqual(self.state()['chars'], {})
        self.s.receive(self.payload('/iniciar normal', '2', 'a@g.us', 'outro@s.whatsapp.net'))
        self.assertIsNone(self.state()['encounter'])

    def test_full_two_group_flow_and_locked_training(self):
        for i, (text, jid) in enumerate([
            ('/criar Yuno | Vento | F D P', 's@g.us'), ('/entrar', 'a@g.us'),
            ('/iniciar normal', 'a@g.us'), ('/descansar', 's@g.us'),
            ('/acao magia 1 rajada de vento', 'a@g.us')]):
            self.s.receive(self.payload(text, str(i), jid))
        c = self.state()['chars']['admin@s.whatsapp.net']
        self.assertEqual(c['mana'], c['max_mana'] - 100)
        self.assertLess(c['hp'], c['max_hp'])

    def test_llm_fallback_and_mechanics_without_keys(self):
        self.assertEqual(self.s.narrate('Rodada 1'), '')
        from unittest.mock import patch
        self.s.cfg.update(GEMINI_API_KEY='dummy', GEMINI_MODEL='test',
                          GROQ_API_KEY='dummy', GROQ_MODEL='test')
        with patch('service.request_json', side_effect=[OSError('unavailable'),
                    {'choices': [{'message': {'content': 'A névoa envolve as ruínas.'}}]}]) as call:
            self.assertEqual(self.s.narrate('Rodada 1'), 'A névoa envolve as ruínas.')
            self.assertEqual(call.call_count, 2)

    def test_loot_history_and_duplicate_victory(self):
        for i, (text, jid) in enumerate([
            ('/criar Yuno | Vento | F D P', 's@g.us'),
            ('/entrar', 'a@g.us'), ('/iniciar normal', 'a@g.us')]):
            self.s.receive(self.payload(text, str(i), jid))
        for i in range(3, 20):
            if self.state()['encounter']['outcome']:
                break
            p = self.payload('/acao magia 1 rajada', str(i), 'a@g.us')
            self.s.receive(p)
            self.assertEqual(self.s.receive(p), 'duplicate')
        c = self.state()['chars']['admin@s.whatsapp.net']
        self.assertEqual(c['coins'], 25)
        self.assertEqual(c['inventory']['Cristal de mana'], 1)
        self.assertEqual(c['mission_xp'], 1)
        inventory = self.s.db.execute('SELECT quantity FROM inventory WHERE player_jid=? AND item=?',
                                      ('admin@s.whatsapp.net', 'Cristal de mana')).fetchone()
        self.assertEqual(inventory[0], 1)
        events = self.s.db.execute('SELECT changes FROM character_events WHERE player_jid=?',
                                   ('admin@s.whatsapp.net',)).fetchall()
        self.assertTrue(any('damage_caused' in json.loads(row[0]) for row in events))
        self.assertTrue(any('coins' in json.loads(row[0]) for row in events))
        self.s.receive(self.payload('/historico', 'history'))
        reply = self.s.db.execute('SELECT body FROM outbox ORDER BY id DESC LIMIT 1').fetchone()[0]
        self.assertIn('Dano causado', reply)
        self.assertIn('Moedas', reply)

    def test_history_only_belongs_to_sender(self):
        self.s.receive(self.payload('/criar Yuno | Vento | F D P'))
        self.s.receive(self.payload('/historico', 'other', uid='outro@s.whatsapp.net'))
        reply = self.s.db.execute('SELECT body FROM outbox ORDER BY id DESC LIMIT 1').fetchone()[0]
        self.assertEqual(reply, 'Nenhuma alteração registrada.')

    def test_projection_failure_rolls_back_entire_action(self):
        from unittest.mock import patch
        p = self.payload('/criar Yuno | Vento | F D P')
        with patch.object(self.s.db, 'project', side_effect=RuntimeError('database failure')):
            with self.assertRaises(RuntimeError):
                self.s.receive(p)
        self.assertEqual(self.state()['chars'], {})
        for table in ('inbox', 'outbox', 'characters', 'inventory', 'character_events'):
            self.assertEqual(self.s.db.execute(f'SELECT COUNT(*) FROM {table}').fetchone()[0], 0)
        self.assertEqual(self.s.receive(p), 'accepted')


if __name__ == '__main__':
    unittest.main()
