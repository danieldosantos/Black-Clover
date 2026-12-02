#!/usr/bin/env python3
"""Cria .env inicial sem mostrar senhas e sem substituir configuração existente."""
from pathlib import Path
import os,secrets
root=Path(__file__).resolve().parent;target=root/'.env'
if target.exists():raise SystemExit('.env já existe; revise-o sem sobrescrever as credenciais do banco.')
keys={'POSTGRES_PASSWORD','RPG_DB_PASSWORD','EVOLUTION_DB_PASSWORD','EVOLUTION_API_KEY','WEBHOOK_SECRET','NODE_RED_CREDENTIAL_SECRET','TUXTECH_EDITOR_PASSWORD'}
lines=[]
for line in (root/'.env.example').read_text().splitlines():
 name=line.partition('=')[0]
 lines.append(name+'='+secrets.token_hex(32) if name in keys else line)
fd=os.open(target,os.O_WRONLY|os.O_CREAT|os.O_EXCL,0o600)
with os.fdopen(fd,'w') as f:f.write('\n'.join(lines)+'\n')
print('Configuração criada em rpg/deploy/.env; senhas não exibidas. Configure instância, provedores, administradores e grupos.')
