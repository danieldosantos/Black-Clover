/* Cada entrada é um efeito de uma técnica conhecida, não um poder passivo do atributo. */
function createTechniqueConditionSources(D){
 const spells=[];
 function add(elements,ids,condition,save,duration,trigger='hit_save',extras={}){for(const element of elements)for(const technique of ids){const t=D.SPECIALIZED_TECHNIQUES.find(t=>t.id===technique);if(!t)throw Error('Fonte de condição sem técnica: '+technique);spells.push({key:technique+':'+element+':'+condition,technique,element,condition,minimum_level:t.level,save,duration,trigger,repeat_save:null,break_on_damage:null,...extras});}}
 add(['Fogo'],['G12','G21','G28','G33'],'queimando','V',2,'damage_save',{sequence:[25,25]});
 add(['Corte','Espadas'],['G20','G25','G32'],'sangrando','V',2,'damage_save',{sequence:[20,20]});
 add(['Espinheiros'],['G12','G52','G60'],'sangrando','V',2,'damage_save',{sequence:[10,15]});
 add(['Veneno','Plantas Venenosas'],['G12','G53','G61'],'envenenado','V',2,'damage_save',{sequence:[10,20]});
 add(['Areia','Fumaça','Cinzas'],['G55'],'cego','V',2,'save',{replace_ops:['attack','accuracy_down'],repeat_save:'end'});
 add(['Som'],['G15','G58'],'surdo','V',2,'hit_save',{repeat_save:'end'});
 add(['Sangue'],['G57','G61'],'sangrando','V',2,'damage_save',{sequence:[25,25]});
 add(['Gelo','Cunhas de Gelo','Neve'],['G58','G64'],'congelado','F',2,'hit_save',{repeat_save:'end'});
 add(['Gelo','Cunhas de Gelo','Neve'],['G60'],'congelado','F',2,'save',{replace_ops:['attack','root'],repeat_save:'end'});
 add(['Raio'],['G63','G67'],'paralisado','V',1,'hit_save',{repeat_save:'end'});
 add(['Tempo'],['G64','G67'],'atordoado','V',1,'hit_save',{repeat_save:'end'});
 add(['Gravidade'],['G57','G59'],'caido','D',2,'hit_save',{until_countered:true});
 add(['Correntes'],['G57','G60'],'agarrado','F',2,'hit_save',{tether_range:20});
 add(['Fios','Plantas'],['G60'],'contido','D',2,'save',{replace_ops:['attack','root'],repeat_save:'end'});
 add(['Fios','Plantas'],['G67'],'contido','D',2,'hit_save',{repeat_save:'end'});
 add(['Trevas','Sombras'],['G58','G63'],'amedrontado','I',2,'hit_save',{repeat_save:'end'});
 add(['Sonhos'],['G63'],'inconsciente','I',1,'hit_save',{repeat_save:'end',break_on_damage:'any'});
 add(['Memória','Canção'],['G58'],'enfeiticado','I',2,'hit_save',{repeat_save:'end',break_on_damage:'source'});
 add(['Alma'],['G63'],'enfeiticado','I',2,'hit_save',{repeat_save:'end',break_on_damage:'source'});
 add(['Pedra','Rocha','Transmutação'],['G64'],'petrificado','V',1,'hit_save',{repeat_save:'end'});
 add(['Selamento'],['G63'],'incapacitado','I',1,'hit_save',{repeat_save:'end'});
 add(['Palavras'],['G58'],'silenciado','I',2,'hit_save',{repeat_save:'end'});
 add(['Maldições'],['G63','G65'],'exaustao','V',1,'hit_save');
 add(['Luz','Sombras','Trevas','Névoa','Espelhos','Permeação'],['G75','G81'],'invisivel',null,1,'self',{break_on_attack:true});
 // As técnicas de contenção já declaram seu próprio teste; fora das substituições acima usam Contido.
 for(const t of D.SPECIALIZED_TECHNIQUES.filter(t=>t.program.some(x=>x.op==='root')))spells.push({key:t.id+':root',technique:t.id,element:null,condition:'contido',minimum_level:t.level,save:t.program.find(x=>x.op==='root').save||'V',duration:2,trigger:t.program.some(x=>x.op==='attack')?'hit_save':'save',repeat_save:'end',replace_ops:['root'],fallback:true});
 return {version:2,spells};
}
if(typeof module!=='undefined')module.exports={createTechniqueConditionSources};
