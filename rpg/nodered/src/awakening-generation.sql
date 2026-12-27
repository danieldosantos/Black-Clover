CREATE OR REPLACE FUNCTION rpg_awakening_evidence(p_state JSONB,p_uid TEXT,p_adventure TEXT,p_dungeon TEXT) RETURNS JSONB LANGUAGE sql STABLE AS $$
 WITH sessions AS(
 SELECT p_adventure||':'||key AS sid FROM jsonb_each(COALESCE(p_state->'quest_runs','{}')) WHERE value->>'status'='completed' AND COALESCE(value->'eligible_members','[]') ? p_uid AND value->'rewards'->'personal_awakening' IS NULL
 UNION ALL SELECT p_dungeon||':'||key FROM jsonb_each(COALESCE(p_state->'dungeons'->'runs','{}')) WHERE value->>'status'='completed' AND COALESCE(value->'eligible_members','[]') ? p_uid
 ), ranked AS(SELECT id,event_id,session_id,kind,left(input,450) AS input,left(body,700) AS text,created_at,row_number() OVER(PARTITION BY session_id,kind ORDER BY id DESC) rn FROM campaign_events WHERE actor=p_uid AND session_id IN(SELECT sid FROM sessions) AND (kind='player_intent' OR (kind='mechanical' AND input ~ '^/(usar|acao|mover|reagir|aceitar-combinacao|proteger|evacuar|socorrer|resgatar|escoltar|investigar|negociar|explorar|conversar|avancar|escolher|confirmar)([[:space:]]|$)'))),ev AS(SELECT * FROM ranked WHERE rn<=3 ORDER BY id DESC LIMIT 60)
 SELECT COALESCE(jsonb_agg(jsonb_build_object('id',event_id,'session',session_id,'kind',kind,'input',input,'text',text,'at',created_at) ORDER BY id),'[]') FROM ev;
$$;
-- Recorte curto para a IA: históricos inteiros excediam o limite dos provedores e misturavam IDs longos.
CREATE OR REPLACE FUNCTION rpg_awakening_digest(p_evidence JSONB) RETURNS JSONB LANGUAGE sql IMMUTABLE AS $$
 WITH ev AS(SELECT e,(e->>'at')::TIMESTAMPTZ AS at,e->>'kind' AS kind,e->>'session' AS sid,row_number() OVER(PARTITION BY e->>'kind',e->>'session' ORDER BY (e->>'at')::TIMESTAMPTZ DESC,e->>'id') AS per_session FROM jsonb_array_elements(p_evidence)e),
 picked AS(SELECT *,row_number() OVER(PARTITION BY kind ORDER BY per_session,at DESC,e->>'id') AS rn FROM ev),
 chosen AS(SELECT *,row_number() OVER(ORDER BY at,e->>'id') AS n,dense_rank() OVER(ORDER BY sid) AS s FROM picked WHERE (kind='player_intent' AND rn<=6) OR (kind='mechanical' AND rn<=12))
 SELECT COALESCE(jsonb_agg(jsonb_build_object('id','E'||lpad(n::TEXT,2,'0'),'ref',e->>'id','session','S'||s,'kind',kind,'input',left(e->>'input',240),'text',left(regexp_replace(e->>'text','\s+',' ','g'),260),'at',e->'at') ORDER BY n),'[]') FROM chosen;
