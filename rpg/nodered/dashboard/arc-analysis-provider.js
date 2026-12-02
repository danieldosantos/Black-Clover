function arcGeminiSchema(context){
 const st={type:'STRING'},refs={type:'ARRAY',minItems:1,maxItems:6,items:{type:'STRING',enum:context.sources.map(s=>s.id)}};
 const object=p=>({type:'OBJECT',properties:p,required:Object.keys(p)}),array=(items,minItems,maxItems)=>({type:'ARRAY',items,minItems,maxItems});
 return object({title:st,premise:st,kind:{type:'STRING',enum:['protection','investigation','escort']},identity:array(object({text:st,refs}),1,4),observations:array(object({text:st,certainty:{type:'STRING',enum:['confirmed','declared','hypothesis']},refs}),2,6),tensions:array(object({text:st,refs}),1,3),beats:array(object({title:st,proposal:st,refs}),3,3),evidence_ids:{...refs,minItems:3,maxItems:12},cautions:array(st,1,4)});
}
/* Usa somente o circuito HTTP privado, sem agente ou mensagem da outbox. */
function arcAnalysisProvider(msg,cfg,local){
 const a=msg._arc;const providers=a.allow_external===true?[...new Set((cfg.LLM_ORDER||'gemini,groq,mistral').split(',').map(s=>s.trim()).filter(s=>['gemini','groq','mistral'].includes(s)))]:[];
 if(cfg.OLLAMA_ENABLED==='true'&&local?.released===true&&local.status==='ready'&&local.loaded===true&&Date.now()-Date.parse(local.checked_at)<90000)providers.push('ollama');
 const provider=providers.find(p=>!a.tried.includes(p)&&(p==='gemini'?cfg.GEMINI_API_KEY&&cfg.GEMINI_MODEL:p==='groq'?cfg.GROQ_API_KEY&&cfg.GROQ_MODEL:p==='mistral'?cfg.MISTRAL_API_KEY&&cfg.MISTRAL_MODEL:cfg.OLLAMA_URL&&cfg.OLLAMA_MODEL));
 if(!provider||a.tried.length>=3)return false;
 a.tried.push(provider);a.provider=provider;msg.method='POST';msg.requestTimeout=provider==='ollama'?50000:25000;delete msg.error;delete msg.statusCode;
 const prompt=(typeof arcAnalysisPrompt==='function'?arcAnalysisPrompt:require('./arc-dossier').arcAnalysisPrompt)()+' Seja conciso: uma ou duas frases por item. Use no máximo 12 IDs únicos e não cite fontes fora do contexto recebido.',context=(typeof arcAnalysisContext==='function'?arcAnalysisContext:require('./arc-dossier').arcAnalysisContext)(a.dossier,provider==='ollama'?22000:provider==='groq'?9000:34000),data=JSON.stringify(context);
 if(provider==='gemini'){
  msg.url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(cfg.GEMINI_MODEL)+':generateContent';msg.headers={'Content-Type':'application/json','x-goog-api-key':cfg.GEMINI_API_KEY};
  msg.payload={systemInstruction:{parts:[{text:prompt}]},contents:[{role:'user',parts:[{text:data}]}],generationConfig:{temperature:.2,maxOutputTokens:6000,responseMimeType:'application/json',responseSchema:arcGeminiSchema(context),...(cfg.GEMINI_MODEL.startsWith('gemini-2.5-flash')?{thinkingConfig:{thinkingBudget:0}}:{})}};
 }else if(provider==='ollama'){
  msg.url=cfg.OLLAMA_URL.replace(/\/$/,'')+'/api/chat';msg.headers={'Content-Type':'application/json'};msg.payload={model:cfg.OLLAMA_MODEL,stream:false,think:false,format:'json',messages:[{role:'system',content:prompt},{role:'user',content:data}],options:{temperature:.1,num_ctx:24576,num_predict:4000}};
 }else{
  msg.url=provider==='groq'?'https://api.groq.com/openai/v1/chat/completions':'https://api.mistral.ai/v1/chat/completions';msg.headers={'Content-Type':'application/json',Authorization:'Bearer '+(provider==='groq'?cfg.GROQ_API_KEY:cfg.MISTRAL_API_KEY)};msg.payload={model:provider==='groq'?cfg.GROQ_MODEL:cfg.MISTRAL_MODEL,temperature:.2,max_tokens:4000,...(provider==='groq'&&String(cfg.GROQ_MODEL).includes('gpt-oss')?{reasoning_effort:'low'}:{}),messages:[{role:'system',content:prompt},{role:'user',content:data}],response_format:{type:'json_object'}};
 }
 return true;
}
function arcProviderText(msg){let p=msg.payload;try{if(typeof p==='string')p=JSON.parse(p);}catch{return '';}
 if(msg.statusCode<200||msg.statusCode>=300)return '';
 return msg._arc.provider==='gemini'?(p?.candidates?.[0]?.content?.parts||[]).filter(x=>!x.thought).map(x=>x.text||'').join(''):msg._arc.provider==='ollama'?p?.message?.content||'':p?.choices?.[0]?.message?.content||'';
}
if(typeof module!=='undefined')module.exports={arcAnalysisProvider,arcProviderText};
