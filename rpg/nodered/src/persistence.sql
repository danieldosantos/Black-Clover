-- Executado pelo nó "Preparar PostgreSQL". O banco é exclusivo do RPG.
BEGIN;
CREATE TABLE IF NOT EXISTS state(id INTEGER PRIMARY KEY CHECK(id=1),body TEXT NOT NULL);
-- Cache gerado do snapshot, compartilhado pelas projeções AFTER UPDATE.
ALTER TABLE state ADD COLUMN IF NOT EXISTS body_parsed JSONB GENERATED ALWAYS AS (body::jsonb) STORED;
CREATE TABLE IF NOT EXISTS inbox(id TEXT PRIMARY KEY,received BIGINT NOT NULL);
CREATE TABLE IF NOT EXISTS outbox(id BIGSERIAL PRIMARY KEY,jid TEXT NOT NULL,body TEXT NOT NULL,attempts INTEGER DEFAULT 0,retry_at DOUBLE PRECISION DEFAULT 0,sent INTEGER DEFAULT 0);
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS agent TEXT NOT NULL DEFAULT 'mestre';
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS lease_until DOUBLE PRECISION NOT NULL DEFAULT 0;
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS narration TEXT NOT NULL DEFAULT '';
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS event_id TEXT;
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS sent_at TIMESTAMPTZ;
CREATE UNIQUE INDEX IF NOT EXISTS outbox_event_once ON outbox(event_id) WHERE event_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS characters(player_jid TEXT PRIMARY KEY,sheet TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS inventory(player_jid TEXT NOT NULL,item TEXT NOT NULL,quantity INTEGER NOT NULL CHECK(quantity>=0),PRIMARY KEY(player_jid,item));
CREATE TABLE IF NOT EXISTS character_events(id BIGSERIAL PRIMARY KEY,event_id TEXT NOT NULL,player_jid TEXT NOT NULL,created BIGINT NOT NULL,summary TEXT NOT NULL,changes TEXT NOT NULL,UNIQUE(event_id,player_jid));
CREATE INDEX IF NOT EXISTS character_events_player ON character_events(player_jid,id);
CREATE TABLE IF NOT EXISTS squads(id TEXT PRIMARY KEY,name TEXT NOT NULL,fame INTEGER NOT NULL DEFAULT 0,merits INTEGER NOT NULL DEFAULT 0,stars INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS quests(id TEXT PRIMARY KEY,title TEXT NOT NULL,min_level INTEGER NOT NULL,min_party INTEGER NOT NULL,difficulty TEXT NOT NULL,fame INTEGER NOT NULL,merits INTEGER NOT NULL,stars INTEGER NOT NULL,objective TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS squad_members(player_jid TEXT PRIMARY KEY,squad_id TEXT NOT NULL REFERENCES squads(id));
CREATE TABLE IF NOT EXISTS quest_runs(id TEXT PRIMARY KEY,quest_id TEXT NOT NULL REFERENCES quests(id),squad_id TEXT NOT NULL REFERENCES squads(id),status TEXT NOT NULL,members TEXT NOT NULL,rewards TEXT NOT NULL,awarded INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS quest_run_squads(run_id TEXT NOT NULL REFERENCES quest_runs(id),squad_id TEXT NOT NULL REFERENCES squads(id),members TEXT NOT NULL,fame INTEGER NOT NULL,merits INTEGER NOT NULL,stars INTEGER NOT NULL,PRIMARY KEY(run_id,squad_id));
CREATE TABLE IF NOT EXISTS squad_awards(run_id TEXT NOT NULL REFERENCES quest_runs(id),squad_id TEXT NOT NULL REFERENCES squads(id),fame INTEGER NOT NULL,merits INTEGER NOT NULL,stars INTEGER NOT NULL,PRIMARY KEY(run_id,squad_id));
DO $upgrade$
DECLARE old_key TEXT; key_size INTEGER;
BEGIN
 SELECT c.conname, cardinality(c.conkey) INTO old_key,key_size FROM pg_constraint c
 WHERE c.conrelid='squad_awards'::regclass AND c.contype='p';
 IF key_size=1 THEN
  EXECUTE format('ALTER TABLE squad_awards DROP CONSTRAINT %I',old_key);
  ALTER TABLE squad_awards ADD PRIMARY KEY(run_id,squad_id);
 END IF;
END $upgrade$;
CREATE TABLE IF NOT EXISTS character_careers(player_jid TEXT PRIMARY KEY,rank_index INTEGER NOT NULL,rank_name TEXT NOT NULL,magic_stage INTEGER NOT NULL,arcane INTEGER NOT NULL,details TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS command_offices(id TEXT PRIMARY KEY,player_jid TEXT NOT NULL UNIQUE);
-- Valores derivados, sempre atualizados ao mudar nível ou atributos, inclusive fichas antigas.
CREATE OR REPLACE VIEW character_combat_stats AS
 WITH base AS(SELECT player_jid,sheet::JSONB c,
  least(6,greatest(2,2+floor((COALESCE((sheet::JSONB->>'level')::INTEGER,1)-1)/20.0)))::INTEGER AS training
  FROM characters)
 SELECT player_jid,training,
  COALESCE((c->'stats'->>'F')::INTEGER,0)+training AS physical_attack,
  COALESCE((c->'stats'->>'P')::INTEGER,0)+training+CASE WHEN COALESCE((c->'career'->>'stage')::int,9)<=1 THEN 1 ELSE 0 END AS magic_attack,
  10+COALESCE((c->'stats'->>'D')::INTEGER,0)+training AS physical_defense,
  10+COALESCE((c->'stats'->>'I')::INTEGER,0)+training+CASE WHEN COALESCE((c->'career'->>'stage')::int,9)<=5 THEN 1 ELSE 0 END AS magic_defense FROM base;
INSERT INTO state VALUES(1,'{"chars":{},"lobby":[],"encounter":null}') ON CONFLICT(id) DO NOTHING;

-- A ficha e seu inventário são projetados na mesma transação, por identidade.
CREATE OR REPLACE FUNCTION rpg_sync_player_sheet(p_uid TEXT,p_sheet JSONB,p_old JSONB) RETURNS VOID LANGUAGE plpgsql AS $sheet$
DECLARE stock JSONB;
BEGIN
 IF p_sheet IS NULL THEN
  DELETE FROM inventory WHERE player_jid=p_uid;
  DELETE FROM characters WHERE player_jid=p_uid;
  RETURN;
 END IF;

 INSERT INTO characters AS c(player_jid,sheet) VALUES(p_uid,p_sheet::text)
 ON CONFLICT(player_jid) DO UPDATE SET sheet=EXCLUDED.sheet
 WHERE c.sheet::jsonb IS DISTINCT FROM EXCLUDED.sheet::jsonb;

 IF p_old IS NOT NULL AND p_sheet->'inventory' IS NOT DISTINCT FROM p_old->'inventory'
    AND p_sheet->'coins' IS NOT DISTINCT FROM p_old->'coins' THEN RETURN; END IF;

 stock=COALESCE(NULLIF(p_sheet->'inventory','null'::jsonb),'{}'::jsonb)
       ||jsonb_build_object('moedas',COALESCE((p_sheet->>'coins')::int,0));
 DELETE FROM inventory WHERE player_jid=p_uid AND NOT(stock ? item);
 INSERT INTO inventory AS i(player_jid,item,quantity)
 SELECT p_uid,key,value::int FROM jsonb_each_text(stock)
 ON CONFLICT(player_jid,item) DO UPDATE SET quantity=EXCLUDED.quantity
 WHERE i.quantity IS DISTINCT FROM EXCLUDED.quantity;
END $sheet$;

CREATE OR REPLACE FUNCTION rpg_sync_player_sheets() RETURNS TRIGGER LANGUAGE plpgsql AS $sheets$
DECLARE previous JSONB=OLD.body_parsed->'chars'; current_sheets JSONB=NEW.body_parsed->'chars';
        uid TEXT; current_sheet JSONB; old_sheet JSONB;
BEGIN
 IF current_sheets IS NOT DISTINCT FROM previous THEN RETURN NEW; END IF;
 FOR uid,current_sheet,old_sheet IN
  SELECT COALESCE(c.key,p.key),c.value,p.value
  FROM jsonb_each(COALESCE(current_sheets,'{}')) AS c
  FULL JOIN jsonb_each(COALESCE(previous,'{}')) AS p USING(key)
  WHERE c.value IS DISTINCT FROM p.value
  ORDER BY COALESCE(c.key,p.key)
 LOOP
  PERFORM rpg_sync_player_sheet(uid,current_sheet,old_sheet);
 END LOOP;
 RETURN NEW;
END $sheets$;

DROP TRIGGER IF EXISTS rpg_sync_player_sheets_state ON state;
CREATE TRIGGER rpg_sync_player_sheets_state AFTER UPDATE OF body ON state
 FOR EACH ROW EXECUTE FUNCTION rpg_sync_player_sheets();
-- Reconciliar fichas existentes com o mesmo bloqueio usado pelos comandos.
DO $backfill$
DECLARE current_sheets JSONB; uid TEXT; current_sheet JSONB;
BEGIN
 SELECT body::jsonb->'chars' INTO current_sheets FROM state WHERE id=1 FOR UPDATE;
 FOR uid,current_sheet IN SELECT key,value FROM jsonb_each(COALESCE(current_sheets,'{}')) ORDER BY key LOOP
  PERFORM rpg_sync_player_sheet(uid,current_sheet,NULL);
 END LOOP;
END $backfill$;

-- Sem regras narrativas aqui: somente persistência e projeções transacionais.
CREATE OR REPLACE FUNCTION rpg_flow_project(p_state JSONB,p_rank_names JSONB,p_previous JSONB) RETURNS VOID LANGUAGE plpgsql AS $body$
DECLARE v_key TEXT; v_char JSONB; v_r JSONB; v_run JSONB; v_share JSONB; v_awards JSONB; v_squad JSONB; v_item TEXT; v_rank INTEGER;
BEGIN
 -- A conta pode ganhar uma nova ficha; retire apenas as projeções da encarnação perdida.
 DELETE FROM inventory i WHERE (p_state->'demonic_retirements') ? i.player_jid AND NOT ((p_state->'chars') ? i.player_jid);
 DELETE FROM squad_members m WHERE (p_state->'demonic_retirements') ? m.player_jid AND NOT ((p_state->'chars') ? m.player_jid);
 DELETE FROM character_careers c WHERE (p_state->'demonic_retirements') ? c.player_jid AND NOT ((p_state->'chars') ? c.player_jid);
 DELETE FROM characters c WHERE (p_state->'demonic_retirements') ? c.player_jid AND NOT ((p_state->'chars') ? c.player_jid);
 UPDATE character_events c SET player_jid='vessel:'||(p_state->'demonic_retirements'->c.player_jid->>'id')
 WHERE (p_state->'demonic_retirements') ? c.player_jid AND NOT ((p_state->'chars') ? c.player_jid);
 IF p_previous->'offices' IS DISTINCT FROM p_state->'offices' OR p_previous IS NULL THEN
 DELETE FROM command_offices;
 FOR v_key,v_char IN SELECT * FROM jsonb_each(COALESCE(p_state->'offices','{}')) LOOP
  INSERT INTO command_offices VALUES(v_key,v_char#>>'{}');
 END LOOP;
 END IF;
 FOR v_key,v_squad IN SELECT * FROM jsonb_each(COALESCE(p_state->'squads','{}')) WHERE value IS DISTINCT FROM p_previous->'squads'->key LOOP
  UPDATE squads SET fame=(v_squad->>'fame')::INTEGER,merits=(v_squad->>'merits')::INTEGER,stars=(v_squad->>'stars')::INTEGER WHERE id=v_key;
 END LOOP;
 FOR v_key,v_run IN SELECT * FROM jsonb_each(COALESCE(p_state->'quest_runs','{}')) WHERE value IS DISTINCT FROM p_previous->'quest_runs'->key LOOP
  IF (COALESCE((v_run->'rewards'->>'festival')::BOOLEAN,FALSE) AND v_run->'festival_ref' IS NOT NULL AND v_run->>'quest_id' LIKE 'EV-%') OR (v_run->'rewards'->'personal_awakening'->>'owner' IS NOT NULL AND v_run->>'quest_id' ~ '^DP[A-F0-9]{12}-L(30|60|90)$') OR (v_run->'rewards'->'renewal'->>'version'='1' AND v_run->>'quest_id' ~ '^[QRO][0-9]{2}-N[0-9]{6,}$' AND v_run->'rewards'->>'template_id'=split_part(v_run->>'quest_id','-N',1)) THEN
   INSERT INTO quests(id,title,min_level,min_party,difficulty,fame,merits,stars,objective) VALUES(v_run->>'quest_id',v_run->'rewards'->>'title',(v_run->'rewards'->>'min_level')::INTEGER,(v_run->'rewards'->>'min_party')::INTEGER,v_run->'rewards'->>'difficulty',(v_run->'rewards'->>'fame')::INTEGER,(v_run->'rewards'->>'merits')::INTEGER,(v_run->'rewards'->>'stars')::INTEGER,v_run->'rewards'->>'objective') ON CONFLICT(id) DO NOTHING;
  END IF;
  INSERT INTO quest_runs(id,quest_id,squad_id,status,members,rewards,awarded) VALUES(v_key,v_run->>'quest_id',v_run->>'squad_id',v_run->>'status',(v_run->'members')::TEXT,(v_run->'rewards')::TEXT,CASE WHEN (v_run->>'awarded')::BOOLEAN THEN 1 ELSE 0 END)
   ON CONFLICT(id) DO UPDATE SET status=EXCLUDED.status,awarded=EXCLUDED.awarded;
  FOR v_item,v_share IN SELECT * FROM jsonb_each(COALESCE(v_run->'squads',jsonb_build_object(v_run->>'squad_id',(v_run->'rewards')||jsonb_build_object('members',v_run->'members')))) LOOP
   INSERT INTO quest_run_squads VALUES(v_key,v_item,(v_share->'members')::TEXT,(v_share->>'fame')::INTEGER,(v_share->>'merits')::INTEGER,(v_share->>'stars')::INTEGER) ON CONFLICT(run_id,squad_id) DO NOTHING;
  END LOOP;
  v_awards=COALESCE(v_run->'awards',CASE WHEN (v_run->>'awarded')::BOOLEAN THEN jsonb_build_object(v_run->>'squad_id',v_run->'rewards') ELSE '{}'::JSONB END);
  FOR v_item,v_share IN SELECT * FROM jsonb_each(v_awards) LOOP
   INSERT INTO squad_awards VALUES(v_key,v_item,(v_share->>'fame')::INTEGER,(v_share->>'merits')::INTEGER,(v_share->>'stars')::INTEGER) ON CONFLICT(run_id,squad_id) DO NOTHING;
  END LOOP;
 END LOOP;
 FOR v_key,v_char IN SELECT * FROM jsonb_each(p_state->'chars') WHERE value IS DISTINCT FROM p_previous->'chars'->key LOOP
  IF p_previous IS NULL THEN PERFORM rpg_sync_player_sheet(v_key,v_char,NULL); END IF;
  v_r=COALESCE(v_char->'career','{}');v_rank=COALESCE((v_r->>'rank')::INTEGER,0);
  INSERT INTO character_careers VALUES(v_key,v_rank,p_rank_names->>v_rank,COALESCE((v_r->>'stage')::INTEGER,9),CASE WHEN COALESCE((v_r->>'arcane')::BOOLEAN,FALSE) THEN 1 ELSE 0 END,v_r::TEXT)
    ON CONFLICT(player_jid) DO UPDATE SET rank_index=EXCLUDED.rank_index,rank_name=EXCLUDED.rank_name,magic_stage=EXCLUDED.magic_stage,arcane=EXCLUDED.arcane,details=EXCLUDED.details;
  IF v_char->>'squad' IS NOT NULL THEN
   INSERT INTO squad_members VALUES(v_key,v_char->>'squad') ON CONFLICT(player_jid) DO UPDATE SET squad_id=EXCLUDED.squad_id;
  END IF;
 END LOOP;
END $body$;

CREATE OR REPLACE FUNCTION rpg_flow_project(p_state JSONB,p_rank_names JSONB) RETURNS VOID LANGUAGE sql AS $$
 SELECT rpg_flow_project(p_state,p_rank_names,NULL::jsonb)
$$;

-- Consultas usam um snapshot e a mesma fila de saída, sem tomar o bloqueio de state.
CREATE OR REPLACE FUNCTION rpg_flow_read_reply(p_expected TEXT,p_event TEXT,p_uid TEXT,p_jid TEXT,p_reply TEXT) RETURNS TEXT LANGUAGE plpgsql AS $$
BEGIN
 LOCK TABLE outbox IN ROW EXCLUSIVE MODE;
 IF EXISTS(SELECT 1 FROM inbox WHERE id=p_event) THEN RETURN 'duplicate'; END IF;
 IF (SELECT body FROM state WHERE id=1) IS DISTINCT FROM p_expected THEN RETURN 'retry'; END IF;
 INSERT INTO inbox VALUES(p_event,floor(EXTRACT(EPOCH FROM clock_timestamp()))::BIGINT) ON CONFLICT DO NOTHING;
 IF NOT FOUND THEN RETURN 'duplicate'; END IF;
 IF p_reply<>'' THEN INSERT INTO outbox(jid,body,agent,event_id,actor_jid) VALUES(p_jid,p_reply,'admin',p_event,p_uid); END IF;
 RETURN 'accepted';
END $$;

CREATE OR REPLACE FUNCTION rpg_flow_commit(p_expected TEXT,p_state TEXT,p_event TEXT,p_uid TEXT,p_jid TEXT,p_reply TEXT,p_agent TEXT,p_changes JSONB,p_ranks JSONB) RETURNS TEXT LANGUAGE plpgsql AS $body$
DECLARE v_current TEXT; v_change JSONB; v_time BIGINT; before_lock BIGINT; after_lock BIGINT; after_project BIGINT;
        expected_state JSONB; next_state JSONB;
BEGIN
 IF EXISTS(SELECT 1 FROM inbox WHERE id=p_event) THEN RETURN 'duplicate'; END IF;
 expected_state=p_expected::jsonb;
 next_state=p_state::jsonb;
 before_lock=floor(EXTRACT(EPOCH FROM clock_timestamp())*1000)::bigint;
 IF next_state IS DISTINCT FROM expected_state THEN
  -- Only actions that change the campaign need to serialize on its snapshot.
  -- The predicate avoids locking an already stale version and is rechecked after a concurrent update.
  SELECT body INTO v_current FROM state WHERE id=1 AND body=p_expected FOR NO KEY UPDATE;
  IF NOT FOUND THEN
   IF EXISTS(SELECT 1 FROM inbox WHERE id=p_event) THEN RETURN 'duplicate'; END IF;
   RETURN 'retry';
  END IF;
 ELSE
  -- Match the read-reply path and coordinate with /delete before claiming the event.
  LOCK TABLE outbox IN ROW EXCLUSIVE MODE;
  SELECT body INTO v_current FROM state WHERE id=1;
  IF v_current IS DISTINCT FROM p_expected THEN
   IF EXISTS(SELECT 1 FROM inbox WHERE id=p_event) THEN RETURN 'duplicate'; END IF;
   RETURN 'retry';
  END IF;
 END IF;
 after_lock=floor(EXTRACT(EPOCH FROM clock_timestamp())*1000)::bigint;
 v_time=floor(EXTRACT(EPOCH FROM clock_timestamp()))::BIGINT;

 -- Reserve the webhook before effects. Any later failure rolls this back with the action.
 INSERT INTO inbox VALUES(p_event,v_time) ON CONFLICT DO NOTHING;
 IF NOT FOUND THEN RETURN 'duplicate'; END IF;

 IF next_state IS DISTINCT FROM expected_state THEN
  UPDATE state SET body=p_state WHERE id=1;
  PERFORM rpg_flow_project(next_state,p_ranks,expected_state);
 END IF;
 after_project=floor(EXTRACT(EPOCH FROM clock_timestamp())*1000)::bigint;
 IF p_event ~ '^[a-f0-9]{64}$' AND to_regclass('rpg_pipeline_events') IS NOT NULL THEN
  INSERT INTO rpg_pipeline_events AS metric(id,group_jid,stages,updated_at)
  VALUES(p_event,p_jid,jsonb_build_object(
   'db_lock',jsonb_build_object('status','concluido','first_at',before_lock,'at',after_lock),
   'db_projection',jsonb_build_object('status','concluido','first_at',after_lock,'at',after_project)
  ),after_project)
  ON CONFLICT(id) DO UPDATE SET stages=metric.stages||EXCLUDED.stages,updated_at=greatest(metric.updated_at,EXCLUDED.updated_at);
 END IF;
 FOR v_change IN SELECT * FROM jsonb_array_elements(p_changes) LOOP
  INSERT INTO character_events(event_id,player_jid,created,summary,changes) VALUES(p_event,v_change->>'player_jid',v_time,v_change->>'summary',(v_change->'changes')::TEXT) ON CONFLICT(event_id,player_jid) DO NOTHING;
 END LOOP;
 IF p_reply<>'' THEN INSERT INTO outbox(jid,body,agent,event_id) VALUES(p_jid,p_reply,p_agent,p_event); END IF;
 RETURN 'accepted';
END $body$;
COMMIT;
