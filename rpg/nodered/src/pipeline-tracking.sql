BEGIN;
CREATE TABLE IF NOT EXISTS rpg_pipeline_events(id TEXT PRIMARY KEY,group_jid TEXT NOT NULL,job_id BIGINT,stages JSONB NOT NULL DEFAULT '{}',updated_at BIGINT NOT NULL);
CREATE INDEX IF NOT EXISTS rpg_pipeline_updated ON rpg_pipeline_events(updated_at DESC);
CREATE OR REPLACE FUNCTION rpg_pipeline_mark(m JSONB) RETURNS VOID LANGUAGE plpgsql AS $$
DECLARE existing JSONB;k TEXT=m->>'stage';stamp BIGINT=(m->>'at')::BIGINT;v JSONB;
BEGIN
 IF k NOT IN('entrada','processamento','gravacao','narracao','entrega') OR m->>'status' NOT IN('em_andamento','concluido','falhou','dispensado','repetindo') OR length(m->>'id')>180 THEN RAISE EXCEPTION 'Metadado operacional inválido';END IF;
 INSERT INTO rpg_pipeline_events(id,group_jid,job_id,updated_at) VALUES(m->>'id',m->>'group',(m->>'job_id')::BIGINT,stamp) ON CONFLICT DO NOTHING;
 SELECT stages->k INTO existing FROM rpg_pipeline_events WHERE id=m->>'id' FOR UPDATE;
 IF existing->>'status' IN('concluido','dispensado') OR (existing->>'at')::BIGINT>stamp THEN RETURN;END IF;
 v=jsonb_build_object('status',m->>'status','first_at',COALESCE((existing->>'first_at')::BIGINT,stamp),'at',stamp,'detail',CASE WHEN m->>'detail' IN('http_error','transport_error','rules_error','database_error','conflict','no_reply','factual','cached','retry','accepted_by_evolution') THEN m->>'detail' ELSE '' END);
 UPDATE rpg_pipeline_events SET stages=jsonb_set(stages,ARRAY[k],v),job_id=COALESCE((m->>'job_id')::BIGINT,job_id),updated_at=greatest(updated_at,stamp) WHERE id=m->>'id';
 DELETE FROM rpg_pipeline_events WHERE updated_at<extract(epoch from now()-interval '7 days')*1000;
END $$;
CREATE OR REPLACE FUNCTION rpg_continuity_notice_current(event TEXT) RETURNS BOOLEAN LANGUAGE sql STABLE AS $$
 SELECT EXISTS(SELECT 1 FROM state s CROSS JOIN LATERAL (VALUES(s.body::jsonb->'encounter'),(s.body::jsonb->'dungeons'->'encounter'),(s.body::jsonb->'arena'->'encounter'),(s.body::jsonb->'awakening_encounter')) encounters(e) WHERE s.id=1 AND e->'continuity'->>'last_notice_key'=event AND (e->>'outcome') IS NULL)
$$;
CREATE OR REPLACE FUNCTION rpg_story_cache_continuity(p_id BIGINT,p_narration TEXT,p_plan JSONB,p_private JSONB) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE event TEXT;
BEGIN
 SELECT event_id INTO event FROM outbox WHERE id=p_id;
 IF event LIKE 'continuity:%' AND NOT rpg_continuity_notice_current(event) THEN
  UPDATE outbox SET sent=2,lease_until=0,last_error='Lembrete superado pela evolução da sessão' WHERE id=p_id AND sent=0;
  RETURN jsonb_build_object('skip_send',true,'continuity_cancelled',true);
 END IF;
 RETURN rpg_story_cache_awakenings(p_id,p_narration,p_plan,p_private);
END $$;
COMMIT;
