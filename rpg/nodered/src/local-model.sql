BEGIN;
CREATE TABLE IF NOT EXISTS local_model_control(id INT PRIMARY KEY CHECK(id=1),released BOOLEAN NOT NULL DEFAULT false,status TEXT NOT NULL DEFAULT 'unloaded',loaded BOOLEAN NOT NULL DEFAULT false,checked_at TIMESTAMPTZ,updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),warmed_at TIMESTAMPTZ,operation_id TEXT,last_response TEXT NOT NULL DEFAULT '',error_code TEXT);
INSERT INTO local_model_control(id) VALUES(1) ON CONFLICT DO NOTHING;
CREATE OR REPLACE FUNCTION rpg_local_model_command(a TEXT,rid TEXT,actor TEXT) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE c local_model_control;run BOOLEAN=false;
BEGIN
 SELECT * INTO c FROM local_model_control WHERE id=1 FOR UPDATE;
 IF EXISTS(SELECT 1 FROM admin_audit WHERE event_id='local-model:'||rid) THEN RETURN jsonb_build_object('execute',false,'control',to_jsonb(c));END IF;
 IF a NOT IN('warm','test','release','block','unload') THEN RAISE EXCEPTION 'Ação inválida';END IF;
 IF a='release' THEN
  IF c.status<>'ready' OR NOT c.loaded OR c.checked_at IS NULL OR c.checked_at<now()-interval '90 seconds' THEN RAISE EXCEPTION 'Aqueça o modelo e aguarde a confirmação de disponibilidade antes de liberar';END IF;
  UPDATE local_model_control SET released=true,updated_at=now() WHERE id=1;
 ELSIF a='block' THEN UPDATE local_model_control SET released=false,updated_at=now() WHERE id=1;
 ELSE
  IF c.status IN('warming','testing','unloading') AND c.updated_at>now()-interval '2 minutes' THEN RAISE EXCEPTION 'Operação local já em andamento';END IF;
  IF a='test' AND (NOT c.loaded OR c.status<>'ready') THEN RAISE EXCEPTION 'Ligue e aqueça antes de testar';END IF;
  UPDATE local_model_control SET released=false,status=CASE a WHEN 'warm' THEN 'warming' WHEN 'test' THEN 'testing' ELSE 'unloading' END,operation_id=rid,updated_at=now(),error_code=NULL WHERE id=1;run=true;
 END IF;
 INSERT INTO admin_audit(event_id,username,action,status) VALUES('local-model:'||rid,actor,'local-model-'||a,CASE WHEN run THEN 'started' ELSE 'accepted' END);
 SELECT * INTO c FROM local_model_control WHERE id=1;
 RETURN jsonb_build_object('execute',run,'control',to_jsonb(c));
END $$;
CREATE OR REPLACE FUNCTION rpg_local_model_finish(rid TEXT,ok BOOLEAN,answer TEXT,unload BOOLEAN) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE c local_model_control;
BEGIN
 SELECT * INTO c FROM local_model_control WHERE id=1 FOR UPDATE;
 IF c.operation_id IS DISTINCT FROM rid OR c.status NOT IN('warming','testing','unloading') THEN RETURN to_jsonb(c);END IF;
 UPDATE local_model_control SET released=false,status=CASE WHEN NOT ok THEN 'error' WHEN unload THEN 'unloaded' ELSE 'ready' END,loaded=ok AND NOT unload,checked_at=now(),updated_at=now(),warmed_at=CASE WHEN ok AND NOT unload THEN now() ELSE warmed_at END,last_response=left(COALESCE(answer,''),1500),error_code=CASE WHEN ok THEN NULL ELSE 'local_request_failed' END WHERE id=1;
 UPDATE admin_audit SET status=CASE WHEN ok THEN 'accepted' ELSE 'rejected' END WHERE event_id='local-model:'||rid;
 SELECT * INTO c FROM local_model_control WHERE id=1;RETURN to_jsonb(c);
END $$;
CREATE OR REPLACE FUNCTION rpg_local_model_observe(available BOOLEAN,is_loaded BOOLEAN,probe_started BIGINT DEFAULT NULL) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE c local_model_control;
BEGIN
 SELECT * INTO c FROM local_model_control WHERE id=1 FOR UPDATE;
 IF probe_started IS NOT NULL AND c.updated_at>to_timestamp(probe_started::double precision/1000) THEN RETURN to_jsonb(c);END IF;
 UPDATE local_model_control SET loaded=available AND is_loaded,checked_at=now(),released=CASE WHEN NOT available OR NOT is_loaded THEN false ELSE released END,status=CASE WHEN status IN('warming','testing','unloading') AND updated_at>now()-interval '2 minutes' THEN status WHEN NOT available THEN 'unavailable' WHEN NOT is_loaded THEN 'unloaded' WHEN status IN('warming','testing','unloading') THEN 'error' ELSE status END WHERE id=1;
 SELECT * INTO c FROM local_model_control WHERE id=1;RETURN to_jsonb(c);
END $$;
COMMIT;
