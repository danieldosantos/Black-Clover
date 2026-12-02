/* Catálogo editorial calculado pelo mesmo motor, sem banco ou provedores de IA. */
const D=require('../nodered/src/catalog.json'),{createRules}=require('../nodered/src/rules'),R=createRules(D,()=>new Date('2026-11-21T16:00:00Z'),()=>.5);
process.stdout.write('## Catálogo de entidades e técnicas demoníacas\n\nEntidades e poderes originais da campanha, com requisitos comuns descritos em Contratos demoníacos. Cada entrada é um arquétipo; o vínculo individual é estabelecido pelo ritual.\n\n'+D.DEVIL_CONTRACTS.entities.map(d=>'### '+d.id+' — '+d.name+'\n\n'+R.devils.detail(d)).join('\n\n')+'\n');
