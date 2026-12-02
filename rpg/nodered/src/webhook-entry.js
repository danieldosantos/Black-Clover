/* Entrada HTTP compatível com o webhook da Evolution, mantendo autenticação. */
function authenticateWebhookEntry(msg, env) {
  const headers = msg.req?.headers || {};
  const direct = String(env.get('WEBHOOK_SECRET') || '');
  let expected;
  try { expected = JSON.parse(String(env.get('UPSTREAM_WEBHOOK_HEADERS_JSON') || '{}')); }
  catch { expected = {}; }
  const secure = Object.entries(expected).filter(([key]) => /auth|api.?key|webhook.?key|secret|token/i.test(key));
  const valid = (direct.length >= 24 && headers['x-webhook-secret'] === direct)
    || (secure.length > 0 && secure.every(([key, value]) => headers[key.toLowerCase()] === String(value)));
  if (!valid) return [null, { req: msg.req, res: msg.res, statusCode: 401, payload: { status: 'unauthorized' } }];
  msg.rpgInternal = true;
  return [msg, null];
}
if (typeof module !== 'undefined') module.exports = { authenticateWebhookEntry };
