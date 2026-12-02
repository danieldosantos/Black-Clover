/* Adaptador genérico de cache Redis. Toda regra de jogo permanece nos Function nodes. */
module.exports=function(RED){
 let redis;try{redis=require('redis');}catch{redis=require(require('node:path').join(RED.settings.userDir,'node_modules/redis'));}const {createClient}=redis;const clients=new Map();let activeNodes=0;
 function cached(url){let entry=clients.get(url);if(!entry){const client=createClient({url,socket:{connectTimeout:500,reconnectStrategy:false},disableOfflineQueue:true});client.on('error',()=>{});entry={client,connecting:null};clients.set(url,entry);}return entry;}
 function ContextCache(config){RED.nodes.createNode(this,config);const node=this;activeNodes++;
  node.on('input',async(msg,send,done)=>{send=send||node.send.bind(node);const cache=msg.rpgCache||{};try{
   if(!cache.url||!cache.key?.startsWith('bc:rpg:story:')||cache.key.length>220)throw Error('disabled');
   if(cache.operation==='del'&&cache.keys&&(!Array.isArray(cache.keys)||cache.keys.length>128||cache.keys.some(k=>typeof k!=='string'||!k.startsWith('bc:rpg:story:')||k.length>220)))throw Error('invalid keys');
   const entry=cached(cache.url),client=entry.client;
   if(!client.isOpen){if(!entry.connecting)entry.connecting=client.connect().finally(()=>{entry.connecting=null;});await entry.connecting;}
   const op=cache.operation==='del'?client.del(cache.keys||cache.key):cache.operation==='set'?client.set(cache.key,cache.value,{EX:1800}):client.get(cache.key);
   let timer;const result=await Promise.race([op,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),500);})]).finally(()=>clearTimeout(timer));
   cache.value=cache.operation==='set'?cache.value:result;cache.hit=typeof cache.value==='string';cache.available=true;node.status({fill:'green',shape:'dot',text:cache.operation==='set'?'contexto em cache':cache.hit?'contexto Redis':'consultar PostgreSQL'});
  }catch{cache.hit=false;cache.value=null;cache.available=false;node.status({fill:'yellow',shape:'ring',text:'cache indisponível; PostgreSQL'});}delete cache.url;msg.rpgCache=cache;send(msg);if(done)done();});
  node.on('close',()=>{activeNodes--;if(!activeNodes){for(const {client}of clients.values())if(client.isOpen)client.disconnect().catch(()=>{});clients.clear();}});
 }
 RED.nodes.registerType('rpg-context-cache',ContextCache);
};
