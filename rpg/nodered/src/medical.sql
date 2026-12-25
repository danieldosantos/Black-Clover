BEGIN;
CREATE TABLE IF NOT EXISTS medical_cases(player_jid TEXT NOT NULL,case_id TEXT NOT NULL,status TEXT NOT NULL,details JSONB NOT NULL,PRIMARY KEY(player_jid,case_id));
CREATE OR REPLACE FUNCTION rpg_medical_project() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE uid TEXT; c JSONB; m JSONB; previous JSONB=OLD.body_parsed->'chars';
BEGIN
 FOR uid,c IN SELECT * FROM jsonb_each(NEW.body_parsed->'chars') WHERE value->'medical_history' IS DISTINCT FROM previous->key->'medical_history' LOOP
  FOR m IN SELECT * FROM jsonb_array_elements(COALESCE(c->'medical_history','[]'::jsonb)) LOOP
   INSERT INTO medical_cases VALUES(uid,m->>'id',m->>'status',m) ON CONFLICT(player_jid,case_id) DO UPDATE SET status=EXCLUDED.status,details=EXCLUDED.details;
  END LOOP;
 END LOOP;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_medical_project_state ON state;
CREATE TRIGGER rpg_medical_project_state AFTER UPDATE ON state FOR EACH ROW EXECUTE FUNCTION rpg_medical_project();
-- As notificações são gravadas na mesma transação do dano/alta, após o CAS do snapshot.
CREATE OR REPLACE FUNCTION rpg_flow_commit_notifications(p_expected TEXT,p_state TEXT,p_event TEXT,p_uid TEXT,p_jid TEXT,p_reply TEXT,p_agent TEXT,p_changes JSONB,p_ranks JSONB,p_notices JSONB) RETURNS TEXT LANGUAGE plpgsql AS $$
DECLARE result TEXT; notice JSONB;
BEGIN
 result=rpg_flow_commit(p_expected,p_state,p_event,p_uid,p_jid,p_reply,p_agent,p_changes,p_ranks);
 IF result='accepted' THEN
  FOR notice IN SELECT * FROM jsonb_array_elements(COALESCE(p_notices,'[]'::jsonb)) LOOP
   IF notice->>'jid' !~ '@g[.]us$' OR notice->>'key' IS NULL THEN RAISE EXCEPTION 'Invalid medical destination or event'; END IF;
   INSERT INTO outbox(jid,body,agent,event_id) VALUES(notice->>'jid',notice->>'body',CASE WHEN notice->>'agent' IN('payroll','spirit','marriage','arena','ceremony') THEN notice->>'agent' ELSE 'medical' END,notice->>'key') ON CONFLICT DO NOTHING;
  END LOOP;
  IF p_state::jsonb IS DISTINCT FROM p_expected::jsonb THEN
   PERFORM rpg_moderation_project(p_state::jsonb);
  END IF;
 END IF;
 RETURN result;
END $$;
COMMIT;
