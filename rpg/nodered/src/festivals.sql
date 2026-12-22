BEGIN;
CREATE TABLE IF NOT EXISTS festival_occurrences(id TEXT PRIMARY KEY,festival_id TEXT NOT NULL,starts_at TIMESTAMPTZ NOT NULL,ends_at TIMESTAMPTZ NOT NULL,status TEXT NOT NULL,budget BIGINT NOT NULL,committed BIGINT NOT NULL,paid BIGINT NOT NULL,definition JSONB NOT NULL,CHECK(budget>=0 AND committed>=0 AND paid>=0 AND paid<=committed AND committed<=budget));
CREATE TABLE IF NOT EXISTS festival_claims(id TEXT PRIMARY KEY,occurrence_id TEXT NOT NULL REFERENCES festival_occurrences(id),player_jid TEXT NOT NULL,gold BIGINT NOT NULL CHECK(gold>0),status TEXT NOT NULL,definition JSONB NOT NULL);
CREATE INDEX IF NOT EXISTS festival_claims_status ON festival_claims(status,occurrence_id);
CREATE OR REPLACE FUNCTION rpg_festivals_project() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE o JSONB;c JSONB;
BEGIN
 IF OLD.body_parsed->'festivals' IS NOT DISTINCT FROM NEW.body_parsed->'festivals' THEN RETURN NEW;END IF;
 DELETE FROM festival_claims;DELETE FROM festival_occurrences;
 FOR o IN SELECT value FROM jsonb_each(COALESCE(NEW.body_parsed->'festivals'->'occurrences','{}')) LOOP
  INSERT INTO festival_occurrences VALUES(o->>'id',o->>'festival',to_timestamp((o->>'starts_at')::double precision/1000),to_timestamp((o->>'ends_at')::double precision/1000),o->>'status',(o->>'budget')::bigint,(o->>'committed')::bigint,(o->>'paid')::bigint,o);
 END LOOP;
 FOR c IN SELECT value FROM jsonb_each(COALESCE(NEW.body_parsed->'festivals'->'claims','{}')) LOOP
  IF c->>'uid' IS NOT NULL THEN INSERT INTO festival_claims VALUES(c->>'id',c->>'occurrence',c->>'uid',(c->>'gold')::bigint,c->>'status',c);END IF;
 END LOOP;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_festivals_state ON state;
CREATE TRIGGER rpg_festivals_state AFTER UPDATE OF body ON state FOR EACH ROW EXECUTE FUNCTION rpg_festivals_project();
COMMIT;
