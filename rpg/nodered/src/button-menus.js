const BUTTON_PREFIX = 'rpg:v1:';
const INTERACTIVE_PREFIX = '\u001eRPG_INTERACTIVE_V1:';

const ACTION_COMMANDS = Object.freeze({
  ficha: '/ficha',
  perfil: '/perfil',
  inventario: '/inventario',
  quests: '/quests',
  status: '/status',
  grimorio: '/grimorio',
  especializacoes: '/especializacoes',
  loja: '/loja',
  duelos: '/duelos',
  'arena-perfil': '/arena-perfil',
  relacao: '/relacao',
  casamento: '/casamento',
  masmorra: '/masmorra',
  ajuda: '/ajuda',
  despertar: '/despertar',
  missoes: '/missoes',
  equipe: '/equipe',
  magias: '/magias',
  tecnica: '/tecnica',
  npcs: '/npcs',
  eventos: '/eventos',
  explorar: '/explorar',
  risco: '/risco',
  mapa: '/mapa',
  recuperacao: '/recuperacao',
  curas: '/curas',
  mover: '/mover',
  fim: '/fim',
  usar: '/usar',
  reagir: '/reagir',
  esquiva: '/reagir esquiva',
  barreira: '/reagir barreira',
  aceitar: '/reagir aceitar',
  objetivo: '/objetivo',
  investigar: '/investigar',
  proteger: '/proteger',
  evacuar: '/evacuar',
  socorrer: '/socorrer',
  resgatar: '/resgatar',
  escoltar: '/escoltar',
});

const GROUP_MENUS = [
  { key: 'SHEETS_GROUP_JID', actions: ['ficha', 'inventario', 'status'] },
  { key: 'ADVENTURE_GROUP_JID', actions: ['quests', 'status', 'perfil'] },
  { key: 'DUNGEON_GROUP_JID', actions: ['masmorra', 'status', 'perfil'] },
  { key: 'GRIMOIRE_GROUP_JID', actions: ['grimorio', 'especializacoes', 'ficha'] },
  { key: 'SHOP_GROUP_JID', actions: ['loja', 'inventario', 'perfil'] },
  { key: 'ARENA_GROUP_JID', actions: ['duelos', 'arena-perfil', 'perfil'] },
  { key: 'CHURCH_GROUP_JID', actions: ['relacao', 'casamento', 'perfil'] },
  { key: 'AWAKENING_GROUP_JID', actions: ['despertar', 'status', 'ajuda'] },
  { key: 'ANNOUNCEMENT_GROUP_JID', actions: ['quests', 'status', 'ajuda'] },
  { key: 'INFIRMARY_GROUP_JID', actions: ['status', 'recuperacao', 'ajuda'] },
];

const ACTION_LABELS = Object.freeze({
  ficha: 'Ficha',
  perfil: 'Perfil',
  inventario: 'Inventário',
  quests: 'Missões',
  status: 'Status',
  grimorio: 'Grimório',
  especializacoes: 'Especializações',
  loja: 'Loja',
  duelos: 'Duelos',
  'arena-perfil': 'Ranking',
  relacao: 'Relações',
  casamento: 'Casamento',
  masmorra: 'Masmorra',
  ajuda: 'Ajuda',
  despertar: 'Despertar',
  missoes: 'Missões',
  equipe: 'Equipe',
  magias: 'Magias',
  tecnica: 'Técnicas',
  npcs: 'NPCs',
  eventos: 'Eventos',
  explorar: 'Exploração',
  risco: 'Risco',
  mapa: 'Mapa',
  recuperacao: 'Recuperação',
  curas: 'Curas',
  mover: 'Mover',
  fim: 'Fim do turno',
  usar: 'Usar magia',
  reagir: 'Reagir',
  esquiva: 'Esquiva',
  barreira: 'Barreira',
  aceitar: 'Aceitar',
  objetivo: 'Objetivo',
  investigar: 'Investigar',
  proteger: 'Proteger',
  evacuar: 'Evacuar',
  socorrer: 'Socorrer',
  resgatar: 'Resgatar',
  escoltar: 'Escoltar',
});

function unwrapMessage(message) {
  let current = message;
  for (let depth = 0; depth < 4 && current && typeof current === 'object'; depth++) {
    if (current.listResponseMessage?.singleSelectReply?.selectedRowId) return current;
    if (current.buttonsResponseMessage?.selectedButtonId) return current;
    if (current.templateButtonReplyMessage?.selectedId) return current;
    if (current.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson) return current;
    current = current.ephemeralMessage?.message
      || current.viewOnceMessage?.message
      || current.viewOnceMessageV2?.message
      || current.documentWithCaptionMessage?.message;
  }
  return message && typeof message === 'object' ? message : {};
}

