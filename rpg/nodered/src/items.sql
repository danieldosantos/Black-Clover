BEGIN;
CREATE TABLE IF NOT EXISTS item_catalog(id TEXT PRIMARY KEY,definition JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS item_transactions(player_jid TEXT NOT NULL,sequence BIGINT NOT NULL,recorded_at TIMESTAMPTZ NOT NULL,action TEXT NOT NULL,item_id TEXT NOT NULL,quantity INTEGER NOT NULL,coins INTEGER NOT NULL,context TEXT,PRIMARY KEY(player_jid,sequence));
CREATE TABLE IF NOT EXISTS character_equipment(player_jid TEXT NOT NULL,slot TEXT NOT NULL,item_id TEXT NOT NULL,PRIMARY KEY(player_jid,slot));
CREATE OR REPLACE FUNCTION rpg_items_project() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE uid TEXT; c JSONB; receipt JSONB; slot_name TEXT; v JSONB;
BEGIN
 DELETE FROM item_transactions WHERE NOT(NEW.body_parsed->'chars' ? player_jid);
 DELETE FROM character_equipment;
 FOR uid,c IN SELECT * FROM jsonb_each(NEW.body_parsed->'chars') LOOP
  FOR slot_name,v IN SELECT * FROM jsonb_each(COALESCE(c->'equipment','{}')) LOOP INSERT INTO character_equipment VALUES(uid,slot_name,v#>>'{}');END LOOP;
  FOR receipt IN SELECT * FROM jsonb_array_elements(COALESCE(c->'item_events','[]')) LOOP
   INSERT INTO item_transactions VALUES(uid,(receipt->>'sequence')::bigint,to_timestamp((receipt->>'at')::double precision/1000),receipt->>'action',receipt->>'item_id',(receipt->>'quantity')::int,(receipt->>'coins')::int,receipt->>'context') ON CONFLICT DO NOTHING;
  END LOOP;
 END LOOP;RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS rpg_items_state ON state;
CREATE TRIGGER rpg_items_state AFTER UPDATE OF body ON state FOR EACH ROW EXECUTE FUNCTION rpg_items_project();
CREATE OR REPLACE VIEW character_combat_stats AS
 WITH base AS(SELECT player_jid,sheet::jsonb c,least(6,greatest(2,2+floor((COALESCE((sheet::jsonb->>'level')::int,1)-1)/20.0)))::int training FROM characters),
 bonuses AS(SELECT b.player_jid,COALESCE((SELECT jsonb_object_agg(k,v) FROM(SELECT k,least(2,sum((value#>>'{}')::int)) v FROM(SELECT DISTINCT e.item_id,c.definition FROM character_equipment e JOIN item_catalog c ON c.id=e.item_id WHERE (c.definition->>'slot'=e.slot OR (c.definition->>'slot'='accessory' AND e.slot IN('accessory1','accessory2'))) AND e.player_jid=b.player_jid AND COALESCE((b.c->'inventory'->>e.item_id)::int,0)>0 AND (b.c->>'level')::int>=(c.definition->>'level')::int) x CROSS JOIN LATERAL jsonb_each(x.definition->'effect') a(k,value) WHERE k IN('physical_attack','magic_attack','physical_defense','magic_defense') GROUP BY k)y),'{}') extra FROM base b)
 SELECT b.player_jid,b.training,COALESCE((b.c->'stats'->>'F')::int,0)+b.training+COALESCE((g.extra->>'physical_attack')::int,0) physical_attack,
 COALESCE((b.c->'stats'->>'P')::int,0)+b.training+COALESCE((g.extra->>'magic_attack')::int,0)+CASE WHEN COALESCE((b.c->'career'->>'stage')::int,9)<=1 THEN 1 ELSE 0 END magic_attack,
 10+COALESCE((b.c->'stats'->>'D')::int,0)+b.training+COALESCE((g.extra->>'physical_defense')::int,0) physical_defense,
 10+COALESCE((b.c->'stats'->>'I')::int,0)+b.training+COALESCE((g.extra->>'magic_defense')::int,0)+CASE WHEN COALESCE((b.c->'career'->>'stage')::int,9)<=5 THEN 1 ELSE 0 END magic_defense FROM base b JOIN bonuses g USING(player_jid);
COMMIT;
