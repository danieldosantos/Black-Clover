/* Estado do portal, receptáculos e baú exclusivo da modalidade. */
function createDemonicDungeons(R,D,clock,random){
 const copy=x=>JSON.parse(JSON.stringify(x)),catalog=D.DEVIL_CONTRACTS;
 const draw=list=>list[Math.floor(random()*list.length)];
 const ofTier=t=>catalog.entities.filter(x=>x.tier===t);
 const warning='🔥 Masmorra Demoníaca · dificuldade desconhecida. Cair a 0 HP leva o personagem à Enfermaria e deixa uma cópia demoníaca inimiga. Para aceitar o risco, envie /start aceitar. Inscrições por cinco minutos após a publicação.';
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
  const propria=R.combat5e.on?{level:n.level,stats:{...n.stats},max_hp:n.max_hp,hp:n.max_hp,damage:n.damage}:{level:c.level,stats:copy(c.stats),max_hp:c.max_hp,hp:c.max_hp,damage:R.magic(c)};
  // A cópia luta na força da sala: o nível antigo da ficha não a deixa fraca nem invencível. Técnicas, item e voz continuam dela.
  return {...n,...propria,name:c.name+' — Receptáculo de '+n.name,element:c.element,max_mana:R.combat5e.on?Math.max(c.max_mana,n.max_mana):c.max_mana,mana:R.combat5e.on?Math.max(c.max_mana,n.max_mana):c.max_mana,weapon_profile:R.items.weapon(c)||null,
   equipment:copy(c.equipment||{}),inventory:copy(c.inventory||{}),technique_names:copy(c.technique_names||{}),specialization:c.specialization,magic_version:c.magic_version,magic_choices:copy(c.magic_choices||{}),magic_variant:c.magic_variant,grimoire:copy(c.grimoire||{}),level_damage:c.level_damage,spell_bonus:c.spell_bonus,career:{stage:c.career?.stage??9},
   vessel_id:record.id,vessel_voice:personality,character_techniques:copy(R.specializations.known(c,e))};
 }
 function extraordinaryBoss(wave,event){
  const devil=catalog.entities.find(d=>d.id===event.devil_id&&d.tier===2);
  if(!devil)throw new R.RuleError('Evento extraordinário exige um demônio de escalão intermediário.');
  const base=copy(wave.enemies.find(n=>n.boss)||wave.enemies[0]);
  base.hp=base.max_hp=wave.enemies.reduce((total,n)=>total+n.max_hp,0);
  const boss=enemy(base,devil);boss.boss=true;boss.special_dungeon_boss=true;
  boss.ability='basic';boss.name=devil.name+' — Demônio intermediário';
  return boss;
 }
 function populate(s,e,difficulty){
  const previous=Object.values(s.demonic_vessels||{});
  // Na regra 5e, a cópia parte do acompanhante da sala final; antes, partia da primeira sala.
  const base=copy(R.combat5e.on?e.dungeon_waves[2].enemies.at(-1):e.dungeon_waves[0].enemies[0]);
  const recent=new Set(Object.values(s.dungeons?.runs||{}).filter(r=>r.id!==e.dungeon_run).sort((a,b)=>(a.started_at||0)-(b.started_at||0)).slice(-2).flatMap(r=>(r.waves_at_start||[]).flatMap(w=>w.enemies.map(n=>n.devil_id).filter(Boolean))));
  const selected=[];
  for(const [index,wave] of e.dungeon_waves.entries()){
   const maximum=index===2?difficulty:Math.max(1,difficulty-2+index);
   wave.enemies=wave.enemies.map((n,i)=>{
    const tier=index===2&&i===0?difficulty:1+Math.floor(random()*maximum);
    const choices=ofTier(tier),count=id=>selected.filter(x=>x===id).length,min=Math.min(...choices.map(x=>count(x.id)));
    const pool=choices.filter(x=>count(x.id)===min),fresh=pool.filter(x=>!recent.has(x.id));
    const entity=draw(fresh.length?fresh:pool);selected.push(entity.id);
    return enemy(n,entity);
   });
  }
  if(previous.length){const wave=e.dungeon_waves[2],slot=wave.enemies.length-1,n=vessel(base,draw(previous),e);n.id=wave.enemies[slot].id;wave.enemies[slot]=n;}
  e.enemies=copy(e.dungeon_waves[0].enemies);
 }
 function capture(s,e,before){
  if(!e?.demonic_dungeon)return '';
  const r=s.dungeons.runs[e.dungeon_run],lines=[];
  const prior=before?.dungeons?.encounter;
  if(!r||r.status!=='active'&&(prior?.dungeon_run!==e.dungeon_run||prior.outcome))return '';
  for(const uid of e.members){
   const c=s.chars[uid];
   if(!c||c.hp>0||(e.escaped||[]).includes(uid)||r.demonic_losses?.[uid])continue;
   const enemy=e.enemies.find(n=>n.id===c.demonic_last_enemy),devil=catalog.entities.find(x=>x.id===enemy?.devil_id)||draw(ofTier(e.demonic_dungeon.difficulty));
   const id=e.dungeon_run+'-V'+(1+Object.keys(r.demonic_losses||{}).length);
   (r.demonic_losses ||= {})[uid]=id;
   const sheet=copy(c);delete sheet.medical;delete sheet.medical_history;delete sheet.demonic_last_enemy;
   (s.demonic_vessels ||= {})[id]={id,devil_id:devil.id,sheet,personality:voice(sheet,devil,id),created_at:clock().getTime()};
   if(c.medical?.status!=='hospitalized'){
    const hpBefore=Math.max(1,before?.chars?.[uid]?.hp||1);
    R.medical.hit(e,c,{target:uid,enemy:c.demonic_last_enemy??null,kind:'mágico',intent:'nao-letal'},hpBefore,hpBefore);
   }
   delete c.demonic_last_enemy;
   lines.push('🔥 '+c.name+' foi encaminhado à Enfermaria. Uma cópia demoníaca ficou na masmorra como receptáculo de '+devil.name+'.');
  }
  return lines.join('\n');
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
 return {warning,populate,capture,bonus,extraordinaryBoss};
}
if(typeof module!=='undefined')module.exports={createDemonicDungeons};
