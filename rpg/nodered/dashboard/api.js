/* Empacotado nos Function nodes pelo build_flow.py. */
function adminRequest(msg,cfg){
 const fail=(status,message)=>({req:msg.req,res:msg.res,statusCode:status,headers:{'Cache-Control':'no-store'},payload:{message}});
 if(!msg.req?.rpgAdmin?.username)return {error:fail(401,'Entre como administrador.')};
 const body=msg.payload;if(!body||typeof body!=='object'||Array.isArray(body))return {error:fail(400,'Requisição inválida.')};
 if(!/^[a-zA-Z0-9-]{16,80}$/.test(body.request_id||''))return {error:fail(400,'Identificador da operação inválido.')};
 const groups=['AWAKENING_GROUP_JID','ARENA_GROUP_JID','SHEETS_GROUP_JID','ADVENTURE_GROUP_JID','GRIMOIRE_GROUP_JID','DUNGEON_GROUP_JID'];
 if(!groups.includes(body.group)||!cfg[body.group])return {error:fail(400,'Escolha um grupo configurado.')};
 if(typeof body.command!=='string'||body.command.length>1200||!body.command.startsWith('/'))return {error:fail(400,'Comando inválido.')};
 const command=body.command.trim(),verb=command.split(/\s/)[0].toLowerCase();
 const allowed=['/restfull','/autorizar-afinidade','/revogar-afinidade','/cancelar-expedicao','/punir','/banir','/punicoes','/revogar-punicao','/sessao','/retomar','/iniciar-missao-npc','/validar-ki','/npc-fugitivo','/npc-criar','/npc-editar','/npc-nota','/npc-revelar','/npc-vincular','/resolver-promessa','/abrir-evento','/encerrar-evento','/iniciar-evento','/orcamento-evento','/vincular-espirito','/validar-espirito','/liberar-espirito','/validar-mentoria','/classificar-inimigo','/delete','/aprovar-esquadrao','/validar-prova','/avaliar-magia','/validar-saga','/nomear','/criar-masmorra','/encerrar-duelo','/encerrar','/iniciar','/iniciar-quest','/fato','/rumor'];
 if(['/autorizar-afinidade','/revogar-afinidade'].includes(verb)&&body.group!=='SHEETS_GROUP_JID')return {error:fail(400,'Autorizações restritas exigem Fichas e Esquadrões.')};
 if(verb==='/sessao'&&!/^\/sessao(?:\s+(?:propor|pausar|resumo)(?:\s|$)|$)/i.test(command))return {error:fail(400,'Aceite e recusa são pessoais, pelo WhatsApp de cada participante.')};
 if(!allowed.includes(verb))return {error:fail(400,'Esse comando não está disponível no painel.')};
 let ceremony;if(body.ceremony!==undefined){const name=command.split('|')[0].replace(/^\/nomear\s+/i,'').trim();if(verb!=='/nomear'||typeof body.ceremony!=='string'||body.ceremony.trim().length<80||body.ceremony.length>3000||/^RPG_/.test(body.ceremony.trim()))return {error:fail(400,'A cerimônia deve ter de 80 a 3.000 caracteres.')};if(!body.ceremony.toLocaleLowerCase().includes(name.toLocaleLowerCase()))return {error:fail(400,'A cerimônia precisa citar o nome do personagem.')};ceremony=body.ceremony.trim();}
 const uid=String(cfg.ADMIN_JIDS||'').split(',').find(Boolean);if(!uid)return {error:fail(503,'Cadastre ADMIN_JIDS no flow RPG.')};
 return {rpg:{id:'dashboard:'+body.request_id,uid,jid:cfg[body.group],text:command,natural:false,retries:0,agent:'fichas',adminRequest:{username:msg.req.rpgAdmin.username,verb,...(ceremony?{ceremony}:{})}}};
}
if(typeof module!=='undefined')module.exports={adminRequest};