$$;
CREATE OR REPLACE FUNCTION rpg_awakening_tick(p_groups JSONB) RETURNS INT LANGUAGE plpgsql AS $$
DECLARE target TEXT;s JSONB; raw TEXT; uid TEXT; c JSONB; book JSONB; stages JSONB; st JSONB; lev INT; eligible BOOLEAN; evidence JSONB; n_sessions INT; mechanical INT; scenes INT; day TEXT; attempts INT; event TEXT; sid TEXT; ctx JSONB; cutoff TIMESTAMPTZ; jobs INT=0; budget INT=0;
BEGIN
 target=COALESCE(NULLIF(p_groups->>'AWAKENING_GROUP_JID',''),p_groups->>'SHEETS_GROUP_JID');IF COALESCE(target,'')='' THEN RETURN 0; END IF;
 SELECT body INTO raw FROM state WHERE id=1 FOR UPDATE;s=raw::jsonb;day=to_char(now() AT TIME ZONE 'America/Sao_Paulo','YYYY-MM-DD');
 FOR uid,c IN SELECT * FROM jsonb_each(COALESCE(s->'chars','{}')) LOOP
  book=COALESCE(c->'awakenings','{"version":2,"stages":{}}');stages=COALESCE(book->'stages','{}');lev=NULL;
  IF c->'medical'->>'status'='dead' THEN CONTINUE; END IF;
  FOREACH lev IN ARRAY ARRAY[30,60,90] LOOP
   IF stages->(lev::TEXT)->>'status' IS DISTINCT FROM 'rewarded' THEN EXIT; END IF;
  END LOOP;
  IF stages->(lev::TEXT)->>'status'='rewarded' OR (c->>'level')::INT<lev THEN CONTINUE; END IF;
  st=COALESCE(stages->(lev::TEXT),'{"status":"awaiting_evidence"}');
  IF st->>'status' NOT IN ('awaiting_evidence','needs_generation','generating') THEN CONTINUE; END IF;
  IF st->>'next_try' IS NOT NULL AND (st->>'next_try')::TIMESTAMPTZ>now() THEN CONTINUE; END IF;
  IF EXISTS(SELECT 1 FROM outbox ob WHERE ob.agent='awakening' AND ob.sent=0 AND ob.body=uid||':'||lev AND ob.attempts<ob.attempt_limit) THEN CONTINUE; END IF;
  evidence=rpg_awakening_evidence(s,uid,p_groups->>'ADVENTURE_GROUP_JID',p_groups->>'DUNGEON_GROUP_JID');
  SELECT count(DISTINCT e->>'session'),count(*) FILTER(WHERE e->>'kind'='mechanical'),count(*) FILTER(WHERE e->>'kind'='player_intent') INTO n_sessions,mechanical,scenes FROM jsonb_array_elements(evidence)e;
  cutoff=CASE WHEN lev=30 THEN NULL ELSE (stages->((lev-30)::TEXT)->>'rewarded_at')::TIMESTAMPTZ END;
  IF n_sessions<3 OR mechanical<2 OR scenes<1 OR (cutoff IS NOT NULL AND NOT EXISTS(SELECT 1 FROM jsonb_array_elements(evidence)e WHERE (e->>'at')::TIMESTAMPTZ>cutoff)) THEN st=st||jsonb_build_object('status','awaiting_evidence','evidence_sessions',n_sessions,'mechanical_events',mechanical,'scenes',scenes);
  ELSE
   attempts=CASE WHEN st->>'generation_day'=day THEN COALESCE((st->>'generation_attempts_today')::INT,0) ELSE 0 END;
   IF attempts>=2 OR budget>=2 THEN CONTINUE; END IF;budget=budget+1;
   event='awakening:'||md5(uid)||':'||lev||':'||day||':'||(attempts+1);sid='awakening:'||md5(uid)||':'||lev;
   ctx=jsonb_build_object('session_id',sid,'event_id',event,'title','Preparação de batalha pessoal','allowed_commands','[]'::jsonb,'awakening_generation',jsonb_build_object('owner',uid,'level',lev,'after',cutoff,'evidence',rpg_awakening_digest(evidence),'story',left(COALESCE(c->>'history',''),900),'name',c->>'name','group_jid',target));
   INSERT INTO campaign_sessions VALUES(sid,target,'Preparação de despertar pessoal',1,now()) ON CONFLICT(id) DO UPDATE SET version=campaign_sessions.version+1,updated_at=now();
   INSERT INTO campaign_contexts VALUES(event,sid,ctx) ON CONFLICT DO NOTHING;
   INSERT INTO outbox(jid,body,agent,event_id,story_ref,story_digest) VALUES(target,uid||':'||lev,'awakening',event,event,md5(ctx::TEXT)) ON CONFLICT DO NOTHING;
   st=st||jsonb_build_object('status','generating','generation_event',event,'generation_day',day,'generation_attempts_today',attempts+1,'next_try',now()+interval '1 hour','evidence_sessions',n_sessions);jobs=jobs+1;
  END IF;
  stages=jsonb_set(stages,ARRAY[lev::TEXT],st);book=jsonb_set(book,'{stages}',stages);s=jsonb_set(s,ARRAY['chars',uid,'awakenings'],book);
 END LOOP;
 IF s::TEXT IS DISTINCT FROM raw THEN UPDATE state SET body=s::TEXT WHERE id=1; END IF;RETURN jobs;
