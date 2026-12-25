/* Natal anual: cálculo puro pelo horário civil de São Paulo; recibos no estado transacional. */
function createHolidayRewards(clock=()=>new Date()){
 function period(at=clock()){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date(at)).map(x=>[x.type,x.value]));const year=Number(p.year),active=year>=2026&&p.month==='12'&&(p.day==='24'||p.day==='25'&&Number(p.hour)<18);return {id:'natal-'+year,year,active,multiplier:active?2:1,timezone:'America/Sao_Paulo',start:`24/12/${year} 00h`,end:`25/12/${year} 18h`};}
 function weekend(at=clock()){const date=new Date(at),p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'2-digit',hourCycle:'h23'}).formatToParts(date).map(x=>[x.type,x.value]));const active=p.weekday==='Fri'&&Number(p.hour)>=18||p.weekday==='Sat'||p.weekday==='Sun'&&Number(p.hour)<23;return {active,multiplier:active?2:1,timezone:'America/Sao_Paulo'};}
 // Paixão de Cristo é sempre sexta-feira e já está coberta pela regra semanal.
 const nationalDays=new Set(['01-01','04-21','05-01','09-07','10-12','11-02','11-15','11-20','12-25']);
 const trainingCalendar=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',weekday:'short',month:'2-digit',day:'2-digit'});
 function unlimitedTraining(at=clock()){
  const parts=Object.fromEntries(trainingCalendar.formatToParts(new Date(at)).map(({type,value})=>[type,value]));
  return ['Fri','Sat','Sun'].includes(parts.weekday)||nationalDays.has(parts.month+'-'+parts.day);
 }
 function activityXp(at=clock()){const natal=period(at),weekly=weekend(at);return {multiplier:Math.max(natal.multiplier,weekly.multiplier),weekend:weekly.active,christmas:natal.active,at:new Date(at).toISOString()};}
 function weekendInfo(){return '⚔️ Fim de semana de XP em dobro\nToda sexta-feira às 18h até domingo às 23h, horário de São Paulo.\nXP de missões, quests, eventos e masmorras ×2, conforme o horário da conclusão. Não exige inscrição. Não acumula com o Natal: o XP permanece ×2. Treinos, moedas, fama, méritos, itens e XP de profissão não recebem este bônus semanal. Estado: '+(weekend().active?'ATIVO':'fora do período')+'.';}
 const factor=at=>period(at).multiplier;
 function receipt(at=clock()){const p=period(at);return {event:p.active?p.id:null,multiplier:p.multiplier,at:new Date(at).toISOString()};}
 function info(){const p=period();return `🎄 Natal em Dobro — evento anual\nDe 24/12 às 00h até 25/12 às 18h, horário de São Paulo, a partir de 2026.\nEstado: ${p.active?'ATIVO — ganhos ×2':'fora do período de bônus'}.\nXP de missão e treino, fama, méritos pessoais/coletivos e moedas de recompensa/salário em dobro. Vale a conclusão/pagamento; treino usa seu término previsto.\nEstrelas, itens, custos, vendas e transferências não são multiplicados. Festivais continuam sujeitos ao saldo do Tesouro. Não exige inscrição. /evento natal consulta este evento.`;}
 function christmasTick(s,cfg){if(!cfg.ANNOUNCEMENT_GROUP_JID)return [];const p=period();if(p.year<2026)return [];const store=s.annual_reward_events ||= {};const row=store[p.id] ||= {year:p.year};if(p.active&&!row.opened_at){row.opened_at=new Date(clock()).toISOString();return [{key:p.id+':open',jid:cfg.ANNOUNCEMENT_GROUP_JID,agent:'admin',body:'🎄 Natal em Dobro começou!\nXP, fama, méritos e moedas de recompensa/salário ×2 até 25/12 às 18h (São Paulo). XP de treino usa o término previsto. Estrelas e itens mantêm os valores normais. /evento natal.\n\n🎁 Caixas de Natal: até 31/12 às 23h59, cada vitória em missão ou masmorra rende uma caixa, até cinco por dia, com prêmios de consumíveis a lendários. /caixas e /abrir-caixa em Fichas ou Aventuras; /evento natal explica tudo.'}];}if(!p.active&&row.opened_at&&!row.closed_at){row.closed_at=new Date(clock()).toISOString();return [{key:p.id+':closed',jid:cfg.ANNOUNCEMENT_GROUP_JID,agent:'admin',body:'🎄 Natal em Dobro encerrado.\nOs ganhos voltaram ao normal às 18h de 25/12 (São Paulo). Recompensas já registradas foram preservadas. O evento retorna em 24/12 do próximo ano.'}];}return [];}
 function newYear(at=clock()){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(at)).map(x=>[x.type,x.value]));const year=Number(p.year),startYear=p.month==='01'?year-1:year,active=startYear>=2026&&(p.month==='12'&&p.day==='31'||p.month==='01'&&p.day==='01');return {id:`ano-novo-${startYear}-${startYear+1}`,startYear,active,timezone:'America/Sao_Paulo',portalChance:active?80:45,tierChances:active?[50,35,15]:[89,10,1],lootChances:active?[40,70,100]:[20,35,60]};}
 function newYearInfo(){const p=newYear();return `✨ Virada dos Portais — evento anual\nDe 31/12 às 00h até 02/01 às 00h (todo o dia 1º), São Paulo, a partir de 2026/2027.\nEstado: ${p.active?'ATIVO':'programado'}.\nDurante o evento: abertura de portal 80% por tentativa; entre os portais abertos, níveis 1/2/3 em 50%/35%/15%. Tentativas às 10h, 14h, 16h e 20h.\nEquipamento extra por participante: 40%/70%/100%, conforme o nível 1/2/3. Sorteio congelado ao formar a masmorra; entrega somente após vitória e com elegibilidade. Raridades permanecem iguais.\nNão substitui masmorra ativa; nível 3 mantém NV71 e patente Grande Cavaleiro. Fora do evento: abertura 45%, níveis 89%/10%/1%, equipamento 20%/35%/60%. /evento ano-novo.`;}
 function newYearTick(s,cfg){if(!cfg.ANNOUNCEMENT_GROUP_JID)return [];const p=newYear();if(p.startYear<2026)return [];const store=s.annual_reward_events ||= {},row=store[p.id] ||= {start_year:p.startYear};if(p.active&&!row.opened_at){row.opened_at=new Date(clock()).toISOString();return [{key:p.id+':open',jid:cfg.ANNOUNCEMENT_GROUP_JID,agent:'admin',body:'✨ Virada dos Portais começou!\nAté 02/01 às 00h (São Paulo): abertura de portais 80%; níveis 1/2/3 em 50%/35%/15%. Equipamento extra nas masmorras: 40%/70%/100%, entregue após vitória. Horários e requisitos preservados. /evento ano-novo.'}];}if(!p.active&&row.opened_at&&!row.closed_at){row.closed_at=new Date(clock()).toISOString();return [{key:p.id+':closed',jid:cfg.ANNOUNCEMENT_GROUP_JID,agent:'admin',body:'✨ Virada dos Portais encerrada.\nAs chances normais retornaram às 00h de 02/01 (São Paulo). Planos e saques já sorteados permanecem preservados. O evento retorna em 31/12.'}];}return [];}
 // Caixas de Natal: ganhas de 24/12 00h até o fim de 31/12; abertas até o fim de 07/01.
 function boxes(at=clock()){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(at)).map(x=>[x.type,x.value]));
  const january=p.month==='01',year=january?Number(p.year)-1:Number(p.year),valid=year>=2026;
  const active=valid&&p.month==='12'&&Number(p.day)>=24,grace=valid&&january&&Number(p.day)<=7;
  return {id:'caixas-natal-'+year,year,day:`${p.year}-${p.month}-${p.day}`,active,openable:active||grace};
 }
 function boxesTick(s,cfg){
  if(!cfg.ANNOUNCEMENT_GROUP_JID)return [];
  const p=boxes();if(!p.openable)return [];
  const store=s.annual_reward_events ||= {},row=store[p.id] ||= {year:p.year},out=[];
  // O início já é anunciado junto com o Natal em Dobro.
  if(p.active&&!row.opened_at)row.opened_at=new Date(clock()).toISOString();
  if(!p.active&&row.opened_at&&!row.closed_at){
   row.closed_at=new Date(clock()).toISOString();
   out.push({key:p.id+':close',jid:cfg.ANNOUNCEMENT_GROUP_JID,agent:'admin',body:'🎁 As Caixas de Natal deixaram de ser entregues.\nAs que você já ganhou podem ser abertas até 07/01 às 23h59 com /abrir-caixa.'});
  }
  return out;
 }
 const tick=(s,cfg)=>[...christmasTick(s,cfg),...boxesTick(s,cfg),...newYearTick(s,cfg)];
 return {boxes,period,factor,receipt,info,newYear,newYearInfo,weekend,unlimitedTraining,activityXp,weekendInfo,tick};
}

