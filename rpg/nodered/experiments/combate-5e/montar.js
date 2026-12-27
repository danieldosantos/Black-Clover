/* Monta uma cópia temporária do motor com as regras 5e de teste. Não altera src/ nem publica nada.
 * Cada troca exige a quantidade exata de trechos: se src/ mudar, a montagem falha em vez de aplicar pela metade. */
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const raiz=path.resolve(__dirname,'../..');
const VIGOR=/((?:(?:R\.)?items\.stat\(\w+,'V'\)|\b(?:n|c|target)\.stats\??\.V|H\.entity\(e,p,q\)\.stats\.V)(?:\|\|0\))?)\*100/g;
const CD=/\b10\+(?=\(?(?:R\.)?items\.stat\([\w.]+,'P'\)|c\.stats\.P\+|Math\.max\(R\.items\.stat\(c,'F'\))/g;
const trocas={
 'rules.js':[
  // Proficiência entra só no ataque; criaturas usam a CA da própria ficha.
  ["physical_defense:10+(items.stat(c,'D')||0)+training(c)+items.bonuses(c).physical_defense","physical_defense:c.ficha_5e?c.ficha_5e.ca:PERFIS_5E.traje(c,items.stat).fisica+items.bonuses(c).physical_defense",1],
  ["magic_defense:10+(items.stat(c,'I')||0)+training(c)+items.bonuses(c).magic_defense+stageBenefits(c).defense","magic_defense:c.ficha_5e?c.ficha_5e.ca_magica:PERFIS_5E.traje(c,items.stat).magica+items.bonuses(c).magic_defense+stageBenefits(c).defense",1],
  ["  const usesDice =",`  const saveTraining=(c,a)=>(c.ficha_5e?.saves||PERFIS_5E.RESISTENCIAS[c.specialization]||['D','V']).includes(a)?training(c):0;
  // Vigor vira HP. A proporção de HP é mantida e repetir a chamada não soma de novo.
  function vigorHp(c){const antes=c.vigor_hp||0,base=c.max_hp-antes,novo=Math.floor(base*PERFIS_5E.HP_POR_VIGOR*(items.stat(c,'V')||0));if(novo!==antes){const razao=c.hp/c.max_hp;c.max_hp=base+novo;c.hp=c.hp>0?Math.max(1,Math.round(c.max_hp*razao)):0;c.vigor_hp=novo;}return c;}
  const usesDice =`,1],
  ["if(!['normal','dificil'].includes(difficulty))fail('Dificuldade: normal ou dificil.');","if(!['normal','dificil'].includes(difficulty))fail('Dificuldade: normal ou dificil.');chars.forEach(vigorHp);",1],
  ["let n=Math.floor(Math.max(0,criticalRaw(hit.roll,hit.raw)-","let n=Math.floor(Math.max(0,criticalRaw(hit.roll,hit.raw)*(e.arena_version===1?PERFIS_5E.ARENA[hit.kind==='físico'?'fisico':'magico']:1)-",1],
  // O tamanho do grupo define quantas criaturas aparecem, não a força de cada uma.
  ["if(e.bestiary_version!==1)return e;","if(e.bestiary_version!==1||e.combate_5e===1)return e;",1],
  [/bonus=\(n\.stats\[attribute\]\|\|0\)\+training\(n\)/g,"bonus=(n.stats[attribute]||0)+saveTraining(n,attribute)",1]
 ],
 'bestiary.js':[
  ["if(e.enemy_pressure_version!==1||raw<=0)return raw;","if(raw<=0)return raw;return prepared?Math.floor(raw*PERFIS_5E.PREPARADO):raw;",1],
  ["if(e.enemy_pressure_version!==1)return hit;","return hit;",1],
  ["e.bestiary_version=1;e.plan.bestiary=","for(const n of e.enemies){const f=PERFIS_5E.ficha(n.bestiary_snapshot,n.level,threatClass(n),e.difficulty);n.ficha_5e=f;n.level=f.nivel;n.stats={...f.stats};n.hp=n.max_hp=f.hp;n.damage=f.dano;}e.combate_5e=1;\n e.bestiary_version=1;e.plan.bestiary=",1]
 ],
 'battle-conditions.js':[
  ["bonus=(R.items.stat(c,attribute)||0)+R.training(c)+(opts.resistance&&c.boss?2:0),success=used===20||used!==1&&used+bonus>=dc","bonus=(R.items.stat(c,attribute)||0)+(opts.resistance?R.saveTraining(c,attribute):R.training(c))+(opts.resistance&&c.boss?2:0),success=opts.resistance?used+bonus>=dc:used===20||used!==1&&used+bonus>=dc",1]
 ],
 'dungeons.js':[
  // Quem entra sozinho enfrenta só o chefe na última sala.
  ["extra_enemy:index===2}","extra_enemy:index===2&&chars.length>1}",1],
["n.hp=n.max_hp=Math.ceil(n.hp*1.4);n.damage=Math.ceil(n.damage*1.2);","",2],
  ["n.hp=n.max_hp=Math.max(1,Math.ceil(n.max_hp*scale*","const portal=PERFIS_5E.MASMORRA.portal[e.dungeon_tier]||{hp:1,dano:1};n.damage=Math.ceil(n.damage*portal.dano);n.hp=n.max_hp=Math.max(1,Math.ceil(n.max_hp*portal.hp*scale*",1],
  ["n.hp=n.max_hp=Math.ceil(n.hp*1.5);n.damage=Math.ceil(n.damage*1.15);","n.hp=n.max_hp=Math.ceil(n.hp*PERFIS_5E.MASMORRA.chefe_hp);n.damage=Math.ceil(n.damage*PERFIS_5E.MASMORRA.chefe_dano);",1]
 ],
 'arena.js':[
  ["const members=[r.from,r.to],party=","R.vigorHp(s.chars[r.from]);R.vigorHp(s.chars[r.to]);const members=[r.from,r.to],party=",1],
  ["bonus=R.items.stat(c,attribute)+R.training(c)","bonus=R.items.stat(c,attribute)+R.saveTraining(c,attribute)",1]],
 'items.js':[["bonus=(n.stats.V||0)+R.training(n)","bonus=(n.stats.V||0)+R.saveTraining(n,'V')",1]],
 'legacy-magic-conditions.js':[["(R.items.stat(target,attribute)||0)+R.training(target)","(R.items.stat(target,attribute)||0)+R.saveTraining(target,attribute)",1]],
 'unique-magic.js':[["(R.items.stat(target,attribute)||0)+R.training(target)","(R.items.stat(target,attribute)||0)+R.saveTraining(target,attribute)",1]],
 'specialization-tactics.js':[
  ["base:t.kind==='basic'?R.basicMagic(n):R.magic(n),","base:n.ficha_5e?Math.floor(n.damage*(t.kind==='basic'?.5:1)):t.kind==='basic'?R.basicMagic(n):R.magic(n),",1],
  ["(R.items.stat(c,attribute)||0)+R.training(c)","(R.items.stat(c,attribute)||0)+R.saveTraining(c,attribute)",1]]
};
const ESPERADO={vigor:27,cd:15,natural:6};
function trocar(texto,[de,para,vezes],arquivo){const n=typeof de==='string'?texto.split(de).length-1:(texto.match(de)||[]).length;if(n!==vezes)throw Error(`${arquivo}: esperava ${vezes} trecho(s), achei ${n}: ${String(de).slice(0,90)}`);return typeof de==='string'?texto.split(de).join(para):texto.replace(de,()=>para);}
// Índice de itens só nas cópias simuladas, nas duas versões: mesma resposta, sem percorrer a loja a cada consulta.
const INDICE=["byId=id=>D.ITEMS.find(i=>i.id===String(id).toUpperCase())","byId=(m=>id=>m.get(String(id).toUpperCase()))(D.ITEMS.reduce((m,i)=>m.has(i.id)?m:m.set(i.id,i),new Map()))",1];
function indexar(dir){const f=path.join(dir,'src/items.js');fs.writeFileSync(f,trocar(fs.readFileSync(f,'utf8'),INDICE,'items.js'));return dir;}
function copiarAtual(){const d=fs.mkdtempSync(path.join(os.tmpdir(),'combate-atual-'));fs.cpSync(path.join(raiz,'src'),path.join(d,'src'),{recursive:true});return indexar(d);}
function montar(destino=fs.mkdtempSync(path.join(os.tmpdir(),'combate-5e-'))){
 fs.cpSync(path.join(raiz,'src'),path.join(destino,'src'),{recursive:true});
 const total={vigor:0,cd:0,natural:0};
 for(const f of fs.readdirSync(path.join(destino,'src')).filter(f=>f.endsWith('.js'))){
  const alvo=path.join(destino,'src',f);let t=fs.readFileSync(alvo,'utf8');const original=t;
  for(const troca of trocas[f]||[])t=trocar(t,troca,f);
  t=t.replace(VIGOR,(_,a)=>{total.vigor++;return a+'*0';}).replace(CD,()=>{total.cd++;return '8+';});
  // Resistência não tem sucesso ou falha automáticos por 20/1 natural. story.js é teste de exploração.
  if(f!=='story.js')t=t.replace(/die===20\|\|\(die!==1&&die\+bonus>=dc\)/g,()=>{total.natural++;return 'die+bonus>=dc';});
  if(/PERFIS_5E/.test(t))t="const PERFIS_5E=require('./perfis-5e');\n"+t;
  if(f==='rules.js')t=t.replace(/return api;\s*\}\s*(?=if\(typeof module)/,()=>'api.saveTraining=saveTraining;api.vigorHp=vigorHp;return api;\n}\n');
  if(t!==original)fs.writeFileSync(alvo,t);
 }
 if(JSON.stringify(total)!==JSON.stringify(ESPERADO))throw Error('src/ mudou; revise as trocas: '+JSON.stringify(total)+' esperado '+JSON.stringify(ESPERADO));
 fs.copyFileSync(path.join(__dirname,'perfis.js'),path.join(destino,'src/perfis-5e.js'));
 return destino;
}
module.exports={montar,copiarAtual,indexar,raiz};
if(require.main===module)console.log(montar());
