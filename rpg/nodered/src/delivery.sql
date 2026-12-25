BEGIN;
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS attempt_limit INTEGER NOT NULL DEFAULT 2;
ALTER TABLE outbox ADD COLUMN IF NOT EXISTS last_error TEXT;
CREATE TABLE IF NOT EXISTS manual_delivery_requests(request_id TEXT PRIMARY KEY,job_id BIGINT NOT NULL,username TEXT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE OR REPLACE FUNCTION rpg_manual_delivery(p_job BIGINT,p_user TEXT,p_request TEXT,p_destinations TEXT[]) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE j outbox%ROWTYPE; previous BIGINT;
BEGIN
 IF p_user IS NULL OR length(p_user)=0 OR p_request !~ '^[a-zA-Z0-9-]{16,80}$' THEN RAISE EXCEPTION 'Pedido administrativo inválido';END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended('rpg-manual-delivery:'||p_request,0));
 SELECT job_id INTO previous FROM manual_delivery_requests WHERE request_id=p_request;
 IF FOUND THEN IF previous<>p_job THEN RAISE EXCEPTION 'Identificador já usado para outro envio';END IF;RETURN jsonb_build_object('status','duplicate','job_id',p_job);END IF;
 SELECT * INTO j FROM outbox WHERE id=p_job FOR UPDATE;
 IF NOT FOUND THEN RETURN jsonb_build_object('status','not_found');END IF;
 IF j.sent=2 THEN RETURN jsonb_build_object('status','already_discarded');END IF;
 IF j.sent<>0 THEN RETURN jsonb_build_object('status','already_sent');END IF;
 IF NOT j.jid=ANY(p_destinations) THEN RETURN jsonb_build_object('status','invalid_destination');END IF;
 IF j.lease_until>extract(epoch from now()) OR j.attempts<j.attempt_limit THEN RETURN jsonb_build_object('status','busy');END IF;
 -- Cada clique autoriza exatamente uma tentativa adicional, sem zerar o histórico.
 UPDATE outbox SET attempt_limit=attempts+1,retry_at=extract(epoch from now()),lease_until=0 WHERE id=p_job;
 INSERT INTO manual_delivery_requests VALUES(p_request,p_job,p_user,now());
 INSERT INTO admin_audit(event_id,username,action,status,targets) VALUES('manual-delivery:'||p_request,p_user,'enviar-informativo','accepted',jsonb_build_array(jsonb_build_object('job_id',p_job)));
 RETURN jsonb_build_object('status','queued','job_id',p_job);
END $$;
CREATE OR REPLACE FUNCTION rpg_discard_delivery(p_job BIGINT,p_user TEXT,p_request TEXT) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE j outbox%ROWTYPE; previous BIGINT;
BEGIN
 IF p_user IS NULL OR length(p_user)=0 OR p_request !~ '^[a-zA-Z0-9-]{16,80}$' THEN RAISE EXCEPTION 'Pedido administrativo inválido';END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended('rpg-manual-delivery:'||p_request,0));
 SELECT job_id INTO previous FROM manual_delivery_requests WHERE request_id=p_request;
 IF FOUND THEN IF previous<>p_job THEN RAISE EXCEPTION 'Identificador já usado para outro envio';END IF;RETURN jsonb_build_object('status','duplicate','job_id',p_job);END IF;
 SELECT * INTO j FROM outbox WHERE id=p_job FOR UPDATE;
 IF NOT FOUND THEN RETURN jsonb_build_object('status','not_found');END IF;
 IF j.sent=2 THEN RETURN jsonb_build_object('status','already_discarded');END IF;
 IF j.sent<>0 THEN RETURN jsonb_build_object('status','already_sent');END IF;
 IF j.lease_until>extract(epoch from now()) OR j.attempts<j.attempt_limit THEN RETURN jsonb_build_object('status','busy');END IF;
 -- A abertura da masmorra depende da entrega deste anúncio; descartá-lo travaria o portal.
 IF j.event_id IS NOT NULL AND EXISTS(SELECT 1 FROM state WHERE id=1 AND body::jsonb->'dungeons'->'portal'->>'announcement_event'=j.event_id AND body::jsonb->'dungeons'->'portal'->>'status' IN('awaiting_announcement','delivery_failed')) THEN RETURN jsonb_build_object('status','required');END IF;
 -- sent=2: retirado da fila sem entrega; texto, tentativas e última falha permanecem.
 UPDATE outbox SET sent=2,lease_until=0,last_error=concat_ws(' · ','Descartado pelo administrador',last_error) WHERE id=p_job;
 INSERT INTO manual_delivery_requests VALUES(p_request,p_job,p_user,now());
 INSERT INTO admin_audit(event_id,username,action,status,targets) VALUES('manual-delivery:'||p_request,p_user,'descartar-informativo','accepted',jsonb_build_array(jsonb_build_object('job_id',p_job)));
 RETURN jsonb_build_object('status','discarded','job_id',p_job);
END $$;
COMMIT;
