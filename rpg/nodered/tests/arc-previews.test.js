const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const {buildArcPreviews}=require('../dashboard/arc-previews'),{arcPreviewRequest}=require('../dashboard/arc-previews-read');
const cfg={ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d'},tests=[],test=(n,f)=>tests.push([n,f]);
const ev=(id,session,kind,input,at='2026-11-14T12:00:00Z')=>({id,session,kind,input,text:'Resultado registrado.',at});
const history=[ev('1','a:R1','mechanical','/proteger'),ev('2','a:R2','mechanical','/acao defender'),ev('3','d:R3','player_intent','/cena Não abandonarei os aliados.')];
const row={uid:'u',name:'Akira',level:12,history:'Aprendiz de Hage.',awakenings:{stages:{}},eligible_evidence:history,recent_evidence:[]};
test('consulta exige autenticação administrativa e só prepara SELECT parametrizado',()=>{
 const no=arcPreviewRequest({req:{}},cfg);assert.equal(no.error.statusCode,401);assert.equal(no.query,undefined);
 const yes=arcPreviewRequest({req:{rpgAdmin:{username:'admin'}},payload:{command:'/iniciar-despertar'}},cfg);assert.match(yes.query,/^WITH/);assert.deepEqual(yes.params,['a','d']);assert(!/\b(INSERT|UPDATE|DELETE)\b/i.test(yes.query));
});
test('prévia fundamentada aparece antes do nível 30, sem alterar a entrada',()=>{
 const before=JSON.stringify(row),r=buildArcPreviews([row]);assert.equal(JSON.stringify(row),before);assert.equal(r.scope,'admin_dashboard_only');const p=r.players[0];assert(p.private);assert.equal(p.next_stage,30);assert.equal(p.preview.kind,'protection');assert.equal(p.preview.partial,false);assert.equal(p.ready_for_official_analysis,false);assert.equal(p.requirements.length,1);assert(p.requirements[0].includes('30'));assert.equal(p.eligible_sessions,3);assert(p.preview.evidence.every(e=>e.eligible));
 assert(!JSON.stringify(r).includes('outbox'));assert(!p.preview.mission);assert(!p.preview.reward);
});
test('histórico em andamento orienta rascunho parcial, sem contar como atividade concluída',()=>{
 const r=buildArcPreviews([{...row,eligible_evidence:[],recent_evidence:[ev('x','a:ongoing','mechanical','/resgatar')]}]).players[0];assert.equal(r.preview.kind,'escort');assert(r.preview.partial);assert.equal(r.eligible_sessions,0);assert.equal(r.recorded_events,1);assert.equal(r.preview.evidence[0].eligible,false);assert(r.requirements.some(t=>t.includes('3 atividade')));
});
test('sem história registrada não inventa rascunho; biografia sozinha não comprova ações',()=>{
 const p=buildArcPreviews([{...row,eligible_evidence:[],recent_evidence:[],history:'Eu já salvei todo o reino.'}]).players[0];assert.equal(p.preview,null);assert.equal(p.status,'awaiting_history');
});
test('ações direcionam investigação sem atribuir personalidade definitiva',()=>{
 const p=buildArcPreviews([{...row,eligible_evidence:[ev('x','a:one','mechanical','/investigar')]}]).players[0];assert.equal(p.preview.kind,'investigation');assert(p.preview.hypothesis.includes('sem fixar'));
});
test('etapas seguintes exigem nova experiência posterior à recompensa',()=>{
 const base={...row,level:60,awakenings:{stages:{30:{status:'rewarded',rewarded_at:'2026-11-15T12:00:00Z'}}}};
 let p=buildArcPreviews([base]).players[0];assert.equal(p.next_stage,60);assert(p.requirements.some(x=>x.includes('nova experiência')));
 p=buildArcPreviews([{...base,eligible_evidence:[...history,ev('new','a:R4','mechanical','/proteger','2026-11-16T12:00:00Z')]}]).players[0];assert.equal(p.ready_for_official_analysis,true);
});
test('não cria novos rascunhos para morto ou para quem completou todas as etapas',()=>{
 assert.equal(buildArcPreviews([{...row,medical_status:'dead'}]).players[0].preview,null);
 const p=buildArcPreviews([{...row,awakenings:{stages:Object.fromEntries([30,60,90].map(l=>[l,{status:'rewarded'}]))}}]).players[0];assert.equal(p.next_stage,null);assert.equal(p.status,'completed');assert.equal(p.preview,null);
});
test('cada personagem mantém suas evidências; deduplicação e limites',()=>{
 const foreign={...history[0],id:'foreign',actor:'another'};
 const p=buildArcPreviews([{...row,eligible_evidence:[...history,foreign],recent_evidence:[...history,...Array.from({length:100},(_,i)=>ev('extra'+i,'a:X'+i,'mechanical','/acao atacar 1'))]}]).players[0];assert.equal(p.eligible_sessions,3);assert(p.recorded_events<=90);assert(p.preview.evidence.length<=6);assert(!p.preview.evidence.some(e=>e.id==='foreign'));
});
test('estado oficial e recompensa nunca são alterados; resultado determinístico',()=>{
 const input={...row,awakenings:{stages:{30:{status:'available',mission:{id:'official',title:'Missão oficial intacta'}}}}},before=JSON.stringify(input),date=new Date('2026-11-15T12:00:00Z');assert.deepEqual(buildArcPreviews([input],date),buildArcPreviews([input],date));assert.equal(JSON.stringify(input),before);
});
test('flow entrega as prévias apenas pela resposta HTTP e a interface não injeta HTML',()=>{
 const f=JSON.parse(fs.readFileSync(require.resolve('../black-clover-completo.json'))),nodes=f.filter(n=>n.id.startsWith('bc-full-admin-arc-previews'));
 assert.equal(nodes.length,4);assert(nodes.every(n=>!n.wires?.flat().some(x=>/delivery|outbox|rules|cache/.test(x))));const render=nodes.find(n=>n.id.endsWith('-render'));assert.deepEqual(render.wires,[['bc-full-response-gate']]);assert(render.func.includes('rpgAdmin'));
 const panel=fs.readFileSync(require.resolve('../dashboard/panel.vue'),'utf8');assert(panel.includes("this.request('arc-previews')"));assert(!panel.includes('v-html'));
});
let failed=0;for(const [n,f]of tests)try{f();console.log('OK',n);}catch(e){failed++;console.error('FAIL',n,e.stack);}if(failed)process.exitCode=1;
