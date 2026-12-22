BEGIN;
CREATE TABLE IF NOT EXISTS ai_usage(id TEXT PRIMARY KEY,created_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),provider TEXT NOT NULL,model TEXT NOT NULL,agent TEXT NOT NULL,group_jid TEXT,job_id BIGINT,status TEXT NOT NULL,http_status INT,latency_ms INT,input_tokens BIGINT,output_tokens BIGINT,total_tokens BIGINT);
CREATE INDEX IF NOT EXISTS ai_usage_date ON ai_usage(created_at DESC);
CREATE TABLE IF NOT EXISTS service_observations(service TEXT PRIMARY KEY,status TEXT NOT NULL,checked_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp());
CREATE TABLE IF NOT EXISTS operation_tracking(id INT PRIMARY KEY CHECK(id=1),started_at TIMESTAMPTZ NOT NULL DEFAULT now());
INSERT INTO operation_tracking VALUES(1) ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS session_activity(session_key TEXT PRIMARY KEY,changed_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE OR REPLACE FUNCTION rpg_observe_ai(m JSONB) RETURNS VOID LANGUAGE plpgsql AS $$
BEGIN
 INSERT INTO ai_usage(id,provider,model,agent,group_jid,job_id,status,http_status,latency_ms,input_tokens,output_tokens,total_tokens) VALUES(m->>'id',m->>'provider',m->>'model',m->>'agent',m->>'group_jid',(m->>'job_id')::bigint,m->>'status',(m->>'http_status')::int,(m->>'latency_ms')::int,(m->>'input_tokens')::bigint,(m->>'output_tokens')::bigint,(m->>'total_tokens')::bigint) ON CONFLICT DO NOTHING;
END $$;
CREATE OR REPLACE FUNCTION rpg_observe_service(s TEXT,v TEXT) RETURNS VOID LANGUAGE plpgsql AS $$ BEGIN IF s NOT IN('evolution','redis') OR v NOT IN('connected','disconnected','available','unavailable','unknown') THEN RAISE EXCEPTION 'Observação inválida';END IF;INSERT INTO service_observations VALUES(s,v,clock_timestamp()) ON CONFLICT(service) DO UPDATE SET status=EXCLUDED.status,checked_at=EXCLUDED.checked_at;END $$;
CREATE OR REPLACE FUNCTION rpg_operations_state() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE uid TEXT; previous JSONB=OLD.body_parsed; current_state JSONB=NEW.body_parsed;
BEGIN
 IF previous->'encounter' IS DISTINCT FROM current_state->'encounter' THEN INSERT INTO session_activity VALUES('adventure',now()) ON CONFLICT(session_key) DO UPDATE SET changed_at=EXCLUDED.changed_at;END IF;
 IF previous->'dungeons'->'encounter' IS DISTINCT FROM current_state->'dungeons'->'encounter' THEN INSERT INTO session_activity VALUES('dungeon',now()) ON CONFLICT(session_key) DO UPDATE SET changed_at=EXCLUDED.changed_at;END IF;
 FOR uid IN SELECT jsonb_object_keys(previous->'chars') LOOP IF NOT current_state->'chars' ? uid THEN UPDATE admin_audit SET username='WhatsApp: [removido]' WHERE username='WhatsApp: '||uid;UPDATE admin_audit SET targets=(SELECT COALESCE(jsonb_agg(CASE WHEN v->>'uid'=uid THEN jsonb_build_object('name','[removido]') ELSE v END),'[]') FROM jsonb_array_elements(targets)v) WHERE targets @> jsonb_build_array(jsonb_build_object('uid',uid));END IF;END LOOP;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_operations_state ON state;
CREATE TRIGGER rpg_operations_state AFTER UPDATE OF body ON state FOR EACH ROW EXECUTE FUNCTION rpg_operations_state();
CREATE OR REPLACE FUNCTION rpg_operations_report(a DATE,b DATE,p TEXT DEFAULT '',g TEXT DEFAULT '',agent_filter TEXT DEFAULT '',off INT DEFAULT 0) RETURNS JSONB LANGUAGE plpgsql STABLE AS $$
DECLARE t1 TIMESTAMPTZ=a::timestamp AT TIME ZONE 'America/Sao_Paulo';t2 TIMESTAMPTZ=(b+1)::timestamp AT TIME ZONE 'America/Sao_Paulo';r JSONB;
BEGIN
 IF b<a OR b-a>366 OR off<0 OR off>1000000 THEN RAISE EXCEPTION 'Período inválido';END IF;
 WITH filtered AS(SELECT * FROM ai_usage WHERE created_at>=t1 AND created_at<t2 AND(p='' OR provider=p) AND(g='' OR group_jid=g) AND(agent_filter='' OR agent=agent_filter))
 SELECT jsonb_build_object('tracking_started',(SELECT started_at FROM operation_tracking WHERE id=1),'now',now(),
 'health',jsonb_build_object('postgres',jsonb_build_object('status','available','checked_at',now()),'observations',COALESCE((SELECT jsonb_agg(x) FROM service_observations x),'[]'),'last_webhook',(SELECT to_timestamp(max(received)) FROM inbox WHERE id~'^[a-f0-9]{64}$'),'last_delivery',(SELECT max(sent_at) FROM outbox WHERE body<>''),'queue',jsonb_build_object('pending',(SELECT count(*) FROM outbox WHERE sent=0 AND attempts<attempt_limit),'failed',(SELECT count(*) FROM outbox WHERE sent=0 AND attempts>=attempt_limit),'oldest_pending',(SELECT to_timestamp(min(retry_at)) FROM outbox WHERE sent=0 AND attempts>0 AND attempts<attempt_limit)),
 'failed_jobs',COALESCE((SELECT jsonb_agg(x) FROM(SELECT id,jid,agent,attempts,attempt_limit,last_error,left(body,700) AS preview,weekly_period_end,CASE WHEN lease_until>extract(epoch from now()) THEN 'sending' WHEN attempts>=attempt_limit THEN 'manual_pending' ELSE 'queued' END AS delivery_status,to_timestamp(retry_at) AS next_retry FROM outbox WHERE sent=0 AND attempts>0 ORDER BY id DESC LIMIT 100)x),'[]')),
 'activity',COALESCE((SELECT jsonb_object_agg(session_key,changed_at) FROM session_activity),'{}'),
 'festival_next',(SELECT min(starts_at) FROM festival_occurrences WHERE status='scheduled' AND starts_at>now()),'weekly_last',(SELECT max(period_end) FROM weekly_announcements),'weekly_next',(SELECT next_due FROM weekly_schedule WHERE id=1),
 'usage',jsonb_build_object('calls',(SELECT count(*) FROM filtered),'failures',(SELECT count(*) FROM filtered WHERE status<>'success'),'input_tokens',(SELECT sum(input_tokens) FROM filtered),'output_tokens',(SELECT sum(output_tokens) FROM filtered),'total_tokens',(SELECT sum(total_tokens) FROM filtered),'missing_usage',(SELECT count(*) FROM filtered WHERE total_tokens IS NULL),
 'series',COALESCE((SELECT jsonb_agg(x) FROM(SELECT (created_at AT TIME ZONE 'America/Sao_Paulo')::date AS day,provider,model,agent,group_jid,count(*) AS calls,count(*) FILTER(WHERE status<>'success') AS failures,sum(input_tokens) AS input_tokens,sum(output_tokens) AS output_tokens,sum(total_tokens) AS total_tokens,count(*) FILTER(WHERE total_tokens IS NULL) AS missing_usage FROM filtered GROUP BY 1,2,3,4,5 ORDER BY 1 DESC,2,3,4,5 LIMIT 500)x),'[]'),
 'recent',COALESCE((SELECT jsonb_agg(x) FROM(SELECT * FROM filtered ORDER BY created_at DESC LIMIT 30)x),'[]')),
 'audit_count',(SELECT count(*) FROM admin_audit WHERE created_at>=t1 AND created_at<t2),
 'audit',COALESCE((SELECT jsonb_agg(x) FROM(SELECT id,event_id,username,action,status,targets,created_at FROM admin_audit WHERE created_at>=t1 AND created_at<t2 ORDER BY id DESC LIMIT 50 OFFSET off)x),'[]')) INTO r;
 RETURN r;
END $$;
COMMIT;
