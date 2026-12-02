const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json');
let date=new Date('2026-11-09T14:59:59Z');const R=createRules(D,()=>date,()=>.5),cfg={PAYROLL_ENABLED:'true',SHEETS_GROUP_JID:'s',ADMIN_JIDS:'admin',ANNOUNCEMENT_GROUP_JID:'b@g.us'};
let s={chars:{},lobby:[],encounter:null};R.ensure(s);s.offices={};for(let rank=0;rank<=16;rank++){const c=R.create('Rank '+rank,'Fogo',['P','I','M']);c.squad='touros-negros';R.career(c).rank=rank;s.chars['r'+rank]=c;}
for(const [uid,role]of [['vice','vice-capitao'],['cap','capitao'],['king','rei-mago']]){const c=R.create(uid,'Água',['P','I','M']);c.squad='rosa-azul';c.office=role;s.chars[uid]=c;s.offices[role==='rei-mago'?role:role+':'+c.squad]=uid;}
s.chars.stale={...R.create('Cargo sem registro','Fogo',['P','I','M']),squad:'touros-negros',office:'capitao'};
s.chars.dead={...R.create('Morto','Fogo',['P','I','M']),squad:'touros-negros',medical:{status:'dead'}};
s.chars.patient={...R.create('Internado','Fogo',['P','I','M']),hp:0,squad:'touros-negros',medical:{status:'hospitalized',release_at:date.getTime()+86400000}};
s.chars.pending={...R.create('Candidato','Fogo',['P','I','M']),squad_request:'touros-negros'};
const off=R.handlePayrollSystem(s,{PAYROLL_ENABLED:'false'});assert.deepEqual(off.state,s);
let r=R.handlePayrollSystem(s,cfg);assert.equal(r.state.chars.r0.coins,0);assert.equal(r.state.payroll.first_day,'2026-11-09');
date=new Date('2026-11-09T15:00:00Z');r=R.handlePayrollSystem(r.state,cfg);for(let i=0;i<=16;i++)assert.equal(r.state.chars['r'+i].coins,D.PAYROLL.ranks[i]);assert.equal(r.state.chars.vice.coins,150);assert.equal(r.state.chars.cap.coins,200);assert.equal(r.state.chars.king.coins,300);assert.equal(r.state.chars.stale.coins,10);assert.equal(r.state.chars.dead.coins,0);assert.equal(r.state.chars.pending.coins,0);assert.equal(r.state.chars.patient.coins,10);assert.equal(r.state.chars.patient.hp,0);assert.equal(r.state.chars.r0.merits,undefined);assert.equal(r.reply,'');assert(r.changes.some(x=>x.summary==='/_salary'));assert(R.handle(r.state,'r0','s','/salario',cfg).reply.includes('10 ouros/dia'));
let paid=R.handlePayrollSystem(r.state,cfg);assert.deepEqual(paid.state,r.state);
paid.state.chars.r0={...R.create('Recriado','Terra',['P','I','M']),squad:'touros-negros'};assert.equal(R.handlePayrollSystem(paid.state,cfg).state.chars.r0.coins,0);
date=new Date('2026-11-12T15:00:01Z');paid=R.handlePayrollSystem(paid.state,cfg);assert.equal(paid.state.chars.r0.coins,10);assert.equal(paid.state.chars.r1.coins,30);assert.equal(paid.state.payroll.last_day,'2026-11-12');
const fresh=R.handlePayrollSystem(s,cfg);assert.equal(fresh.state.payroll.first_day,'2026-11-13');assert.equal(fresh.state.chars.r0.coins,0);
console.log('OK salários: 17 patentes, 3 cargos validados, 12h SP, internação, óbito, ingresso pendente, repetição/recriação e indisponibilidade sem retroativos.');

const notice=r.notifications.find(n=>n.agent==='payroll');assert(notice);assert.equal(notice.jid,'b@g.us');assert(notice.body.includes('Total pago:'));assert(notice.body.includes('Rank 0: 10 ouros pagos.'));assert(!notice.body.includes('Morto:'));assert.equal(R.payroll.notifications(r.state,r.state,cfg).length,0);

assert(notice.body.includes('Total pago: 1530 ouros.'));assert(notice.body.includes('Cavaleiros pagos: 22.'));
const big=JSON.parse(JSON.stringify(r.state));for(let i=0;i<500;i++)big.chars['extra'+i]={name:'Cavaleiro de teste '+i,salary:{day:big.payroll.last_day,amount:10}};const parts=R.payroll.notifications(s,big,cfg);assert(parts.length>1);assert(parts.every(p=>p.body.length<3900));assert(parts.map(p=>p.body).join(' ').includes('Total pago: 6530 ouros.'));assert.equal(new Set(parts.map(p=>p.key)).size,parts.length);
