/* Verifica as regras 5e de teste contra a cópia montada. */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {montar}=require('./montar'),{character,rng}=require('../../tools/evaluate_balance'),{ficha,traje,TRAJES}=require('./perfis');
const dir=montar();test.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
const D=require(path.join(dir,'src/catalog.json')),{createRules}=require(path.join(dir,'src/rules.js'));
const criar=(semente=1)=>createRules(D,()=>new Date('2027-02-03T15:00:00Z'),rng(semente));
const encontro=(R,chars,dif='normal')=>R.encounter(chars,dif,null,2,'defense-d20-v1',1,{enabled:true,source:'quest',open_party:true});
const pessoa=(R,nv,stats={})=>{const c=character(R,nv,'destruicao');Object.assign(c.stats,stats);return c;};

test('CA não recebe treino e o ataque recebe',()=>{const R=criar(),c=pessoa(R,100,{D:5,I:4,F:3,P:5}),d=R.defenses(c);assert.equal(d.physical_attack,3+6);assert.equal(d.physical_defense,19);assert.equal(d.magic_defense,18);});
test('ficha da criatura não muda com atributos, equipamento ou HP do grupo',()=>{const criatura=s=>{const R=criar(7),e=encontro(R,[pessoa(R,20,s)]),n=e.enemies[0];return {ca:R.defenses(n).physical_defense,hp:n.max_hp,dano:n.damage,stats:n.stats};};assert.deepEqual(criatura({D:0,I:0,V:0,F:0}),criatura({D:5,I:5,V:5,F:5}));});
test('tamanho do grupo muda a quantidade, não a força',()=>{const R=criar(3),um=encontro(R,[pessoa(R,20)]),quatro=encontro(R,Array.from({length:4},()=>pessoa(R,20)));assert.equal(um.enemies.length,1);assert.equal(quatro.enemies.length,4);for(const n of [...um.enemies,...quatro.enemies]){const f=ficha(n.bestiary_snapshot,20);assert.equal(n.max_hp,f.hp);assert.equal(n.damage,f.dano);}});
test('Vigor vira HP, mantém a proporção e não acumula',()=>{const R=criar(),c=pessoa(R,1,{V:3});c.hp=375;R.vigorHp(c);R.vigorHp(c);assert.equal(c.max_hp,975);assert.equal(c.hp,488);c.stats.V=0;R.vigorHp(c);assert.equal(c.max_hp,750);assert.equal(c.hp,375);const caido=pessoa(R,1,{V:3});caido.hp=0;assert.equal(R.vigorHp(caido).hp,0);});
test('Vigor não reduz mais o golpe',()=>{for(const V of [0,5]){const R=criar(),c=pessoa(R,50,{V}),p={a:c},e=encontro(R,[c]);e.members=['a'];R.begin(e,p);e.defended=[];const antes=c.hp=c.max_hp;R.applyDamage(e,p,{target:'a',raw:400,kind:'físico',intent:'nao-letal'});assert.equal(antes-c.hp,400);}});
test('só duas resistências recebem treino',()=>{const R=criar(),c=pessoa(R,100);assert.deepEqual(['F','D','V','P','I','M'].filter(a=>R.saveTraining(c,a)),['V','I']);assert.equal(R.saveTraining(c,'V'),6);});
test('resistência: 20 não salva e 1 não condena por si só',()=>{for(const [dado,cd,esperado]of [[.999,40,true],[.999,60,false],[0,1,true]]){const R=createRules(D,()=>new Date('2027-02-03T15:00:00Z'),()=>dado),c=pessoa(R,50,{V:5}),p={a:c},e=encontro(R,[c]);e.members=['a'];const r=R.battleConditions.check(e,p,'p:a','V',cd,{resistance:true});assert.equal(r.success,r.total>=cd);if(cd!==40)assert.equal(r.success,esperado);}});
test('todas as criaturas geram ficha válida em sua faixa',()=>{for(const b of D.BESTIARY)for(const nv of [1,b.min_level,b.max_level,100])for(const dif of ['normal','dificil'])for(const a of ['common','elite','boss']){const f=ficha(b,nv,a,dif);assert.ok(f.nivel>=b.min_level&&f.nivel<=b.max_level,b.id);assert.ok(f.ca>=10&&f.ca<=21&&f.hp>0&&f.dano>0,b.id);assert.equal(new Set(f.saves).size,2);assert.ok(Object.values(f.stats).every(Number.isInteger));}});
test('src/ em uso continua intacto',()=>{const {createRules:atual}=require('../../src/rules'),R=atual(D),c=character(R,1,'fisico');assert.equal(R.defenses(c).physical_defense,13);assert.equal(R.saveTraining,undefined);});

