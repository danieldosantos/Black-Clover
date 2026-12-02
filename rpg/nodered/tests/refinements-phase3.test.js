const assert = require('node:assert/strict');
const { createRules } = require('../src/rules');
const catalog = require('../src/catalog.json');

const clock = () => new Date('2026-11-28T13:00:00Z');
const rules = createRules(catalog, clock, () => 0.5);
const config = {
  RULESET_APPROVED: 'true',
  ADMIN_JIDS: 'admin',
  SHEETS_GROUP_JID: 'sheets',
  ADVENTURE_GROUP_JID: 'adventures',
  MAGIC_SPECIALIZATIONS_ENABLED: 'true',
  BESTIARY_ENABLED: 'true',
  HIT_SYSTEM: 'defense-d20-v1',
};
const make = (name, element = 'Fogo') => rules.create(name, element, ['P', 'I', 'M']);
const state = (chars = {}) => ({chars, lobby: [], encounter: null});

function handle(saved, player, group, command) {
  return rules.handle(saved, player, group, command, config);
}

{
  const saved = state();
  const created = handle(saved, 'fire', 'sheets', '/criar Brasa | masculino | Fogo | P I M');
  assert(created.valid, created.reply);
  assert.equal(created.state.chars.fire.magic_rules_version, 3);
  const refused = handle(created.state, 'fire', 'sheets', '/especializar recuperacao');
  assert(!refused.valid);
  assert.equal(refused.state.chars.fire.specialization, undefined);
  assert(handle(created.state, 'fire', 'sheets', '/especializar controle').valid);

  const water = handle(saved, 'water', 'sheets', '/criar Maré | masculino | Água | P I M');
  assert(water.valid, water.reply);
  assert(handle(water.state, 'water', 'sheets', '/especializar recuperacao').valid);
  assert(handle(state({old: make('Antiga')}), 'old', 'sheets', '/especializar recuperacao').valid);
  const classic = catalog.SPECIALIZED_TECHNIQUES.find(technique => technique.id === 'G18');
  assert(!rules.specializations.permits(created.state.chars.fire, classic));
  assert(rules.specializations.permits(created.state.chars.fire, classic, {}));
}

{
  const input = state({player: make('Vigia')});
  const grant = '/conceder-antimagia Vigia | Relíquia resgatada no arquivo élfico';
  assert(!handle(input, 'player', 'sheets', grant).valid);
  const approved = handle(input, 'admin', 'sheets', grant);
  assert(approved.valid, approved.reply);
  const party = approved.state.chars;
  assert(party.player.antimagic);
  assert(!handle(approved.state, 'admin', 'sheets', grant).valid);

  const makeBattle = () => {
    const battle = rules.encounter(Object.values(party), 'normal');
    battle.members = ['player'];
    rules.begin(battle, party);
    battle.order = ['e:1', 'p:player'];
    battle.cursor = 0;
    return battle;
  };
  const battle = makeBattle();
  const hit = {target: 'player', enemy: 1, raw: 500, speed: 0, kind: 'mágico'};
  battle.pending = hit;
  const {hp, mana} = party.player;
  assert(rules.combatNarration.reactionOptions(battle, party.player, 'player').includes('/reagir antimagia'));
  assert.match(rules.react(battle, party, 'player', 'antimagia'), /nega o ataque mágico/);
  assert.equal(party.player.hp, hp);
  assert.equal(party.player.mana, mana);
  assert.equal(battle.pending, null);
  battle.pending = {...hit};
  assert.throws(() => rules.react(battle, party, 'player', 'antimagia'), /Antimagia exige/);

  const physical = makeBattle();
  physical.pending = {...hit, kind: 'físico'};
  assert.throws(() => rules.react(physical, party, 'player', 'antimagia'), /Antimagia exige/);
  assert(!physical.antimagic_used);

  const ward = makeBattle();
  ward.cursor = 1;
  ward.positions['e:1'] = 2;
  ward.enemies[0].tactical_ward = {source: 1, amount: 200};
  const enemyHp = ward.enemies[0].hp;
  assert.match(rules.act(ward, party, 'player', 'romper-antimagia', 1), /rompe uma proteção/);
  assert.equal(ward.enemies[0].tactical_ward, undefined);
  assert.equal(ward.enemies[0].hp, enemyHp);
  assert.equal(party.player.mana, mana);
  assert.equal(ward.turn_action, true);

  const old = makeBattle();
  delete old.refinement_combat_version;
  old.pending = hit;
  assert.throws(() => rules.react(old, party, 'player', 'antimagia'), /Antimagia exige/);
}

for (const [id, leader] of Object.entries({Q27:'B58', Q28:'B59', Q29:'B60', Q30:'B61', Q31:'B62'})) {
  const template = catalog.QUESTS[id];
  const saved = state();
  for (let i = 0; i < template.min_party; i++) {
    const player = i ? 'player'+i : 'admin';
    const sheet = make('Cavaleiro '+i);
    Object.assign(sheet, {level: template.min_level, squad: 'touros-negros', magic_version: 2, specialization: 'destruicao'});
    saved.chars[player] = sheet;
    saved.lobby.push(player);
  }
  const result = handle(saved, 'admin', 'adventures', '/iniciar-quest '+id);
  assert(result.valid, result.reply);
  const battle = result.state.encounter;
  assert.equal(battle.enemies[0].bestiary_id, leader);
  assert.equal(Boolean(battle.enemies[0].boss), id !== 'Q27');
  assert.equal(battle.enemies.length, template.min_party);
  assert(!battle.material_reward_plan);
  assert(!battle.devil_relic_plan);
  assert(!result.state.quest_runs[battle.quest_run].rewards.mission_xp);
  if (id === 'Q28') {
    const eye = battle.enemies[0];
    eye.hp = Math.floor(eye.max_hp / 2);
    const lines = [];
    rules.bestiary.tactics.turn(battle, eye, battle.members, lines, result.state.chars);
    assert.equal(eye.boss_phase, 2);
    assert(eye.boss_anchor?.active);
  }
  const wallets = Object.fromEntries(Object.entries(result.state.chars).map(([uid, sheet]) => [uid, [sheet.coins, sheet.mission_xp]]));
  battle.outcome = 'vitória';
  assert(rules.questFinish(result.state).includes(template.refinement_encounter.narrative_reward));
  assert.equal(rules.questFinish(result.state), '');
  assert.deepEqual(Object.fromEntries(Object.entries(result.state.chars).map(([uid, sheet]) => [uid, [sheet.coins, sheet.mission_xp]])), wallets);
  assert.equal(result.state.quest_runs[battle.quest_run].status, 'completed');
}
console.log('Fase 3: matriz por versão, Antimagia sem gasto de mana e cinco expedições com perfis exclusivos.');
