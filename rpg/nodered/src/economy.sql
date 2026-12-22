BEGIN;
CREATE TABLE IF NOT EXISTS kingdom_treasury(id INT PRIMARY KEY CHECK(id=1),balance BIGINT NOT NULL DEFAULT 0 CHECK(balance>=0),issued BIGINT NOT NULL DEFAULT 0,retired BIGINT NOT NULL DEFAULT 0,opened_at TIMESTAMPTZ NOT NULL DEFAULT now(),initialized BOOLEAN NOT NULL DEFAULT false);
INSERT INTO kingdom_treasury(id) VALUES(1) ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS economy_ledger(id BIGSERIAL PRIMARY KEY,recorded_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),source TEXT NOT NULL,destination TEXT NOT NULL,amount BIGINT NOT NULL CHECK(amount>0),kind TEXT NOT NULL,player_jid TEXT,player_name TEXT,details JSONB NOT NULL DEFAULT '{}');
CREATE TABLE IF NOT EXISTS market_trades(id TEXT PRIMARY KEY,recorded_at TIMESTAMPTZ NOT NULL,from_jid TEXT,to_jid TEXT,details JSONB NOT NULL);
CREATE INDEX IF NOT EXISTS economy_ledger_date ON economy_ledger(recorded_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS economy_ledger_player ON economy_ledger(player_jid,id DESC);
CREATE OR REPLACE FUNCTION rpg_economy_move(src TEXT,dst TEXT,value BIGINT,category TEXT,uid TEXT,label TEXT,meta JSONB DEFAULT '{}') RETURNS VOID LANGUAGE plpgsql AS $$
DECLARE cash BIGINT;
BEGIN
 IF value<=0 THEN RETURN;END IF;
 SELECT balance INTO cash FROM kingdom_treasury WHERE id=1 FOR UPDATE;
 -- Salários e recompras continuam garantidos: insuficiência fica registrada como emissão explícita.
 IF src='kingdom' AND cash<value AND category IN ('festival_reward','bank_interest','mega_reserve') THEN RAISE EXCEPTION 'Tesouro insuficiente para a operação';END IF;
 IF src='kingdom' AND cash<value THEN
  INSERT INTO economy_ledger(source,destination,amount,kind,details) VALUES('issuance','kingdom',value-cash,'treasury_issuance',jsonb_build_object('purpose',category));
  UPDATE kingdom_treasury SET balance=value,issued=issued+value-cash WHERE id=1;
 END IF;
 INSERT INTO economy_ledger(source,destination,amount,kind,player_jid,player_name,details) VALUES(src,dst,value,category,uid,label,meta);
 UPDATE kingdom_treasury SET balance=balance+CASE WHEN dst='kingdom' THEN value ELSE 0 END-CASE WHEN src='kingdom' THEN value ELSE 0 END,issued=issued+CASE WHEN src='issuance' THEN value ELSE 0 END,retired=retired+CASE WHEN dst='retired' THEN value ELSE 0 END WHERE id=1;
END $$;
CREATE OR REPLACE FUNCTION rpg_economy_reconcile(old_state JSONB,new_state JSONB) RETURNS VOID LANGUAGE plpgsql AS $$
DECLARE uid TEXT;c JSONB;prev JSONB;delta BIGINT;receipt JSONB;category TEXT;meta JSONB;w JSONB;trade JSONB;trade_delta BIGINT; reward_rows JSONB; reward_total BIGINT;bank JSONB;deposit BIGINT;withdrawal BIGINT;interest BIGINT;edition RECORD;prior_edition JSONB;ticket_delta BIGINT;player_prize BIGINT;
BEGIN
 FOR trade IN SELECT value FROM jsonb_array_elements(COALESCE(new_state->'trade_events','[]')) WHERE (value->>'sequence')::bigint>COALESCE((old_state->>'trade_sequence')::bigint,0) LOOP
  INSERT INTO market_trades VALUES(trade->>'id',to_timestamp((trade->>'at')::double precision/1000),trade->>'from',trade->>'to',trade) ON CONFLICT DO NOTHING;
  PERFORM rpg_economy_move('player:'||(trade->>'from'),'player:'||(trade->>'to'),(trade->'offer'->>'coins')::bigint-COALESCE((trade->'tax'->>'from')::bigint,0),'player_transfer',trade->>'from',trade->>'from_name',jsonb_build_object('trade_id',trade->>'id','transfer_kind',trade->>'kind'));
  PERFORM rpg_economy_move('player:'||(trade->>'to'),'player:'||(trade->>'from'),(trade->'want'->>'coins')::bigint-COALESCE((trade->'tax'->>'to')::bigint,0),'player_transfer',trade->>'to',trade->>'to_name',jsonb_build_object('trade_id',trade->>'id','transfer_kind',trade->>'kind'));
  PERFORM rpg_economy_move('player:'||(trade->>'from'),'kingdom',COALESCE((trade->'tax'->>'from')::bigint,0),CASE WHEN trade->>'kind'='trade' AND (trade->'tax'->>'rate')::int=10 THEN 'trade_tax' ELSE 'gift_tax' END,trade->>'from',trade->>'from_name',jsonb_build_object('trade_id',trade->>'id','rate',trade->'tax'->'rate','gross',trade->'offer'->'coins'));
  PERFORM rpg_economy_move('player:'||(trade->>'to'),'kingdom',COALESCE((trade->'tax'->>'to')::bigint,0),CASE WHEN trade->>'kind'='trade' AND (trade->'tax'->>'rate')::int=10 THEN 'trade_tax' ELSE 'gift_tax' END,trade->>'to',trade->>'to_name',jsonb_build_object('trade_id',trade->>'id','rate',trade->'tax'->'rate','gross',trade->'want'->'coins'));
 END LOOP;
 FOR edition IN SELECT key,value FROM jsonb_each(COALESCE(new_state->'mega_editions','{}')) LOOP
  prior_edition=old_state->'mega_editions'->edition.key;
  IF prior_edition IS NULL THEN
   PERFORM rpg_economy_move('kingdom','mega:'||edition.key,25000,'mega_reserve',NULL,NULL);
  END IF;
  IF COALESCE((edition.value->>'refunded')::bigint,0)>0 AND COALESCE((prior_edition->>'refunded')::bigint,0)=0 THEN
   PERFORM rpg_economy_move('mega:'||edition.key,'kingdom',(edition.value->>'refunded')::bigint,'mega_return',NULL,NULL);
  END IF;
 END LOOP;
 FOR uid,c IN SELECT * FROM jsonb_each(COALESCE(new_state->'chars','{}')) LOOP
  prev=old_state->'chars'->uid;
  delta=COALESCE((c->>'coins')::bigint,0)-COALESCE((prev->>'coins')::bigint,0);
  IF COALESCE((c->>'coins')::bigint,0)<0 THEN RAISE EXCEPTION 'Saldo de ouro negativo';END IF;
  SELECT COALESCE(sum(CASE WHEN value->>'to'=uid THEN (value->'offer'->>'coins')::bigint-COALESCE((value->'tax'->>'from')::bigint,0)-(value->'want'->>'coins')::bigint WHEN value->>'from'=uid THEN (value->'want'->>'coins')::bigint-COALESCE((value->'tax'->>'to')::bigint,0)-(value->'offer'->>'coins')::bigint ELSE 0 END),0) INTO trade_delta FROM jsonb_array_elements(COALESCE(new_state->'trade_events','[]')) WHERE (value->>'sequence')::bigint>COALESCE((old_state->>'trade_sequence')::bigint,0);
  delta=delta-trade_delta;
  FOR edition IN SELECT key,value FROM jsonb_each(COALESCE(new_state->'mega_editions','{}')) LOOP
   prior_edition=old_state->'mega_editions'->edition.key;
   ticket_delta=jsonb_array_length(COALESCE(c->'mega_tickets'->edition.key,'[]'))-jsonb_array_length(COALESCE(prev->'mega_tickets'->edition.key,'[]'));
   IF ticket_delta>0 THEN
    PERFORM rpg_economy_move('player:'||uid,'mega:'||edition.key,ticket_delta*250,'mega_ticket',uid,c->>'name');
    delta=delta+ticket_delta*250;
   END IF;
   player_prize=COALESCE((edition.value->>'paid')::bigint,0);
   IF player_prize>0 AND COALESCE((prior_edition->>'paid')::bigint,0)=0
      AND COALESCE(c->'mega_tickets'->edition.key,'[]') @> jsonb_build_array((edition.value->>'winner')::bigint) THEN
    PERFORM rpg_economy_move('mega:'||edition.key,'player:'||uid,player_prize,'mega_prize',uid,c->>'name');
    delta=delta-player_prize;
   END IF;
  END LOOP;

  IF COALESCE((c->'bank'->>'sequence')::bigint,0)<>COALESCE((prev->'bank'->>'sequence')::bigint,0) THEN
   bank=c->'bank'->'history'->-1;
   deposit=COALESCE((bank->>'deposit')::bigint,-1);
   withdrawal=COALESCE((bank->>'withdrawal')::bigint,-1);
   interest=COALESCE((bank->>'interest')::bigint,-1);
   IF LEAST(deposit,withdrawal,interest)<0 OR (deposit>0 AND withdrawal>0)
      OR delta<>withdrawal-deposit OR (c->'bank'->>'balance')::bigint<>COALESCE((prev->'bank'->>'balance')::bigint,0)+deposit-withdrawal+interest
   THEN RAISE EXCEPTION 'Movimentação do Banco inconsistente';END IF;
   PERFORM rpg_economy_move('kingdom','bank:'||uid,interest,'bank_interest',uid,c->>'name');
   PERFORM rpg_economy_move('player:'||uid,'bank:'||uid,deposit,'bank_deposit',uid,c->>'name');
   PERFORM rpg_economy_move('bank:'||uid,'player:'||uid,withdrawal,'bank_withdrawal',uid,c->>'name');
   CONTINUE;
  END IF;
  IF COALESCE((c->'bank'->>'balance')::bigint,0)<>COALESCE((prev->'bank'->>'balance')::bigint,0)
   THEN RAISE EXCEPTION 'Saldo do Banco alterado sem movimentação';END IF;
  IF delta=0 THEN CONTINUE;END IF;
  meta='{}';category=CASE WHEN prev IS NULL THEN 'opening_balance' ELSE 'adjustment' END;
  SELECT COALESCE(jsonb_agg(value ORDER BY (value->>'sequence')::bigint),'[]'),COALESCE(sum((value->>'amount')::bigint),0) INTO reward_rows,reward_total FROM jsonb_array_elements(COALESCE(c->'reward_receipts','[]')) WHERE prev IS NOT NULL AND (value->>'sequence')::bigint>COALESCE((prev->>'reward_sequence')::bigint,0);
  IF jsonb_array_length(reward_rows)>0 THEN
   IF reward_total<>delta OR delta<=0 OR EXISTS(SELECT 1 FROM jsonb_array_elements(reward_rows)r WHERE (r->>'amount')::bigint<=0 OR r->>'kind' NOT IN('adventure_reward','dungeon_reward','realm_ranking_reward') OR COALESCE(r->>'activity_id','')='') OR (SELECT count(DISTINCT r->>'sequence') FROM jsonb_array_elements(reward_rows)r)<>jsonb_array_length(reward_rows) OR (SELECT count(DISTINCT r->>'kind') FROM jsonb_array_elements(reward_rows)r)<>1 THEN RAISE EXCEPTION 'Recibo de recompensa incompatível com a variação de ouro';END IF;
   category=reward_rows->0->>'kind';meta=jsonb_build_object('receipts',reward_rows,'activity_id',reward_rows->0->>'activity_id','source',reward_rows->0->>'source');
   PERFORM rpg_economy_move('issuance','player:'||uid,delta,category,uid,c->>'name',meta);CONTINUE;
  END IF;
  SELECT value INTO receipt FROM jsonb_array_elements(COALESCE(c->'item_events','[]')) WHERE (value->>'sequence')::bigint>COALESCE((prev->>'item_sequence')::bigint,0) AND value->>'action' IN('buy','sell') ORDER BY (value->>'sequence')::bigint DESC LIMIT 1;
  IF receipt IS NOT NULL AND (receipt->>'coins')::bigint=delta THEN
   category=CASE WHEN delta<0 THEN 'market_purchase' ELSE 'market_sale' END;
   meta=jsonb_build_object('item_id',receipt->>'item_id','quantity',abs((receipt->>'quantity')::int),'item_name',(SELECT definition->>'name' FROM item_catalog WHERE id=receipt->>'item_id'));
  ELSIF delta>0 AND c->'festival_payment'->>'id' IS DISTINCT FROM prev->'festival_payment'->>'id' AND (c->'festival_payment'->>'amount')::bigint=delta THEN category='festival_reward';meta=c->'festival_payment';
  ELSIF delta>0 AND c->'salary'->>'day' IS DISTINCT FROM prev->'salary'->>'day' AND (c->'salary'->>'amount')::bigint=delta THEN category='salary';meta=c->'salary';
  ELSIF delta=-25 AND new_state->'arena'->'encounter'->'entry_fee'->>'payer'=uid AND new_state->'arena'->'encounter'->'entry_fee'->>'id' IS DISTINCT FROM old_state->'arena'->'encounter'->'entry_fee'->>'id' AND (new_state->'arena'->'encounter'->'entry_fee'->>'amount')::bigint=25 THEN category='arena_fee';meta=new_state->'arena'->'encounter'->'entry_fee';
  ELSIF delta<0 THEN
   SELECT value INTO w FROM jsonb_each(COALESCE(new_state->'marriages','{}')) WHERE value->>'payer'=uid AND NOT COALESCE(old_state->'marriages','{}') ? key AND (value->>'cost')::bigint=-delta LIMIT 1;
   IF w IS NOT NULL THEN category='wedding';meta=jsonb_build_object('ring',w->>'ring','ceremony',w->>'ceremony','marriage_id',w->>'id');END IF;
  ELSIF prev IS NOT NULL THEN
   category=CASE WHEN c->>'last_dungeon_run' IS DISTINCT FROM prev->>'last_dungeon_run' THEN 'dungeon_reward' WHEN c->>'xp' IS DISTINCT FROM prev->>'xp' OR c->>'merits' IS DISTINCT FROM prev->>'merits' THEN 'adventure_reward' ELSE 'adjustment' END;
  END IF;
  IF delta<0 THEN PERFORM rpg_economy_move('player:'||uid,CASE WHEN category IN('market_purchase','wedding','arena_fee') THEN 'kingdom' ELSE 'retired' END,-delta,category,uid,c->>'name',meta);
  ELSE PERFORM rpg_economy_move(CASE WHEN category IN('market_sale','salary','festival_reward') THEN 'kingdom' ELSE 'issuance' END,'player:'||uid,delta,category,uid,c->>'name',meta);END IF;
 END LOOP;
 FOR uid,c IN SELECT * FROM jsonb_each(COALESCE(old_state->'chars','{}')) LOOP
  IF NOT COALESCE(new_state->'chars','{}') ? uid THEN
   UPDATE market_trades SET from_jid=CASE WHEN from_jid=uid THEN NULL ELSE from_jid END,to_jid=CASE WHEN to_jid=uid THEN NULL ELSE to_jid END,details=jsonb_build_object('offer',details->'offer','want',details->'want','kind',details->>'kind','tax',details->'tax') WHERE from_jid=uid OR to_jid=uid;
   PERFORM rpg_economy_move('player:'||uid,'retired',COALESCE((c->>'coins')::bigint,0),'player_deleted',uid,c->>'name');
   PERFORM rpg_economy_move('bank:'||uid,'retired',COALESCE((c->'bank'->>'balance')::bigint,0),'bank_account_closed',uid,c->>'name');
   UPDATE economy_ledger SET source=CASE WHEN source IN ('player:'||uid,'bank:'||uid) THEN 'deleted_player' ELSE source END,destination=CASE WHEN destination IN ('player:'||uid,'bank:'||uid) THEN 'deleted_player' ELSE destination END,player_jid=NULL,player_name='[removido]',details='{}' WHERE player_jid=uid OR source='player:'||uid OR destination='player:'||uid;
  END IF;
 END LOOP;
END $$;
CREATE OR REPLACE FUNCTION rpg_economy_state() RETURNS TRIGGER LANGUAGE plpgsql AS $$ BEGIN PERFORM rpg_economy_reconcile(OLD.body_parsed,NEW.body_parsed);RETURN NEW;END $$;
DROP TRIGGER IF EXISTS rpg_economy_state ON state;
CREATE TRIGGER rpg_economy_state AFTER UPDATE OF body ON state FOR EACH ROW EXECUTE FUNCTION rpg_economy_state();
DO $$ BEGIN IF NOT(SELECT initialized FROM kingdom_treasury WHERE id=1) THEN PERFORM rpg_economy_reconcile('{"chars":{}}', (SELECT body::jsonb FROM state WHERE id=1));UPDATE kingdom_treasury SET initialized=true WHERE id=1;END IF;END $$;
CREATE OR REPLACE FUNCTION rpg_economy_report(p_start DATE,p_end DATE,p_uid TEXT DEFAULT '',p_offset INT DEFAULT 0,p_grain TEXT DEFAULT 'day') RETURNS JSONB LANGUAGE plpgsql STABLE AS $$
DECLARE s JSONB;t kingdom_treasury;wallets BIGINT;deposits BIGINT;mega_pot BIGINT;result JSONB;from_time TIMESTAMPTZ;until_time TIMESTAMPTZ;
BEGIN
 IF p_grain NOT IN('day','week','month') OR p_offset<0 OR p_offset>1000000 OR p_end<p_start OR p_end-p_start>366 THEN RAISE EXCEPTION 'Filtros inválidos';END IF;
 from_time=p_start::timestamp AT TIME ZONE 'America/Sao_Paulo';until_time=(p_end+1)::timestamp AT TIME ZONE 'America/Sao_Paulo';
 SELECT body::jsonb INTO s FROM state WHERE id=1;SELECT * INTO t FROM kingdom_treasury WHERE id=1;
 SELECT COALESCE(sum((value->>'coins')::bigint),0),COALESCE(sum((value->'bank'->>'balance')::bigint),0) INTO wallets,deposits FROM jsonb_each(s->'chars');
 SELECT COALESCE(sum(25000+(value->>'sold')::bigint*250),0) INTO mega_pot FROM jsonb_each(COALESCE(s->'mega_editions','{}')) WHERE value->>'status'='open';
 SELECT jsonb_build_object('treasury',t.balance,'wallets',wallets,'bank',deposits,'mega',mega_pot,'total',t.balance+wallets+deposits+mega_pot,'issued',t.issued,'retired',t.retired,'difference',t.issued-t.retired-t.balance-wallets-deposits-mega_pot,'opened_at',t.opened_at,
 'players',COALESCE((SELECT jsonb_agg(x ORDER BY x.balance DESC,x.name) FROM(SELECT key AS uid,value->>'name' AS name,COALESCE((value->>'coins')::bigint,0) AS balance FROM jsonb_each(s->'chars'))x),'[]'),
 'trades',COALESCE((SELECT jsonb_agg(x ORDER BY x.recorded_at DESC) FROM(SELECT * FROM market_trades WHERE recorded_at>=from_time AND recorded_at<until_time AND (p_uid='' OR from_jid=p_uid OR to_jid=p_uid) ORDER BY recorded_at DESC,id DESC LIMIT 50 OFFSET p_offset)x),'[]'),
 'trade_count',(SELECT count(*) FROM market_trades WHERE recorded_at>=from_time AND recorded_at<until_time AND (p_uid='' OR from_jid=p_uid OR to_jid=p_uid)),
 'count',(SELECT count(*) FROM economy_ledger WHERE recorded_at>=from_time AND recorded_at<until_time AND (p_uid='' OR player_jid=p_uid OR source='player:'||p_uid OR destination='player:'||p_uid)),
 'transactions',COALESCE((SELECT jsonb_agg(x ORDER BY x.id DESC) FROM(SELECT * FROM economy_ledger WHERE recorded_at>=from_time AND recorded_at<until_time AND (p_uid='' OR player_jid=p_uid OR source='player:'||p_uid OR destination='player:'||p_uid) ORDER BY id DESC LIMIT 50 OFFSET p_offset)x),'[]'),
 'categories',COALESCE((SELECT jsonb_agg(x) FROM(SELECT kind,sum(amount) AS amount,count(*) AS count FROM economy_ledger WHERE recorded_at>=from_time AND recorded_at<until_time AND (p_uid='' OR player_jid=p_uid OR source='player:'||p_uid OR destination='player:'||p_uid) GROUP BY kind ORDER BY sum(amount) DESC)x),'[]'),
 'series',COALESCE((SELECT jsonb_agg(x ORDER BY x.period) FROM(SELECT date_trunc(p_grain,recorded_at AT TIME ZONE 'America/Sao_Paulo')::date AS period,sum(amount) FILTER(WHERE destination='kingdom' AND source<>'issuance') AS revenue,sum(amount) FILTER(WHERE source='kingdom') AS expense,sum(amount) FILTER(WHERE source='issuance') AS issuance FROM economy_ledger WHERE recorded_at>=from_time AND recorded_at<until_time AND (p_uid='' OR player_jid=p_uid OR source='player:'||p_uid OR destination='player:'||p_uid) GROUP BY 1)x),'[]')) INTO result;
 RETURN result;
END $$;
COMMIT;
