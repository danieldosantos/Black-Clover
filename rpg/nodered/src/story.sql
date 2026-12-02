BEGIN;
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS story_ref TEXT;
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS story_digest TEXT;
CREATE TABLE IF NOT EXISTS campaign_sessions(id TEXT PRIMARY KEY,group_jid TEXT NOT NULL,title TEXT NOT NULL,version BIGINT NOT NULL DEFAULT 0,updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS campaign_events(id BIGSERIAL PRIMARY KEY,event_id TEXT NOT NULL UNIQUE,session_id TEXT NOT NULL REFERENCES campaign_sessions(id),group_jid TEXT NOT NULL,actor TEXT NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('fact','rumor','mechanical','player_intent')),input TEXT NOT NULL,body TEXT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT now());
ALTER TABLE campaign_events ADD COLUMN IF NOT EXISTS actor_name TEXT NOT NULL DEFAULT 'Jogador';
CREATE INDEX IF NOT EXISTS campaign_events_session ON campaign_events(session_id,id DESC);
CREATE INDEX IF NOT EXISTS campaign_events_group ON campaign_events(group_jid,id DESC);
CREATE TABLE IF NOT EXISTS campaign_contexts(event_id TEXT PRIMARY KEY,session_id TEXT NOT NULL,context JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS campaign_scene_plans(event_id TEXT PRIMARY KEY,session_id TEXT NOT NULL,public_plan JSONB NOT NULL,private_notes JSONB NOT NULL DEFAULT '{}',created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE OR REPLACE FUNCTION rpg_flow_commit_story(p_expected TEXT,p_state TEXT,p_event TEXT,p_uid TEXT,p_jid TEXT,p_reply TEXT,p_agent TEXT,p_changes JSONB,p_ranks JSONB,p_notices JSONB,p_story JSONB) RETURNS TEXT LANGUAGE plpgsql AS $$
DECLARE result TEXT; sid TEXT; revision BIGINT; history JSONB; facts JSONB; rumors JSONB; ctx JSONB;
BEGIN
 result=rpg_flow_commit_notifications(p_expected,p_state,p_event,p_uid,p_jid,p_reply,p_agent,p_changes,p_ranks,p_notices);
 IF result='accepted' AND p_story IS NOT NULL AND p_story<>'null'::jsonb AND p_reply<>'' THEN
  sid=p_story->>'session_id';
  IF p_story->>'group_jid' IS DISTINCT FROM p_jid OR sid IS NULL THEN RAISE EXCEPTION 'Invalid story context'; END IF;
  INSERT INTO campaign_sessions VALUES(sid,p_jid,p_story->'context'->>'title',1,now()) ON CONFLICT(id) DO UPDATE SET version=campaign_sessions.version+1,updated_at=now() RETURNING version INTO revision;
  INSERT INTO campaign_events(event_id,session_id,group_jid,actor,actor_name,kind,input,body) VALUES(p_event,sid,p_jid,p_uid,p_story->>'actor_name',p_story->>'kind',left(p_story->>'input',1200),left(p_story->>'text',3000)) ON CONFLICT DO NOTHING;
  SELECT COALESCE(jsonb_agg(v ORDER BY id),'[]') INTO history FROM(SELECT id,jsonb_build_object('kind',kind,'actor',actor_name,'text',left(body,1400)) v FROM campaign_events WHERE session_id=sid ORDER BY id DESC LIMIT 12)x;
  SELECT COALESCE(jsonb_agg(v ORDER BY id),'[]') INTO facts FROM(SELECT id,jsonb_build_object('kind',kind,'text',left(body,500)) v FROM campaign_events WHERE group_jid=p_jid AND kind='fact' ORDER BY id DESC LIMIT 24)x;
  SELECT COALESCE(jsonb_agg(v ORDER BY id),'[]') INTO rumors FROM(SELECT id,jsonb_build_object('kind',kind,'text',left(body,500)) v FROM campaign_events WHERE group_jid=p_jid AND kind='rumor' ORDER BY id DESC LIMIT 12)x;
  ctx=(p_story->'context')||jsonb_build_object('event_id',p_event,'version',revision,'recent_events',history,'confirmed_facts',facts,'rumors',rumors,'player_input',p_story->>'input','input_kind',p_story->>'kind');
  INSERT INTO campaign_contexts VALUES(p_event,sid,ctx) ON CONFLICT DO NOTHING;
  UPDATE outbox SET story_ref=p_event,story_digest=md5(ctx::text) WHERE event_id=p_event;
 END IF;
 RETURN result;
END $$;
CREATE OR REPLACE FUNCTION rpg_story_cache(p_id BIGINT,p_narration TEXT,p_plan JSONB,p_private JSONB) RETURNS VOID LANGUAGE plpgsql AS $$
DECLARE ref TEXT; sid TEXT;
BEGIN
 UPDATE outbox SET narration=p_narration WHERE id=p_id AND sent=0 RETURNING story_ref INTO ref;
 IF ref IS NOT NULL AND p_plan IS NOT NULL AND p_plan<>'null'::jsonb THEN
  SELECT session_id INTO sid FROM campaign_contexts WHERE event_id=ref;
  INSERT INTO campaign_scene_plans VALUES(ref,sid,p_plan,COALESCE(p_private,'{}'),now()) ON CONFLICT(event_id) DO NOTHING;
 END IF;
END $$;
COMMIT;
