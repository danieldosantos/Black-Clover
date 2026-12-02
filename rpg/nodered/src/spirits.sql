BEGIN;
CREATE TABLE IF NOT EXISTS spirit_bindings(spirit_id TEXT PRIMARY KEY,player_jid TEXT UNIQUE NOT NULL,contract_level INTEGER NOT NULL CHECK(contract_level BETWEEN 1 AND 5),synchronization INTEGER NOT NULL CHECK(synchronization BETWEEN 0 AND 100),details JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS spirit_mentorships(player_jid TEXT PRIMARY KEY,details JSONB NOT NULL);
CREATE OR REPLACE FUNCTION rpg_spirit_project() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE uid TEXT; c JSONB;
BEGIN
 DELETE FROM spirit_bindings;DELETE FROM spirit_mentorships;
 FOR uid,c IN SELECT * FROM jsonb_each(NEW.body::jsonb->'chars') LOOP
  IF c->'spirit' IS NOT NULL AND c->'spirit'<>'null'::jsonb THEN INSERT INTO spirit_bindings VALUES(c->'spirit'->>'id',uid,(c->'spirit'->>'level')::int,(c->'spirit'->>'sync')::int,c->'spirit');END IF;
  IF c->'dryad' IS NOT NULL AND c->'dryad'<>'null'::jsonb THEN INSERT INTO spirit_mentorships VALUES(uid,c->'dryad');END IF;
 END LOOP;RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_spirit_state ON state;
CREATE TRIGGER rpg_spirit_state AFTER UPDATE OF body ON state FOR EACH ROW EXECUTE FUNCTION rpg_spirit_project();
COMMIT;
