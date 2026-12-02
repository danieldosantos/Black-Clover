const assert=require('node:assert/strict');
const {createRules}=require('../src/rules');const D=require('../src/catalog.json');
let now=new Date('2026-11-07T15:00:00Z'),draws=0;
const R=createRules(D,()=>now,()=>{draws++;return .5;});
const cfg={ADMIN_JIDS:'admin',RULESET_APPROVED:'true',SHEETS_GROUP_JID:'s@g.us',CHURCH_GROUP_JID:'c@g.us',ADVENTURE_GROUP_JID:'a@g.us',DUNGEON_GROUP_JID:'d@g.us',ANNOUNCEMENT_GROUP_JID:'b@g.us'};
let s={chars:{},lobby:[],encounter:null};
function send(text,u='a',g='s@g.us'){const r=R.handle(s,u,g,text,cfg);s=r.state;return r;}
assert(!send('/criar Akira | Fogo | P I M').valid);assert.equal(draws,0);
assert(send('/criar Akira | masculino | Fogo | P I M').valid);
assert(send('/criar Yuna | feminino | Água | P I M','b').valid);
assert(send('/criar Yuno | masculino | Vento | P I M','c').valid);
const pair=JSON.stringify(['a','b']);
for(let i=1;i<=500;i++){
 const before=JSON.parse(JSON.stringify(s));s.encounter={members:['a','b','c'],campaign_id:'ADV-'+i,outcome:'vitória'};
 R.relationships.completed({...before,encounter:null},s);
 R.relationships.completed({...before,encounter:null},s);
 assert.equal(s.relationships[pair].points,i);
}
assert(!s.relationships[JSON.stringify(['a','c'])]);
assert.equal(s.relationships[JSON.stringify(['b','c'])].points,500);
s.encounter=null;s.chars.a.coins=3000;s.chars.c.coins=3000;
assert(!send('/casar Yuna | ouro').valid);
assert(send('/casar Yuna | ouro','a','c@g.us').valid);
const id=Object.keys(s.marriage_requests)[0];
assert(!send('/aceitar-casamento '+id,'c','c@g.us').valid);
const old=JSON.parse(JSON.stringify(s)),accepted=send('/aceitar-casamento '+id,'b','c@g.us');assert(accepted.valid,accepted.reply);assert.equal(s.chars.a.coins,2000);assert.equal(s.chars.b.coins,old.chars.b.coins);assert.equal(s.marriages[s.chars.a.marriage.id].ring,'ouro');assert(!send('/aceitar-casamento '+id,'b','c@g.us').valid);assert.equal(s.chars.a.coins,2000);
assert.equal(accepted.notifications.filter(n=>n.agent==='marriage').length,1);
assert.equal(R.relationships.notices(s,s,cfg).length,0);
assert.equal(s.chars.a.marriage.partner,'b');assert.equal(s.chars.b.marriage.partner,'a');
assert(!send('/casar Yuna | ouro','c','c@g.us').valid);
const e={members:['a','b'],round:1},target=R.create('Alvo','Terra',['F','D','V']);
for(const kind of ['physical','magic']){const roll=R.attackRoll(e,s.chars.a,target,kind,'p:a','e:1',s.chars);assert.equal(roll.marriage_bonus,2);assert.equal(roll.bonus,R.defenses(s.chars.a)[kind==='physical'?'physical_attack':'magic_attack']+2);assert.equal(roll.damage,0);}
for(const alteration of [()=>{e.escaped=['b'];},()=>{s.chars.b.hp=0;},()=>{s.chars.b.medical={status:'hospitalized'};},()=>{e.members=['a'];}]){
 e.escaped=[];e.members=['a','b'];s.chars.b.hp=750;delete s.chars.b.medical;alteration();assert.equal(R.relationships.bonus(e,'a',s.chars),0);
}
s.chars.b.medical={status:'dead'};R.relationships.completed(s,s);assert(!s.chars.a.marriage);assert(!s.chars.b.marriage);
const legacy=R.create('Legado','Fogo',['P','I','M']);s.chars.legacy=legacy;
assert(send('/sexo feminino','legacy').valid);assert(!send('/sexo masculino','legacy').valid);
// Pedidos expiram sem casar, pontos insuficientes são rejeitados.
s=old;s.marriage_requests={};s.relationships[pair].points=499;
assert(!send('/casar Yuna | ouro','a','c@g.us').valid);s.relationships[pair].points=500;
assert(send('/casar Yuna | ouro','a','c@g.us').valid);const expires=Object.keys(s.marriage_requests)[0];now=new Date(now.getTime()+600001);
assert(!send('/aceitar-casamento '+expires,'b','c@g.us').valid);assert(!s.chars.a.marriage);
console.log('OK relações: sexo obrigatório, 500 vitórias únicas, consentimento, anúncio, bônus contextual, morte e expiração.');
const skipped={chars:{a:{sex:'masculino'},b:{sex:'feminino'},c:{sex:'feminino',medical:{status:'dead'}}},encounter:{outcome:'vitória',campaign_id:'skip',members:['a','b','c'],escaped:['b']}};
R.relationships.completed({encounter:null},skipped);assert(!skipped.relationships);
skipped.encounter={outcome:'derrota',campaign_id:'loss',members:['a','b']};R.relationships.completed({encounter:null},skipped);assert(!skipped.relationships);
skipped.encounter=null;skipped.dungeons={encounter:{outcome:'vitória',dungeon_run:'D1',members:['a','b']}};R.relationships.completed({},skipped);assert.equal(skipped.relationships[pair].points,1);
skipped.dungeons.encounter={outcome:'vitória',dungeon_run:'D1',members:['a','b']};R.relationships.completed({},skipped);assert.equal(skipped.relationships[pair].points,1);
console.log('OK derrota, fuga e óbito não rendem pontos; masmorra gera um ponto sem duplicação.');

// Pacote de diamante: saldo revalidado no aceite; recusa não cobra; gala determinística.
s=JSON.parse(JSON.stringify(old));s.marriage_requests={};s.relationships[pair].points=500;s.chars.a.coins=2499;
assert(!send('/casar Yuna | diamante','a','c@g.us').valid);assert.equal(s.chars.a.coins,2499);
s.chars.a.coins=2500;assert(send('/casar Yuna | diamante','a','c@g.us').valid);let gala=Object.keys(s.marriage_requests)[0];assert.equal(s.chars.a.coins,2500);
s.chars.a.coins=2400;assert(!send('/aceitar-casamento '+gala,'b','c@g.us').valid);assert.equal(s.chars.a.coins,2400);assert(!s.chars.a.marriage);
assert(send('/recusar-casamento '+gala,'b','c@g.us').valid);assert.equal(s.chars.a.coins,2400);
s.chars.a.coins=2500;assert(send('/casar Yuna | diamante','a','c@g.us').valid);gala=Object.keys(s.marriage_requests)[0];
const rich=send('/aceitar-casamento '+gala,'b','c@g.us');assert(rich.valid,rich.reply);assert.equal(s.chars.a.coins,0);assert.equal(s.marriages[s.chars.a.marriage.id].ceremony,'gala');assert(rich.notifications[0].body.includes('lustres dourados'));assert(rich.notifications[0].body.includes('2.500'));
console.log('OK alianças: preços, pagamento único no aceite, saldo revalidado, recusa grátis e anúncio de gala.');
