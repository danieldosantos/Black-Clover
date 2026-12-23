/* Classificação baseada nos recibos de vitórias, com apuração mensal e pagamentos idempotentes. */
function realmMonth(value){
 const date=new Date(value);if(!Number.isFinite(date.getTime()))return null;
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit'}).formatToParts(date).map(p=>[p.type,p.value]));
 return `${parts.year}-${parts.month}`;
}
function realmNextMonth(month){const [year,m]=month.split('-').map(Number);return `${m===12?year+1:year}-${String(m===12?1:m+1).padStart(2,'0')}`;}
const realmEmpty=()=>({stars:0,fame:0,merits:0,quests:0,dungeons:0});
const realmScore=r=>Math.round((r.stars*50+r.fame+r.merits*2)*1e6)/1e6;
function realmAccumulate(target,source,divisor,type){for(const k of ['stars','fame','merits'])target[k]+=Number(source[k]||0)/divisor;target[type]++;}
function realmRank(s,month=null){
 const squads=Object.fromEntries(Object.entries(s.squads||{}).map(([id,q])=>[id,{id,name:q.name,...realmEmpty(),members:{}}]));
 const players={};
 for(const [type,runs] of [['quests',s.quest_runs||{}],['dungeons',s.dungeons?.runs||{}]])for(const r of Object.values(runs)){
  if(!['completed','partial'].includes(r.status)||!r.awarded||r.rewards?.personal_awakening)continue;
  if(month&&realmMonth(r.completed_at||r.objective_state?.finished_at||r.finished_at||r.created_at||r.started_at)!==month)continue;
  for(const [sid,a] of Object.entries(r.awards||{})){
   const squad=squads[sid];if(!squad)continue;
   const eligible=[...new Set((r.squads?.[sid]?.members||(r.squad_id===sid?r.members:[])||[]).filter(uid=>r.eligible_members?.includes(uid)))];
   if(!eligible.length)continue;
   realmAccumulate(squad,a,1,type);
   for(const uid of eligible){
    const c=s.chars?.[uid];if(!c||c.medical?.status==='dead')continue;
    const member=squad.members[uid]||={uid,name:c.name,...realmEmpty()};
    const player=players[uid]||={uid,name:c.name,squad_id:c.squad||null,squad:s.squads?.[c.squad]?.name||'Sem esquadrão',...realmEmpty()};
    realmAccumulate(member,a,eligible.length,type);realmAccumulate(player,a,eligible.length,type);
   }
  }
 }
 for(const [uid,c] of Object.entries(s.chars||{}))if(squads[c.squad]&&c.medical?.status!=='dead')squads[c.squad].members[uid]||={uid,name:c.name,...realmEmpty()};
 if(!month)for(const [sid,q] of Object.entries(s.squads||{}))for(const k of ['stars','fame','merits'])squads[sid][k]=Number(q[k]||0);
 const playerCompare=(a,b)=>realmScore(b)-realmScore(a)||b.stars-a.stars||b.fame-a.fame||b.merits-a.merits||a.name.localeCompare(b.name,'pt-BR')||a.uid.localeCompare(b.uid);
 const ranking=Object.values(squads).sort((a,b)=>b.stars-a.stars||b.fame-a.fame||b.merits-a.merits||a.name.localeCompare(b.name,'pt-BR')).map((q,i)=>({...q,position:i+1,members:Object.values(q.members).sort(playerCompare).map(m=>({...m,score:realmScore(m)}))}));
 const individual=Object.values(players).filter(p=>realmScore(p)>0).sort(playerCompare).map((p,i)=>({...p,position:i+1,score:realmScore(p)}));
 return {month,squads:ranking,individual};
}
const realmBox=(box_id,chances,gold)=>({box_id,chances:{lendario:chances[0],raro:chances[1],incomum:chances[2],consumiveis:chances[3],ouro:chances[4]},gold,quantity:5});
const REALM_TEAM_PRIZES=[realmBox('B71',[5,15,30,35,15],3000),realmBox('B72',[3,12,25,40,20],2000),realmBox('B73',[1,9,20,45,25],1000)];
const REALM_PLAYER_PRIZES=[realmBox('B74',[10,20,25,30,15],5000),...Array.from({length:2},()=>realmBox('B75',[5,15,25,35,20],3000)),...Array.from({length:7},()=>realmBox('B76',[2,10,23,40,25],1500))];
const realmPrize=(kind,position)=>(kind==='esquadrao'?REALM_TEAM_PRIZES:REALM_PLAYER_PRIZES)[position-1];
function realmRankingView(s,now=Date.now()){
 const month=realmMonth(now),history=Object.values(s.realm_rankings?.history||{}).sort((a,b)=>b.month.localeCompare(a.month));
 return {current:realmRank(s,month),historical:realmRank(s),next_close:realmNextMonth(month)+'-01T00:00:00-03:00',team_prizes:REALM_TEAM_PRIZES,player_prizes:REALM_PLAYER_PRIZES,history:history.slice(0,24)};
}
function createRealmRanking(R,D,clock=()=>new Date(),random=Math.random){
 function initialize(s){const month=realmMonth(clock());return s.realm_rankings||=( {version:1,next_month:month,history:{}} );}
 function settle(s,month,cfg){
  const ranking=realmRank(s,month),receipts={};
  function prize(uid,kind,position,reward){const c=s.chars[uid];if(!c||c.medical?.status==='dead')return;const receipt=receipts[uid]||={uid,name:c.name,status:'pending',prizes:[]};receipt.prizes.push({kind,position,...reward});}
  for(const q of ranking.squads.filter(q=>realmScore(q)>0).slice(0,3))for(const m of q.members)if(s.chars[m.uid]?.squad===q.id&&realmScore(m)>0)prize(m.uid,'esquadrao',q.position,REALM_TEAM_PRIZES[q.position-1]);
  for(const p of ranking.individual.slice(0,10))prize(p.uid,'individual',p.position,REALM_PLAYER_PRIZES[p.position-1]);
  return {month,closed_at:clock().toISOString(),ranking,receipts};
 }
 function pay(s,row,receipt){
  const c=s.chars[receipt.uid];if(!c||c.medical?.status==='dead'){receipt.status='ineligible';return;}
  if(R.items.busy(s,receipt.uid)||R.medical.blocked(c))return;
  const inventory={...(c.inventory||{})},prizes=receipt.prizes.map(p=>({kind:p.kind,position:p.position,...realmPrize(p.kind,p.position)})),selection=[];
  for(const prize of prizes){
   const item=R.items.byId(prize.box_id);
   if(!item||(inventory[item.id]||0)>=99)return;
   inventory[item.id]=(inventory[item.id]||0)+1;selection.push(item);
  }
  c.inventory=inventory;receipt.prizes=prizes;
  for(const item of selection)R.items.journal(c,'ranking_reward',item,1,0,'ranking:'+row.month);
  receipt.status='paid';receipt.gold=0;receipt.xp=0;receipt.levels_gained=0;
  receipt.items=selection.map(i=>({id:i.id,name:i.name,rarity:i.rarity}));receipt.paid_at=clock().toISOString();
 }
 function open(s,u,args){
  const id=args.trim().toUpperCase(),c=s.chars[u],box=R.items.byId(id);
  const prize=[...REALM_TEAM_PRIZES,...REALM_PLAYER_PRIZES].find(p=>p.box_id===id);
  if(!prize||!box)throw new R.RuleError('Use /abrir-bau B71 a B76; /inventario mostra os baús que possui.');
  if(!(c.inventory?.[id]>0))throw new R.RuleError('Você não possui esse baú.');
  if(R.items.busy(s,u)||R.medical.blocked(c))throw new R.RuleError('Abra o baú quando estiver livre de combate, treino ou internação.');
  // A recompensa fica fixada se o inventário estiver cheio; a nova tentativa
  // entrega o mesmo resultado, sem novo sorteio.
  const pending=c.ranking_box_draws ||= {};
  if(!pending[id]){
   let roll=1+Math.floor(random()*100),category;
   for(const [name,weight] of Object.entries(prize.chances)){roll-=weight;if(roll<=0){category=name;break;}}
   if(category==='ouro')pending[id]={category,gold:prize.gold};
   else{
    const pool=D.ITEMS.filter(i=>category==='consumiveis'?['P01','P02'].includes(i.id):i.source==='dungeon'&&i.slot!=='consumable'&&i.rarity===category);
    if(!pool.length)throw new R.RuleError('Recompensa indisponível; baú preservado.');
    const item=pool[Math.floor(random()*pool.length)];
    pending[id]={category,item_id:item.id,quantity:category==='consumiveis'?prize.quantity:1};
   }
  }
  const reward=pending[id],item=reward.item_id&&R.items.byId(reward.item_id);
  if(item&&(c.inventory[item.id]||0)+reward.quantity>99)return 'O baú revelou '+item.name+' × '+reward.quantity+'. Libere espaço e repita /abrir-bau '+id+'; a recompensa está reservada.';
  c.inventory[id]--;R.items.journal(c,'ranking_box_open',box,-1,0,'ranking:'+id);
  if(item){c.inventory[item.id]=(c.inventory[item.id]||0)+reward.quantity;R.items.journal(c,'ranking_box_reward',item,reward.quantity,0,'ranking:'+id);}
  else{c.coins=(c.coins||0)+reward.gold;c.gold_received=(c.gold_received||0)+reward.gold;R.rewardReceipt(c,reward.gold,{kind:'realm_ranking_reward',source:'ranking',activity_id:'ranking:'+id});}
  delete pending[id];
  return '🎁 '+box.name+' aberto!\n'+(item?reward.quantity+' × '+item.name+' ('+item.id+') — '+reward.category:reward.gold+' ouros')+'.';
 }

 function tick(s,cfg){
  const month=realmMonth(clock()),store=initialize(s),notices=[];
  // At most one overdue period per tick. Subsequent ticks catch up in chronological order.
  if(store.next_month<month){const period=store.next_month;const row=store.history[period]||=settle(s,period,cfg);store.next_month=realmNextMonth(period);if(cfg.ANNOUNCEMENT_GROUP_JID){const teams=row.ranking.squads.filter(q=>realmScore(q)>0).slice(0,3).map(q=>`${q.position}. ${q.name}: ${q.stars} estrelas, ${q.fame} fama, ${q.merits} méritos.`);const individuals=row.ranking.individual.slice(0,10).map(p=>`${p.position}. ${p.name}: ${Number(p.score.toFixed(2))} pontos.`);notices.push({key:'realm-ranking:'+period,jid:cfg.ANNOUNCEMENT_GROUP_JID,agent:'admin',body:`🏆 Ranking do Reino — ${period}\nEsquadrões\n${teams.join('\n')||'Sem contribuições no período.'}\n\nCavaleiros Mágicos\n${individuals.join('\n')||'Sem contribuições no período.'}\nBaús de premiação mensais registrados no Dashboard Clover; entrega automática quando o personagem estiver disponível. Abra com /abrir-bau ID em Fichas ou Mercado.`});}}
  const attempted=new Set();for(const row of Object.values(store.history))for(const receipt of Object.values(row.receipts))if(receipt.status==='pending'&&!attempted.has(receipt.uid)){attempted.add(receipt.uid);pay(s,row,receipt);}
  return notices;
 }
 return {initialize,tick,open,view:s=>realmRankingView(s,clock())};
}
if(typeof module!=='undefined')module.exports={createRealmRanking,realmRank,realmRankingView,realmMonth,realmNextMonth,REALM_TEAM_PRIZES,REALM_PLAYER_PRIZES};
