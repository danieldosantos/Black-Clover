/* Fotos dos personagens: cadastro por /foto, aprovação no painel e envio sem perder o texto. */
const PHOTO_LIMIT=2*1024*1024,PHOTO_CAPTION=1000;
function photoRequest(data){
 let m=data?.message||{};for(let i=0;i<5;i++){const next=m.ephemeralMessage?.message||m.viewOnceMessage?.message||m.viewOnceMessageV2?.message||m.documentWithCaptionMessage?.message;if(!next)break;m=next;}
 const image=m.imageMessage,text=String(image?.caption||m.documentMessage?.caption||m.videoMessage?.caption||m.conversation||m.extendedTextMessage?.text||'').trim(),cmd=/^\/foto(?:\s+(\S+))?\s*$/i.exec(text);
 if(!cmd)return null;const arg=(cmd[1]||'').toLowerCase(),size=image?.fileLength;
 return {action:arg==='remover'?'remove':image?'submit':'help',size:Number(typeof size==='object'&&size?size.low:size)||0};
}
// Confere o conteúdo, não apenas o tipo informado pelo remetente.
function photoImage(base64){
 if(typeof base64!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(base64))return {error:'invalid'};
 const bytes=Buffer.from(base64,'base64');if(bytes.length>PHOTO_LIMIT)return {error:'large'};
 const mime=bytes.length<500?null:bytes[0]===255&&bytes[1]===216&&bytes[2]===255?'image/jpeg':bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a'?'image/png':bytes.toString('latin1',0,4)==='RIFF'&&bytes.toString('latin1',8,12)==='WEBP'?'image/webp':null;
 return mime?{mime,data:base64}:{error:'invalid'};
}
function photoOwner(s,uid,aliases,now){
 const ids=new Set([uid,...(aliases||[])]);for(const list of Object.values(s.player_identity_aliases||{}))if(list.some(x=>ids.has(x)))for(const x of list)ids.add(x);
 const blocked=Object.values(s.punishments||{}).some(p=>p.status==='active'&&(p.type==='ban'||now<p.ends_at)&&p.identities?.some(x=>ids.has(x)));
 const owner=[...ids].find(x=>s.chars?.[x]);return {blocked,uid:owner||null,name:owner?s.chars[owner].name:null};
}
// Quem aparece na foto: promoções e posses pertencem ao homenageado, ações ao autor do comando.
function photoSubject(job){const m=/^(ceremony|promotion):(.+?@(?:lid|s\.whatsapp\.net)):/.exec(job?.event_id||'');return m?{uid:m[2],event:m[1]}:job?.actor_jid?{uid:job.actor_jid,event:'action'}:null;}
function photoMoment(job,row,cfg,now=Date.now()){
 if(!row?.data||!['special','all'].includes(row.mode)||!row.name)return null;
 const subject=photoSubject(job),name=row.name,body=String(job.body||''),lines=body.split('\n').map(x=>x.replace(/^[*_\s]+/,''));if(!subject)return null;
 if(subject.event==='ceremony')return {kind:'ceremony',title:'👑 *'+name+'*'};if(subject.event==='promotion')return {kind:'promotion',title:'🏅 *'+name+'*'};
 if(body.startsWith('*PERFIL ATUAL · '+name+'*'))return {kind:'profile',title:'📖 *'+name+'*'};
 if(![cfg.ADVENTURE_GROUP_JID,cfg.DUNGEON_GROUP_JID,cfg.ARENA_GROUP_JID,cfg.AWAKENING_GROUP_JID].filter(Boolean).includes(job.jid))return null;
 const cast=lines.map(l=>l.startsWith(name+' usa ')?/^ usa (.{1,80}?) \((G\d+)\)/.exec(l.slice(name.length)):null).find(Boolean),acted=!!cast||lines.some(l=>l.startsWith(name+' usa ')||l.startsWith(name+' → ')),crit=body.includes('ACERTO CRÍTICO — '+name+' →');
 if(acted||crit){
  if(/Encontro encerrado: vitória/.test(body))return {kind:'final',title:'🏆 *'+name+'* encerra a batalha!'};
  if(row.first)return {kind:'first',title:'⚔️ *'+name+'* entra em combate!'};
  const rested=!row.last_at||now-row.last_at*1000>=60000;
  if(crit&&rested)return {kind:'critical',title:'⚡ *'+name+'* — acerto crítico!'};
  if(cast&&cast[2]===row.strongest&&rested)return {kind:'strongest',title:'🔥 *'+name+'* usa *'+cast[1]+'*!'};
 }
 if(row.mode==='all'&&(acted||crit||lines.some(l=>l.startsWith(name+' recebe ')||l.startsWith(name+' evita ')||l.startsWith(name+' defende')||l.startsWith(name+' se move')||l.startsWith(name+' move'))))return {kind:'action',title:'*'+name+'*'};
 return null;
}
function photoPayload(textPayload,row,moment){const full=textPayload.text.length<=PHOTO_CAPTION;return {complete:full,payload:{number:textPayload.number,mediatype:'image',mimetype:row.mime,fileName:'personagem.'+row.mime.split('/')[1].replace('jpeg','jpg'),caption:full?textPayload.text:moment.title,media:row.data,...(full&&textPayload.mentioned?{mentioned:textPayload.mentioned}:{})}};}
if(typeof module!=='undefined')module.exports={photoRequest,photoImage,photoOwner,photoSubject,photoMoment,photoPayload,PHOTO_LIMIT};
