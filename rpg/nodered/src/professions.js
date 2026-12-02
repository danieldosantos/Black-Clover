/* Progressão profissional no mesmo snapshot transacional de inventário e comércio. */
function createProfessions(R,D,clock=()=>new Date()){
 const C=D.PROFESSIONS,clone=x=>JSON.parse(JSON.stringify(x)),fail=t=>{throw new R.RuleError(t);};
 const commands=['/profissoes','/profissao','/trocar-profissao','/ramo-profissao','/receitas','/locais-coleta','/materiais','/trabalhar','/coletar','/fabricar','/recolher','/cancelar-trabalho','/recolher-materiais'];
 const normalize=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const by=id=>C.entries.find(p=>p.id===normalize(id)),now=()=>clock().getTime(),need=l=>30+5*l;
 const grade=l=>['Aprendiz','Praticante','Profissional','Especialista','Mestre'][Math.min(4,Math.floor((l-1)/10))];
 const list=items=>Object.entries(items).map(([id,q])=>`${q} × ${R.items.byId(id).name} (${id})`).join(', ');
 function init(c){c.profession ||= {version:1,active:null,records:{},job:null,sequence:0};return c.profession;}
 function free(s,u){const c=s.chars[u];if(c.hp<=0||['dead','hospitalized'].includes(c.medical?.status)||R.items.busy(s,u))fail('Aguarde terminar o encontro, inscrição, treino ou internação para iniciar ou recolher trabalho.');}
 function record(p){return p.records[p.active];}
 function status(c){const p=c.profession;if(!p?.active)return 'Sem profissão. Use /profissoes e /profissao herbalista, minerador, alquimista ou ferreiro.';const r=record(p),j=p.job;
  return `${by(p.active).name} — NV${r.level}/50 · ${grade(r.level)}\nXP: ${r.level===50?'máximo':r.xp+'/'+need(r.level)}; ramo: ${r.branch||'não escolhido; disponível no NV21'}.\nTrabalhos iniciados hoje: ${p.daily?.day===R.day()?p.daily.count:0}/${C.daily_starts}.\n`+(j?`${j.name}: ${now()>=j.ends_at?'pronto para /recolher':'faltam '+Math.ceil((j.ends_at-now())/60000)+' min'}.\nProdutos: ${list(j.output)}. XP no recolhimento: ${j.xp}.`:'Sem trabalho pendente. /receitas ou /locais-coleta; /trabalhar ID.')+'\nUma profissão ativa. Trabalhos continuam no tempo, mas o recolhimento exige estar livre. Trocas e vendas não concedem XP profissional.';
 }
 function xpFor(r,j){let xp=r.level>=50||r.level>=j.level+20?0:r.level>=j.level+10?Math.floor(j.xp/2):j.xp;return r.branch===j.branch?Math.floor(xp*1.2):xp;}
 function complete(c){const p=init(c),j=p.job;if(!j)fail('Nenhum trabalho pendente.');if(now()<j.ends_at)fail(`Trabalho em andamento; faltam ${Math.ceil((j.ends_at-now())/60000)} min.`);c.inventory ||= {};
  for(const [id,q]of Object.entries(j.output))if((c.inventory[id]||0)+q>99)fail(`Libere espaço para ${id}: limite de 99. O trabalho continua guardado, sem perda ou XP antecipado.`);
  const r=p.records[j.profession];if(!r||p.active!==j.profession)fail('Trabalho incompatível com a profissão ativa.');
  for(const [id,q]of Object.entries(j.output)){c.inventory[id]=(c.inventory[id]||0)+q;R.items.journal(c,'profession_output',R.items.byId(id),q,0,j.id);}
  r.xp+=j.xp;while(r.level<50&&r.xp>=need(r.level)){r.xp-=need(r.level);r.level++;}if(r.level===50)r.xp=0;
  (p.history ||= []).push({...j,status:'completed',claimed_at:now()});if(p.history.length>50)p.history.shift();p.job=null;
  return `Trabalho concluído: ${j.name}.\nRecebeu ${list(j.output)}.\n+${j.xp} XP profissional. ${by(p.active).name} NV${r.level} · ${grade(r.level)}.\nVenda ou troque com /trocar Nome | ID quantidade | ouro valor no Mercado.`;
 }
 function command(s,u,g,text,cfg){const [raw,...args]=text.trim().split(/\s+/),cmd=raw.toLowerCase();if(!commands.includes(cmd))return null;
  if(![cfg.SHEETS_GROUP_JID,cfg.SHOP_GROUP_JID].filter(Boolean).includes(g))fail('Use os comandos profissionais em Fichas ou no Mercado do Reino.');
  if(cmd==='/profissoes')return '*Profissões do Reino*\n'+C.entries.map(x=>`${x.name}: ${['herbalista','minerador'].includes(x.id)?'coleta materiais':'fabrica produtos com materiais de outros jogadores'}; ramos NV21: ${x.branches.join(' / ')}.`).join('\n')+'\nNíveis 1–50: Aprendiz, Praticante, Profissional, Especialista e Mestre.\n/profissao NOME escolhe; /profissao acompanha. /locais-coleta, /receitas e /materiais.\n/trabalhar ID inicia, /recolher entrega produtos e XP após o prazo. Até seis inícios/dia em São Paulo; um trabalho por vez.\n/profissao não muda especialização de combate. Materiais e fabricados não são recomprados pela loja.';
  if(cmd==='/materiais')return D.ITEMS.filter(i=>i.source==='material').map(i=>`${i.id} — ${i.name}: ${i.description}`).join('\n');
  const c=s.chars[u];if(!c)fail('Crie sua ficha primeiro.');const p=init(c);
  if(cmd==='/profissao'&&!args.length)return status(c);
  if(cmd==='/recolher-materiais'){if(args.length)fail('Use /recolher-materiais sem argumentos.');free(s,u);return claimMaterials(c);}
  if(['/profissao','/trocar-profissao'].includes(cmd)){
   if(cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');
   if(args.length!==(cmd==='/trocar-profissao'?2:1)||cmd==='/trocar-profissao'&&args[1]!=='confirmar')fail('Use /profissao NOME ou /trocar-profissao NOME confirmar.');
   const target=by(args[0]);if(!target)fail('Profissão inválida. Consulte /profissoes.');free(s,u);if(p.job)fail('Recolha ou cancele o trabalho pendente antes de mudar.');
   if(p.active===target.id)fail('Essa profissão já está ativa.');if(p.active&&cmd==='/profissao')fail('Use /trocar-profissao NOME confirmar. Histórico e níveis são preservados; intervalo de sete dias entre escolhas.');
   if(p.active&&now()-(p.switched_at||0)<C.switch_days*86400000)fail('Aguarde sete dias desde a última escolha de profissão.');
   p.active=target.id;p.switched_at=now();p.records[target.id] ||= {level:1,xp:0,branch:null};return status(c);
  }
  if(!p.active)fail('Escolha uma profissão com /profissao NOME.');const r=record(p);
  if(['/receitas','/locais-coleta'].includes(cmd)){
   if(args.length)fail('Use /receitas ou /locais-coleta sem argumentos.');const gather=['herbalista','minerador'].includes(p.active);
   if(cmd==='/receitas'&&gather||cmd==='/locais-coleta'&&!gather)return gather?'Sua profissão coleta; consulte /locais-coleta.':'Sua profissão fabrica; consulte /receitas.';
   return C.jobs.filter(j=>j.profession===p.active).map(j=>`${j.id} — ${j.name} | NV${j.level}${r.level<j.level?' BLOQUEADO':''} | ${j.minutes} min | XP atual ${xpFor(r,j)}\n${Object.keys(j.inputs).length?'Consome '+list(j.inputs)+' → ':''}${list(j.output)}; ramo ${j.branch}.`).join('\n\n')+'\n/trabalhar ID; somente trabalhos adequados continuam dando XP. Produção confirmada no início, sem falha aleatória.';
  }
  if(cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');
  if(cmd==='/ramo-profissao'){
   if(args.length!==1)fail('Use /ramo-profissao '+by(p.active).branches.join(' ou ')+'.');free(s,u);if(p.job)fail('Conclua o trabalho antes de escolher ramo.');if(r.level<21)fail('Ramo disponível no nível profissional 21.');if(r.branch)fail('Ramo já escolhido para esta profissão.');const branch=normalize(args[0]);if(!by(p.active).branches.includes(branch))fail('Ramo inválido. Consulte /profissoes.');r.branch=branch;return 'Ramo '+branch+' escolhido: +20% XP nos trabalhos desse ramo; coletores também recebem +1 unidade do primeiro material. Não bloqueia outras receitas.';
  }
  if(cmd==='/recolher'){if(args.length)fail('Use /recolher sem argumentos.');free(s,u);return complete(c);}
  if(cmd==='/cancelar-trabalho'){
   if(args.join(' ')!=='confirmar')fail('Use /cancelar-trabalho confirmar. Materiais consumidos e a utilização diária não são devolvidos; sem produto ou XP.');free(s,u);if(!p.job)fail('Nenhum trabalho pendente.');(p.history ||= []).push({...p.job,status:'cancelled',cancelled_at:now()});if(p.history.length>50)p.history.shift();p.job=null;return 'Trabalho cancelado; sem produto, XP ou devolução dos materiais. A utilização diária foi mantida.';
  }
  if(['/trabalhar','/coletar','/fabricar'].includes(cmd)){
   if(args.length!==1)fail('Use /trabalhar ID, /coletar ID ou /fabricar ID.');free(s,u);if(p.job)fail('Já existe trabalho pendente. Consulte /profissao e use /recolher quando pronto.');
   const j=C.jobs.find(x=>x.id===args[0].toUpperCase()&&x.profession===p.active);if(!j)fail('Trabalho inválido para sua profissão. Consulte /receitas ou /locais-coleta.');
   const gathering=!Object.keys(j.inputs).length;if(cmd==='/coletar'&&!gathering||cmd==='/fabricar'&&gathering)fail('Use /coletar para coleta ou /fabricar para receita.');if(r.level<j.level)fail(`Exige nível profissional ${j.level}.`);
   const count=p.daily?.day===R.day()?p.daily.count:0;if(count>=C.daily_starts)fail('Limite de seis trabalhos iniciados hoje; renova à meia-noite de São Paulo.');
   const output=clone(j.output);if(gathering&&r.branch===j.branch){const first=Object.keys(output)[0];output[first]++;}c.inventory ||= {};
   for(const [id,q]of Object.entries(j.inputs))if((c.inventory[id]||0)<q)fail(`Falta ${id}: precisa de ${q}. Compre ou troque com outros jogadores.`);
   for(const [id,q]of Object.entries(output))if((c.inventory[id]||0)+q>99)fail(`Sem espaço para ${id}; limite 99.`);
   p.sequence++;const id='PROF-'+p.sequence;for(const [item,q]of Object.entries(j.inputs)){c.inventory[item]-=q;R.items.journal(c,'profession_input',R.items.byId(item),-q,0,id);}
   p.daily={day:R.day(),count:count+1};p.job={id,profession:p.active,recipe:j.id,name:j.name,output,inputs:clone(j.inputs),xp:xpFor(r,j)*R.holidayRewards.receipt(now()+j.minutes*60000).multiplier,holiday_reward:R.holidayRewards.receipt(now()+j.minutes*60000),started_at:now(),ends_at:now()+j.minutes*60000};
   return `Trabalho iniciado: ${j.id} — ${j.name}.\nDuração: ${j.minutes} min. ${Object.keys(j.inputs).length?'Materiais já consumidos: '+list(j.inputs)+'.':'Coleta profissional registrada.'}\nEntrega prevista: ${list(output)}.\nNenhum produto ou XP concedido ainda. Use /profissao e /recolher após o prazo. Cancelamento não devolve materiais nem utilização diária.`;
  }
  return null;
 }

 // Sorteio local por ID: não consome o gerador de combate nem muda após reinício.
 function materialPlan(context){
  const source=context.source;if(!['quest','objective','dungeon','festival'].includes(source)||!context.activity_id)return null;
  const text=normalize(context.theme||''),tier=source==='dungeon'?Math.max(1,Math.min(3,context.tier||1)):context.min_level>=51?3:context.min_level>=21?2:1;
  let profile=source==='dungeon'?'ruinas':/\b(?:minas?|pedreira|metal|metais|forja|galerias?)\b/.test(text)?'mineral':/\b(?:bosque|floresta|hage|ervas?|madeira)\b/.test(text)?'floresta':/\b(?:flor|flores|colheita|campos?|jardim|primavera)\b/.test(text)?'botanico':/ruina|cristal|nucleo|torre|mana/.test(text)?'ruinas':'suprimentos';
  const pools={floresta:['M01','M03','M07'],botanico:['M01','M02','M03'],mineral:['M04','M05','M08'],ruinas:['M04','M05','M06','M07','M08'],suprimentos:['M01','M02','M04','M05','M06','M07','M08']};
  let seed=2166136261;for(const ch of String(context.activity_id)+':'+profile+':'+tier)seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;
  const draw=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
  const pool=[...pools[profile]];if(tier>=2)pool.push('M09');if(tier===3)pool.push(...(profile==='floresta'||profile==='botanico'?['M10']:profile==='mineral'?['M11','M12']:['M10','M11','M12']));
  const count=source==='dungeon'?3:2,items={};for(let k=0;k<count&&pool.length;k++){const id=pool.splice(draw(pool.length),1)[0];items[id]=['M09','M10','M11','M12'].includes(id)?1+draw(tier):2+draw(3)+Number(source==='dungeon');}
  if(source==='dungeon'&&tier>=2){if(!Object.keys(items).some(id=>['M09','M11','M12'].includes(id)))items.M09=1+draw(tier);}
  else if(!items.M09&&draw(100)<(tier===1?15:30))items.M09=1;
  return {version:2,source,activity_id:context.activity_id,tier,profile,items,prepared_at:clock().toISOString()};
 }
 function claimMaterials(c){
  const pending=c.profession_material_pending||{};let lines=[];for(const [key,entry]of Object.entries(pending)){
   for(const [id,amount]of Object.entries(entry.items)){const q=Math.min(amount,Math.max(0,99-(c.inventory?.[id]||0)));if(q>0){c.inventory ||= {};c.inventory[id]=(c.inventory[id]||0)+q;entry.items[id]-=q;R.items.journal(c,'profession_material_claim',R.items.byId(id),q,0,key);lines.push(`${q} × ${R.items.byId(id).name} (${id})`);}if(entry.items[id]===0)delete entry.items[id];}
   if(!Object.keys(entry.items).length)delete pending[key];
  }
  return (lines.length?'Materiais recolhidos: '+lines.join(', ')+'.':'Nenhum material recolhido; não há pendências ou seu inventário está cheio.')+(Object.keys(pending).length?' Ainda há materiais guardados; libere espaço e repita /recolher-materiais.':'');
 }
 function loot(c,context){
  if(c.medical?.status==='dead'||!context?.profession_materials||!['quest','objective','dungeon','festival'].includes(context.source)||!context.activity_id||context.activity_id==='legacy-unidentified')return '';
  const plan=context.material_plan;const modern=plan?.version===2&&plan.activity_id===context.activity_id;
  if(plan&&!modern)return '';
  // Atividades antigas mantêm o lote anterior de fragmentos; sem sorteio retroativo.
  if(!modern&&!['quest','dungeon'].includes(context.source))return '';
  c.profession_loot ||= {receipts:[],daily:{}};const p=c.profession_loot,key=(plan?.source||context.source)+':'+context.activity_id;
  if(p.receipts.includes(key))return '';p.receipts.push(key);
  const count=p.daily.day===R.day()?p.daily.count:0;
  const planned=modern?plan.items:{M09:context.source==='dungeon'?2:1};const awarded={},deferred={};c.inventory ||= {};
  for(const [id,amount]of Object.entries(planned)){
   if(!D.ITEMS.some(i=>i.id===id&&i.source==='material')||!Number.isSafeInteger(amount)||amount<=0)continue;
   const total=context.partial?Math.max(1,Math.floor(amount/2)):amount;
   const q=Math.min(total,Math.max(0,99-(c.inventory[id]||0)));if(q>0){c.inventory[id]=(c.inventory[id]||0)+q;awarded[id]=q;R.items.journal(c,'profession_adventure_material',R.items.byId(id),q,0,key);}if(total>q)deferred[id]=total-q;
  }
  p.daily={day:R.day(),count:count+1};
  if(Object.keys(deferred).length){(c.profession_material_pending ||= {})[key]={activity_id:context.activity_id,items:deferred,awarded_at:now()};}
  return '\nMatérias-primas da atividade'+(modern?' ('+({floresta:'floresta',botanico:'botânica',mineral:'mineração',ruinas:'ruínas',suprimentos:'suprimentos'}[plan.profile]||plan.profile)+')':'')+': '+(Object.keys(awarded).length?list(awarded):'inventário cheio')+'.'+(context.partial?' Lote reduzido por sucesso parcial.':'')+(Object.keys(deferred).length?' Excedente guardado: '+list(deferred)+'. Libere espaço e use /recolher-materiais em Fichas ou no Mercado.':'')+' Materiais negociáveis entre jogadores.\n';
 }

 return {commands,command,status,loot,materialPlan,claimMaterials,need,grade};
}
if(typeof module!=='undefined')module.exports={createProfessions};
