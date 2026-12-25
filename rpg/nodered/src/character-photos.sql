BEGIN;
CREATE TABLE IF NOT EXISTS character_photos(id BIGSERIAL PRIMARY KEY,player_jid TEXT NOT NULL,name TEXT NOT NULL,status TEXT NOT NULL CHECK(status IN('pending','approved','rejected','replaced','removed')),mime TEXT NOT NULL,data TEXT,created_at TIMESTAMPTZ NOT NULL DEFAULT now(),reviewed_at TIMESTAMPTZ,reviewed_by TEXT,reason TEXT);
CREATE UNIQUE INDEX IF NOT EXISTS character_photos_current ON character_photos(player_jid,status) WHERE status IN('pending','approved');
CREATE TABLE IF NOT EXISTS character_photo_settings(id INTEGER PRIMARY KEY CHECK(id=1),mode TEXT NOT NULL CHECK(mode IN('off','special','all')));
INSERT INTO character_photo_settings VALUES(1,'special') ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS character_photo_deliveries(job_id BIGINT PRIMARY KEY,player_jid TEXT NOT NULL,session_id TEXT,kind TEXT NOT NULL,sent_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS character_photo_deliveries_player ON character_photo_deliveries(player_jid,sent_at DESC);
CREATE OR REPLACE FUNCTION rpg_photo_notice(p_key TEXT,p_jid TEXT,p_body TEXT) RETURNS VOID LANGUAGE sql AS $$INSERT INTO outbox(jid,body,agent,event_id) SELECT p_jid,p_body,'admin',p_key WHERE p_jid ~ '@g[.]us$' ON CONFLICT DO NOTHING$$;
-- Uma única consulta por entrega de texto; sem foto aprovada, nem lê o estado do jogo.
CREATE OR REPLACE FUNCTION rpg_photo_for(p_uid TEXT,p_job BIGINT,p_event TEXT) RETURNS JSONB LANGUAGE plpgsql STABLE AS $$
DECLARE m TEXT;s JSONB;owner_id TEXT;f character_photos%ROWTYPE;sess TEXT;
BEGIN
 SELECT mode INTO m FROM character_photo_settings WHERE id=1;
 IF COALESCE(m,'off')='off' OR NOT EXISTS(SELECT 1 FROM character_photos WHERE status='approved') OR EXISTS(SELECT 1 FROM character_photo_deliveries WHERE job_id=p_job) THEN RETURN NULL;END IF;
 SELECT * INTO f FROM character_photos WHERE player_jid=p_uid AND status='approved';
 SELECT body::jsonb INTO s FROM state WHERE id=1;
 IF f.id IS NULL THEN
  SELECT x.id INTO owner_id FROM jsonb_each(COALESCE(s->'player_identity_aliases','{}'::jsonb)) a CROSS JOIN LATERAL jsonb_array_elements_text(a.value) x(id) WHERE a.value ? p_uid AND s->'chars' ? x.id LIMIT 1;
  SELECT * INTO f FROM character_photos WHERE player_jid=owner_id AND status='approved';IF f.id IS NULL THEN RETURN NULL;END IF;
 END IF;
 SELECT session_id INTO sess FROM campaign_events WHERE event_id=p_event;
 RETURN jsonb_build_object('uid',f.player_jid,'name',s->'chars'->f.player_jid->>'name','mode',m,'mime',f.mime,'data',f.data,'session',sess,
  'first',sess IS NOT NULL AND NOT EXISTS(SELECT 1 FROM character_photo_deliveries d WHERE d.player_jid=f.player_jid AND d.session_id=sess),
  'last_at',(SELECT extract(epoch FROM max(sent_at)) FROM character_photo_deliveries d WHERE d.player_jid=f.player_jid),
  'strongest',(SELECT b.technique_id FROM character_spellbook b JOIN specialized_spell_catalog c ON c.definition->>'id'=b.technique_id AND c.definition->>'specialization'=b.specialization WHERE b.player_jid=f.player_jid AND c.definition->'program' @> '[{"op":"attack"}]' ORDER BY (c.definition->>'mana')::numeric DESC,b.technique_id LIMIT 1));
END $$;
CREATE OR REPLACE FUNCTION rpg_photo_submit(p_uid TEXT,p_name TEXT,p_mime TEXT,p_data TEXT,p_event TEXT,p_jid TEXT) RETURNS TEXT LANGUAGE plpgsql AS $$
BEGIN
 INSERT INTO inbox(id,received) VALUES(p_event,extract(epoch FROM now())::bigint) ON CONFLICT DO NOTHING;IF NOT FOUND THEN RETURN 'duplicate';END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended('rpg-photo:'||p_uid,0));
 IF (SELECT count(*) FROM character_photos WHERE player_jid=p_uid AND created_at>now()-interval '24 hours')>=5 THEN
  PERFORM rpg_photo_notice('photo:'||p_event,p_jid,'📸 '||p_name||', você já enviou cinco fotos nas últimas 24 horas. Tente novamente mais tarde.');RETURN 'limited';
 END IF;
 UPDATE character_photos SET status='replaced',data=NULL,reviewed_at=now() WHERE player_jid=p_uid AND status='pending';
 INSERT INTO character_photos(player_jid,name,status,mime,data) VALUES(p_uid,p_name,'pending',p_mime,p_data);
 PERFORM rpg_photo_notice('photo:'||p_event,p_jid,'📸 Foto de *'||p_name||'* recebida! Ela aguarda a aprovação da administração.'||CASE WHEN EXISTS(SELECT 1 FROM character_photos WHERE player_jid=p_uid AND status='approved') THEN E'\nA foto atual continua valendo até lá.' ELSE '' END);
 RETURN 'pending';
