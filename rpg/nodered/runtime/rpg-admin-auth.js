/* Autenticação HTTP do painel; regras da campanha permanecem nos flows. */
'use strict';
function create({username,hash,bcrypt}){
 return async function(req,res,next){
  const path=new URL(req.originalUrl||req.url,'http://localhost').pathname;
  if(!/^\/rpg\/admin(?:\/|$)/.test(path)&&!/^\/dashboard\/clover(?:\/|$)/.test(path))return next();
  res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
  let user='',password='';try{const h=req.headers.authorization||'';if(h.startsWith('Basic ')){const raw=Buffer.from(h.slice(6),'base64').toString('utf8'),i=raw.indexOf(':');if(i>=0){user=raw.slice(0,i);password=raw.slice(i+1);}}}catch{}
  if(user!==username||!password||!await bcrypt.compare(password,hash)){res.setHeader('WWW-Authenticate','Basic realm="Clover - Administracao", charset="UTF-8"');res.statusCode=401;return res.end('Entre com o usuario e senha do editor Node-RED.');}
  if(!['GET','HEAD'].includes(req.method)){
   const origin=req.headers.origin;let sameOrigin=true;try{if(origin)sameOrigin=new URL(origin).host===req.headers.host;}catch{sameOrigin=false;}
   if(req.headers['x-rpg-admin']!=='1'||!sameOrigin){res.statusCode=403;return res.end('Origem invalida.');}
  }
  req.rpgAdmin={username:user};return next();
 };
}
module.exports={create};
