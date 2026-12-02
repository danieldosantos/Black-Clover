const megaPrice=250, megaBase=25000, megaLimit=5;
const megaCommands=['/mega','/comprar-bilhete','/meus-bilhetes'];
const megaClock=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'});
function megaDate(now){
 const p=Object.fromEntries(megaClock.formatToParts(now).map(x=>[x.type,Number(x.value)]));
 return {year:p.year,open:p.month===12&&p.day>=15&&(p.day<31||p.hour<21),closed:p.month===12&&p.day===31&&p.hour>=21};
}
function megaTick(s,cfg,now,random){
 if(!cfg.BANK_GROUP_JID||cfg.RULESET_APPROVED!=='true')return [];
 const date=megaDate(now), notices=[];
 const notify=(year,kind,body)=>notices.push({key:'mega-clover:'+year+':'+kind,jid:cfg.BANK_GROUP_JID,agent:'admin',body});
 let available=Number(cfg.TREASURY_AVAILABLE)||0;
 for(const [year,event] of Object.entries(s.mega_editions||{})){
  if(event.status==='closed'||!(Number(year)<date.year||Number(year)===date.year&&date.closed))continue;
  const tickets=Object.entries(s.chars||{}).flatMap(([uid,c])=>(c.mega_tickets?.[year]||[]).map(number=>({uid,number})));
  const prize=megaBase+event.sold*megaPrice;
  if(!event.winner&&tickets.length)event.winner=tickets[Math.floor(random()*tickets.length)].number;
  const ticket=tickets.find(t=>t.number===event.winner);
  if(ticket){
   const c=s.chars[ticket.uid];
   if((c.coins||0)+prize>2147483647)continue;
   c.coins=(c.coins||0)+prize;
   event.paid=prize;
   notify(year,'result','Mega da Virada Clover '+year+' · bilhete '+event.winner+' de '+c.name+'. Prêmio de '+prize+' moedas creditado na carteira.');
  }else{
   event.refunded=prize;
   available+=prize;
   notify(year,'result','Mega da Virada Clover '+year+' encerrada sem bilhete elegível. A reserva e o saldo da edição retornaram ao Tesouro.');
  }
  event.status='closed';
 }
 if(date.open&&!s.mega_editions?.[date.year]&&available>=megaBase){
  (s.mega_editions ||= {})[date.year]={status:'open',sold:0};
  notify(date.year,'open','Mega da Virada Clover aberta! Bilhetes de 250 moedas em /comprar-bilhete, até 5 por jogador. Prêmio inicial de 25.000 moedas mais toda a arrecadação. Sorteio em 31/12 às 21h (São Paulo).');
 }
 return notices;
}
function megaCommand(s,u,text,cfg,now,random){
 const [verb,value,...extra]=text.trim().toLowerCase().split(/\s+/);
 const date=megaDate(now);
 if(extra.length||verb!=='/comprar-bilhete'&&value!==undefined||verb==='/comprar-bilhete'&&value!==undefined&&!/^[1-5]$/.test(value))return {error:true,reply:'Use /comprar-bilhete [1–5], /meus-bilhetes ou /mega.',notifications:[]};
 const c=s.chars?.[u];
 if(verb!=='/mega'&&(!c||c.medical?.status==='dead'))return {error:true,reply:'Crie uma ficha ativa para usar os bilhetes.',notifications:[]};
 const notifications=megaTick(s,cfg,now,random);
 const event=s.mega_editions?.[date.year];
 const tickets=c?.mega_tickets?.[date.year]||[];
 const done=(reply,error=false)=>({reply,error,notifications});
 if(verb==='/meus-bilhetes')return done(tickets.length?'Seus bilhetes de '+date.year+': '+tickets.join(', ')+'.':'Você ainda não tem bilhetes na edição de '+date.year+'.');
 if(verb==='/mega'){
  const status=event?.status==='closed'?(event.paid?'Bilhete sorteado: '+event.winner+'. Prêmio pago: '+event.paid+' moedas.':'Edição encerrada sem bilhete elegível.'):date.open?(event?'Vendas abertas. Prêmio atual: '+(megaBase+event.sold*megaPrice)+' moedas.':'Aguardando reserva de 25.000 moedas do Tesouro.'):'Vendas fechadas.';
  return done('Mega da Virada Clover '+date.year+' · '+status+' Vendas de 15/12 até 31/12 às 21h (São Paulo). Bilhete: 250 moedas, até 5 por ficha. Consulte /meus-bilhetes.');
 }
 if(!date.open||event?.status!=='open')return done('Vendas indisponíveis. Consulte /mega.',true);
 const count=Number(value||1), cost=count*megaPrice;
 if(tickets.length+count>megaLimit)return done('Limite de 5 bilhetes por edição.',true);
 if((c.coins||0)<cost)return done('Moedas insuficientes na carteira.',true);
 const purchased=Array.from({length:count},(_,i)=>event.sold+i+1);
 event.sold+=count;
 c.coins-=cost;
 (c.mega_tickets ||= {})[date.year]=[...tickets,...purchased];
 return done('Compra confirmada por '+cost+' moedas. Seus novos bilhetes de '+date.year+': '+purchased.join(', ')+'.');
}
if(typeof module!=='undefined')module.exports={megaCommands,megaTick,megaCommand};
