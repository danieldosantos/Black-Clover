"""Empacota JavaScript e SQL no flow importável; Python não é usado na execução."""
import json
import os
import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'src'
CATALOG = json.loads((SRC / 'catalog.json').read_text())
assert CATALOG.get('MAGIC_EFFECTS_VERSION') == 2
assert len(CATALOG.get('MAGIC_AUTOMATIC_EFFECTS', {})) == 104
assert all(CATALOG['MAGIC_AUTOMATIC_EFFECTS'].get(e['name'], {}).get('program') for e in CATALOG['MAGIC_CATALOG'])

def effect_structure(value):
    if isinstance(value, (int, float)):
        return '#'
    if isinstance(value, list):
        return [effect_structure(x) for x in value]
    if isinstance(value, dict):
        return {k: effect_structure(v) for k, v in sorted(value.items()) if k not in ('amount', 'bonus', 'duration')}
    return value
assert len({json.dumps({'save': x['save'], 'program': effect_structure(x['program'])}, sort_keys=True, ensure_ascii=False) for x in CATALOG['MAGIC_AUTOMATIC_EFFECTS'].values()}) == 104, 'Propriedades duplicadas: nomes e valores diferentes não bastam.'

assert len(CATALOG.get('INDIVIDUAL_AFFINITIES', {})) == 104
assert len({json.dumps(effect_structure(x['program']),sort_keys=True,ensure_ascii=False) for x in CATALOG['INDIVIDUAL_AFFINITIES'].values()}) == 104, 'Afinidades individuais mecanicamente repetidas.'

assert len(CATALOG.get('NATURAL_AFFINITIES',{}).get('entries',[])) == 23
assert all([s['level'] for s in e['stages']]==[1,30,60,90] for e in CATALOG['NATURAL_AFFINITIES']['entries'])

assert len(CATALOG.get('MATERIAL_AFFINITIES',{}).get('entries',[])) == 15
assert sum(len(x['stages']) for x in CATALOG['MATERIAL_AFFINITIES']['entries']) == 60

COMBAT_5E_CODE = (SRC / 'combat-5e.js').read_text().split("if(typeof module")[0]
SPECIALIZATION_TACTICS_CODE = (SRC / 'specialization-tactics.js').read_text().split("if(typeof module")[0]
CEREMONIES_CODE = (SRC / 'ceremonies.js').read_text().split("if(typeof module")[0]
PROGRESSION_CODE = (SRC / 'progression.js').read_text().split("if(typeof module")[0]
HOLIDAY_REWARDS_CODE = (SRC / 'holiday-rewards.js').read_text().split("if(typeof module")[0]
QUEST_SELECTION_CODE = (SRC / 'quest-selection.js').read_text().split("if(typeof module")[0]
QUEST_BOARD_CODE = (SRC / 'quest-board.js').read_text().split("if(typeof module")[0]
CHOICE_MENUS_CODE = (SRC / 'choice-menus.js').read_text().split("if(typeof module")[0]
BUTTON_MENUS_CODE = (SRC / 'button-menus.js').read_text().split("if(typeof module")[0]
COMBINATIONS_CODE = (SRC / 'combinations.js').read_text().split("if(typeof module")[0]
KI_CONTROL_CODE = (SRC / 'ki-control.js').read_text().split("if(typeof module")[0]
OFFICIAL_NPC_CODE = (SRC / 'official-npcs.js').read_text().split("if(typeof module")[0]
MANA_CONTROL_CODE = (SRC / 'mana-control.js').read_text().split("if(typeof module")[0]
FAMILIES_CODE = '\n'.join((SRC / name).read_text().split("if(typeof module")[0] for name in ['affinity-kit-catalog.js','affinity-kit.js','restricted-affinities.js','additional-affinities.js','special-affinities.js','expression-affinities.js','bodily-affinities.js','material-affinities.js','natural-affinities.js','individual-affinities.js','magic-families.js'])
SIGNATURES_CODE = '\n'.join((SRC / name).read_text().split("if(typeof module")[0] for name in ['magic-signatures.js','legacy-magic-conditions.js','unique-magic.js','magic-conditions.js'])
AWAKENINGS_CODE = (SRC / 'awakenings.js').read_text().split("if(typeof module")[0]
NPC_CODE = (SRC / 'npcs.js').read_text().split("if(typeof module")[0]
OBJECTIVES_CODE = (SRC / 'objectives.js').read_text().split("if(typeof module")[0]
ARENA_CODE = '\n'.join((SRC / f).read_text().split("if(typeof module")[0] for f in ['arena-ranking.js','arena.js'])
FESTIVAL_CODE = (SRC / 'festivals.js').read_text().split("if(typeof module")[0]
TRAINING_CODE = (SRC / 'timed-training.js').read_text().split("if(typeof module")[0]
PROFILE_CODE = (SRC / 'profile.js').read_text().split("if(typeof module")[0]
TECHNIQUE_CONDITION_SOURCES_CODE = (SRC / 'technique-condition-sources.js').read_text().split("if(typeof module")[0]
BATTLE_CONDITIONS_CODE = (SRC / 'battle-conditions.js').read_text().split("if(typeof module")[0]
WHATSAPP_CONNECTION_CODE = (SRC / 'whatsapp-connection.js').read_text().split("if(typeof module")[0]
TURN_NOTIFICATIONS_CODE = (SRC / 'turn-notifications.js').read_text().split("if(typeof module")[0]
ENEMY_VOICES_CODE = (SRC / 'enemy-voices.js').read_text().split("if(typeof module")[0]
DEVIL_CONTRACTS_CODE = (SRC / 'devil-contracts.js').read_text().split("if(typeof module")[0]
GRIMOIRE_BONUSES_CODE = (SRC / 'grimoire-bonuses.js').read_text().split("if(typeof module")[0]
SURPRISE_CODE = (SRC / 'surprise.js').read_text().split("if(typeof module")[0]
ENGAGEMENT_CODE = (SRC / 'engagement.js').read_text().split("if(typeof module")[0]
COMBAT_NARRATION_CODE = (SRC / 'combat-narration.js').read_text().split("if(typeof module")[0]
PRESENTATION_CODE = (SRC / 'turn-presentation.js').read_text().split("if(typeof module")[0]
GUIDANCE_CODE = (SRC / 'guidance.js').read_text().split("if(typeof module")[0]
SPECIALIZATIONS_CODE = (SRC / 'specializations.js').read_text().split("if(typeof module")[0]
CREATURE_TACTICS_CODE = (SRC / 'creature-tactics.js').read_text().split("if(typeof module")[0]
BESTIARY_CODE = (SRC / 'bestiary.js').read_text().split("if(typeof module")[0]
MEDICAL_CODE = '\n'.join((SRC / f).read_text().split("if(typeof module")[0] for f in ['injury-assessment.js','medical.js'])
DELETION_CODE = (SRC / 'deletion.js').read_text().split("if(typeof module")[0]
TRADING_CODE = (SRC / 'trading.js').read_text().split("if(typeof module")[0]
RELATIONSHIPS_CODE = (SRC / 'relationships.js').read_text().split("if(typeof module")[0]
SPIRITS_CODE = (SRC / 'spirits.js').read_text().split("if(typeof module")[0]
PROFESSIONS_CODE = (SRC / 'professions.js').read_text().split("if(typeof module")[0]
ITEMS_CODE = (SRC / 'items.js').read_text().split("if(typeof module")[0]
PAYROLL_CODE = (SRC / 'payroll.js').read_text().split("if(typeof module")[0]
MODERATION_CODE = (SRC / 'moderation.js').read_text().split("if(typeof module")[0]
PUNISHMENTS_CODE = (SRC / 'punishments.js').read_text().split("if(typeof module")[0]
CONTINUITY_CODE = (SRC / 'session-continuity.js').read_text().split("if(typeof module")[0]
STORY_CODE = (SRC / 'story.js').read_text().split("if(typeof module")[0]
DUNGEON_CODE = '\n'.join((SRC / f).read_text().split("if(typeof module")[0] for f in ['demonic-dungeons.js','dungeons.js'])
CODE = (SRC / 'rules.js').read_text().split("if(typeof module !== 'undefined')")[0]
SNIPPETS = json.loads((SRC / 'nodes.json').read_text())
PREFIX = 'bc-full-'
TAB = PREFIX + 'tab'


def nid(value):
    return PREFIX + value


