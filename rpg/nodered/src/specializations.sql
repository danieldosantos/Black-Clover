BEGIN;
CREATE TABLE IF NOT EXISTS magic_specialization_catalog(id TEXT PRIMARY KEY,definition JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS specialized_spell_catalog(id TEXT PRIMARY KEY,definition JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS character_spellbook(player_jid TEXT NOT NULL,technique_id TEXT NOT NULL,display_name TEXT NOT NULL,specialization TEXT NOT NULL,choice_level INT,PRIMARY KEY(player_jid,technique_id));
CREATE OR REPLACE FUNCTION rpg_specializations_project() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE uid TEXT;c JSONB;spec JSONB;tid TEXT;t JSONB;ids JSONB;
BEGIN
 DELETE FROM character_spellbook;
 FOR uid,c IN SELECT * FROM jsonb_each(NEW.body_parsed->'chars') LOOP
  IF (c->>'magic_version')::int IS DISTINCT FROM 2 OR c->>'specialization' IS NULL THEN CONTINUE;END IF;
  SELECT definition INTO spec FROM magic_specialization_catalog WHERE id=c->>'specialization';IF spec IS NULL THEN RAISE EXCEPTION 'Especialização inválida';END IF;
  ids=spec->'initial';FOR tid IN SELECT jsonb_each_text.value FROM jsonb_each_text(COALESCE(c->'magic_choices','{}')) LOOP ids=ids||jsonb_build_array(tid);END LOOP;
  FOR tid IN SELECT DISTINCT jsonb_array_elements_text(ids) LOOP
   SELECT definition INTO t FROM specialized_spell_catalog WHERE id=tid;IF t IS NULL THEN RAISE EXCEPTION 'Técnica inexistente';END IF;
   INSERT INTO character_spellbook VALUES(uid,tid,COALESCE(c->'technique_names'->>tid,(t->>'name')||' de '||(c->>'element')),c->>'specialization',(t->>'choice_level')::int);
  END LOOP;
 END LOOP;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_specializations_state ON state;
CREATE TRIGGER rpg_specializations_state AFTER UPDATE OF body ON state FOR EACH ROW EXECUTE FUNCTION rpg_specializations_project();
COMMIT;
