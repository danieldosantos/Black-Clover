/* Catálogo validado. Adapta apenas encontros novos; estatísticas congeladas na abertura. */
function createBestiary(R,D,random=Math.random,clock=()=>new Date()){
 const tactics=(typeof createCreatureTactics==='function'?createCreatureTactics:require('./creature-tactics').createCreatureTactics)(R,D);
 const norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 function biome(text){const t=norm(text);return /floresta|bosque|selva/.test(t)?'floresta':/montanha|desfiladeiro|rocha/.test(t)?'montanha':/pantano|lama/.test(t)?'pantano':/rio|mar|lago|agua/.test(t)?'agua':/caverna|mina|subterr/.test(t)?'caverna':/vila|estrada|campo|colheita/.test(t)?'rural':'ruinas';}
 // Prefer new faces within the encounter, then profiles least recently encountered.
 function pick(candidates,selected,recent){
  if(!candidates.length)return null;
  const used=id=>selected.filter(x=>x===id).length;
  const minUse=Math.min(...candidates.map(b=>used(b.id)));
  const unused=candidates.filter(b=>used(b.id)===minUse);
  const fresh=unused.filter(b=>!recent.includes(b.id));
  let choices=fresh.length?fresh:unused;
  if(!fresh.length&&choices.length>1){
   const oldest=Math.min(...choices.map(b=>recent.lastIndexOf(b.id)));
   choices=choices.filter(b=>recent.lastIndexOf(b.id)===oldest);
  }
  return choices[Math.floor(random()*choices.length)];
 }
 function eligibleProfiles(chars,ctx={}){
  const minimum=Math.min(...chars.map(c=>c.level));
  return D.BESTIARY.filter(b=>minimum>=b.min_level&&minimum<=b.max_level&&(!b.festival_only||ctx.training===true)&&(!b.quest_only||ctx.creature_ids?.includes(b.id)||[ctx.refinement_encounter?.leader,ctx.refinement_encounter?.support].includes(b.id))&&(!b.dungeon_boss_only||ctx.creature_ids?.includes(b.id)||(ctx.source==='dungeon'&&ctx.tier===3))&&(!ctx.creature_ids||ctx.creature_ids.includes(b.id))&&(!ctx.enemy_categories?.length||ctx.enemy_categories.includes(b.category)));
 }
 function threatClass(n){
  if(n.boss||n.special_dungeon_boss)return 'boss';
  if(n.bestiary_snapshot?.role==='elite'||['demonio_intermediario','demonio_superior','demonio_supremo'].includes(n.bestiary_snapshot?.category))return 'elite';
  return 'common';
 }
 function pressureBand(e,n,prepared=false){const scale=e.party_scale?.damage||1;return (prepared?[.40,.55]:({common:[.15,.20],elite:[.20,.30],boss:[.25,.40]})[threatClass(n)]).map(x=>Math.min(x*scale,Math.max(x,prepared?.75:.50)));}
 function accuracyBonus(e,n){return e.enemy_pressure_version===1?({common:0,elite:1,boss:2})[threatClass(n)]:0;}
 function preparationThreshold(e,n){return e.enemy_pressure_version===1?Math.max(1,Math.ceil(n.max_hp*(threatClass(n)==='common'?.15:.20))):1;}
 function pressureRaw(e,n,c,raw,{prepared=false,pierce=0,scale=1}={}){
  if(R.combat5e.on)return raw>0&&prepared?Math.floor(raw*R.combat5e.PREPARADO):raw;
  if(e.enemy_pressure_version!==1||raw<=0)return raw;
  const [minimum,maximum]=pressureBand(e,n,prepared),armor=R.items.stat(c,'V')*R.combat5e.armor*(1-pierce),factor=prepared?1:Math.min(1,Math.max(0,scale));
  const low=Math.floor(c.max_hp*minimum*factor),high=Math.floor(c.max_hp*maximum*factor);
  return Math.floor(armor+Math.min(high,Math.max(low,raw-armor)));
 }
 function capEnemyHit(e,n,c,hit){
  if(R.combat5e.on||e.enemy_pressure_version!==1)return hit;
  const [,maximum]=pressureBand(e,n,!!hit.enemy_prepared),armor=R.items.stat(c,'V')*R.combat5e.armor*(1-(hit.specialization_pierce||0));
  R.criticalState(hit.roll);const critical=hit.roll?.critical_version===1&&hit.roll?.critical_hit;
  const cap=Math.floor(armor+c.max_hp*(maximum+(critical?.10:0)));
  hit.raw=Math.min(hit.raw,critical?Math.floor(cap/1.5):cap);return hit;
 }
 function barrierOpportunity(e,n,u){
  const category=n.bestiary_snapshot?.category||'',intelligent=category==='humano'||category.startsWith('demonio_')||n.bestiary_snapshot?.communication?.understands_speech;
  if(e.enemy_pressure_version!==1||!intelligent||n.barrier_counter_used?.[u])return false;
  const target='p:'+u,room=e.dungeon_room||0,current=new Set(e.order?.filter(t=>t.startsWith('e:'))||e.enemies.map(x=>'e:'+x.id));
  for(const foe of e.enemies)if(foe.summoned_by&&current.has('e:'+foe.summoned_by))current.add('e:'+foe.id);
  return (e.attack_log||[]).some(r=>r.target_token===target&&current.has(r.actor_token)&&r.round>=e.round-3&&r.reaction_choice==='barreira'&&r.success&&r.damage===0&&(r.pressure_room??room)===room);
 }
 function barrierCounter(e,n,hit){
  if(!hit.roll?.success||!barrierOpportunity(e,n,hit.target))return '';
  (n.barrier_counter_used ||= {})[hit.target]=true;hit.barrier_pierce=.25;
  return `${n.name} adapta o golpe à barreira observada: este impacto ignora 25% da absorção da barreira. Esquiva, Vigor e demais proteções continuam disponíveis.`;
 }
 function apply(e,chars,ctx){if(!ctx?.enabled||e.hit_system!=='defense-d20-v1')return e;const minimum=Math.min(...chars.map(c=>c.level)),habitat=ctx.biome||biome(ctx.title||e.setting),eligible=eligibleProfiles(chars,ctx),local=eligible.filter(b=>b.habitats.includes(habitat)||b.habitats.includes('qualquer'));if(!eligible.length)throw new R.RuleError('Sem criatura do tipo exigido pela missão na faixa da formação. Nenhum oponente de outra categoria será substituído.');const pool=local.length?local:eligible;
 const selected=[],recent=ctx.recent_enemy_ids||[];if(ctx.extra_enemy)e.enemies.push({...JSON.parse(JSON.stringify(e.enemies[0])),id:e.enemies.length+1});
 for(const n of e.enemies){const choices=n!==e.enemies[0]&&pool.some(b=>b.dungeon_boss_only)&&!ctx.creature_ids?pool.filter(b=>!b.dungeon_boss_only):pool;const candidates=choices.length?choices:eligible.filter(b=>!b.dungeon_boss_only);const raid=ctx.refinement_encounter,b=raid?eligible.find(b=>b.id===(n===e.enemies[0]?raid.leader:raid.support||raid.leader)):pick(candidates,selected,recent);if(!b)throw new R.RuleError('Perfil da expedição indisponível nesta faixa.');selected.push(b.id);if(raid?.boss&&n===e.enemies[0])n.boss=true;Object.assign(n,{bestiary_id:b.id,bestiary_snapshot:JSON.parse(JSON.stringify(b)),name:b.name+' '+n.id,nonmagical:!b.magical,attack_kind:b.attack,ability:b.skill,spirit_demonic:b.demonic});if(!b.magical){n.mana=0;n.stats.P=n.stats.I=n.stats.M=0;}}
 if(['quest','dungeon'].includes(ctx.source)&&!ctx.training){e.enemy_pressure_version=1;e.plan.pressure=e.difficulty==='dificil'?.20:.15;}
 // Recalcula o orçamento de HP pelas defesas reais, sem multiplicar recompensas por criatura.
 const budget=chars.reduce((sum,c)=>{const a=R.defenses(c);return sum+Math.max(...['physical','magic'].map(kind=>R.items.damage(c,kind,kind==='physical'?R.physical(c):R.magic(c))*e.enemies.reduce((v,n)=>v+R.hitChance(a[kind+'_attack'],R.defenses(n)[kind+'_defense']),0)/e.enemies.length));},0),total=Math.ceil(budget*e.plan.target_rounds);
 for(const n of e.enemies){n.hp=n.max_hp=Math.max(1,Math.ceil(total/e.enemies.length));const a=R.defenses(n),chance=chars.reduce((sum,c)=>sum+R.hitChance(a[n.attack_kind+'_attack'],R.defenses(c)[n.attack_kind+'_defense']),0)/chars.length,armor=[...chars].sort((a,b)=>R.items.stat(a,'V')-R.items.stat(b,'V'))[Math.floor(chars.length/2)];const armorValue=R.items.stat(armor,'V')*R.combat5e.armor;n.damage=Math.ceil(chars.reduce((sum,c)=>sum+c.hp,0)*e.plan.pressure/e.enemies.length/chance)+armorValue;}
 if(R.combat5e.on){const classes=e.enemies.map(threatClass),ameaca=classes.includes('common')?'common':classes.includes('elite')?'elite':'boss';if(['quest','dungeon','festival','adventure'].includes(ctx.source)&&!ctx.training&&!ctx.awakening)e.desafio_version=1;for(const n of e.enemies){const f=R.combat5e.ficha(n.bestiary_snapshot,n.level,threatClass(n),e.difficulty),x=R.combat5e.ajuste(ctx,chars,e.difficulty,ameaca);n.ficha_5e=f;n.level=f.nivel;n.stats={...f.stats};n.hp=n.max_hp=Math.ceil(f.hp*x.hp);n.damage=Math.ceil(f.dano*x.dano);}e.combate_5e=1;}
 e.bestiary_version=1;e.plan.bestiary={version:1,source:ctx.source||'adventure',biome:habitat,minimum_party_level:minimum,enemy_categories:ctx.enemy_categories?[...ctx.enemy_categories]:null,selection:'sorteio por faixa, categoria e habitat; prefere perfis diferentes dos recentes; orçamento preservado',expected_party_dpr:budget,base_total_hp:e.enemies.reduce((s,n)=>s+n.hp,0),enemy_ids:e.enemies.map(n=>n.bestiary_id),reward_policy:'Recompensa da atividade, sem XP/ouro extra por abate',warning:'Estimativa, não garantia. Golpes preparados permitem reação; variação de nível exige cautela.'};tactics.attach(e,ctx);for(const n of e.enemies)if(n.tactic)n.ability='basic';return e;}
 function formation(p){const rows=Object.values(p);if(!rows.length)return 'Nenhum jogador confirmado. /risco consulta a formação, sem gerar inimigos.';const low=Math.min(...rows.map(c=>c.level)),high=Math.max(...rows.map(c=>c.level)),mixed=high-low>=10&&high>=low*2;return `Formação NV${low}–${high}: `+(mixed?'⚠ Níveis muito diferentes. A vitória do grupo não protege os mais fracos; prefira companheiros de faixa próxima, preparo e suporte.':'Sem grande diferença de nível pelo critério da formação.')+'\nSem inimigos definidos, este aviso compara apenas níveis; não estima chance de vitória. Após preparar o encontro, /risco mostra o diagnóstico individual.';}
 function assess(e,p){if(!R.usesDice(e)||e.phase!=='combat'||!e.enemies?.length)return;const rows=Object.entries(p).map(([uid,c])=>{const hits=e.enemies.filter(n=>n.hp>0).map(n=>{const kind=n.attack_kind==='magic'&&n.mana>100?'magic':'physical',raw=Math.max(0,pressureRaw(e,n,c,n.damage)-(R.items.stat(c,'V')||0)*R.combat5e.armor),heavy=['charge','surge'].includes(n.ability)||n.boss?Math.max(0,pressureRaw(e,n,c,Math.floor(n.damage*1.5),{prepared:true})-(R.items.stat(c,'V')||0)*R.combat5e.armor):raw,chance=R.hitChance(R.defenses(n)[kind+'_attack']+accuracyBonus(e,n),R.defenses(c)[kind+'_defense']);return {enemy:n.id,kind,damage:raw,prepared_damage:heavy,hit_chance:chance};});const hp=Math.max(1,c.hp),peak=Math.max(0,...hits.map(h=>h.prepared_damage)),round=hits.reduce((a,h)=>a+h.damage*h.hit_chance,0),ratio=round/hp,severity=peak>=hp||ratio>=.75?'alto':peak>=hp*.5||ratio>=.4?'elevado':'moderado';return {uid,name:c.name,level:c.level,hp:c.hp,max_hp:c.max_hp,mana:c.mana,severity,one_hit_knockout:peak>=hp,peak_damage:peak,expected_focused_round:Math.ceil(round),focused_hp_ratio:Number(ratio.toFixed(3)),enemies:hits};});const levels=rows.map(r=>r.level);e.plan.risk={version:1,created_at:new Date(clock()).toISOString(),minimum_level:Math.min(...levels),maximum_level:Math.max(...levels),heterogeneous:Math.max(...levels)-Math.min(...levels)>=10&&Math.max(...levels)>=2*Math.min(...levels),assumptions:'Fotografia antes da iniciativa. Cada inimigo ataca o mesmo personagem uma vez, sem cura, esquiva, barreira ou proteção temporária; Vigor e defesa da ficha aplicados. Golpe preparado é um pico separado, não ataque extra. Não é probabilidade de vitória ou internação.',participants:rows};}
 function riskText(e){const r=e.plan?.risk;if(!r)return '';return '⚠ Risco individual no início (estimativa, não garantia)'+(r.heterogeneous?' — formação com níveis muito diferentes':'')+'\n'+r.participants.map(p=>`${p.name} NV${p.level}: risco ${p.severity}; pico após Vigor ${p.peak_damage} / HP inicial ${p.hp}${p.one_hit_knockout?'; um golpe pode derrubar':''}; pressão se todos focarem: ${p.expected_focused_round} HP/rodada.`).join('\n')+'\nSem proteções temporárias ou reações nesta estimativa. Prepare equipamento, defesa e suporte; prefira níveis próximos. /risco consulta o diagnóstico congelado.';}
 function expected(e,n,c,u,kind,scale=1,prepared=scale>=1.5){
  const attack=R.defenses(n)[kind+'_attack']+accuracyBonus(e,n),defense=R.defenses(c)[kind+'_defense']+Math.min(e.item_cover?.[u]||0,2-R.items.bonuses(c)[kind+'_defense']),ward=e.wards?.[u]?.amount||0;
  const base=pressureRaw(e,n,c,Math.floor(n.damage*scale),{prepared,scale});const residual=Math.max(0,base-R.items.stat(c,'V')*R.combat5e.armor-ward);const raw=e.defended?.includes(u)?Math.floor(residual/2):residual;
  const speed=n.stats[kind==='magic'?'I':'D']||0,barrier=e.enemy_pressure_version===1&&R.reactionAvailable(e,'p:'+u)&&c.mana>=100&&R.items.stat(c,'I')>=Math.max(0,speed-1);
  const afterBarrier=barrier?Math.max(0,residual-R.barrierLimit(e,residual,Math.floor((100+100*R.items.stat(c,'P'))*(barrierOpportunity(e,n,u)?.75:1)))):residual;const expectedDamage=e.defended?.includes(u)?Math.floor(afterBarrier/2):afterBarrier;
  const chance=R.hitChance(attack,defense);return {raw,chance,damage:chance*Math.min(c.hp,expectedDamage)};
 }
 // Recent, observable actions guide the enemy; earlier rooms do not share threat.
 function observe(e,u,n){
  const token='p:'+u,foe='e:'+n.id,room=e.dungeon_room||0;
  const currentEnemies=new Set(e.order?.filter(t=>t.startsWith('e:'))||e.enemies.map(x=>'e:'+x.id));
  const blows=(e.attack_log||[]).filter(r=>r.actor_token===token&&currentEnemies.has(r.target_token)&&r.round>=e.round-2);
  const damage=blows.reduce((sum,r)=>sum+(r.damage||0)/(1+e.round-r.round),0);
  const retaliation=blows.filter(r=>r.target_token===foe).reduce((sum,r)=>sum+(r.damage||0)/(1+e.round-r.round),0);
  const control=blows.some(r=>r.control_save?.success===false)||(e.specialization_effects||[]).some(x=>x.source===token&&x.target.startsWith('e:')&&x.until>=e.round&&x.charges>0)||e.enemies.some(x=>x.hp>0&&R.battleConditions.list(e,'e:'+x.id).some(c=>c.source===token));
  const support=e.bestiary_support?.[u],help=support?.room===room&&support.round>=e.round-2?1:0;
  const preparing=Object.values(e.combination_requests||{}).some(r=>r.status==='pending'&&r.leader===u&&r.expires_round>=e.round);
  const taunt=n.target_provocations?.[u],provoked=taunt?.room===room&&taunt.round>=e.round-1;
  const unit=Math.max(100,n.damage||0);
  return {damage:Math.min(1.5,damage/unit),retaliation:Math.min(1.5,retaliation/unit),control:Number(control),support:help,preparing:Number(preparing),provoked:Number(provoked)};
 }
 function markTurn(e,u){if(e.bestiary_version!==1)return;const turns=e.bestiary_player_turns ||= {},room=e.dungeon_room||0;if(turns[u]?.round!==e.round||turns[u]?.room!==room)turns[u]={room,round:e.round,roll:e.roll_sequence||0};}
 function noteSupport(e,u){if(e.bestiary_version===1&&!e.arena_version)(e.bestiary_support ||= {})[u]={room:e.dungeon_room||0,round:e.round};}
 function provoke(e,p,u,text){
  if(e.bestiary_version!==1||e.phase!=='combat'||!R.active(e,p,u)||!R.enemyVoices)return false;
  const normalized=norm(text).replace(/[^a-z0-9]+/g,' ');
  if(!/\b(provoco|desafio|covarde|verme|fraco|medroso|venha me enfrentar|lute comigo|ataque me|venha contra mim)\b/.test(normalized))return false;
  const n=R.enemyVoices.match(e,u,text),speech=n&&(n.communication||n.bestiary_snapshot?.communication);
  if(!n||!(speech?.understands_speech||R.enemyVoices.canSpeak(n))||Math.abs(e.positions['p:'+u]-e.positions['e:'+n.id])>20)return false;
  (n.target_provocations ||= {})[u]={room:e.dungeon_room||0,round:e.round};return true;
 }
 function pressure(e,n,u){
  const token='p:'+u,room=e.dungeon_room||0,last=e.bestiary_player_turns?.[u];
  const currentEnemies=new Set(e.order?.filter(t=>t.startsWith('e:'))||e.enemies.map(x=>'e:'+x.id));
  for(const x of e.enemies)if(x.summoned_by&&currentEnemies.has('e:'+x.summoned_by))currentEnemies.add('e:'+x.id);
  const attacks=(e.attack_log||[]).filter(r=>r.target_token===token&&r.actor_token?.startsWith('e:')&&currentEnemies.has(r.actor_token)&&(r.round===e.round||r.round===e.round-1&&last?.room===room&&r.id>last.roll));
  const pending=e.enemies.filter(x=>x.id!==n.id&&x.hp>0&&(x.prepared?.target===u||x.tactical_preparation?.target===u&&['hunter','boss','controller'].includes(x.tactical_preparation.kind)));
  const control=(e.tactical_log||[]).filter(x=>x.round===e.round&&(x.room||0)===room&&x.target_token===token&&x.choice==='hostile-control');
  return attacks.length+pending.length+control.length;
 }
 function preference(e,p,n,u,kind,hit,distance,reachable){
  const c=p[u],profile=n.bestiary_snapshot||{},role=profile.role,category=profile.category||'',memory=observe(e,u,n),load=pressure(e,n,u);
  const isolation=Math.min(10,...Object.keys(p).filter(v=>v!==u&&R.active(e,p,v)).map(v=>Math.abs(e.positions['p:'+u]-e.positions['p:'+v])));
  const savage=['animal','besta_magica'].includes(category),hunter=role==='hunter',intelligent=!savage&&category!=='construto'&&(category!=='planta'||!!profile.communication?.understands_speech),elite=role==='elite'||category==='demonio_superior'||category==='demonio_supremo';
  const damageWeight=savage ? 0.65 : elite ? 1.15 : 0.85;
  const retaliationWeight=savage ? 0.85 : 0.35;
  const threat=damageWeight*memory.damage+retaliationWeight*memory.retaliation
   +(intelligent ? 0.5 : 0.15)*memory.control+(intelligent ? 0.55 : 0.1)*memory.support
   +(intelligent ? 0.7 : 0.15)*memory.preparing+(savage ? 0.2 : elite ? 0.3 : 0.45)*memory.provoked;
  const base=reachable?hit.damage/Math.max(1,n.damage)+(hit.raw>=c.hp?hit.chance*.18:0):-1-distance/100;
  const landed=(e.attack_log||[]).filter(r=>r.actor_token==='e:'+n.id&&r.target_token==='p:'+u&&r.kind===kind&&r.success&&r.id!==e.pending?.roll?.id&&r.round>=e.round-2).slice(-2);
  const ineffective=landed.length===2&&landed.every(r=>r.damage<Math.max(1,n.damage*0.15));
  const score=base+threat+(hunter ? isolation*0.035 : 0)+(savage ? Math.max(0,10-distance)*0.025 : 0)+(role==='caster'&&kind==='magic' ? 0.04 : 0)-load*0.72-(ineffective ? 0.25 : 0);
  const vulnerable=c.hp<=c.max_hp*.65||hit.raw>=c.hp*.55;
  return {score,load,reachable,threat,vulnerable,raw:hit.raw,expected_damage:Math.round(hit.damage),reason:!reachable?'aproximar até alcançar o alvo':memory.preparing&&intelligent?'interromper preparação observada':memory.retaliation>.25&&savage?'reagir ao atacante que o feriu':memory.damage>.5||memory.support||memory.control?'avaliar ameaça demonstrada em combate':hunter&&isolation>3?'explorar isolamento do alvo':'comparar alcance, defesa e pressão da rodada'};
 }
 function prioritize(candidates){
  const reachable=candidates.filter(c=>c.reachable);
  if(!reachable.length)return [...candidates].sort((a,b)=>b.score-a.score);
  const minimum=Math.min(...reachable.map(c=>c.load));
  // Keep coordinated pressure, but avoid piling attacks onto a vulnerable target
  // while another participant can be reached. A durable high-threat target may draw extra attention.
  const pool=reachable.filter(c=>c.load===minimum||!c.vulnerable&&c.threat>=1&&c.load===minimum+1);
  const byScore=(a,b)=>b.score-a.score;
  return [...pool.sort(byScore),...reachable.filter(c=>!pool.includes(c)).sort(byScore)];
 }
 function rankTargets(e,p,n,targets,options={}){
  if(!p)return targets;
  const kind=options.kind||(n.attack_kind==='magic'&&n.mana>100?'magic':'physical'),pos=e.positions['e:'+n.id];
  const rows=targets.map(u=>{const distance=Math.abs(pos-e.positions['p:'+u]),hit=expected(e,n,p[u],u,kind,options.scale||1,options.prepared??((options.scale||1)>=1.5));return {target:u,...preference(e,p,n,u,kind,hit,distance,true)};});
  return prioritize(rows).map(c=>c.target);
 }
 function decide(e,p,n,targets,options={}){const start=e.positions['e:'+n.id],stride=options.rooted?0:R.battleConditions.stride(e,p,'e:'+n.id,Math.max(0,6+2*n.stats.D+R.conditions.stride(e,'e:'+n.id)+R.tactics.stride(e,'e:'+n.id))),candidates=[];
 for(const u of targets){if(options.forced?.target&&options.forced.target!==u)continue;const c=p[u],dest=e.positions['p:'+u],kinds=options.forced?.kind?[options.forced.kind]:n.attack_kind==='magic'&&n.mana>100?['magic','physical']:['physical'];
 for(const kind of kinds){if(kind==='magic'&&(n.nonmagical||n.mana<=100))continue;const reach=kind==='magic'?R.tactics.reach(e,'e:'+n.id,20):2,d=Math.abs(start-dest);let position=start;if(!options.forced?.scale){if(kind==='physical'||d>reach){const distance=Math.min(stride,Math.max(0,d-(kind==='magic'?Math.max(2,reach-4):2)));position+=dest>start?distance:-distance;}else if(d<6){position+=(start>=dest?1:-1)*Math.min(stride,6-d);}}
 position=R.mapPosition(e,position);if(e.connected_zones&&tactics.enabled(e)){while(position!==start&&tactics.movement(e,start,position,false)>stride)position-=Math.sign(position-start)*Math.min(1,Math.abs(position-start));}const distance=Math.abs(position-dest),can=distance<=reach,hit=expected(e,n,c,u,kind,options.forced?.scale||1);
 const value=preference(e,p,n,u,kind,hit,distance,can);candidates.push({target:u,kind,position,...value});
 }}const chosen=prioritize(candidates)[0];
  if(chosen?.reachable&&candidates.some(c=>c.reachable&&c.vulnerable&&c.load>chosen.load))chosen.reason='distribuir ataques; '+chosen.reason;
  return chosen;}
 function record(e,n,choice){n.last_tactic={round:e.round,...choice};const row={round:e.round,room:e.dungeon_room||0,actor_token:'e:'+n.id,target_token:choice.target?'p:'+choice.target:null,choice:choice.action||choice.kind,reason:choice.reason};(e.tactical_log ||= []).push(row);if(e.tactical_log.length>100)e.tactical_log.shift();}
 function target(e,p,n,targets){const pos=e.positions['e:'+n.id],reachable=targets.filter(u=>Math.abs(e.positions['p:'+u]-pos)<=(n.attack_kind==='magic'?20:8+2*n.stats.D));const pool=reachable.length?reachable:targets;if(n.bestiary_snapshot?.role==='hunter'){const score=u=>Math.min(...targets.filter(v=>v!==u).map(v=>Math.abs(e.positions['p:'+u]-e.positions['p:'+v])),100);const max=Math.max(...pool.map(score));return pool.find(u=>score(u)===max);}return pool.reduce((a,b)=>Math.abs(e.positions['p:'+a]-pos)<=Math.abs(e.positions['p:'+b]-pos)?a:b);}
 function turn(e,n,targets,lines,p=null,rooted=false){const special=n.prepared?null:tactics.turn(e,n,targets,lines,p,rooted);if(special&&Object.keys(special).length)return special;delete n.bestiary_guard;if(!tactics.enabled(e)&&n.boss&&n.hp>0&&n.hp<=n.max_hp/2&&!n.boss_phase){n.boss_phase=2;n.ability=n.attack_kind==='magic'?'surge':'charge';n.ability_ready=e.round;lines.push(n.name+' entra na segunda fase: passa a preparar golpes pesados anunciados. HP, dano base e quantidade de ações permanecem fixos.');}const token='e:'+n.id,pos=e.positions[token];if(n.prepared){const prep=n.prepared;delete n.prepared;const reach=prep.kind==='physical'?2:20;const u=prep.target;if(!targets.includes(u)||Math.abs(pos-e.positions['p:'+u])>reach||(prep.kind==='magic'&&n.mana<=100)){lines.push(`${n.name} perde a preparação: alvo fora de alcance ou recursos indisponíveis.`);return {skip:true};}n.ability_ready=e.round+4;return {target:u,scale:1.5,kind:prep.kind};}
 const observed=(e.attack_log||[]).some(r=>r.target_token==='e:'+n.id&&r.round>=e.round-2&&r.damage>0),threat=targets.some(u=>Math.abs(e.positions['p:'+u]-pos)<=8+2*(R.items.stat(p?.[u],'D')||0)),canFinish=p&&targets.some(u=>Math.abs(e.positions['p:'+u]-pos)<=(n.attack_kind==='magic'&&n.mana>100?20:2)&&expected(e,n,p[u],u,n.attack_kind==='magic'&&n.mana>100?'magic':'physical').raw>=p[u].hp);if((n.ability_ready||0)<=e.round&&n.ability==='guard'&&(!p||!canFinish&&((observed&&n.hp<=n.max_hp*.55)||(threat&&n.hp<=n.max_hp*.35)))){n.bestiary_guard=true;record(e,n,{action:'guard',reason:'ferido e sob ameaça, sem finalização imediata ao alcance'});n.ability_ready=e.round+4;lines.push(`${n.name} assume guarda: metade da perda de HP até seu próximo turno; gastou a ação.`);return {skip:true};}return {};}
 function prepare(e,n,u,lines,p=null){if(tactics.enabled(e)&&n.boss)return false;if(!['charge','surge'].includes(n.ability)||(n.ability_ready||0)>e.round)return false;const kind=n.ability==='charge'?'physical':'magic';if(kind==='magic'&&n.mana<=100)return false;if(p){const distance=Math.abs(e.positions['e:'+n.id]-e.positions['p:'+u]);if(distance>(kind==='physical'?2:20))return false;const normal=expected(e,n,p[u],u,kind),heavy=expected(e,n,p[u],u,kind,1.5);if(normal.raw>=p[u].hp||heavy.raw<=0||(!e.defended?.includes(u)&&!e.wards?.[u]&&heavy.damage<normal.damage*2))return false;}n.prepared={target:u,kind};record(e,n,{target:u,action:'prepare',reason:'golpe pesado supera reduções ou aguarda proteção temporária'});lines.push(`${n.name} prepara ${kind==='physical'?'investida':'descarga'} contra o alvo a${e.members.indexOf(u)+1}: ${R.combat5e.on?225:150}% do dano no próximo turno próprio, alcance ${kind==='physical'?2:20} m. Reposicione-se ou prepare defesa. A preparação consome a ação.`);return true;}
 const CATEGORY={animal:'Animais',humano:'Humanos',besta_magica:'Bestas mágicas',criatura_magica:'Criaturas mágicas',construto:'Construtos',planta:'Plantas',morto_vivo:'Mortos-vivos',dragao:'Dragões',demonio_inferior:'Demônios inferiores',demonio_intermediario:'Demônios intermediários',demonio_superior:'Demônios superiores',demonio_supremo:'Demônios supremos'};
 const PAGE=40,creatureLine=b=>`${b.id} ${b.name} | NV${b.min_level}–${b.max_level} | ${b.role_label}`;
 // Resumo sem argumento; com argumento, filtra por nível ou categoria e pagina para caber em uma mensagem.
 function bestiaryList(args){
  const words=norm(args).trim().split(/[\s_-]+/).filter(Boolean);
  if(!words.length){const count=k=>D.BESTIARY.filter(b=>b.category===k).length;return `*Bestiário adaptado — ${D.BESTIARY.length} perfis*\n`+Object.entries(CATEGORY).map(([k,label])=>`• ${label}: ${count(k)}`).join('\n')+'\n\n/bestiario 40 — criaturas do nível 40\n/bestiario dragoes — criaturas da categoria\n/bestiario dragoes 2 — segunda página\n/criatura B01 ou /criatura lobo de mana — ficha temática\nHP e dano são definidos pela formação.';}
  let rows,title,rest;
  if(/^(nv|nivel)?\d+$/.test(words.join(''))&&words.length===1||['nivel','nv'].includes(words[0])||/^\d+$/.test(words[0])){const w=['nivel','nv'].includes(words[0])?words.slice(1):words,level=Number(String(w[0]||'').replace(/\D/g,''));if(!Number.isInteger(level)||level<1||level>100)throw new R.RuleError('Nível de 1 a 100. Exemplo: /bestiario 40.');rows=D.BESTIARY.filter(b=>level>=b.min_level&&level<=b.max_level);title='nível '+level;rest=w.slice(1);}
  else{const page=/^\d+$/.test(words.at(-1))?[words.pop()]:[],stem=w=>w.replace(/(oes|ao)$/,'ao').replace(/s$/,''),want=words.map(stem).join(' ');const keys=Object.keys(CATEGORY).filter(k=>{const label=norm(CATEGORY[k]).split(/[\s_-]+/).map(stem).join(' ');return label===want||label.split(' ')[0]===want&&!['besta','criatura'].includes(want)||want.length>3&&label.startsWith(want);});if(!keys.length)throw new R.RuleError('Categoria não encontrada. Envie /bestiario para ver as opções.');rows=D.BESTIARY.filter(b=>keys.includes(b.category));title=keys.map(k=>CATEGORY[k]).join(', ');rest=page;}
  const pages=Math.max(1,Math.ceil(rows.length/PAGE)),page=Number(rest[0]||1);if(rest.length>1||!Number.isInteger(page)||page<1||page>pages)throw new R.RuleError('Página de 1 a '+pages+' para '+title+'.');
  return `*Bestiário — ${title}* (${rows.length}) · página ${page}/${pages}\n`+rows.slice((page-1)*PAGE,page*PAGE).map(creatureLine).join('\n')+(page<pages?`\n\nPróxima: /bestiario ${norm(args).trim().replace(/\s+\d+$/,m=>/^\d+$|^(nv|nivel) \d+$/.test(norm(args).trim())?m:'')} ${page+1}`:'');
 }
 function findCreature(text){
  const byId=D.BESTIARY.find(b=>b.id===text.trim().toUpperCase());if(byId)return byId;
  const want=norm(text).trim(),exact=D.BESTIARY.filter(b=>norm(b.name)===want),found=exact.length?exact:want.length>=3?D.BESTIARY.filter(b=>norm(b.name).includes(want)):[];
  if(!found.length)throw new R.RuleError('Criatura não encontrada. Use /criatura B01 ou parte do nome, como /criatura lobo de mana.');
  if(found.length>1)throw new R.RuleError('Mais de uma criatura encontrada. Escolha pelo código:\n'+found.slice(0,20).map(b=>`/criatura ${b.id} — ${b.name}`).join('\n')+(found.length>20?'\n… e mais '+(found.length-20)+'. Seja mais específico.':''));
  return found[0];
 }
 function command(text){const [cmd,...rest]=text.trim().split(/\s+/);if(!['/bestiario','/criatura'].includes(cmd.toLowerCase()))return null;if(cmd.toLowerCase()==='/bestiario')return bestiaryList(rest.join(' '));const b=findCreature(rest.join(' '));return `${b.id} — ${b.name}\nOrigem: ${{canon:'Canônico',adapted:'Adaptado',original:'Original da campanha'}[b.source_origin]||"Adaptado"}. ${b.origin}${b.lore?"\n"+b.lore:""}\nNV${b.min_level}–${b.max_level}; ${b.category}; ${b.rarity}; habitats: ${b.habitats.join(', ')}.\n${b.behavior}\n${b.ability}\n${b.limits}\n${b.defeat}`;}
 return {threatClass,tactics,cleanup:tactics.cleanup,formation,assess,riskText,apply,eligibleProfiles,target,turn,prepare,command,decide,record,expected,pressureRaw,capEnemyHit,accuracyBonus,preparationThreshold,barrierCounter,rankTargets,markTurn,noteSupport,provoke,mitigate:(n,value)=>tactics.mitigate(n,n.bestiary_guard?Math.floor(value/2):value)};
}
if(typeof module!=='undefined')module.exports={createBestiary};
