const assert = require('node:assert/strict');
const { test } = require('node:test');
const generated = require('../black-clover-completo.json');
const welcome = require('../src/participant-welcome.js');
const node = id => generated.find(n => n.id === 'bc-full-' + id);
const run = (id, parameters, ...args) => new Function(...parameters, node(id).func)(...args);

const cfg = {
  SEND_ENABLED: 'true',
  DATABASE_URL: 'postgres://example',
  EVOLUTION_INSTANCE: 'clover',
  EVOLUTION_URL: 'http://evolution:8080',
  EVOLUTION_API_KEY: 'secret',
  ADVENTURE_GROUP_JID: 'quests@g.us',
  DUNGEON_GROUP_JID: 'dungeon@g.us',
};
const envFor = values => ({ get: key => values[key] ?? '' });
const flow = { get: () => undefined, set: () => {} };

function updateEvent(overrides = {}) {
  return {
    event: 'GROUP_PARTICIPANTS_UPDATE',
    instance: 'clover',
    sender: '5511900000000:4@s.whatsapp.net',
    data: {
      id: 'quests@g.us',
      action: 'add',
      participants: ['223111320498320@lid'],
      participantsData: [{ jid: '223111320498320@lid', phoneNumber: '5511942768256' }],
    },
    ...overrides,
  };
}

test('participant welcome only reacts to an added member in a configured RPG group', () => {
  assert.equal(welcome.welcomeEventName(updateEvent()), 'groupparticipantsupdate');
  const accepted = ['GROUP_PARTICIPANTS_UPDATE', 'group-participants.update', 'group.participants.update'];
  for (const event of accepted) assert(welcome.matchWelcomeEvent(updateEvent({ event }), cfg));
  assert.equal(welcome.matchWelcomeEvent(updateEvent({ data: { ...updateEvent().data, action: 'remove' } }), cfg), null);
  assert.equal(welcome.matchWelcomeEvent(updateEvent({ instance: 'outra' }), cfg), null);
  assert.equal(welcome.matchWelcomeEvent(updateEvent({ data: { ...updateEvent().data, id: 'outro@g.us' } }), cfg), null);
  assert.equal(welcome.welcomeEvent(updateEvent(), { ...cfg, SEND_ENABLED: 'false' }), null);
});

test('welcome-event asks Evolution for the current group participants', () => {
  const msg = run('welcome-event', ['msg', 'env', 'flow'], { payload: updateEvent() }, envFor(cfg), flow);
  assert.equal(msg.welcomeEvent.group, 'quests@g.us');
  assert.equal(msg.method, 'GET');
  assert.equal(msg.url, 'http://evolution:8080/group/fetchAllGroups/clover?getParticipants=true');
  assert.deepEqual(msg.headers, { apikey: 'secret' });
  assert.equal(msg.payload, undefined);
  assert.equal(run('welcome-event', ['msg', 'env', 'flow'], { payload: updateEvent({ event: 'MESSAGES_UPSERT' }) }, envFor(cfg), flow), null);
});

test('welcome-targets resolves LID to phone, skips the bot and enqueues once per player', () => {
  const event = welcome.matchWelcomeEvent(updateEvent(), cfg);
  event.participants.push('999999999999999@lid', '5511900000000@s.whatsapp.net');
  const groups = [{
    id: 'quests@g.us',
    participants: [
      { id: '223111320498320@lid', phoneNumber: '5511942768256@s.whatsapp.net' },
      { id: '999999999999999@lid' },
      { id: '5511900000000@s.whatsapp.net', phoneNumber: '5511900000000@s.whatsapp.net' },
      { id: '142705069920278@lid', phoneNumber: '555100000000@s.whatsapp.net' },
    ],
  }];
  const rows = welcome.welcomeTargets(event, groups, cfg);
  assert.deepEqual(rows.map(row => row.jid), ['5511942768256@s.whatsapp.net']);
  assert.equal(rows[0].event_id, 'welcome:clover:5511942768256');
  assert.match(rows[0].body, /\/criar/);
  assert.match(rows[0].body, /minutos/);
  const msg = run('welcome-targets', ['msg'], {
    welcomeEvent: event,
    payload: groups,
    _rpgCfg: cfg,
  });
  assert.deepEqual(JSON.parse(msg.params[0]), rows);
  assert.match(msg.query, /INSERT INTO outbox/);
  assert.match(msg.query, /ON CONFLICT DO NOTHING/);
  assert.equal(run('welcome-targets', ['msg'], { welcomeEvent: event, payload: [], _rpgCfg: cfg }), null);
});

test('delivery accepts only welcome private messages outside the configured groups', () => {
  const job = jid => ({
    id: 1, jid, body: welcome.WELCOME_BODY, agent: 'admin',
    event_id: 'welcome:clover:5511942768256', attempts: 1,
  });
  const msg = { _rpgCfg: cfg };
  const welcomeOut = run('delivery', ['msg'], { ...msg, payload: [job('5511942768256@s.whatsapp.net')] });
  assert.equal(welcomeOut[6].rpgDelivery.job.jid, '5511942768256@s.whatsapp.net');
  const stranger = run('delivery', ['msg'], { ...msg, payload: [{ ...job('5511942768256@s.whatsapp.net'), event_id: 'other' }] });
  assert.equal(stranger[6], undefined);
  assert.equal(stranger[4].rpgDelivery.terminal, true);
  const group = run('delivery', ['msg'], { ...msg, payload: [job('quests@g.us')] });
  assert.equal(group[6].rpgDelivery.job.jid, 'quests@g.us');
});

test('webhook filter acknowledges participant updates and keeps them off the command pipeline', () => {
  const secret = 'x'.repeat(32);
  const env = envFor({ ...cfg, WEBHOOK_SECRET: secret });
  const msg = {
    req: { headers: { 'x-webhook-secret': secret } },
    res: {},
    payload: updateEvent(),
  };
  const output = run('filter', ['msg', 'env', 'flow'], msg, env, flow);
  assert.equal(output[0], null);
  assert.equal(output[1].statusCode, 200);
  assert.equal(output[1].payload.status, 'accepted');
  assert.equal(output[2].payload.data.id, 'quests@g.us');
});
