BEGIN;
LOCK TABLE state IN SHARE ROW EXCLUSIVE MODE;
CREATE TABLE IF NOT EXISTS analytics_meta(id INTEGER PRIMARY KEY CHECK(id=1),started_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),last_legacy_event BIGINT NOT NULL);
INSERT INTO analytics_meta(id,last_legacy_event) SELECT 1,COALESCE(max(id),0) FROM character_events ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS analytics_points(entity_type TEXT NOT NULL CHECK(entity_type IN('player','squad')),entity_id TEXT NOT NULL,source TEXT NOT NULL,recorded_at TIMESTAMPTZ NOT NULL,totals JSONB NOT NULL,gains JSONB NOT NULL,PRIMARY KEY(entity_type,entity_id,source));
CREATE INDEX IF NOT EXISTS analytics_points_lookup ON analytics_points(entity_type,entity_id,recorded_at);
-- Reconstrói somente números e datas presentes na auditoria anterior à instalação.
INSERT INTO analytics_points
 SELECT 'player',e.player_jid,'legacy:'||e.id,to_timestamp(e.created),
  COALESCE((SELECT jsonb_object_agg(k,v->'after') FROM jsonb_each(e.changes::jsonb) x(k,v) WHERE k IN('level','merits','missions') AND v->>'after' IS NOT NULL),'{}'),
  COALESCE((SELECT jsonb_object_agg(k,greatest(0,(v->>'after')::int-COALESCE((v->>'before')::int,0))) FROM jsonb_each(e.changes::jsonb) x(k,v) WHERE k IN('level','merits','missions') AND v->>'after' IS NOT NULL AND (k<>'level' OR v->>'before' IS NOT NULL)),'{}')
 FROM character_events e,state s,analytics_meta m WHERE s.id=1 AND m.id=1 AND e.id<=m.last_legacy_event AND s.body::jsonb->'chars' ? e.player_jid
 ON CONFLICT DO NOTHING;
INSERT INTO analytics_points
 SELECT 'squad',a.key,'quest:'||w.run_id,w.completed_at,'{}',jsonb_build_object('merits',COALESCE(a.value->'merits','0'),'stars',COALESCE(a.value->'stars','0'),'fame',COALESCE(a.value->'fame','0'))
 FROM weekly_quest_completions w CROSS JOIN LATERAL jsonb_each(COALESCE(w.details->'awards','{}')) a
 WHERE w.completed_at<(SELECT started_at FROM analytics_meta WHERE id=1) ON CONFLICT DO NOTHING;
INSERT INTO analytics_points
 SELECT 'player',c.key,'baseline',m.started_at,jsonb_build_object('level',c.value->'level','merits',COALESCE(c.value->'merits','0'),'missions',COALESCE(c.value->'missions','0')),'{}'
 FROM state s CROSS JOIN LATERAL jsonb_each(s.body::jsonb->'chars') c CROSS JOIN analytics_meta m WHERE s.id=1 AND m.id=1 AND NOT EXISTS(SELECT 1 FROM analytics_points a WHERE a.entity_type='player' AND a.entity_id=c.key AND a.source LIKE 'tx:%') ON CONFLICT DO NOTHING;
INSERT INTO analytics_points
 SELECT 'squad',q.id,'baseline',m.started_at,jsonb_build_object('merits',COALESCE(s.body::jsonb->'squads'->q.id->'merits',to_jsonb(q.merits)),'stars',COALESCE(s.body::jsonb->'squads'->q.id->'stars',to_jsonb(q.stars)),'fame',COALESCE(s.body::jsonb->'squads'->q.id->'fame',to_jsonb(q.fame))),'{}'
 FROM squads q CROSS JOIN state s CROSS JOIN analytics_meta m WHERE s.id=1 AND m.id=1 ON CONFLICT DO NOTHING;
