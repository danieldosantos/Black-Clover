'use strict';
// Rotas com autenticação própria não dependem da inicialização do banco ERP.
function createRpgHttpMiddleware(engine, authorized, env = process.env) {
 return (req,res,next)=>{
  const path=new URL(req.originalUrl||req.url,'http://localhost').pathname;
  if(/^\/rpg\/admin(?:\/|$)/.test(path))return next();
  if(path==='/webhook/whatsapp'){
   if(!authorized(req,env.TUXTECH_WEBHOOK_KEY||engine.key,env.TUXTECH_ALLOW_PRIVATE_WEBHOOK==='true')){
    res.writeHead(403,{'Content-Type':'application/json','Cache-Control':'no-store'});
    return res.end(JSON.stringify({message:'Webhook não autorizado.'}));
   }
   return next();
  }
  return engine.middleware(req,res,next);
 };
}
module.exports={createRpgHttpMiddleware};
