-- Projeções de leitura; o estado JSONB da campanha é a fonte transacional.
CREATE OR REPLACE VIEW rpg_npcs AS
 SELECT w.key AS group_jid,n.key AS npc_id,n.value AS details
 FROM state s CROSS JOIN LATERAL jsonb_each(COALESCE(s.body::jsonb->'npc_worlds','{}')) w
 CROSS JOIN LATERAL jsonb_each(COALESCE(w.value->'npcs','{}')) n;
CREATE OR REPLACE VIEW rpg_npc_history AS
 SELECT w.key AS group_jid,h.value AS details
 FROM state s CROSS JOIN LATERAL jsonb_each(COALESCE(s.body::jsonb->'npc_worlds','{}')) w
 CROSS JOIN LATERAL jsonb_array_elements(COALESCE(w.value->'events','[]')) h;
