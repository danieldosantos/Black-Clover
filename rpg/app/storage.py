"""PostgreSQL em produção; SQLite somente para simulação e compatibilidade."""
import json
import sqlite3
from pathlib import Path


class Database:
    def __init__(self, config):
        self.postgres = bool(config.get('DATABASE_URL'))
        if self.postgres:
            import psycopg
            self.connection = psycopg.connect(config['DATABASE_URL'], autocommit=True)
        else:
            path = config.get('RPG_DB', '/data/rpg.sqlite3')
            Path(path).parent.mkdir(parents=True, exist_ok=True)
            self.connection = sqlite3.connect(path, check_same_thread=False)
            self.connection.execute('PRAGMA journal_mode=WAL')
            self.connection.execute('PRAGMA foreign_keys=ON')
        serial = 'BIGSERIAL PRIMARY KEY' if self.postgres else 'INTEGER PRIMARY KEY'
        schema = f'''
            CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY CHECK(id=1), body TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS inbox (id TEXT PRIMARY KEY, received BIGINT NOT NULL);
            CREATE TABLE IF NOT EXISTS outbox (id {serial}, jid TEXT NOT NULL,
                body TEXT NOT NULL, attempts INTEGER DEFAULT 0, retry_at DOUBLE PRECISION DEFAULT 0, sent INTEGER DEFAULT 0);
            CREATE TABLE IF NOT EXISTS characters (player_jid TEXT PRIMARY KEY, sheet TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS inventory (player_jid TEXT NOT NULL, item TEXT NOT NULL,
                quantity INTEGER NOT NULL CHECK(quantity>=0), PRIMARY KEY(player_jid,item));
            CREATE TABLE IF NOT EXISTS character_events (id {serial}, event_id TEXT NOT NULL,
                player_jid TEXT NOT NULL, created BIGINT NOT NULL, summary TEXT NOT NULL,
                changes TEXT NOT NULL, UNIQUE(event_id,player_jid));
            CREATE INDEX IF NOT EXISTS character_events_player ON character_events(player_jid,id);
            CREATE TABLE IF NOT EXISTS squads (id TEXT PRIMARY KEY, name TEXT NOT NULL,
                fame INTEGER NOT NULL DEFAULT 0, merits INTEGER NOT NULL DEFAULT 0, stars INTEGER NOT NULL DEFAULT 0);
            CREATE TABLE IF NOT EXISTS quests (id TEXT PRIMARY KEY, title TEXT NOT NULL, min_level INTEGER NOT NULL,
                min_party INTEGER NOT NULL, difficulty TEXT NOT NULL, fame INTEGER NOT NULL,
                merits INTEGER NOT NULL, stars INTEGER NOT NULL, objective TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS squad_members (player_jid TEXT PRIMARY KEY, squad_id TEXT NOT NULL REFERENCES squads(id));
            CREATE TABLE IF NOT EXISTS quest_runs (id TEXT PRIMARY KEY, quest_id TEXT NOT NULL REFERENCES quests(id),
                squad_id TEXT NOT NULL REFERENCES squads(id), status TEXT NOT NULL, members TEXT NOT NULL,
                rewards TEXT NOT NULL, awarded INTEGER NOT NULL DEFAULT 0);
            CREATE TABLE IF NOT EXISTS squad_awards (run_id TEXT NOT NULL REFERENCES quest_runs(id),
                squad_id TEXT NOT NULL REFERENCES squads(id), fame INTEGER NOT NULL, merits INTEGER NOT NULL, stars INTEGER NOT NULL,
                PRIMARY KEY(run_id,squad_id));
            CREATE TABLE IF NOT EXISTS quest_run_squads (run_id TEXT NOT NULL REFERENCES quest_runs(id),
                squad_id TEXT NOT NULL REFERENCES squads(id), members TEXT NOT NULL,
                fame INTEGER NOT NULL, merits INTEGER NOT NULL, stars INTEGER NOT NULL,
                PRIMARY KEY(run_id,squad_id));
            CREATE TABLE IF NOT EXISTS character_careers (player_jid TEXT PRIMARY KEY,
                rank_index INTEGER NOT NULL, rank_name TEXT NOT NULL, magic_stage INTEGER NOT NULL,
                arcane INTEGER NOT NULL, details TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS command_offices (id TEXT PRIMARY KEY, player_jid TEXT NOT NULL UNIQUE);
        '''
        for statement in schema.split(';'):
            if statement.strip():
                self.execute(statement)
        self.execute('INSERT INTO state(id,body) VALUES(1,?) ON CONFLICT(id) DO NOTHING',
                     (json.dumps(dict(chars={}, lobby=[], encounter=None)),))
        from quests import SQUADS, QUESTS
        for sid, name in SQUADS:
            self.execute('INSERT INTO squads(id,name) VALUES(?,?) ON CONFLICT(id) DO NOTHING', (sid, name))
        for q in QUESTS:
            self.execute('INSERT INTO quests(id,title,min_level,min_party,difficulty,fame,merits,stars,objective) '
                         'VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING', q)
        self.commit()
        self.upgrade_squad_awards()

    def upgrade_squad_awards(self):
        """Preserva o ledger antigo e permite uma concessão por missão/esquadrão."""
        if self.postgres:
            count = self.execute("SELECT COUNT(*) FROM information_schema.key_column_usage k "
                                 "JOIN information_schema.table_constraints c ON k.constraint_name=c.constraint_name "
                                 "AND k.constraint_schema=c.constraint_schema AND k.table_name=c.table_name "
                                 "WHERE c.table_schema=current_schema() AND c.table_name='squad_awards' "
                                 "AND c.constraint_type='PRIMARY KEY'").fetchone()[0]
        else:
            count = sum(bool(row[5]) for row in self.execute('PRAGMA table_info(squad_awards)').fetchall())
        if count == 1:
            with self:
                self.execute('CREATE TABLE squad_awards_next (run_id TEXT NOT NULL REFERENCES quest_runs(id), '
                             'squad_id TEXT NOT NULL REFERENCES squads(id), fame INTEGER NOT NULL, '
                             'merits INTEGER NOT NULL, stars INTEGER NOT NULL, PRIMARY KEY(run_id,squad_id))')
                self.execute('INSERT INTO squad_awards_next SELECT run_id,squad_id,fame,merits,stars FROM squad_awards')
                self.execute('DROP TABLE squad_awards')
                self.execute('ALTER TABLE squad_awards_next RENAME TO squad_awards')

    def execute(self, sql, args=()):
        if self.postgres:
            sql = sql.replace('?', '%s').replace('BEGIN IMMEDIATE', 'BEGIN')
            if sql == 'SELECT body FROM state WHERE id=1':
                sql += ' FOR UPDATE'
        return self.connection.execute(sql, args)

    def commit(self):
        self.connection.commit()

    def rollback(self):
        self.connection.rollback()

    def close(self):
        self.connection.close()

    def __enter__(self):
        self.execute('BEGIN IMMEDIATE')
        return self

    def __exit__(self, kind, value, trace):
        self.rollback() if kind else self.commit()

    def project(self, state):
        from progression import RANKS
        self.execute('DELETE FROM command_offices')
        for key, uid in state.get('offices', {}).items():
            self.execute('INSERT INTO command_offices(id,player_jid) VALUES(?,?)', (key, uid))
        for sid, squad in state.get('squads', {}).items():
            self.execute('UPDATE squads SET fame=?,merits=?,stars=? WHERE id=?',
                         (squad['fame'], squad['merits'], squad['stars'], sid))
        for run in state.get('quest_runs', {}).values():
            from quests import participation
            self.execute('INSERT INTO quest_runs(id,quest_id,squad_id,status,members,rewards,awarded) VALUES(?,?,?,?,?,?,?) '
                         'ON CONFLICT(id) DO UPDATE SET status=excluded.status,awarded=excluded.awarded',
                         (run['id'], run['quest_id'], run['squad_id'], run['status'], json.dumps(run['members']),
                          json.dumps(run['rewards']), int(run['awarded'])))
            for sid, share in participation(run).items():
                self.execute('INSERT INTO quest_run_squads(run_id,squad_id,members,fame,merits,stars) '
                             'VALUES(?,?,?,?,?,?) ON CONFLICT(run_id,squad_id) DO NOTHING',
                             (run['id'], sid, json.dumps(share['members']), share['fame'], share['merits'], share['stars']))
            awards = run.get('awards', {run['squad_id']: run['rewards']} if run['awarded'] else {})
            for sid, share in awards.items():
                self.execute('INSERT INTO squad_awards(run_id,squad_id,fame,merits,stars) VALUES(?,?,?,?,?) '
                             'ON CONFLICT(run_id,squad_id) DO NOTHING', (run['id'], sid, share['fame'], share['merits'], share['stars']))
        for uid, char in state['chars'].items():
            r = char.get('career', {})
            rank = r.get('rank', 0)
            self.execute('INSERT INTO character_careers(player_jid,rank_index,rank_name,magic_stage,arcane,details) '
                         'VALUES(?,?,?,?,?,?) ON CONFLICT(player_jid) DO UPDATE SET rank_index=excluded.rank_index, '
                         'rank_name=excluded.rank_name,magic_stage=excluded.magic_stage,arcane=excluded.arcane,details=excluded.details',
                         (uid, rank, RANKS[rank][0], r.get('stage', 9), int(r.get('arcane', False)), json.dumps(r)))
            if char.get('squad'):
                self.execute('INSERT INTO squad_members(player_jid,squad_id) VALUES(?,?) '
                             'ON CONFLICT(player_jid) DO UPDATE SET squad_id=excluded.squad_id', (uid, char['squad']))
            self.execute('INSERT INTO characters(player_jid,sheet) VALUES(?,?) '
                         'ON CONFLICT(player_jid) DO UPDATE SET sheet=excluded.sheet',
                         (uid, json.dumps(char, ensure_ascii=False)))
            self.execute('DELETE FROM inventory WHERE player_jid=?', (uid,))
            for item, count in char.get('inventory', {}).items():
                self.execute('INSERT INTO inventory(player_jid,item,quantity) VALUES(?,?,?)',
                             (uid, item, count))
            self.execute('INSERT INTO inventory(player_jid,item,quantity) VALUES(?,?,?)',
                         (uid, 'moedas', char.get('coins', 0)))

    def record(self, before, after, event_id, actor, command, timestamp):
        old_e, new_e = before.get('encounter'), after.get('encounter')
        damage = 0
        if old_e and new_e and old_e.get('members') == new_e.get('members') and command.startswith('/acao '):
            damage = sum(max(0, a['hp'] - b['hp']) for a, b in zip(old_e['enemies'], new_e['enemies']))
        for uid, char in after['chars'].items():
            old = before['chars'].get(uid, {})
            changes = {k: {'before': old.get(k), 'after': v} for k, v in char.items() if old.get(k) != v}
            if uid == actor and damage:
                changes['damage_caused'] = damage
            if not changes:
                continue
            self.execute('INSERT INTO character_events(event_id,player_jid,created,summary,changes) VALUES(?,?,?,?,?) '
                         'ON CONFLICT(event_id,player_jid) DO NOTHING',
                         (event_id, uid, timestamp, command.split(' ')[0], json.dumps(changes, ensure_ascii=False)))
        self.project(after)