CREATE OR REPLACE FUNCTION rpg_analytics_capture() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE current_s JSONB=NEW.body_parsed; old_s JSONB=OLD.body_parsed; category TEXT; container TEXT; uid TEXT; c JSONB; previous JSONB; values_now JSONB; values_old JSONB; delta JSONB; metric TEXT; metrics TEXT[]; at_time TIMESTAMPTZ=clock_timestamp();
BEGIN
 DELETE FROM analytics_points WHERE entity_type='player' AND NOT(current_s->'chars' ? entity_id);
 FOREACH category IN ARRAY ARRAY['player','squad'] LOOP
  container=CASE WHEN category='player' THEN 'chars' ELSE 'squads' END;
  metrics=CASE WHEN category='player' THEN ARRAY['level','merits','missions'] ELSE ARRAY['merits','fame','stars'] END;
  FOR uid,c IN SELECT * FROM jsonb_each(COALESCE(current_s->container,'{}')) LOOP
   previous=old_s->container->uid;values_now='{}';values_old='{}';delta='{}';
   FOREACH metric IN ARRAY metrics LOOP
    values_now=values_now||jsonb_build_object(metric,COALESCE((c->>metric)::int,0));values_old=values_old||jsonb_build_object(metric,COALESCE((previous->>metric)::int,0));
    delta=delta||jsonb_build_object(metric,CASE WHEN previous IS NULL THEN 0 ELSE greatest(0,COALESCE((c->>metric)::int,0)-COALESCE((previous->>metric)::int,0)) END);
   END LOOP;
   IF previous IS NULL OR values_now<>values_old THEN INSERT INTO analytics_points VALUES(category,uid,'tx:'||txid_current()::text,at_time,values_now,delta) ON CONFLICT DO NOTHING;END IF;
  END LOOP;
 END LOOP;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_analytics_state ON state;
CREATE TRIGGER rpg_analytics_state AFTER UPDATE OF body ON state FOR EACH ROW EXECUTE FUNCTION rpg_analytics_capture();
CREATE OR REPLACE FUNCTION rpg_mvp(p_start TIMESTAMPTZ,p_end TIMESTAMPTZ) RETURNS JSONB LANGUAGE sql STABLE AS $$
 WITH people AS(SELECT c.key uid,c.value->>'name' name,c.value->>'squad' squad_id FROM state s CROSS JOIN LATERAL jsonb_each(s.body::jsonb->'chars') c WHERE s.id=1),
 merits AS(SELECT player_jid uid,sum(greatest(0,COALESCE((changes::jsonb->'merits'->>'after')::int,0)-COALESCE((changes::jsonb->'merits'->>'before')::int,0)))::int merits FROM character_events WHERE created>=extract(epoch FROM p_start) AND created<extract(epoch FROM p_end) GROUP BY player_jid),
 completions AS(SELECT m->>'uid' uid,w.run_id,w.details->>'quest_id' quest_id FROM weekly_quest_completions w CROSS JOIN LATERAL jsonb_array_elements(w.details->'members') m WHERE w.completed_at>=p_start AND w.completed_at<p_end AND m->>'uid' IS NOT NULL GROUP BY 1,2,3),
 counts AS(SELECT uid,count(*) FILTER(WHERE quest_id !~ '^DG-NV[123]$')::int quests,count(*) FILTER(WHERE quest_id='DG-NV1')::int dungeon1,count(*) FILTER(WHERE quest_id='DG-NV2')::int dungeon2,count(*) FILTER(WHERE quest_id='DG-NV3')::int dungeon3 FROM completions GROUP BY uid),
 points AS(SELECT p.*,COALESCE(m.merits,0) merits,COALESCE(c.quests,0) quests,COALESCE(c.dungeon1,0) dungeon1,COALESCE(c.dungeon2,0) dungeon2,COALESCE(c.dungeon3,0) dungeon3 FROM people p LEFT JOIN merits m USING(uid) LEFT JOIN counts c USING(uid)),
 scored AS(SELECT *,merits*5+quests*10+dungeon1*10+dungeon2*25+dungeon3*50 score FROM points),ranked AS(SELECT *,dense_rank() OVER(ORDER BY score DESC) position FROM scored WHERE score>0)
 SELECT jsonb_build_object('period_start',p_start,'period_end',p_end,'timezone','America/Sao_Paulo','ranking',COALESCE(jsonb_agg(to_jsonb(r) ORDER BY score DESC,name,uid),'[]'),'winners',COALESCE(jsonb_agg(to_jsonb(r) ORDER BY name,uid) FILTER(WHERE position=1),'[]'),'weights',jsonb_build_object('merit',5,'quest',10,'dungeon1',10,'dungeon2',25,'dungeon3',50)) FROM ranked r;
