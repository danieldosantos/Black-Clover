-- Histórico de tentativas e planos/recompensas de masmorras, derivado do snapshot atômico.
BEGIN;
CREATE TABLE IF NOT EXISTS dungeon_attempts(slot TEXT PRIMARY KEY,details JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS dungeon_runs(id TEXT PRIMARY KEY,tier INTEGER NOT NULL CHECK(tier BETWEEN 1 AND 3),status TEXT NOT NULL,details JSONB NOT NULL);
-- Os catálogos congelados são necessários durante o combate. Após o fim,
-- mantemos a cópia integral em dungeon_runs e somente os dados operacionais
-- no snapshot carregado por cada comando de todos os canais.
CREATE OR REPLACE FUNCTION rpg_dungeon_snapshot_catalogs(p_snapshot JSONB) RETURNS JSONB
LANGUAGE sql IMMUTABLE AS $$
 SELECT COALESCE(jsonb_object_agg(key,value),'{}'::jsonb)
 FROM jsonb_each(CASE WHEN jsonb_typeof(p_snapshot)='object' THEN p_snapshot ELSE '{}'::jsonb END)
 WHERE key IN ('nature_catalog','specialization_catalog','unique_magic_catalog',
               'battle_condition_rules','battle_condition_catalog','element_effect_rules',
               'magic_family_catalog')
$$;
CREATE OR REPLACE FUNCTION rpg_dungeon_keep_catalogs(p_stored JSONB,p_run JSONB) RETURNS JSONB
LANGUAGE sql IMMUTABLE AS $$
 SELECT CASE WHEN jsonb_typeof(p_run->'encounter_final')='object'
   THEN jsonb_set(p_run,'{encounter_final}',
     rpg_dungeon_snapshot_catalogs(p_stored->'encounter_final')||(p_run->'encounter_final'))
   ELSE p_run END
$$;
CREATE OR REPLACE FUNCTION rpg_dungeon_compact_closed_runs() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE snapshot JSONB; runs JSONB; run_id TEXT; run_data JSONB; catalogs JSONB; changed BOOLEAN=FALSE;
BEGIN
 snapshot=NEW.body::jsonb;
 runs=snapshot->'dungeons'->'runs';
 IF jsonb_typeof(runs) IS DISTINCT FROM 'object' THEN RETURN NEW; END IF;
 FOR run_id,run_data IN SELECT key,value FROM jsonb_each(runs)
   WHERE value->>'status' IN ('completed','failed') AND jsonb_typeof(value->'encounter_final')='object'
 LOOP
  catalogs=rpg_dungeon_snapshot_catalogs(run_data->'encounter_final');
  IF catalogs='{}'::jsonb THEN CONTINUE; END IF;
  -- Archive the full terminal snapshot in the same transaction before compacting.
  INSERT INTO dungeon_runs AS history(id,tier,status,details)
   VALUES(run_id,(run_data->>'tier')::integer,run_data->>'status',run_data)
   ON CONFLICT(id) DO UPDATE SET status=EXCLUDED.status,
       details=rpg_dungeon_keep_catalogs(history.details,EXCLUDED.details);
  run_data=jsonb_set(run_data,'{encounter_final}',
     (run_data->'encounter_final')-ARRAY(SELECT jsonb_object_keys(catalogs)));
  runs=jsonb_set(runs,ARRAY[run_id],run_data);
  changed=TRUE;
 END LOOP;
 IF changed THEN NEW.body=jsonb_set(snapshot,'{dungeons,runs}',runs)::text; END IF;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_dungeon_compact_closed_runs_state ON state;
CREATE TRIGGER rpg_dungeon_compact_closed_runs_state BEFORE UPDATE OF body ON state
 FOR EACH ROW EXECUTE FUNCTION rpg_dungeon_compact_closed_runs();

CREATE OR REPLACE FUNCTION rpg_dungeon_project() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE s JSONB; previous JSONB; k TEXT; v JSONB;
BEGIN
 s=NEW.body_parsed->'dungeons';
 previous=OLD.body_parsed->'dungeons';
 IF s IS NOT DISTINCT FROM previous THEN RETURN NEW; END IF;
 FOR k,v IN SELECT * FROM jsonb_each(COALESCE(s->'attempts','{}'::jsonb)) WHERE value IS DISTINCT FROM previous->'attempts'->key LOOP
  INSERT INTO dungeon_attempts VALUES(k,v) ON CONFLICT(slot) DO UPDATE SET details=EXCLUDED.details;
 END LOOP;
 FOR k,v IN SELECT * FROM jsonb_each(COALESCE(s->'runs','{}'::jsonb)) WHERE value IS DISTINCT FROM previous->'runs'->key LOOP
  INSERT INTO dungeon_runs AS history VALUES(k,(v->>'tier')::INTEGER,v->>'status',v) ON CONFLICT(id) DO UPDATE SET status=EXCLUDED.status,details=rpg_dungeon_keep_catalogs(history.details,EXCLUDED.details);
 END LOOP;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_dungeon_project_state ON state;
CREATE TRIGGER rpg_dungeon_project_state AFTER UPDATE ON state FOR EACH ROW EXECUTE FUNCTION rpg_dungeon_project();
COMMIT;
