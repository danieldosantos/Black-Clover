/* Estado JSON do encontro; nenhum temporizador externo ou efeito durante reação pendente. */
function createLegacyMagicConditions(R,random=Math.random,D={}){
 const catalog=D.MAGIC_AUTOMATIC_EFFECTS_LEGACY||D.MAGIC_AUTOMATIC_EFFECTS||{};
 const kinds=Object.fromEntries(Object.entries(catalog).map(([name,x])=>[name,x.kind]));
 function list(e,t){return e.magic_conditions?.[t]||{};}
 function after(e,roll,actor,target){
  if(!roll||roll.condition_resolved||!roll.success||!(roll.damage>0)||e.outcome)return '';
  roll.condition_resolved=true;
  if((roll.kind!=='magic'&&actor.element!=='Antimagia')||target.hp<=0)return '';
  if(!kinds[actor.element])return '';
  const type=kinds[actor.element],token=roll.target_token,source=roll.actor_token;
  const key=source+':automatic';
  if((e.magic_condition_ready?.[key]||0)>e.round)return '';
  ((e.magic_condition_ready ||= {}))[key]=e.round+3;
  const friendly=['protecao','purificacao','ressonancia'].includes(type);
  const die=1+Math.floor(random()*20),attribute=['movimento_reduzido','empurrao'].includes(type)?'D':'V';
  const bonus=(R.items.stat(target,attribute)||0)+R.saveTraining(target,attribute),dc=R.combat5e.dcBase+(R.items.stat(actor,'P')||0)+R.training(actor);
  const saved=!friendly&&(R.combat5e.saved(die,bonus,dc));
  roll.condition_save={type,die,bonus,dc,saved};
  if(saved)return `\n${target.name} resiste a ${type}: ${die}+${bonus} contra ${dc}.`;
  const title=catalog[actor.element]?.name||type;
  if(type==='purificacao'){for(const t of ['combustao','desgaste','movimento_reduzido'])clear(e,source,t);clear(e,token,'combustao');return `\n${title}: condições de desgaste e movimento do autor removidas; Combustão do alvo removida.`;}
  if(type==='ressonancia'){const amount=Math.min(25,Math.max(0,roll.mana_cost||0),Math.max(0,actor.max_mana-actor.mana));actor.mana+=amount;return `\n${title}: recupera ${amount} mana; nunca excede o custo do ataque.`;}
  if(type==='empurrao'){const pos=e.positions?.[token],from=e.positions?.[source];if(Number.isFinite(pos)&&Number.isFinite(from)){const dest=Math.max(-30,Math.min(30,pos+(pos>=from?2:-2)));e.positions[token]=R.mapPosition?R.mapPosition(e,dest):dest;roll.automatic_displacement=e.positions[token]-pos;}return `\n${title}: deslocamento de até 2 m, sem ataque ou ação extra.`;}
  if(type==='dissipacao'){const state=list(e,token);if(state.protecao)delete state.protecao;else if(state.marca)delete state.marca;return `\n${title}: remove uma proteção ou marca deste módulo; não anula técnicas ou equipamentos.`;}
  const recipient=type==='protecao'?source:token;
  const state=((e.magic_conditions ||= {})[recipient] ||= {});
  if(state[type])return `\n${type} já está ativa; duração e intensidade preservadas.`;
  state[type]={source,remaining:2,applied_round:e.round,name:title};
  return `\n${type==='protecao'?actor.name:target.name}: ${title} (${type}) por 2 turnos próprios; sem acumular.`;
 }
 function start(e,token,c){
  if(e.outcome||e.pending)return '';
  const key=e.round+':'+e.cursor;
  if(e.magic_condition_turns?.[token]===key)return '';
  (e.magic_condition_turns ||= {})[token]=key;
  const state=list(e,token);let out='';
  let periodicBudget=25;
  for(const [type,x]of Object.entries(state)){
   if(x.remaining<=0||c.hp<=0){delete state[type];continue;}
   if(['combustao','desgaste'].includes(type)){
    const damage=Math.min(periodicBudget,Math.max(0,c.hp-1));c.hp-=damage;periodicBudget-=damage;
    out+=`\n${c.name}: ${x.name||type} causa ${damage} HP (não letal).`;
   }
   x.remaining--;x.active_turn=key;
   if(['combustao','desgaste'].includes(type)&&x.remaining===0)delete state[type];
  }
  return out;
 }
 function active(e,token,type){const x=list(e,token)[type];return x&&(x.remaining>0||x.active_turn===e.round+':'+e.cursor)?x:null;}
 function accuracy(e,source,target){const x=active(e,target,'marca');if(!x||x.source!==source)return 0;delete list(e,target).marca;return 1;}
 function stride(e,token){return active(e,token,'movimento_reduzido')?-2:0;}
 function absorb(e,token,damage){if(damage<=0||!active(e,token,'protecao'))return damage;delete list(e,token).protecao;return Math.max(0,damage-25);}
 function clear(e,token,type){const s=list(e,token);if(type)delete s[type];else if(e.magic_conditions)delete e.magic_conditions[token];}
 function status(e){return Object.entries(e.magic_conditions||{}).flatMap(([token,s])=>Object.keys(s).filter(t=>active(e,token,t)).map(t=>`${token}: ${t}`)).join('; ');}
 function info(element){const x=catalog[element];return x?`Efeito automático: ${x.name}. ${x.description} Recarga compartilhada de 3 rodadas por autor; exige acerto e dano efetivo após reação. Resistência para efeitos hostis. /acao limpar remove condições com uma ação.`:'Atributo fora do catálogo de efeitos automáticos.';}
 return {after,start,active,accuracy,stride,absorb,clear,status,info,catalog};
}
if(typeof module!=='undefined')module.exports={createLegacyMagicConditions};
