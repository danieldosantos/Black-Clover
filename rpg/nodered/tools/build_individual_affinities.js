/* Regenera somente o catálogo individual; não modifica os snapshots legados. */
const fs=require('node:fs'),path=require('node:path'),{buildIndividualAffinitiesCatalog}=require('../src/individual-affinities-catalog');
const file=path.resolve(__dirname,'../src/catalog.json'),D=JSON.parse(fs.readFileSync(file));D.INDIVIDUAL_AFFINITIES=buildIndividualAffinitiesCatalog();
const names=D.MAGIC_CATALOG.map(x=>x.name);if(names.length!==104||names.some(n=>!D.INDIVIDUAL_AFFINITIES[n]))throw Error('Cobertura incompleta.');
function structure(v){if(typeof v==='number')return '#';if(Array.isArray(v))return v.map(structure);if(v&&typeof v==='object')return Object.fromEntries(Object.keys(v).sort().filter(k=>!['amount','duration','bonus'].includes(k)).map(k=>[k,structure(v[k])]));return v;}
if(new Set(Object.values(D.INDIVIDUAL_AFFINITIES).map(x=>JSON.stringify(structure(x.program)))).size!==104)throw Error('Programa repetido; valores não distinguem regras.');
fs.writeFileSync(file,JSON.stringify(D,null,2)+'\n');console.log('104 afinidades individuais regeneradas; programas distintos sem depender de nomes, custos ou números.');
