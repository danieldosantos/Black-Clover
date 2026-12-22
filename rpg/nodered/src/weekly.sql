-- Semana: domingo 10h -> domingo 10h, sempre America/Sao_Paulo.
BEGIN;
CREATE OR REPLACE FUNCTION rpg_weekly_last_due(p_now TIMESTAMPTZ) RETURNS TIMESTAMPTZ LANGUAGE plpgsql AS $$
DECLARE local_now TIMESTAMP; due TIMESTAMP;
BEGIN
 local_now=p_now AT TIME ZONE 'America/Sao_Paulo';
 due=date_trunc('week',local_now)+INTERVAL '6 days 10 hours';
 IF due>local_now THEN due=due-INTERVAL '7 days'; END IF;
 RETURN due AT TIME ZONE 'America/Sao_Paulo';
END $$;

CREATE TABLE IF NOT EXISTS weekly_schedule(id INTEGER PRIMARY KEY CHECK(id=1),next_due TIMESTAMPTZ NOT NULL);
INSERT INTO weekly_schedule VALUES(1,((rpg_weekly_last_due(clock_timestamp()) AT TIME ZONE 'America/Sao_Paulo')+INTERVAL '7 days') AT TIME ZONE 'America/Sao_Paulo') ON CONFLICT(id) DO NOTHING;
CREATE TABLE IF NOT EXISTS weekly_announcements(period_end TIMESTAMPTZ PRIMARY KEY,period_start TIMESTAMPTZ NOT NULL,
 destination TEXT NOT NULL,snapshot JSONB NOT NULL,status TEXT NOT NULL DEFAULT 'prepared',queued_at TIMESTAMPTZ);
CREATE TABLE IF NOT EXISTS weekly_quest_completions(run_id TEXT PRIMARY KEY,completed_at TIMESTAMPTZ NOT NULL,details JSONB NOT NULL);
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS weekly_period_end TIMESTAMPTZ;
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS weekly_squad_id TEXT;
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS weekly_part INTEGER;
CREATE UNIQUE INDEX IF NOT EXISTS outbox_weekly_once ON outbox(weekly_period_end,weekly_squad_id,weekly_part) WHERE weekly_period_end IS NOT NULL;

-- Captura o nome do contrato e a representação de cada membro no momento da vitória.
-- Usa a mesma data do histórico, sem inferir datas para contratos antigos.
CREATE OR REPLACE FUNCTION rpg_weekly_capture_quest() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE c JSONB; s JSONB; r JSONB; v_run_id TEXT; members JSONB; uid TEXT; sid TEXT; share JSONB; sid_key TEXT;
BEGIN
 c=NEW.changes::JSONB;
 IF COALESCE((c->'missions'->>'after')::INTEGER,0)<=COALESCE((c->'missions'->>'before')::INTEGER,0) THEN RETURN NEW; END IF;
 SELECT body::JSONB INTO s FROM state WHERE id=1;
 v_run_id=c->'last_dungeon_run'->>'after';
 IF v_run_id IS NOT NULL THEN
  r=s->'dungeons'->'runs'->v_run_id;
  r=r||jsonb_build_object('quest_id','DG-NV'||(r->>'tier'),'rewards',jsonb_build_object('title','Masmorra Mágica — Nível '||(r->>'tier')));
 ELSE
  v_run_id=s->'encounter'->>'quest_run';
  IF v_run_id IS NULL THEN RETURN NEW; END IF;
  r=s->'quest_runs'->v_run_id;
 END IF;
 IF r->>'status' NOT IN ('completed','partial') OR NOT (COALESCE(r->'eligible_members','[]') ? NEW.player_jid) THEN RETURN NEW; END IF;
 members='[]';
 FOR uid IN SELECT jsonb_array_elements_text(r->'eligible_members') LOOP
  sid=r->>'squad_id';
  FOR sid_key,share IN SELECT * FROM jsonb_each(COALESCE(r->'squads','{}')) LOOP
   IF share->'members' ? uid THEN sid=sid_key; EXIT; END IF;
  END LOOP;
  members=members||jsonb_build_array(jsonb_build_object('uid',uid,'name',s->'chars'->uid->>'name','squad_id',sid));
 END LOOP;
 INSERT INTO weekly_quest_completions VALUES(v_run_id,to_timestamp(NEW.created),jsonb_build_object(
  'quest_id',r->>'quest_id','title',(r->'rewards'->>'title')||CASE WHEN r->>'status'='partial' THEN ' — sucesso parcial' ELSE '' END,'members',members,'awards',COALESCE(r->'awards','{}')))
 ON CONFLICT(run_id) DO NOTHING;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_weekly_capture ON character_events;
