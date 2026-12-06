/* Estado do portal, receptáculos e baú exclusivo da modalidade. */
function createDemonicDungeons(R,D,clock,random){
 const copy=x=>JSON.parse(JSON.stringify(x)),catalog=D.DEVIL_CONTRACTS;
 const draw=list=>list[Math.floor(random()*list.length)];
 const ofTier=t=>catalog.entities.filter(x=>x.tier===t);
 const warning='🔥 Masmorra Demoníaca · dificuldade desconhecida. Cair a 0 HP significa perder a ficha permanentemente: o personagem vira um receptáculo inimigo. Para aceitar o risco, envie /start aceitar. Inscrições por cinco minutos após a publicação.';
 function enemy(base,devil){
  const profile=D.BESTIARY.find(x=>x.id===catalog.tiers[devil.tier-1].bestiary_id);
  const n=copy(base),scale=[1,1.25,1.55,1.9][devil.tier-1];
  n.name=devil.name;n.element=n.element||'Trevas';n.devil_id=devil.id;
  if(profile){n.bestiary_id=profile.id;n.bestiary_snapshot={...copy(profile),category:profile.category};delete n.tactic;}
  n.hp=n.max_hp=Math.ceil(n.max_hp*scale);n.damage=Math.ceil(n.damage*scale);
  n.stats.P=Math.max(n.stats.P||0,devil.tier);n.stats.I=Math.max(n.stats.I||0,devil.tier);
  n.mana=n.max_mana=Math.max(n.max_mana||0,1000+250*devil.tier);n.attack_kind='magic';n.nonmagical=false;
  n.demonic_techniques=copy(devil.techniques);return n;
 }
 const impressions=[
  {match:/proteg|defend|salv|leal|inocent|civis|fronteira/,gesture:'mede a distância entre o grupo e a saída',greetings:['Ainda dá tempo de voltar. Eu seguro a passagem.', 'Se ainda confiam em mim, recuem enquanto conseguem.'],memory:'Eu lembro de quem eu prometi proteger.'},
  {match:/curar|cuid|acolh|socorr|ferid|ajud/,gesture:'procura sinais de ferimento entre os que acabaram de chegar',greetings:['Alguém se feriu? Quero saber antes de continuar.', 'Fiquem perto uns dos outros. Eu sei como uma separação termina.'],memory:'Eu ainda posso escolher de quem cuido.'},
  {match:/investig|estud|curios|pesquis|conhec|verdade|segredo/,gesture:'observa a formação e repassa em silêncio o que vê',greetings:['Há algo errado aqui. Comecem pelo que conseguem confirmar.', 'Eu fiz a pergunta errada a este lugar. Façam melhor.'],memory:'Ainda consigo pensar. Deixem-me terminar.'},
  {match:/vinganc|vingar|justic|perda|perdi/,gesture:'fecha a mão ao reconhecer a presença do grupo',greetings:['Eu me lembro de por que entrei. Ainda procuro um jeito de sair.', 'Se chegarem perto, vou ter de escolher de novo.'],memory:'Eu sei o motivo de ter vindo até aqui.'},
  {match:/venc|forte|desafi|rival|supera|orgulh|conquist/,gesture:'se endireita ao notar que agora tem companhia',greetings:['Eu esperava outra chance de lutar. Queria que fosse do mesmo lado.', 'Antes de seguirem, quero que prestem atenção no que vou dizer.'],memory:'Uma luta ainda é uma escolha.'},
 ];
 const styles={
  destruicao:impressions[4],protecao:impressions[0],controle:impressions[2],recuperacao:impressions[1],mobilidade:impressions[3],
 };
 const masks={
  DV01:['retesa os dedos como se procurasse onde partir a próxima resistência','Toda defesa tem um ponto de ruptura. Eu só preciso de um.'],
  DV02:['mantém o corpo firme enquanto a carapaça se fecha sobre o punho','Posso esperar. Quero ver quem cede primeiro.'],
  DV03:['sustenta a atenção no grupo até o silêncio pesar','Quero ouvir suas decisões quando ficarem sem fôlego.'],
  DV04:['segue com os olhos cada abertura entre os combatentes','Escolham por onde correr. Eu acompanho a primeira abertura.'],
  DV05:['volta a atenção para os limites da passagem','Eu decido até onde vocês chegam. Demarquem bem o último passo.'],
  DV06:['repete com atraso um gesto que acabou de observar','Façam de novo. Quero ver como recebem de volta o que trouxeram.'],
  DV07:['mantém a postura imóvel diante da aproximação','Cruzem a passagem e descubram o peso de ficar aqui.'],
  DV08:['muda de expressão entre uma respiração e a seguinte','Deixem uma fresta. Eu me encarrego de alargá-la.'],
 };
 function voice(c,devil,id){
  const history=String(c.history||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const character=impressions.find(x=>x.match.test(history))||styles[c.specialization]||{
   gesture:'observa os rostos do grupo antes de se mexer',
   greetings:['Eu ainda sei quem sou. Escutem antes de avançar.', 'Ainda consigo falar. Prestem atenção ao que vou dizer.'],
   memory:'Por um instante, minha voz ainda é minha.',
  };
  const mask=masks[devil.id],variant=Array.from(id).reduce((n,x)=>n+x.codePointAt(0),0)%character.greetings.length;
  const familiar=Object.values(c.technique_names||{}).find(name=>typeof name==='string'&&name.trim()&&!/[@<>\r\n]|https?:/i.test(name));
  return {name:c.name,
   introduction:c.name+' '+character.gesture+'. “'+character.greetings[variant]+'” A expressão muda: '+c.name+' '+mask[0]+'.',
   remembered:character.memory,
   possessed:mask[1],
   familiar:familiar?.trim().slice(0,70)||null};
 }
 function vessel(base,record,e){
  const devil=catalog.entities.find(d=>d.id===record.devil_id),n=enemy(base,devil),c=record.sheet;
  const personality=record.personality||voice(c,devil,record.id);
  const oldPact=catalog.entities.find(d=>d.id===c.devil_pact?.id);
  if(oldPact&&oldPact.id!==record.devil_id)n.demonic_techniques.push(...oldPact.techniques.slice(0,c.devil_pact.level).map(t=>({...copy(t),id:oldPact.id+'-'+t.id})));
  return {...n,name:c.name+' — Receptáculo de '+n.name,element:c.element,level:c.level,stats:copy(c.stats),max_hp:c.max_hp,hp:c.max_hp,max_mana:c.max_mana,mana:c.max_mana,damage:R.magic(c),weapon_profile:R.items.weapon(c)||null,
   equipment:copy(c.equipment||{}),inventory:copy(c.inventory||{}),technique_names:copy(c.technique_names||{}),specialization:c.specialization,magic_version:c.magic_version,magic_choices:copy(c.magic_choices||{}),magic_variant:c.magic_variant,grimoire:copy(c.grimoire||{}),level_damage:c.level_damage,spell_bonus:c.spell_bonus,
   vessel_id:record.id,vessel_voice:personality,character_techniques:copy(R.specializations.known(c,e))};
 }
 function populate(s,e,difficulty){
  const previous=Object.values(s.demonic_vessels||{});
  const base=copy(e.dungeon_waves[0].enemies[0]);
  for(const [index,wave] of e.dungeon_waves.entries()){
   const maximum=index===2?difficulty:Math.max(1,difficulty-2+index);
   wave.enemies=wave.enemies.map((n,i)=>{
    const tier=index===2&&i===0?difficulty:1+Math.floor(random()*maximum);
    return enemy(n,draw(ofTier(tier)));
   });
  }
  if(previous.length){const wave=e.dungeon_waves[2],slot=wave.enemies.length-1,n=vessel(base,draw(previous),e);n.id=wave.enemies[slot].id;wave.enemies[slot]=n;}
  e.enemies=copy(e.dungeon_waves[0].enemies);
 }
 function capture(s,e){
  if(!e?.demonic_dungeon)return '';
  const r=s.dungeons.runs[e.dungeon_run],lines=[];
  for(const uid of e.members){
   const c=s.chars[uid];
   if(!c||c.hp>0||(e.escaped||[]).includes(uid)||r.demonic_losses?.[uid])continue;
   const enemy=e.enemies.find(n=>n.id===c.demonic_last_enemy),devil=catalog.entities.find(x=>x.id===enemy?.devil_id)||draw(ofTier(e.demonic_dungeon.difficulty));
   const id=e.dungeon_run+'-V'+(1+Object.keys(r.demonic_losses||{}).length);
   (r.demonic_losses ||= {})[uid]=id;
   const sheet=copy(c);delete sheet.medical;delete sheet.medical_history;delete sheet.demonic_last_enemy;
   (s.demonic_vessels ||= {})[id]={id,devil_id:devil.id,sheet,personality:voice(sheet,devil,id),created_at:clock().getTime()};
   (s.demonic_retirements ||= {})[uid]={id,name:c.name,run:e.dungeon_run};
   lines.push('🔥 '+c.name+' caiu a 0 HP e virou receptáculo de '+devil.name+'. A conta pode criar outra ficha com /criar.');
  }
  return lines.join('\n');
 }
 function retire(s){
  const e=s.dungeons?.encounter;
  if(!e?.demonic_dungeon)return;
  const r=s.dungeons.runs[e.dungeon_run],uids=Object.keys(r.demonic_losses||{}).filter(uid=>e.members.includes(uid));
  if(!uids.length)return;
  const lost=new Set(uids),current=e.order?.[e.cursor],next=e.order?.slice(e.cursor).find(t=>!t.startsWith('p:')||!lost.has(t.slice(2)));
  e.members=e.members.filter(uid=>!lost.has(uid));
  if(e.order){e.order=e.order.filter(t=>!t.startsWith('p:')||!lost.has(t.slice(2)));e.cursor=Math.max(0,e.order.indexOf(next||current));}
  for(const uid of uids){
   delete s.chars[uid];
   for(const k of ['quest_menus','story_pending','delete_pending'])if(s[k])delete s[k][uid];
   for(const k of Object.keys(s.choice_menus||{}))if(k.endsWith('\n'+uid))delete s.choice_menus[k];
   for(const [key,who] of Object.entries(s.offices||{}))if(who===uid)delete s.offices[key];
   for(const k of ['relationships','marriages','marriage_requests','trade_pending'])for(const [id,value] of Object.entries(s[k]||{}))if(value.members?.includes(uid)||[value.from,value.to,value.proposer,value.recipient].includes(uid))delete s[k][id];
   for(const history of [s.quest_runs,s.dungeons.runs])for(const old of Object.values(history||{})){
    if(old.eligible_members)old.eligible_members=old.eligible_members.filter(w=>w!==uid);
   }
  }
 }
 function bonus(s,r){
  const eligible=r.eligible_members;
  if(!eligible.length)return '';
  const lines=[];
  for(const uid of eligible){
   const c=s.chars[uid],items=D.ITEMS.filter(i=>(i.source==='dungeon'&&i.slot!=='jewel'||i.source==='shop'&&i.slot==='consumable')&&i.level<=c.level&&i.rarity!=='lendario'&&(c.inventory?.[i.id]||0)<99);
   const item=items.length?draw(items):null;
   if(item){(c.inventory ||= {})[item.id]=(c.inventory[item.id]||0)+1;R.items.journal(c,'loot',item,1,0,r.id);lines.push(c.name+': baú demoníaco — '+item.name+'.');}
  }
  const roll=1+Math.floor(random()*100),tier=roll<=35?1:roll<=55?2:roll<=65?3:roll<=70?4:0;
  r.demonic_relic={roll,tier};
  if(tier){
   const uid=draw(eligible),devil=draw(ofTier(tier));
   Object.assign(r.demonic_relic,{uid,devil_id:devil.id});
   lines.push(R.devils.relic(s.chars[uid],devil,'loot:demonic:'+r.id,'demonic:'+r.id));
  }
  return lines.filter(Boolean).join('\n');
 }
 return {warning,populate,capture,retire,bonus};
}
if(typeof module!=='undefined')module.exports={createDemonicDungeons};
