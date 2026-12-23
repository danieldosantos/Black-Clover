const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const menus = require('../src/button-menus');

const config = {
  SHEETS_GROUP_JID: 's@g.us',
  ADVENTURE_GROUP_JID: 'a@g.us',
  GRIMOIRE_GROUP_JID: 'g@g.us',
  SHOP_GROUP_JID: 'm@g.us',
};

const sheets = menus.menuForGroup('s@g.us', config);
assert.equal(sheets.buttons.length, 3);
assert.deepEqual(sheets.buttons.map(button => button.id), [
  'rpg:v1:action:ficha',
  'rpg:v1:action:inventario',
  'rpg:v1:action:status',
]);
assert.equal(menus.menuForGroup('a@g.us', config).buttons[0].id, 'rpg:v1:action:quests');
assert.equal(menus.menuForGroup('unknown@g.us', config).buttons.length, 3);
assert.deepEqual(menus.commandForButton('rpg:v1:action:quests'), { command: '/quests', menuRequest: false });
assert.deepEqual(menus.commandForButton('rpg:v1:menu'), { command: '/menu', menuRequest: true });
assert.equal(menus.commandForButton('rpg:v1:action:delete'), null);
assert.equal(menus.commandForButton('/delete'), null);

for (const message of [
  { buttonsResponseMessage: { selectedButtonId: 'rpg:v1:action:ficha' } },
  { templateButtonReplyMessage: { selectedId: 'rpg:v1:action:perfil' } },
  { ephemeralMessage: { message: { buttonsResponseMessage: { selectedButtonId: 'rpg:v1:action:quests' } } } },
]) {
  assert.equal(menus.buttonResponseId({ message }), Object.values(message)[0].selectedButtonId
    || Object.values(message)[0].selectedId
    || 'rpg:v1:action:quests');
}
assert.equal(menus.buttonResponseId({ message: { buttonsResponseMessage: { selectedButtonId: 'x'.repeat(121) } } }), null);
assert.equal(menus.buttonResponseId({ message: { conversation: 'texto comum' } }), null);

const encoded = menus.encodeInteractiveReply(sheets);
assert(menus.isInteractiveReply(encoded));
assert.deepEqual(menus.decodeInteractiveReply(encoded), sheets);
assert.equal(menus.decodeInteractiveReply('resposta textual'), null);
assert.throws(() => menus.decodeInteractiveReply(menus.INTERACTIVE_PREFIX + '{}'), /Invalid encoded/);
assert.throws(() => menus.encodeInteractiveReply({ ...sheets, buttons: [...sheets.buttons, sheets.buttons[0]] }), /Invalid RPG/);

const flow = JSON.parse(fs.readFileSync(path.join(__dirname, '../black-clover-completo.json')));
const filterNode = flow.find(node => node.id === 'bc-full-filter');
const filter = new Function('msg', 'env', 'Buffer', 'flow', filterNode.func);
const flowContext = { get: () => ({}) };
const values = {
  WEBHOOK_SECRET: 'test-secret-123456789012345',
  EVOLUTION_INSTANCE: 'test',
  SHEETS_GROUP_JID: 's@g.us',
  ADVENTURE_GROUP_JID: 'a@g.us',
  GRIMOIRE_GROUP_JID: 'g@g.us',
  SHOP_GROUP_JID: 'm@g.us',
};
const env = { get: key => values[key] || '' };
const request = data => ({
  req: { headers: { 'x-webhook-secret': values.WEBHOOK_SECRET } },
  res: {},
  payload: { instance: 'test', event: 'messages.upsert', data },
});
const menuRequest = filter(request({
  key: { id: 'menu-1', remoteJid: 's@g.us', participant: 'u@s.whatsapp.net', fromMe: false },
  message: { conversation: '/menu' },
}), env, Buffer, flowContext);
assert.equal(menuRequest[0].rpg.text, '/menu');
assert.equal(menuRequest[0].rpg.menuRequest, true);
const buttonRequest = filter(request({
  key: { id: 'click-1', remoteJid: 'a@g.us', participant: 'u@s.whatsapp.net', fromMe: false },
  message: { buttonsResponseMessage: { selectedButtonId: 'rpg:v1:action:quests' } },
}), env, Buffer, flowContext);
assert.equal(buttonRequest[0].rpg.text, '/quests');
assert.equal(buttonRequest[0].rpg.agent, 'quests');
assert.equal(buttonRequest[0].rpg.menuRequest, false);
const unknownButton = filter(request({
  key: { id: 'click-2', remoteJid: 's@g.us', participant: 'u@s.whatsapp.net', fromMe: false },
  message: { buttonsResponseMessage: { selectedButtonId: 'rpg:v1:action:delete' } },
}), env, Buffer, flowContext);
assert.equal(unknownButton[1].payload.status, 'ignored');

