"""Instrumentação de apresentação/diagnóstico sem condicionar o commit ao monitoramento."""
def instrument(root,nodes,add,function,pg,inject,nid):
    code=(root/'src/pipeline-tracking.js').read_text().split('if(typeof module')[0]
    # Monitoramento funciona em memória mesmo se a persistência da telemetria falhar.
    pg('pipeline-store','PostgreSQL · etapas sem conteúdo privado',1100,5000,[])
    def mark(key,body):
        n=next(n for n in nodes if n['id']==nid(key));port=len(n['wires']);n['wires'].append([nid('pipeline-store')]);n['outputs']=len(n['wires'])
        prefix=code+f"\nconst trace=(stage,status,detail='')=>{{const metric=pipelineMark(msg,flow,stage,status,detail);if(metric){{const out=Array({port+1}).fill(null);out[{port}]=metric;node.send(out);}}}};\n"
        n['func']=prefix+body(n['func'])
    function('pipeline-entry','Registrar entrada aceita do RPG',700,80,'return msg;',[['expedition-queue']])
    next(n for n in nodes if n['id']==nid('filter'))['wires'][0]=[nid('pipeline-entry')]
    mark('pipeline-entry',lambda s:"if(msg.rpg.menuNumber==null)trace('entrada','concluido');\n"+s)
    for key in ['rules-fichas','rules-mestre','rules-quests','rules-carreira']:
        mark(key,lambda s:"trace('processamento','em_andamento');\n"+s.replace('msg.rpg.result=result;',"trace('processamento','concluido');msg.rpg.result=result;"))
        n=next(n for n in nodes if n['id']==nid(key))
        port=len(n['wires'])
        n['wires'].append([nid('response-gate')])
        n['outputs']=len(n['wires'])
        idle="if(msg.rpg.system&&!result.reply&&JSON.stringify(result.state)===msg.rpg.expected)return null;"
        assert idle in n['func']
        release="if(msg.rpg.system&&!result.reply&&!result.notifications?.length&&!result.changes?.length&&JSON.stringify(result.state)===msg.rpg.expected){const out=Array("+str(port+1)+").fill(null);if(msg.expeditionQueueSlots)out["+str(port)+"]={expeditionQueueSlots:msg.expeditionQueueSlots};return out;}"
        n['func']=n['func'].replace(idle,release,1)
    mark('commit',lambda s:"trace('gravacao','em_andamento');\n"+s)
    mark('committed',lambda s:"const saved=msg.payload?.[0]?.status;trace('gravacao',saved==='retry'?'repetindo':['accepted','duplicate'].includes(saved)?'concluido':'falhou',saved==='retry'?'conflict':'');if(saved==='accepted'&&!msg.rpg.result.reply){trace('narracao','dispensado','no_reply');trace('entrega','dispensado','no_reply');}\n"+s)
    for key in ['agent-fichas','agent-mestre','agent-quests','agent-carreira']:
        if any(n['id']==nid(key) for n in nodes):mark(key,lambda s:"trace('narracao','em_andamento');\n"+s)
    mark('provider',lambda s:"trace('narracao','em_andamento');\n"+s)
    next(n for n in nodes if n['id']==nid('cache'))['func']=next(n for n in nodes if n['id']==nid('cache'))['func'].replace('rpg_story_cache_awakenings(', 'rpg_story_cache_continuity(')
    mark('cache',lambda s:"trace('narracao',msg.rpgDelivery.job.narration?'concluido':'dispensado',msg.rpgDelivery.job.narration?'cached':'factual');\n"+s)
    mark('send',lambda s:"if(msg.payload?.[0]?.cached?.continuity_cancelled){trace('narracao','dispensado','no_reply');trace('entrega','dispensado','no_reply');return null;}trace('narracao',msg.rpgDelivery.job.narration?'concluido':'dispensado',msg.rpgDelivery.job.narration?'cached':'factual');trace('entrega','em_andamento');\n"+s)
    mark('sent',lambda s:"if(msg.statusCode>=200&&msg.statusCode<300)trace('entrega','concluido','accepted_by_evolution');else trace('entrega','falhou','http_error');\n"+s)
    mark('nack',lambda s:"trace('entrega','falhou','transport_error');\n"+s)
    guard="if(!finishDeliveryDeadline(msg,flow))return null;\n"
    for key in ('send','nack'):
        n=next(n for n in nodes if n['id']==nid(key))
        n['func']=guard+n['func'].replace(guard,'',1)
    mark('error',lambda s:"if(msg.pipelineMetric||msg.pipelineRestore){flow.set('rpgPipelinePersistence',{status:'unavailable',at:Date.now()});return null;}if(msg.rpgDelivery)trace(['gemini','groq','mistral','ollama'].includes(msg.rpgDelivery.stage)?'narracao':'entrega','falhou','transport_error');else if(msg.rpg)trace(msg.error?.source?.id==='bc-full-commit-pg'?'gravacao':'processamento','falhou',msg.error?.source?.id==='bc-full-commit-pg'?'database_error':'rules_error');\n"+s)
    inject('pipeline-clock','Restaurar diagnóstico e verificar persistência',270,5100,[['pipeline-read']],repeat='60',once=True)
    function('pipeline-read','Ler somente metadados recentes',650,5100,"msg.pipelineRestore=true;msg.query=\"SELECT id,group_jid,job_id,stages,updated_at::double precision AS updated_at FROM rpg_pipeline_events ORDER BY updated_at DESC LIMIT 100\";msg.params=[];return msg;",[['pipeline-read-pg']])
    pg('pipeline-read-pg','PostgreSQL · últimos eventos operacionais',1100,5100,[['pipeline-restore']])
    function('pipeline-restore','Recompor diagnóstico após reinício',1450,5100,code+"\npipelineRestore(flow,(msg.payload||[]).map(r=>({...r,group:r.group_jid})));return null;",[[]])
    add('admin-pipeline','http in','GET · etapas das mensagens',270,5200,[['admin-pipeline-render']],url='/rpg/admin/pipeline',method='get',upload=False,swaggerDoc='')
    function('admin-pipeline-render','Diagnóstico autenticado independente do banco',650,5200,"if(!msg.req?.rpgAdmin?.username){msg.statusCode=401;msg.payload={message:'Entre como administrador.'};return msg;}msg.payload={now:Date.now(),last_observation:flow.get('rpgPipelineLastObservation')||null,persistence:flow.get('rpgPipelinePersistence')||{status:'unknown'},send_enabled:String(env.get('SEND_ENABLED'))==='true',events:flow.get('rpgPipelineRecent')||[],stages:['entrada','processamento','gravacao','narracao','entrega']};msg.headers={'Cache-Control':'no-store'};return msg;",[['response-gate']])
