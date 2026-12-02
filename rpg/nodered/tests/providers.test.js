const assert=require('node:assert/strict'),snippets=require('../src/nodes.json');const run=new Function('msg',snippets.provider),parse=new Function('msg',snippets.parsed);
const cfg={GEMINI_API_KEY:'test-g',GEMINI_MODEL:'test-g',GROQ_API_KEY:'test-q',GROQ_MODEL:'test-q',MISTRAL_API_KEY:'test-m',MISTRAL_MODEL:'test-m',LLM_ORDER:'gemini,groq,mistral'};
let msg={_rpgCfg:cfg,rpgDelivery:{job:{body:'Registro confirmado'},tried:[],prompt:'Orientação'}};
assert.equal(run(msg)[0],msg);assert(msg.url.includes('googleapis.com'));msg.statusCode=429;msg.payload={};assert.equal(parse(msg)[1],msg);
assert.equal(run(msg)[1],msg);assert(msg.url.includes('api.groq.com'));msg.statusCode=503;msg.payload={};assert.equal(parse(msg)[1],msg);
assert.equal(run(msg)[3],msg);assert.equal(msg.url,'https://api.mistral.ai/v1/chat/completions');assert.equal(msg.headers.Authorization,'Bearer test-m');assert.equal(msg.payload.model,'test-m');assert.equal(msg.payload.messages[1].content,'Registro confirmado');
msg.statusCode=200;msg.payload={choices:[{message:{content:'Uma cena confirmada.'}}]};assert.equal(parse(msg)[0],msg);assert.equal(run(msg)[2],msg);assert.equal(msg.rpgDelivery.job.narration,'Uma cena confirmada.');
msg={_rpgCfg:{...cfg,MISTRAL_API_KEY:'',LLM_ORDER:'mistral,groq'},rpgDelivery:{job:{body:'Registro'},tried:[],prompt:'Orientação'}};assert.equal(run(msg)[1],msg);assert.equal(msg.rpgDelivery.stage,'groq');assert.equal(run(msg)[2],msg);console.log('OK: três provedores, falhas 429/503, credenciais separadas, cache e provedor sem chave ignorado.');
