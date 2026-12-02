/* Moderação determinística, sem IA/OCR e sem baixar arquivos. */
function moderationMessage(data){
 let m=data?.message||{};for(let depth=0;depth<5;depth++){const next=m.ephemeralMessage?.message||m.viewOnceMessage?.message||m.viewOnceMessageV2?.message||m.documentWithCaptionMessage?.message;if(!next)break;m=next;}
 const edit=m.protocolMessage?.editedMessage;if(edit)m=edit;
 const media=m.imageMessage||m.videoMessage||m.documentMessage||m.stickerMessage||m.audioMessage;
 const text=m.conversation||m.extendedTextMessage?.text||media?.caption||'';
 const ad=m.extendedTextMessage?.contextInfo?.externalAdReply||media?.contextInfo?.externalAdReply;
 const extra=[ad?.sourceUrl,m.extendedTextMessage?.matchedText,m.extendedTextMessage?.canonicalUrl].filter(x=>typeof x==='string');
 let digest=media?.fileSha256;if(digest&&typeof digest!=='string'){try{digest=Buffer.from(digest.data||digest).toString('base64');}catch{digest=null;}}
 return {text:typeof text==='string'?text:'',linkText:[text,...extra].filter(x=>typeof x==='string').join('\n'),media:!!media,mediaDigest:typeof digest==='string'?digest.slice(0,128):null,messageId:edit?data.message.protocolMessage?.key?.id:null,supported:!!media||typeof text==='string'&&!!text.trim()};
}
function moderationLinks(text,cfg){
 const clean=String(text||'').normalize('NFKC').replace(/[\u200b-\u200f\ufeff]/g,'');
 const explicit=clean.match(/(?:https?|ftp):\/\/[^\s<>"'`]+/giu)||[];
 const bare=[...clean.matchAll(/(?<![\p{L}\p{N}_@.])(?:www\.)?(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+(?:com|net|org|br|io|gg|me|co|ly|app|dev|site|online|shop|store|xyz|top|vip|info|biz|ru|cn|tk|cc|tv|link|click|live|club|pro)(?![\p{L}\p{N}_])(?:\/[^\s<>"'`]*)?/giu)].map(x=>x[0]);
 const allow=new Set();let configured={};try{configured=JSON.parse(cfg.GROUP_LINKS_JSON||'{}');}catch{}
 for(const link of [...Object.values(configured),cfg.ARENA_GROUP_LINK]){const match=String(link||'').match(/^https:\/\/chat\.whatsapp\.com\/([A-Za-z0-9]+)(?:\?[^\s]*)?$/i);if(match)allow.add(match[1]);}
 return [...new Set([...explicit,...bare])].filter(raw=>{const match=raw.replace(/[.,!?;:)]+$/,'').match(/^(?:https:\/\/)?chat\.whatsapp\.com\/([A-Za-z0-9]+)(?:\?[^\s]*)?$/i);return !match||!allow.has(match[1]);});
}
function createModeration(R,clock=()=>new Date()){
 const clone=x=>JSON.parse(JSON.stringify(x)),now=()=>clock().getTime();
 const hash=typeof sha256==='function'?sha256:require('./sha256').sha256;
 function install(){const base=R.handle;R.handle=function(state,u,g,text,cfg,history=[],meta={}){
  if(cfg.MODERATION_ENABLED!=='true'||!meta.moderation||!meta.event)return base(state,u,g,text,cfg,history,meta);
  const s=clone(state),m=meta.moderation,at=now(),aliases=R.punishments.ids(s,u,meta.identityAliases||[]);
  if(aliases.length>1)(s.player_identity_aliases ||= {})[u]=aliases;
  const root=s.moderation ||= {recent:[],events:[],deletions:[]};root.recent=root.recent.filter(x=>at-x.at<=60000&&at>=x.at).slice(-1999);
  const normalized=String(m.text||'').normalize('NFKC').replace(/\s+/g,' ').trim().toLocaleLowerCase();
  const repeatedText=normalized.length>=12&&!normalized.startsWith('/');
  const fingerprint=m.media&&m.mediaDigest?'media:'+m.mediaDigest:repeatedText?'text:'+hash(normalized):null;
  const key={id:m.messageId||m.keyId,remoteJid:g,fromMe:false,participant:u};
  if(typeof key.id!=='string'||!key.id||key.id.length>200)return base(s,u,g,text,cfg,history,meta);
  const links=moderationLinks(m.linkText||m.text,cfg);
  const current={externalLink:links.length>0,event:meta.event,uid:u,group:g,at,key,media:!!m.media,fingerprint};
  // O inbox transacional filtra reentrega; esta guarda também protege chamadas diretas.
  if(root.recent.some(x=>x.event===meta.event))return {state:s,reply:'',changes:[],notifications:[],valid:true,ignored:true,administrative:true};
  root.recent.push(current);const own=root.recent.filter(x=>aliases.includes(x.uid));
  const repeated=fingerprint?own.filter(x=>x.fingerprint===fingerprint):[];
  const flood=own.filter(x=>at-x.at<=20000),media=own.filter(x=>x.media&&at-x.at<=30000);
  const linkSpam=own.filter(x=>x.externalLink);
  const spam=flood.length>=12?'flood':media.length>=6?'media_flood':repeated.length>=3?(m.media?'repeated_media':'repeated_text'):linkSpam.length>=3?'external_link_spam':null;
  const penalty=R.punishments.active(s,u,aliases);
  const administrative=String(cfg.ADMIN_JIDS||'').split(',').some(x=>aliases.includes(x));
  let punishment=null,notifications=[];
  if(spam&&!penalty&&!administrative){const reasons={external_link_spam:'3 mensagens com links externos em 60 segundos',flood:'12 mensagens em 20 segundos',media_flood:'6 mídias em 30 segundos',repeated_media:'3 repetições da mesma mídia em 60 segundos',repeated_text:'3 repetições do mesmo texto em 60 segundos'};const applied=R.punishments.automaticSuspension(s,u,cfg,'Spam automático: '+reasons[spam]+'.',meta.event,aliases);punishment=applied.punishment;notifications=applied.notifications;}
  const reason=spam|| (links.length?'external_link':penalty?'suspended_message':null);
  const remove=links.length>0||!!penalty||!!punishment||!!spam;
  if(remove){
   const targets=spam?(spam==='flood'?flood:spam==='media_flood'?media:spam==='external_link_spam'?linkSpam:repeated):[current];
   for(const row of targets){const deletionId=hash('moderation-delete:'+row.group+':'+row.key.id);if(!root.deletions.some(x=>x.id===deletionId))root.deletions.push({id:deletionId,event:row.event,key:row.key,uid:row.uid,at:row.at,reason,group:row.group});}
   root.deletions=root.deletions.slice(-200);
   root.events.push({id:meta.event,at,group:g,uid:u,category:reason,punishment_id:punishment?.id||penalty?.id||null,message_id:key.id,digest:hash(m.text||m.mediaDigest||'')});root.events=root.events.slice(-200);
   return {state:s,reply:'',changes:[],notifications,valid:true,ignored:true,administrative:true};
  }
  if(m.only)return {state:s,reply:'',changes:[],notifications:[],valid:true,ignored:true,administrative:true};
  return base(s,u,g,text,cfg,history,meta);
 };}
 return {install};
}
if(typeof module!=='undefined')module.exports={moderationMessage,moderationLinks,createModeration};
