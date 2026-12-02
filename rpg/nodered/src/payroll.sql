BEGIN;
CREATE TABLE IF NOT EXISTS payroll_payments(day DATE NOT NULL,player_jid TEXT NOT NULL,amount INTEGER NOT NULL CHECK(amount>0),rank_index INTEGER NOT NULL,office TEXT,squad_id TEXT NOT NULL,paid_at TIMESTAMPTZ NOT NULL,PRIMARY KEY(day,player_jid));
CREATE INDEX IF NOT EXISTS payroll_payments_player ON payroll_payments(player_jid,day DESC);
CREATE OR REPLACE FUNCTION rpg_payroll_project() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE uid TEXT; c JSONB; receipt JSONB;
BEGIN
 DELETE FROM payroll_payments WHERE NOT(NEW.body::jsonb->'chars' ? player_jid);
 FOR uid,c IN SELECT * FROM jsonb_each(NEW.body::jsonb->'chars') LOOP
  receipt=c->'salary';IF receipt IS NULL OR receipt='null' THEN CONTINUE;END IF;
  INSERT INTO payroll_payments VALUES((receipt->>'day')::date,uid,(receipt->>'amount')::int,(receipt->>'rank')::int,receipt->>'office',receipt->>'squad_id',to_timestamp((receipt->>'paid_at')::double precision/1000)) ON CONFLICT DO NOTHING;
 END LOOP;RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_payroll_state ON state;
CREATE TRIGGER rpg_payroll_state AFTER UPDATE OF body ON state FOR EACH ROW EXECUTE FUNCTION rpg_payroll_project();
COMMIT;
