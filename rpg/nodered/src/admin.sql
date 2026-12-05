BEGIN;
CREATE TABLE IF NOT EXISTS admin_audit(id BIGSERIAL PRIMARY KEY,event_id TEXT UNIQUE NOT NULL,username TEXT NOT NULL,action TEXT NOT NULL,status TEXT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT now());
ALTER TABLE admin_audit ADD COLUMN IF NOT EXISTS targets JSONB NOT NULL DEFAULT '[]';
CREATE TABLE IF NOT EXISTS admin_settings(id INTEGER PRIMARY KEY CHECK(id=1),settings JSONB NOT NULL DEFAULT '{}',updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
INSERT INTO admin_settings(id) VALUES(1) ON CONFLICT DO NOTHING;
CREATE OR REPLACE FUNCTION rpg_admin_commit(p_expected TEXT,p_state TEXT,p_event TEXT,p_uid TEXT,p_jid TEXT,p_reply TEXT,p_agent TEXT,p_changes JSONB,p_ranks JSONB,p_notices JSONB,p_story JSONB,p_deletion JSONB,p_username TEXT,p_action TEXT,p_valid BOOLEAN) RETURNS TEXT LANGUAGE plpgsql AS $$
DECLARE result TEXT;
BEGIN
 result=rpg_flow_commit_delete(p_expected,p_state,p_event,p_uid,p_jid,p_reply,p_agent,p_changes,p_ranks,p_notices,p_story,p_deletion);
 IF result IN('accepted','deletion_busy') THEN INSERT INTO admin_audit(event_id,username,action,status,targets) VALUES(p_event,p_username,p_action,CASE WHEN result='deletion_busy' THEN result WHEN p_valid THEN 'accepted' ELSE 'rejected' END,CASE WHEN p_deletion IS NOT NULL AND p_deletion<>'null'::jsonb THEN jsonb_build_array(jsonb_build_object('name','[removido]')) ELSE COALESCE((SELECT jsonb_agg(jsonb_build_object('uid',v->>'player_jid','name',p_state::jsonb->'chars'->(v->>'player_jid')->>'name')) FROM jsonb_array_elements(p_changes)v),'[]'::jsonb) END) ON CONFLICT DO NOTHING;END IF;
 RETURN result;
END $$;
CREATE OR REPLACE FUNCTION rpg_admin_settings_save(p_settings JSONB,p_user TEXT,p_event TEXT) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE s JSONB; previous JSONB; k TEXT; v JSONB;
BEGIN
 SELECT body::jsonb INTO s FROM state WHERE id=1 FOR UPDATE;
 IF EXISTS(SELECT 1 FROM admin_audit WHERE event_id=p_event) THEN RETURN (SELECT settings FROM admin_settings WHERE id=1);END IF;
 IF (s->'awakening_encounter' IS NOT NULL AND s->'awakening_encounter'<>'null' AND s->'awakening_encounter'->>'outcome' IS NULL) OR (s->'arena'->'encounter' IS NOT NULL AND s->'arena'->'encounter'<>'null' AND s->'arena'->'encounter'->>'outcome' IS NULL) OR (s->'encounter' IS NOT NULL AND s->'encounter'<>'null' AND s->'encounter'->>'outcome' IS NULL) OR (s->'dungeons'->'encounter' IS NOT NULL AND s->'dungeons'->'encounter'<>'null' AND s->'dungeons'->'encounter'->>'outcome' IS NULL) OR s->'dungeons'->'portal'->>'status' IN('open','awaiting_announcement') THEN RAISE EXCEPTION 'Aguarde encerrar encontros e portais antes de alterar os grupos.';END IF;
 SELECT settings INTO previous FROM admin_settings WHERE id=1;
 p_settings=COALESCE(previous,'{}'::jsonb)||p_settings;
 FOR k,v IN SELECT * FROM jsonb_each(p_settings) LOOP
  IF k IN('PUNISHMENT_GROUP_JID','CHURCH_GROUP_JID','ARENA_GROUP_JID','AWAKENING_GROUP_JID','BANK_GROUP_JID') AND v#>>'{}'='' THEN CONTINUE;END IF;
  IF k<>ALL(ARRAY['PUNISHMENT_GROUP_JID','AWAKENING_GROUP_JID','ARENA_GROUP_JID','CHURCH_GROUP_JID','BANK_GROUP_JID','SHOP_GROUP_JID','SHEETS_GROUP_JID','GRIMOIRE_GROUP_JID','ADVENTURE_GROUP_JID','ANNOUNCEMENT_GROUP_JID','DUNGEON_GROUP_JID','INFIRMARY_GROUP_JID']) OR v#>>'{}' !~ '^[0-9]+@g.us$' THEN RAISE EXCEPTION 'Grupo inválido';END IF;
 END LOOP;
 UPDATE admin_settings SET settings=p_settings,updated_at=now() WHERE id=1;
 INSERT INTO admin_audit(event_id,username,action,status) VALUES(p_event,p_user,'configurar-grupos','accepted');
 RETURN p_settings;
END $$;
COMMIT;
