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
function validateAwakeningProposal(x,context){
 const g=context.awakening_generation;if(!g||!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).sort().join(',')!=='evidence_ids,kind,personality,premise,title'||!['protection','investigation','escort'].includes(x.kind))return null;
 for(const k of ['title','premise','personality'])if(typeof x[k]!=='string'||x[k].trim().length<10||x[k].length>(k==='title'?100:800)||/[\p{C}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}<>]/u.test(x[k]))return null;
 if(!Array.isArray(x.evidence_ids)||x.evidence_ids.length<3||x.evidence_ids.length>6||new Set(x.evidence_ids).size!==x.evidence_ids.length)return null;
 const evidence=x.evidence_ids.map(id=>(g.evidence||[]).find(e=>e.id===id));if(evidence.some(e=>!e)||new Set(evidence.map(e=>e.session)).size<3||evidence.filter(e=>e.kind==='mechanical').length<2||!evidence.some(e=>e.kind==='player_intent'))return null;
 if(g.after&&!evidence.some(e=>Date.parse(e.at)>Date.parse(g.after)))return null;return x;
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
