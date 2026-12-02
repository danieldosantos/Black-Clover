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