const sendNode = flow.find(node => node.id === 'bc-full-send');
const send = new Function('msg', 'node', 'env', 'Buffer', 'flow', sendNode.func);
const outgoing = {
  _rpgCfg: { EVOLUTION_URL: 'http://evolution:8080', EVOLUTION_INSTANCE: 'test', EVOLUTION_API_KEY: 'test-key' },
  rpgDelivery: { job: { body: encoded, narration: '', jid: 's@g.us' } },
};
send(outgoing, {send(){}}, { get: () => 'true' }, Buffer, {get(){},set(){}});
assert.equal(outgoing.url, 'http://evolution:8080/message/sendButtons/test');
assert.equal(outgoing.payload.number, 's@g.us');
assert.equal(outgoing.payload.buttons.length, 3);
assert.equal(outgoing.headers.apikey, 'test-key');

const deliveryNode = flow.find(node => node.id === 'bc-full-delivery');
const delivery = new Function('msg', 'node', 'env', deliveryNode.func);
const administrativeMenu = {
  _rpgCfg: { AWAKENING_GROUP_JID: 'w@g.us', ARENA_GROUP_JID: 'r@g.us', CHURCH_GROUP_JID: 'c@g.us',
    SHOP_GROUP_JID: 'm@g.us', SHEETS_GROUP_JID: 's@g.us', GRIMOIRE_GROUP_JID: 'g@g.us',
    DUNGEON_GROUP_JID: 'd@g.us', ADVENTURE_GROUP_JID: 'a@g.us', ANNOUNCEMENT_GROUP_JID: '',
    INFIRMARY_GROUP_JID: '', EVOLUTION_INSTANCE: 'test', EVOLUTION_API_KEY: 'test-key' },
  payload: [{ body: encoded, agent: 'admin', jid: 'm@g.us' }],
};
const deliveryOutputs = delivery(administrativeMenu, {}, { get: () => 'true' });
assert.equal(deliveryOutputs[6], administrativeMenu);

console.log('OK menus de botões: payloads Evolution, allowlist, webhook autenticado, menu por grupo e saída nativa');
// Respostas numéricas/textuais do menu chegam ao motor em todos os canais de jogo,
// inclusive com narração desligada; mensagens fora dos canais continuam filtradas.
for(const [setting,jid]of [['SHEETS_GROUP_JID','s@g.us'],['SHOP_GROUP_JID','m@g.us'],['ARENA_GROUP_JID','r@g.us'],['CHURCH_GROUP_JID','c@g.us'],['GRIMOIRE_GROUP_JID','g@g.us']]){
 const env={get:k=>k===setting?jid:k==='NARRATIVE_ENABLED'?'false':values[k]};
 const msg=request({key:{id:'numeric-'+setting,remoteJid:jid,participant:'u@s.whatsapp.net',fromMe:false},message:{conversation:'1'}});const result=filter(msg,env,Buffer,flowContext);assert(result[0]?.rpg,setting);assert.equal(result[0].rpg.text,'1');
}

