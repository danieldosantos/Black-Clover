/* Percorre os nós reais: entrega → agente → provedor → validação → envio. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
const nodes=JSON.parse(fs.readFileSync(process.env.FLOW_FILE||path.join(__dirname,'../black-clover-completo.json'))),AF=Object.getPrototypeOf(async function(){}).constructor;
const code=k=>nodes.find(n=>n.id==='bc-full-'+k).func,flow={get(){},set(){}},node={send(){},status(){},warn(){},error(){}},env={get:k=>k==='DATABASE_URL'?'postgres://teste':''};
const run=(k,msg)=>new AF('msg','flow','node','env','context','global',code(k))(msg,flow,node,env,flow,flow);
const cfg={TIMED_TRAINING_ENABLED:'true',RULESET_APPROVED:'true',NARRATIVE_ENABLED:'true',SHEETS_GROUP_JID:'s',GRIMOIRE_GROUP_JID:'g',ADVENTURE_GROUP_JID:'a',ADMIN_JIDS:'x',GEMINI_API_KEY:'k',GEMINI_MODEL:'gemini-2.5-flash',GROQ_API_KEY:'k',GROQ_MODEL:'q',LLM_ORDER:'gemini,groq',EVOLUTION_INSTANCE:'i',EVOLUTION_API_KEY:'k',EVOLUTION_URL:'http://e'};
async function deliver(job,answer){
 let msg={_rpgCfg:cfg,payload:[job]};
 const routed=await run('delivery',msg);assert(routed[0],'mentor segue para o agente');msg=await run('agent-fichas',routed[0]);
 const out=await run('provider',msg);assert(out[0],'mentor usa a IA em nuvem');msg=out[0];const request=msg.payload;
 if(answer!==null){msg.statusCode=200;msg.payload={candidates:[{content:{parts:[{text:JSON.stringify({scene:{description:answer,npc_behavior:'',options:[]}})}]}}]};
  const parsed=await run('parsed',msg);if(parsed[0]){msg=parsed[0];await run('cache',msg);assert.match(msg.query,/rpg_story_cache\(/,'não espera a trava do estado');msg.payload=[{cached:''}];}else msg=parsed[1];}
 const sent=[].concat(await run('send',msg)).find(Boolean);return {request,text:sent.payload.text.replace(/\s+/g,' ')};
}
(async()=>{
 let clock=Date.parse('2026-12-18T12:00:00Z');const R=createRules(D,()=>new Date(clock),()=>.5),s={chars:{u:R.create('Aprendiz','Fogo',['P','I','M'])},lobby:[]};R.ensure(s);
 const text='/treinar-com BC_JULIUS M | Quero gastar menos mana quando mantenho a chama acesa por muito tempo.';
 const r=R.handle(s,'u','s',text,cfg);assert(r.valid,r.reply);const event=R.timedTraining.dialogueEvent(r,s,'u','s',text,cfg),t=r.state.chars.u.attribute_training;
 const job=()=>({id:7,jid:'s',agent:'fichas',event_id:'e1',story_ref:'e1',body:r.reply,story_context:JSON.parse(JSON.stringify(event.context))});
 const fala='Você quer a chama acesa ou quer vencer? Apague quando não precisar dela e me conte o que sentiu.';
 let d=await deliver(job(),fala);
 assert(d.text.includes('“'+fala+'”'));assert(!d.text.includes(t.mentor_opening));assert(d.text.includes(t.exercise_plan),'exercício continua visível');assert(!d.text.includes('*Cena*'));
 const sent=JSON.stringify(d.request);assert(sent.includes('chama acesa por muito tempo'));assert(!sent.includes(t.mentor_opening),'a reserva não contamina o pedido');
 for(const bad of [null,'','Você ganhou 2 XP!','Treino concluído, parabéns.']){d=await deliver(job(),bad);assert(d.text.includes(t.mentor_opening),'reserva: '+bad);assert(!d.text.includes('*Cena*'));}
 const late=await run('delivery',{_rpgCfg:cfg,payload:[job()],deliveryDeadlineFallback:true});assert(!late[0],'prazo vencido não chama a IA de novo');
 clock=t.ends_at;const done=R.handleMedicalSystem(r.state,cfg).notifications.find(n=>/finished$/.test(n.key));
 const end=()=>({id:8,jid:'s',agent:'medical',event_id:done.key,story_ref:null,body:done.body});
 const adeus='Amanhã eu pergunto de novo sobre essa chama. Durma primeiro!';
 d=await deliver(end(),adeus);assert(d.text.includes('“'+adeus+'”'));assert(!d.text.includes(t.mentor_closing));assert(d.text.includes('+1 XP de treino'));assert(JSON.stringify(d.request).includes('despeça-se'));
 d=await deliver(end(),null);assert(d.text.includes(t.mentor_closing));
 const other=await run('delivery',{_rpgCfg:cfg,payload:[{...end(),event_id:'medical:alta'}]});assert(!other[0],'outros avisos médicos não passam pela IA');
 console.log('Mentores: abertura e despedida por IA, exercício e XP preservados, reserva em falhas e prazo sem segunda chamada OK.');
})().catch(e=>{console.error(e);process.exit(1)});
