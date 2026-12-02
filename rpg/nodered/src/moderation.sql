BEGIN;
CREATE TABLE IF NOT EXISTS moderation_events(event_id TEXT PRIMARY KEY,at_ms BIGINT NOT NULL,group_jid TEXT NOT NULL,player_jid TEXT NOT NULL,category TEXT NOT NULL,punishment_id TEXT,message_id TEXT NOT NULL,digest TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS moderation_deletions(id TEXT PRIMARY KEY,event_id TEXT NOT NULL,group_jid TEXT NOT NULL,player_jid TEXT NOT NULL,message_key JSONB NOT NULL,reason TEXT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT now(),status TEXT NOT NULL DEFAULT 'queued',attempts INTEGER NOT NULL DEFAULT 0,retry_at TIMESTAMPTZ NOT NULL DEFAULT now(),lease_until TIMESTAMPTZ NOT NULL DEFAULT now(),last_error TEXT,deleted_at TIMESTAMPTZ);
CREATE OR REPLACE FUNCTION rpg_moderation_project(p_state JSONB) RETURNS VOID LANGUAGE plpgsql AS $$
DECLARE e JSONB;
BEGIN
 FOR e IN SELECT * FROM jsonb_array_elements(COALESCE(p_state->'moderation'->'events','[]')) LOOP
  INSERT INTO moderation_events VALUES(e->>'id',(e->>'at')::BIGINT,e->>'group',e->>'uid',e->>'category',e->>'punishment_id',e->>'message_id',e->>'digest') ON CONFLICT DO NOTHING;
 END LOOP;
 FOR e IN SELECT * FROM jsonb_array_elements(COALESCE(p_state->'moderation'->'deletions','[]')) LOOP
  INSERT INTO moderation_deletions(id,event_id,group_jid,player_jid,message_key,reason) VALUES(e->>'id',e->>'event',e->>'group',e->>'uid',e->'key',e->>'reason') ON CONFLICT DO NOTHING;
 END LOOP;
END $$;
CREATE OR REPLACE FUNCTION rpg_claim_moderation_deletion(p_groups JSONB) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE j moderation_deletions%ROWTYPE;
BEGIN
 p_groups=COALESCE(p_groups,'{}')||COALESCE((SELECT settings FROM admin_settings WHERE id=1),'{}');
 SELECT d.* INTO j FROM moderation_deletions d WHERE d.status IN('queued','retry') AND d.attempts<5 AND d.retry_at<=now() AND d.lease_until<=now()
 AND EXISTS(SELECT 1 FROM jsonb_each(p_groups)g WHERE g.value#>>'{}'=d.group_jid)
 ORDER BY d.created_at,d.id FOR UPDATE SKIP LOCKED LIMIT 1;
 IF NOT FOUND THEN RETURN NULL;END IF;
 UPDATE moderation_deletions SET attempts=attempts+1,lease_until=now()+interval '60 seconds' WHERE id=j.id;
 RETURN jsonb_build_object('id',j.id,'key',j.message_key,'group',j.group_jid);
END $$;
CREATE OR REPLACE FUNCTION rpg_finish_moderation_deletion(p_id TEXT,p_ok BOOLEAN,p_error TEXT) RETURNS VOID LANGUAGE SQL AS $$
 UPDATE moderation_deletions SET status=CASE WHEN p_ok THEN 'deleted' WHEN attempts>=5 THEN 'failed' ELSE 'retry' END,deleted_at=CASE WHEN p_ok THEN now() ELSE NULL END,last_error=p_error,lease_until=now(),retry_at=now()+make_interval(secs=>LEAST(300,power(2,attempts)::INTEGER)) WHERE id=p_id;
$$;
COMMIT;
