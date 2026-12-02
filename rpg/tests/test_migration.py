import json
import os
import sys
import tempfile
import unittest
import uuid
from pathlib import Path
from urllib.parse import urlencode

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'app'))
from service import Service
from storage import Database
from migrate import migrate


@unittest.skipUnless(os.environ.get('RPG_TEST_DATABASE_URL'), 'Exige PostgreSQL para testar a migração real')
class MigrationTests(unittest.TestCase):
    def test_nonempty_source_preserved_and_repeat_refused(self):
        import psycopg
        schema = 'test_migration_' + uuid.uuid4().hex
        admin = psycopg.connect(os.environ['RPG_TEST_DATABASE_URL'], autocommit=True)
        admin.execute('CREATE SCHEMA ' + schema)
        target = None
        try:
            url = os.environ['RPG_TEST_DATABASE_URL'] + '?' + urlencode({'options': '-csearch_path=' + schema})
            target = Database({'DATABASE_URL': url})
            with tempfile.TemporaryDirectory() as folder:
                path = folder + '/old.db'
                source = Service(dict(RPG_DB=path, RULESET_APPROVED='true', EVOLUTION_INSTANCE='test',
                                      SHEETS_GROUP_JID='s@g.us', ADVENTURE_GROUP_JID='a@g.us'))
                source.receive(dict(instance='test', event='messages.upsert', data=dict(
                    key=dict(id='one', remoteJid='s@g.us', participant='player@s.whatsapp.net'),
                    message=dict(conversation='/criar Yuno | Vento | F D P'))))
                old = source.db.execute('SELECT body FROM state WHERE id=1').fetchone()[0]
                source.db.close()
                migrate(path, target)
                self.assertEqual(target.execute('SELECT body FROM state WHERE id=1').fetchone()[0], old)
                for table in ('characters', 'inbox', 'outbox', 'character_events'):
                    self.assertEqual(target.execute(f'SELECT COUNT(*) FROM {table}').fetchone()[0], 1)
                with self.assertRaises(RuntimeError):
                    migrate(path, target)
                ident = target.execute("INSERT INTO outbox(jid,body) VALUES('test@g.us','test') RETURNING id").fetchone()[0]
                self.assertGreater(ident, 1)
        finally:
            if target:
                target.close()
            admin.execute('DROP SCHEMA ' + schema + ' CASCADE')
            admin.close()
