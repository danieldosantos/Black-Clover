// A single claim owns both the narrated response and its factual fallback.
function startDeliveryDeadline(msg, flow, schedule, send) {
  const job = msg.payload?.[0];
  if (!job || job.agent === 'awakening' || job.event_id?.startsWith('continuity:')) return msg;
  const key = 'rpgDeliveryDeadline:' + job.id + ':' + job.attempts;
  const deadline = Date.now() + 4500;
  flow.set(key, true);
  msg.deliveryDeadlineKey = key;
  msg.deliveryDeadlineAt = deadline;
  const fallback = {
    _rpgCfg: msg._rpgCfg, payload: [{ ...job }],
    deliveryDeadlineKey: key, deliveryDeadlineAt: deadline, deliveryDeadlineFallback: true
  };
  schedule(() => {
    if (flow.get(key)) send(fallback);
  }, 4500);
  return msg;
}

function finishDeliveryDeadline(msg, flow) {
  const key = msg.deliveryDeadlineKey;
  if (!key || msg.deliveryDeadlineWon) return true;
  if (!flow.get(key)) return false;
  flow.set(key, undefined);
  msg.deliveryDeadlineWon = true;
  return true;
}
if (typeof module !== 'undefined') module.exports = { startDeliveryDeadline, finishDeliveryDeadline };
