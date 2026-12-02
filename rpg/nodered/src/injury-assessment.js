/* Avaliação numérica de dano. Não ativa morte ou internação no combate.
 * A política será integrada após definição dos critérios da campanha. */
function assessInjury(hp,maxHp,effectiveDamage){
 if(!Number.isFinite(hp)||!Number.isFinite(maxHp)||!Number.isFinite(effectiveDamage)||maxHp<=0||hp<0||hp>maxHp||effectiveDamage<0)throw Error('Valores de dano inválidos.');
 const lost=Math.min(hp,effectiveDamage),remaining=Math.max(0,hp-effectiveDamage),overkill=Math.max(0,effectiveDamage-hp);
 return {hp_before:hp,max_hp:maxHp,effective_damage:effectiveDamage,hp_lost:lost,hp_after:remaining,overkill,knocked_out:hp>0&&remaining===0,massive_by_max_hp:hp>0&&effectiveDamage>=hp+maxHp,massive_by_current_hp:hp>0&&effectiveDamage>=hp*2};
}
if(typeof module!=='undefined')module.exports={assessInjury};
