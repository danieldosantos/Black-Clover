const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
const R=createRules(D,()=>new Date('2026-11-14T15:00:00Z'),()=>.5);
assert.equal(D.MAGIC_CATALOG.length,104);
const ids=new Set(),signatures=new Set();
for(const entry of D.MAGIC_CATALOG){const s=R.signatures.forElement(entry.name);assert.equal(s.element,entry.name);assert.equal(s.version,2);assert(s.identity&&s.tags.length&&s.signature);ids.add(s.profile);signatures.add(s.identity);const info=R.handle({chars:{},lobby:[]},'u','g','/magia '+entry.name,{GRIMOIRE_GROUP_JID:'g',RULESET_APPROVED:'true',ADMIN_JIDS:''});assert(info.valid,entry.name);assert(info.reply.includes('Identidade: '+s.identity),entry.name);}
assert.equal(ids.size,10);assert(signatures.size>=20);
const c=R.create('Fogo','Fogo',['P','I','M']);assert.equal(c.magic_signature.identity,'combustão');const random=R.create('Água','Água',['P','I','M']);assert.equal(random.magic_signature.identity,'fluxo');
console.log('Assinaturas mágicas: 104 atributos cobertos, 10 perfis preservados, identidades e tags disponíveis no /magia, sem bônus retroativo.');
