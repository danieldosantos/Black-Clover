function readAlignment(records){
 const normalize=text=>String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const protection={proteger:'proteção',evacuar:'evacuação',socorrer:'socorro',resgatar:'resgate',escoltar:'escolta'};
 const episodes=new Map();
 for(const record of records||[]){
  if(!record.session)continue;
  const input=normalize(record.input).trim();
  const signals=[];
  const command=input.match(/^\/([a-z]+)(?:\s|$)/)?.[1];
  if(record.kind==='mechanical'&&Object.hasOwn(protection,command)&&
    new RegExp('^.+: /'+command+'\\s+— d20','im').test(String(record.body||''))){
   signals.push(['moral',2,'Empenhou-se em '+protection[command]+' durante a missão.']);
  }
  if(record.kind==='player_intent'&&/^\/cena\s/.test(input)){
   const scene=input.replace(/^\/cena\s+/,'').replace(/^(?:alvo|inimigo)\s+#?\d+\s*:?\s*/,'').replace(/^["“]/,'');
   if(/^(?:eu )?(?:protejo|socorro|resgato|evacuo|escolto|poupo)\s+(?:os? |as? |uma? )?(?:civis|feridos|inocentes|viajantes|refens|rendido|prisioneiro)\b/.test(scene))
    signals.push(['moral',1,'Interpretou uma ação de proteção ou clemência.']);
   if(/^(?:eu )?(?:ataco|abandono|roubo|executo)\s+(?:os? |as? |uma? )?(?:civis|feridos|inocentes|refens|prisioneiro rendido)\b/.test(scene))
    signals.push(['moral',-1,'Interpretou uma ação de prejuízo contra pessoas vulneráveis.']);
   if(/^(?:eu )?(?:cumpro|mantenho|honro)\s+(?:a |o |minha |meu )?(?:promessa|juramento|ordem|pacto|compromisso)\b/.test(scene))
    signals.push(['order',1,'Interpretou o cumprimento de uma ordem ou compromisso.']);
   if(/^(?:eu )?(?:desobedeco|desafio|desrespeito|ignoro)\s+(?:a |as |uma )?(?:ordem|ordens|autoridade|leis|lei)\b/.test(scene))
    signals.push(['order',-1,'Interpretou uma decisão de desafiar uma ordem ou autoridade.']);
  }
  if(!signals.length)continue;
  const episode=episodes.get(record.session)||{title:record.title,axes:{}};
  for(const [axis,value,reason] of signals){
   const side=Math.sign(value);
   const previous=episode.axes[axis]?.[side];
   if(!previous||Math.abs(previous.value)<Math.abs(value)){
    (episode.axes[axis] ||= {})[side]={value,reason};
   }
  }
  episodes.delete(record.session);
  episodes.set(record.session,episode);
 }
 const recent=[...episodes.values()].reverse();
 function axis(key,labels){
  const entries=recent.filter(e=>e.axes[key]).slice(0,12);
  const scores=entries.map(e=>Object.values(e.axes[key]).reduce((sum,f)=>sum+f.value,0));
  const total=scores.reduce((sum,v,i)=>sum+v*(i<4?2:1),0);
  const enough=entries.length>=2;
  return {label:enough?labels[total>=3?0:total<=-3?2:1]:'Em formação',count:entries.length,strong:enough&&entries.length>=4&&Math.abs(total)>=6};
 }
 const order=axis('order',['Leal','Neutro','Caótico']),moral=axis('moral',['Bom','Neutro','Mau']);
 return {order,moral,recent};
}
function explainAlignment(records){
 const {order,moral,recent}=readAlignment(records);
 const formed=order.count>=2&&moral.count>=2;
 const label=formed?(order.label==='Neutro'&&moral.label==='Neutro'?'Neutro Puro':order.label+' e '+moral.label):'Em formação';
 const evidence=recent.slice(0,4).map(e=>{
  const title=String(e.title||'Cena da campanha').replace(/[\r\n<>]/g,' ').slice(0,90);
  return '• '+title+' — '+Object.values(e.axes).flatMap(Object.values).map(x=>x.reason).join(' ');
 });
 return [`Tendência atual — ${label}`,`Ordem — ${order.label} · ${order.count} episódio(s)`,`Moral — ${moral.label} · ${moral.count} episódio(s)`,
  formed?'Confiança '+(order.strong&&moral.strong?'alta':'moderada')+'.':'O alinhamento completo surge quando há evidência nos dois eixos.',
  evidence.length?'\nEpisódios registrados\n'+evidence.join('\n'):'\nAinda há poucas escolhas registradas para uma leitura.'].join('\n');
}
function knownAlignment(records,witness,session){
 const seen=(records||[]).filter(r=>session?
  r.session===session&&r.enemies?.some(id=>String(id)===String(witness)):
  r.npcs?.some(id=>id===witness));
 const {order,moral,recent}=readAlignment(seen);
 const last=key=>Object.values(recent.find(episode=>episode.axes[key])?.axes[key]||{}).reduce((sum,x)=>sum+x.value,0);
 return {order:order.count>=2?order.label:last('order')>0?'Leal':last('order')<0?'Caótico':null,
  moral:moral.count>=2?moral.label:last('moral')>0?'Bom':last('moral')<0?'Mau':null,
  observedProtection:recent.some(episode=>episode.axes.moral?.[1]?.value===2)};
}
if(typeof module!=='undefined')module.exports={explainAlignment,knownAlignment};
