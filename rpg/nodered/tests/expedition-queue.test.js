const assert = require('node:assert/strict');
const { test } = require('node:test');
const generated = require('../black-clover-completo.json');
const node = id => generated.find(n => n.id === 'bc-full-' + id);
const run = (id, parameters, ...args) => new Function(...parameters, node(id).func)(...args);

test('commands in one activity wait through retries while another activity proceeds', () => {
  const stored = new Map();
  const context = { get: key => stored.get(key), set: (key, value) => stored.set(key, value) };
  const settings = { ADVENTURE_GROUP_JID: 'quests@g.us', DUNGEON_GROUP_JID: 'dungeon@g.us' };
  const flow = { get: key => key === 'rpgAdminSettings' ? settings : undefined, set: () => {} };
  const env = { get: () => '' };
  const queue = msg => run('expedition-queue', ['msg', 'context', 'flow', 'env'], msg, context, flow, env);
  const gate = msg => run('response-gate', ['msg'], msg);
  const action = (id, jid) => ({ rpg: { id, jid } });
  const first = action('first', settings.ADVENTURE_GROUP_JID);
  const second = action('second', settings.ADVENTURE_GROUP_JID);
  const third = action('third', settings.ADVENTURE_GROUP_JID);
  const dungeon = action('dungeon', settings.DUNGEON_GROUP_JID);
  assert.deepEqual(queue(first)[0], [first]);
  assert.deepEqual(queue(second)[0], []);
  assert.deepEqual(queue(dungeon)[0], [dungeon]);
  assert.deepEqual(queue(third)[0], []);
  const committed = (msg, status) => run('committed', ['msg', 'flow', 'node'], {
    ...msg, rpg: { ...msg.rpg, retries: 0, result: { reply: 'ok' } }, payload: [{ status }]
  }, flow, { status: () => {}, send: () => {} });
  assert.equal(committed(first, 'retry')[0].rpg.retries, 1);
  assert.deepEqual(queue(gate(committed(first, 'accepted')[1])[1])[0], [second]);
  const ignored = run('route', ['msg'], { ...second, payload: [{ duplicate: true }] })[4];
  assert.deepEqual(queue(gate(ignored)[1])[0], [third]);
  const error = run('error', ['msg', 'flow', 'node'], {
    ...third, error: { source: { id: 'bc-full-commit-pg' } }
  }, flow, { status: () => {}, send: () => {} })[0];
  assert.deepEqual(queue(gate(error)[1])[0], []);
  const clock = { rpg: { id: 'clock', system: 'turn-clock' } };
  assert.deepEqual(queue(clock)[0], []);
  assert.deepEqual(queue(gate(committed(dungeon, 'accepted')[1])[1])[0], [clock]);
});

test('expired active leases and duplicate recovered commands do not block the queue', () => {
  const context = { state: undefined, get() { return this.state; }, set(_key, state) { this.state = state; } };
  const jid = 'quests@g.us';
  const flow = { get: () => undefined, set: () => {} };
  const env = { get: key => key === 'ADVENTURE_GROUP_JID' ? jid : '' };
  const queue = msg => run('expedition-queue', ['msg', 'context', 'flow', 'env'], msg, context, flow, env);
  const action = (id, text = '/quests') => ({ rpg: { id, jid, text } });
  const first = action('first'), second = action('second'), duplicate = action('second');
  assert.deepEqual(queue(first)[0], [first]);
  assert.deepEqual(queue(second)[0], []);
  assert.deepEqual(queue(duplicate)[0], []);
  assert.equal(context.state.waiting.length, 1);
  context.state.leases[jid] = Date.now() - 181000;
  const third = action('third');
  assert.deepEqual(queue(third)[0], [second]);
  assert.deepEqual(context.state.waiting.map(entry => entry.msg.rpg.id), ['third']);
});

test('clock events bypass the expedition queue', () => {
  assert.deepEqual(node('dungeon-tick').wires, [['bc-full-read']]);
  assert.deepEqual(node('turn-tick').wires, [['bc-full-read']]);
});

test('queue upgrade drops clock events left by a previous flow', () => {
  const jid = 'quests@g.us';
  const clock = { slots: [jid], msg: { rpg: { id: 'clock', uid: '__clock__', system: 'turn-clock', jid } } };
  const user = { slots: [jid], msg: { rpg: { id: 'user-1', jid, text: '/quests' } } };
  const context = {
    state: { version: 3, active: new Set(), waiting: [clock, user], leases: {} },
    get() { return this.state; }, set(_key, state) { this.state = state; }
  };
  const flow = { get: () => undefined, set: () => {} };
  const env = { get: key => key === 'ADVENTURE_GROUP_JID' ? jid : '' };
  const queue = msg => run('expedition-queue', ['msg', 'context', 'flow', 'env'], msg, context, flow, env);
  const next = { rpg: { id: 'user-2', jid, text: '/menu' } };
  assert.deepEqual(queue(next)[0], [user.msg]);
  assert.deepEqual(context.state.waiting.map(entry => entry.msg.rpg.id), ['user-2']);
  assert.equal(context.state.version, 4);
});

test('a clock with no changes releases queued player commands', () => {
  const flow = { get: () => undefined, set: () => {} };
  const context = { get: () => context.state, set: (_key, state) => { context.state = state; } };
  const jid = 'quests@g.us';
  const env = { get: key => key === 'ADVENTURE_GROUP_JID' ? jid : '' };
  const queue = msg => run('expedition-queue', ['msg', 'context', 'flow', 'env'], msg, context, flow, env);
  const clock = { rpg: { id: 'clock', jid, system: 'turn-clock', state: {}, expected: '{}' } };
  const action = { rpg: { id: 'player-command', jid } };
  assert.deepEqual(queue(clock)[0], [clock]);
  assert.deepEqual(queue(action)[0], []);
  const handler = node('rules-mestre').func.split('const RPG=createRules(CATALOG);')[1];
  const result = new Function('msg', 'RPG', 'trace', handler)(
    { ...clock, _rpgCfg: {} }, { handleTurnClock: state => ({ state, reply: '', notifications: [], changes: [] }) }, () => {}
  );
  const release = run('response-gate', ['msg'], result[2])[1];
  assert.deepEqual(queue(release)[0], [action]);
});
