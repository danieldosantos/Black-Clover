const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createRules } = require('../src/rules');
const { readRenown } = require('../src/alignment');
const catalog = require('../src/catalog.json');
const rules = createRules(catalog, () => new Date('2026-12-16T18:00Z'), () => .99);
const cfg = { RULESET_APPROVED: 'true', NARRATIVE_ENABLED: 'true', ADMIN_JIDS: 'admin', ADVENTURE_GROUP_JID: 'a', DUNGEON_GROUP_JID: 'd' };

test('Trevor earns renown for confirmed participation and NPCs answer his offer in a scene', () => {
  const state = { chars: { trevor: rules.create('Trevor Galhart', 'Fogo', ['D','I','P']) }, lobby: ['trevor'] };
  rules.ensure(state);
  state.chars.trevor.squad = 'touros-negros';
  const started = rules.handle(state, 'admin', 'a', '/iniciar-quest O01', cfg);
  assert(started.valid);
  started.state.quest_runs.prior = { status: 'completed', eligible_members: ['trevor'], rewards: { title: 'Rastro dos Saqueadores' } };
  const renown = readRenown(started.state, 'trevor');
  assert.equal(renown.mission, 'Rastro dos Saqueadores');
  assert(!readRenown(started.state, 'other').known);
  const scene = rules.handle(started.state, 'trevor', 'a', '/cena npc N01: Proponho uma troca pela passagem.', cfg);
  assert(scene.valid);
  assert.match(scene.reply, /Marta.*Podemos negociar/);
  assert.equal(scene.state.chars.trevor.coins, started.state.chars.trevor.coins);
});

test('a distant NPC can hear the reputation without claiming to have witnessed the scene', () => {
  const records = ['a:one','a:two'].map(session => ({
    session, group: 'a', kind: 'player_intent', input: '/cena npc N01: protejo os civis', npcs: ['N01']
  }));
  const distant = readRenown({}, 'trevor', records, { group: 'd', id: 'N01' });
  assert(distant.known && distant.protection && !distant.sawProtection);
  assert(readRenown({}, 'trevor', records, { group: 'a', id: 'N01' }).sawProtection);
});

test('an intelligent opponent answers a bargain in the confirmed combat reply', () => {
  const trevor = rules.create('Trevor Galhart', 'Fogo', ['D','I','P']);
  const state = { chars: { trevor }, lobby: [] };
  rules.ensure(state);
  const enemy = catalog.BESTIARY.find(row => row.id === 'B06');
  state.encounter = rules.encounter([trevor], 'normal');
  state.encounter.members = ['trevor'];
  state.encounter.enemies = [{ ...state.encounter.enemies[0], name: 'Bandido da estrada 1', bestiary_snapshot: enemy }];
  rules.begin(state.encounter, state.chars);
  state.quest_runs.prior = { status: 'completed', eligible_members: ['trevor'], rewards: { title: 'Rastro dos Saqueadores' } };
  const result = rules.handle(state, 'trevor', 'a', '/cena Falo com alvo 1: proponho uma troca.', cfg);
  assert(result.valid);
  assert.match(result.reply, /Bandido da estrada 1 → Trevor Galhart: “Seu nome já chegou/);
  assert(result.story_event.context.renown_dialogue);
  assert.equal(result.story_event.context.enemy_dialogue.from_renown,true);assert(result.story_event.context.enemy_dialogue.recorded_line);
  assert.deepEqual(result.state.chars,state.chars);
});
