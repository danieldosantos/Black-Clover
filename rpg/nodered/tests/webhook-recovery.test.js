const assert = require('node:assert/strict');
const flow = require('../black-clover-completo.json');
const {createHash} = require('node:crypto');
const nodeFunction = id => new Function('msg',flow.find(node=>node.id==='bc-full-'+id).func);
const check = nodeFunction('webhook-recovery-check');
const forward = nodeFunction('webhook-recovery-forward');
const now = Math.floor(Date.now()/1000);
const data = (id,text,age,extra={}) => ({
  key:{id,remoteJid:'s@g.us',participant:'123@lid',fromMe:false,...extra},
  message:{conversation:text},messageTimestamp:now-age,
});
const hash = id => createHash('sha256').update('clover:s@g.us:'+id).digest('hex');
const messages = [
  data('late','/treinar P Exercício de teste',8),
  data('earlier','/ficha',15),
  data('earlier','/ficha',15),
  data('number','2',9),
  data('fresh','/ficha',1),
  data('expired','/ficha',40),
  data('bot','/ficha',10,{fromMe:true}),
  data('foreign','/ficha',10,{remoteJid:'other@g.us'}),
  data('plain','Boa noite',10),
];
const msg=check({statusCode:200,payload:{messages:{records:messages}},_rpgCfg:{SHEETS_GROUP_JID:'s@g.us',EVOLUTION_INSTANCE:'clover'}});
assert.deepEqual(msg.params,[[hash('earlier'),hash('number'),hash('late')]]);
const [recovered]=forward({...msg,payload:[{candidate:hash('earlier')},{candidate:hash('late')}]});
assert.deepEqual(recovered.map(x=>x.payload.data.key.id),['earlier','late']);
assert(recovered.every(x=>x.rpgInternal&&x.payload.event==='messages.upsert'&&x.payload.instance==='clover'));
assert.equal(forward({...msg,payload:[]}),null);
assert.equal(check({statusCode:503}),null);
console.log('Recuperação validada: janela recente, grupos do jogo, ordem e deduplicação.');
