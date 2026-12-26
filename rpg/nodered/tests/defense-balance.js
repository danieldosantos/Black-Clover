/* Simulação com estratégias simples: melhor ataque esperado e reação disponível.
 * Não representa garantia de vitória nem substitui os pilotos com jogadores. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');const {createRules}=require('../src/rules');const D=require('../src/catalog.json');
const rows=[],samples=100;
for(const size of [1,2,4,8])for(const level of [1,25,65,100])for(const [build,attrs]of [['fisico',['F','D','V']],['magico',['P','I','M']],['hibrido',['D','P','I']]])for(const difficulty of ['normal','dificil']){
 let wins=0,rounds=0,remaining=0,knockouts=0;
 for(let sample=0;sample<samples;sample++){
  let seed=1+sample+level*1000+size*100000;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};const R=createRules(D,()=>new Date('2026-11-07T15:00:00Z'),rng);
  const p={};for(let i=0;i<size;i++){const c=R.create('Mago'+i,'Fogo',attrs);while(c.level<level)R.reward(c,'normal',R.xpNeed(c.level));const points=level===1?1:level<65?3:5;for(const a of attrs)c.stats[a]=points;if(attrs.includes('M')){c.max_mana+=(points-1)*100;c.mana=c.max_mana;}p[String(i)]=c;}
  const e=R.encounter(Object.values(p),difficulty);R.begin(e,p);
  for(let actions=0;actions<1000&&!e.outcome;actions++){
   if(e.pending){const u=e.pending.target,c=p[u],req=Math.max(0,e.pending.speed-(e.pending.boosted?0:1)),rs=e.av['p:'+u];const kind=rs.D.left&&c.stats.D>=req?'esquiva':rs.I.left&&c.stats.I>=req&&c.mana>200?'barreira':'aceitar';R.react(e,p,u,kind);continue;}
   const u=R.current(e).slice(2),c=p[u],target=e.enemies.find(n=>n.hp>0),a=R.defenses(c),d=R.defenses(target);
   if(!e.turn_action){const phys=R.physical(c)*R.hitChance(a.physical_attack,d.physical_defense),mag=c.mana>100?R.magic(c)*R.hitChance(a.magic_attack,d.magic_defense):0;let action=mag>=phys?'magia':'atacar';if(action==='atacar'&&Math.abs(e.positions['p:'+u]-e.positions['e:'+target.id])>2){const old=e.positions['p:'+u],dest=e.positions['e:'+target.id],stride=6+2*c.stats.D;R.move(e,p,u,old+Math.max(-stride,Math.min(stride,dest-old)));if(Math.abs(e.positions['p:'+u]-dest)>2){R.endTurn(e,p,u);continue;}}R.act(e,p,u,action,target.id);}
   if(!e.outcome&&!e.pending&&R.current(e)==='p:'+u)R.endTurn(e,p,u);
  }
  if(!e.outcome)throw Error('Simulação bloqueada');if(e.outcome==='vitória')wins++;if(Object.values(p).some(c=>c.hp===0||c.mana===0))knockouts++;rounds+=e.round;remaining+=Object.values(p).reduce((n,c)=>n+c.hp,0)/Object.values(p).reduce((n,c)=>n+c.max_hp,0);
 }
 rows.push({size,level,build,difficulty,samples,win_rate:wins/samples,incapacitation_rate:knockouts/samples,mean_rounds:Number((rounds/samples).toFixed(2)),mean_hp_fraction:Number((remaining/samples).toFixed(3))});
}
const result={rules_sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,'../src/rules.js'))).digest('hex'),samples_per_scenario:samples,total_battles:rows.length*samples,scenarios:rows};
fs.writeFileSync(path.join(__dirname,'defense-balance-results.json'),JSON.stringify(result,null,2)+'\n');
for(const difficulty of ['normal','dificil']){const group=rows.filter(r=>r.difficulty===difficulty);console.log(JSON.stringify({difficulty,min_win_rate:Math.min(...group.map(r=>r.win_rate)),max_win_rate:Math.max(...group.map(r=>r.win_rate)),worst:group.toSorted((a,b)=>a.win_rate-b.win_rate).slice(0,4)}));}
console.log('Batalhas simuladas:',result.total_battles);
