/* Penalidades administrativas persistem fora da ficha e precedem qualquer comando. */
function createPunishments(R,clock=()=>new Date(),random=Math.random){
 const clone=x=>JSON.parse(JSON.stringify(x)),now=()=>clock().getTime(),commands=['/punir','/banir','/punicoes','/revogar-punicao'];
 const stamp=t=>new Date(t).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'});
 const fail=m=>{throw new R.RuleError(m);};
 const identity=v=>typeof v==='string'&&/^\d+@(lid|s\.whatsapp\.net)$/.test(v);
 const admins=cfg=>String(cfg.ADMIN_JIDS||'').split(',').filter(Boolean);
 function ids(s,u,extra=[]){const out=new Set([u,...extra.filter(identity)]);let changed=true;while(changed){changed=false;for(const list of Object.values(s.player_identity_aliases||{}))if(list.some(x=>out.has(x)))for(const x of list)if(!out.has(x)){out.add(x);changed=true;}}return [...out];}
 function active(s,u,extra=[]){const all=ids(s,u,extra);return Object.values(s.punishments||{}).find(p=>p.status==='active'&&(p.type==='ban'||now()<p.ends_at)&&p.identities.some(id=>all.includes(id)));}
 function notice(p,body,cfg,suffix){return {key:'punishment:'+p.id+':'+suffix,jid:cfg.PUNISHMENT_GROUP_JID,agent:'admin',body};}
 function sweep(s,cfg){const notices=[];for(const p of Object.values(s.punishments||{}))if(p.status==='active'&&p.type==='suspension'&&now()>=p.ends_at){p.status='expired';p.expired_at=p.ends_at;if(cfg.PUNISHMENT_GROUP_JID)notices.push(notice(p,`✅ Suspensão encerrada — ${p.name}\nRegistro: ${p.id}\nTérmino: ${stamp(p.ends_at)} (São Paulo). O acesso ao RPG está liberado, respeitando as demais regras.`,cfg,'expired'));}return notices;}
 function target(s,q){const found=Object.entries(s.chars||{}).filter(([u,c])=>u===q||c.name.toLocaleLowerCase()===q.toLocaleLowerCase());if(found.length!==1)fail(found.length?'Nome repetido: use o ID completo do jogador.':'Jogador não encontrado. Use o nome exato ou o ID completo.');return found[0];}
 function detach(s,u,cfg){
  s.lobby=(s.lobby||[]).filter(x=>x!==u);
  for(const x of s.quest_expeditions?.entries||[])if(x.status==='waiting'&&x.members.includes(u)){x.members=x.members.filter(w=>w!==u);if(!x.members.length)x.status='cancelled';else if(x.leader===u)x.leader=x.members[0];}
  if(s.dungeons?.portal?.members)s.dungeons.portal.members=s.dungeons.portal.members.filter(x=>x!==u);
  for(const o of Object.values(s.festivals?.occurrences||{})){o.registered=(o.registered||[]).filter(x=>x!==u);for(const q of Object.values(o.queues||{}))q.members=q.members.filter(x=>x!==u);}
  for(const dict of [s.trade_pending,s.marriage_requests,s.arena?.requests])for(const [id,p] of Object.entries(dict||{}))if(p.from===u||p.to===u)delete dict[id];
  const training=s.chars[u]?.attribute_training;if(training?.status==='active'){training.status='cancelled';training.cancelled_at=now();training.cancel_reason='punição administrativa';}
  const notices=[];
  for(const [e,g] of [[s.encounter,cfg.ADVENTURE_GROUP_JID],[s.dungeons?.encounter,cfg.DUNGEON_GROUP_JID],[s.arena?.encounter,cfg.ARENA_GROUP_JID],[s.awakening_encounter,cfg.AWAKENING_GROUP_JID]])if(e&&!e.outcome&&e.members?.includes(u)){
   e.discipline_holds=[...new Set([...(e.discipline_holds||[]),u])];
  }
  return notices;
 }
 function handle(s,u,g,text,cfg,meta={}){
  const verb=text.trim().split(/\s/)[0].toLowerCase();if(!commands.includes(verb))return null;
  if(!admins(cfg).includes(u))fail('Somente administradores cadastrados no RPG podem aplicar ou consultar punições.');
  if(g!==cfg.SHEETS_GROUP_JID)fail('Use os comandos de punição em Fichas e Esquadrões ou no painel administrativo.');
  const args=text.trim().slice(verb.length).trim(),parts=args.split('|').map(x=>x.trim());
  if(verb==='/punicoes'){const who=args?target(s,args)[0]:null;return {reply:Object.values(s.punishments||{}).filter(p=>!who||p.identities.some(x=>ids(s,who).includes(x))).sort((a,b)=>b.started_at-a.started_at).map(p=>`${p.id} — ${p.name}: ${p.type==='ban'?'banimento permanente':'suspensão'} · ${p.status==='active'&&p.ends_at&&now()>=p.ends_at?'expired':p.status}\nMotivo: ${p.reason}\nAté: ${p.ends_at?stamp(p.ends_at):'permanente'}\nAdministrador: ${p.issuer}`).join('\n\n')||'Nenhuma punição registrada.',notifications:[]};}
  if(verb==='/revogar-punicao'){
   const p=s.punishments?.[parts[0]];if(parts.length!==2||!p||parts[1].length<5||parts[1].length>500)fail('Use /revogar-punicao ID | justificativa de 5–500 caracteres.');
   if(p.status!=='active'||p.ends_at&&now()>=p.ends_at)fail('A punição não está vigente.');p.status='revoked';p.revoked_at=now();p.revoked_by=meta.adminUsername||u;p.revocation_reason=parts[1];
   return {reply:`Punição ${p.id} revogada. O acesso ao RPG foi liberado. Banidos precisam de convite autorizado para voltar aos grupos; não há reinclusão automática.`,notifications:[notice(p,`✅ Punição revogada — ${p.name}\nRegistro: ${p.id}\nJustificativa: ${parts[1]}\nAdministrador: ${p.revoked_by}\nData: ${stamp(now())} (São Paulo).`,cfg,'revoked')]};
  }
  if(!cfg.PUNISHMENT_GROUP_JID)fail('Configure o grupo de Punição e Banimentos antes de aplicar penalidades.');
  let who,c,reason,days,type=verb==='/banir'?'ban':'suspension';
  if(type==='ban'&&/^confirmar\s/i.test(args)){
   const code=args.slice(10).trim().toUpperCase(),p=s.punishment_pending?.[u];
   if(!p||code!==p.code||now()>=p.expires)fail('Confirmação de banimento inválida ou expirada. Solicite /banir Nome | motivo novamente.');
   [who,c]=target(s,p.target);reason=p.reason;delete s.punishment_pending[u];
  }else{
   if(parts.length!==(type==='ban'?2:3))fail(type==='ban'?'Use /banir Nome | motivo. Depois confirme o código da prévia.':'Use /punir Nome | dias inteiros (1–3650) | motivo.');
   [who,c]=target(s,parts[0]);reason=parts.at(-1);
   if(reason.length<5||reason.length>500)fail('Informe um motivo de 5–500 caracteres.');
   if(type==='suspension'){days=Number(parts[1]);if(!/^\d+$/.test(parts[1])||!Number.isSafeInteger(days)||days<1||days>3650)fail('Dias devem ser um inteiro entre 1 e 3650.');}
   if(type==='ban'){
    if(ids(s,who).some(x=>admins(cfg).includes(x)))fail('Não é permitido punir administradores cadastrados.');
    const code=Array.from({length:10},()=>Math.floor(random()*16).toString(16)).join('').toUpperCase();
    (s.punishment_pending ||= {})[u]={target:who,reason,code,expires:now()+300000};
    return {reply:`PRÉVIA DE BANIMENTO — nenhuma penalidade aplicada.\nJogador: ${c.name}\nID: ${who}\nMotivo: ${reason}\nEfeito: bloqueio permanente do RPG e remoção de todos os grupos configurados. A ficha é preservada. Sessões com o jogador serão pausadas.\nConfirme em até cinco minutos: /banir confirmar ${code}`,notifications:[]};
   }
  }
  if(ids(s,who).some(x=>admins(cfg).includes(x)))fail('Não é permitido punir administradores cadastrados.');
  if(active(s,who))fail('O jogador já possui uma punição vigente. Revogue-a antes de substituir.');
  const id='PUN-'+String((s.punishment_sequence||0)+1).padStart(6,'0');s.punishment_sequence=(s.punishment_sequence||0)+1;
  const p={id,uid:who,identities:ids(s,who),name:c.name,type,status:'active',reason,issuer:meta.adminUsername||u,issuer_uid:u,started_at:now(),ends_at:type==='ban'?null:now()+days*86400000};(s.punishments ||= {})[id]=p;
  const notices=detach(s,who,cfg);const body=`⚖️ ${type==='ban'?'Banimento permanente':'Suspensão de '+days+' dia(s)'} — ${c.name}\nRegistro: ${id}\nMotivo: ${reason}\nAdministrador: ${p.issuer}\nInício: ${stamp(p.started_at)} (São Paulo).\n${p.ends_at?'Término: '+stamp(p.ends_at)+' (São Paulo).':'Prazo: permanente. Remoção dos grupos será processada e acompanhada no painel.'}\nComandos, botões e participação no RPG bloqueados. A ficha e o histórico foram preservados.`;
  return {reply:body,notifications:[...notices,notice(p,body,cfg,'applied')]};
 }
 function automaticSuspension(s,u,cfg,reason,event,aliases=[]){
  if(active(s,u,aliases))return {punishment:active(s,u,aliases),notifications:[]};
  if(aliases.some(x=>admins(cfg).includes(x)))return {punishment:null,notifications:[]};
  if(!cfg.PUNISHMENT_GROUP_JID)throw new R.RuleError('Configure o canal de punições antes de ativar a moderação.');
  const id='PUN-'+String((s.punishment_sequence||0)+1).padStart(6,'0');s.punishment_sequence=(s.punishment_sequence||0)+1;
  const resolved=Object.keys(s.chars||{}).find(uid=>ids(s,uid).some(x=>aliases.includes(x)))||u;
  const p={id,uid:resolved,identities:ids(s,u,aliases),name:s.chars?.[resolved]?.name||'Participante sem ficha',type:'suspension',status:'active',reason,issuer:'Moderação automática',issuer_uid:'__moderation__',source_event:event,started_at:now(),ends_at:now()+2*86400000,automatic:true};(s.punishments ||= {})[id]=p;
  const notices=detach(s,resolved,cfg);
  const body=`⚖️ Suspensão automática por spam — ${p.name}\nRegistro: ${id}\nMotivo: ${reason}\nPrazo: 2 dias (48 horas).\nInício: ${stamp(p.started_at)} (São Paulo).\nTérmino: ${stamp(p.ends_at)} (São Paulo).\nInterações no RPG bloqueadas. Mensagens serão removidas durante a suspensão. O administrador pode revisar e revogar pelo painel.`;
  return {punishment:p,notifications:[...notices,notice(p,body,cfg,'applied')]};
 }
 function install(){
  const base=R.handle;
  R.handle=function(state,u,g,text,cfg,history=[],meta={}){
   const s=clone(state);
   const aliases=ids(s,u,meta.identityAliases||[]);if(aliases.length>1)(s.player_identity_aliases ||= {})[u]=aliases;
   const notifications=sweep(s,cfg),penalty=active(s,u,aliases),verb=text.trim().split(/\s/)[0].toLowerCase();
   const result=(reply,valid=true,extra={})=>({state:s,reply,changes:[],notifications,valid,administrative:true,...extra});
   if(penalty)return result(meta.natural?'':`Acesso ao RPG bloqueado: ${penalty.type==='ban'?'banimento permanente':'suspensão até '+stamp(penalty.ends_at)+' (São Paulo)'}. Registro ${penalty.id}.`,false,{ignored:!!meta.natural});
   if(g&&g===cfg.PUNISHMENT_GROUP_JID)return result('',true,{ignored:true});
   try{
    const handled=handle(s,u,g,text,cfg,meta);if(handled)return result(handled.reply,true,{notifications:[...notifications,...handled.notifications],replyDestination:cfg.PUNISHMENT_GROUP_JID||g,suppressDelivery:!!meta.dashboard||handled.notifications.some(n=>n.key?.startsWith('punishment:'))});
    const session=[[s.encounter,cfg.ADVENTURE_GROUP_JID],[s.dungeons?.encounter,cfg.DUNGEON_GROUP_JID],[s.arena?.encounter,cfg.ARENA_GROUP_JID],[s.awakening_encounter,cfg.AWAKENING_GROUP_JID]].find(([e,j])=>j&&j===g&&e&&!e.outcome&&e.discipline_holds?.some(uid=>active(s,uid)));
    if(session&&!['/status','/sessao','/ficha','/perfil','/nivel','/grimorio','/tecnica','/ajuda','/canais'].includes(verb)&&!(admins(cfg).includes(u)&&['/encerrar','/encerrar-duelo'].includes(verb)))return result('Sessão pausada. Aguarde a regularização pelo administrador.',false);
    if(['/delete','/trocar','/presentear','/enviar-ouro','/casar','/desafiar','/aprovar-esquadrao','/nomear','/validar-prova','/avaliar-magia','/validar-saga','/vincular-espirito','/conceder-antimagia'].includes(verb)){
     const q=text.slice(verb.length).split('|')[0].trim(),matches=Object.entries(s.chars||{}).filter(([id,c])=>id===q||c.name.toLocaleLowerCase()===q.toLocaleLowerCase());
     if(matches.length===1&&active(s,matches[0][0]))return result('O destinatário está suspenso ou banido do RPG.',false);
    }
    const r=base(s,u,g,text,cfg,history,meta);r.notifications=[...notifications,...(r.notifications||[])];if(r.valid&&verb==='/ajuda'&&g===cfg.SHEETS_GROUP_JID&&admins(cfg).includes(u))r.reply+='\n\nAdministração de punições: /punir Nome | dias | motivo; /banir Nome | motivo (exige confirmação); /punicoes Nome; /revogar-punicao ID | justificativa. Avisos no canal de Punição e Banimentos.';return r;
   }catch(e){if(!(e instanceof R.RuleError))throw e;return {state:clone(state),reply:e.message,changes:[],notifications:[],valid:false,administrative:true};}
  };
  for(const name of ['handleMedicalSystem','handleSystem','handlePayrollSystem','handleFestivalSystem','handleContinuitySystem'])if(R[name]){const original=R[name];R[name]=function(state,cfg,...args){const s=clone(state),notices=sweep(s,cfg);const r=original(s,cfg,...args);r.notifications=[...notices,...(r.notifications||[])];return r;};}
 }
 return {install,active,ids,sweep,commands,automaticSuspension};
}
if(typeof module!=='undefined')module.exports={createPunishments};
