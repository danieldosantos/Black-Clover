BEGIN;
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS actor_jid TEXT;
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS await_cache_purge BOOLEAN NOT NULL DEFAULT false;
CREATE TABLE IF NOT EXISTS story_cache_invalidations(digest TEXT PRIMARY KEY,created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE OR REPLACE FUNCTION rpg_redact_text(t TEXT,u TEXT,n TEXT) RETURNS TEXT LANGUAGE plpgsql IMMUTABLE AS $$
DECLARE rest TEXT; output TEXT=''; pos INTEGER; start_at INTEGER=1; before_char TEXT; after_char TEXT;
BEGIN
 IF t IS NULL THEN RETURN NULL; END IF;
 rest=replace(t,u,'[removido]');IF n IS NULL OR length(n)<2 THEN RETURN rest; END IF;
 LOOP
  pos=strpos(lower(substring(rest FROM start_at)),lower(n));IF pos=0 THEN output=output||substring(rest FROM start_at);EXIT;END IF;pos=pos+start_at-1;
  before_char=CASE WHEN pos=1 THEN '' ELSE substring(rest FROM pos-1 FOR 1) END;after_char=substring(rest FROM pos+length(n) FOR 1);
  output=output||substring(rest FROM start_at FOR pos-start_at);
  IF (before_char='' OR before_char !~ '[[:alnum:]_]') AND (after_char='' OR after_char !~ '[[:alnum:]_]') THEN output=output||'[removido]';ELSE output=output||substring(rest FROM pos FOR length(n));END IF;
  start_at=pos+length(n);
 END LOOP;
 RETURN output;
END $$;
-- Skip rows and subtrees with no candidate references, including JSON-escaped names.
CREATE OR REPLACE FUNCTION rpg_redaction_candidate(t TEXT,u TEXT,n TEXT) RETURNS BOOLEAN LANGUAGE sql IMMUTABLE AS $$
 SELECT strpos(t,u)>0 OR (length(n)>=2 AND (
  strpos(lower(t),lower(n))>0 OR
  strpos(lower(t),lower(substring(to_jsonb(n)::text FROM 2 FOR length(to_jsonb(n)::text)-2)))>0
 ));
$$;
CREATE OR REPLACE FUNCTION rpg_redact_json(v JSONB,u TEXT,n TEXT,f TEXT) RETURNS JSONB LANGUAGE plpgsql IMMUTABLE AS $$
DECLARE result JSONB;
BEGIN
 IF v IS NULL OR NOT COALESCE(rpg_redaction_candidate(v::text,u,n),false) THEN RETURN v; END IF;
 CASE jsonb_typeof(v)
 WHEN 'object' THEN
  IF v->>'uid'=u OR v->>'player_jid'=u OR v->>'actor'=u OR v->>'actor_token'='p:'||u OR v->>'target_token'='p:'||u THEN RETURN NULL; END IF;
  WITH scrubbed AS MATERIALIZED (
   SELECT key,rpg_redact_json(value,u,n,CASE WHEN key IN ('before','after') THEN f ELSE key END) AS val
   FROM jsonb_each(v) WHERE key NOT IN (u,'p:'||u)
  )
  SELECT COALESCE(jsonb_object_agg(key,val),'{}'::jsonb) INTO result FROM scrubbed WHERE val IS NOT NULL;
  RETURN result;
 WHEN 'array' THEN
  WITH scrubbed AS MATERIALIZED (
   SELECT ord,rpg_redact_json(value,u,n,f) AS val FROM jsonb_array_elements(v) WITH ORDINALITY AS x(value,ord)
  )
  SELECT COALESCE(jsonb_agg(val ORDER BY ord),'[]'::jsonb) INTO result FROM scrubbed WHERE val IS NOT NULL;
  RETURN result;
 WHEN 'string' THEN
  IF v#>>'{}'=u OR v#>>'{}'='p:'||u THEN RETURN NULL;END IF;
  IF f=ANY(ARRAY['name','title','text','scene','history','body','description','diagnosis','narration','attacker','target','clues','captain','vice','input','player_input','record','intent_note','issuer']) THEN RETURN to_jsonb(rpg_redact_text(v#>>'{}',u,n));END IF;
  RETURN v;
 ELSE RETURN v;
 END CASE;
END $$;
CREATE OR REPLACE FUNCTION rpg_redact_json(v JSONB,u TEXT,n TEXT) RETURNS JSONB LANGUAGE sql IMMUTABLE AS $$ SELECT rpg_redact_json(v,u,n,'') $$;
CREATE OR REPLACE FUNCTION rpg_flow_commit_delete(p_expected TEXT,p_state TEXT,p_event TEXT,p_uid TEXT,p_jid TEXT,p_reply TEXT,p_agent TEXT,p_changes JSONB,p_ranks JSONB,p_notices JSONB,p_story JSONB,p_deletion JSONB) RETURNS TEXT LANGUAGE plpgsql AS $$
DECLARE current_state TEXT; target TEXT; player_name TEXT; owned TEXT[]; affected TEXT[]; result TEXT; cleaned JSONB; k TEXT; c JSONB;
BEGIN
 IF p_deletion IS NULL OR p_deletion='null'::jsonb THEN
  result=rpg_flow_commit_story(p_expected,p_state,p_event,p_uid,p_jid,p_reply,p_agent,p_changes,p_ranks,p_notices,p_story);
  IF result='accepted' THEN UPDATE outbox SET actor_jid=p_uid WHERE event_id=p_event;END IF;RETURN result;
 END IF;
 SELECT body INTO current_state FROM state WHERE id=1 FOR UPDATE;
 IF EXISTS(SELECT 1 FROM inbox WHERE id=p_event) THEN RETURN 'duplicate';END IF;
 IF current_state IS DISTINCT FROM p_expected THEN RETURN 'retry';END IF;
 target=p_deletion->>'uid';player_name=current_state::jsonb->'chars'->target->>'name';
 IF target IS NULL OR player_name IS NULL OR player_name IS DISTINCT FROM p_deletion->>'name' OR p_state::jsonb->'chars' ? target THEN RAISE EXCEPTION 'Invalid deletion target';END IF;
 -- Ordem: estado -> boletins -> fila. Impede novos envios durante a limpeza.
 LOCK TABLE weekly_announcements IN EXCLUSIVE MODE;
 LOCK TABLE outbox IN SHARE ROW EXCLUSIVE MODE;
 IF EXISTS(SELECT 1 FROM inbox WHERE id=p_event) THEN RETURN 'duplicate';END IF;
 IF EXISTS(SELECT 1 FROM outbox WHERE sent=0 AND lease_until>extract(epoch from now())) THEN
  INSERT INTO inbox(id,received) VALUES(p_event,floor(extract(epoch from now()))::bigint);
  INSERT INTO outbox(jid,body,agent,event_id) VALUES(p_jid,'Há respostas em envio. Aguarde alguns segundos e repita /delete confirmar '||(p_deletion->>'code')||'. Nenhum cadastro foi excluído.','admin',p_event);
  RETURN 'deletion_busy';
 END IF;
 SELECT COALESCE(array_agg(DISTINCT id),'{}') INTO owned FROM(
  SELECT event_id AS id FROM character_events WHERE player_jid=target
  UNION SELECT event_id FROM campaign_events WHERE actor=target
  UNION SELECT event_id FROM outbox WHERE actor_jid=target
 )x WHERE id IS NOT NULL;
 SELECT COALESCE(array_agg(event_id),'{}') INTO affected FROM campaign_contexts WHERE event_id=ANY(owned) OR strpos(context::text,target)>0 OR rpg_redact_text(context::text,target,player_name)<>context::text;
 INSERT INTO story_cache_invalidations(digest)
  SELECT DISTINCT story_digest FROM outbox WHERE story_ref=ANY(affected) AND story_digest IS NOT NULL ON CONFLICT DO NOTHING;
 INSERT INTO story_cache_invalidations(digest)
  SELECT DISTINCT md5(context::text) FROM campaign_contexts WHERE event_id=ANY(affected) ON CONFLICT DO NOTHING;
 DELETE FROM outbox WHERE agent='awakening' AND story_ref=ANY(affected);
 DELETE FROM outbox WHERE left(event_id,length('spirit:'||target||':'))='spirit:'||target||':' OR actor_jid=target OR event_id=ANY(owned) OR left(event_id,length('medical:'||target||':'))='medical:'||target||':';
 UPDATE outbox SET body=rpg_redact_text(body,target,player_name),narration=rpg_redact_text(narration,target,player_name),actor_jid=CASE WHEN actor_jid=target THEN NULL ELSE actor_jid END
 WHERE actor_jid=target OR rpg_redaction_candidate(concat_ws(' ',body,narration),target,player_name);
 UPDATE outbox SET story_ref=NULL,story_digest=NULL WHERE story_ref=ANY(affected);
 DELETE FROM campaign_scene_plans WHERE event_id=ANY(affected) OR rpg_redact_text(public_plan::text||private_notes::text,target,player_name)<>public_plan::text||private_notes::text;
 DELETE FROM campaign_contexts WHERE event_id=ANY(affected);
 DELETE FROM campaign_events WHERE actor=target;
 UPDATE campaign_events SET actor_name=rpg_redact_text(actor_name,target,player_name),input=rpg_redact_text(input,target,player_name),body=rpg_redact_text(body,target,player_name)
 WHERE rpg_redaction_candidate(concat_ws(' ',actor_name,input,body),target,player_name);
 UPDATE campaign_sessions SET title=rpg_redact_text(title,target,player_name) WHERE rpg_redaction_candidate(title,target,player_name);
 DELETE FROM character_events WHERE player_jid=target;
 UPDATE character_events SET summary=rpg_redact_text(summary,target,player_name),changes=COALESCE(rpg_redact_json(changes::jsonb,target,player_name),'{}')::text
 WHERE rpg_redaction_candidate(concat_ws(' ',summary,changes),target,player_name);
 DELETE FROM medical_cases WHERE player_jid=target;
 DELETE FROM inventory WHERE player_jid=target;
 DELETE FROM squad_members WHERE player_jid=target;
 DELETE FROM character_careers WHERE player_jid=target;
 DELETE FROM command_offices WHERE player_jid=target;
 DELETE FROM character_photos WHERE player_jid=target;
 DELETE FROM character_photo_deliveries WHERE player_jid=target;
 DELETE FROM characters WHERE player_jid=target;
 -- Execuções exclusivas são removidas; execuções compartilhadas mantêm resultados coletivos.
 DELETE FROM squad_awards WHERE run_id IN(SELECT id FROM quest_runs WHERE members::jsonb=jsonb_build_array(target));
 DELETE FROM quest_run_squads WHERE run_id IN(SELECT id FROM quest_runs WHERE members::jsonb=jsonb_build_array(target));
 DELETE FROM quest_runs WHERE members::jsonb=jsonb_build_array(target);
 DELETE FROM quests WHERE id IN(SELECT 'DP'||upper(substr(md5(target||':'||lev),1,12))||'-L'||lev FROM unnest(ARRAY[30,60,90])lev) AND NOT EXISTS(SELECT 1 FROM quest_runs WHERE quest_id=quests.id);
 UPDATE quest_runs SET members=COALESCE(rpg_redact_json(members::jsonb,target,player_name),'[]')::text,rewards=rpg_redact_json(rewards::jsonb,target,player_name)::text
 WHERE rpg_redaction_candidate(concat_ws(' ',members,rewards),target,player_name);
 UPDATE quest_run_squads SET members=COALESCE(rpg_redact_json(members::jsonb,target,player_name),'[]')::text WHERE rpg_redaction_candidate(members,target,player_name);
 DELETE FROM dungeon_runs WHERE details->'members'=jsonb_build_array(target);
 UPDATE dungeon_runs SET details=rpg_redact_json(details,target,player_name) WHERE rpg_redaction_candidate(details::text,target,player_name);
 DELETE FROM dungeon_attempts WHERE details->>'created_by'=target;
 UPDATE dungeon_attempts SET details=rpg_redact_json(details,target,player_name) WHERE rpg_redaction_candidate(details::text,target,player_name);
 UPDATE weekly_quest_completions SET details=rpg_redact_json(details,target,player_name) WHERE rpg_redaction_candidate(details::text,target,player_name);
 UPDATE weekly_announcements SET snapshot=rpg_redact_json(snapshot,target,player_name) WHERE rpg_redaction_candidate(snapshot::text,target,player_name);
 cleaned=rpg_redact_json(p_state::jsonb,target,player_name);
 FOR k,c IN SELECT * FROM jsonb_each(current_state::jsonb->'chars') LOOP
  IF k<>target AND cleaned->'chars' ? k THEN cleaned=jsonb_set(cleaned,ARRAY['chars',k,'name'],c->'name');END IF;
 END LOOP;
 result=rpg_flow_commit_story(p_expected,cleaned::text,p_event,p_uid,p_jid,p_reply,'admin','[]',p_ranks,p_notices,NULL);
 IF result<>'accepted' THEN RAISE EXCEPTION 'Deletion changed during transaction';END IF;
 UPDATE outbox SET await_cache_purge=EXISTS(SELECT 1 FROM story_cache_invalidations) WHERE event_id=p_event;
 RETURN result;
END $$;
COMMIT;
