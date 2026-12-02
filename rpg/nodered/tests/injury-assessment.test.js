const assert=require('node:assert/strict'),{assessInjury}=require('../src/injury-assessment');
let r=assessInjury(200,750,1000);assert.equal(r.hp_lost,200);assert.equal(r.effective_damage,1000);assert.equal(r.overkill,800);assert(r.knocked_out);assert(r.massive_by_max_hp);assert(r.massive_by_current_hp);
r=assessInjury(200,750,949);assert(!r.massive_by_max_hp);r=assessInjury(200,750,950);assert(r.massive_by_max_hp);
r=assessInjury(200,750,399);assert(!r.massive_by_current_hp);r=assessInjury(200,750,400);assert(r.massive_by_current_hp);
r=assessInjury(1,750,2);assert(!r.massive_by_max_hp);assert(r.massive_by_current_hp);
r=assessInjury(300,750,100);assert.equal(r.hp_after,200);assert.equal(r.overkill,0);assert(!r.knocked_out);
r=assessInjury(0,750,1000);assert(!r.knocked_out);assert(!r.massive_by_max_hp);for(const args of [[NaN,750,10],[100,0,10],[100,750,-1],[751,750,10]])assert.throws(()=>assessInjury(...args));
console.log('OK avaliação isolada: dano efetivo versus HP perdido, excesso, limites das duas políticas e entradas inválidas. Nenhuma regra de morte ativada.');
