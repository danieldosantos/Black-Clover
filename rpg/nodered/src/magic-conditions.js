/* A versão fica no encontro: propriedades atuais não mudam combates já iniciados. */
function createMagicConditions(R,random=Math.random,D={}){
 const legacy=(typeof createLegacyMagicConditions==='function'?createLegacyMagicConditions:require('./legacy-magic-conditions').createLegacyMagicConditions)(R,random,D);
 const unique=(typeof createUniqueMagic==='function'?createUniqueMagic:require('./unique-magic').createUniqueMagic)(R,D,random);
 function info(element){if(R.nature?.find(element))return 'Nos novos encontros, manifestações de afinidade NV1/30/60/90 podem aplicar apenas as condições explicitamente registradas. Mesmas condições não somam penalidades nem dano gradual. Consulte /afinidade.';if(D.INDIVIDUAL_AFFINITIES?.[element])return 'Nos novos encontros, a propriedade individual é voluntária: consulte /afinidade. Jogadores não recebem segunda ativação automática ao acertar. Criaturas mantêm seus traços próprios registrados no encontro. As 19 condições continuam nas técnicas; encontros anteriores conservam seus snapshots.';const x=D.MAGIC_AUTOMATIC_EFFECTS?.[element];return x?`Propriedade exclusiva v2: ${x.name}. ${x.program?.some(o=>o.op==='dot')?'Nos novos combates, o dano gradual é aplicado somente pelas técnicas que o declaram.':x.description}\nAs 19 condições não são propriedades passivas em novos combates; consulte /tecnica ID. Parcelas próprias de bônus, recursos e terreno continuam distintas.\nGatilho: acerto mágico com dano efetivo (Antimagia também admite físico). Recarga: ${x.cooldown} rodadas por autor; primeiro alvo elegível de área. ${x.save?'Efeitos hostis permitem d20 + '+x.save+' + treinamento contra 10 + Poder + treinamento; natural 20 resiste e 1 falha.':'Propriedade de benefício próprio/aliado, sem resistência hostil.'}\nEstados duram até dois turnos próprios, salvo indicação; não acumulam nem renovam. /acao limpar remove os estados deste módulo. Sem ação extra, cura de HP ou liberação de referências restritas. Encontros anteriores à v2 conservam suas regras.`:'Atributo fora do catálogo de propriedades.';}
 return {
  after:(e,roll,actor,target,party={})=>(unique.enabled(e)?unique.after(e,roll,actor,target,party):legacy.after(e,roll,actor,target,party))+R.battleConditions.enemyAfter(e,party,roll,actor,target),
  start:(e,...args)=>unique.enabled(e)?unique.start(e,...args):legacy.start(e,...args),
  modifiers:(e,source,target,kind,meta={})=>unique.enabled(e)?unique.modifiers(e,source,target,kind,meta):{accuracy:kind==='magic'?legacy.accuracy(e,source,target):0,cover:0,raw:0,defense:0},
  accuracy:(e,source,target)=>unique.enabled(e)?unique.modifiers(e,source,target,'magic').accuracy:legacy.accuracy(e,source,target),
  stride:(e,...args)=>unique.enabled(e)?unique.stride(e,...args):legacy.stride(e,...args),
  absorb:(e,t,n,kind)=>R.nature.absorb(e,t,R.battleConditions.absorb(e,t,unique.enabled(e)?unique.absorb(e,t,n,kind):legacy.absorb(e,t,n)),kind),
  clear:(e,t,type)=>{if(!type)R.nature?.materials.clearPersonal(e,t);return unique.enabled(e)?unique.clear(e,t,type?[type]:null):legacy.clear(e,t,type);},
  active:(e,t,type)=>unique.enabled(e)?unique.usable(e,t).find(x=>x.op===type||x.tag===type)||null:legacy.active(e,t,type),
  onMove:(e,t)=>{if(unique.enabled(e))unique.onMove(e,t);R.battleConditions.onMove(e);R.nature.onMove(e,t);},status:e=>unique.enabled(e)?unique.status(e):legacy.status(e),info,catalog:D.MAGIC_AUTOMATIC_EFFECTS,unique,legacy
 };
}
if(typeof module!=='undefined')module.exports={createMagicConditions};
