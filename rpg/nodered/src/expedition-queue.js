// Each configured activity group hosts one active run. Keep its slot stable
// across /iniciar, portal creation, and commands that end the run. Clock
// checks run directly against the rules pipeline; if an older revision left
// them queued, discard those waiting entries so they cannot starve players.
const QUEUE_VERSION = 4;
const isClock = activity => activity && (activity.uid === '__clock__' || activity.system === 'turn-clock' || activity.system === 'dungeon');

function expeditionQueue(msg, context, flow, env) {
  const state = context.get('expeditionQueue') || { active: new Set(), waiting: [], leases: {} };
  if (!(state.active instanceof Set)) state.active = new Set(Array.isArray(state.active) ? state.active : []);
  if (!Array.isArray(state.waiting)) state.waiting = [];
  if (!state.leases || typeof state.leases !== 'object') state.leases = {};
  if (state.version !== QUEUE_VERSION) {
    // Release only reservations from the original pre-lease flow. Keep a
    // reservation already running under version 3; its lease will expire.
    if (!(state.version >= 3)) state.active.clear();
    state.waiting = state.waiting.filter(entry => !isClock(entry.msg?.rpg));
    state.version = QUEUE_VERSION;
  }
  context.set('expeditionQueue', state);
  const leaseMs = 180000;
  const releaseSlot = slot => {
    state.active.delete(slot);
    delete state.leases[slot];
  };
  const expire = () => {
    const now = Date.now();
    for (const slot of [...state.active]) {
      const since = Number(state.leases[slot]);
      if (!Number.isFinite(since) || now - since > leaseMs) releaseSlot(slot);
    }
  };
  const dispatch = () => {
    const blocked = new Set(state.active);
    const ready = [];
    state.waiting = state.waiting.filter(entry => {
      const canRun = entry.slots.every(slot => !blocked.has(slot));
      // A later event cannot overtake one waiting for any of the same slots.
      for (const slot of entry.slots) blocked.add(slot);
      if (!canRun) return true;
      const startedAt = Date.now();
      for (const slot of entry.slots) {
        state.active.add(slot);
        state.leases[slot] = startedAt;
      }
      ready.push(entry.msg);
      return false;
    });
    return ready;
  };
  if (msg.expeditionQueueFinished) {
    for (const slot of msg.expeditionQueueSlots || []) releaseSlot(slot);
    return [dispatch(), null];
  }

  const activity = msg.rpg;
  if (!activity) return [msg, null];
  const settings = flow.get('rpgAdminSettings') || {};
  const groups = ['ADVENTURE', 'DUNGEON', 'AWAKENING', 'ARENA']
    .map(name => name + '_GROUP_JID')
    .map(key => settings[key] ?? env.get(key))
    .filter(jid => typeof jid === 'string' && jid.endsWith('@g.us'));
  const turnClock = activity.system === 'turn-clock';
  const slots = turnClock ? [...new Set(groups)] : groups.includes(activity.jid) ? [activity.jid] : [];
  if (!slots.length) return [msg, null];
  expire();
  if (turnClock && state.waiting.some(entry => entry.msg.rpg.system === 'turn-clock')) return [dispatch(), null];
  // Recovery may offer the same event again while it is still queued for a busy slot.
  if (activity.id && state.waiting.some(entry => entry.msg.rpg.id === activity.id)) return [dispatch(), null];
  const released = dispatch();
  if (slots.some(slot => state.waiting.filter(entry => entry.slots.includes(slot)).length >= 16)) {
    return [released.length ? released : null, msg.res ? { req: msg.req, res: msg.res, statusCode: 503,
      payload: { status: 'busy; retry event' } } : null];
  }

  msg.expeditionQueueSlots = slots;
  state.waiting.push({ msg, slots });
  return [[...released, ...dispatch()], null];
}
if (typeof module !== 'undefined') module.exports = { expeditionQueue };
