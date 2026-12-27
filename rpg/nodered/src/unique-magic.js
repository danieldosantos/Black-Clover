/* Interpretador de propriedades individuais v2. Todos os estados pertencem ao encontro. */
function createUniqueMagic(R,D,random=Math.random){
 const clone=x=>JSON.parse(JSON.stringify(x));
 const specs=D.MAGIC_AUTOMATIC_EFFECTS||{};
 const enabled=e=>e.magic_effects_version===2;
 const turn=e=>e.round+':'+e.cursor;
 function bucket(e,t){return e.unique_effects?.[t]||[];}
 function live(e,x){return x.remaining>0||x.active_turn===turn(e);}
 function usable(e,t){return bucket(e,t).filter(x=>live(e,x)&&(!x.fixed||e.positions?.[t]===x.position)&&(!x.field||Math.abs((e.positions?.[t]??100)-x.origin)<=6));}
 function prune(e,t){if(e.unique_effects)e.unique_effects[t]=usable(e,t);}
 function remove(e,t,predicate){if(!e.unique_effects)return null;const list=bucket(e,t),i=list.findIndex(x=>live(e,x)&&predicate(x));if(i<0)return null;return list.splice(i,1)[0];}
 function tags(x){return [x.op,x.tag].filter(Boolean);}
 function clear(e,t,types=null){if(!e.unique_effects)return;const allowed=types?new Set(types):null;e.unique_effects[t]=bucket(e,t).filter(x=>allowed?!tags(x).some(t=>allowed.has(t)):false);}
 function record(e,t,data){prune(e,t);const list=(e.unique_effects ||= {})[t] ||= [];const id=data.element+':'+data.op+':'+(data.tag||data.kind||'');if(list.some(x=>x.id===id))return false;list.push({...data,id,remaining:e.magic_family_version===2&&Number.isFinite(data.remaining)?data.remaining:(data.duration||2),position:e.positions?.[t],origin:data.field&&e.magic_family_version===2?e.positions?.[t]:(data.origin??e.positions?.[data.source]),applied_round:e.round});return true;}
 function entities(e,party,actor,target,source,token){const all={};for(const [u,c]of Object.entries(party||{}))all['p:'+u]=c;for(const n of e.enemies||[])all['e:'+n.id]=n;all[source]=actor;all[token]=target;return all;}
 function sameTeam(e,a,b){return a!==b&&e.arena_version!==1&&a[0]===b[0];}
 function nearestAlly(e,all,t,range=6){return Object.keys(all).filter(x=>sameTeam(e,t,x)&&all[x].hp>0&&!['dead','hospitalized'].includes(all[x].medical?.status)&&!(e.escaped||[]).includes(x.slice(2))&&!(e.medical_removed||[]).includes(x.slice(2))&&Number.isFinite(e.positions?.[x])&&Math.abs(e.positions[x]-e.positions[t])<=range).sort((a,b)=>Math.abs(e.positions[a]-e.positions[t])-Math.abs(e.positions[b]-e.positions[t])||a.localeCompare(b))[0]||null;}
 function moved(e,t){const origin=e.unique_turn_origins?.[t];return Number.isFinite(origin)&&origin!==e.positions?.[t];}
 function context(e,roll,actor,target,party){const source=roll.actor_token,token=roll.target_token,all=entities(e,party,actor,target,source,token),ally=nearestAlly(e,all,source);return {e,roll,actor,target,source,token,all,ally,flags:{wet:usable(e,token).some(x=>x.tag==='wet'),moved:moved(e,source),target_moved:moved(e,token),hurt:actor.hp<actor.max_hp/2,target_hurt:target.hp<target.max_hp/2,target_shield:usable(e,token).some(x=>x.op==='shield'),self_slow:usable(e,source).some(x=>x.op==='slow'),higher_mana:(target.mana||0)>(actor.mana||0),far:Math.abs((e.positions?.[source]||0)-(e.positions?.[token]||0))>6,has_ally:!!ally,self_isolated:!ally,isolated:!nearestAlly(e,all,token,4),repeat:e.unique_history?.[source]?.target===token,new_target:e.unique_history?.[source]?.target!==token,even:(roll.used_die||roll.first_die||0)%2===0,odd:(roll.used_die||roll.first_die||0)%2===1,high_cost:roll.mana_cost>=100}};}
 const hostile=o=>o.who==='target'&&!['cleanse'].includes(o.op);
 function shift(e,t,from,amount,direction,forced=true){const pos=e.positions?.[t],origin=e.positions?.[from];if(!Number.isFinite(pos)||!Number.isFinite(origin)||!amount)return 0;
  if(forced&&R.tactics?.enabled(e)&&!R.tactics.canDisplace(e,t))return 0;
  if(forced&&remove(e,t,x=>x.op==='anchor'))return 0;
  if(!forced&&(t.startsWith('p:')&&(e.rooted?.[t.slice(2)]||e.rooted_turn&&R.current?.(e)===t)||t.startsWith('e:')&&e.enemies?.find(n=>'e:'+n.id===t)?.rooted))return 0;
  const sign=pos>=origin?1:-1,distance=direction<0?Math.min(amount,Math.abs(pos-origin)):amount;
  const dest=Math.max(-30,Math.min(30,pos+sign*distance*direction));e.positions[t]=R.mapPosition?R.mapPosition(e,dest):dest;prune(e,t);R.battleConditions.onMove(e);return e.positions[t]-pos;
 }
 function restore(ctx,c,amount){const budget=Math.max(0,(ctx.roll.mana_cost||0)-(ctx.refunded||0));const value=Math.max(0,Math.min(25-(ctx.refunded||0),budget,amount,(c.max_mana||0)-(c.mana||0)));c.mana=(c.mana||0)+value;ctx.refunded=(ctx.refunded||0)+value;return value;}
 function apply(ctx,o,spec){const {e,source,token,actor,target,all}=ctx,recipient=o.who==='self'?source:o.who==='ally'?(ctx.ally||source):token,c=all[recipient];if(!c||c.hp<=0)return {op:o.op,recipient,applied:false};
  if(o.op==='mark'&&R.nature?.materials.blockMark(e,recipient,source))return {op:o.op,recipient,applied:false,reason:'material_guard'};
  const base={...clone(o),source,element:actor.element,name:spec.name,origin:e.positions?.[o.field?recipient:source]};delete base.who;delete base.when;
  if(R.battleConditions.enabled(e)&&o.op==='dot'&&o.tag==='burn'&&remove(e,recipient,x=>x.tag==='oil')){const drained=Math.min(10,Math.max(0,(c.mana||0)-1));c.mana-=drained;ctx.roll.oil_mana_drain=drained;}const bridged=ctx.explicitAffinity?null:R.battleConditions.bridge(e,ctx,o,spec);if(bridged)return bridged;let value=null,applied=false;
  if(['dot','slow','mark','aim','blur','weaken','shield','expose','raw','haste','anchor','seal','tag','paidBurst','nearMiss','returnAnchor'].includes(o.op)){
   if(o.op==='dot'&&o.tag==='burn'&&remove(e,recipient,x=>x.tag==='oil')){const drained=Math.min(10,Math.max(0,(c.mana||0)-1));c.mana=(c.mana||0)-drained;ctx.roll.oil_mana_drain=drained;}
   applied=record(e,recipient,base);
  }else if(o.op==='cleanse'){const count=bucket(e,recipient).length;clear(e,recipient,o.tags);value=count-bucket(e,recipient).length;applied=value>0;}
  else if(o.op==='strip'){const x=remove(e,recipient,x=>tags(x).some(t=>o.tags.includes(t)));applied=!!x;value=x?.op||null;}
  else if(o.op==='chip'){const x=usable(e,recipient).find(x=>x.op==='shield');if(x){value=Math.min(x.amount,o.amount);x.amount-=value;if(x.amount<=0)remove(e,recipient,y=>y===x);applied=value>0;}}
  else if(o.op==='mana'){value=restore(ctx,c,o.amount);applied=value>0;}
  else if(o.op==='drain'){value=Math.min(o.amount,Math.max(0,(c.mana||0)-1));c.mana=(c.mana||0)-value;applied=value>0;}
  else if(o.op==='siphon'){const max=Math.min(o.amount,Math.max(0,(c.mana||0)-1)),gained=restore(ctx,actor,max);c.mana-=gained;value=gained;applied=value>0;}
  else if(o.op==='push'||o.op==='pull'){value=shift(e,recipient,source,o.amount,o.op==='push'?1:-1);applied=value!==0;}
  else if(o.op==='approach'||o.op==='retreat'){value=shift(e,recipient,token,o.amount,o.op==='retreat'?1:-1,false);applied=value!==0;}
  else if(o.op==='copyShield'){const original=usable(e,token).find(x=>x.op==='shield');if(original){applied=record(e,recipient,{op:'shield',kind:original.kind||'any',amount:Math.min(25,original.amount),source,element:actor.element,name:spec.name});value=applied?Math.min(25,original.amount):0;}}
  else if(o.op==='convert'){const original=remove(e,recipient,x=>tags(x).some(t=>o.from.includes(t)));if(original){if(o.to==='mana'){value=restore(ctx,c,o.amount);applied=value>0;}else{applied=record(e,recipient,{op:'shield',kind:o.kind||'any',amount:o.amount,source,element:actor.element,name:spec.name});value=applied?o.amount:0;}}}
  else if(o.op==='sacrifice'){if(c.hp>o.amount+1){applied=record(e,recipient,{op:'raw',kind:'physical',amount:o.bonus,source,element:actor.element,name:spec.name});if(applied){c.hp-=o.amount;value=o.amount;}}}
  else if(o.op==='cooldown'){const ready=e.tech_ready?.[recipient.slice(2)],entry=Object.entries(ready||{}).filter(([,v])=>typeof v==='number'&&v>e.round+1).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0];if(entry){ready[entry[0]]=Math.max(e.round+1,entry[1]-1);value=entry[0];applied=true;}}
  else throw Error('Operação mágica não implementada: '+o.op);
  return {op:o.op,recipient,applied,...(value!==null?{value}:{})};
 }
 function after(e,roll,actor,target,party={}){
  if(roll){R.battleConditions.damaged(e,roll.target_token,roll.actor_token,roll.damage||0);}if(e.magic_family_version===2&&roll?.actor_token?.startsWith('p:')||!enabled(e)||!roll||roll.condition_resolved||!roll.success||!(roll.damage>0)||e.outcome)return '';
  roll.condition_resolved=true;const spec=(e.unique_magic_catalog||specs)[actor.element];if(!spec||spec.version!==2||(roll.kind!=='magic'&&actor.element!=='Antimagia')||target.hp<=0)return '';
  const source=roll.actor_token,token=roll.target_token,key=source+':automatic';if((e.magic_condition_ready?.[key]||0)>e.round)return '';(e.magic_condition_ready ||= {})[key]=e.round+spec.cooldown;
  if(remove(e,source,x=>x.op==='seal')){roll.unique_effect={version:2,element:actor.element,name:spec.name,blocked:true,operations:[]};return '\nAssinatura automática bloqueada por lacre; o ataque mantém seu dano.';}
  const ctx=context(e,roll,actor,target,party),eligible=spec.program.filter(o=>(!o.when||ctx.flags[o.when])&&(!R.battleConditions.modern(e)||o.op!=='dot'));
  if(R.battleConditions.modern(e)&&!eligible.length){roll.unique_effect={version:2,element:actor.element,name:spec.name,operations:[],source_only:true};return '';}const needsSave=eligible.some(hostile);let saved=false;
  if(needsSave){const attribute=spec.save||'V',dc=R.combat5e.dcBase+(R.items.stat(actor,'P')||0)+R.training(actor),checked=R.battleConditions.enabled(e)?R.battleConditions.check(e,party,token,attribute,dc,{resistance:true}):null,die=checked?checked.die:1+Math.floor(random()*20),bonus=checked?checked.bonus:(R.items.stat(target,attribute)||0)+R.saveTraining(target,attribute);saved=checked?checked.success:R.combat5e.saved(die,bonus,dc);roll.condition_save={type:spec.name,attribute,die,bonus,dc,saved};}
  const operations=eligible.filter(o=>!saved||!hostile(o)).map(o=>apply(ctx,o,spec));
  (e.unique_history ||= {})[source]={target:token,round:e.round,element:actor.element};
  roll.unique_effect={version:2,element:actor.element,name:spec.name,operations,saved,refunded_mana:ctx.refunded||0};
  return `\n${actor.element} — ${spec.name}: `+(operations.some(o=>o.applied)?spec.description:saved?'o alvo resistiu aos efeitos hostis.':'gatilhos condicionais não atendidos ou efeito já presente.');
 }
 function start(e,t,c){if(!enabled(e)||e.pending||e.outcome)return '';const key=turn(e);if(e.unique_effect_turns?.[t]===key)return '';(e.unique_effect_turns ||= {})[t]=key;(e.unique_turn_origins ||= {})[t]=e.positions?.[t];prune(e,t);let budget=25,text='';for(const x of bucket(e,t)){
  if(x.op==='dot'){const index=x.tick||0,value=Math.min(x.sequence[index]||0,budget,Math.max(0,c.hp-1));c.hp-=value;budget-=value;x.tick=index+1;text+=`\n${c.name}: ${x.name}, ${value} HP não letais.`;}
  x.remaining--;x.active_turn=key;
 }if(e.unique_effects)e.unique_effects[t]=bucket(e,t).filter(x=>x.op!=='dot'||x.tick<x.sequence.length);return text;}
 function modifiers(e,source,target,kind,meta={}){const out={accuracy:0,cover:0,raw:0,defense:0};if(!enabled(e))return out;prune(e,source);prune(e,target);const match=x=>(!x.kind||x.kind==='any'||x.kind===kind)&&(!x.bound||x.bound===target)&&(!x.unarmed||!meta.armed);if(e.magic_family_version===2&&!meta.damaging)return out;
  for(const x of [...usable(e,source)])if(match(x)&&['aim','weaken','raw'].includes(x.op)){if(x.op==='raw')out.raw+=x.amount;else out.accuracy+=x.op==='weaken'?-1:1;remove(e,source,y=>y===x);}
  for(const x of [...usable(e,target)])if(match(x)&&['mark','blur','expose'].includes(x.op)){
   if(x.op==='mark'&&x.source!==source)continue;
   if(x.op==='mark')out.accuracy++;else if(x.op==='blur')out.cover++;else out.defense--;
   remove(e,target,y=>y===x);
  }
  out.accuracy=Math.max(-2,Math.min(2,out.accuracy));out.cover=Math.min(2,out.cover);out.raw=Math.min(e.magic_family_version===2?150:50,out.raw);out.defense=Math.max(-2,out.defense);return out;
 }
 function stride(e,t){if(!enabled(e))return 0;prune(e,t);const list=usable(e,t);return Math.max(-4,Math.min(4,list.filter(x=>['slow','haste'].includes(x.op)).reduce((n,x)=>n+(x.op==='slow'?-x.amount:x.amount),0)));}
 function absorb(e,t,damage,kind='any'){if(!enabled(e)||damage<=0)return damage;prune(e,t);const x=usable(e,t).filter(x=>x.op==='shield'&&(x.kind==='any'||x.kind===kind)).sort((a,b)=>b.amount-a.amount)[0];if(!x)return damage;remove(e,t,y=>y===x);return Math.max(0,damage-Math.min(e.magic_family_version===2?100:50,x.amount));}
 function status(e){if(!enabled(e))return '';return Object.keys(e.unique_effects||{}).flatMap(t=>usable(e,t).map(x=>`${t}: ${x.name} (${x.op}${x.tag?':'+x.tag:''})`)).join('; ');}
 return {record,remove,shift,apply,nearestAlly,enabled,after,start,modifiers,stride,absorb,clear,status,context,usable,onMove:prune};
}
if(typeof module!=='undefined')module.exports={createUniqueMagic};
