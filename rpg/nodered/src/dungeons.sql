-- Histórico de tentativas e planos/recompensas de masmorras, derivado do snapshot atômico.
BEGIN;
CREATE TABLE IF NOT EXISTS dungeon_attempts(slot TEXT PRIMARY KEY,details JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS dungeon_runs(id TEXT PRIMARY KEY,tier INTEGER NOT NULL CHECK(tier BETWEEN 1 AND 3),status TEXT NOT NULL,details JSONB NOT NULL);
CREATE OR REPLACE FUNCTION rpg_dungeon_project() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE s JSONB; k TEXT; v JSONB;
BEGIN
 s=NEW.body::JSONB;
 FOR k,v IN SELECT * FROM jsonb_each(COALESCE(s->'dungeons'->'attempts','{}'::jsonb)) LOOP
  INSERT INTO dungeon_attempts VALUES(k,v) ON CONFLICT(slot) DO UPDATE SET details=EXCLUDED.details;
 END LOOP;
 FOR k,v IN SELECT * FROM jsonb_each(COALESCE(s->'dungeons'->'runs','{}'::jsonb)) LOOP
  INSERT INTO dungeon_runs VALUES(k,(v->>'tier')::INTEGER,v->>'status',v) ON CONFLICT(id) DO UPDATE SET status=EXCLUDED.status,details=EXCLUDED.details;
 END LOOP;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_dungeon_project_state ON state;
CREATE TRIGGER rpg_dungeon_project_state AFTER UPDATE ON state FOR EACH ROW EXECUTE FUNCTION rpg_dungeon_project();
COMMIT;
