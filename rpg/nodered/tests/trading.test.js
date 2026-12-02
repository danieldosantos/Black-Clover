const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
let date=new Date('2026-11-07T15:00:00Z');const R=createRules(D,()=>date,()=>.5),cfg={RULESET_APPROVED:'true',ADMIN_JIDS:'admin',SHEETS_GROUP_JID:'s',SHOP_GROUP_JID:'m'};
let s={chars:{a:R.create('Ana','Fogo',['P','I','M']),b:R.create('Beto','Água',['P','I','M']),c:R.create('Caio','Terra',['P','I','M'])},lobby:[],encounter:null};
s.chars.a.coins=100;s.chars.b.coins=500;s.chars.a.inventory={I02:2};s.chars.b.inventory={I04:1};
function send(t,u='a',g='m'){const r=R.handle(s,u,g,t,cfg);s=r.state;return r;}
assert(!send('/trocar Beto | I02 1 | ouro 100','a','s').valid);
assert(send('/trocar Beto | I02 1 | ouro 100').valid);let id=Object.keys(s.trade_pending)[0];assert.equal(s.chars.a.inventory.I02,2);assert.equal(s.chars.b.coins,500);
assert(!send('/aceitar-troca '+id,'c').valid);assert(send('/aceitar-troca '+id,'b').valid);assert.equal(s.chars.a.inventory.I02,1);assert.equal(s.chars.b.inventory.I02,1);assert.equal(s.chars.a.coins,190);assert.equal(s.chars.b.coins,400);assert(!send('/aceitar-troca '+id,'b').valid);assert.equal(s.trade_events.length,1);
assert(send('/trocar Beto | I02 1, ouro 20 | I04 1, ouro 10').valid);id=Object.keys(s.trade_pending)[0];assert(send('/aceitar-troca '+id,'b').valid);assert.equal(s.chars.a.coins,179);assert.equal(s.chars.b.coins,408);assert.equal(s.chars.a.inventory.I04,1);
assert(send('/presentear Beto | I04 1').valid);assert.equal(s.chars.a.inventory.I04,0);assert.equal(s.chars.b.inventory.I04,1);
assert(send('/enviar-ouro Beto | 50').valid);assert.equal(s.chars.a.coins,129);assert.equal(s.chars.b.coins,455);
for(const cmd of ['/enviar-ouro Beto | -1','/enviar-ouro Beto | 1.5','/enviar-ouro Beto | 999999999999999999999','/enviar-ouro Ana | 1','/presentear Beto | I02 1','/presentear Beto | inexistente 1','/trocar Beto | nada | nada'])assert(!send(cmd).valid,cmd);
s.chars.a.inventory.I02=1;s.chars.a.equipment={weapon:'I02'};assert(!send('/presentear Beto | I02 1').valid);s.chars.a.equipment={};
assert(send('/trocar Beto | I02 1 | ouro 100').valid);id=Object.keys(s.trade_pending)[0];s.chars.b.coins=0;const before=JSON.stringify(s.chars);assert(!send('/aceitar-troca '+id,'b').valid);assert.equal(JSON.stringify(s.chars),before);assert(send('/recusar-troca '+id,'b').valid);
s.chars.b.coins=500;assert(send('/trocar Beto | I02 1 | ouro 100').valid);id=Object.keys(s.trade_pending)[0];date=new Date(date.getTime()+600000);assert(!send('/aceitar-troca '+id,'b').valid);
assert(send('/trocar Beto | I02 1 | ouro 100').valid);id=Object.keys(s.trade_pending)[0];s.chars.b.medical={status:'hospitalized',release_at:date.getTime()+86400000};const ignored=send('/aceitar-troca '+id,'b');assert(ignored.ignored);assert.equal(s.chars.a.inventory.I02,1);delete s.chars.b.medical;assert(send('/cancelar-troca '+id).valid);
s.encounter={members:['b'],outcome:null};assert(!send('/enviar-ouro Beto | 1').valid);s.encounter=null;
s.chars.b.inventory.I02=99;assert(!send('/presentear Beto | I02 1').valid);s.chars.b.inventory.I02=0;
const relic=D.ITEMS.find(i=>i.source==='dungeon');s.chars.a.inventory[relic.id]=1;assert(send('/presentear Beto | '+relic.id+' 1').valid);assert.equal(s.chars.b.inventory[relic.id],1);
console.log('OK comércio: consentimento, itens/ouro, presentes, validade, estoque/saldo revalidados, bloqueios, limites e relíquias.');

// Arredondamento e ausência de imposto em permuta exclusivamente de itens.
assert.deepEqual(s.trade_events[0].tax,{version:1,rate:10,from:0,to:10});
const beforeGift=s.chars.b.coins;assert(send('/enviar-ouro Beto | 1').valid);assert.equal(s.chars.b.coins,beforeGift);assert.equal(s.trade_events.at(-1).tax.from,1);
s.chars.a.inventory.I02=1;s.chars.b.inventory.I04=1;assert(send('/trocar Beto | I02 1 | I04 1').valid);id=Object.keys(s.trade_pending)[0];assert(send('/aceitar-troca '+id,'b').valid);assert.equal(s.trade_events.at(-1).tax.from+s.trade_events.at(-1).tax.to,0);
assert(send('/trocar Beto | ouro 20 | nada').valid);id=Object.keys(s.trade_pending)[0];const proposed=s.chars.a.coins;delete s.trade_pending[id].tax_version;assert(!send('/aceitar-troca '+id,'b').valid);assert.equal(s.chars.a.coins,proposed);
console.log('OK tributos: 10% em itens por ouro, 5% em presentes, arredondamento para cima e permuta sem ouro isenta.');
