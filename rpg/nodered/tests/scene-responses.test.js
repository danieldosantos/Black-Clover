const assert=require('node:assert/strict'),{test}=require('node:test');
const {createRules}=require('../src/rules'),D=require('../src/catalog.json');
const R=createRules(D,()=>new Date('2026-12-18T12:00:00Z'),()=>.5);
const cfg={ADMIN_JIDS:'admin',NARRATIVE_ENABLED:'true',RULESET_APPROVED:'true',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d'};
function scene(id,creature){
 const c=R.create('Trevor','Fogo',['P','I','D']),s={chars:{u:c},lobby:[]};R.ensure(s);s.encounter=R.encounter([c],'normal');s.encounter.members=['u'];
 s.encounter.enemies=[{...s.encounter.enemies[0],id,name:creature.name+' '+id,bestiary_snapshot:creature}];R.begin(s.encounter,s.chars);
 return R.handle(s,'u','a','/cena '+id+' "vai cair, verme"',cfg);
}
test('short target syntax yields a confirmed spoken response, even without a model',()=>{
 const b=D.BESTIARY.find(x=>x.id==='B06'),r=scene(2,b);
 assert(r.valid);const d=r.story_event.context.enemy_dialogue;assert.equal(d.enemy_id,2);assert(d.recorded_line);assert(r.reply.includes(d.recorded_line));
 const nodes=require('../black-clover-completo.json'),flow={get:()=>undefined,set:()=>{}},node={send:()=>{}};
 const run=(id,msg)=>new Function('msg','flow','node',nodes.find(n=>n.id==='bc-full-'+id).func)(msg,flow,node);
 const job={id:1,jid:'a',agent:'mestre',body:r.reply,story_context:r.story_event.context,attempts:1},config={...cfg,EVOLUTION_INSTANCE:'test',EVOLUTION_URL:'http://mock',EVOLUTION_API_KEY:'test'};
 const fallback=run('delivery',{payload:[{...job,story_context:undefined}],_rpgCfg:config,deliveryDeadlineFallback:true})[6];
 assert(run('send',fallback).payload.text.includes(d.recorded_line));
 const varied='Não me impressiona a sua provocação.';
 const normal=run('send',{_rpgCfg:config,rpgDelivery:{job:{...job},storyPlan:{publicPlan:{npc_behavior:varied}}}});
 assert(normal.payload.text.includes(varied));
 assert.equal((normal.payload.text.match(/Bandido da estrada 2 → Trevor/g)||[]).length,1);
});
test('a creature without speech still reacts in the confirmed record',()=>{
 const b=D.BESTIARY.find(x=>x.id==='B01'),r=scene(2,b);
 assert(r.valid);const ctx=r.story_event.context;assert(!ctx.enemy_dialogue);
 assert(ctx.enemy_reactions[0].recorded_line);assert(r.reply.includes(ctx.enemy_reactions[0].recorded_line));
});

test('Pheros answers the actual question and taunts without invoking dialogue for ally-only scenes',()=>{
 const p={u:R.create('Trevor Galhart','Fogo',['P','I','M']),v:R.create('Raiyami','Sombras',['P','I','M'])},s={chars:p,lobby:[]};R.ensure(s);
 s.encounter=R.encounter(Object.values(p),'normal');const e=s.encounter;e.members=Object.keys(p);e.enemies=[{...e.enemies[0],id:5,name:'Pheros, o Opressor — Demônio intermediário',hp:607,max_hp:8392,bestiary_snapshot:D.BESTIARY.find(n=>n.id==='B45'),devil_id:'DV03'}];R.begin(e,p);
 for(const [input,topic,pattern] of [['/cena alvo 5 "quais são as suas ultimas palavras? fale verme"','last_words',/últimas palavras|despedida|pergunta/i],['/cena alvo 5 "sinto seu desespero achei que demônios não tinha esse sentimento"','fear',/medo|súplica|dor|interpretação/i],['/cena alvo 5 "o mundo dos humanos tem seu protetor"','protect_homeland',/mundo|protetor|nome/i],['/cena Você tenta mas não consegue né Demoniozinho de quinta.','other',/./]]){
  const result=R.handle(s,'u','a',input,cfg);assert(result.valid,result.reply);const d=result.story_event.context.enemy_dialogue;assert(d,input);assert.equal(d.topic,topic);assert.match(d.fallback_quote,pattern);assert.equal(d.version,2);
 }
 assert(!R.enemyVoices.dialogue(e,'u',p,'/cena @123456789 "Vamos vencer esse verme"','player_intent'));
 assert(!R.enemyVoices.dialogue(e,'u',p,'/cena Raiyami, vamos vencer esse verme','player_intent'));
});

test('compact NPC model input and direct reply preserve speech without replacing combat facts',()=>{
 const nodes=require('../black-clover-completo.json'),flow={get:()=>undefined,set:()=>{}},node={send:()=>{}};
 const run=(id,msg)=>new Function('msg','flow','node',nodes.find(n=>n.id==='bc-full-'+id).func)(msg,flow,node);
 const ctx={enemy_dialogue:{version:2,enemy_name:'Pheros',player_name:'Trevor',utterance:'Quais são suas últimas palavras?',topic:'last_words',fallback_quote:'Ainda não terminei.',recorded_line:'Pheros → Trevor: “Ainda não terminei.”',recent_quotes:[]},combat_facts:{version:1,narration:'Registro confirmado.',dialogue_references:[]},record:'NÃO ENVIAR O QUADRO COMPLETO'};
 const job={id:1,jid:'a',body:ctx.enemy_dialogue.recorded_line,agent:'mestre',story_context:ctx};
 const msg={_rpgCfg:{LLM_ORDER:'gemini',GEMINI_API_KEY:'fake',GEMINI_MODEL:'gemini-2.5-flash',EVOLUTION_URL:'http://mock',EVOLUTION_INSTANCE:'test'},rpgDelivery:{job,tried:[],prompt:''}};
 assert(run('provider',msg)[0]);assert(msg.payload.generationConfig.maxOutputTokens<=200);assert(!JSON.stringify(msg.payload).includes(ctx.record));assert(JSON.stringify(msg.payload).includes(ctx.enemy_dialogue.utterance));
 const speech='Últimas palavras? Quero ver você sustentar essa ameaça, mortal.';
 msg.statusCode=200;msg.payload={candidates:[{content:{parts:[{text:JSON.stringify({speech})}]}}]};assert(run('parsed',msg)[0]);assert.equal(msg.rpgDelivery.storyPlan.publicPlan.npc_behavior,speech);
 const sent=run('send',msg);assert(sent.payload.text.includes(speech));assert(!sent.payload.text.includes('Ainda não terminei.'));assert(!sent.payload.text.includes('Registro confirmado.'));
 const {validatedNpcSpeech}=require('../src/combat-narration');assert.equal(validatedNpcSpeech(ctx,'Eu destruí sua espada. Você morreu.'),null);assert(validatedNpcSpeech(ctx,'Minha vida ainda me pertence.'));
});

test('NPC with public history receives the same compact dialogue route outside combat',()=>{
 const nodes=require('../black-clover-completo.json'),flow={get:()=>undefined,set:()=>{}},node={send:()=>{}};
 const run=(id,msg)=>new Function('msg','flow','node',nodes.find(n=>n.id==='bc-full-'+id).func)(msg,flow,node);
 const dialogue={version:2,enemy_name:'Marta',player_name:'Trevor',utterance:'Como posso ajudar os moradores?',goal:'Manter os moradores em segurança.',fallback_quote:'Vamos cuidar do abrigo.',recorded_line:'Marta: “Vamos cuidar do abrigo.”',recent_quotes:[],public_facts:['O abrigo está aberto.']};
 const ctx={npc_dialogue:dialogue,phase:'objective'},job={jid:'a',body:dialogue.recorded_line,agent:'mestre',story_context:ctx};
 const config={ADVENTURE_GROUP_JID:'a',EVOLUTION_INSTANCE:'test',EVOLUTION_API_KEY:'fake',EVOLUTION_URL:'http://mock',LLM_ORDER:'gemini',GEMINI_API_KEY:'fake',GEMINI_MODEL:'gemini-2.5-flash'};
 const delivery=run('delivery',{_rpgCfg:config,payload:[job]});assert(delivery[1]);const msg=delivery[1];assert(run('provider',msg)[0]);assert(JSON.stringify(msg.payload).includes('O abrigo está aberto.'));
 const speech='Preciso que mantenha os moradores juntos. Você pode me contar quem ainda precisa de ajuda?';msg.statusCode=200;msg.payload={candidates:[{content:{parts:[{text:JSON.stringify({speech})}]}}]};assert(run('parsed',msg)[0]);const reply=run('send',msg);assert(reply.payload.text.includes(speech));assert(!reply.payload.text.includes(dialogue.fallback_quote));
});
