import json
import unittest
import test_rpg
from quests import SQUADS, catalog


class QuestTests(unittest.TestCase):
    setUp = test_rpg.ServiceTests.setUp
    tearDown = test_rpg.ServiceTests.tearDown
    state = test_rpg.ServiceTests.state
    payload = test_rpg.ServiceTests.payload

    def send(self, text, uid='admin@s.whatsapp.net', group='s@g.us', ident=None):
        if not hasattr(self, 'seq'):
            self.seq = 0
        self.seq += 1
        p = self.payload(text, ident or f'q{self.seq}', group, uid)
        self.s.receive(p)
        return self.s.db.execute('SELECT body FROM outbox ORDER BY id DESC LIMIT 1').fetchone()[0]

    def setup_party(self, squads=('touros-negros',), level=1):
        users = ['admin@s.whatsapp.net', 'second@s.whatsapp.net', 'third@s.whatsapp.net'][:len(squads)]
        for i, (uid, squad) in enumerate(zip(users, squads)):
            self.send(f'/criar Mago{i} | Fogo | F D P', uid)
            self.send('/esquadrao ' + squad, uid)
            self.send(f'/aprovar-esquadrao Mago{i}')
            self.send('/entrar', uid, 'a@g.us')
        with self.s.db:
            s = self.state()
            for uid in users:
                s['chars'][uid]['level'] = level
            self.s.db.execute('UPDATE state SET body=? WHERE id=1', (json.dumps(s),))
            self.s.db.project(s)
        return users

    def test_catalog_seeded_and_approval_required(self):
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM squads').fetchone()[0], 9)
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM quests').fetchone()[0], len(catalog()))
        self.send('/criar Yuno | Fogo | F D P')
        self.send('/esquadrao touros-negros')
        self.assertNotIn('squad', self.state()['chars']['admin@s.whatsapp.net'])
        self.assertIn('Somente administradores', self.send('/aprovar-esquadrao Yuno', 'second@s.whatsapp.net'))
        self.send('/aprovar-esquadrao Yuno')
        self.assertEqual(self.state()['chars']['admin@s.whatsapp.net']['squad'], 'touros-negros')
        self.assertIn('já pertence', self.send('/esquadrao rosa-azul'))

    def test_membership_party_and_level_requirements(self):
        self.setup_party(('touros-negros', 'rosa-azul'))
        with self.s.db:
            s = self.state()
            s['chars']['second@s.whatsapp.net'].pop('squad')
            self.s.db.execute('UPDATE state SET body=? WHERE id=1', (json.dumps(s),))
        self.assertIn('esquadrão aprovado', self.send('/iniciar-quest Q01', group='a@g.us'))
        self.assertIsNone(self.state()['encounter'])
        with self.s.db:
            s = self.state()
            s['chars']['second@s.whatsapp.net']['squad'] = 'rosa-azul'
            self.s.db.execute('UPDATE state SET body=? WHERE id=1', (json.dumps(s),))
        self.assertIn('nível 2', self.send('/iniciar-quest Q06', group='a@g.us'))
        self.assertIn('3–8', self.send('/iniciar-quest Q09', group='a@g.us'))
        self.assertIn('Somente administradores', self.send('/iniciar-quest Q01', 'second@s.whatsapp.net', 'a@g.us'))

    def test_quest_victory_awards_collectively_once_and_survives_restart(self):
        users = self.setup_party(('touros-negros', 'touros-negros'), level=2)
        self.send('/iniciar-quest Q06', group='a@g.us')
        with self.s.db:
            s = self.state()
            for enemy in s['encounter']['enemies']:
                enemy['hp'] = 1  # Fixture: test settlement independently from balance.
            self.s.db.execute('UPDATE state SET body=? WHERE id=1', (json.dumps(s),))
        self.send('/acao magia 1', users[0], 'a@g.us')
        self.send('/acao magia 2', users[1], 'a@g.us', 'victory')
        self.s.receive(self.payload('/acao magia 2', 'victory', 'a@g.us', users[1]))
        self.send('/acao magia 2', users[1], 'a@g.us')
        squad = self.state()['squads']['touros-negros']
        self.assertEqual((squad['fame'], squad['merits'], squad['stars']), (30, 6, 1))
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM squad_awards').fetchone()[0], 1)

        for uid in users:
            self.assertEqual(self.state()['chars'][uid]['merits'], 6)
        self.s.db.close()
        from service import Service
        self.s = Service(self.cfg)
        self.assertEqual(self.s.db.execute('SELECT stars FROM squads WHERE id=?', ('touros-negros',)).fetchone()[0], 1)
        for uid in users:
            self.send('/entrar', uid, 'a@g.us')
        self.assertIn('já concluiu', self.send('/iniciar-quest Q06', group='a@g.us'))

    def weaken_enemies(self):
        with self.s.db:
            s = self.state()
            for enemy in s['encounter']['enemies']:
                enemy['hp'] = 1
            self.s.db.execute('UPDATE state SET body=? WHERE id=1', (json.dumps(s),))

    def complete_combat(self, users):
        for _ in range(20):
            for uid in users:
                e = self.state()['encounter']
                if e['outcome']:
                    return
                if uid in e.get('escaped', []) or uid in e['actions']:
                    continue
                target = next(n['id'] for n in e['enemies'] if n['hp'] > 0)
                self.send(f'/acao magia {target}', uid, 'a@g.us')
        self.fail('Encounter did not finish')

    def test_joint_two_to_one_shares_stars_and_personal_rewards(self):
        users = self.setup_party(('touros-negros', 'touros-negros', 'rosa-azul'), 2)
        reply = self.send('/iniciar-quest Q06', group='a@g.us')
        self.assertIn('20 fama, 4 méritos coletivos, 1 estrelas', reply)
        self.weaken_enemies()
        self.complete_combat(users)
        s = self.state()
        for sid, points in [('touros-negros', (20, 4, 1)), ('rosa-azul', (10, 2, 1))]:
            row = self.s.db.execute('SELECT fame,merits,stars FROM squads WHERE id=?', (sid,)).fetchone()
            self.assertEqual(tuple(row), points)
            self.assertIn('Q06', s['squads'][sid]['completed'])
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM squad_awards').fetchone()[0], 2)
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM quest_run_squads').fetchone()[0], 2)
        for uid in users:
            self.assertEqual(s['chars'][uid]['merits'], 6)
            self.assertEqual(s['chars'][uid]['coins'], 50)
        self.send('/acao magia 1', users[-1], 'a@g.us')
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM squad_awards').fetchone()[0], 2)
        for uid in users:
            self.send('/entrar', uid, 'a@g.us')
        self.assertIn('já concluiu', self.send('/iniciar-quest Q06', group='a@g.us'))

    def test_joint_full_squad_escape_forfeits_frozen_share_only(self):
        users = self.setup_party(('touros-negros', 'touros-negros', 'rosa-azul'), 2)
        self.send('/iniciar-quest Q06', group='a@g.us')
        self.weaken_enemies()
        self.send('/acao fugir', users[2], 'a@g.us')
        self.complete_combat(users[:2])
        s = self.state()
        self.assertEqual(s['squads']['touros-negros']['fame'], 20)
        self.assertEqual(s['squads']['rosa-azul']['stars'], 0)
        self.assertEqual(s['squads']['rosa-azul']['fame'], 0)
        self.assertNotIn('Q06', s['squads']['rosa-azul']['completed'])
        self.assertEqual(s['chars'][users[2]].get('merits', 0), 0)
        self.assertEqual(s['chars'][users[2]].get('coins', 0), 0)
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM squad_awards').fetchone()[0], 1)

    def test_rounding_preserves_totals_and_single_squad_is_unchanged(self):
        from quests import split_points
        for total in range(20):
            shares = split_points(total, {'touros-negros': 2, 'rosa-azul': 1, 'orcas-purpuras': 1})
            self.assertEqual(sum(shares.values()), total)
        self.assertEqual(split_points(10, {'touros-negros': 2, 'rosa-azul': 1}), {'touros-negros': 7, 'rosa-azul': 3})
        self.assertEqual(split_points(10, {'touros-negros': 3}), {'touros-negros': 10})

    def test_legacy_active_run_and_old_ledger_upgrade_preserve_data(self):
        users = self.setup_party(('touros-negros',), 2)
        self.send('/iniciar-quest Q01', group='a@g.us')
        with self.s.db:
            s = self.state()
            next(iter(s['quest_runs'].values())).pop('squads')
            self.s.db.execute('UPDATE state SET body=? WHERE id=1', (json.dumps(s),))
        self.weaken_enemies()
        self.complete_combat(users)
        rows = self.s.db.execute('SELECT run_id,squad_id,fame,merits,stars FROM squad_awards').fetchall()
        self.assertEqual(len(rows), 1)
        with self.s.db:
            self.s.db.execute('DROP TABLE squad_awards')
            self.s.db.execute('CREATE TABLE squad_awards(run_id TEXT PRIMARY KEY REFERENCES quest_runs(id), squad_id TEXT NOT NULL REFERENCES squads(id), fame INTEGER NOT NULL, merits INTEGER NOT NULL, stars INTEGER NOT NULL)')
            for row in rows:
                self.s.db.execute('INSERT INTO squad_awards VALUES(?,?,?,?,?)', row)
        self.s.db.close()
        from service import Service
        self.s = Service(self.cfg)
        actual = self.s.db.execute('SELECT run_id,squad_id,fame,merits,stars FROM squad_awards').fetchall()
        self.assertEqual(actual, rows)
        self.s.db.upgrade_squad_awards()
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM squad_awards').fetchone()[0], 1)

    def test_retreat_and_admin_cancel_award_nothing_and_allow_retry(self):
        self.setup_party()
        self.send('/iniciar-quest Q01', group='a@g.us')
        self.send('/acao fugir', group='a@g.us')
        run = next(iter(self.state()['quest_runs'].values()))
        self.assertEqual(run['status'], 'failed')
        self.assertFalse(run['awarded'])
        self.send('/entrar', group='a@g.us')
        self.send('/iniciar-quest Q01', group='a@g.us')
        self.send('/encerrar', group='a@g.us')
        self.assertTrue(all(r['status'] == 'failed' for r in self.state()['quest_runs'].values()))
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM squad_awards').fetchone()[0], 0)

    def test_regular_encounter_cannot_grant_squad_stars(self):
        self.setup_party()
        self.send('/iniciar normal', group='a@g.us')
        for _ in range(10):
            if self.state()['encounter']['outcome']:
                break
            self.send('/acao magia 1', group='a@g.us')
        self.assertEqual(self.state()['squads']['touros-negros']['stars'], 0)
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM quest_runs').fetchone()[0], 0)

    def test_reward_failure_rolls_back_and_retry_settles_once(self):
        from unittest.mock import patch
        self.setup_party()
        self.send('/iniciar-quest Q01', group='a@g.us')
        with self.s.db:
            s = self.state()
            s['encounter']['enemies'][0]['hp'] = 1
            self.s.db.execute('UPDATE state SET body=? WHERE id=1', (json.dumps(s),))
        before = self.state()
        original = self.s.db.project
        def broken_project(s):
            original(s)
            raise RuntimeError('failed after writing reward')
        p = self.payload('/acao magia 1', 'retry-quest', 'a@g.us')
        with patch.object(self.s.db, 'project', side_effect=broken_project):
            with self.assertRaises(RuntimeError):
                self.s.receive(p)
        self.assertEqual(self.state(), before)
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM squad_awards').fetchone()[0], 0)
        self.assertEqual(self.s.db.execute('SELECT fame FROM squads WHERE id=?', ('touros-negros',)).fetchone()[0], 0)
        self.assertEqual(self.s.receive(p), 'accepted')
        self.assertEqual(self.s.receive(p), 'duplicate')
        self.assertEqual(self.s.db.execute('SELECT COUNT(*) FROM squad_awards').fetchone()[0], 1)


if __name__ == '__main__':
    unittest.main()
