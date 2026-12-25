/* Vigia a sessão do WhatsApp na Evolution. Após falha na primeira conexão (ex.: boot sem rede)
 * a Evolution não tenta de novo sozinha; aqui a reconexão é pedida com espera crescente.
 * Sessão que exige QR Code não é insistida: aguarda pareamento manual. */
const WHATSAPP_FRESH_MS=35000;
function observeWhatsapp(previous,statusCode,payload,now){
 const state=statusCode>=200&&statusCode<300?String(payload?.instance?.state||'unknown'):'unavailable';
 if(state==='open')return {next:{state,online:true,at:now},connect:false};
 const next={...previous,state,online:false,at:now,since:previous?.online===false?previous.since:now};
 // Duas leituras seguidas evitam disputar com a reconexão da própria Evolution.
 next.closed=state==='close'?(previous?.closed||0)+1:0;
 const connect=next.closed>=2&&!next.needs_qr&&now>=(next.next_attempt||0);
 if(connect){next.attempts=(next.attempts||0)+1;next.next_attempt=now+Math.min(300000,15000*2**Math.min(next.attempts,5));}
 return {next,connect};
}
function whatsappConnectResult(previous,statusCode,payload){
 const qr=payload?.qrcode||payload;
 return {...previous,needs_qr:statusCode>=200&&statusCode<300&&Boolean(qr?.base64||qr?.code)};
}
/* Sem leitura recente (inclusive logo após reiniciar) o prazo dos turnos fica parado. */
function turnsPaused(connection,now){return !(connection?.online===true&&now-connection.at<=WHATSAPP_FRESH_MS);}
if(typeof module!=='undefined')module.exports={observeWhatsapp,whatsappConnectResult,turnsPaused};
