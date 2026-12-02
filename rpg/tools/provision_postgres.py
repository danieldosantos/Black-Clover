"""Cria banco/usuário próprios no PostgreSQL existente, sem exibir segredos."""
import json
import secrets
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ENV = ROOT / '.env'
PG = 'tuxtech-erp-postgres_erp-1'


def main():
    content = ENV.read_text()
    if any(line.startswith('DATABASE_URL=') and line.split('=', 1)[1].strip() for line in content.splitlines()):
        print('DATABASE_URL já configurada; nenhum usuário ou banco alterado.')
        return
    info = json.loads(subprocess.check_output(['docker', 'inspect', PG]))[0]
    variables = dict(v.split('=', 1) for v in info['Config']['Env'] if '=' in v)
    owner = variables.get('POSTGRES_USER', 'postgres')

    def sql(statement):
        p = subprocess.run(['docker', 'exec', '-i', PG, 'psql', '-X', '-U', owner,
                            '-d', 'postgres', '-At', '-v', 'ON_ERROR_STOP=1'],
                           input=statement, text=True, capture_output=True)
        if p.returncode:
            raise RuntimeError('Falha na operação PostgreSQL; saída suprimida para proteger credenciais.')
        return p.stdout.strip()

    exists = sql("SELECT EXISTS(SELECT 1 FROM pg_database WHERE datname='black_clover_rpg') OR EXISTS(SELECT 1 FROM pg_roles WHERE rolname='black_clover_rpg_app');")
    if exists != 'f':
        raise RuntimeError('Banco ou usuário já existe sem configuração local. Operação interrompida para preservar dados.')
    password = secrets.token_hex(32)
    sql(f"CREATE ROLE black_clover_rpg_app LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION PASSWORD '{password}';")
    sql('CREATE DATABASE black_clover_rpg OWNER black_clover_rpg_app;')
    sql('REVOKE ALL ON DATABASE black_clover_rpg FROM PUBLIC;')
    url = f'postgresql://black_clover_rpg_app:{password}@postgres_erp:5432/black_clover_rpg'
    lines = [line for line in content.splitlines() if not line.startswith('DATABASE_URL=')]
    ENV.write_text('\n'.join(lines) + '\nDATABASE_URL=' + url + '\n')
    ENV.chmod(0o600)
    print('Banco black_clover_rpg e usuário próprio criados. Credencial salva somente no .env protegido.')


if __name__ == '__main__':
    main()
