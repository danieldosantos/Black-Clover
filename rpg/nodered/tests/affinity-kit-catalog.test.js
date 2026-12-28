// Os 97 atributos do catálogo de afinidades: texto, ativa, suprema, menu, passivas, autorização e Arena.
const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json'),{character}=require('../tools/evaluate_balance'),{AFFINITY_KIT_CATALOG:C}=require('../src/affinity-kit-catalog');
const base={RULESET_APPROVED:'true',MEDICAL_ENABLED:'true',BESTIARY_ENABLED:'true',CRITICAL_HITS_ENABLED:'true',COMBAT_5E_ENABLED:'true',SHEETS_GROUP_JID:'s',ADVENTURE_GROUP_JID:'a',ARENA_ENABLED:'true',ARENA_GROUP_JID:'r',MAGIC_SPECIALIZATIONS_ENABLED:'true'},ligada={...base,AFFINITY_KIT_ENABLED:'true'};
const restritos=new Set(D.RESTRICTED_AFFINITIES.entries.map(x=>x.element)),RUIM=/undefined|NaN|\[object|null/;
function autoriza(s,u,el,max=90){const x=D.RESTRICTED_AFFINITIES.entries.find(x=>x.element===el);if(x)s.restricted_affinities={[u]:{[x.id]:{id:x.id,element:el,active:true,rule:'regra de teste',evidence:'evidência de teste',approved_by:'adm',approved_at:'2027-01-01',max_level:max}}};}
function luta(el,{nv=20,acaso=.5,perfil='destruicao',max=90}={}){let r=acaso;const R=createRules(D,()=>new Date('2027-02-03T15:00:00Z'),()=>r);R.combat5e.prepare({},{COMBAT_5E_ENABLED:'true'});
 const p={u:character(R,nv,perfil),v:character(R,nv,'fisico'),w:character(R,nv,'fisico')};p.u.name='Autor';p.v.name='Beta';p.w.name='Gama';p.u.element=el;for(const c of Object.values(p))c.squad='touros-negros';const s={chars:p,lobby:[]};R.ensure(s);if(max)autoriza(s,'u',el,max);R.affinityKit.prepare(ligada,s);
 const e=R.encounter(Object.values(p),'normal',null,2,'defense-d20-v1',1,{enabled:true,source:'quest',critical_hits:true});e.members=Object.keys(p);s.encounter=e;R.begin(e,p);e.pending=null;for(const n of e.enemies){n.hp=n.max_hp=50000;n.stats.D=n.stats.I=0;n.mana=5000;n.nonmagical=false;}
 const x={R,s,e,p,c:p.u,cmd:el in C&&C[el].a[1].tipo==='apoio'?'eu':'1',usar:t=>R.families.command(s,'u','a','/afinidade usar '+t,ligada),dado:v=>{r=v;},vez(){e.cursor=e.order.indexOf('p:u');e.pending=null;e.turn_action=e.turn_moved=false;}};x.vez();return x;}
const perdido=n=>n.max_hp-n.hp,conds=(x,t)=>x.R.battleConditions.list(x.e,t).map(c=>c.id);

// Divide os atributos entre processos; cada parte faz todas as conferências dos seus.
const PARTES=6,parte=process.argv[2]===undefined?null:Number(process.argv[2]),meus=o=>Object.entries(o).filter((_,i)=>i%PARTES===parte);
if(parte===null){const {fork}=require('node:child_process');Promise.all(Array.from({length:PARTES},(_,i)=>new Promise(ok=>fork(__filename,[String(i)]).on('exit',c=>ok(c))))).then(c=>{if(c.some(x=>x!==0)){process.exitCode=1;return;}console.log('Catálogo de afinidades: 97 atributos, passivas, ativas, supremas, menu, restritos e Arena conferidos.');});}
else{
if(parte===0){// Todo atributo do jogo tem afinidade própria: sem nome repetido nem mecânica igual (só números diferentes não contam).
 const R=createRules(D),todos=Object.keys(D.INDIVIDUAL_AFFINITIES);assert.equal(todos.length,104);assert(todos.every(el=>R.affinityKit.kit({element:el})));assert.equal(Object.keys(C).length,97);
 const forma=o=>JSON.stringify(Object.entries(o).map(([k,v])=>k+(typeof v==='number'?k==='move'?Math.sign(v):'':Array.isArray(v)?v[0]:v)).sort());for(const i of ['p','a'])assert.equal(new Set(Object.values(C).map(v=>forma(v[i][1]))).size,97,'mecânica repetida');
 assert.equal(new Set(Object.values(C).flatMap(v=>[v.p[0],v.a[0]])).size,194);}

for(const [el,{p:[nomeP],a:[,a]}] of meus(C)){
 for(const [i,nv] of [1,30,60,95].entries())for(const perfil of i%2?['fisico']:['destruicao']){const x=luta(el,{nv,perfil}),k=x.R.affinityKit,info=x.R.families.command(x.s,'u','s','/afinidade',ligada);assert(info.includes(nomeP)&&info.includes('estágio '+(i+1)),info);assert(!RUIM.test(info),info);
  if(a.tipo==='apoio')x.c.hp=Math.floor(x.c.max_hp*.4);const mana=x.c.mana,hp=x.c.hp,r=x.usar(x.cmd);assert(!RUIM.test(r),r);assert.equal(!!x.e.turn_action,!a.livre,el);
  if(a.tipo==='apoio')assert(x.c.hp>hp||x.e.wards?.u,el+': '+r);else assert(perdido(x.e.enemies[0])>0,el+nv+': '+r);if(!a.mana&&!a.dreno&&!C[el].p[1].dreno)assert.equal(mana-x.c.mana,k.CUSTO[i],el);
  x.vez();assert.throws(()=>x.usar(x.cmd),/recarga/);if(nv===95){assert(x.usar('90 '+x.cmd).includes('Suprema'));x.vez();assert.throws(()=>x.usar('90 '+x.cmd),/já usada/);}else assert.throws(()=>x.usar('90 '+x.cmd),/NV90/);
  x.e.round+=k.RECARGA;x.e.wards={};x.vez();x.usar(x.cmd);}
 // Tudo o que o menu oferece funciona.
 {const x=luta(el,{nv:95}),ops=x.R.affinityKit.opcoes(x.e,x.p,'u');assert(ops.length>=2,el);for(const o of ops.filter((o,i)=>i<2||/ 90 /.test(o.comando)&&i<8)){const y=luta(el,{nv:95});y.R.families.command(y.s,'u','a',o.comando,ligada);}}
 // Resistência falha aplica a condição prometida; resistência alta não.
 if(a.cond){const x=luta(el,{acaso:.05});if(['golpe','cadeia'].includes(a.tipo)){const rolagem=x.R.attackRoll;x.R.attackRoll=(...z)=>{x.dado(.9);const q=rolagem(...z);x.dado(.05);return q;};}x.e.positions['e:1']=x.e.positions['p:u']+4;x.usar('1');const c=conds(x,'e:1');const imune=(x.e.enemies[0].bestiary_snapshot?.condition_immunities||[]).includes(a.cond)||/construto|morto_vivo/i.test(x.e.enemies[0].bestiary_snapshot?.category||'');assert(c.includes(a.cond)||imune,el+' '+a.cond+' '+c);
  const y=luta(el,{acaso:.94});y.e.enemies.forEach(n=>{for(const k of Object.keys(n.stats))n.stats[k]=20;n.stats.D=n.stats.I=0;n.stats[a.res]=20;});y.usar('1');assert(!conds(y,'e:1').includes(a.cond),el+' resistiu');}
}

if(parte===1){// Passivas, uma por tipo.
 const golpe=(x,raw=200,kind='físico',enemy=1)=>{const h=x.c.hp;const t=x.R.applyDamage(x.e,x.p,{enemy,target:'u',raw,kind,intent:'nao-letal'});return [h-x.c.hp,t];},bonus=(x,meta={})=>x.R.attackRoll(x.e,x.c,x.e.enemies[0],'magic','p:u','e:1',x.p,{damaging:true,mana_cost:100,...meta}),contra=x=>x.R.attackRoll(x.e,x.e.enemies[0],x.c,'physical','e:1','p:u',x.p,{damaging:true}).bonus;
 {const x=luta('Coríndon');assert.equal(golpe(x)[0],190);assert.equal(golpe(x,200,'mágico')[0],190);assert.equal(golpe(luta('Cristal'))[0],200);assert.equal(golpe(luta('Cristal'),200,'mágico')[0],184);}
 {const x=luta('Rocha');assert.equal(golpe(x)[0],160);assert.equal(golpe(x)[0],200);x.R.nature.enterRoom(x.e);assert.equal(golpe(x)[0],160);}
 {const x=luta('Espinheiros'),n=x.e.enemies[0];x.e.positions['e:1']=x.e.positions['p:u']+2;golpe(x);assert.equal(perdido(n),30);golpe(x,200,'mágico');assert.equal(perdido(n),30);n.hp=5;golpe(x);assert.equal(n.hp,1,'espinhos não derrubam');}
 {const x=luta('Água');x.e.round++;x.c.hp=100;const n=Math.floor(x.c.max_hp*.02);x.R.battleConditions.start(x.e,x.p,'p:u');assert.equal(x.c.hp,100+n);x.R.battleConditions.start(x.e,x.p,'p:u');assert.equal(x.c.hp,100+n,'uma vez por turno');}
 {const x=luta('Cobre');x.e.round++;x.c.mana=100;x.R.battleConditions.start(x.e,x.p,'p:u');assert.equal(x.c.mana,100+Math.floor(x.c.max_mana*.015));}
 {const x=luta('Comida');x.e.round++;x.p.v.hp=100;assert(/Beta recupera/.test(x.R.battleConditions.start(x.e,x.p,'p:u')));assert(x.p.v.hp>100);}
 {const x=luta('Sangue',{acaso:.8});x.c.hp=100;x.R.act(x.e,x.p,'u','magia',1);assert.equal(x.c.hp-100,Math.floor(perdido(x.e.enemies[0])*C.Sangue.p[1].roubo));}
 {const x=luta('Transmutação',{acaso:.8});const m=x.e.enemies[0].mana;x.R.act(x.e,x.p,'u','magia',1);assert.equal(m-x.e.enemies[0].mana,12);}
 {const x=luta('Veneno',{acaso:.8});x.R.act(x.e,x.p,'u','magia',1);const b=x.e.kit.brasas['e:1'];assert.equal(b.valor,Math.floor(perdido(x.e.enemies[0])*.05));x.e.pending=null;x.e.round++;assert(/Toxina causa/.test(x.R.battleConditions.start(x.e,x.p,'e:1')));}
 {const a=luta('Vento'),b=luta('Coríndon');for(const x of [a,b])x.e.positions['e:1']=x.e.positions['p:u']+10;assert.equal(contra(b)-contra(a),1);a.e.positions['e:1']=b.e.positions['e:1']=a.e.positions['p:u']+2;assert.equal(contra(b)-contra(a),0);assert.equal(a.R.conditions.stride(a.e,'p:u')-b.R.conditions.stride(b.e,'p:u'),2);}
 {const a=luta('Flores de Cerejeira'),b=luta('Coríndon');assert.equal(contra(b)-contra(a),1);assert.equal(contra(b)-contra(a),0,'só o primeiro da rodada');a.e.round++;b.e.round++;assert.equal(contra(b)-contra(a),1);}
 {const a=luta('Espadas'),b=luta('Coríndon');assert.equal(bonus(a).bonus-bonus(b).bonus,1);a.e.enemies[0].hp--;assert.equal(bonus(a).bonus-bonus(b).bonus,0);}
 {const x=luta('Terra');assert(x.R.affinityKit.resiste(x.e,'p:u',x.c,'F'));assert(!x.R.affinityKit.resiste(x.e,'p:u',x.c,'D'));assert.equal(x.R.battleConditions.check(x.e,x.p,'p:u','F',10,{resistance:true}).mode,'advantage');}
 {const a=luta('Tempo'),b=luta('Coríndon'),i=x=>x.e.initiative_rolls.find(r=>r.token==='p:u').bonus;assert.equal(i(a)-i(b),3);}}

if(parte===2){// Atributo restrito: sem autorização nada muda; com teto, para no estágio autorizado.
 for(const el of restritos){if(!C[el])continue;const x=luta(el,{nv:95,max:0});assert.equal(x.R.affinityKit.command(x.s,'u','a','/afinidade usar 1',ligada),null);assert.equal(x.R.affinityKit.dono(x.e,'p:u',x.c),null);assert.equal(x.R.affinityKit.opcoes(x.e,x.p,'u').length,0);
  const y=luta(el,{nv:95,max:30});assert(/estágio 2 de 4/.test(y.R.families.command(y.s,'u','s','/afinidade',ligada)));assert.throws(()=>y.usar('90 '+y.cmd),/NV90/);}}

{// Arena pelo caminho real: ataque com reação; apoio só em si mesmo.
 for(const [el,{a:[,a]}] of meus(C)){let v=.9;const R=createRules(D,()=>new Date('2027-02-03T15:00:00Z'),()=>v),s={chars:{u:character(R,65,'destruicao'),v:character(R,65,'destruicao')},lobby:[]};s.chars.u.element=el;s.chars.u.name='Alfa';s.chars.v.name='Beta';s.chars.v.element='Coríndon';for(const c of Object.values(s.chars)){c.coins=50;c.squad='touros-negros';}R.ensure(s);autoriza(s,'u',el);
  let st=R.handle(s,'u','r','/desafiar Beta',ligada).state;st=R.handle(st,'v','r','/aceitar-duelo DU-000001',ligada).state;const e=st.arena.encounter;e.cursor=e.order.indexOf('p:u');e.turn_action=e.turn_moved=false;e.pending=null;st.chars.v.max_hp=st.chars.v.hp=50000;st.chars.u.hp=500;
  const menu=R.handle(st,'u','r','/menu',ligada);assert(!/undefined/.test(menu.reply));const r=R.handle(st,'u','r','/afinidade usar '+(a.tipo==='apoio'?'eu':'1'),ligada);assert(r.valid!==false,el+r.reply);assert(!/undefined|NaN|\[object/.test(r.reply),r.reply);
  if(a.tipo==='apoio'){assert(r.state.chars.u.hp>500||r.state.arena.encounter.wards?.u,el);continue;}
  assert(r.state.arena.encounter.pending,el+': pode reagir');v=.05;const f=R.handle(r.state,'v','r','/reagir aceitar',ligada);assert(f.state.chars.v.hp<50000,f.reply);assert(!/undefined|NaN|\[object/.test(f.reply),f.reply);if(a.cond&&a.cond!=='agarrado')assert((f.state.arena.encounter.battle_conditions?.['p:v']||[]).some(c=>c.id===a.cond),el+f.reply);}}
}