function buttonResponseId(data) {
  const message = unwrapMessage(data?.message);
  const id = message.listResponseMessage?.singleSelectReply?.selectedRowId
    || message.buttonsResponseMessage?.selectedButtonId
    || message.templateButtonReplyMessage?.selectedId;
  if (typeof id === 'string' && id.length > 0 && id.length <= 120) return id;
  const params = message.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson;
  if (typeof params === 'string' && params.length <= 1000) {
    try {
      const parsed = JSON.parse(params);
      const nativeId = parsed.id || parsed.row_id || parsed.selectedRowId || parsed.button_id || parsed.selectedButtonId;
      if (typeof nativeId === 'string' && nativeId.length > 0 && nativeId.length <= 120) return nativeId;
    } catch {}
  }
  return null;
}

function commandForButton(id) {
  if (id === `${BUTTON_PREFIX}menu`) return { command: '/menu', menuRequest: true };
  const choice = typeof id === 'string' && id.match(/^rpg:v1:choice:(M[1-9]\d*):([0-9])$/);
  if (choice) return { command: '/escolher '+choice[1]+' '+choice[2], menuRequest: false };
  const match = typeof id === 'string' && id.match(/^rpg:v1:action:([a-z-]+)$/);
  const command = match && ACTION_COMMANDS[match[1]];
  return command ? { command, menuRequest: false } : null;
}

function menuForGroup(group, config = {}) {
  const definition = GROUP_MENUS.find(item => config[item.key] && config[item.key] === group);
  const actions = definition?.actions || ['ficha', 'perfil', 'ajuda'];
  return {
    title: 'Menu do RPG',
    description: 'Escolha uma consulta. Os comandos / continuam disponíveis.',
    footer: 'Black Clover RPG',
    buttons: actions.slice(0, 3).map(action => ({
      type: 'reply',
      displayText: ACTION_LABELS[action],
      id: `${BUTTON_PREFIX}action:${action}`,
    })),
  };
}

function buildInteractivePayloadForGroup(group, config = {}) {
  const menu = menuForGroup(group, config);
  return {
    number: group,
    title: menu.title,
    description: menu.description,
    footer: menu.footer,
    buttons: menu.buttons.map(button => ({
      type: 'reply',
      displayText: button.displayText,
      id: button.id,
    })),
  };
}

function applyMenuRequest(result, group, config = {}) {
  const menu = menuForGroup(group, config);
  return { ...result, reply: menu.description, interactive: menu };
}

function buildTurnMenu(encounter = {}, user = null, state = {}) {
  const actions = [];
  const pending = !!encounter?.pending;
  const members = Array.isArray(encounter?.members) ? encounter.members : [];
  const isMember = !user || members.includes(user);

  if (!encounter || !encounter.members || !isMember) {
    return { title: 'Turno', description: 'Sem ação ativa neste momento.', footer: 'Black Clover RPG', buttons: [] };
  }

  if (pending) {
    actions.push({ id: 'rpg:v1:turn:esquiva', label: 'Esquiva', command: '/reagir esquiva' });
    actions.push({ id: 'rpg:v1:turn:barreira', label: 'Barreira', command: '/reagir barreira' });
    actions.push({ id: 'rpg:v1:turn:aceitar', label: 'Aceitar', command: '/reagir aceitar' });
  } else {
    actions.push({ id: 'rpg:v1:turn:status', label: 'Status', command: '/status' });
    actions.push({ id: 'rpg:v1:turn:grimorio', label: 'Grimório', command: '/grimorio' });
    if (encounter.phase === 'exploration') {
      actions.push({ id: 'rpg:v1:turn:objetivo', label: 'Objetivo', command: '/objetivo' });
    } else {
      actions.push({ id: 'rpg:v1:turn:usar', label: 'Usar magia', command: '/usar' });
      actions.push({ id: 'rpg:v1:turn:mover', label: 'Mover', command: '/mover' });
      actions.push({ id: 'rpg:v1:turn:fim', label: 'Fim do turno', command: '/fim' });
    }
  }

  const limited = actions.slice(0, 3).map(item => ({
    type: 'reply',
    displayText: item.label,
    id: item.id,
  }));

  return {
    title: 'Turno do combate',
    description: pending ? 'Você precisa responder ao ataque.' : 'Escolha a ação do seu turno.',
    footer: 'Black Clover RPG',
    buttons: limited,
  };
}