END $$;
CREATE OR REPLACE FUNCTION rpg_photo_remove(p_uid TEXT,p_name TEXT,p_event TEXT,p_jid TEXT) RETURNS TEXT LANGUAGE plpgsql AS $$
DECLARE n INTEGER;
BEGIN
 INSERT INTO inbox(id,received) VALUES(p_event,extract(epoch FROM now())::bigint) ON CONFLICT DO NOTHING;IF NOT FOUND THEN RETURN 'duplicate';END IF;
 UPDATE character_photos SET status='removed',data=NULL,reviewed_at=now(),reviewed_by='jogador' WHERE player_jid=p_uid AND status IN('pending','approved');GET DIAGNOSTICS n=ROW_COUNT;
 PERFORM rpg_photo_notice('photo:'||p_event,p_jid,CASE WHEN n>0 THEN '🗑️ Foto de *'||p_name||'* removida. Suas mensagens voltam a sair só em texto.' ELSE p_name||', você não tem foto cadastrada.' END);RETURN 'removed';
END $$;
CREATE OR REPLACE FUNCTION rpg_photo_admin(p_action TEXT,p_id BIGINT,p_value TEXT,p_user TEXT,p_request TEXT,p_jid TEXT) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE f character_photos%ROWTYPE;
BEGIN
 IF COALESCE(p_user,'')='' OR p_request !~ '^[a-zA-Z0-9-]{16,80}$' THEN RAISE EXCEPTION 'Pedido administrativo inválido';END IF;
 INSERT INTO admin_audit(event_id,username,action,status,targets) VALUES('photo:'||p_request,p_user,'foto-'||p_action,'accepted',jsonb_build_array(jsonb_build_object('photo_id',p_id,'value',p_value))) ON CONFLICT DO NOTHING;
 IF NOT FOUND THEN RETURN jsonb_build_object('status','duplicate');END IF;
 IF p_action='mode' THEN UPDATE character_photo_settings SET mode=p_value WHERE id=1;RETURN jsonb_build_object('status','mode');END IF;
 SELECT * INTO f FROM character_photos WHERE id=p_id;IF FOUND THEN PERFORM pg_advisory_xact_lock(hashtextextended('rpg-photo:'||f.player_jid,0));SELECT * INTO f FROM character_photos WHERE id=p_id FOR UPDATE;END IF;
 IF f.id IS NULL OR f.status<>(CASE WHEN p_action='remove' THEN 'approved' ELSE 'pending' END) THEN UPDATE admin_audit SET status='rejected' WHERE event_id='photo:'||p_request;RETURN jsonb_build_object('status','stale');END IF;
 IF p_action='approve' THEN
  UPDATE character_photos SET status='replaced',data=NULL WHERE player_jid=f.player_jid AND status='approved';
  UPDATE character_photos SET status='approved',reviewed_at=now(),reviewed_by=p_user WHERE id=p_id;
  PERFORM rpg_photo_notice('photo-review:'||p_id,p_jid,'✅ A foto de *'||f.name||'* foi aprovada e já faz parte da sua jornada!');
 ELSE
  UPDATE character_photos SET status=CASE WHEN p_action='reject' THEN 'rejected' ELSE 'removed' END,data=NULL,reviewed_at=now(),reviewed_by=p_user,reason=NULLIF(p_value,'') WHERE id=p_id;
  PERFORM rpg_photo_notice('photo-'||p_action||':'||p_id,p_jid,CASE WHEN p_action='reject' THEN '📸 A foto de *'||f.name||'* não foi aprovada.' ELSE '📸 A foto de *'||f.name||'* foi retirada pela administração.' END||COALESCE(E'\nMotivo: '||NULLIF(p_value,''),'')||E'\nVocê pode enviar outra imagem com a legenda /foto.');
 END IF;
 RETURN jsonb_build_object('status',p_action);
END $$;
COMMIT;
