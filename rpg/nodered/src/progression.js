/* Curva de XP do nível 1 ao 100: exigência crescente e XP fixo por missão. */
function createProgression(){
 const round=n=>Math.round(n/5)*5,base=level=>50+5*level;
 const wins=L=>L<=10?1:L<=30?2:L<=50?3:L<=70?5:L<=90?8:12,reference=L=>L<10?Math.min(L,5):Math.floor(L/10)*10;
 const table=[0,40];
 for(let L=2;L<=100;L++){const raw=L<10?base(reference(L)):round(wins(L)*base(reference(L))*(.9+.2*(L%10)/9));table[L]=L<=5?raw:Math.max(table[L-1]+5,raw);}
 const need=level=>table[Math.max(1,Math.min(100,level))];
 const gap=(level,minimum)=>{const d=level-minimum;return d<=10?1:d<=20?.6:d<=30?.3:.1;};
 // minimum: nível mínimo da missão; sem ele, o valor acompanha o nível do personagem.
 function value(c,percent,minimum=null,companions=0){
  if(!c||c.level>=100||!(percent>0))return 0;
  const fixed=Number.isFinite(minimum)&&minimum>0,level=fixed?minimum:c.level;
  return Math.max(5,round(base(level)*percent/100*(fixed?gap(c.level,minimum):1)*(1+.05*Math.min(4,Math.max(0,companions)))));
 }
 // Fichas da regra antiga (nível × 3) mantêm o nível e a mesma porcentagem de avanço.
 function convert(c){
  if(c.xp_curve===2)return;
  c.mission_xp=c.level>=100?0:Math.min(need(c.level)-1,Math.floor((c.mission_xp||0)/(c.level*3)*need(c.level)));c.xp_curve=2;
 }
 function migrate(s){
  if(!Object.values(s?.chars||{}).some(c=>c.xp_curve!==2))return s;
  const out=JSON.parse(JSON.stringify(s));Object.values(out.chars).forEach(convert);return out;
 }
 return {need,base,gap,value,convert,migrate};
}
if(typeof module!=='undefined')module.exports={createProgression};
