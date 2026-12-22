/* Estado do mundo por grupo/campanha. Só fatos públicos entram no narrador. */
function createNpcs(R,clock=()=>new Date()){
 const clone=x=>JSON.parse(JSON.stringify(x)),fail=t=>{throw new R.RuleError(t);},commands=['/npcs','/npc','/dialogar','/prometer','/npc-criar','/npc-editar','/npc-nota','/npc-revelar','/resolver-promessa','/npc-vincular','/npc-fugitivo','/set-faction'];
 const templates={O01:{id:'N01',name:'Marta, guardiã do abrigo',location:'Hage — abrigo',goal:'Manter os moradores em segurança.',personality:'Fala em frases curtas e conta as pessoas primeiro. Sob pressão, chama quem ficou para trás.'},O02:{id:'N02',name:'Vargo, intermediário dos saqueadores',location:'Hage — armazém',goal:'Garantir uma saída negociada.',personality:'Fala em termos de troca e evita promessas abertas. Sob pressão, pergunta pela rota de saída.'},O03:{id:'N03',name:'Lia, guia da caravana',location:'Estrada de Hage',goal:'Trazer os viajantes de volta.',personality:'Usa marcos da estrada para se explicar. Sob pressão, repete a direção e pede confirmação.'}};
 const world=(s,g)=>s.npc_worlds?.[g];
 function ensure(s,g){s.npc_worlds ||= {};return s.npc_worlds[g] ||= {version:1,npcs:{},promises:{},escaped:{},events:[],applied:{},sequence:0};}
 function event(w,actor,source,reason,entity,before,after){w.sequence++;w.events.push({id:'H'+w.sequence,at:clock().toISOString(),actor,source,reason,entity,before:clone(before),after:clone(after)});}
 function trust(n,u){return n.relations?.[u]?.trust||0;}
 function publicNpc(n,u){const t=trust(n,u);return {id:n.id,name:n.name,role:n.role||null,personality:n.personality||Object.values(templates).find(template=>template.id===n.id&&template.name===n.name)?.personality||null,origin:n.origin||null,location:n.location,goal:n.goal,status:n.status,facts:n.public_facts.slice(-5),trust:t,attitude:t>=2?'acolhedora':t<0?'desconfiada':'cautelosa',opportunity:t>=2?'Contato disponível para orientação local; consulte /dialogar '+n.id:null};}
 function show(n,u){const v=publicNpc(n,u);return `${v.id} — ${v.name}\nLocal: ${v.location} | Estado: ${v.status}\nPerfil: ${v.personality||'não registrado'} | Origem: ${v.origin||'não registrada'}\nObjetivo conhecido: ${v.goal}\nConfiança em você: ${v.trust} | Postura: ${v.attitude}\nFatos públicos: ${v.facts.join(' ')||'nenhum'}.`+(v.opportunity?'\n'+v.opportunity:'');}
 function visible(s,g,e,u){const w=world(s,g);if(e?.npc_scope!==g||!e?.members?.includes(u))return [];return (e.npc_ids||[]).slice(0,4).map(id=>R.officialNpcs.find(id)?R.officialNpcs.publicNpc(s,id,u):w?.npcs[id]?publicNpc(w.npcs[id],u):null).filter(Boolean);}
 function transition(before,after,u,g,text,cfg){if(![cfg.ADVENTURE_GROUP_JID,cfg.DUNGEON_GROUP_JID].includes(g))return;const e=g===cfg.DUNGEON_GROUP_JID?after.dungeons?.encounter:after.encounter;if(!e)return;const previous=g===cfg.DUNGEON_GROUP_JID?before.dungeons?.encounter:before.encounter,start=!!e.quest_run&&e.quest_run!==previous?.quest_run,concluded=!!e.outcome&&!previous?.outcome&&e.quest_run===previous?.quest_run;const run=after.quest_runs?.[e.quest_run],template=templates[run?.rewards?.template_id||run?.quest_id];if(template&&(start||concluded)){const w=ensure(after,g);if(!w.npcs[template.id]){const n={...template,status:'ativo',public_facts:[],secrets:[],hypotheses:[],relations:{}};w.npcs[n.id]=n;event(w,'sistema','mission_start','NPC associado ao contrato '+run.quest_id,n.id,null,n);}e.npc_ids ||= [template.id];e.npc_scope=g;if(start&&run.rewards.renewal?.location&&w.npcs[template.id].location!==run.rewards.renewal.location){const n=w.npcs[template.id],old=clone(n);n.location=run.rewards.renewal.location;event(w,'sistema','mission_assignment','NPC acompanha a nova edição '+run.quest_id,n.id,old,n);}
   if(e.outcome&&run.status!=='active'&&!w.applied[e.quest_run]){const n=w.npcs[template.id],old=clone(n),result=run.objective_result||'cancelled',delta=result==='full'?2:result==='partial'?1:result==='failed'?-1:0;for(const uid of e.members){if(!after.chars[uid]||(e.escaped||[]).includes(uid))continue;if(delta>0&&!(run.eligible_members||[]).includes(uid))continue;const rel=n.relations[uid] ||= {trust:0};rel.trust=Math.max(-5,Math.min(5,rel.trust+delta));}n.public_facts.push(`${run.quest_id}: ${result==='full'?'objetivo completo':result==='partial'?'resultado parcial':result==='failed'?'fracasso':'cancelamento sem avaliação'}.`);w.applied[e.quest_run]=true;event(w,'sistema','mission_result',run.quest_id+': '+result,n.id,old,n);}
  }
  // Somente fugitivos expressamente registrados pelo motor são confirmados.
  for(const enemy of e.enemies||[])if(enemy.escaped===true){const w=ensure(after,g),id=(e.quest_run||e.campaign_id||e.dungeon_run)+':'+enemy.id;if(!w.escaped[id]){const v={id,name:enemy.name,location:e.setting,status:'escapou',session:e.quest_run||e.campaign_id||e.dungeon_run};w.escaped[id]=v;event(w,'sistema','combat_escape','Fuga confirmada pelo motor',id,null,v);}}
 }
 function creationContext(s,g,e){const w=world(s,g),session=e?.quest_run||e?.dungeon_run||e?.campaign_id;const all=Object.values(w?.npcs||{}),created=all.filter(n=>n.created_by==='ai'),here=created.filter(n=>n.born_session===session);return {group_jid:g,slot:e===s.encounter?'adventure':'dungeon',allowed:!!session&&!e.outcome&&['objective','exploration'].includes(e.phase)&&created.length<30&&here.length<2&&(e.npc_ids||[]).length<4,limit_per_response:1,remaining:Math.max(0,Math.min(2-here.length,30-created.length,4-(e?.npc_ids||[]).length)),known_names:all.slice(-40).map(n=>n.name)};}
 function reaction(s,g,n,u,records,text='',dungeon=false){
  const known=(typeof knownAlignment==='function'?knownAlignment:require('./alignment').knownAlignment)(records?.filter(record=>!record.group||record.group===g),n.id);
  const promises=Object.values(world(s,g)?.promises||{}).filter(p=>p.npc===n.id&&p.player===u&&p.status!=='pendente');
  const promise=promises.sort((a,b)=>String(b.resolved_at).localeCompare(String(a.resolved_at)))[0];
  if(promise?.status==='rompida')return 'Antes de falar em outra tarefa, precisamos acertar o que ficou da sua promessa.';
  const renown=(typeof readRenown==='function'?readRenown:require('./alignment').readRenown)(s,u,records,{group:g,id:n.id,dungeon});
  const fameLine=(typeof renownSpeech==='function'?renownSpeech:require('./alignment').renownSpeech)(renown,text,n.id==='N02'?'hostile':'ally');
  if(fameLine&&/\b(?:acordo|barganh\w*|negoci\w*|troca|trégua|tregua)\b/i.test(text))return fameLine;
  if(n.id==='N02'){
   if(promise?.status==='cumprida')return 'Você cumpriu sua parte da última vez. Diga o que quer em troca e qual saída espera de mim.';
   if(known.order==='Caótico')return 'Você já contestou ordens aqui. Antes de negociarmos, diga quem pode impedir que você cumpra o acordo.';
   if(known.moral==='Bom'&&known.observedProtection)return 'Já vi você se preocupar com quem ficou para trás. Então vamos falar primeiro de como tirar essa gente daqui.';
  }
  if(promise?.status==='cumprida')return 'Você manteve a palavra comigo. Quer ouvir o que ainda precisa ser feito aqui?';
  if(known.moral==='Bom'&&known.observedProtection)return n.id==='N03'?'Quando você ajudou os viajantes, prestou atenção em quem ficou atrás. Pode conferir a retaguarda enquanto eu marco a saída?':'Vi como ajudou quem precisava. Quer começar por quem ainda precisa de proteção?';
  if(known.moral==='Mau')return 'Pelo que ouvi de você aqui, preciso saber quem corre risco antes de falar em ajuda.';
  if(known.order==='Leal')return 'Você falou em manter o compromisso. Antes de seguirmos, diga com o que pode se comprometer.';
  return trust(n,u)>=2?null:fameLine;
 }
 function sceneReply(s,g,e,u,text,records,dungeon,history=[]){
  const match=/^\/cena\s+npc\s+([A-Z0-9_-]+)\s*[:|]\s*(\S[\s\S]*)$/i.exec(text);
  if(!match||e?.outcome||!e?.members?.includes(u)||e.npc_scope!==g)return null;
  const id=match[1].toUpperCase();
  if(!e.npc_ids?.includes(id))return null;
  const n=R.officialNpcs.find(id)?R.officialNpcs.publicNpc(s,id,u):world(s,g)?.npcs[id];
  if(!n)return null;
  const utterance=match[2],normalized=utterance.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),key=(e.quest_run||e.dungeon_run||e.campaign_id||e.setting)+':'+id;
  const replies=e.npc_scene_speeches ||= {},recent=replies[key] ||= [];
  const session=g+':'+(e.quest_run||e.dungeon_run||e.campaign_id||e.setting);
  for(const row of [...history].reverse())if(row.session_id===session&&row.npc_dialogue?.enemy_id===id){const line=row.model_speech||row.npc_dialogue.fallback_quote;if(line&&!recent.includes(line))recent.push(line);}
  while(recent.length>8)recent.shift();
  const reputation=reaction(s,g,n,u,records,utterance,dungeon),bargain=/\b(acordo|troca|negoci\w*|proposta)\b/.test(normalized),question=/\b(quem|onde|como|por que|qual|quantos)\b/.test(normalized);
  const known=n.public_facts||n.facts||[],goal=n.goal||'acompanhar a situação';
  const missionReplies=id==='N01'?['Vamos cuidar primeiro de quem ainda precisa de abrigo. O que você observou?','Preciso saber se os moradores estão seguros. Conte o que encontrou.']:id==='N02'?['O que quer de mim, exatamente? Quero uma saída segura antes de assumir compromissos.','Pode apresentar sua proposta. Preciso saber que rota você pretende garantir.']:id==='N03'?['Antes de avançarmos, preciso ter certeza de que todos os viajantes estão seguros.','Conte o que encontrou pelo caminho. Depois discutimos a saída.']:[];
  const candidates=[...(bargain?[reputation]:[]),...(question&&known.length?[`O que posso contar é isto: ${known.at(-1)}`]:[]),...missionReplies,n.scene_line,reputation,`Minha preocupação aqui é ${goal.charAt(0).toLowerCase()+goal.slice(1)}. O que você pretende fazer?`,'Diga o que precisa de mim. Quero compreender sua intenção antes de responder.','Entendi sua preocupação. Pode me explicar o que espera de mim?'].filter(Boolean);
  const line=candidates.find(x=>!recent.includes(x))||candidates.find(x=>!recent.slice(-2).includes(x))||candidates[0];
  const dialogue={version:2,enemy_id:id,enemy_name:n.name,player_name:s.chars[u].name,utterance,behavior:n.personality||n.role||goal,voice:'npc aliado ou neutro',speaker_state:n.status,public_facts:known.slice(-5),goal,renown:{trust:n.trust??trust(n,u)},fallback_quote:line,recent_quotes:[...recent],recorded_line:n.name+': “'+line+'”'};
  recent.push(line);replies[key]=recent.slice(-8);return dialogue;
 }
 function command(s,u,g,text,cfg,meta={}){const [verb,...rest]=text.trim().split(/\s+/),cmd=verb.toLowerCase();if(!commands.includes(cmd))return null;if(![cfg.ADVENTURE_GROUP_JID,cfg.DUNGEON_GROUP_JID].includes(g))fail('Use NPCs em Aventuras e Quests ou Masmorras.');const official=['/npc','/dialogar'].includes(cmd)&&R.officialNpcs.find(rest.join(' '));if(official){
   if(cmd==='/npc')return R.officialNpcs.show(s,official.id,u);
   if(!s.chars[u])fail('Crie sua ficha primeiro.');
   const e=g===cfg.DUNGEON_GROUP_JID?s.dungeons?.encounter:s.encounter;
   if(e?.outcome||e?.npc_scope!==g||!e?.members?.includes(u)||!e?.npc_ids?.includes(official.id))fail('Esse NPC não está presente na sua cena.');
   const n=R.officialNpcs.publicNpc(s,official.id,u);
   return n.name+': “'+(reaction(s,g,n,u,meta.alignmentWitnesses,text,g===cfg.DUNGEON_GROUP_JID)||n.scene_line||'Diga o que trouxe você até aqui.')+'”';
  }const args=rest.join(' '),parts=args.split('|').map(x=>x.trim()),admin=String(cfg.ADMIN_JIDS||'').split(',').includes(u),mutation=cmd.startsWith('/npc-')||cmd==='/resolver-promessa';
  if(mutation&&!admin)fail('Somente o administrador definido no sistema pode alterar NPCs.');if(mutation&&cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');if(mutation&&!meta.dashboard)fail('Use esta administração pelo painel autenticado, na aba Comandos.');
  const w=world(s,g);
  if(cmd==='/npcs')return w?Object.values(w.npcs).map(n=>`${n.id} — ${n.name} (${n.location})`).join('\n')||'Nenhum NPC conhecido.':'Nenhum NPC conhecido neste grupo.';
  if(cmd==='/npc-criar'){if(parts.length!==5||!/^[A-Z][A-Z0-9_-]{1,23}$/.test(parts[0])||parts.slice(1).some(x=>x.length<3||x.length>250))fail('Use /npc-criar N10 | Nome | Local | Objetivo público | Motivo');const v=ensure(s,g);if(v.npcs[parts[0]])fail('Identificador já cadastrado neste grupo.');const n={id:parts[0],name:parts[1],location:parts[2],goal:parts[3],status:'ativo',public_facts:[],secrets:[],hypotheses:[],relations:{}};v.npcs[n.id]=n;event(v,u,'admin_create',parts[4],n.id,null,n);return 'NPC público cadastrado: '+n.id;}
  if(cmd==='/resolver-promessa'){const p=w?.promises[parts[0]];if(parts.length!==3||!p||!['cumprida','rompida'].includes(parts[1])||parts[2].length<5||parts[2].length>250)fail('Use /resolver-promessa PR1 | cumprida ou rompida | Motivo');if(p.status!=='pendente')fail('Promessa já resolvida.');const old=clone(p),n=w.npcs[p.npc];p.status=parts[1];p.resolved_at=clock().toISOString();const rel=n.relations[p.player] ||= {trust:0},oldNpc=clone(n);rel.trust=Math.max(-5,Math.min(5,rel.trust+(p.status==='cumprida'?1:-1)));event(w,u,'promise_resolution',parts[2],p.id,old,p);event(w,u,'trust_change','Resolução de '+p.id,n.id,oldNpc,n);return 'Promessa '+p.id+' registrada como '+p.status+'.';}
  const n=w?.npcs[parts[0]];if(!n)fail('NPC desconhecido neste grupo. Consulte /npcs.');
  if(['/npc','/dialogar'].includes(cmd)){if(parts.length!==1||parts[0].includes(' '))fail('Use '+cmd+' N01');if(!s.chars[u])fail('Crie sua ficha primeiro.');if(cmd==='/npc')return show(n,u);const t=trust(n,u);return show(n,u)+'\n'+n.name+': “'+(reaction(s,g,n,u,meta.alignmentWitnesses,text,g===cfg.DUNGEON_GROUP_JID)||(t>=2?'Lembro da sua ajuda. Posso orientar sua próxima visita: priorize os moradores e procure pistas antes de assumir riscos.':t<0?'Ainda preciso de provas antes de confiar outra tarefa a você.':'Conte-me suas intenções; a confiança será construída pelos seus atos.'))+'”\nDiálogo não concede ouro, itens ou alterações mecânicas.';}
  if(cmd==='/prometer'){if(!s.chars[u]||parts.length!==2||parts[1].length<10||parts[1].length>250)fail('Use /prometer N01 | Compromisso de 10 a 250 caracteres');const e=g===cfg.DUNGEON_GROUP_JID?s.dungeons?.encounter:s.encounter;if(!e?.members?.includes(u)||e.outcome||!(e.npc_ids||[]).includes(n.id)||!R.active(e,s.chars,u))fail('Promessas exigem participação ativa e NPC presente nesta cena.');if(Object.values(w.promises).filter(p=>p.player===u&&p.status==='pendente').length>=3)fail('Você já tem três promessas pendentes neste grupo.');const id='PR'+(w.sequence+1),p={id,npc:n.id,player:u,text:parts[1],status:'pendente',session:e.quest_run||e.dungeon_run||e.campaign_id};w.promises[id]=p;event(w,u,'player_promise','Compromisso declarado, sem confirmação de cumprimento',id,null,p);return 'Promessa '+id+' pendente. Cumprimento será validado pelo administrador; nenhum bônus foi concedido.';}
  const old=clone(n);
  if(cmd==='/npc-editar'){const fields={local:'location',objetivo:'goal',estado:'status'};if(parts.length!==4||!fields[parts[1]]||parts[2].length<3||parts[2].length>250||parts[3].length<5||parts[3].length>250)fail('Use /npc-editar N01 | local, objetivo ou estado | Valor | Motivo');n[fields[parts[1]]]=parts[2];}
  else if(cmd==='/npc-nota'){const fields={publico:'public_facts',segredo:'secrets',hipotese:'hypotheses'};if(parts.length!==4||!fields[parts[1]]||parts[2].length<5||parts[2].length>250||parts[3].length<5||parts[3].length>250)fail('Use /npc-nota N01 | publico, segredo ou hipotese | Texto | Motivo');n[fields[parts[1]]].push(parts[2]);}
  else if(cmd==='/npc-revelar'){const i=Number(parts[1])-1;if(parts.length!==3||!Number.isInteger(i)||!n.secrets[i]||parts[2].length<5||parts[2].length>250)fail('Use /npc-revelar N01 | Número do segredo | Motivo');n.public_facts.push(n.secrets.splice(i,1)[0]);}
  else if(cmd==='/npc-fugitivo'){if(parts.length!==3||parts[1].length<3||parts[1].length>250||parts[2].length<5||parts[2].length>250)fail('Use /npc-fugitivo N10 | Local da fuga | Motivo');n.status='foragido';n.location=parts[1];w.escaped[n.id]={id:n.id,name:n.name,location:n.location,status:'escapou',confirmed_by:u};}
  else if(cmd==='/set-faction'){if(parts.length!==2||!['alinhado','notorio','neutra','s/abandono'].includes(parts[1]))fail('Use /set-faction alinhado|notorio|neutra|s/abandono');if(cfg.RULESET_APPROVED!=='true'||!admin)fail('Requisitos administrativos não atendidos.');const reply=setFaction(s,u,parts[1],'Definição de facção pelo administrador.');n.faction=parts[1];n.public_facts.push('Facção redefinida: '+parts[1]+'.');return reply;}
  else if(cmd==='/npc-vincular'){const e=g===cfg.DUNGEON_GROUP_JID?s.dungeons?.encounter:s.encounter;if(parts.length!==2||parts[1].length<5||parts[1].length>250||!e||e.outcome)fail('Use /npc-vincular N01 | Motivo, em uma cena ativa');e.npc_ids ||= [];if(e.npc_ids.includes(n.id))fail('NPC já vinculado.');e.npc_ids.push(n.id);e.npc_scope=g;event(w,u,'scene_link',parts[1],n.id,null,{session:e.quest_run||e.dungeon_run||e.campaign_id});return 'NPC vinculado à cena atual.';}
  event(w,u,cmd,parts[parts.length-1],n.id,old,n);return 'NPC '+n.id+' atualizado. Notas privadas permanecem fora dos chats.';
 }
 return {sceneReply,commands,command,transition,visible,creationContext,factionReputation};
function factionReputation(s,uid,faction){
  const c=s.chars[uid];
  if(!c)return null;
  return {
    faction: c.faction||'neutra',
    reputation: c.reputation||{},
    total: Object.values(c.reputation||{}).reduce((a,b)=>a+b,0),
    trades: c.trading_history||[],
    label: faction==='alinhado'?'Alinhado com o Reino':faction==='notorio'?'Notório/outro reino':faction==='neutra'?'Neutro':faction==='s/abandono'?'S/abandono':faction
  };
}
}
if(typeof module!=='undefined')module.exports={createNpcs};
