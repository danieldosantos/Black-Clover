/* Visão somente leitura das patentes e cargos. As regras de /nomear continuam decidindo a nomeação. */
function promotionsView(s,RANKS,OFFICES,names={}){
 const labels={'vice-capitao':'Vice-capitão',capitao:'Capitão','rei-mago':'Rei Mago'},offices=s.offices||{},owner=u=>s.chars?.[u]?.name||null,squad=id=>s.squads?.[id]?.name||names[id]||id||'Sem esquadrão';
 const runs=Object.values(s.quest_runs||{}).filter(r=>r.status==='completed'&&!r.rewards?.personal_awakening).sort((a,b)=>String(b.completed_at||'').localeCompare(String(a.completed_at||'')));
 const history=[],players=Object.entries(s.chars||{}).map(([uid,c])=>{
  const rank=c.career?.rank||0,next=RANKS[rank+1],merits=c.merits||0,dead=c.medical?.status==='dead',busy=!!(s.encounter&&!s.encounter.outcome&&s.encounter.members?.includes(uid)),unique=Object.values(s.chars).filter(x=>x.name.toLocaleLowerCase()===c.name.toLocaleLowerCase()).length===1;
  for(const h of c.career?.promotion_history||[])history.push({uid,name:c.name,type:'Patente',label:RANKS[h.rank]?.[0]||'Patente',at:h.at});
  for(const h of c.career?.office_history||[])history.push({uid,name:c.name,type:'Cargo',label:labels[h.office]+(h.office==='rei-mago'?'':' · '+squad(h.squad)),at:h.at});
  const posts=Object.entries(OFFICES).map(([id,q])=>{
   const missing=[],mine=runs.filter(r=>r.eligible_members?.includes(uid)),run=mine.find(r=>r.rewards?.min_level>=q.run),holder=offices[id==='rei-mago'?id:id+':'+c.squad];
   if((OFFICES[c.office]?.order||0)>=q.order)return {id,label:labels[id],held:c.office===id,ready:false,missing:[c.office===id?'Já ocupa este cargo':'Já ocupa cargo superior']};
   if(!c.squad)missing.push('Entrar em um esquadrão');if(c.level<q.level)missing.push('Faltam '+(q.level-c.level)+' níveis (NV'+q.level+')');if(rank<q.rank)missing.push('Patente '+RANKS[q.rank][0]);if(merits<q.merits)missing.push('Faltam '+(q.merits-merits)+' méritos');if(!run)missing.push('Vitória em missão NV'+q.run+'+');
   if(id==='rei-mago'){if(c.office!=='capitao')missing.push('Ser capitão');if(!c.career?.sagas?.sucessao)missing.push('Saga de sucessão');if(mine.filter(r=>r.rewards?.min_level>=41).length<3)missing.push('Três vitórias em missões NV41+');}
   if(holder)missing.push('Vaga ocupada por '+(owner(holder)||'personagem removido'));if(busy)missing.push('Encerrar o encontro ativo');if(dead)missing.push('Personagem morto');if(!unique)missing.push('Nome repetido na campanha');
   return {id,label:labels[id],held:false,ready:!missing.length,missing,run_id:missing.length?null:run.id};
  });
  return {uid,name:c.name,squad:squad(c.squad),level:c.level,merits,rank:RANKS[rank]?.[0],office:labels[c.office]||null,next:next?{name:next[0],levels:Math.max(0,next[1]-c.level),merits:Math.max(0,next[2]-merits)}:null,posts};
 }).sort((a,b)=>b.level-a.level||a.name.localeCompare(b.name,'pt-BR'));
 const ids=[...new Set([...Object.keys(names),...Object.keys(s.squads||{})])];
 return {players,king:owner(offices['rei-mago']),vacancies:ids.map(id=>({id,name:squad(id),captain:owner(offices['capitao:'+id]),vice:owner(offices['vice-capitao:'+id])})),history:history.sort((a,b)=>String(b.at).localeCompare(String(a.at))).slice(0,100)};
}
if(typeof module!=='undefined')module.exports={promotionsView};
