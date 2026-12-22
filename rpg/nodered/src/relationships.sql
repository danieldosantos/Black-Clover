BEGIN;
CREATE TABLE IF NOT EXISTS player_relationships(pair_key TEXT PRIMARY KEY,members JSONB NOT NULL,points INTEGER NOT NULL CHECK(points>=0),details JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS relationship_events(pair_key TEXT NOT NULL,event_id TEXT NOT NULL,PRIMARY KEY(pair_key,event_id));
CREATE TABLE IF NOT EXISTS player_marriages(id TEXT PRIMARY KEY,members JSONB NOT NULL,status TEXT NOT NULL,details JSONB NOT NULL);
CREATE OR REPLACE FUNCTION rpg_relationship_project() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE k TEXT; r JSONB; event TEXT; uid TEXT; c JSONB; spouse JSONB;
BEGIN
 DELETE FROM relationship_events;DELETE FROM player_relationships;DELETE FROM player_marriages;
 FOR k,r IN SELECT * FROM jsonb_each(COALESCE(NEW.body_parsed->'relationships','{}')) LOOP
  INSERT INTO player_relationships VALUES(k,r->'members',(r->>'points')::int,r);
  FOR event IN SELECT jsonb_array_elements_text(COALESCE(r->'events','[]')) LOOP INSERT INTO relationship_events VALUES(k,event) ON CONFLICT DO NOTHING;END LOOP;
 END LOOP;
 FOR k,r IN SELECT * FROM jsonb_each(COALESCE(NEW.body_parsed->'marriages','{}')) LOOP INSERT INTO player_marriages VALUES(k,r->'members',r->>'status',r);END LOOP;
 -- Um casamento ativo exige referências recíprocas a personagens existentes.
 FOR uid,c IN SELECT * FROM jsonb_each(NEW.body_parsed->'chars') LOOP
  IF c->'marriage' IS NOT NULL THEN
   spouse=NEW.body_parsed->'chars'->(c->'marriage'->>'partner');
   IF spouse IS NULL OR spouse->'marriage'->>'partner' IS DISTINCT FROM uid OR spouse->'marriage'->>'id' IS DISTINCT FROM c->'marriage'->>'id' THEN RAISE EXCEPTION 'Casamento sem reciprocidade';END IF;
  END IF;
 END LOOP;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_relationship_state ON state;
CREATE TRIGGER rpg_relationship_state AFTER UPDATE OF body ON state FOR EACH ROW EXECUTE FUNCTION rpg_relationship_project();
COMMIT;