CREATE TRIGGER rpg_weekly_capture AFTER INSERT ON character_events FOR EACH ROW EXECUTE FUNCTION rpg_weekly_capture_quest();

-- A consulta histórica procura apenas mudanças de esquadrão posteriores a um evento.
CREATE INDEX IF NOT EXISTS character_events_squad_change ON character_events(player_jid,id)
 WHERE changes::jsonb ? 'squad';
CREATE INDEX IF NOT EXISTS character_events_created ON character_events(created);

CREATE OR REPLACE FUNCTION rpg_weekly_prepare(p_destination TEXT,p_now TIMESTAMPTZ DEFAULT clock_timestamp()) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE scheduled TIMESTAMPTZ; end_at TIMESTAMPTZ; start_at TIMESTAMPTZ; s JSONB; snapshot JSONB;
BEGIN
 IF p_destination IS NULL OR p_destination !~ '@g[.]us$' THEN RETURN NULL; END IF;
 SELECT next_due INTO scheduled FROM weekly_schedule WHERE id=1 FOR UPDATE;
 IF scheduled IS NULL OR p_now<scheduled THEN RETURN NULL; END IF;
 end_at=rpg_weekly_last_due(p_now);
 start_at=((end_at AT TIME ZONE 'America/Sao_Paulo')-INTERVAL '7 days') AT TIME ZONE 'America/Sao_Paulo';
 SELECT a.snapshot INTO snapshot FROM weekly_announcements a WHERE a.period_end=end_at;
 IF FOUND THEN RETURN snapshot; END IF;
 SELECT body::JSONB INTO s FROM state WHERE id=1 FOR UPDATE;
 -- O relatório usa fichas, cargos e totais dos esquadrões; não precisa
 -- carregar os catálogos nem as batalhas do estado em cada linha histórica.
 s=jsonb_build_object('chars',s->'chars','offices',s->'offices','squads',s->'squads');
 WITH events AS (
  SELECT e.*,e.changes::JSONB AS delta,
   CASE WHEN e.changes::JSONB ? 'squad' THEN e.changes::JSONB->'squad'->>'after'
        WHEN later.id IS NOT NULL THEN later.changes::JSONB->'squad'->>'before'
        ELSE s->'chars'->e.player_jid->>'squad' END AS squad_id
  FROM character_events e
  LEFT JOIN LATERAL(SELECT x.id,x.changes FROM character_events x WHERE x.player_jid=e.player_jid AND x.id>e.id AND x.changes::JSONB ? 'squad' ORDER BY x.id LIMIT 1) later ON TRUE
  WHERE e.created>=extract(epoch FROM start_at) AND e.created<extract(epoch FROM end_at)
 ), per_player AS (
  SELECT squad_id,player_jid,
   sum(greatest(0,COALESCE((delta->'missions'->>'after')::INTEGER,0)-COALESCE((delta->'missions'->>'before')::INTEGER,0))) AS victories,
   sum(greatest(0,COALESCE((delta->'merits'->>'after')::INTEGER,0)-COALESCE((delta->'merits'->>'before')::INTEGER,0))) AS merits,
   sum(CASE WHEN delta ? 'level' AND delta->'level'->>'before' IS NOT NULL THEN greatest(0,(delta->'level'->>'after')::INTEGER-(delta->'level'->>'before')::INTEGER) ELSE 0 END) AS levels,
   count(*) FILTER(WHERE summary='/treinar') AS trainings,
   sum(CASE WHEN delta ? 'career' THEN greatest(0,COALESCE((delta->'career'->'after'->>'rank')::INTEGER,0)-COALESCE((delta->'career'->'before'->>'rank')::INTEGER,0)) ELSE 0 END) AS promotions,
   bool_or(COALESCE((delta->'career'->'after'->>'arcane')::BOOLEAN,FALSE) AND NOT COALESCE((delta->'career'->'before'->>'arcane')::BOOLEAN,FALSE)) AS arcane,
   jsonb_agg(delta->'office'->>'after') FILTER(WHERE delta ? 'office' AND delta->'office'->>'after' IS NOT NULL) AS offices
  FROM events WHERE squad_id IS NOT NULL GROUP BY squad_id,player_jid
 ), squads_report AS (
  SELECT q.id,q.name,
   s->'chars'->(s->'offices'->>('capitao:'||q.id))->>'name' AS captain,
   s->'chars'->(s->'offices'->>('vice-capitao:'||q.id))->>'name' AS vice,
   COALESCE((s->'squads'->q.id->>'stars')::INTEGER,q.stars) AS stars,
   COALESCE((s->'squads'->q.id->>'merits')::INTEGER,q.merits) AS squad_merits,
   (SELECT count(*) FROM jsonb_each(s->'chars') c WHERE c.value->>'squad'=q.id) AS member_count,
   COALESCE((SELECT sum(p.merits) FROM per_player p WHERE p.squad_id=q.id),0) AS weekly_personal_merits,
   COALESCE((SELECT jsonb_agg(jsonb_build_object('uid',p.player_jid,'name',COALESCE(s->'chars'->p.player_jid->>'name','Personagem sem nome'),'victories',p.victories,'merits',p.merits,'levels',p.levels,'trainings',p.trainings,'promotions',p.promotions,'arcane',p.arcane,'offices',COALESCE(p.offices,'[]'),
    'quests',COALESCE((SELECT jsonb_agg(DISTINCT jsonb_build_object('id',w.details->>'quest_id','title',w.details->>'title')) FROM weekly_quest_completions w WHERE w.completed_at>=start_at AND w.completed_at<end_at AND EXISTS(SELECT 1 FROM jsonb_array_elements(w.details->'members') m WHERE m->>'uid'=p.player_jid AND m->>'squad_id'=q.id)),'[]')) ORDER BY p.merits DESC,p.victories DESC,p.player_jid)
    FROM per_player p WHERE p.squad_id=q.id AND (p.victories>0 OR p.merits>0 OR p.levels>0 OR p.trainings>0 OR p.promotions>0 OR p.arcane OR p.offices IS NOT NULL)),'[]') AS achievements
  FROM squads q
 )
 SELECT jsonb_build_object('period_end',end_at,'period_start',start_at,'destination',p_destination,
  'timezone','America/Sao_Paulo','squads',COALESCE(jsonb_agg(to_jsonb(r) ORDER BY r.stars DESC,r.name),'[]')) INTO snapshot FROM squads_report r;
 snapshot=snapshot||jsonb_build_object('mvp',rpg_mvp_last_week(end_at));
 INSERT INTO weekly_announcements VALUES(end_at,start_at,p_destination,snapshot,'prepared',NULL);
 RETURN snapshot;
