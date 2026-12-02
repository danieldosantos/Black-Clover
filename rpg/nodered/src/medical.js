/* Regras clínicas fictícias da campanha. Não são orientação médica real. */
function createMedical(clock=()=>new Date()){
 const assess=typeof assessInjury==='function'?assessInjury:require('./injury-assessment').assessInjury;
 const now=()=>clock().getTime(),copy=x=>JSON.parse(JSON.stringify(x));
 const blocked=c=>c?.medical?.status==='dead'||(c?.medical?.status==='hospitalized'&&now()<c.medical.release_at);
 const stamp=t=>new Date(t).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo',hour12:false});
 function hit(e,c,hit,hpBefore,damage){if(e.medical_version!==1||hpBefore<=0)return '';const report=assess(hpBefore,c.max_hp,damage);if(hit.roll)Object.assign(hit.roll,{effective_damage:report.effective_damage,overkill:report.overkill,hp_before:hpBefore,max_hp:c.max_hp});if(!report.knocked_out)return '';
  if(c.medical?.status==='dead'||c.medical?.status==='hospitalized')return '';
  const lethal=hit.intent==='letal'&&e.arena_version!==1,dead=lethal&&report.massive_by_max_hp,severe=report.effective_damage>=c.max_hp*.75||report.overkill>=c.max_hp*.25;
  const hours=dead?0:severe?48:24,entered=now(),id='ME-'+String((c.medical_sequence||0)+1).padStart(6,'0');c.medical_sequence=(c.medical_sequence||0)+1;
  const diagnosis=dead?'Ferimento fatal por dano massivo.':`${severe?'Lesões graves':'Lesões moderadas'} por ${hit.kind==='físico'?'trauma físico':'impacto mágico'}, com incapacidade de continuar o combate.`;
  const record={id,version:1,status:dead?'dead':'hospitalized',entered_at:entered,release_at:dead?null:entered+hours*3600000,hours,diagnosis,intent:e.arena_version===1?'nao-letal':hit.intent||'nao-letal',report,source_enemy:hit.enemy??null,context:e.arena_version===1?'arena':e.dungeon_run?'masmorra':'aventura',encounter_name:e.setting||'Combate'};
  c.medical=record;(c.medical_history ||= []).push(copy(record));c.condition=dead?'morto':severe?'internado — grave':'internado — moderado';c.defeat_intent=record.intent;(e.medical_removed ||= []).push(hit.target);
  return dead?`${c.name} morreu: dano efetivo ${damage}, limite fatal ${hpBefore+c.max_hp}.`:`${c.name} encaminhado à enfermaria por ${hours} horas. ${diagnosis} Alta prevista: ${stamp(record.release_at)} (São Paulo); cura não antecipa a alta.`;
 }
 function restore(c){c.hp=Math.floor(c.max_hp*((c.exhaustion?.level||0)>=4?.5:1));c.mana=c.max_mana;delete c.condition;delete c.defeat_intent;}
 function finish(s,u,at){const c=s.chars[u],m=c?.medical;if(!m||m.status!=='hospitalized')return null;m.status='released';m.discharged_at=at;restore(c);const record=c.medical_history?.find(x=>x.id===m.id);if(record)Object.assign(record,copy(m));return m;}
 function advance(s){const released=[];for(const [u,c]of Object.entries(s.chars)){const m=c.medical;if(m?.status==='hospitalized'&&now()>=m.release_at){finish(s,u,m.release_at);released.push(u);}}return released;}
 function discharge(s,u){const c=s.chars?.[u],m=c?.medical;if(!m||m.status!=='hospitalized')return '';finish(s,u,now());return `🏥 Alta administrativa\n${c.name} recebeu alta antecipada. HP e mana restaurados; comandos liberados. Não retorna ao combate do qual foi retirado.`;}
 function notifications(before,after,cfg){const result=[];for(const [u,c]of Object.entries(after.chars)){const previous=before.chars[u]?.medical_history||[];for(const m of c.medical_history||[]){const old=previous.find(x=>x.id===m.id);if(!old){const dead=m.status==='dead',jid=dead?cfg.ANNOUNCEMENT_GROUP_JID:cfg.INFIRMARY_GROUP_JID;const body=dead?`⚫ Comunicado do Reino — morte de personagem\n${c.name} morreu em ${m.encounter_name}.\nData: ${stamp(m.entered_at)} (São Paulo).\n${m.diagnosis}\nDano após defesas: ${m.report.effective_damage}; HP antes: ${m.report.hp_before}/${m.report.max_hp}; excesso: ${m.report.overkill}.\nA ficha permanece registrada e bloqueada.`:`🏥 Entrada na Enfermaria\nPersonagem: ${c.name}\nEntrada: ${stamp(m.entered_at)} (São Paulo).\nCondições clínicas fictícias: ${m.diagnosis}\nDano após defesas: ${m.report.effective_damage}; HP antes: ${m.report.hp_before}/${m.report.max_hp}; excesso: ${m.report.overkill}.\nInternação: ${m.hours} horas.\nAlta prevista: ${stamp(m.release_at)} (São Paulo).\nComandos do jogador ficam ignorados até a alta; administradores reconhecidos mantêm os comandos liberados. Magia de cura não reduz esse prazo.`;if(jid)result.push({key:`medical:${u}:${m.id}:entry`,jid,body,agent:'medical'});}
    if(m.status==='released'&&old?.status==='hospitalized'&&cfg.INFIRMARY_GROUP_JID)result.push({key:`medical:${u}:${m.id}:release`,jid:cfg.INFIRMARY_GROUP_JID,body:`🏥 Alta da Enfermaria\n${c.name} recebeu alta em ${stamp(m.discharged_at||m.release_at)} (São Paulo).${m.discharged_at&&m.discharged_at<m.release_at?'\nAlta administrativa antecipada.':''}\nHP e mana restaurados; comandos liberados. Não retorna ao combate do qual foi retirado.`,agent:'medical'});
   }}return result;}
 return {hit,advance,notifications,blocked,stamp,discharge};
}
if(typeof module!=='undefined')module.exports={createMedical};
