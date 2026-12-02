const assert=require('node:assert/strict'),{createRpgHttpMiddleware}=require('../runtime/rpg-http-isolation');
let forwarded=0,erp=0;const engine={key:'test-only',middleware(){erp++;throw Error('ERP indisponível');}},auth=(req,key)=>req.headers['x-tuxtech-webhook-key']===key;
const middleware=createRpgHttpMiddleware(engine,auth,{}),res={writeHead(s){this.status=s;},end(v){this.body=v;}};
middleware({url:'/webhook/whatsapp',headers:{'x-tuxtech-webhook-key':'test-only'}},res,()=>forwarded++);assert.equal(forwarded,1);assert.equal(erp,0);
middleware({url:'/webhook/whatsapp',headers:{}},res,()=>forwarded++);assert.equal(res.status,403);assert.equal(forwarded,1);
middleware({url:'/rpg/admin/overview',headers:{}},res,()=>forwarded++);assert.equal(forwarded,2);
for(const url of ['/webhook/whatsapp-other','/tuxtech/api/v1/clientes','/rpg/evolution'])assert.throws(()=>middleware({url,headers:{}},res,()=>forwarded++),/ERP indisponível/);
assert.equal(forwarded,2);console.log('Entrada: webhook autenticado independe do ERP; sem chave recusado; rotas restantes preservadas.');