const personal=(count,extra={})=>({
  valid:true,choice_menu:true,reply:'\n\n*Escolhas de Ana · M42*\nEscolha uma ação\n1 — Opção 1\nResponda com o número. Comandos / continuam disponíveis.',
  state:{choice_menus:{'s@g.us\nu@s.whatsapp.net':{id:'M42',title:'Menu do RPG',entries:Array.from({length:count},(_,i)=>({label:'Opção '+(i+1),detail:'Detalhe '+(i+1)}))}}},
  ...extra
});
const nativeButtons=menus.attachChoiceInteractive(personal(2),'s@g.us').interactive;
assert.equal(nativeButtons.buttons.length,3);assert(!nativeButtons.description.includes('1 — Opção 1'));assert(nativeButtons.fallbackText.includes('1 — Opção 1'));
assert.equal(menus.commandForButton(nativeButtons.buttons[0].id).command,'/escolher M42 1');
const nativeList=menus.attachChoiceInteractive(personal(6),'s@g.us').interactive;
assert.equal(nativeList.kind,'list');
assert.equal(nativeList.sections[0].rows.length,7);
assert.equal(menus.interactiveDelivery(nativeList,'s@g.us').path,'/message/sendList/');
assert(!('fallbackText' in menus.interactiveDelivery(nativeList,'s@g.us').payload));
const clicked=filter(request({
  key:{id:'list-click',remoteJid:'s@g.us',participant:'u@s.whatsapp.net',fromMe:false},
  message:{listResponseMessage:{singleSelectReply:{selectedRowId:'rpg:v1:choice:M42:2'}}}
}),env,Buffer,flowContext);
assert.equal(clicked[0].rpg.text,'/escolher M42 2');
assert.equal(menus.buttonResponseId({message:{viewOnceMessage:{message:{listResponseMessage:{singleSelectReply:{selectedRowId:'rpg:v1:choice:M42:0'}}}}}}),'rpg:v1:choice:M42:0');
assert.equal(menus.buttonResponseId({message:{interactiveResponseMessage:{nativeFlowResponseMessage:{paramsJson:'{"id":"rpg:v1:choice:M42:3"}'}}}}),'rpg:v1:choice:M42:3');
assert.equal(menus.commandForButton('rpg:v1:choice:M42:10'),null);
assert.equal(menus.attachChoiceInteractive(personal(6),'a@g.us').interactive,undefined);
const big=personal(6);big.reply='Registro de combate. '.repeat(300)+big.reply;
const separate=menus.attachChoiceInteractive(big,'s@g.us');
assert(!separate.interactive);assert(separate.reply.startsWith('Registro de combate.'));assert(!separate.reply.includes('Escolhas de Ana'));
assert.equal(menus.decodeInteractiveReply(separate.notifications[0].body).kind,'list');
const narrative=menus.attachChoiceInteractive(personal(2,{story_event:{context:{}}}),'s@g.us');
assert(!narrative.interactive);assert.equal(narrative.notifications.length,1);
const listDelivery=send({...outgoing,rpgDelivery:{job:{...outgoing.rpgDelivery.job,body:menus.encodeInteractiveReply(nativeList)}}},{send(){}},env,Buffer,{get(){},set(){}});
assert(listDelivery.url.includes('/message/sendList/'));
assert.equal(listDelivery.payload.sections[0].rows.length,7);
assert.equal(listDelivery.rpgDelivery.interactiveFallback,nativeList.fallbackText);
console.log('Menus pessoais: botões, listas, cliques vinculados ao código, resposta factual longa e fallback preservado.');

const nackNode=flow.find(n=>n.id==='bc-full-nack');
const nack=new Function('msg','node','env','Buffer','flow',nackNode.func);
const rejected={statusCode:400,rpgDelivery:{job:{id:42,attempts:1},interactiveFallback:'1 — Opção'}};
const fallback=nack(rejected,{send(){}},{get:k=>k==='DATABASE_URL'?'postgres://test':''},Buffer,{get(){},set(){}});
assert(fallback.query.includes('SET body=$2'));assert.deepEqual(fallback.params,[42,'1 — Opção']);
const uncertain=nack({statusCode:500,rpgDelivery:{job:{id:43,attempts:1},interactiveFallback:'Texto'}},{send(){}},{get:k=>k==='DATABASE_URL'?'postgres://test':''},Buffer,{get(){},set(){}});
assert(!uncertain.query.includes('SET body=$2'));
