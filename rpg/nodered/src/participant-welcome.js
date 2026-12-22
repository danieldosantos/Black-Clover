/* Boas-vindas privadas a quem acaba de entrar nos canais do RPG.
 * Um participante recém-adicionado ainda não tem as chaves de remetente do
 * grupo; a mensagem privada abre a conversa e pede que ele aguarde alguns
 * minutos caso o primeiro comando ainda não apareça no grupo. */
const WELCOME_GROUP_KEYS = [
  'ADVENTURE_GROUP_JID', 'DUNGEON_GROUP_JID', 'SHEETS_GROUP_JID', 'GRIMOIRE_GROUP_JID',
  'SHOP_GROUP_JID', 'BANK_GROUP_JID', 'CHURCH_GROUP_JID', 'INFIRMARY_GROUP_JID',
  'ARENA_GROUP_JID', 'AWAKENING_GROUP_JID', 'ANNOUNCEMENT_GROUP_JID',
];
const WELCOME_BODY = [
  'Olá! Você entrou nos canais do Black Clover RPG.',
  '',
  'Os comandos funcionam nos grupos do jogo, sempre começando com barra:',
  '• /menu — abre as opções principais',
  '• /criar — cria sua ficha de personagem',
  '• /ficha — mostra seu personagem',
  '• /quests — mostra as missões abertas',
  '• /ajuda — lista os comandos',
  '',
  'Logo após entrar em um grupo, as primeiras mensagens podem levar alguns minutos para aparecer no seu WhatsApp: é a sincronização das mensagens do grupo com um participante novo. Se um comando parecer carregando, envie-o novamente depois de um ou dois minutos.',
].join('\n');

function welcomeEventName(payload) {
  return String(payload?.event || '')
    .toLowerCase()
    .replace(/[_.-]/g, '');
}

function matchWelcomeEvent(payload, cfg) {
  if (!payload || typeof payload !== 'object' || !cfg) return null;
  if (welcomeEventName(payload) !== 'groupparticipantsupdate') return null;
  if (String(payload.instance || '') !== String(cfg.EVOLUTION_INSTANCE || '')) return null;
  const data = payload.data || {};
  if (data.action !== 'add' || typeof data.id !== 'string') return null;
  const allowed = new Set(WELCOME_GROUP_KEYS.map(key => cfg[key]).filter(value => typeof value === 'string' && value.endsWith('@g.us')));
  if (!allowed.has(data.id)) return null;
  const participants = (Array.isArray(data.participants) ? data.participants : [])
    .filter(id => typeof id === 'string' && /^\d+@(?:s\.whatsapp\.net|lid)$/.test(id));
  if (!participants.length) return null;
  return {
    instance: String(payload.instance),
    sender: String(payload.sender || ''),
    group: data.id,
    participants: [...new Set(participants)],
  };
}

function welcomeEvent(payload, cfg) {
  if (!cfg || cfg.SEND_ENABLED !== 'true') return null;
  return matchWelcomeEvent(payload, cfg);
}

function welcomePhone(value) {
  const text = String(value || '').replace(/:\d+(?=@)/, '');
  const match = /^(\d{8,15})@s\.whatsapp\.net$/.exec(text);
  return match ? match[1] : null;
}

function welcomeTargets(event, groups, cfg) {
  if (!event || !Array.isArray(groups) || !cfg) return [];
  const group = groups.find(item => String(item?.id || '') === event.group);
  if (!group || !Array.isArray(group.participants)) return [];
  const selfDigits = welcomePhone(event.sender);
  const byParticipant = new Map();
  for (const participant of group.participants) {
    const digits = welcomePhone(participant?.phoneNumber);
    if (!digits) continue;
    for (const id of [participant.id, participant.lid, participant.jid]) {
      if (typeof id === 'string' && id) byParticipant.set(id, digits);
    }
  }
  const seen = new Set();
  const rows = [];
  for (const participant of event.participants) {
    if (participant === event.sender) continue;
    const digits = byParticipant.get(participant) || welcomePhone(participant);
    if (!digits || digits === selfDigits || seen.has(digits)) continue;
    seen.add(digits);
    rows.push({
      jid: digits + '@s.whatsapp.net',
      body: WELCOME_BODY,
      event_id: 'welcome:' + cfg.EVOLUTION_INSTANCE + ':' + digits,
    });
  }
  return rows;
}
if (typeof module !== 'undefined') module.exports = { WELCOME_BODY, welcomeEventName, matchWelcomeEvent, welcomeEvent, welcomeTargets };
