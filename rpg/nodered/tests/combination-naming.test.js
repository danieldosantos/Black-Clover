const assert=require('node:assert/strict'),{test}=require('node:test');
const {createRules}=require('../src/rules'),D=require('../src/catalog.json');
const cfg={RULESET_APPROVED:'true',ADMIN_JIDS:'admin',NARRATIVE_ENABLED:'true',SHEETS_GROUP_JID:'s',GRIMOIRE_GROUP_JID:'g',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',ARENA_GROUP_JID:'r'};
function runCombo(order,recipe='C00',hit=true,elements=['Fogo','Neve']){
 const R=createRules(D,()=>new Date('2026-12-17T12:00Z'),()=>hit?.99:0);
 const state={chars:{u:R.create('Trevor',elements[0],['P','I','D']),v:R.create('Liam',elements[1],['P','I','D'])},lobby:[]};R.ensure(state);
 state.chars.u.history='Protejo os inocentes da fronteira.';state.chars.u.technique_names={G01:'Punho da Fênix'};
 state.chars.v.history='Protejo os meus amigos.';state.chars.v.technique_names={G01:'Presa do frio'};
 const e=state.encounter=R.encounter(Object.values(state.chars),'normal');e.members=['u','v'];R.begin(e,state.chars);e.order=[...order.map(u=>'p:'+u),...e.enemies.map(n=>'e:'+n.id)];e.cursor=0;e.turn_action=false;e.pending=null;
 for(const n of e.enemies){n.hp=n.max_hp=5000;n.stats.V=0;n.stats.D=0;n.stats.I=0;e.av['e:'+n.id].D.left=0;e.av['e:'+n.id].I.left=0;}
 let s=state;
 const send=(text,u,meta={})=>{const r=R.handle(s,u,'a',text,cfg,[],meta);assert(r.valid,r.reply);s=r.state;return r;};
 const leader=order[0],partner=order[1];send('/combinar '+recipe+' a'+(e.members.indexOf(partner)+1)+' 1',leader);send('/fim',leader);
 return send('/aceitar-combinacao CM000001',partner,{combinationHistory:{u:['/cena protejo os moradores'],v:['/cena ajudo meu companheiro']}});
}
test('only a confirmed C00 hit produces the collective shout and ordered public context',()=>{
 const forward=runCombo(['u','v']),back=runCombo(['v','u']);
 assert.match(forward.reply,/Trevor e Liam, em uníssono:\n— MAGIA COMBINADA:/);
 assert.match(back.reply,/Liam e Trevor, em uníssono:\n— MAGIA COMBINADA:/);
 const a=forward.story_event.context.combination_naming,b=back.story_event.context.combination_naming;
 assert.equal(a.leader.element,'Fogo');assert.equal(a.partner.element,'Neve');assert(a.leader.scenes[0].includes('moradores'));assert(b.leader.techniques.includes('Presa do frio'));
 assert.notEqual(a.fallback_name,b.fallback_name);
 const miss=runCombo(['u','v'],'C00',false);
 assert.doesNotMatch(miss.reply,/MAGIA COMBINADA:/);
 assert(!miss.story_event.context.combination_naming);
 const special=runCombo(['u','v'],'C01',true,['Fogo','Vento']);
 assert.doesNotMatch(special.reply,/MAGIA COMBINADA:/);
 assert(!special.story_event.context.combination_naming);
});
test('model names are validated and replace the fallback once at delivery',()=>{
 const nodes=require('../black-clover-completo.json');
 const flow={get:()=>undefined,set:()=>{}},node={send:()=>{}};
 const run=(id,msg)=>new Function('msg','flow','node',nodes.find(n=>n.id==='bc-full-'+id).func)(msg,flow,node);
 const result=runCombo(['u','v']),context=result.story_event.context;
 const job={id:1,jid:'a',agent:'admin',body:result.reply,story_context:context,attempts:1};
 const config={...cfg,EVOLUTION_INSTANCE:'test',EVOLUTION_URL:'http://mock',EVOLUTION_API_KEY:'test',GEMINI_API_KEY:'mock',GEMINI_MODEL:'gemini',LLM_ORDER:'gemini',OLLAMA_ENABLED:'false'};
 const routed=run('delivery',{payload:[job],_rpgCfg:config})[1];
 assert(routed);
 const agent=run('agent-mestre',routed);
 const request=run('provider',agent)[0];
 assert.equal(JSON.parse(request.payload.contents[0].parts[0].text).leader.name,'Trevor');
 const ai={...request,statusCode:200,payload:{candidates:[{content:{parts:[{text:JSON.stringify({scene:{description:'Fênix da Aurora Invernal'}})}]}}]}};
 const parsed=run('parsed',ai)[0];assert.equal(parsed.rpgDelivery.job.narration,'C00-NOME: Fênix da Aurora Invernal');
 const sent=run('send',parsed,flow);
 const body=sent.payload.text;
 assert.match(body,/MAGIA COMBINADA: Fênix da Aurora Invernal!/);
 assert.equal((body.match(/MAGIA COMBINADA:/g)||[]).length,1);
 assert(!body.includes('C00-NOME:'));
 const fallback=run('delivery',{payload:[{...job,narration:'',story_context:undefined}],_rpgCfg:config,deliveryDeadlineFallback:true})[6];
 assert.match(run('send',fallback).payload.text,/MAGIA COMBINADA:/);
});