def build():
    assert all(e.get('combat_profile') in CATALOG['MAGIC_FAMILY_PROFILES'] for e in CATALOG['MAGIC_CATALOG']), 'Atributo sem perfil de afinidade'
    defaults = dict(OFFTOPIC_GROUP_JID='',MODERATION_ENABLED='false',PUNISHMENT_GROUP_JID='', AWAKENING_GROUP_JID='', ARENA_ENABLED='true', ARENA_GROUP_JID='', ARENA_GROUP_LINK='', PAYROLL_ENABLED='true', DATABASE_URL='', WEBHOOK_SECRET='', RULESET_APPROVED='true', SEND_ENABLED='false',
                    EVOLUTION_URL='http://evolution_api:8080', EVOLUTION_INSTANCE='', EVOLUTION_API_KEY='',
                    BANK_GROUP_JID='', CHURCH_GROUP_JID='', SHOP_GROUP_JID='', SHEETS_GROUP_JID='', INFIRMARY_GROUP_JID='', NARRATIVE_ENABLED='false', DUNGEON_EXPLORATION_ENABLED='false', REDIS_URL='', MEDICAL_ENABLED='false', DUNGEON_GROUP_JID='', DUNGEON_HOURS='10,14,16,20', DEMONIC_PORTALS_ENABLED='true', DUNGEON_ENABLED='false', GRIMOIRE_GROUP_JID='', ADVENTURE_GROUP_JID='', ADMIN_JIDS='',
                    GEMINI_API_KEY='', GEMINI_MODEL='', GROQ_API_KEY='', GROQ_MODEL='',
                    OLLAMA_ENABLED='true', OLLAMA_URL='http://172.18.0.1:11435', OLLAMA_MODEL='deepseek-r1:1.5b', MISTRAL_API_KEY='', MISTRAL_MODEL='', LLM_ORDER='gemini,groq,mistral', FESTIVALS_ENABLED='true', TIMED_TRAINING_ENABLED='true', COMPACT_TURNS='true', GUIDANCE_ENABLED='true', GROUP_LINKS_JSON='{}', MAGIC_SPECIALIZATIONS_ENABLED='true', BESTIARY_ENABLED='true', DEVIL_CONTRACTS_ENABLED='true', GRIMOIRE_BONUSES_ENABLED='true', SURPRISE_ENABLED='true', CRITICAL_HITS_ENABLED='true', COMBAT_VERSION='2', COMBAT_5E_ENABLED='true', AFFINITY_KIT_ENABLED='true', UPSTREAM_WEBHOOK_HEADERS_JSON='{}',
                    WEEKLY_ANNOUNCEMENTS_ENABLED='true', ANNOUNCEMENT_GROUP_JID='')
    nodes = [dict(id=TAB, type='tab', label='Black Clover RPG · completo', disabled=False,
                  info='Tudo executa no Node-RED: regras JavaScript, PostgreSQL, agentes Gemini/Groq e Evolution. Configure as variáveis desta aba. Fluxo de entrada na parte superior; agentes e entrega na parte inferior. Nenhuma chamada ao serviço Python.',
                  env=[dict(name=k, value=v, type='str') for k, v in defaults.items()]),
             dict(id=nid('pg-config'), type='postgreSQLConfig', name='RPG · conexão pela variável DATABASE_URL',
                  host='postgres_erp', hostFieldType='str', port='5432', portFieldType='num', database='black_clover_rpg', databaseFieldType='str',
                  userFieldType='env', userEnv='RPG_DB_USER', passwordFieldType='env', passwordEnv='RPG_DB_PASSWORD',
                  ssl='false', sslFieldType='bool', applicationName='black-clover-flow', applicationNameType='str',
                  max='3', maxFieldType='num', idle='1000', idleFieldType='num', connectionTimeout='5000', connectionTimeoutFieldType='num')]

    def add(key, kind, name, x, y, wires=(), **extra):
        n = dict(id=nid(key), type=kind, z=TAB, name=name, x=x, y=y,
                 wires=[[nid(t) for t in output] for output in wires])
        n.update(extra)
        nodes.append(n)
        return n

    def function(key, name, x, y, code, wires, outputs=None):
        return add(key, 'function', name, x, y, wires, func=code,
                   outputs=outputs or len(wires), timeout=0, noerr=0, initialize='', finalize='', libs=[])

    def pg(key, name, x, y, wires):
        return add(key, 'postgresql', name, x, y, wires, query='', postgreSQLConfig=nid('pg-config'), split=False, rowsPerMsg=1, outputs=1)

    def inject(key, name, x, y, wires, repeat='', once=False):
        return add(key, 'inject', name, x, y, wires, props=[dict(p='payload')], repeat=repeat,
                   crontab='', once=once, onceDelay=1, topic='', payload='', payloadType='date')

    def http(key, name, x, y, wires, senderr=False):
        return add(key, 'http request', name, x, y, wires, method='use', ret='obj', paytoqs='ignore',
                   url='', tls='', persist=False, proxy='', insecureHTTPParser=False, authType='', senderr=senderr, headers=[])

    add('intro', 'comment', '1 · Evolution → PostgreSQL → regras do RPG (JavaScript)', 520, 50, info='Configure a aba e conecte o Link In após autenticação do webhook existente, ou use POST /rpg/evolution com x-webhook-secret. Não crie resposta HTTP adicional no fluxo do ERP.')
    add('http-in', 'http in', 'Evolution · POST /rpg/evolution', 200, 130, [['filter']], url='/rpg/evolution', method='post', upload=False, swaggerDoc='')
    add('webhook-compat', 'http in', 'Evolution · POST /webhook/whatsapp', 180, 290, [['webhook-auth']], url='/webhook/whatsapp', method='post', upload=False, swaggerDoc='')
    function('webhook-auth', 'Autenticar webhook Evolution existente', 470, 310, (SRC / 'webhook-entry.js').read_text().split("if (typeof module")[0] + '\nreturn authenticateWebhookEntry(msg, env);', [['filter'], ['response-gate']])
    add('link-in', 'link in', 'Eventos WhatsApp · cópia da entrada ERP', 180, 210, [['internal']], links=[])
    function('internal', 'Autenticar origem e copiar evento interno', 390, 210, SNIPPETS['internal'], [['filter']])
    hash_code = (SRC / 'sha256.js').read_text().split("if(typeof module")[0]
    filter_code = SNIPPETS['filter'].replace(
        "const text=data.message?.conversation||data.message?.extendedTextMessage?.text||'';",
        "const selectedButton=buttonResponseId(data);const buttonAction=selectedButton?commandForButton(selectedButton):null;if(selectedButton&&!buttonAction)return reject(200,'ignored');let text=buttonAction?.command||data.message?.conversation||data.message?.extendedTextMessage?.text||'';let menuRequest=!!buttonAction?.menuRequest||text.toLowerCase()==='/menu';if(menuRequest)text='/menu';"
    ).replace(
        "msg.rpg={moderation,identityAliases,id:sha256(p.instance+':'+jid+':'+id),uid,jid,text,natural,menuNumber,retries:0,agent:",
        "msg.rpg={moderation,identityAliases,id:sha256(p.instance+':'+jid+':'+id),uid,jid,text,natural,menuNumber,menuRequest,retries:0,agent:"
    )
    assert filter_code != SNIPPETS['filter'] and 'menuRequest,retries' in filter_code
    participant_route = "const eventName=String(p.event||'').toLowerCase().replace(/[_.-]/g,'');if(eventName==='groupparticipantsupdate'&&p.instance===cfg.EVOLUTION_INSTANCE){const reply=msg.req?{req:msg.req,res:msg.res,statusCode:200,payload:{status:'accepted'}}:null;return [null,reply,{payload:p}];}"
    filter_code = filter_code.replace(
        "if(p.instance!==cfg.EVOLUTION_INSTANCE||String(p.event||'').toLowerCase().replaceAll('_','.')!=='messages.upsert')return reject(200,'ignored');",
        participant_route + "\nif(p.instance!==cfg.EVOLUTION_INSTANCE||String(p.event||'').toLowerCase().replaceAll('_','.')!=='messages.upsert')return reject(200,'ignored');"
    )
    assert participant_route in filter_code
    PHOTO_CODE = (SRC / 'character-photos.js').read_text().split('if(typeof module')[0]
    photo_entry = "const eligible=(gameGroups"
    assert filter_code.count(photo_entry) == 1
    filter_code = filter_code.replace(photo_entry, "const photo=gameGroups.includes(jid)?photoRequest(data):null;if(photo){const at=Number(data.messageTimestamp)*1000;if(at>0&&Date.now()-at>600000)return reject(200,'ignored');const reply=msg.req?{req:msg.req,res:msg.res,statusCode:200,payload:{status:'accepted'}}:null;return [null,reply,null,{_photo:{...photo,uid,jid,keyId:id,event:sha256(p.instance+':'+jid+':'+id),sheets:cfg.SHEETS_GROUP_JID,aliases:[key.participantAlt,data.participantAlt,data.senderPn,data.senderLid].filter(x=>typeof x==='string')}}];}\n"+photo_entry)
    function('filter', 'Autenticar · grupos · remetente · comandos e botões', 520, 130,
             hash_code + '\n' + MODERATION_CODE + '\n' + PHOTO_CODE + '\n' + BUTTON_MENUS_CODE + '\n' + filter_code, [['read'], ['response-gate'], ['welcome-event'], ['photo-intake']])
    WELCOME_CODE = (SRC / 'participant-welcome.js').read_text().split("if (typeof module")[0]
    function('welcome-event', 'Novo participante · consultar grupo na Evolution', 900, 520,
             SNIPPETS['configuration'] + '\n' + WELCOME_CODE + '''
const event=welcomeEvent(msg.payload,msg._rpgCfg);
delete msg.payload;
if(!event)return null;
msg.welcomeEvent=event;
msg.method='GET';
msg.url=msg._rpgCfg.EVOLUTION_URL.replace(/\\/$/,'')+'/group/fetchAllGroups/'+encodeURIComponent(msg._rpgCfg.EVOLUTION_INSTANCE)+'?getParticipants=true';
msg.headers={'apikey':msg._rpgCfg.EVOLUTION_API_KEY};
msg.requestTimeout=5000;
return msg;
''', [['welcome-groups-http']])
    http('welcome-groups-http', 'Evolution · participantes atuais do grupo', 1240, 520, [['welcome-targets']])
    function('welcome-targets', 'Resolver LID em telefone · enfileirar boas-vindas', 1580, 520,
             WELCOME_CODE + '''
const rows=welcomeTargets(msg.welcomeEvent,msg.payload,msg._rpgCfg);
delete msg.payload;delete msg.headers;delete msg.url;delete msg.welcomeEvent;
if(!rows.length)return null;
msg.query="INSERT INTO outbox(jid,body,agent,event_id) SELECT jid,body,'admin',event_id FROM jsonb_to_recordset($1::jsonb) AS t(jid text,body text,event_id text) ON CONFLICT DO NOTHING RETURNING id";
msg.params=[JSON.stringify(rows)];
return msg;
''', [['welcome-pg']])
    pg('welcome-pg', 'PostgreSQL · boas-vindas privadas na fila', 1920, 520, [[]])
    inject('webhook-recovery-clock', 'Conferir lacunas do webhook', 220, 420, [['webhook-recovery-request']], repeat='5')
    function('webhook-recovery-request', 'Consultar mensagens recentes da instância', 540, 420, SNIPPETS['configuration'] + r'''
if(!cfg.EVOLUTION_URL||!cfg.EVOLUTION_INSTANCE||!cfg.EVOLUTION_API_KEY)return null;
const now=Date.now();
msg.method='POST';
msg.url=cfg.EVOLUTION_URL.replace(/\/$/,'')+'/chat/findMessages/'+encodeURIComponent(cfg.EVOLUTION_INSTANCE);
msg.headers={'Content-Type':'application/json',apikey:cfg.EVOLUTION_API_KEY};
msg.requestTimeout=3500;
msg.payload={offset:100,where:{messageTimestamp:{gte:new Date(now-29000).toISOString(),lte:new Date(now-5000).toISOString()}}};
return msg;
''', [['webhook-recovery-http']])
    http('webhook-recovery-http', 'Evolution · consultar janela recente', 860, 420, [['webhook-recovery-check']])
    function('webhook-recovery-check', 'Procurar comandos ausentes da caixa de entrada', 1210, 420,
             hash_code+'\n'+BUTTON_MENUS_CODE+'\n'+(SRC/'webhook-recovery.js').read_text()+'''
const records=msg.payload?.messages?.records;
if(msg.statusCode!==200||!Array.isArray(records))return null;
msg.recovered=recoveryCandidates(records,msg._rpgCfg,Date.now());
if(!msg.recovered.length)return null;
msg.query='SELECT candidate FROM unnest($1::text[]) AS candidate WHERE NOT EXISTS (SELECT 1 FROM inbox WHERE id=candidate)';
msg.params=[msg.recovered.map(event=>event.id)];
delete msg.headers;
delete msg.url;
delete msg.payload;
return msg;
''', [['webhook-recovery-pg']])
    pg('webhook-recovery-pg', 'PostgreSQL · verificar eventos duplicados', 1540, 420, [['webhook-recovery-forward']])
    function('webhook-recovery-forward', 'Encaminhar somente comandos ainda ausentes', 1890, 420, '''
const missing=new Set((msg.payload||[]).map(row=>row.candidate));
const events=msg.recovered.filter(event=>missing.has(event.id)).map(({data,event,instance})=>({rpgInternal:true,payload:{data,event,instance}}));
return events.length?[events]:null;
''', [['filter']])
    function('expedition-queue', 'Ordenar ações por atividade', 805, 260,
             (SRC / 'expedition-queue.js').read_text().split("if (typeof module")[0]
             + '\nreturn expeditionQueue(msg, context, flow, env);', [['read'], ['response-gate']])
    function('read', 'Consultar ficha, encontro e histórico', 820, 130, SNIPPETS['configuration'] + "\nmsg._rpgCfg.DEMONIC_PORTALS_ENABLED=String(env.get('DEMONIC_PORTALS_ENABLED')??'');\n" + SNIPPETS['read'], [['read-pg']])
    pg('read-pg', 'PostgreSQL · ler estado e dedup', 1100, 130, [['route']])
    function('route', 'Rotear função do agente', 1350, 130, SNIPPETS['route'].replace('req:msg.req', 'expeditionQueueSlots:msg.expeditionQueueSlots,req:msg.req'), [['rules-fichas'], ['rules-mestre'], ['rules-quests'], ['rules-carreira'], ['response-gate']])
    common = hash_code + '\n' + MODERATION_CODE + '\n' + PUNISHMENTS_CODE + '\n' + 'const CATALOG=' + json.dumps(CATALOG, ensure_ascii=False, separators=(',', ':')) + ';\n' + HOLIDAY_REWARDS_CODE + '\n' + COMBAT_5E_CODE + '\n' + MEDICAL_CODE + '\n' + DUNGEON_CODE + '\n' + CONTINUITY_CODE + '\n' + STORY_CODE + '\n' + DELETION_CODE + '\n' + PAYROLL_CODE + '\n' + PROFESSIONS_CODE + '\n' + ITEMS_CODE + '\n' + SPIRITS_CODE + '\n' + RELATIONSHIPS_CODE + '\n' + TRADING_CODE + '\n' + CREATURE_TACTICS_CODE + '\n' + BESTIARY_CODE + '\n' + SPECIALIZATIONS_CODE + '\n' + SPECIALIZATION_TACTICS_CODE + '\n' + GUIDANCE_CODE + '\n' + TECHNIQUE_CONDITION_SOURCES_CODE + '\n' + BATTLE_CONDITIONS_CODE + '\n' + TURN_NOTIFICATIONS_CODE + '\n' + ENEMY_VOICES_CODE + '\n' + DEVIL_CONTRACTS_CODE + '\n' + GRIMOIRE_BONUSES_CODE + '\n' + SURPRISE_CODE + '\n' + ENGAGEMENT_CODE + '\n' + COMBAT_NARRATION_CODE + '\n' + PRESENTATION_CODE + '\n' + PROFILE_CODE + '\n' + TRAINING_CODE + '\n' + FESTIVAL_CODE + '\n' + ARENA_CODE + '\n' + OBJECTIVES_CODE + '\n' + OFFICIAL_NPC_CODE + '\n' + KI_CONTROL_CODE + '\n' + NPC_CODE + '\n' + AWAKENINGS_CODE + '\n' + MANA_CONTROL_CODE + '\n' + FAMILIES_CODE + '\n' + COMBINATIONS_CODE + '\n' + QUEST_BOARD_CODE + '\n' + QUEST_SELECTION_CODE + '\n' + BUTTON_MENUS_CODE + '\n' + CHOICE_MENUS_CODE + '\n' + CODE + '\nconst RPG=createRules(CATALOG);\n'
    common = CEREMONIES_CODE + '\n' + PROGRESSION_CODE + '\n' + common
    common = (SRC / 'realm-ranking.js').read_text().split("if(typeof module")[0] + '\n' + common
    common = (SRC / 'mega.js').read_text().split("if(typeof module")[0] + '\n' + common
    common = (SRC / 'alignment.js').read_text().split("if(typeof module")[0] + '\n' + common
    common = (SRC / 'bank.js').read_text().split("if(typeof module")[0] + '\n' + common
    common = common.replace(FAMILIES_CODE + '\n', FAMILIES_CODE + '\n' + SIGNATURES_CODE + '\n')
    for i, (domain, title) in enumerate([('fichas', 'Fichas · criação, treino e inventário'), ('mestre', 'Combate · iniciativa, movimento e reações'), ('quests', 'Quests · esquadrões, divisão e recompensas'), ('carreira', 'Carreira · patentes, cargos e arcano')]):
        rules_code = SNIPPETS['rules'].replace(
            'const result=msg.rpg.system===',
            'let result=msg.rpg.system==='
        ).replace(
            'msg.rpg.result=result;',
            'if(msg.rpg.menuRequest&&result.valid&&!result.ignored&&!result.choice_menu)result=applyMenuRequest(result,msg.rpg.jid,msg._rpgCfg);msg.rpg.result=result;'
        )
        assert rules_code != SNIPPETS['rules'] and 'let result=msg.rpg.system===' in rules_code
        function('rules-' + domain, title, 1690, 70 + 90*i, common + rules_code, [['commit']])
    function('commit', 'Salvar resultado e auditoria (atômico)', 2050, 180,
             'const CATALOG=' + json.dumps({'RANKS': CATALOG['RANKS']}, ensure_ascii=False) + ';\n' + BUTTON_MENUS_CODE + '\n' + SNIPPETS['commit'].replace(
                 'msg.rpg.result.reply,msg.rpg.agent',
                 '(msg.rpg.result.suppressDelivery?\'\':msg.rpg.result.interactive?encodeInteractiveReply(msg.rpg.result.interactive):msg.rpg.result.reply),msg.rpg.agent'
             ), [['commit-pg']])
    pg('commit-pg', 'PostgreSQL · commit, histórico e outbox', 2380, 180, [['committed']])
    function('committed', 'Conflito? reler · duplicado? ignorar', 2680, 180, SNIPPETS['committed'].replace('req:msg.req', 'expeditionQueueSlots:msg.expeditionQueueSlots,req:msg.req'), [['read'], ['response-gate']])
    function('response-gate', 'Responder somente ao HTTP original', 2360, 350, "return [msg.res ? msg : null, msg.expeditionQueueSlots ? {expeditionQueueSlots:msg.expeditionQueueSlots,expeditionQueueFinished:true} : null];", [['response'], ['expedition-queue']])
    add('response', 'http response', 'HTTP · confirmação de recebimento', 2670, 350, [], statusCode='', headers={})

    inject('festival-clock','Calendário do Reino · verificar eventos a cada minuto',270,2480,[['festival-tick']],repeat='60',once=True)
    function('festival-tick','Preparar calendário sem repetir avisos',650,2480,SNIPPETS['configuration']+"\nif(msg._rpgCfg.FESTIVALS_ENABLED!=='true'||!msg._rpgCfg.ANNOUNCEMENT_GROUP_JID)return null;msg.rpg={id:'festival-clock:'+Math.floor(Date.now()/60000),uid:'__clock__',jid:msg._rpgCfg.ANNOUNCEMENT_GROUP_JID,text:'/_festival_tick',agent:'quests',system:'festival',retries:0};return msg;",[['read']])

    # Bootstrap é idempotente e preserva os snapshots existentes.
    sql = (SRC / 'persistence.sql').read_text()
    def literal(value):
        return "'" + str(value).replace("'", "''") + "'"
    variants = CATALOG['MAGIC_VARIATIONS']
    sql += '\nCREATE TABLE IF NOT EXISTS magic_variants (id TEXT PRIMARY KEY, version INTEGER NOT NULL, base TEXT NOT NULL, manifestation TEXT NOT NULL, style TEXT NOT NULL, title TEXT NOT NULL, adaptation BOOLEAN NOT NULL DEFAULT true);\n'
    bases = literal(json.dumps(CATALOG['ELEMENTS'], ensure_ascii=False))
    manifestations = literal(json.dumps(variants['manifestations'], ensure_ascii=False))
    styles = literal(json.dumps(variants['styles'], ensure_ascii=False))
    sql += f"INSERT INTO magic_variants(id,version,base,manifestation,style,title) SELECT 'MV'||lpad((((b.i-1)*{len(variants['manifestations'])}+(m.i-1))*{len(variants['styles'])}+s.i)::text,5,'0'),1,b.name,m.name,s.name,b.name||' · '||m.name||' · '||s.name FROM jsonb_array_elements_text({bases}::jsonb) WITH ORDINALITY b(name,i) CROSS JOIN jsonb_array_elements_text({manifestations}::jsonb) WITH ORDINALITY m(name,i) CROSS JOIN jsonb_array_elements_text({styles}::jsonb) WITH ORDINALITY s(name,i) ON CONFLICT(id) DO NOTHING;\n"
    sql += '\nBEGIN;\n'
    for sid, name in CATALOG['SQUADS']:
        sql += f'INSERT INTO squads(id,name) VALUES({literal(sid)},{literal(name)}) ON CONFLICT(id) DO UPDATE SET name=EXCLUDED.name WHERE squads.name IS DISTINCT FROM EXCLUDED.name;\n'
    for q in CATALOG['QUESTS'].values():
        values = [q[k] for k in ('id', 'title', 'min_level', 'min_party', 'difficulty', 'fame', 'merits', 'stars', 'objective')]
        conflict = 'DO UPDATE SET title=EXCLUDED.title WHERE quests.title IS DISTINCT FROM EXCLUDED.title' if q['id'].startswith('R') and q['repeatable'] else 'DO NOTHING'
        sql += 'INSERT INTO quests(id,title,min_level,min_party,difficulty,fame,merits,stars,objective) VALUES(' + ','.join(literal(v) for v in values) + ') ON CONFLICT(id) ' + conflict + ';\n'
    sql += 'COMMIT;'
    sql += '\n' + (SRC / 'npcs.sql').read_text()
    sql += '\n' + (SRC / 'weekly.sql').read_text()
    sql += '\n' + (SRC / 'dungeons.sql').read_text()
    sql += '\n' + (SRC / 'medical.sql').read_text()
    sql += '\n' + (SRC / 'story.sql').read_text()
    sql += '\n' + (SRC / 'npc-generation.sql').read_text()
    sql += '\n' + (SRC / 'awakening-generation.sql').read_text()
    sql += '\n' + (SRC / 'character-photos.sql').read_text()
    sql += '\n' + (SRC / 'deletion.sql').read_text()
    sql += '\n' + (SRC / 'admin.sql').read_text()
    sql += '\n' + (SRC / 'admin-arc-analyses.sql').read_text()
    sql += '\n' + (SRC / 'punishments.sql').read_text()
    sql += '\n' + (SRC / 'moderation.sql').read_text()
    sql += '\n' + (SRC / 'analytics.sql').read_text()
    sql += '\n' + (SRC / 'payroll.sql').read_text()
    sql += '\n' + (SRC / 'items.sql').read_text()
    sql += '\n' + (SRC / 'spirits.sql').read_text()
    sql += '\n' + (SRC / 'relationships.sql').read_text()
    sql += '\n' + (SRC / 'economy.sql').read_text()
    sql += '\n' + (SRC / 'delivery.sql').read_text()
    sql += '\n' + (SRC / 'festivals.sql').read_text()
    sql += '\n' + (SRC / 'operations.sql').read_text()
    sql += '\n' + (SRC / 'pipeline-tracking.sql').read_text()
    sql += '\n' + (SRC / 'local-model.sql').read_text()
    sql += '\nINSERT INTO item_catalog SELECT item->>\'id\',item FROM jsonb_array_elements(' + literal(json.dumps(CATALOG['ITEMS'],ensure_ascii=False)) + '::jsonb) item ON CONFLICT(id) DO UPDATE SET definition=EXCLUDED.definition;\n'
    sql += '\nCREATE TABLE IF NOT EXISTS bestiary_catalog(id TEXT PRIMARY KEY,definition JSONB NOT NULL);\nINSERT INTO bestiary_catalog SELECT item->>\'id\',item FROM jsonb_array_elements(' + literal(json.dumps(CATALOG['BESTIARY'],ensure_ascii=False)) + '::jsonb) item ON CONFLICT(id) DO UPDATE SET definition=EXCLUDED.definition;\n'
    sql += '\nCREATE TABLE IF NOT EXISTS official_npc_catalog(id TEXT PRIMARY KEY,definition JSONB NOT NULL);\nINSERT INTO official_npc_catalog SELECT item->>\'id\',item FROM jsonb_array_elements(' + literal(json.dumps(CATALOG['OFFICIAL_NPCS']['entries'],ensure_ascii=False)) + '::jsonb) item ON CONFLICT(id) DO UPDATE SET definition=EXCLUDED.definition;\n'
    sql += '\n' + (SRC / 'specializations.sql').read_text()
    for table_name,key in [('magic_specialization_catalog','MAGIC_SPECIALIZATIONS'),('specialized_spell_catalog','SPECIALIZED_TECHNIQUES')]:
        sql += '\nINSERT INTO '+table_name+' SELECT v->>\'id\',v FROM jsonb_array_elements(' + literal(json.dumps(CATALOG[key],ensure_ascii=False)) + '::jsonb) v ON CONFLICT(id) DO UPDATE SET definition=EXCLUDED.definition;\n'
    (ROOT / 'bootstrap.sql').write_text(sql)
    inject('setup', 'Inicializar PostgreSQL (preserva campanha)', 260, 490, [['setup-query']], once=True)
    function('setup-query', 'Preparar tabelas, projeções e função atômica', 640, 490,
             SNIPPETS['configuration'] + '\nmsg.query=' + json.dumps(sql, ensure_ascii=False) + ';msg.params=[];return msg;', [['setup-pg']])
    pg('setup-pg', 'PostgreSQL · preparar banco do RPG', 1020, 490, [['setup-ok']])
    function('setup-ok', 'Banco preparado', 1300, 490, SNIPPETS['safeStatus'], [[]])

    inject('awakening-clock', 'Despertares · analisar níveis e histórico', 230, 2680, [['awakening-tick']], repeat='60', once=True)['onceDelay']=35
    function('awakening-tick', 'Preparar fila de missões pessoais', 620, 2680, SNIPPETS['configuration'] + "\nif(msg._rpgCfg.SEND_ENABLED!=='true')return null;msg.query='SELECT rpg_awakening_tick($1::jsonb)';msg.params=[JSON.stringify(Object.fromEntries(['AWAKENING_GROUP_JID','SHEETS_GROUP_JID','ADVENTURE_GROUP_JID','DUNGEON_GROUP_JID'].map(k=>[k,msg._rpgCfg[k]])))];return msg;", [['awakening-tick-pg']])
    pg('awakening-tick-pg', 'PostgreSQL · gerar oportunidades 30/60/90', 1030, 2680, [[]])
    add('agents-title', 'comment', '2 · Agentes de IA visíveis → Gemini / Groq → Evolution', 620, 630, info='A IA apresenta o registro, sem alterar regras ou recursos. Dados já foram confirmados antes desta etapa. Entrega com fila, lease, limite de tentativas e ordem por grupo.')
    inject('poll', 'Entregar fila · a cada 1 s', 220, 750, [['claim']], repeat='1')
    function('claim', 'Retirar próximo envio da fila', 530, 750, SNIPPETS['configuration'] + '\n' + SNIPPETS['claim'], [['claim-pg']])
    deadline_code = (SRC / 'delivery-deadline.js').read_text().split("if (typeof module")[0]
    pg('claim-pg', 'PostgreSQL · reservar saída', 820, 750, [['delivery-deadline']])
    function('delivery-deadline', 'Prazo de 4,5 s para preparar resposta', 843, 860,
             deadline_code + "\nreturn [startDeliveryDeadline(msg,flow,setTimeout,fallback=>node.send([null,fallback])),null];",
             [['story-context-start'], ['delivery']])
    delivery_code = SNIPPETS['delivery'].replace(
        "if(['weekly','medical','admin','payroll','spirit','marriage','arena'].includes(job.agent))return [null,null,null,null,null,msg];",
        "if(isInteractiveReply(job.body)||msg.deliveryDeadlineFallback||(!job.story_ref&&['weekly','medical','admin','payroll','spirit','marriage','arena'].includes(job.agent)&&!job.event_id?.startsWith('continuity:')))return [null,null,null,null,null,null,msg];if(['weekly','medical','admin','payroll','spirit','marriage','arena'].includes(job.agent))return [null,null,null,null,null,msg];"
    )
    delivery_code = delivery_code.replace(
        "if(![cfg.PUNISHMENT_GROUP_JID,",
        "const directWelcome=job.agent==='admin'&&String(job.event_id||'').startsWith('welcome:')&&/^\\d{8,15}@s\\.whatsapp\\.net$/.test(job.jid);if((!directWelcome&&![cfg.PUNISHMENT_GROUP_JID,"
    ).replace(
        "cfg.INFIRMARY_GROUP_JID].includes(job.jid)||!cfg.EVOLUTION_INSTANCE||!cfg.EVOLUTION_API_KEY){",
        "cfg.INFIRMARY_GROUP_JID].includes(job.jid))||!cfg.EVOLUTION_INSTANCE||!cfg.EVOLUTION_API_KEY){"
    )
    assert delivery_code != SNIPPETS['delivery'] and 'directWelcome' in delivery_code
    function('delivery', 'Escolher agente responsável', 1090, 750, COMBAT_NARRATION_CODE + '\n' + BUTTON_MENUS_CODE + '\n' + delivery_code,
             [['agent-fichas'], ['agent-mestre'], ['agent-quests'], ['agent-carreira'], ['nack'], ['cache'], ['send']])
    roles = [('fichas', 'Agente · Fichas e Grimórios', 'Você orienta a criação e o desenvolvimento de personagens de Black Clover. Explique o próximo passo a partir da ficha confirmada.'),
             ('mestre', 'Agente · Mestre de Aventuras', 'Você é o mestre narrador de Black Clover. Narre a cena, ameaças e consequências que o registro confirmou, respeitando o ataque ainda pendente e a vez atual.'),
             ('quests', 'Agente · Quests e Esquadrões', 'Você apresenta contratos e o reconhecimento dos esquadrões de Clover. Explique apenas requisitos e recompensas presentes no registro.'),
             ('carreira', 'Agente · Carreira e Arcano', 'Você orienta a carreira dos Cavaleiros Mágicos. Distinga nível, patente, cargo e estágio arcano conforme o registro confirmado.')]
    for i, (domain, title, role) in enumerate(roles):
        function('agent-' + domain, title, 1420, 650 + i*85, 'const ROLE=' + json.dumps(role, ensure_ascii=False) + ';\n' + SNIPPETS['agentBase'], [['provider']])
    function('provider', 'Selecionar modelo · fallback automático', 1790, 750, SNIPPETS['provider'].replace('d.narrationDeadline ??= Date.now()', 'd.narrationDeadline ??= msg.deliveryDeadlineAt ?? Date.now()'), [['gemini'], ['groq'], ['cache'], ['mistral'], ['ollama']])
    http('gemini', 'Gemini · gerar resposta do agente', 2110, 690, [['parsed']])
    http('groq', 'Groq · gerar resposta / alternativa', 2110, 810, [['parsed']])
    http('mistral', 'Mistral · terceira alternativa', 2110, 925, [['parsed']])
    http('ollama', 'DeepSeek local · última alternativa', 2110, 1010, [['parsed']])
    function('parsed', 'Resposta válida? tentar próximo provedor', 2450, 750, (SRC / 'ai-metrics.js').read_text().split("if(typeof module")[0]+'\n'+COMBAT_NARRATION_CODE+'\n'+(SRC / 'story-plan.js').read_text().split("if(typeof module")[0]+'\n'+SNIPPETS['parsed'], [['cache'], ['provider'], ['operations-store']])
    function('cache', 'Guardar narrativa antes do envio', 1450, 1060, SNIPPETS['configuration'] + '\nif(msg.deliveryDeadlineKey&&!flow.get(msg.deliveryDeadlineKey))return null;\n' + SNIPPETS['cache'], [['cache-pg']])
    pg('cache-pg', 'PostgreSQL · cache da narrativa', 1760, 1060, [['send']])
    function('send', 'Montar resposta com registro confirmado', 2080, 1060,
             deadline_code + '\nif(!finishDeliveryDeadline(msg,flow))return null;\n' + COMBAT_NARRATION_CODE + '\n' + (SRC / 'message-layout.js').read_text().split('if(typeof module')[0] + '\n' + BUTTON_MENUS_CODE + '\n' + SNIPPETS['send'].replace(
                 "d.stage='evolution';msg.method='POST';msg.url=cfg.EVOLUTION_URL.replace(/\\/$/,'')+'/message/sendText/'+encodeURIComponent(cfg.EVOLUTION_INSTANCE);",
                 "const interactive=interactiveDelivery(decodeInteractiveReply(d.job.body),d.job.jid);d.stage='evolution';msg.method='POST';msg.url=cfg.EVOLUTION_URL.replace(/\\/$/,'')+(interactive?interactive.path:'/message/sendText/')+encodeURIComponent(cfg.EVOLUTION_INSTANCE);if(interactive)d.interactiveFallback=interactive.fallback;"
             ).replace(
                 "msg.payload={number:d.job.jid,linkPreview:false,text:(d.job.narration?d.job.narration+'\\n\\n*Registro do RPG*\\n':'')+d.job.body};",
                 "msg.payload=interactive?interactive.payload:{number:d.job.jid,linkPreview:false,text:(d.job.narration?d.job.narration+'\\n\\n*Registro do RPG*\\n':'')+d.job.body};"
             ).replace('delete msg.pgConfig;return msg;', 'if(!interactive)msg.payload.text=formatRpgMessage(d.job);delete msg.pgConfig;return msg;'), [['photo-lookup'], ['ack']])
    function('photo-lookup', 'Há foto aprovada para este momento?', 2400, 1140, PHOTO_CODE + '''
const d=msg.rpgDelivery,subject=msg.url?.includes('/message/sendText/')?photoSubject(d?.job):null;
if(!subject)return [null,msg];
msg._photoSend={url:msg.url,headers:msg.headers,payload:msg.payload};
delete msg.pgConfig;msg.query='SELECT rpg_photo_for($1,$2,$3) AS photo';msg.params=[subject.uid,d.job.id,d.job.event_id];
return [msg,null];
''', [['photo-pg'], ['evolution']])
    pg('photo-pg', 'PostgreSQL · foto do personagem', 2710, 1140, [['photo-decide']])
    function('photo-decide', 'Momento especial? anexar foto ou manter texto', 3040, 1140, SNIPPETS['configuration'] + '\n' + PHOTO_CODE + '''
const p=msg._photoSend,d=msg.rpgDelivery;let row=null,moment=null;
try{row=msg.error?null:msg.payload?.[0]?.photo;moment=photoMoment(d.job,row,cfg);}catch{moment=null;}
delete msg.query;delete msg.params;delete msg.error;delete msg.pgConfig;delete msg.statusCode;
msg.method='POST';msg.url=p.url;msg.headers=p.headers;msg.payload=p.payload;msg.requestTimeout=25000;
if(!moment)return [null,msg];
const image=photoPayload(p.payload,row,moment);p.uid=row.uid;p.session=row.session;p.kind=moment.kind;p.complete=image.complete;
msg.url=p.url.replace('/message/sendText/','/message/sendMedia/');msg.payload=image.payload;msg.requestTimeout=15000;
return [msg,null];
''', [['photo-http'], ['evolution']])
    http('photo-http', 'Evolution · enviar foto do personagem', 3370, 1140, [['photo-result']], senderr=True)
    function('photo-result', 'Foto enviada? registrar; senão, enviar o texto', 3700, 1140, '''
const p=msg._photoSend,answered=Number.isInteger(msg.statusCode),ok=!msg.error&&answered&&msg.statusCode>=200&&msg.statusCode<300,job=msg.rpgDelivery.job;
delete msg.error;delete msg.pgConfig;
// Sem resposta não prova que a foto falhou: registrar evita repeti-la na próxima tentativa.
if(ok||!answered)node.send([null,null,{query:'INSERT INTO character_photo_deliveries(job_id,player_jid,session_id,kind) VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING',params:[job.id,p.uid,p.session,p.kind]}]);
if(ok&&p.complete)return [msg,null,null];
msg.method='POST';msg.url=p.url;msg.headers=p.headers;msg.payload=p.payload;msg.requestTimeout=25000;delete msg.statusCode;
return [null,msg,null];
''', [['sent'], ['evolution'], ['photo-store-pg']])
    pg('photo-store-pg', 'PostgreSQL · registrar foto enviada', 4030, 1140, [[]])
    add('photo-send-catch', 'catch', 'Consulta da foto falhou · manter texto', 2710, 1200, [['photo-decide']], scope=[nid('photo-pg')], uncaught=False)
    add('photo-http-catch', 'catch', 'Envio da foto falhou · manter texto', 3370, 1200, [['photo-result']], scope=[nid('photo-http')], uncaught=False)
    function('photo-intake', 'Foto · localizar a ficha', 900, 620, SNIPPETS['configuration'] + '''
msg.query='SELECT body AS state FROM state WHERE id=1';msg.params=[];return msg;
''', [['photo-intake-pg']])
    pg('photo-intake-pg', 'PostgreSQL · ficha de quem enviou', 1240, 620, [['photo-check']])
    function('photo-check', 'Foto · conferir ficha, tamanho e comando', 1580, 620, SNIPPETS['configuration'] + '\n' + PHOTO_CODE + '''
const j=msg._photo,o=photoOwner(JSON.parse(msg.payload[0].state),j.uid,j.aliases,Date.now());
delete msg.payload;delete msg.query;delete msg.params;if(o.blocked)return null;
const notice=body=>{msg.query='SELECT rpg_photo_notice($1,$2,$3)';msg.params=['photo:'+j.event,j.jid,body];return [msg,null];};
if(!o.uid)return notice('📸 Crie sua ficha com /criar antes de cadastrar a foto do personagem.');
if(j.sheets&&j.jid!==j.sheets)return notice('📸 O cadastro da foto é feito no grupo de *Fichas*. Envie a imagem lá com a legenda /foto.');
Object.assign(j,{owner:o.uid,name:o.name});
if(j.action==='remove'){msg.query='SELECT rpg_photo_remove($1,$2,$3,$4)';msg.params=[o.uid,o.name,j.event,j.jid];return [msg,null];}
if(j.action==='help')return notice('📸 *Foto do personagem*\\nEnvie uma imagem neste grupo com a legenda */foto*. A administração aprova antes de ela aparecer.\\nPara apagar: /foto remover');
if(j.size>PHOTO_LIMIT)return notice('📸 A imagem passa de 2 MB. Envie uma versão menor com a legenda /foto.');
msg.method='POST';msg.url=cfg.EVOLUTION_URL.replace(/\\/$/,'')+'/chat/getBase64FromMediaMessage/'+encodeURIComponent(cfg.EVOLUTION_INSTANCE);
msg.headers={'Content-Type':'application/json',apikey:cfg.EVOLUTION_API_KEY};msg.requestTimeout=20000;delete msg.pgConfig;
msg.payload={message:{key:{id:j.keyId}},convertToMp4:false};return [null,msg];
''', [['photo-save-pg'], ['photo-download']])
    http('photo-download', 'Evolution · baixar a imagem recebida', 1920, 680, [['photo-validate']], senderr=True)
    function('photo-validate', 'Foto · conferir o conteúdo da imagem', 2260, 680, SNIPPETS['configuration'] + '\n' + PHOTO_CODE + '''
const j=msg._photo,r=msg.error||!(msg.statusCode>=200&&msg.statusCode<300)?{error:'download'}:photoImage(msg.payload?.base64);
delete msg.payload;delete msg.headers;delete msg.url;delete msg.error;
if(r.error){msg.query='SELECT rpg_photo_notice($1,$2,$3)';msg.params=['photo:'+j.event,j.jid,{large:'📸 A imagem passa de 2 MB. Envie uma versão menor com a legenda /foto.',invalid:'📸 Formato não aceito. Envie uma imagem JPG, PNG ou WebP com a legenda /foto.',download:'📸 Não consegui baixar a imagem. Envie novamente com a legenda /foto.'}[r.error]];return msg;}
msg.query='SELECT rpg_photo_submit($1,$2,$3,$4,$5,$6)';msg.params=[j.owner,j.name,r.mime,r.data,j.event,j.jid];return msg;
''', [['photo-save-pg']])
    add('photo-download-catch', 'catch', 'Falha ao baixar a imagem', 1920, 740, [['photo-validate']], scope=[nid('photo-download')], uncaught=False)
    pg('photo-save-pg', 'PostgreSQL · foto aguardando aprovação', 2600, 620, [[]])
    http('evolution', 'Evolution · enviar mensagem ao grupo', 2400, 1060, [['sent']])
    function('sent', 'Confirmar envio ou agendar repetição', 2710, 1060, SNIPPETS['sent'], [['ack'], ['nack']])
    function('ack', 'Marcar entregue', 2130, 1200, SNIPPETS['configuration'] + '\n' + SNIPPETS['ack'], [['ack-pg']])
    pg('ack-pg', 'PostgreSQL · entregue', 2420, 1200, [['delivered']])
    function('delivered', 'Entrega concluída', 2690, 1200, SNIPPETS['safeStatus'], [[]])
    function('nack', 'Falha · reagendar com espera crescente', 1500, 1320, SNIPPETS['configuration'] + '\n' + deadline_code + '\nif(!finishDeliveryDeadline(msg,flow))return null;\n' + SNIPPETS['nack'], [['nack-pg']])
    pg('nack-pg', 'PostgreSQL · nova tentativa / até 8', 1860, 1320, [['retry-status']])
    function('retry-status', 'Entrega reagendada', 2170, 1320, "node.status({fill:'yellow',shape:'ring',text:'reagendado'});return null;", [[]])
    function('story-context-start', 'Contexto do mestre · consultar Redis', 1020, 940,
             SNIPPETS['configuration']+"\nconst job=msg.payload?.[0];if(!job)return null;if(!job.story_ref)return [null,msg];msg.storyJob=job;msg.rpgCache={operation:'get',key:'bc:rpg:story:'+job.story_digest,url:msg._rpgCfg.REDIS_URL};return [msg,null];", [['story-redis-get'], ['delivery']])
    add('story-redis-get','rpg-context-cache','Redis · ler contexto temporário',1280,940,[['story-context-route']])
    function('story-context-route','Contexto disponível? PostgreSQL como fonte',1580,940,
             "if(msg.rpgCache.hit){try{const ctx=JSON.parse(msg.rpgCache.value);if(ctx.event_id===msg.storyJob.story_ref){msg.payload=[{...msg.storyJob,story_context:ctx}];delete msg.rpgCache;delete msg.storyJob;return [null,msg];}}catch{}}msg.query='SELECT context FROM campaign_contexts WHERE event_id=$1';msg.params=[msg.storyJob.story_ref];return [msg,null];", [['story-context-pg'], ['delivery']])
    pg('story-context-pg','PostgreSQL · memória persistente da sessão',1860,940,[['story-context-put']])
    function('story-context-put','Restaurar contexto e preparar cache',2150,940,
             "const ctx=msg.payload?.[0]?.context;msg.storyContext=ctx||null;msg.rpgCache={operation:'set',key:'bc:rpg:story:'+msg.storyJob.story_digest,value:JSON.stringify(ctx),url:msg._rpgCfg.REDIS_URL};if(!ctx)return [null,msg];return [msg,null];", [['story-redis-set'], ['story-context-ready']])
    add('story-redis-set','rpg-context-cache','Redis · guardar por 30 minutos',2430,940,[['story-context-ready']])
    function('story-context-ready','Memória pública pronta · sem notas privadas',2710,940,
             "msg.payload=[{...msg.storyJob,story_context:msg.storyContext}];delete msg.rpgCache;delete msg.storyJob;delete msg.storyContext;delete msg.query;delete msg.params;return msg;", [['delivery']])
    inject('delete-cache-clock','Limpar cache de exclusões · a cada 5 s',270,2600,[['delete-cache-read']],repeat='5',once=True)
    function('delete-cache-read','Exclusões · recuperar invalidação pendente',680,2600,
             SNIPPETS['configuration']+"\nmsg.query=\"WITH expired AS(DELETE FROM story_cache_invalidations WHERE created_at<now()-interval '31 minutes' RETURNING digest) SELECT array_agg(digest) AS digests FROM(SELECT digest FROM story_cache_invalidations WHERE created_at>=now()-interval '31 minutes' ORDER BY created_at LIMIT 128)x\";msg.params=[];return msg;",[['delete-cache-pg']])
    pg('delete-cache-pg','PostgreSQL · cache a remover',1030,2600,[['delete-cache-prepare']])
    function('delete-cache-prepare','Excluir somente chave do contexto removido',1390,2600,
             "const digests=msg.payload?.[0]?.digests;if(!Array.isArray(digests)||!digests.length||digests.some(d=>!/^[a-f0-9]{32}$/.test(d)))return null;msg.deleteDigests=digests;msg.rpgCache={operation:'del',key:'bc:rpg:story:'+digests[0],keys:digests.map(d=>'bc:rpg:story:'+d),url:msg._rpgCfg.REDIS_URL};return msg;",[['delete-cache-redis']])
    add('delete-cache-redis','rpg-context-cache','Redis · invalidar contexto excluído',1740,2600,[['delete-cache-ack']])
    function('delete-cache-ack','Confirmar limpeza Redis ou tentar depois',2080,2600,
             "if(!msg.rpgCache.available)return null;msg.query='DELETE FROM story_cache_invalidations WHERE digest=ANY($1::text[])';msg.params=[msg.deleteDigests];delete msg.rpgCache;return msg;",[['delete-cache-done']])
    pg('delete-cache-done','PostgreSQL · liberar confirmação de exclusão',2440,2600,[[]])
    add('weekly-title', 'comment', '3 · Boletim semanal · domingo 10h · America/Sao_Paulo', 650, 1680,
        info='Últimos sete dias de domingo 10h a domingo 10h. Uma mensagem por esquadrão, sem IA, usando dados confirmados. Agenda e boletins ficam no PostgreSQL; reinício não repete a publicação.')
    inject('weekly-clock', 'Verificar domingo 10h · a cada 30 s', 270, 1790, [['weekly-query']], repeat='30', once=True)
    function('weekly-query', 'Semana de São Paulo · preparar dados', 650, 1790,
             SNIPPETS['configuration'] + "\nif(String(env.get('WEEKLY_ANNOUNCEMENTS_ENABLED'))!=='true'||msg._rpgCfg.SEND_ENABLED!=='true')return null;const group=String(msg._rpgCfg.ANNOUNCEMENT_GROUP_JID||msg._rpgCfg.ADVENTURE_GROUP_JID||'');if(!group.endsWith('@g.us'))return null;msg.query='SELECT rpg_weekly_prepare($1,$2::timestamptz) AS report';msg.params=[group,new Date().toISOString()];return msg;", [['weekly-read-pg']])
    pg('weekly-read-pg', 'PostgreSQL · capitães, estrelas e feitos', 1050, 1790, [['weekly-format']])
    weekly_code = (SRC / 'weekly.js').read_text().split("if(typeof module")[0]
    function('weekly-format', 'Montar boletins factuais dos nove esquadrões', 1440, 1790,
             weekly_code + "\nconst report=msg.payload?.[0]?.report;if(!report)return null;msg.query='SELECT rpg_weekly_enqueue($1::timestamptz,$2::jsonb) AS status';msg.params=[report.period_end,JSON.stringify(weeklyMessages(report))];return msg;", [['weekly-enqueue-pg']])
    pg('weekly-enqueue-pg', 'PostgreSQL · enfileirar uma vez na semana', 1850, 1790, [['weekly-done']])
    function('weekly-done', 'Boletins na mesma fila da Evolution', 2250, 1790,
             "node.status({fill:'green',shape:'dot',text:msg.payload?.[0]?.status||'aguardando'});return null;", [[]])

    add('dungeon-title', 'comment', '4 · Portais mágicos · 45% · inscrições 5 min · níveis 1–3', 650, 2000)
    inject('dungeon-clock', 'Masmorras · verificar relógio a cada 10 s', 270, 2090, [['dungeon-tick']], repeat='10', once=True)
    function('dungeon-tick', 'Agenda de São Paulo · evento persistente', 680, 2090,
             SNIPPETS['configuration']+"\nif(msg._rpgCfg.DUNGEON_ENABLED!=='true'||msg._rpgCfg.SEND_ENABLED!=='true'||!msg._rpgCfg.DUNGEON_GROUP_JID.endsWith('@g.us'))return null;msg.rpg={id:'dungeon-clock:'+Math.floor(Date.now()/10000),uid:'__clock__',jid:msg._rpgCfg.DUNGEON_GROUP_JID,text:'/_dungeon_tick',agent:'mestre',system:'dungeon',retries:0};return msg;", [['read']])
    inject('turn-clock', 'Turnos · verificar prazo a cada 5 s', 270, 2160, [['turn-tick']], repeat='5', once=True)
    function('turn-tick', 'Encerrar turnos vencidos', 680, 2160,
             SNIPPETS['configuration']+'\n'+WHATSAPP_CONNECTION_CODE+"\nmsg.rpg={id:'turn-clock:'+Math.floor(Date.now()/5000),uid:'__clock__',jid:msg._rpgCfg.ADVENTURE_GROUP_JID||'',text:'/_turn_clock',agent:'mestre',system:'turn-clock',turnsPaused:turnsPaused(flow.get('rpgWhatsapp'),Date.now()),retries:0};return msg;", [['read']])
    whatsapp_request = "if(!msg._rpgCfg.EVOLUTION_URL||!msg._rpgCfg.EVOLUTION_INSTANCE||!msg._rpgCfg.EVOLUTION_API_KEY)return null;msg.rpgHealthProbe=true;msg.method='GET';msg.url=msg._rpgCfg.EVOLUTION_URL.replace(/\\/$/,'')+'/instance/%s/'+encodeURIComponent(msg._rpgCfg.EVOLUTION_INSTANCE);msg.headers={apikey:msg._rpgCfg.EVOLUTION_API_KEY};msg.requestTimeout=%d;return msg;"
    inject('whatsapp-clock', 'WhatsApp · vigiar conexão a cada 10 s', 270, 4180, [['whatsapp-probe']], repeat='10', once=True)
    function('whatsapp-probe', 'Consultar sessão do WhatsApp', 710, 4180, SNIPPETS['configuration']+'\n'+whatsapp_request % ('connectionState', 5000), [['whatsapp-probe-http']])
    http('whatsapp-probe-http', 'Evolution · sessão atual', 1140, 4180, [['whatsapp-observe']])
    function('whatsapp-observe', 'Pausar turnos e decidir reconexão', 1560, 4180, WHATSAPP_CONNECTION_CODE+r'''
const seen=observeWhatsapp(flow.get('rpgWhatsapp'),Number(msg.statusCode),msg.payload,Date.now());flow.set('rpgWhatsapp',seen.next);
node.status({fill:seen.next.online?'green':'red',shape:'dot',text:seen.next.online?'conectado':seen.next.needs_qr?'aguardando QR Code':'fora do ar · '+seen.next.state});
if(!seen.connect)return null;node.warn('WhatsApp desconectado; pedindo reconexão, tentativa '+seen.next.attempts+'.');return {payload:''};''', [['whatsapp-connect']])
    function('whatsapp-connect', 'Pedir reconexão da sessão salva', 710, 4290, SNIPPETS['configuration']+'\n'+whatsapp_request % ('connect', 20000), [['whatsapp-connect-http']])
    http('whatsapp-connect-http', 'Evolution · reconectar', 1140, 4290, [['whatsapp-connect-result']])
    function('whatsapp-connect-result', 'Conferir se exige QR Code', 1560, 4290, WHATSAPP_CONNECTION_CODE+r'''
const next=whatsappConnectResult(flow.get('rpgWhatsapp'),Number(msg.statusCode),msg.payload);flow.set('rpgWhatsapp',next);
if(next.needs_qr)node.warn('WhatsApp exige novo QR Code; reconexão automática suspensa até o pareamento.');return null;''', [])
    add('medical-title', 'comment', '5 · Enfermaria e óbitos · alta em 24/48h · avisos persistidos', 650, 2240)
    inject('medical-clock', 'Enfermaria · verificar altas a cada 30 s', 270, 2330, [['medical-tick']], repeat='30', once=True)
    function('medical-tick', 'Altas pelo relógio · independente das masmorras', 680, 2330,
             SNIPPETS['configuration']+"\nif(msg._rpgCfg.MEDICAL_ENABLED!=='true'&&msg._rpgCfg.TIMED_TRAINING_ENABLED!=='true'&&!msg._rpgCfg.BANK_GROUP_JID)return null;msg.rpg={id:'medical-clock:'+Math.floor(Date.now()/30000),uid:'__clock__',jid:msg._rpgCfg.INFIRMARY_GROUP_JID||msg._rpgCfg.SHEETS_GROUP_JID,text:'/_medical_tick',agent:'mestre',system:'medical',retries:0};return msg;", [['read']])
    inject('payroll-clock','Salário · verificar 12h SP a cada 30 s',270,3590,[['payroll-tick']],repeat='30',once=True)
    function('payroll-tick','Folha diária · regras e saldo no mesmo commit',710,3590,SNIPPETS['configuration']+"\nif(msg._rpgCfg.PAYROLL_ENABLED!=='true'||msg._rpgCfg.SEND_ENABLED!=='true')return null;msg.rpg={id:'payroll-clock:'+Math.floor(Date.now()/30000),uid:'__clock__',jid:msg._rpgCfg.SHEETS_GROUP_JID,text:'/_salary',agent:'fichas',system:'payroll',retries:0};return msg;",[['read']])
    spec=importlib.util.spec_from_file_location('dashboard_build', ROOT / 'dashboard/build.py')
    dashboard=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(dashboard)
    dashboard.append_dashboard(ROOT,add,function,pg,inject,nid,SNIPPETS,CATALOG)
    punishment_spec=importlib.util.spec_from_file_location('punishment_build', ROOT / 'dashboard/punishments.py')
    punishment_build=importlib.util.module_from_spec(punishment_spec)
    punishment_spec.loader.exec_module(punishment_build)
    punishment_build.append_punishments(add,function,pg,inject,SNIPPETS)
    moderation_spec=importlib.util.spec_from_file_location('moderation_build', ROOT / 'dashboard/moderation.py')
    moderation_build=importlib.util.module_from_spec(moderation_spec)
    moderation_spec.loader.exec_module(moderation_build)
    moderation_build.append_moderation(add,function,pg,inject,SNIPPETS)
    inject('continuity-clock','Continuidade · lembretes acordados',270,4900,[['continuity-tick']],repeat='60',once=True)
    function('continuity-tick','Políticas aceitas · sem ações automáticas',650,4900,SNIPPETS['configuration']+"\nmsg.rpg={id:'continuity-clock:'+Math.floor(Date.now()/60000),uid:'__clock__',jid:msg._rpgCfg.ADVENTURE_GROUP_JID,text:'/_continuity_tick',agent:'admin',system:'continuity',retries:0};return msg;",[['read']])
    from build_continuity import instrument
    add('catch', 'catch', 'Erros · sem dados sensíveis', 240, 1440, [['error']], scope=[n['id'] for n in nodes if n.get('type') in ('function', 'postgresql', 'http request')], uncaught=False)
    function('error', 'Preservar evento · fallback ou nova tentativa', 660, 1440, (SRC / 'ai-metrics.js').read_text().split("if(typeof module")[0]+'\n'+SNIPPETS['error'].replace('if(msg.rpgDelivery){', "if(msg.rpgDelivery?.stage==='cache'&&msg.deliveryDeadlineKey)return null;if(msg.rpgDelivery){").replace('req:msg.req', 'expeditionQueueSlots:msg.expeditionQueueSlots,req:msg.req'), [['response-gate'], ['provider'], ['nack'], ['operations-store'], ['local-model-error']])
    add('notes', 'comment', 'Configuração: abra as propriedades desta aba → Variáveis de ambiente', 740, 1540,
        info='Preencha os dois JIDs, ADMIN_JIDS, as chaves e modelos de IA. SEND_ENABLED=false evita envios durante a configuração. DATABASE_URL, Evolution e webhook podem ser preenchidos pelo gerador local. Use o novo flow completo e remova a antiga ramificação que chamava rpg-master. O flow não usa a porta 8091.')
    instrument(ROOT,nodes,add,function,pg,inject,nid)
    next(n for n in nodes if n['id']==nid('catch'))['scope']=[n['id'] for n in nodes if n.get('type') in ('function','postgresql','http request') and n['id'] not in (nid('error'),nid('ceremony-http'),nid('ceremony-pg'),nid('photo-pg'),nid('photo-http'),nid('photo-download'),nid('photo-store-pg'))]
    return nodes


