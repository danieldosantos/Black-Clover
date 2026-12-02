-- Propostas da IA são ambientação; não alteram fichas, recursos ou contratos.
CREATE TABLE IF NOT EXISTS npc_generation_receipts(event_id TEXT PRIMARY KEY,group_jid TEXT NOT NULL,npc_id TEXT,reason TEXT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE OR REPLACE FUNCTION rpg_story_cache_npcs(p_id BIGINT,p_narration TEXT,p_plan JSONB,p_private JSONB) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE raw TEXT; s JSONB; o RECORD; ctx JSONB; e JSONB; w JSONB; prop JSONB; n JSONB; existing RECORD; scene TEXT; nid TEXT; why TEXT='not_eligible'; seq INT; total INT; local_count INT; key TEXT; val TEXT; valid BOOLEAN=true; accepted BOOLEAN=false;
BEGIN
 -- Mesmo bloqueio da fonte transacional: commits concorrentes relêem o estado.
 SELECT body INTO raw FROM state WHERE id=1 FOR UPDATE;
 PERFORM rpg_story_cache(p_id,p_narration,p_plan,p_private);
 SELECT * INTO o FROM outbox WHERE id=p_id;
 IF o.story_ref IS NULL OR o.sent<>0 OR jsonb_typeof(p_plan->'npc_proposals') IS DISTINCT FROM 'array' OR jsonb_array_length(p_plan->'npc_proposals')<>1 THEN
  RETURN jsonb_build_object('body',o.body,'narration',o.narration);
 END IF;
 IF EXISTS(SELECT 1 FROM npc_generation_receipts WHERE event_id=o.story_ref) THEN RETURN jsonb_build_object('body',o.body,'narration',o.narration); END IF;
 SELECT context INTO ctx FROM campaign_contexts WHERE event_id=o.story_ref;
 s=raw::jsonb;
 IF ctx->'npc_creation'->>'slot'='adventure' AND s->'encounter'->>'quest_run' IS NOT NULL AND ctx->>'session_id'=o.jid||':'||(s->'encounter'->>'quest_run') THEN e=s->'encounter';
 ELSIF ctx->'npc_creation'->>'slot'='dungeon' AND ctx->>'session_id'=o.jid||':'||COALESCE(s->'dungeons'->'encounter'->>'dungeon_run','') THEN e=s->'dungeons'->'encounter';
 ELSE e=NULL; END IF;
 scene=COALESCE(e->>'quest_run',e->>'dungeon_run',e->>'campaign_id');
 IF ctx->'npc_creation'->>'allowed'='true' AND ctx->'npc_creation'->>'group_jid'=o.jid AND (e->>'npc_scope' IS NULL OR e->>'npc_scope'=o.jid) AND e IS NOT NULL AND e->>'outcome' IS NULL AND e->>'phase' IN ('objective','exploration') AND EXISTS(SELECT 1 FROM campaign_sessions WHERE id=ctx->>'session_id' AND group_jid=o.jid AND version=(ctx->>'version')::BIGINT) THEN
  w=COALESCE(s->'npc_worlds'->o.jid,jsonb_build_object('version',1,'npcs','{}'::jsonb,'promises','{}'::jsonb,'escaped','{}'::jsonb,'events','[]'::jsonb,'applied','{}'::jsonb,'sequence',0));
  SELECT count(*) FILTER(WHERE value->>'created_by'='ai'),count(*) FILTER(WHERE value->>'created_by'='ai' AND value->>'born_session'=scene) INTO total,local_count FROM jsonb_each(w->'npcs');
  prop=p_plan->'npc_proposals'->0;
  IF jsonb_typeof(prop) IS DISTINCT FROM 'object' THEN valid=false;
  ELSE
   IF (SELECT count(*) FROM jsonb_object_keys(prop))<>5 OR NOT prop ?& ARRAY['name','role','origin','personality','goal'] OR prop->>'role' NOT IN ('morador','comerciante','testemunha','viajante','mensageiro','oponente') THEN valid=false; END IF;
   FOREACH key IN ARRAY ARRAY['name','origin','personality','goal'] LOOP
    val=prop->>key;
    IF jsonb_typeof(prop->key) IS DISTINCT FROM 'string' OR length(trim(val))<3 OR length(val)>(CASE key WHEN 'name' THEN 60 WHEN 'goal' THEN 160 ELSE 120 END) OR val ~ '[[:cntrl:]<>|/0-9]' OR val ~ '[一-龯ぁ-んァ-ン]' THEN valid=false; END IF;
   END LOOP;
   IF lower(prop::text) ~ '(rei mago|capit[aã]o|administrador|admin|imperador|recompensa|b[oô]nus|invulner[aá]vel|onipotente|concede|moedas|ouro|diamante|n[ií]vel|mana infinita)' THEN valid=false; END IF;
  END IF;
  IF valid AND total<30 AND local_count<2 AND jsonb_array_length(COALESCE(e->'npc_ids','[]'))<4 THEN
   SELECT entry.key,entry.value INTO existing FROM jsonb_each(w->'npcs') AS entry WHERE lower(trim(entry.value->>'name'))=lower(trim(prop->>'name')) LIMIT 1;
   IF FOUND THEN nid=existing.key;why='existing_name'; -- Nunca sobrescrever identidade existente.
   ELSE
    nid='NA'||upper(substr(md5(o.jid||':'||scene||':'||lower(trim(prop->>'name'))),1,12));
    n=jsonb_build_object('id',nid,'name',trim(prop->>'name'),'role',prop->>'role','personality',trim(prop->>'personality'),'origin',trim(prop->>'origin'),'goal',trim(prop->>'goal'),'location',e->>'setting','status','ativo','public_facts','[]'::jsonb,'secrets','[]'::jsonb,'hypotheses','[]'::jsonb,'relations','{}'::jsonb,'created_by','ai','born_session',scene,'source_event',o.story_ref);
    w=jsonb_set(w,ARRAY['npcs',nid],n);seq=COALESCE((w->>'sequence')::INT,0)+1;w=jsonb_set(w,'{sequence}',to_jsonb(seq));
    w=jsonb_set(w,'{events}',COALESCE(w->'events','[]')||jsonb_build_array(jsonb_build_object('id','H'||seq,'at',now(),'actor','sistema','source','ai_npc_validated','reason','Proposta narrativa validada; evento '||o.story_ref,'entity',nid,'before',NULL,'after',n)));
    why='created';
   END IF;
   IF NOT COALESCE(e->'npc_ids','[]') ? nid THEN e=jsonb_set(e,'{npc_ids}',COALESCE(e->'npc_ids','[]')||to_jsonb(nid)); END IF;
   e=jsonb_set(e,'{npc_scope}',to_jsonb(o.jid));
   IF e ? 'dungeon_run' THEN s=jsonb_set(s,'{dungeons,encounter}',e); ELSE s=jsonb_set(s,'{encounter}',e); END IF;
   s=jsonb_set(s,'{npc_worlds}',COALESCE(s->'npc_worlds','{}')||jsonb_build_object(o.jid,w));
   UPDATE state SET body=s::TEXT WHERE id=1;
   UPDATE outbox SET body=body||E'\n\nNPC presente: '||nid||' — '||(w->'npcs'->nid->>'name')||'. Consulte /npc '||nid||'.' WHERE id=p_id;
   accepted=true;
  ELSE why=CASE WHEN valid THEN 'limit_reached' ELSE 'invalid_proposal' END; END IF;
 ELSE why='stale_or_unavailable_scene'; END IF;
 INSERT INTO npc_generation_receipts VALUES(o.story_ref,o.jid,CASE WHEN accepted THEN nid ELSE NULL END,why,now()) ON CONFLICT DO NOTHING;
 SELECT * INTO o FROM outbox WHERE id=p_id;
 RETURN jsonb_build_object('body',o.body,'narration',o.narration);
END $$;
