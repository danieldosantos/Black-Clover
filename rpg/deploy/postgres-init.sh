#!/bin/sh
set -eu
psql --username "$POSTGRES_USER" --dbname postgres --set ON_ERROR_STOP=1 --set rpg_password="$RPG_DB_PASSWORD" --set evo_password="$EVOLUTION_DB_PASSWORD" <<'SQL'
SELECT format('CREATE ROLE clover_rpg LOGIN PASSWORD %L', :'rpg_password') \gexec
SELECT format('CREATE ROLE clover_evolution LOGIN PASSWORD %L', :'evo_password') \gexec
CREATE DATABASE black_clover_rpg OWNER clover_rpg;
CREATE DATABASE clover_evolution OWNER clover_evolution;
SQL