def main():
    nodes = build()
    target = ROOT / 'black-clover-completo.json'
    target.write_text(json.dumps(nodes, ensure_ascii=False, indent=2) + '\n')
    # Arquivo local opcional: segredos ficam somente nas variáveis da aba, nunca no código dos nós.
    env_file = ROOT.parent / '.env'
    if env_file.exists():
        values = {}
        for raw in env_file.read_text().splitlines():
            if raw and not raw.startswith('#') and '=' in raw:
                key, value = raw.split('=', 1)
                if value.startswith('"'):
                    value = json.loads(value)
                values[key] = value
        private = json.loads(json.dumps(nodes))
        for variable in private[0]['env']:
            if variable['name'] in values:
                variable['value'] = values[variable['name']]
            if variable['name'] == 'SEND_ENABLED':
                variable['value'] = 'false'
        path = ROOT / 'black-clover-local.json'
        path.write_text(json.dumps(private, ensure_ascii=False, indent=2) + '\n')
        os.chmod(path, 0o600)
    print(f'Flow gerado: {len(nodes)} nós. Nenhum segredo exibido.')


if __name__ == '__main__':
    main()

assert len(CATALOG['BODILY_AFFINITIES']['entries']) == 12
assert sum(len(x['stages']) for x in CATALOG['BODILY_AFFINITIES']['entries']) == 48

assert len(CATALOG['EXPRESSION_AFFINITIES']['entries']) == 15
assert sum(len(x['stages']) for x in CATALOG['EXPRESSION_AFFINITIES']['entries']) == 60

assert len(CATALOG['SPECIAL_AFFINITIES']['entries']) == 23
assert sum(len(x['stages']) for x in CATALOG['SPECIAL_AFFINITIES']['entries']) == 92

assert len(CATALOG['ADDITIONAL_AFFINITIES']['entries']) == 2
assert sum(len(x['stages']) for x in CATALOG['ADDITIONAL_AFFINITIES']['entries']) == 8

assert len(CATALOG['RESTRICTED_AFFINITIES']['entries']) == 14
assert sum(len(x['stages']) for x in CATALOG['RESTRICTED_AFFINITIES']['entries']) == 56
assert all(x['availability']!='initial' for x in CATALOG['MAGIC_CATALOG'][90:])