function buildTurnPayload(encounter = {}, user = null, state = {}) {
  const menu = buildTurnMenu(encounter, user, state);
  if (!menu.buttons.length) return null;
  return {
    number: user || 'turno',
    title: menu.title,
    description: menu.description,
    footer: menu.footer,
    buttons: menu.buttons,
  };
}

function resolveTurnActionFromWebhook(message) {
  if (!message) return null;
  const selected = message.buttonsResponseMessage?.selectedButtonId
    || message.templateButtonReplyMessage?.selectedId
    || message.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson;
  if (!selected) return null;
  const raw = typeof selected === 'string' ? selected : String(selected);
  const match = raw.match(/^rpg:v1:turn:([a-z-]+)$/);
  if (!match) return null;
  const action = match[1];
  const mapping = {
    status: '/status',
    grimorio: '/grimorio',
    usar: '/usar',
    mover: '/mover',
    fim: '/fim',
    esquiva: '/reagir esquiva',
    barreira: '/reagir barreira',
    aceitar: '/reagir aceitar',
    objetivo: '/objetivo',
    investigar: '/investigar',
    proteger: '/proteger',
    evacuar: '/evacuar',
    socorrer: '/socorrer',
    resgatar: '/resgatar',
    escoltar: '/escoltar',
  };
  return { action, command: mapping[action] || '/status' };
}

function attachChoiceInteractive(result, group) {
  if (!result?.valid || result.ignored || !result.choice_menu || !result.reply || result.suppressDelivery) return result;
  const matches = [...result.reply.matchAll(/\*Escolhas de [^\n]+? · (M\d+)\*/g)];
  const id = matches.at(-1)?.[1];
  if (!id) return result;
  const found = Object.entries(result.state?.choice_menus || {}).find(([key, menu]) => key.startsWith(group+'\n') && menu.id === id);
  if (!found) return result;
  const [, menu] = found;
  if (!menu.input && !menu.entries.length) return result;
  const choices = [...menu.entries.map((entry,i)=>({index:i+1,label:entry.label,detail:entry.detail})),{index:0,label:'Voltar',detail:''}];
  const useList = choices.length > 3 || choices.some(choice=>choice.label.length>17);
  const title = ('Clover · '+menu.title).slice(0,60);
  const footer = id+' · válido por '+(menu.duration_minutes||5)+' min · /menu';
  const fallbackText = result.reply;
  const heading=matches.at(-1);
  const endText='Comandos / continuam disponíveis.';
  const end=fallbackText.indexOf(endText,heading.index);
  const hasRenderedBlock=end>=0;
  const blockEnd=hasRenderedBlock?end+endText.length:fallbackText.length;
  const prefix=[fallbackText.slice(0,heading.index).trim(),fallbackText.slice(blockEnd).trim()].filter(Boolean).join('\n\n');
  const menuText=hasRenderedBlock?fallbackText.slice(heading.index,blockEnd):fallbackText;
  const limit=useList?1024:500;
  const personal=heading[0].replace(/\*/g,'').replace(/ · M\d+$/,'');
  const note=[menu.input?menu.title:null,menu.note?String(menu.note).trim():null,menu.input&&!String(menu.note||'').includes('/responder')?'Envie /responder seguido do texto solicitado.':null].filter(Boolean).join('\n');
  const compactDescription=[personal,note].filter(Boolean).join('\n');
  const fullDescription=[prefix,compactDescription].filter(Boolean).join('\n\n');
  const direct=hasRenderedBlock&&!result.story_event&&fullDescription.length<=limit;
  const description=direct?fullDescription:compactDescription.length<=limit?compactDescription:personal+'\nConsulte as instruções na mensagem anterior.';
  const choiceId=choice=>'rpg:v1:choice:'+id+':'+choice.index;
  const interactive = useList?{
    kind:'list',title,description,footerText:footer,buttonText:'Abrir menu',fallbackText:direct?fallbackText:menuText.length<=20000?menuText:'Use /escolher '+id+' NÚMERO ou /menu.',
    sections:[{title:'Opções disponíveis',rows:choices.map(choice=>({title:(choice.index+' — '+choice.label).slice(0,24),description:(choice.label.length>20?choice.label:choice.detail||choice.label).replace(/\s+/g,' ').slice(0,72),rowId:choiceId(choice)}))}]
  }:{
    title,description,footer,fallbackText:direct?fallbackText:menuText.length<=20000?menuText:'Use /escolher '+id+' NÚMERO ou /menu.',
    buttons:choices.map(choice=>({type:'reply',displayText:(choice.index+' '+choice.label).slice(0,20),id:choiceId(choice)}))
  };
  if(!validInteractive(interactive))return result;
  if(direct)result.interactive=interactive;
  else {
    // A resposta factual permanece na fila principal. O menu seguinte tem
    // suas próprias opções; remover apenas o bloco conhecido evita duplicação.
    if(hasRenderedBlock&&prefix&&compactDescription.length<=limit)result.reply=prefix;
    (result.notifications ||= []).push({key:'native-menu:'+id,jid:group,agent:'admin',body:encodeInteractiveReply(interactive)});
  }
  return result;
}

