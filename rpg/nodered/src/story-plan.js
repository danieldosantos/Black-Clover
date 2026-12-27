/* Valida saída estruturada da IA. Nunca converte propostas em efeitos mecânicos. */
function validateNpcProposal(x){
 const roles=['morador','comerciante','testemunha','viajante','mensageiro','oponente'];
 if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).sort().join(',')!=='goal,name,origin,personality,role')return null;
 if(!roles.includes(x.role))return null;
 for(const [key,max]of [['name',60],['origin',120],['personality',120],['goal',160]]){const v=x[key];if(typeof v!=='string'||v.trim().length<3||v.length>max||/[\p{C}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}<>|/]/u.test(v))return null;}
 const all=Object.values(x).join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 if(/\b(rei mago|capitao|vice-capitao|administrador|admin|imperador|recompensa|bonus|invulneravel|onipotente|concede|moedas|ouro|diamante|nivel|hp|mana infinita)\b/.test(all)||/\d/.test(all))return null;
 return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,v.trim()]));
}
// Aproveita o que a IA acertou e devolve só campos conhecidos; o SQL completa evidências e o rival reserva.
function validateAwakeningProposal(x,context){
 const g=context.awakening_generation;if(!g||!x||typeof x!=='object'||Array.isArray(x))return null;
 const clean=(v,min,max)=>{if(typeof v!=='string')return null;const s=v.replace(/\s+/g,' ').trim();return s.length<min||s.length>max||/[\p{C}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}<>]/u.test(s)?null:s;};
 const out={title:clean(x.title,10,100),premise:clean(x.premise,10,800),personality:clean(x.personality,10,800)};if(Object.values(out).some(v=>!v))return null;
 const known=new Set((g.evidence||[]).map(e=>e.id));out.evidence_ids=[...new Set(Array.isArray(x.evidence_ids)?x.evidence_ids:[])].filter(id=>known.has(id)).slice(0,6);if(!out.evidence_ids.length)return null;
 const r=x.rival,rival=r&&typeof r==='object'&&!Array.isArray(r)?{name:clean(r.name,3,40),motive:clean(r.motive,10,240),entrance:clean(r.entrance,5,180),final:clean(r.final,5,180)}:null;
 const plain=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 // Falas e nomes não prometem recompensas nem usam números, comandos ou nomes da obra.
 const banned=/\b(rei mago|capitao|administrador|admin|recompensa|bonus|xp|hp|moedas|ouro|asta|yuno|yami|noelle|julius|fuegoleon|mereoleona|leopold|lucius|zagred|nacht|luck|vanessa|finral|magna|secre)\b/;
 const good=rival&&Object.values(rival).every(Boolean)&&!/[\d|/*_]/.test(Object.values(rival).join(' '))&&!banned.test(plain(Object.values(rival).join(' ')))&&plain(rival.name)!==plain(String(g.name||''));
 out.rival=good?rival:null;return out;
}
function parseStoryPlan(text,ctx){
 if(typeof text!=='string'||text.length>20000)return null;let x;try{x=JSON.parse(text.replace(/^```(?:json)?\s*/,'').replace(/\s*```$/,''));}catch{return null;}
 if(!x||typeof x!=='object'||Array.isArray(x)||!x.scene||typeof x.scene.description!=='string')return null;
 const plain=(v,max)=>typeof v==='string'?v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').slice(0,max):'';
 let description=plain(x.scene.description,1600),npc_behavior=plain(x.scene.npc_behavior,500);const available=new Set(ctx.allowed_commands||[]);
 if(ctx.phase==='exploration'&&!ctx.enemy_dialogue){
  description=plain(ctx.scene?.description,1600);
  const speaker=(ctx.npcs||[]).find(n=>n.name===ctx.scene?.npc&&n.scene_line);
  const line=plain(speaker?.scene_line||ctx.scene?.dialogue,300);
  const name=plain(speaker?.name||ctx.scene?.npc,150);
  npc_behavior=line&&name?`*${name}* — ${line}`:'';
 }
 const options=(Array.isArray(x.scene.options)?x.scene.options:[]).slice(0,4).filter(o=>o&&typeof o.command==='string'&&available.has(o.command)).map(o=>({label:plain(o.label,100),command:o.command}));
 if(!description.trim())return null;
 // Notas privadas não são misturadas ao texto de saída nem alimentam o contexto público.
 const privateNotes={intent:plain(x.private_notes?.intent,800),secret:plain(x.private_notes?.secret,800)};
 const concise=description.split(/\s+/).slice(0,70).join(' ');
 let publicText=ctx.compact_turns?concise:description+(npc_behavior?'\n'+npc_behavior:'')+(options.length?'\n\nPossibilidades:\n'+options.map(o=>`• ${o.label}: ${o.command}`).join('\n'):'');
 if(ctx.combat_facts?.version===1){const safe=(typeof safeCombatNarration==='function'?safeCombatNarration:require('./combat-narration').safeCombatNarration)(ctx,npc_behavior);description=ctx.combat_facts.narration;publicText=safe;const header=ctx.enemy_dialogue?'\n\n*'+ctx.enemy_dialogue.enemy_name+' → '+ctx.enemy_dialogue.player_name+'*\n':null;npc_behavior=header?safe.split(header).slice(1).join(header):'';}else if(ctx.enemy_dialogue){if(!npc_behavior.trim()||npc_behavior.length>400||/[<>/]/.test(npc_behavior))return null;publicText=(ctx.compact_turns?concise:description)+'\n\n*'+ctx.enemy_dialogue.enemy_name+' → '+ctx.enemy_dialogue.player_name+'*\n'+npc_behavior;}
 if(Object.values(privateNotes).some(v=>v.length>=16&&publicText.includes(v)))return null;
 const publicPlan={description,npc_behavior,options,status:'proposal'};if(ctx.awakening_generation){const proposal=validateAwakeningProposal(x.awakening_proposal,ctx);if(!proposal)return null;publicPlan.awakening_proposal=proposal;}
 if(x.npc_proposals!==undefined){if(!Array.isArray(x.npc_proposals)||x.npc_proposals.length>1)return null;if(x.npc_proposals.length){if(!ctx.npc_creation?.allowed)return null;const candidate=validateNpcProposal(x.npc_proposals[0]);if(!candidate||publicText.toLocaleLowerCase().includes(candidate.name.toLocaleLowerCase()))return null;publicPlan.npc_proposals=[candidate];}}
 return {publicPlan,privateNotes,text:publicText};
}
if(typeof module!=='undefined')module.exports={parseStoryPlan,validateNpcProposal,validateAwakeningProposal};