/* Caixas de Natal: ganho por vitória registrada, sorteio na abertura. Chances em décimos de 1%. */
const CHRISTMAS_BOXES={
 facil:{name:'Caixa de Natal Simples',chances:{consumivel:600,comum:250,incomum:120,raro:30}},
 missao:{name:'Caixa de Natal Rara',chances:{consumivel:450,comum:220,incomum:200,raro:100,epico:25,lendario:5}},
 masmorra:{name:'Caixa de Natal da Masmorra',chances:{consumivel:300,comum:200,incomum:250,raro:180,epico:50,lendario:20}}
};
const CHRISTMAS_BOX_DAILY_LIMIT=5;
function createChristmasBoxes(R,D,clock=()=>new Date(),random=Math.random){
 const fail=text=>{throw new R.RuleError(text);};
 const labels={consumivel:'Consumível',comum:'Comum',incomum:'Incomum',raro:'Raro',epico:'Épico',lendario:'LENDÁRIO'};
 const percent=n=>String(n/10).replace('.',',')+'%';
 function pending(c){const p=R.holidayRewards.boxes(),b=c?.christmas_boxes;return p.openable&&b?.event===p.id?b.pending:[];}
 function grant(s,members,run,kind){
  const p=R.holidayRewards.boxes();if(!p.active)return '';
  const lines=[];
  for(const u of members){
   const c=s.chars[u];if(!c)continue;
   if(c.christmas_boxes?.event!==p.id)c.christmas_boxes={event:p.id,sequence:0,pending:[],opened:[],runs:[],day:p.day,today:0};
   const b=c.christmas_boxes;if(b.runs.includes(run))continue;
   if(b.day!==p.day){b.day=p.day;b.today=0;}
   if(b.today>=CHRISTMAS_BOX_DAILY_LIMIT){lines.push(`🎁 ${c.name}: limite de ${CHRISTMAS_BOX_DAILY_LIMIT} caixas de hoje já atingido.`);continue;}
   b.runs.push(run);b.today++;b.sequence++;
   b.pending.push({id:'CX'+b.sequence,kind,run,won_at:new Date(clock()).toISOString()});
   lines.push(`🎁 ${c.name} ganhou 1 ${CHRISTMAS_BOXES[kind].name} (${b.today}/${CHRISTMAS_BOX_DAILY_LIMIT} hoje). /abrir-caixa`);
  }
  return lines.length?'\n'+lines.join('\n'):'';
 }
 // Primeiro o que o personagem já pode usar; itens reservados e baús do ranking nunca entram.
 function pool(c,category){
  const all=D.ITEMS.filter(i=>!['reserved','ranking'].includes(i.source)&&(c.inventory?.[i.id]||0)<99&&(category==='consumivel'?i.slot==='consumable'&&['comum','incomum'].includes(i.rarity):i.rarity===category&&!(i.slot==='consumable'&&['comum','incomum'].includes(category))));
  const usable=all.filter(i=>i.level<=c.level);return usable.length?usable:all;
 }
 function openOne(c){
  const b=c.christmas_boxes,box=b.pending[0];
  let roll=1+Math.floor(random()*1000),category;
  for(const [name,weight] of Object.entries(CHRISTMAS_BOXES[box.kind].chances)){roll-=weight;if(roll<=0){category=name;break;}}
  const options=pool(c,category);if(!options.length)fail('Seu inventário está cheio para este prêmio. Libere espaço; a caixa continua guardada.');
  const item=options[Math.floor(random()*options.length)];
  b.pending.shift();c.inventory ||= {};c.inventory[item.id]=(c.inventory[item.id]||0)+1;
  R.items.journal(c,'christmas_box',item,1,0,box.run);
  b.opened.push({id:box.id,kind:box.kind,item_id:item.id,category,at:new Date(clock()).toISOString()});
  return `${category==='lendario'?'🌟':category==='epico'?'💜':'🎁'} ${labels[category]}: ${item.id} — ${item.name}${item.level>c.level?` (exige NV${item.level})`:''}`;
 }
 function chances(){return Object.values(CHRISTMAS_BOXES).map(b=>`*${b.name}*: `+Object.entries(b.chances).map(([k,v])=>labels[k].toLowerCase()+' '+percent(v)).join(', ')+'.').join('\n');}
 function info(){
  const p=R.holidayRewards.boxes();
  return `🎁 Caixas de Natal — evento anual\nDe 24/12 às 00h até 31/12 às 23h59, horário de São Paulo.\nEstado: ${p.active?'ATIVO':p.openable?'encerrado; abertura até 07/01':'fora do período'}.\nCada vitória em missão ou masmorra rende uma caixa a quem ficou até o fim, até ${CHRISTMAS_BOX_DAILY_LIMIT} por dia. Quem foge não ganha; vitória parcial não conta.\nMissão até NV14: simples. Missão NV15+: rara. Masmorra: da masmorra.\n${chances()}\nAbra até 07/01 às 23h59. Comandos em Fichas ou Aventuras: /caixas, /abrir-caixa e /abrir-caixa todas.`;
 }
 function command(s,u,g,text,cfg){
  const [cmd,arg='',...rest]=text.trim().toLowerCase().split(/\s+/);
  if(![cfg.SHEETS_GROUP_JID,cfg.ADVENTURE_GROUP_JID].includes(g))fail('Use /caixas e /abrir-caixa em Fichas ou Aventuras.');
  const c=s.chars[u];if(!c)fail('Crie sua ficha.');
  const p=R.holidayRewards.boxes(),mine=pending(c);
  if(cmd==='/caixas'){
   if(!p.openable)return info();
   const count=Object.entries(CHRISTMAS_BOXES).map(([k,b])=>[b.name,mine.filter(x=>x.kind===k).length]).filter(x=>x[1]);
   const b=c.christmas_boxes?.event===p.id?c.christmas_boxes:null,last=(b?.opened||[]).slice(-5).map(x=>`${x.item_id} — ${R.items.byId(x.item_id)?.name}`);
   return `🎁 Caixas de ${c.name}\n${count.length?count.map(([n,q])=>q+' × '+n).join('\n')+'\n/abrir-caixa abre uma; /abrir-caixa todas abre até dez.':'Nenhuma caixa guardada.'}${p.active?`\nGanhas hoje: ${b?.day===p.day?b.today:0}/${CHRISTMAS_BOX_DAILY_LIMIT}.`:''}${last.length?'\nÚltimos prêmios: '+last.join('; ')+'.':''}\nChances e prazos: /evento natal`;
  }
  if(cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');
  if(rest.length||!['','todas'].includes(arg))fail('Use /abrir-caixa ou /abrir-caixa todas.');
  if(!mine.length)fail('Você não tem Caixa de Natal para abrir.'+(p.active?' Vença uma missão ou masmorra até 31/12.':''));
  if(R.items.busy(s,u)||R.medical.blocked(c))fail('Abra a caixa quando estiver livre de combate, inscrição, treino ou internação.');
  const total=arg==='todas'?Math.min(10,mine.length):1,lines=[];
  for(let i=0;i<total;i++)lines.push(openOne(c));
  const left=c.christmas_boxes.pending.length;
  return `*${c.name} abriu ${total} Caixa${total>1?'s':''} de Natal*\n${lines.join('\n')}\n${left?`Restam ${left}. /abrir-caixa`:'Nenhuma caixa restante.'}\n/inventario mostra seus itens.`;
 }
 return {commands:['/caixas','/abrir-caixa'],grant,command,info,pending,pool};
}
if(typeof module!=='undefined')module.exports={createHolidayRewards,createChristmasBoxes,CHRISTMAS_BOXES};
