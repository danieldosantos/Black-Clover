BEGIN;
CREATE TABLE IF NOT EXISTS punishment_removals(
 punishment_id TEXT NOT NULL, group_jid TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending',
 attempts INTEGER NOT NULL DEFAULT 0, checked_at TIMESTAMPTZ, next_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 lease_until TIMESTAMPTZ NOT NULL DEFAULT now(), last_error TEXT,
 PRIMARY KEY(punishment_id,group_jid));
CREATE OR REPLACE FUNCTION rpg_claim_punishment_removal(p_groups JSONB) RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE s JSONB; j punishment_removals%ROWTYPE; p JSONB;
BEGIN
 SELECT body::jsonb INTO s FROM state WHERE id=1;
 p_groups=COALESCE(p_groups,'{}')||COALESCE((SELECT settings FROM admin_settings WHERE id=1),'{}');
 INSERT INTO punishment_removals(punishment_id,group_jid)
 SELECT p.value->>'id',g.value#>>'{}' FROM jsonb_each(COALESCE(s->'punishments','{}'))p CROSS JOIN jsonb_each(p_groups)g
 WHERE p.value->>'status'='active' AND p.value->>'type'='ban' AND g.key LIKE '%\_GROUP\_JID' ESCAPE '\' AND g.value#>>'{}' ~ '^[0-9]+@g.us$'
 ON CONFLICT(punishment_id,group_jid) DO UPDATE SET status=CASE WHEN punishment_removals.status='cancelled' THEN 'pending' ELSE punishment_removals.status END;
 UPDATE punishment_removals r SET status='cancelled',lease_until=now(),next_at=now()+interval '5 minutes'
 WHERE COALESCE(s->'punishments'->r.punishment_id->>'status','')<>'active' OR NOT EXISTS(SELECT 1 FROM jsonb_each(p_groups)g WHERE g.value#>>'{}'=r.group_jid);
 SELECT r.* INTO j FROM punishment_removals r WHERE r.status<>'cancelled' AND r.next_at<=now() AND r.lease_until<=now()
 AND EXISTS(SELECT 1 FROM jsonb_each(p_groups)g WHERE g.value#>>'{}'=r.group_jid) AND s->'punishments'->r.punishment_id->>'status'='active' AND s->'punishments'->r.punishment_id->>'type'='ban'
 ORDER BY r.checked_at NULLS FIRST,r.next_at,r.punishment_id,r.group_jid FOR UPDATE SKIP LOCKED LIMIT 1;
 IF NOT FOUND THEN RETURN NULL; END IF;
 UPDATE punishment_removals SET attempts=attempts+1,lease_until=now()+interval '60 seconds' WHERE punishment_id=j.punishment_id AND group_jid=j.group_jid;
 p=s->'punishments'->j.punishment_id;
 RETURN jsonb_build_object('id',j.punishment_id,'group',j.group_jid,'uid',p->>'uid','identities',p->'identities');
END $$;
CREATE OR REPLACE FUNCTION rpg_finish_punishment_removal(p_id TEXT,p_group TEXT,p_status TEXT,p_error TEXT) RETURNS VOID LANGUAGE SQL AS $$
 UPDATE punishment_removals SET status=p_status,checked_at=now(),next_at=now()+interval '5 minutes',lease_until=now(),last_error=p_error WHERE punishment_id=p_id AND group_jid=p_group;
$$;
COMMIT;
