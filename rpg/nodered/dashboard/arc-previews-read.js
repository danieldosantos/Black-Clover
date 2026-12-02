/* Endpoint de leitura isolado: nunca utiliza o pipeline de mensagens públicas. */
function arcPreviewRequest(msg,cfg){
 if(!msg.req?.rpgAdmin?.username)return {error:{req:msg.req,res:msg.res,statusCode:401,headers:{'Cache-Control':'no-store'},payload:{message:'Entre como administrador.'}}};
 const query=`WITH snapshot AS(SELECT body::jsonb AS s FROM state WHERE id=1), players AS(SELECT s,k AS uid,c FROM snapshot CROSS JOIN LATERAL jsonb_each(COALESCE(s->'chars','{}')) AS p(k,c))
 SELECT uid,c->>'name' AS name,c->>'level' AS level,c->>'history' AS history,c->'medical'->>'status' AS medical_status,c->'awakenings' AS awakenings,
 jsonb_build_object('character',c,'quest_runs',s->'quest_runs','dungeon_runs',s->'dungeons'->'runs','npc_worlds',s->'npc_worlds','official_npcs',s->'official_npcs','relationships',s->'relationships','names',(SELECT jsonb_object_agg(k,v->>'name') FROM jsonb_each(s->'chars') AS names(k,v))) AS context_state,
 (SELECT to_jsonb(a) FROM admin_arc_analyses a WHERE a.uid=players.uid) AS saved_analysis,
 COALESCE((SELECT jsonb_agg(jsonb_build_object('id',id,'summary',left(summary,600),'changes',left(changes,900),'at',created)) FROM(SELECT * FROM character_events WHERE player_jid=uid ORDER BY id DESC LIMIT 12)ce),'[]'::jsonb) AS character_evidence,
 rpg_awakening_evidence(s,uid,$1,$2) AS eligible_evidence,
 COALESCE((SELECT jsonb_agg(jsonb_build_object('id',event_id,'session',session_id,'kind',kind,'input',left(input,450),'text',left(body,700),'at',created_at) ORDER BY id DESC) FROM(SELECT e.* FROM campaign_events e WHERE e.actor=uid AND e.group_jid IN($1,$2) AND e.kind IN('mechanical','player_intent') AND (e.kind='player_intent' OR e.input ~ '^/(usar|acao|mover|reagir|aceitar-combinacao|proteger|evacuar|socorrer|resgatar|escoltar|investigar|negociar|explorar|conversar|avancar|escolher|confirmar)([[:space:]]|$)') AND NOT EXISTS(SELECT 1 FROM jsonb_each(COALESCE(s->'quest_runs','{}')) r WHERE r.value->'rewards'->'personal_awakening' IS NOT NULL AND e.session_id=$1||':'||r.key) ORDER BY e.id DESC LIMIT 30)recent),'[]'::jsonb) AS recent_evidence
 FROM players ORDER BY uid`;
 return {query,params:[cfg.ADVENTURE_GROUP_JID||'',cfg.DUNGEON_GROUP_JID||'']};
}
if(typeof module!=='undefined')module.exports={arcPreviewRequest};
