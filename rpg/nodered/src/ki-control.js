/* Disciplina de Ki da campanha. Zetten é uma adaptação mecânica, não referência do elenco anime-170. */
function createKiControl(R,clock=()=>new Date()){
 const fail=m=>{throw new R.RuleError(m);};
 const commands=['/ki','/treinar-ki','/validar-ki','/aprender-ki','/usar-ki'];
 const help='Ki NV20; Zetten NV60 e Ki aprendido. /ki treinar ki|zetten | descrição de 40–1000 caracteres, em três dias distintos; /validar-ki jogador | ki ou zetten | mentor | evidência, por administrador em Fichas; /ki aprender ki|zetten. /ki usar basico: ação, zero mana, +1 nas defesas para antecipar ataques até o próximo turno, teto combinado +2. /ki usar zetten: ação, 100 mana, +25% bruto no próximo /acao atacar ou magia (incluindo variantes), até o início do terceiro próximo turno próprio. Consome ao tentar, mesmo errando. Não amplifica /usar nem combinações. Uma ativação de cada por encontro; custos e alcance do ataque continuam normais.';
 const state=(e,u)=>e.ki_control_version===1?e.ki_control?.[u]:null;
 const alive=(e,u,c)=>!e.outcome&&c.hp>0&&!R.medical.blocked(c)&&!(e.escaped||[]).includes(u)&&!(e.medical_removed||[]).includes(u);
 function cleanup(e,p){for(const [u,x] of Object.entries(e?.ki_control||{}))if(!p[u]||!alive(e,u,p[u])){delete x.ki;delete x.zetten;}}
 function turn(e,u,c){if(e.ki_control_version!==1)return false;const x=(e.ki_control ||= {})[u] ||= {turns:0,used:{}};const key=e.round+':'+e.cursor;if(x.last_turn===key)return false;x.last_turn=key;x.turns++;for(const k of ['ki','zetten'])if(x[k]&&(!alive(e,u,c)||x.turns>=x[k].until))delete x[k];return true;}
 function defense(e,u){return state(e,u)?.ki?1:0;}
 function consume(e,u){const x=state(e,u);if(!x?.zetten||e.combination_context||e.mana_technique)return 1;delete x.zetten;return 1.25;}
 function status(e,u,c){const x=state(e,u);if(!x||!c)return '';const parts=[];if(c.level>=20&&c.ki_control?.learned?.ki)parts.push('Ki '+(x.ki?'ativo':x.used.ki?'usado':'disponível'));if(c.level>=60&&c.ki_control?.learned?.ki&&c.ki_control?.learned?.zetten)parts.push('Zetten '+(x.zetten?'preparado':x.used.zetten?'usado':'disponível'));return parts.length?parts.join('; ')+'.':'';}

 function free(s,u){if(R.items.busy(s,u)||s.lobby?.includes(u))fail('Termine a atividade ou formação antes do treino.');}
 function eligible(c,k){if(!['ki','zetten'].includes(k)||c.level<(k==='ki'?20:60)||k==='zetten'&&!c.ki_control?.learned?.ki)fail('Ki exige NV20; Zetten exige NV60 e Ki aprendido.');}
 function command(s,u,g,text,cfg){let [verb,...args]=text.trim().split(/\s+/);verb=verb.toLowerCase();if(!commands.includes(verb))return null;
 if(!['SHEETS','GRIMOIRE','ADVENTURE','DUNGEON','ARENA'].some(k=>cfg[k+'_GROUP_JID']&&cfg[k+'_GROUP_JID']===g))fail('Use Fichas, Grimório ou o grupo do combate.');
 if(verb==='/treinar-ki'){args=['treinar','ki','|',...args];verb='/ki';}if(verb==='/aprender-ki'){args=['aprender',args[0]||'ki'];verb='/ki';}if(verb==='/usar-ki'){args=['usar',...args];verb='/ki';}if(args[0]==='treinar-ki')args=['treinar','ki','|',...args.slice(1)];
 if(!args.length&&verb==='/ki')return help;
 if(cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');
  if(verb==='/validar-ki'){if(g!==cfg.SHEETS_GROUP_JID||!String(cfg.ADMIN_JIDS||'').split(',').includes(u))fail('Validação exclusiva do administrador em Fichas.');const parts=args.join(' ').split('|').map(x=>x.trim());if(parts.length!==4)fail('Use /validar-ki jogador | ki ou zetten | mentor | evidência da prova (40–1000 caracteres).');const [name,kind,mentor,proof]=parts,matches=Object.entries(s.chars).filter(([id,c])=>id===name||c.name.toLowerCase()===name.toLowerCase());if(matches.length!==1)fail('Informe ID ou nome exato e único.');const [id,c]=matches[0];free(s,id);eligible(c,kind);if(R.medical.blocked(c)||mentor.length<2||mentor.length>100||proof.length<40||proof.length>1000)fail('Personagem indisponível ou mentor/evidência inválidos.');if((c.ki_control?.training?.[kind]||[]).length<3)fail('Exige três treinos em dias distintos.');if(c.ki_control?.proofs?.[kind]||c.ki_control?.learned?.[kind])fail('Prova já validada.');(c.ki_control.proofs ||= {})[kind]={mentor,evidence:proof,admin:u,at:clock().toISOString()};return `Prova de ${kind} de ${c.name} validada. Use /ki aprender ${kind}.`;}
  const c=s.chars[u];if(!c)fail('Crie sua ficha primeiro.');const [action,kind]=args;
  if(['treinar','aprender'].includes(action)){if(g!==cfg.SHEETS_GROUP_JID&&g!==cfg.GRIMOIRE_GROUP_JID)fail('Aprenda e treine em Fichas ou Grimório.');free(s,u);eligible(c,kind);const data=c.ki_control ||= {learned:{},training:{},proofs:{}};if(data.learned[kind])fail('Técnica já aprendida.');if(action==='aprender'){if(args.length!==2||!data.proofs[kind])fail('Exige prova validada pelo administrador.');data.learned[kind]={at:clock().toISOString()};return `Disciplina de Ki: ${kind} aprendida.`;}const description=args.slice(2).join(' ').replace(/^\|\s*/,'');if(description.length<40||description.length>1000)fail('Descreva o treino em 40–1000 caracteres.');const training=data.training[kind] ||= [];if(training.some(t=>t.day===R.day()))fail('Treino desta técnica já registrado hoje.');if(training.length>=3)fail('Três treinos concluídos; aguarde a validação da prova.');training.push({day:R.day(),description});return `Treino de ${kind}: ${training.length}/3 dias. Sem XP ou bônus automático.`;}

 const e=g===cfg.ARENA_GROUP_JID?s.arena?.encounter:g===cfg.DUNGEON_GROUP_JID?s.dungeons?.encounter:g===cfg.ADVENTURE_GROUP_JID?s.encounter:null;
 if(g===cfg.ARENA_GROUP_JID&&cfg.ARENA_ENABLED!=='true')fail('Arena desativada.');
 if(!e||e.outcome||!e.members?.includes(u)||e.ki_control_version!==1||e.phase&&e.phase!=='combat')fail('Use em um combate novo do qual participa.');
 R.own(e,s.chars,u);const k=['básico','basico'].includes(kind)?'ki':kind;eligible(c,k);const x=state(e,u);
 if(action!=='usar'||args.length!==2||!c.ki_control?.learned?.[k])fail('Use /ki usar basico|zetten; exige aprendizado da técnica.');
 if(!x||e.turn_action||x.used[k])fail('Ação já usada ou técnica indisponível neste encontro.');const cost=k==='zetten'?100:0;if(cost>0&&c.mana<=cost)fail('Exige '+cost+' mana e pelo menos 1 restante.');c.mana-=cost;x.used[k]=true;x[k]={until:x.turns+(k==='ki'?1:3)};e.turn_action=true;e.actions[u]={action:'ki',technique:k};(e.ki_control_log ||= []).push({actor:u,event:k,round:e.round,cost});if(e.arena_version===1)e.last_activity=clock().getTime();return status(e,u,c)+' Use /fim.';
 }
 return {commands,command,turn,cleanup,defense,consume,status,help};
}
if(typeof module!=='undefined')module.exports={createKiControl};