const cru=(c,a)=>c.stats[a]||0,trajar=(tipo,level,stats)=>traje({traje:tipo,level,stats},cru);
test('traje: melhoria por nível, tetos de atributo e Força da pesada',()=>{
 for(const [nv,m]of [[1,0],[24,0],[25,1],[45,2],[65,3],[85,4],[100,4]])assert.equal(trajar('leve',nv,{D:2,I:1}).fisica,12+m);
 assert.equal(trajar('medio',1,{D:5,I:5}).fisica,14);assert.equal(trajar('medio',1,{D:5,I:5}).magica,14);
 assert.deepEqual(trajar('pesado',1,{F:3,D:5,I:5}),{tipo:'pesado',fisica:14,magica:13});
 assert.notEqual(trajar('pesado',1,{F:2,D:0,I:0}).tipo,'pesado');
});
test('traje: sem escolha, usa o de maior soma; escolha válida prevalece',()=>{for(let F=0;F<=5;F++)for(let D=0;D<=5;D++)for(let I=0;I<=5;I++){const s={F,D,I},a=trajar(undefined,50,s);for(const k of Object.keys(TRAJES))if(F>=TRAJES[k].forca){const x=trajar(k,50,s);assert.equal(x.tipo,k);assert.ok(a.fisica+a.magica>=x.fisica+x.magica);}}});
test('proteção da loja continua somando ao traje',()=>{const R=criar(),c=pessoa(R,50,{D:3,I:3,F:0}),antes=R.defenses(c);c.inventory={...(c.inventory||{}),C25:1};c.equipment={...(c.equipment||{}),body:'C25'};const d=R.defenses(c);assert.equal(d.physical_defense,antes.physical_defense+2);assert.equal(d.magic_defense,antes.magic_defense+2);});
test('duelo: Vigor aplicado aos dois antes do registro inicial',()=>{
 const R=criar(),s={chars:{a:pessoa(R,20,{V:3}),b:pessoa(R,20,{V:0})},lobby:[],encounter:null},cfg={ARENA_ENABLED:'true',ARENA_GROUP_JID:'arena',RULESET_APPROVED:'true',MAGIC_SPECIALIZATIONS_ENABLED:'true'};
 R.ensure(s);s.chars.a.name='Alfa';s.chars.b.name='Beta';s.chars.a.coins=25;const base=s.chars.b.max_hp;
 R.arena.command(s,'a','arena','/desafiar Beta',cfg);R.arena.command(s,'b','arena','/aceitar-duelo DU-000001',cfg);
 assert.equal(s.chars.a.max_hp,Math.floor(base*1.3));assert.equal(s.chars.b.max_hp,base);assert.equal(s.arena.encounter.initial.a.hp,s.chars.a.hp);
});
test('masmorra: sozinho enfrenta só o chefe na sala final; grupo enfrenta a onda extra',()=>{
 for(const n of [1,4]){const R=criar(5),chars=Object.fromEntries(Array.from({length:n},(_,i)=>['p'+i,pessoa(R,50)]));for(const c of Object.values(chars)){R.career(c).rank=16;c.squad='touros-negros';}
  const s={chars,lobby:[],encounter:null,dungeons:{runs:{},portal:{id:'T',tier:2,status:'open',members:Object.keys(chars),close_at:0,created_at:0}}};
  R.dungeon.close(s,{MEDICAL_ENABLED:'true',BESTIARY_ENABLED:'true',CRITICAL_HITS_ENABLED:'true'});const w=s.dungeons.encounter.dungeon_waves;
  assert.equal(w[2].enemies.length,n===1?1:w[0].enemies.length+1);assert.ok(w[2].enemies[0].boss);for(const x of w)for(const e of x.enemies)assert.ok(e.damage>0&&e.max_hp>0&&e.ficha_5e);}
});
