"""Migração explícita de SQLite para um banco PostgreSQL vazio."""
import json
import os
import sqlite3
from storage import Database


def migrate(source, target):
    if not target.postgres:
        raise RuntimeError('Destino precisa ser PostgreSQL.')
    original = sqlite3.connect(f'file:{source}?mode=ro', uri=True)
    try:
        with target:
            current = json.loads(target.execute('SELECT body FROM state WHERE id=1').fetchone()[0])
            if current != dict(chars={}, lobby=[], encounter=None) or any(
                target.execute(f'SELECT COUNT(*) FROM {t}').fetchone()[0]
                for t in ('inbox', 'outbox', 'character_events')):
                raise RuntimeError('Destino não está vazio; migração recusada para preservar dados.')
            body = original.execute('SELECT body FROM state WHERE id=1').fetchone()[0]
            target.execute('UPDATE state SET body=? WHERE id=1', (body,))
            for table, columns in [('inbox', ('id', 'received')),
                                   ('outbox', ('id', 'jid', 'body', 'attempts', 'retry_at', 'sent'))]:
                names = ','.join(columns)
                for row in original.execute(f'SELECT {names} FROM {table}'):
                    target.execute(f'INSERT INTO {table}({names}) VALUES({",".join("?" for _ in columns)})', row)
            available = {r[0] for r in original.execute("SELECT name FROM sqlite_master WHERE type='table'")}
            if 'character_events' in available:
                for row in original.execute('SELECT event_id,player_jid,created,summary,changes FROM character_events'):
                    target.execute('INSERT INTO character_events(event_id,player_jid,created,summary,changes) VALUES(?,?,?,?,?)', row)
            target.project(json.loads(body))
            target.execute("SELECT setval(pg_get_serial_sequence('outbox','id'), COALESCE(MAX(id),0)+1, false) FROM outbox")
            for table in ('inbox', 'outbox'):
                old = original.execute(f'SELECT COUNT(*) FROM {table}').fetchone()[0]
                new = target.execute(f'SELECT COUNT(*) FROM {table}').fetchone()[0]
                if old != new:
                    raise RuntimeError('Contagem divergente; transação será desfeita.')
        print('Migração concluída; snapshot, mensagens e fila preservados. SQLite original mantido.')
    finally:
        original.close()


if __name__ == '__main__':
    migrate(os.environ.get('RPG_DB', '/data/rpg.sqlite3'), Database(os.environ))
