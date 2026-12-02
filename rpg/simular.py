"""Simulador local, isolado do banco e do WhatsApp reais."""
import json
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent / 'app'))
from service import Service

with tempfile.TemporaryDirectory() as folder:
    service = Service(dict(RPG_DB=folder + '/demo.sqlite3', RULESET_APPROVED='true',
                           SHEETS_GROUP_JID='fichas@g.us', ADVENTURE_GROUP_JID='aventura@g.us',
                           EVOLUTION_INSTANCE='demo', ADMIN_JIDS='jogador@s.whatsapp.net'))
    print('Demo isolada. Digite ficha ou aventura para trocar grupo; /ajuda para comandos; sair para fechar.')
    group = 'fichas@g.us'
    sequence = 0
    while True:
        try:
            text = input(group + '> ')
        except (EOFError, KeyboardInterrupt):
            break
        if text == 'sair':
            break
        if text in ('ficha', 'aventura'):
            group = 'fichas@g.us' if text == 'ficha' else 'aventura@g.us'
            continue
        sequence += 1
        service.receive(dict(instance='demo', event='messages.upsert', data=dict(
            key=dict(id=str(sequence), remoteJid=group, participant='jogador@s.whatsapp.net', fromMe=False),
            message=dict(conversation=text))))
        row = service.db.execute('SELECT body FROM outbox ORDER BY id DESC LIMIT 1').fetchone()
        print(row[0] if row else 'Use um comando começando com /.')