$$;
CREATE OR REPLACE FUNCTION rpg_mvp_last_week(p_now TIMESTAMPTZ) RETURNS JSONB LANGUAGE sql STABLE AS $$
 SELECT rpg_mvp((date_trunc('week',p_now AT TIME ZONE 'America/Sao_Paulo')-interval '7 days') AT TIME ZONE 'America/Sao_Paulo',date_trunc('week',p_now AT TIME ZONE 'America/Sao_Paulo') AT TIME ZONE 'America/Sao_Paulo');
$$;
CREATE OR REPLACE FUNCTION rpg_analytics_report(p_grain TEXT,p_start DATE,p_end DATE,p_type TEXT,p_metric TEXT,p_mode TEXT,p_ids TEXT[]) RETURNS JSONB LANGUAGE plpgsql STABLE AS $$
DECLARE report JSONB; start_at TIMESTAMPTZ; end_at TIMESTAMPTZ;
BEGIN
 IF p_grain<>ALL(ARRAY['day','week','month']) OR p_type<>ALL(ARRAY['player','squad']) OR p_mode<>ALL(ARRAY['total','gain']) OR p_metric<>ALL(CASE WHEN p_type='player' THEN ARRAY['level','merits','missions'] ELSE ARRAY['merits','fame','stars'] END) OR p_end<p_start OR p_end-p_start>366 OR cardinality(p_ids)>12 OR p_end>(now() AT TIME ZONE 'America/Sao_Paulo')::date THEN RAISE EXCEPTION 'Filtro inválido';END IF;
 start_at=p_start::timestamp AT TIME ZONE 'America/Sao_Paulo';end_at=(p_end+1)::timestamp AT TIME ZONE 'America/Sao_Paulo';
 WITH entities AS(
  SELECT c.key id,c.value->>'name' name FROM state s CROSS JOIN LATERAL jsonb_each(s.body::jsonb->'chars') c WHERE s.id=1 AND p_type='player'
  UNION ALL SELECT id,name FROM squads WHERE p_type='squad'
 ), selected AS(SELECT * FROM entities WHERE p_ids IS NULL OR cardinality(p_ids)=0 OR id=ANY(p_ids) ORDER BY name,id LIMIT 12),
 buckets AS(SELECT b,least((b+('1 '||p_grain)::interval) AT TIME ZONE 'America/Sao_Paulo',end_at) upper_at,greatest(b AT TIME ZONE 'America/Sao_Paulo',start_at) lower_at FROM generate_series(date_trunc(p_grain,p_start::timestamp),date_trunc(p_grain,p_end::timestamp),('1 '||p_grain)::interval) b),
 readings AS(SELECT e.id,e.name,b.b,
 CASE WHEN p_mode='total' THEN (SELECT (a.totals->>p_metric)::int FROM analytics_points a WHERE a.entity_type=p_type AND a.entity_id=e.id AND a.recorded_at<b.upper_at AND a.totals->>p_metric IS NOT NULL ORDER BY a.recorded_at DESC,CASE WHEN a.source LIKE 'legacy:%' THEN substring(a.source FROM 8)::bigint ELSE 0 END DESC,a.source DESC LIMIT 1)
 ELSE CASE WHEN EXISTS(SELECT 1 FROM analytics_points a WHERE a.entity_type=p_type AND a.entity_id=e.id AND a.recorded_at<b.upper_at AND (a.totals ? p_metric OR a.gains ? p_metric)) THEN COALESCE((SELECT sum((a.gains->>p_metric)::int) FROM analytics_points a WHERE a.entity_type=p_type AND a.entity_id=e.id AND a.recorded_at>=b.lower_at AND a.recorded_at<b.upper_at),0) ELSE NULL END END value
 FROM selected e CROSS JOIN buckets b),
 series AS(SELECT id,name,jsonb_agg(jsonb_build_object('period',to_char(b,'YYYY-MM-DD'),'value',value) ORDER BY b) points FROM readings GROUP BY id,name)
 SELECT jsonb_build_object('grain',p_grain,'start',p_start,'end',p_end,'type',p_type,'metric',p_metric,'mode',p_mode,'timezone','America/Sao_Paulo','tracking_started',(SELECT started_at FROM analytics_meta WHERE id=1),'series',COALESCE(jsonb_agg(to_jsonb(s) ORDER BY name,id),'[]'),'mvp',rpg_mvp_last_week(now())) INTO report FROM series s;
 RETURN report;
END $$;
COMMIT;
