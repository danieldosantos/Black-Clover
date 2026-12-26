const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
let seed=9;const R=createRules(D,()=>new Date('2026-12-25T15:00:00Z'),()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296));
const fresh=D.BESTIARY.filter(b=>Number(b.id.slice(1))>=63),bosses=fresh.filter(b=>b.dungeon_boss_only),party=(level,n=3)=>Array.from({length:n},(_,i)=>{const c=R.create('Mago'+i,'Fogo',['P','I','M']);c.level=level;return c;});
assert.equal(fresh.length,190);assert.equal(new Set(D.BESTIARY.map(b=>b.name.toLowerCase())).size,D.BESTIARY.length);assert.equal(bosses.length,12);
const categories=['animal','humano','besta_magica','construto','criatura_magica','morto_vivo','planta','dragao','demonio_inferior','demonio_intermediario'];
for(const b of fresh){assert(b.lore&&b.origin.includes('SRD 5.2')&&b.min_level<b.max_level,b.id);assert(categories.includes(b.category),b.id);if(b.tactic)assert.equal(b.active_power.id,b.tactic);
 const chars=party(b.min_level),e=R.encounter(chars,'normal',null,2,'defense-d20-v1',1,{enabled:true,source:b.dungeon_boss_only?'dungeon':'quest',tier:3,creature_ids:[b.id]});
 assert(e.enemies.every(n=>n.bestiary_id===b.id&&n.hp>0&&n.damage>0),b.id);if(b.tactic)assert.equal(e.enemies[0].tactic.id,b.tactic);assert(R.bestiary.command('/criatura '+b.id).includes(b.name));}
// Chefes só aparecem em masmorra de elite, no máximo um por sala.
for(const [source,tier] of [['quest'],['adventure'],['dungeon',1],['dungeon',2]])assert(!R.bestiary.eligibleProfiles(party(95),{source,tier}).some(b=>bosses.includes(b)));
assert.equal(R.bestiary.eligibleProfiles(party(95),{source:'dungeon',tier:3}).filter(b=>bosses.includes(b)).length,12);
for(let i=0;i<60;i++){const e=R.encounter(party(95),'normal',null,2,'defense-d20-v1',1,{enabled:true,source:'dungeon',tier:3});assert(e.enemies.filter(n=>n.bestiary_snapshot.dungeon_boss_only).length<=1);}
// Toda categoria nova sorteada em missão encontra adversário na faixa.
for(const level of [1,20,40,60,75,90,100])for(const category of ['morto_vivo','planta','dragao']){const ok=R.bestiary.eligibleProfiles(party(level),{source:'quest',enemy_categories:[category]});if(!ok.length)continue;const e=R.encounter(party(level),'normal',null,2,'defense-d20-v1',1,{enabled:true,source:'quest',enemy_categories:[category]});assert(e.enemies.every(n=>n.bestiary_snapshot.category===category));}
// As três categorias novas podem ser reveladas pelo quadro de missões.
const seen=new Set();for(let i=0;i<200;i++){const q={id:'QX',random_threat:true,title:'t',objective:'o'};seen.add(R.questBoard.revealThreat({quest_runs:{}},q,party(38),{enabled:true})[0]);}
for(const c of ['morto_vivo','planta','dragao'])assert(seen.has(c),c);
console.log('OK expansão do bestiário: 190 fichas, táticas, chefes de elite e categorias novas nas missões.');
// Masmorras usam ruínas, bosque ou estrada: todo chefe precisa existir em um desses lugares.
assert(D.BESTIARY.filter(b=>b.dungeon_boss_only).every(b=>b.habitats.some(h=>['ruinas','floresta','rural','qualquer'].includes(h))));
// Lista paginada, filtros e busca por nome.
const cmd=t=>R.bestiary.command(t);for(const t of ['/bestiario','/bestiario 40','/bestiario 40 2','/bestiario nivel 95','/bestiario dragões','/bestiario mortos-vivos','/bestiario besta mágica'])assert(cmd(t).length<3000,t);
let listed=new Set();for(let page=1;;page++){const text=cmd('/bestiario 40 '+page);for(const m of text.matchAll(/^(B\d+) /gm))listed.add(m[1]);if(!text.includes('Próxima'))break;}
assert.deepEqual([...listed].sort(),D.BESTIARY.filter(b=>b.min_level<=40&&b.max_level>=40).map(b=>b.id).sort());
assert(cmd('/criatura tarrasca').startsWith('B247'));assert(cmd('/criatura Lobo de Mana').startsWith('B11'));assert.throws(()=>cmd('/criatura dragão vermelho'),/Mais de uma/);for(const t of ['/bestiario 0','/bestiario xyz','/bestiario 40 99','/criatura zz'])assert.throws(()=>cmd(t));
console.log('OK consulta do bestiário: resumo, filtros, páginas e nome.');
