const assert=require('node:assert/strict'),{battle,micro,defenseProbe,familyProbe}=require('../tools/evaluate_p2'),D=require('../src/catalog.json');
const catalog=JSON.stringify(D),set={levels:[20,50,50,50],difficulty:'normal',resources:'completo',healer:true},first=battle(set,20261113);assert.deepEqual(battle(set,20261113),first);assert.equal(first.participants.length,4);assert(!first.censored);assert(first.attacks>=first.hits);assert(first.participants.every(p=>p.min_hp>=0&&p.min_hp<=1));assert.equal(JSON.stringify(D),catalog);
for(const k of ['ki','zetten','pele','zona','afinidade','combinacao']){const r=micro(k);assert(r.mana>=0);assert(r.actions>0);}
const combo=micro('combinacao',{interrupt:true});assert.equal(combo.damage,0);assert.equal(combo.mana,100);assert.equal(combo.actions,1);
const a=defenseProbe('nenhum'),b=defenseProbe('pele');assert(b.mean_damage_4_hits<a.mean_damage_4_hits);assert.equal(defenseProbe('pele',2).mean_damage_4_hits,defenseProbe('nenhum',2).mean_damage_4_hits);
for(const k of Object.keys(D.MAGIC_FAMILY_PROFILES))assert(familyProbe(k).action_used);
console.log('P2: determinismo, catálogo intacto, métricas individuais, interrupção paga, teto defensivo e dez afinidades executadas.');
