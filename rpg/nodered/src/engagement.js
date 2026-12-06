/* Engajamento v1: derivado do mapa; reação física automática, sem cadeia de reações. */
function engagementSummary(e,p){
 if(e?.engagement_version!==1||e.outcome||e.phase!=='combat'||!e.positions)return '';
 const alive=t=>t.startsWith('p:')?p[t.slice(2)]?.hp>0&&!['dead','hospitalized'].includes(p[t.slice(2)]?.medical?.status)&&!(e.escaped||[]).includes(t.slice(2)):e.enemies.some(n=>'e:'+n.id===t&&n.hp>0),name=t=>t.startsWith('p:')?p[t.slice(2)]?.name:e.enemies.find(n=>'e:'+n.id===t)?.name;
 const rows=[];for(const u of e.members||[]){const t='p:'+u;if(!alive(t))continue;const foes=e.arena_version===1?e.members.filter(v=>v!==u).map(v=>'p:'+v):e.enemies.map(n=>'e:'+n.id),near=foes.filter(v=>alive(v)&&Math.abs(e.positions[t]-e.positions[v])<=2);if(near.length)rows.push(`${name(t)} engajado com ${near.map(name).join(', ')}.`);}
 const t=e.order?.[e.cursor],safe=e.disengaged?.token===t&&e.disengaged.round===e.round&&e.disengaged.cursor===e.cursor;
 return ['Engajamento: até 2 m; sair andando pode provocar ataque de oportunidade automático. Reação compartilhada com esquiva/barreira; sem Av ou mana.',...rows,safe?'Desengajado: movimento seguro até encerrar esta vez.':'/acao desengajar: gasta a ação principal para retirar-se com segurança.'].join('\n');
}
function createEngagement(R){
 const enabled=e=>e?.engagement_version===1&&e.phase==='combat'&&!e.outcome;
 const entity=(e,p,t)=>t.startsWith('p:')?p[t.slice(2)]:e.enemies.find(n=>'e:'+n.id===t);
 const alive=(e,p,t)=>t.startsWith('p:')?!!p[t.slice(2)]&&R.active(e,p,t.slice(2)):entity(e,p,t)?.hp>0;
 const foes=(e,p,t)=>t.startsWith('e:')?(e.members||Object.keys(p)).map(u=>'p:'+u):e.arena_version===1?e.members.filter(u=>'p:'+u!==t).map(u=>'p:'+u):e.enemies.map(n=>'e:'+n.id);
 const used=(e,t)=>t.startsWith('p:')?e.reactions?.[t.slice(2)]===e.round:e.npc_reactions?.[t]===e.round;
 const ready=(e,p,t)=>R.battleConditions.reaction(e,t)&&!R.battleConditions.has(e,t,'congelado')&&!R.surprise.blocked(e,t)&&alive(e,p,t)&&!used(e,t)&&!entity(e,p,t)?.sealed&&!e.sealed?.[t.slice(2)]&&!(t.startsWith('p:')&&R.combinations.holding(e,t.slice(2)));
 const safe=(e,t)=>e.disengaged?.token===t&&e.disengaged.round===e.round&&e.disengaged.cursor===e.cursor&&e.order?.[e.cursor]===t;
 function disengage(e,p,u){R.own(e,p,u);if(!enabled(e))throw new R.RuleError('Este encontro conserva as regras anteriores de movimento.');if(e.turn_action)throw new R.RuleError('Ação principal já utilizada.');e.turn_action=true;e.disengaged={token:'p:'+u,round:e.round,cursor:e.cursor};e.actions[u]={action:'desengajar'};return p[u].name+' desengaja: ação principal consumida; movimento seguro até o fim desta vez. Não concede movimento extra.';}
 function strike(e,p,source,target){
  const a=entity(e,p,source),c=entity(e,p,target),isPlayer=source.startsWith('p:');
  if(isPlayer)(e.reactions ||= {})[source.slice(2)]=e.round;else(e.npc_reactions ||= {})[source]=e.round;
  const roll=R.attackRoll(e,a,c,'physical',source,target,p,{damaging:true,mana_cost:0});Object.assign(roll,{attack_mode:'oportunidade',intent:e.arena_version===1||e.festival_nonlethal?'nao-letal':isPlayer?'nao-letal':a.intent||(e.medical_version===1?'letal':'nao-letal'),mana_cost:0,engagement_version:1});
  const lines=[`Ataque de oportunidade: ${a.name} contra ${c.name}; reação da rodada consumida.`,R.rollText(roll)];
  if(e.performance&&isPlayer)e.performance[source.slice(2)].attacks++;
  const zettenScale=isPlayer?R.kiControl.consume(e,source.slice(2)):1;
  if(roll.success){
   const weapon=isPlayer?R.items.weaponDamage(e,a,roll):0;
   const base=isPlayer?R.items.damage(a,'physical',R.physical(a)):a.damage;
   const raw=Math.floor((base+R.families.extra(roll))*(roll.specialization_scale||1)*zettenScale)+weapon;
   if(weapon)lines.push(R.items.weaponText(roll));
   if(target.startsWith('p:'))lines.push(R.applyDamage(e,p,{...(isPlayer?{actor:source.slice(2)}:{enemy:a.id}),target:target.slice(2),raw,kind:'físico',speed:R.items.stat(a,'D'),boosted:false,intent:roll.intent,roll}));
   else{const before=c.hp,remaining=Math.max(0,R.criticalRaw(roll,raw)-(R.items.stat(c,'V')||0)*100);c.hp=Math.max(0,c.hp-R.conditions.absorb(e,target,R.bestiary.mitigate(c,R.tactics.mitigate(e,p,target,remaining,'physical')),'physical'));roll.damage=before-c.hp;if(!c.hp){c.condition=roll.intent==='letal'?'ferido gravemente':'incapacitado';c.defeat_intent=roll.intent;}lines.push(`${c.name} perde ${roll.damage} HP.`,R.conditions.after(e,roll,a,c,p));}
  }
  R.saveRoll(e,roll);
  if(e.performance&&isPlayer){if(roll.success)e.performance[source.slice(2)].hits++;e.performance[source.slice(2)].damage_dealt+=roll.damage||0;e.performance[target.slice(2)].damage_taken+=roll.damage||0;}
  return lines.filter(Boolean).join('\n');
 }
 function move(e,p,t,dest){
  const from=e.positions[t],lines=[];
  if(enabled(e)&&from!==dest&&!safe(e,t)){
   const direction=Math.sign(dest-from),threats=foes(e,p,t).filter(v=>ready(e,p,v)&&!R.battleConditions.list(e,v).some(x=>x.id==='enfeiticado'&&x.source===t)&&(!R.battleConditions.enabled(e)||R.battleConditions.perceived(e,p,v,t))).map(v=>({token:v,exit:e.positions[v]+direction*2})).filter(v=>direction>0?from<=v.exit&&dest>v.exit:from>=v.exit&&dest<v.exit).sort((a,b)=>direction*(a.exit-b.exit)||a.token.localeCompare(b.token));
   for(const threat of threats){if(!alive(e,p,t)||!ready(e,p,threat.token))continue;e.positions[t]=threat.exit;lines.push(strike(e,p,threat.token,t));if(!alive(e,p,t)){lines.push('Deslocamento interrompido por incapacitação.');return lines.join('\n');}}
  }
  e.positions[t]=dest;R.conditions.onMove(e,t);R.battleConditions.moved(e,p,t);return lines.join('\n');
 }
 return {enabled,disengage,move,status:engagementSummary,ready};
}
if(typeof module!=='undefined')module.exports={createEngagement,engagementSummary};
