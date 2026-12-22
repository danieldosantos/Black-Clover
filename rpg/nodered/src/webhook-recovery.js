/* Recupera comandos recentes que a Evolution armazenou sem entregar pelo webhook. */
function recoveryCandidates(records, cfg, now) {
  const groups = new Set([
    cfg.SHEETS_GROUP_JID, cfg.GRIMOIRE_GROUP_JID, cfg.ADVENTURE_GROUP_JID,
    cfg.DUNGEON_GROUP_JID, cfg.SHOP_GROUP_JID, cfg.BANK_GROUP_JID,
    cfg.CHURCH_GROUP_JID, cfg.ARENA_GROUP_JID, cfg.AWAKENING_GROUP_JID,
  ].filter(Boolean));
  const events = new Map();
  for (const data of records) {
    const key = data?.key;
    const age = now - Number(data?.messageTimestamp) * 1000;
    if (!key?.id || key.fromMe !== false || (!groups.has(key.remoteJid) && key.remoteJid!==cfg.INFIRMARY_GROUP_JID) ||
        !Number.isFinite(age) || age < 5000 || age > 30000) continue;
    const text = data.message?.conversation || data.message?.extendedTextMessage?.text || '';
    if (key.remoteJid===cfg.INFIRMARY_GROUP_JID && !/^\/restfull(?:\s|$)/i.test(text)) continue;
    if (!/^(?:\/|(?:0|[1-9]\d?)$)/.test(text) && !buttonResponseId(data)) continue;
    const id = sha256(cfg.EVOLUTION_INSTANCE + ':' + key.remoteJid + ':' + key.id);
    events.set(id, {id, data, event:'messages.upsert', instance:cfg.EVOLUTION_INSTANCE});
  }
  return [...events.values()].sort((a,b)=>a.data.messageTimestamp-b.data.messageTimestamp);
}
