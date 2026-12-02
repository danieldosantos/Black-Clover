const assert=require('node:assert/strict');
const {createRules}=require('../src/rules'),D=require('../src/catalog.json');
const tests=[],test=(name,run)=>tests.push([name,run]);
const cfg={RULESET_APPROVED:'true',SHOP_GROUP_JID:'shop',SHEETS_GROUP_JID:'s',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',ARENA_GROUP_JID:'arena',ARENA_ENABLED:'true',ADMIN_JIDS:'admin'};
function fixture(id='W12'){
 let value=.999,calls=0;const R=createRules(D,()=>new Date('2026-11-15T12:00:00Z'),()=>{calls++;return value;});
 const c=R.create('Alice','Fogo',['F','D','P']);c.level=Math.max(10,D.ITEMS.find(i=>i.id===id)?.level||1);c.inventory={[id]:1};c.equipment={weapon:id};
 const p={u:c},e=R.encounter([c],'normal');e.members=['u'];R.begin(e,p);e.cursor=e.order.indexOf('p:u');e.positions['p:u']=4;e.positions['e:1']=6;e.npc_reactions={'e:1':e.round};e.enemies[0].hp=e.enemies[0].max_hp=10000;e.enemies[0].stats.V=0;
 return {R,c,p,e,set:v=>value=v,calls:()=>calls};
}
test('24 armas possuem IDs únicos, dados válidos, compra e revenda',()=>{
 const weapons=D.ITEMS.filter(i=>i.weapon&&i.source==='shop');assert.equal(weapons.length,24);assert.equal(new Set(D.ITEMS.map(i=>i.id)).size,D.ITEMS.length);
 for(const i of weapons){assert.match(i.weapon.damage_dice,/^(1d(4|6|8|10|12)|2d6)$/);assert.equal(i.effect.physical_attack,1);assert.equal(i.sale,Math.floor(i.price/2));assert.equal(i.weapon.reach,2);}
 const {R}=fixture();let s={chars:{u:R.create('Ana','Fogo',['F','D','P'])},lobby:[]};s.chars.u.coins=500;R.ensure(s);
 let r=R.handle(s,'u','shop','/arsenal',cfg);assert(r.valid,r.reply);assert(r.reply.includes('W24'));assert(!R.handle(s,'u','s','/arsenal',cfg).valid);
 r=R.handle(s,'u','shop','/comprar W01 1',cfg);assert(r.valid,r.reply);s=r.state;assert.equal(s.chars.u.coins,460);
 r=R.handle(s,'u','s','/equipar W01',cfg);assert(r.valid,r.reply);s=r.state;assert.equal(R.defenses(s.chars.u).physical_attack,4);assert(R.sheet(s.chars.u).includes('+1d4'));
 assert(!R.handle(s,'u','shop','/vender W01 1',cfg).valid);s=R.handle(s,'u','s','/desequipar arma',cfg).state;s=R.handle(s,'u','shop','/vender W01 1',cfg).state;assert.equal(s.chars.u.coins,480);
});
test('cada arma soma dados reais uma vez após o dano básico ou comum e registra no histórico',()=>{
 for(const i of D.ITEMS.filter(i=>i.weapon))for(const action of ['atacar','atacar-basico','atacar-av']){
 const {R,c,p,e}=fixture(i.id),before=c.mana,base=action==='atacar-basico'?R.basicPhysical(c):R.physical(c),[count,sides]=i.weapon.damage_dice.split('d').map(Number);
 const text=R.act(e,p,'u',action,1);const roll=e.attack_log.at(-1);assert.equal(roll.weapon_damage.total,count*sides,i.id);assert.equal(roll.damage,base+count*sides,i.id);assert.equal(roll.bonus,R.defenses(c).physical_attack);assert.equal(c.mana,before);assert(e.turn_action);assert(text.includes(i.weapon.damage_dice));assert.equal(roll.weapon_damage.item_id,i.id);
 }});
test('erro, ataque mágico e encontro legado não recebem dado; sem crítico multiplicado',()=>{
 for(const mode of ['miss','magic','legacy']){const {R,p,e,set}=fixture();if(mode==='miss')set(0);if(mode==='legacy')delete e.weapon_arsenal_version;R.act(e,p,'u',mode==='magic'?'magia':'atacar',1);const r=e.attack_log.at(-1);assert.equal(r.weapon_damage,undefined);if(mode==='miss')assert.equal(r.damage,0);if(mode==='legacy')assert.equal(r.damage,R.physical(p.u));}
});
test('Vigor e proteção absorvem o dado; equipamento inválido não concede bônus',()=>{
 const {R,c,p,e}=fixture();e.enemies[0].stats.V=5;R.act(e,p,'u','atacar',1);assert.equal(e.attack_log.at(-1).damage,0);
 for(const change of [c=>c.inventory.W12=0,c=>c.level=1,c=>c.equipment={accessory1:'W12'}]){const f=fixture();change(f.c);assert.equal(f.R.items.weapon(f.c),null);assert.equal(f.R.items.bonuses(f.c).physical_attack,0);}
});
test('dado de arma é somado depois de Zetten, sem multiplicar junto',()=>{const {R,c,p,e}=fixture('W12');R.kiControl.consume=()=>2;R.act(e,p,'u','atacar',1);assert.equal(e.attack_log.at(-1).damage,2*R.physical(c)+8);});
test('rolagem de 2d6 preserva dois dados e não duplica ao reutilizar a mesma resolução',()=>{
 const {R,c,e,calls}=fixture('W23');const roll={kind:'physical',success:true};const before=calls();assert.equal(R.items.weaponDamage(e,c,roll),12);assert.deepEqual(roll.weapon_damage.dice,[6,6]);assert.equal(R.items.weaponDamage(e,c,roll),12);assert.equal(calls()-before,2);
});
test('alcance inválido e troca durante encontro são recusados sem consumir arma nem ouro',()=>{
 const {R,p,e}=fixture('W01');e.positions['p:u']=-30;const s={chars:p,lobby:[],encounter:e};const r=R.handle(s,'u','a','/acao atacar 1',cfg);assert(!r.valid);assert.deepEqual(r.state,s);assert(!R.handle(s,'u','s','/desequipar arma',cfg).valid);
});
test('Arena guarda dado no ataque pendente; esquiva não rerrola e barreira reduz o total',()=>{
 for(const reaction of ['esquivar','barreira']){
 const f=fixture('W23'),{R}=f;let s={chars:{alice:f.c,bob:R.create('Bob','Fogo',['F','D','P'])},lobby:[]};s.chars.alice.name='Alice';s.chars.alice.coins=100;s.chars.bob.stats.I=1;R.ensure(s);
 let r=R.handle(s,'alice','arena','/desafiar Bob',cfg);assert(r.valid,r.reply);s=r.state;const id=Object.keys(s.arena.requests).at(-1);r=R.handle(s,'bob','arena','/aceitar-duelo '+id,cfg);assert(r.valid,r.reply);s=r.state;const e=s.arena.encounter;e.cursor=e.order.indexOf('p:alice');e.positions['p:bob']=2;
 r=R.handle(s,'alice','arena','/acao atacar 1',cfg);assert(r.valid,r.reply);s=r.state;assert(s.arena.encounter.pending);assert.equal(s.arena.encounter.pending.roll.weapon_damage.total,12);assert.equal(s.arena.encounter.pending.raw,R.physical(s.chars.alice)+12);
 const hp=s.chars.bob.hp;if(reaction==='esquivar')f.set(0);r=R.handle(s,'bob','arena','/reagir '+reaction,cfg);assert(r.valid,r.reply);s=r.state;assert.equal(s.chars.bob.hp,hp-(reaction==='esquivar'?0:R.physical(s.chars.alice)+12-200));assert.deepEqual(s.arena.encounter.attack_log.at(-1).weapon_damage.dice,[6,6]);
 }});
let failures=0;for(const [name,run]of tests)try{run();console.log('OK',name);}catch(e){failures++;console.error('FAIL',name,e.stack);}if(failures)process.exitCode=1;else console.log(`${tests.length} cenários do arsenal passaram (87 ataques de catálogo).`);