END $$;

CREATE OR REPLACE FUNCTION rpg_weekly_enqueue(p_end TIMESTAMPTZ,p_messages JSONB) RETURNS TEXT LANGUAGE plpgsql AS $$
DECLARE report weekly_announcements%ROWTYPE; m JSONB;
BEGIN
 SELECT * INTO report FROM weekly_announcements WHERE period_end=p_end FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Boletim não preparado'; END IF;
 IF report.status='queued' THEN RETURN 'duplicate'; END IF;
 IF jsonb_typeof(p_messages)<>'array' OR jsonb_array_length(p_messages)=0 THEN RAISE EXCEPTION 'Boletim vazio'; END IF;
 FOR m IN SELECT * FROM jsonb_array_elements(p_messages) LOOP
  IF NOT (EXISTS(SELECT 1 FROM jsonb_array_elements(report.snapshot->'squads') q WHERE q->>'id'=m->>'squad_id') OR (m->>'squad_id'='__mvp__' AND report.snapshot ? 'mvp')) OR length(m->>'body') NOT BETWEEN 1 AND 3900 OR (m->>'part')::INTEGER<1 THEN RAISE EXCEPTION 'Parte de boletim inválida'; END IF;
  INSERT INTO outbox(jid,body,agent,weekly_period_end,weekly_squad_id,weekly_part)
   VALUES(report.destination,m->>'body','weekly',p_end,m->>'squad_id',(m->>'part')::INTEGER)
   ON CONFLICT(weekly_period_end,weekly_squad_id,weekly_part) WHERE weekly_period_end IS NOT NULL DO NOTHING;
 END LOOP;
 IF EXISTS(SELECT 1 FROM jsonb_array_elements(report.snapshot->'squads') q WHERE NOT EXISTS(SELECT 1 FROM outbox o WHERE o.weekly_period_end=p_end AND o.weekly_squad_id=q->>'id')) THEN RAISE EXCEPTION 'Esquadrão ausente no boletim'; END IF;
 IF report.snapshot ? 'mvp' AND NOT EXISTS(SELECT 1 FROM outbox WHERE weekly_period_end=p_end AND weekly_squad_id='__mvp__') THEN RAISE EXCEPTION 'MVP ausente no boletim';END IF;
 UPDATE weekly_announcements SET status='queued',queued_at=clock_timestamp() WHERE period_end=p_end;
 UPDATE weekly_schedule SET next_due=((p_end AT TIME ZONE 'America/Sao_Paulo')+INTERVAL '7 days') AT TIME ZONE 'America/Sao_Paulo' WHERE id=1;
 RETURN 'queued';
END $$;
COMMIT;
