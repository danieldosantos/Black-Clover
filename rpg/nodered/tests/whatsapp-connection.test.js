const assert=require('node:assert/strict');
const {observeWhatsapp,whatsappConnectResult,turnsPaused}=require('../src/whatsapp-connection');
const {createRules}=require('../src/rules'),catalog=require('../src/catalog.json');
const read=state=>({instance:{state}});
{ // Queda na subida: reconecta na segunda leitura e espera cada vez mais.
 let s,t=1e6;const tries=[];
 assert(turnsPaused(undefined,t));
 for(let i=0;i<200;i++,t+=10000){const r=observeWhatsapp(s,200,read('close'),t);s=r.next;if(r.connect)tries.push(i);}
 assert.equal(tries[0],1);const gaps=tries.slice(1).map((x,i)=>x-tries[i]);
 assert(gaps.every((g,i)=>!i||g>=gaps[i-1]));assert.equal(gaps.at(-1),30);assert.equal(s.since,1e6);
 s=observeWhatsapp(s,200,read('open'),t).next;
 assert(!turnsPaused(s,t+35000));assert(turnsPaused(s,t+35001));assert(!s.attempts);
}
{ // QR Code, reconexão própria e Evolution indisponível não geram insistência.
 let s=whatsappConnectResult({online:false,closed:2},200,{base64:'x',code:'y'});assert(s.needs_qr);
 for(let i=1;i<99;i++){const r=observeWhatsapp(s,200,read('close'),i*1e6);s=r.next;assert(!r.connect);}
 assert(!observeWhatsapp(s,200,read('open'),1).next.needs_qr);
 assert(!whatsappConnectResult({},200,{count:0}).needs_qr);
 s=undefined;for(const x of ['close','connecting','close','connecting']){const r=observeWhatsapp(s,200,read(x),1);s=r.next;assert(!r.connect);}
 for(let i=0;i<9;i++){const r=observeWhatsapp(s,'ECONNREFUSED','erro',i);s=r.next;assert(!r.connect&&!s.online);}
}
{ // Prazo pausado: ninguém perde a vez, e volta com 3 minutos inteiros e um só aviso.
 let now=Date.parse('2026-12-05T19:00:00Z');const u='111@lid';
 const cfg={RULESET_APPROVED:'true',ADMIN_JIDS:u,ADVENTURE_GROUP_JID:'a',COMBAT_VERSION:'2'},off={...cfg,TURNS_PAUSED:true};
 const R=createRules(catalog,()=>new Date(now),()=>.9);let s={chars:{[u]:R.create('Ana','Fogo',['D','P','I'])},lobby:[u]};
 R.ensure(s);s.chars[u].squad='touros-negros';R.questStart(s,'O01',2,'defense-d20-v1');
 s=R.handleTurnClock(s,cfg).state;now+=100000;
 let r=R.handleTurnClock(s,off);assert.equal(r.notifications.length,0);s=r.state;const frozen=JSON.stringify(s);
 now+=600000;r=R.handleTurnClock(s,off);assert.equal(r.notifications.length,0);assert.equal(JSON.stringify(r.state),frozen);
 assert.doesNotMatch(R.handle(s,u,'a','/fim',cfg).reply,/prazo de 3 minutos/);
 r=R.handleTurnClock(s,cfg);assert.equal(r.notifications.length,1);assert.match(r.notifications[0].body,/conexão com o WhatsApp voltou.*Ana/);
 s=r.state;assert.equal(s.turn_deadlines.ADVENTURE.deadline,now+180000);assert(!s.turn_deadlines.ADVENTURE.paused_at);
 now+=179999;assert.equal(R.handleTurnClock(s,cfg).notifications.length,0);
 now+=1;assert(R.handleTurnClock(s,cfg).notifications.some(n=>n.key.startsWith('turn-timeout:')));
 // Oscilação curta não gera aviso; computador desligado além do prazo gera.
 s=R.handleTurnClock(s,off).state;s.turn_deadlines.ADVENTURE.deadline=now+50000;now+=10000;assert.equal(R.handleTurnClock(s,cfg).notifications.length,0);
 now+=3600000;s=R.handleTurnClock(s,off).state;now+=5000;assert.equal(R.handleTurnClock(s,cfg).notifications.length,1);
}
{ // Fluxo gerado: turno pausado sem leitura recente e nós ligados.
 const flow=require('../black-clover-completo.json'),get=id=>flow.find(n=>n.id==='bc-full-'+id);
 const run=(id,msg,store)=>new Function('msg','flow','env','node',get(id).func)(msg,{get:k=>store[k],set:(k,v)=>{store[k]=v;}},{get:k=>({DATABASE_URL:'x',EVOLUTION_URL:'http://e/',EVOLUTION_INSTANCE:'i',EVOLUTION_API_KEY:'k'}[k])},{status(){},warn(){}});
 const store={};assert.equal(run('turn-tick',{},store).rpg.turnsPaused,true);
 assert.equal(run('whatsapp-probe',{},store).url,'http://e/instance/connectionState/i');assert.equal(run('whatsapp-connect',{},store).url,'http://e/instance/connect/i');
 assert.equal(run('whatsapp-observe',{statusCode:200,payload:read('close')},store),null);assert(run('whatsapp-observe',{statusCode:200,payload:read('close')},store));
 run('whatsapp-observe',{statusCode:200,payload:read('open')},store);assert.equal(run('turn-tick',{},store).rpg.turnsPaused,false);
 assert(get('rules-mestre').func.includes('TURNS_PAUSED:msg.rpg.turnsPaused===true'));
}
console.log('Conexão do WhatsApp validada: reconexão com espera, QR Code e pausa dos turnos.');