function validChoiceId(id) {
  return typeof id==='string' && /^rpg:v1:choice:M[1-9]\d*:[0-9]$/.test(id);
}
function validInteractive(menu) {
  if (!menu || typeof menu !== 'object'
    || typeof menu.title !== 'string' || menu.title.length < 1 || menu.title.length > 60
    || typeof menu.description !== 'string' || menu.description.length < 1 || menu.description.length > (menu.kind==='list'?1024:500)
    || (menu.fallbackText!==undefined&&(typeof menu.fallbackText!=='string'||menu.fallbackText.length>20000))) return false;
  const ids = new Set();
  if(menu.kind==='list'){
    if(typeof menu.footerText!=='string'||menu.footerText.length>60||typeof menu.buttonText!=='string'||menu.buttonText.length<1||menu.buttonText.length>20||!Array.isArray(menu.sections)||menu.sections.length!==1)return false;
    const section=menu.sections[0];
    if(typeof section.title!=='string'||section.title.length>24||!Array.isArray(section.rows)||section.rows.length<1||section.rows.length>10)return false;
    return section.rows.every(row=>{
      if(!validChoiceId(row.rowId)||ids.has(row.rowId)||typeof row.title!=='string'||row.title.length<1||row.title.length>24||typeof row.description!=='string'||row.description.length>72)return false;
      ids.add(row.rowId);return true;
    });
  }
  if(typeof menu.footer !== 'string' || menu.footer.length > 60 || !Array.isArray(menu.buttons) || menu.buttons.length < 1 || menu.buttons.length > 3) return false;
  return menu.buttons.every(button => {
    const action = typeof button?.id === 'string' && button.id.match(/^rpg:v1:action:([a-z-]+)$/)?.[1];
    if (!(validChoiceId(button?.id)||action&&ACTION_COMMANDS[action]) || ids.has(button.id)
      || typeof button.displayText !== 'string' || button.displayText.length < 1 || button.displayText.length > 20) return false;
    ids.add(button.id);
    return button.type === 'reply';
  });
}

function interactiveDelivery(menu,number) {
  if(!menu)return null;
  const {kind,fallbackText,...payload}=menu;
  const fallback=fallbackText||menu.description+'\n'+(menu.buttons||[]).map(b=>b.displayText+' — '+(commandForButton(b.id)?.command||'/menu')).join('\n');
  return {path:kind==='list'?'/message/sendList/':'/message/sendButtons/',payload:{number,...payload},fallback};
}

function encodeInteractiveReply(menu) {
  if (!validInteractive(menu)) throw new Error('Invalid RPG interactive menu.');
  return INTERACTIVE_PREFIX + JSON.stringify(menu);
}

function isInteractiveReply(body) {
  return typeof body === 'string' && body.startsWith(INTERACTIVE_PREFIX);
}

function decodeInteractiveReply(body) {
  if (!isInteractiveReply(body)) return null;
  let menu;
  try {
    menu = JSON.parse(body.slice(INTERACTIVE_PREFIX.length));
  } catch {
    throw new Error('Invalid encoded RPG interactive menu.');
  }
  if (!validInteractive(menu)) throw new Error('Invalid encoded RPG interactive menu.');
  return menu;
}

if (typeof module !== 'undefined') {
  module.exports = {
    ACTION_COMMANDS,
    GROUP_MENUS,
    INTERACTIVE_PREFIX,
    applyMenuRequest,
    attachChoiceInteractive,
    interactiveDelivery,
    buildInteractivePayloadForGroup,
    buildTurnMenu,
    buildTurnPayload,
    buttonResponseId,
    commandForButton,
    decodeInteractiveReply,
    encodeInteractiveReply,
    isInteractiveReply,
    menuForGroup,
    resolveTurnActionFromWebhook,
    validInteractive,
  };
}