END $$;
CREATE OR REPLACE FUNCTION rpg_story_cache_awakenings(p_id BIGINT,p_narration TEXT,p_plan JSONB,p_private JSONB) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE o RECORD;s JSONB;raw TEXT;ctx JSONB;g JSONB;uid TEXT;lev INT;c JSONB;st JSONB;proposal JSONB;refs JSONB;chosen JSONB;valid BOOLEAN=true;key TEXT;mid TEXT;mission JSONB;rival JSONB;
BEGIN
 SELECT * INTO o FROM outbox WHERE id=p_id;
 IF o.agent IS DISTINCT FROM 'awakening' THEN RETURN rpg_story_cache_npcs(p_id,p_narration,p_plan,p_private); END IF;
 SELECT body INTO raw FROM state WHERE id=1 FOR UPDATE;s=raw::jsonb;SELECT context INTO ctx FROM campaign_contexts WHERE event_id=o.story_ref;g=ctx->'awakening_generation';uid=g->>'owner';lev=(g->>'level')::INT;c=s->'chars'->uid;st=c->'awakenings'->'stages'->(lev::TEXT);
 IF c IS NOT NULL AND st->>'generation_event'=o.story_ref AND st->>'status'='available' AND o.body<>uid||':'||lev AND o.body<>'' THEN RETURN jsonb_build_object('skip_send',false,'body',o.body,'narration',''); END IF;
 IF c IS NULL OR lev NOT IN(30,60,90) OR (c->>'level')::INT<lev OR st->>'generation_event' IS DISTINCT FROM o.story_ref OR st->>'status' IS DISTINCT FROM 'generating' OR c->'medical'->>'status'='dead' THEN RETURN jsonb_build_object('skip_send',true); END IF;
 proposal=p_plan->'awakening_proposal';
 IF jsonb_typeof(proposal) IS DISTINCT FROM 'object' THEN valid=false;
 ELSE
  FOREACH key IN ARRAY ARRAY['title','premise','personality'] LOOP
   IF jsonb_typeof(proposal->key) IS DISTINCT FROM 'string' OR length(trim(proposal->>key))<10 OR length(proposal->>key)>(CASE WHEN key='title' THEN 100 ELSE 800 END) OR proposal->>key ~ '[[:cntrl:]<>]' THEN valid=false; END IF;
  END LOOP;
 END IF;
 -- Depois de duas respostas inválidas no dia, uma batalha padrão evita que o jogador fique preso.
 IF NOT valid AND COALESCE((st->>'generation_attempts_today')::INT,0)>=2 THEN
  valid=true;proposal=jsonb_build_object('title','O Eco das Próprias Batalhas','premise','Criaturas cercam a estrada por onde '||(c->>'name')||' costuma voltar das missões. Atrás delas vem alguém que acompanhou cada combate de longe e agora quer uma resposta: até onde vai a força de quem diz lutar por um ideal?','personality','Os registros mostram alguém que enfrenta o perigo de frente. A luta coloca essa disposição à prova.','evidence_ids','[]'::jsonb,'fallback',true);
 END IF;
 IF valid THEN
  -- Mantém as evidências citadas pela IA e completa o mínimo com registros reais do mesmo recorte.
  refs=CASE WHEN jsonb_typeof(proposal->'evidence_ids')='array' THEN proposal->'evidence_ids' ELSE '[]'::jsonb END;
  SELECT COALESCE(jsonb_agg(e ORDER BY e->>'id'),'[]'),COALESCE(jsonb_agg(e->>'id' ORDER BY e->>'id'),'[]') INTO chosen,refs FROM(
   SELECT e FROM(SELECT e,refs ? (e->>'id') AS cited,row_number() OVER(PARTITION BY e->>'kind' ORDER BY (refs ? (e->>'id')) DESC,(e->>'at')::TIMESTAMPTZ DESC) AS rn FROM jsonb_array_elements(g->'evidence')e)x WHERE cited OR (e->>'kind'='mechanical' AND rn<=2) OR (e->>'kind'='player_intent' AND rn<=1))y;
  IF jsonb_array_length(refs)=0 THEN valid=false; END IF;
 END IF;
 rival=proposal->'rival';
 IF jsonb_typeof(rival) IS DISTINCT FROM 'object' OR EXISTS(SELECT 1 FROM unnest(ARRAY['name','motive','entrance','final'])k WHERE jsonb_typeof(rival->k) IS DISTINCT FROM 'string' OR length(rival->>k)<3 OR length(rival->>k)>240 OR rival->>k ~ '[[:cntrl:]<>/|0-9]') OR EXISTS(SELECT 1 FROM jsonb_each(s->'chars')p WHERE lower(p.value->>'name')=lower(rival->>'name')) THEN
  rival=jsonb_build_object('name','Cavaleiro das Cinzas','motive','Alguém marcado pelas batalhas de '||(c->>'name')||', que voltou para provar que seu ideal não resiste à dor.','entrance','Você chegou até aqui sem entender o que deixou pelo caminho.','final','Então mostre do que esse seu grimório é feito!');
 END IF;
 IF valid THEN
  mid='DP'||upper(substr(md5(uid||':'||lev),1,12))||'-L'||lev;mission=jsonb_build_object('id',mid,'title',trim(proposal->>'title'),'premise',trim(proposal->>'premise'),'personality',trim(proposal->>'personality'),'kind','battle','rival',jsonb_build_object('name',trim(rival->>'name'),'motive',trim(rival->>'motive'),'entrance',trim(rival->>'entrance'),'final',trim(rival->>'final')),'evidence_ids',refs,'evidence_snapshot',chosen,'generated_at',now(),'generation_event',o.story_ref);
  st=(st-'last_generation_error')||jsonb_build_object('status','available','mission',mission,'history',COALESCE(st->'history','[]')||jsonb_build_array(jsonb_build_object('at',now(),'source',CASE WHEN proposal ? 'fallback' THEN 'standard_battle' ELSE 'ai_mission_validated' END,'evidence_ids',refs)));
  UPDATE outbox SET body='⚔️ *Despertar NV'||lev||' — '||(c->>'name')||E'*\n\n*'||(mission->>'title')||E'*\n'||(mission->>'premise')||E'\n\nRival: *'||(mission->'rival'->>'name')||E'*\n'||(mission->'rival'->>'motive')||E'\n\nBatalha individual em '||(CASE WHEN lev=30 THEN 'duas' ELSE 'três' END)||E' fases. Derrota não mata nem interna.\nQuando estiver pronto, use /iniciar-despertar em Clover - Desperta.',narration='' WHERE id=p_id;
 ELSE st=st||jsonb_build_object('status','needs_generation','last_generation_error','Nenhuma proposta válida; próxima tentativa respeita o limite diário.');UPDATE outbox SET body='',narration='' WHERE id=p_id;END IF;
 s=jsonb_set(s,ARRAY['chars',uid,'awakenings','stages',lev::TEXT],st);UPDATE state SET body=s::TEXT WHERE id=1;RETURN jsonb_build_object('skip_send',NOT valid,'body',(SELECT body FROM outbox WHERE id=p_id),'narration','');
END $$;
