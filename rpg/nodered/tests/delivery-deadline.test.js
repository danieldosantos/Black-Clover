const assert = require('node:assert/strict');
const { test } = require('node:test');
const { startDeliveryDeadline, finishDeliveryDeadline } = require('../src/delivery-deadline');

function fixture(agent = 'mestre', event_id = 'combat') {
  const state = new Map();
  const flow = { get: key => state.get(key), set: (key, value) => value ? state.set(key, value) : state.delete(key) };
  const sent = [];
  const timers = [];
  const msg = { payload: [{ id: '42', attempts: 1, agent, event_id, body: 'Ação registrada.' }] };
  startDeliveryDeadline(msg, flow, (callback, delay) => timers.push({ callback, delay }), result => sent.push(result));
  return { msg, flow, timers, sent };
}

test('fast delivery wins and leaves no pending fallback', () => {
  const { msg, flow, timers, sent } = fixture();
  assert.equal(timers[0].delay, 4500);
  assert(finishDeliveryDeadline(msg, flow));
  timers[0].callback();
  assert.deepEqual(sent, []);
});

test('deadline retains the confirmed text and rejects a late provider result', () => {
  const { msg, flow, timers, sent } = fixture();
  msg.payload[0].body = 'Modified by the narrative branch';
  timers[0].callback();
  const [fallback] = sent;
  assert.equal(fallback.payload[0].body, 'Ação registrada.');
  assert(fallback.deliveryDeadlineFallback);
  assert(finishDeliveryDeadline(fallback, flow));
  assert(!finishDeliveryDeadline(msg, flow));
  // Failure of the winning transport still follows the existing retry path.
  assert(finishDeliveryDeadline(fallback, flow));
});

test('generation and continuity keep their validation before sending', () => {
  for (const [agent, event] of [['awakening', 'generation'], ['admin', 'continuity:old']]) {
    const { timers, msg, flow } = fixture(agent, event);
    assert.deepEqual(timers, []);
    assert(finishDeliveryDeadline(msg, flow));
  }
});

test('the generated flow sends the confirmed fallback through Evolution only once', () => {
  const nodes = require('../black-clover-completo.json');
  const run = (id, msg, flow) => new Function('msg', 'flow', 'node', nodes.find(n => n.id === 'bc-full-' + id).func)(msg, flow, { send: () => {} });
  const { msg, flow, timers, sent } = fixture();
  const cfg = {
    DUNGEON_GROUP_JID: 'dungeon@g.us', EVOLUTION_INSTANCE: 'test', EVOLUTION_API_KEY: 'test',
    EVOLUTION_URL: 'http://localhost'
  };
  Object.assign(msg.payload[0], { jid: cfg.DUNGEON_GROUP_JID, story_ref: 'scene' });
  // Claim again with the full outbox row, as the runtime does.
  startDeliveryDeadline({ ...msg, _rpgCfg: cfg }, flow,
    callback => timers.push({ callback }), fallback => sent.push(fallback));
  timers[1].callback();
  const factual = run('delivery', sent[0], flow)[6];
  assert.match(run('send', factual, flow).payload.text, /Ação registrada\./);
  const late = { ...msg, _rpgCfg: cfg, rpgDelivery: { job: { ...msg.payload[0], narration: 'Uma descrição atrasada.' } } };
  assert.equal(run('send', late, flow), null);
});
