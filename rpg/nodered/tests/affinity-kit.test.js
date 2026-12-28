// Afinidades com passiva e ativa (AFFINITY_KIT_ENABLED): chave, efeitos, custos, recarga e Arena.
const assert=require('node:assert/strict'),{createRules}=require('../src/rules'),D=require('../src/catalog.json'),{character}=require('../tools/evaluate_balance');
const base={RULESET_APPROVED:'true',MEDICAL_ENABLED:'true',BESTIARY_ENABLED:'true',CRITICAL_HITS_ENABLED:'true',COMBAT_5E_ENABLED:'true',SHEETS_GROUP_JID:'s',ADVENTURE_GROUP_JID:'a',ARENA_ENABLED:'true',ARENA_GROUP_JID:'r',MAGIC_SPECIALIZATIONS_ENABLED:'true'},ligada={...base,AFFINITY_KIT_ENABLED:'true'};
const ELEMENTOS=['Fogo','Sombras','Papel','Neve','Raio','Cabelos','Luz'];
// dado: valor fixo do acaso. .99 = 20 natural; .5 = 11; .01 = 1.
function luta(el,{nv=20,acaso=.5,on=true,inimigos=3,perfil='destruicao'}={}){let r=acaso;const R=createRules(D,()=>new Date('2027-02-03T15:00:00Z'),()=>r);R.combat5e.prepare({},{COMBAT_5E_ENABLED:'true'});R.affinityKit.prepare(on?ligada:base);
 const p={u:character(R,nv,perfil),v:character(R,nv,'fisico')};if(inimigos===3)p.w=character(R,nv,'fisico');p.u.name='Autor';p.v.name='Beta';p.u.element=el;for(const c of Object.values(p))c.squad='touros-negros';const s={chars:p,lobby:[]};R.ensure(s);
 const e=R.encounter(Object.values(p),'normal',null,2,'defense-d20-v1',1,{enabled:true,source:'quest',critical_hits:true});e.members=Object.keys(p);s.encounter=e;for(const n of e.enemies){n.hp=n.max_hp=50000;n.stats.D=n.stats.I=0;}
 R.begin(e,p);e.pending=null;e.cursor=e.order.indexOf('p:u');e.turn_action=e.turn_moved=false;for(const n of e.enemies)n.stats.D=n.stats.I=0;
 return {R,s,e,p,c:p.u,usar:t=>R.families.command(s,'u','a','/afinidade usar '+t,ligada),dado:x=>{r=x;},vez(){e.cursor=e.order.indexOf('p:u');e.pending=null;e.turn_action=e.turn_moved=false;}};}
const perdido=n=>n.max_hp-n.hp;

{// Chave desligada: nada novo; as manifestações anteriores respondem.
 for(const el of ELEMENTOS){const x=luta(el,{on:false});assert.equal(x.e.affinity_kit,undefined);assert(!/Passiva/.test(x.R.families.info(x.c)));assert.equal(x.R.affinityKit.command(x.s,'u','a','/afinidade usar 1',base),null);}
 const R=createRules(D),c=character(R,20,'destruicao');c.element='Fogo';c.squad='touros-negros';const s={chars:{u:c},lobby:[]};R.ensure(s);
 assert(!R.handle(s,'u','s','/afinidade',base).reply.includes('Passiva'));assert(R.handle(s,'u','s','/afinidade',ligada).reply.includes('Passiva — Brasas'));assert(!R.handle(s,'u','s','/afinidade',base).reply.includes('Passiva'));
 // Luta aberta na regra anterior continua nela, mesmo com a chave ligada; e o contrário.
 const a=luta('Fogo',{on:false});a.R.affinityKit.prepare(ligada);assert.equal(a.R.affinityKit.command(a.s,'u','a','/afinidade usar 1',ligada),null);
 const b=luta('Fogo');b.R.affinityKit.prepare(base);assert(b.usar('1').includes('Explosão'));
}

{// Cada ativa: causa efeito na hora, cobra mana e ação, entra em recarga e volta na rodada certa.
 for(const el of ELEMENTOS)for(const [i,nv] of [1,30,60,90].entries())for(const perfil of ['destruicao','fisico']){const x=luta(el,{nv,perfil}),k=x.R.affinityKit,cmd=el==='Papel'?'lanca 1':'1',mana=x.c.mana,r=x.usar(cmd);
  assert(perdido(x.e.enemies[0])>0,el+nv+perfil+': '+r);assert.equal(mana-x.c.mana,k.CUSTO[i]);assert(x.e.turn_action);assert(!/undefined|NaN|\[object/.test(r+x.R.families.info(x.c)),r);
  assert.throws(()=>x.usar(cmd),/Ação principal/);x.vez();assert.throws(()=>x.usar(cmd),/recarga/);x.e.round+=k.RECARGA;x.vez();x.usar(cmd);}
 // Suprema: NV90, uma vez por expedição, separada da recarga.
 for(const el of ELEMENTOS){const x=luta(el,{nv:95}),cmd='90 '+(el==='Papel'?'lanca 1':'1');assert(x.usar(cmd).includes('Suprema'));x.vez();x.usar(cmd.slice(3));x.vez();assert.throws(()=>x.usar(cmd),/já usada/);const y=luta(el,{nv:60});assert.throws(()=>y.usar(cmd),/NV90/);}
 // Recusas não gastam nada.
 for(const t of ['9','eu','abc','1 2']){const x=luta('Fogo'),m=x.c.mana;assert.throws(()=>x.usar(t));assert.equal(x.c.mana,m);assert(!x.e.turn_action);}
 {const x=luta('Fogo');x.c.mana=110;const nv1=luta('Fogo',{nv:1});nv1.c.mana=60;assert.throws(()=>nv1.usar('1'),/mana/);assert.equal(nv1.c.mana,60);}}

{// Passivas.
 const acerta=x=>x.R.act(x.e,x.p,'u','magia',1);
 {const x=luta('Fogo',{acaso:.8});acerta(x);const d=perdido(x.e.enemies[0]),b=x.e.kit.brasas['e:1'];assert.equal(b.valor,Math.floor(d*.05));const n=x.e.enemies[0],h=n.hp;x.e.pending=null;x.e.round++;x.e.cursor=x.e.order.indexOf('e:1');x.R.battleConditions.start(x.e,x.p,'e:1');assert.equal(h-n.hp,b.valor);x.R.battleConditions.start(x.e,x.p,'e:1');assert.equal(h-n.hp,b.valor,'uma vez por turno');x.e.round++;x.R.battleConditions.start(x.e,x.p,'e:1');assert.equal(h-n.hp,2*b.valor);assert(!x.e.kit.brasas['e:1']);}
 {const x=luta('Fogo',{acaso:.8});acerta(x);const antes=x.e.kit.brasas['e:1'].valor,h=x.e.enemies[0].hp;x.vez();const r=x.usar('1');assert(r.includes(`mais ${Math.floor(antes*2*1.5)} de dano`),r);assert(!x.e.kit.brasas['e:1']);}
 {const a=luta('Sombras',{inimigos:2}),b=luta('Gelo',{inimigos:2});for(const x of [a,b]){x.e.positions['e:2']=25;}const f=x=>x.R.attackRoll(x.e,x.c,x.e.enemies[0],'magic','p:u','e:1',x.p,{damaging:true,mana_cost:100}).bonus;assert.equal(f(a)-f(b),1);a.e.positions['e:2']=a.e.positions['e:1'];assert.equal(f(a)-f(b),0);a.e.enemies[0].hp=20000;assert.equal(f(a)-f(b),1);}
 {const x=luta('Papel'),y=luta('Gelo'),h=()=>({enemy:1,target:'u',raw:200,kind:'físico',intent:'nao-letal'}),d=z=>{const a=z.c.hp;const t=z.R.applyDamage(z.e,z.p,h());return [a-z.c.hp,t];};assert.equal(d(y)[0],200);const [n,t]=d(x);const corte=200-200*x.R.affinityKit.KIT.Papel.folhas[0];assert.equal(n,corte);assert(t.includes('Folhas'));assert.equal(d(x)[0],200);x.R.nature.enterRoom(x.e);assert.equal(d(x)[0],corte,'volta em cada sala');}
 {const x=luta('Cabelos'),h=k=>{const a=x.c.hp;x.R.applyDamage(x.e,x.p,{enemy:1,target:'u',raw:200,kind:k,intent:'nao-letal'});return a-x.c.hp;};assert.equal(h('físico'),200-200*x.R.affinityKit.KIT.Cabelos.fios[0]);assert.equal(h('mágico'),200);assert(x.R.affinityKit.vantagem(x.e,'p:u',x.c));}
 {const x=luta('Neve',{acaso:.8});acerta(x);const bonus=()=>x.R.attackRoll(x.e,x.e.enemies[0],x.c,'physical','e:1','p:u',x.p,{damaging:true}).bonus;const a=bonus(),b=bonus();assert.equal(b-a,1,'só no próximo ataque');}
 {const x=luta('Luz',{acaso:.8}),f=()=>x.R.attackRoll(x.e,x.p.v,x.e.enemies[0],'physical','p:v','e:1',x.p,{damaging:true}).bonus,a=f();acerta(x);assert.equal(f()-a,1,'vale para aliados');x.e.round+=2;assert.equal(f()-a,0);}
 {const x=luta('Raio',{acaso:.6}),y=luta('Gelo',{acaso:.6});acerta(x);acerta(y);const a=perdido(x.e.enemies[0]),b=perdido(y.e.enemies[0]);assert(Math.abs(a/b-1-x.R.affinityKit.KIT.Raio.abertura[0])<.02,a+'/'+b);const ini=z=>z.e.initiative_rolls.find(r=>r.token==='p:u').bonus;assert.equal(ini(x)-ini(y),x.R.affinityKit.KIT.Raio.iniciativa[0]);x.vez();const h=x.e.enemies[0].hp;acerta(x);assert.equal(h-x.e.enemies[0].hp,b,'só no primeiro acerto');}}

{// Particularidades das ativas.
 {const x=luta('Papel');x.c.max_hp=x.c.hp=1000;x.usar('escudo eu');assert.equal(x.e.wards.u.amount,1000*x.R.affinityKit.KIT.Papel.escudo[0]);x.vez();x.e.round+=x.R.affinityKit.RECARGA;assert.throws(()=>x.usar('escudo eu'),/não acumula/);x.usar('escudo a2');assert(x.e.wards.v);}
 {const x=luta('Papel',{acaso:.05});assert(/Contido — aplicado/.test(x.usar('laco 1')));}
 {const x=luta('Cabelos',{acaso:.05});x.e.positions['e:1']=8;x.usar('1');assert(x.e.positions['e:1']<8);assert(x.R.battleConditions.has(x.e,'e:1','agarrado'));}
 {const x=luta('Neve',{acaso:.05});const de=x.e.positions['e:1'];x.usar('1');assert(x.e.positions['e:1']>de);assert(x.R.battleConditions.has(x.e,'e:1','caido'));}
 {const x=luta('Raio',{acaso:.8});x.usar('1');assert.equal(x.e.enemies.filter(n=>perdido(n)>0).length,2);}
 {const x=luta('Luz');x.usar('1');assert.equal(x.e.enemies.filter(n=>perdido(n)>0).length,2);}
 {const x=luta('Sombras'),de=x.e.positions['p:u'];x.usar('1');assert.notEqual(x.e.positions['p:u'],de);assert(!x.e.turn_moved,'movimento preservado');}}

{// Menu: tudo o que ele oferece funciona.
 for(const el of ELEMENTOS){const x=luta(el,{nv:95}),ops=x.R.affinityKit.opcoes(x.e,x.p,'u');assert(ops.length>=6,el);for(const o of ops){const y=luta(el,{nv:95});y.R.families.command(y.s,'u','a',o.comando,ligada);}}}

{// Arena pelo caminho real: ataque normal, com acerto e reação; o efeito só vem se o golpe entrar.
 const duelo=(el,perfil,cmd,acaso=.9)=>{let v=acaso;const R=createRules(D,()=>new Date('2027-02-03T15:00:00Z'),()=>v),s={chars:{u:character(R,95,perfil),v:character(R,95,'destruicao')},lobby:[]};s.chars.u.element=el;s.chars.u.name='Alfa';s.chars.v.name='Beta';for(const c of Object.values(s.chars)){c.coins=50;c.squad='touros-negros';}s.chars.v.max_hp=s.chars.v.hp=50000;R.ensure(s);
  let st=R.handle(s,'u','r','/desafiar Beta',ligada).state;st=R.handle(st,'v','r','/aceitar-duelo DU-000001',ligada).state;const e=st.arena.encounter;assert.equal(e.affinity_kit,1,'Arena usa a chave');e.cursor=e.order.indexOf('p:u');e.turn_action=e.turn_moved=false;e.pending=null;st.chars.v.hp=st.chars.v.max_hp=50000;
  return {R,st,manda:(u,t)=>R.handle(st,u,'r',t,ligada),usa:()=>R.handle(st,'u','r','/afinidade usar '+cmd,ligada),dado:x=>{v=x;}};};
 for(const el of ELEMENTOS)for(const perfil of ['destruicao','fisico'])for(const cmd of el==='Papel'?['lanca 1','laco 1','90 lanca 1']:['1','90 1']){
  const x=duelo(el,perfil,cmd),res=x.usa();assert(res.valid!==false,res.reply);const e=res.state.arena.encounter;assert(e.pending,el+perfil+': o oponente pode reagir\n'+res.reply);assert.equal(res.state.chars.v.hp,50000,'dano só depois da reação');assert(/Beta: responda com \/reagir/.test(res.reply));
  const mana=res.state.chars.u.mana;assert(mana<x.st.chars.u.mana);
  const aceita=x.R.handle(res.state,'v','r','/reagir aceitar',ligada),barra=x.R.handle(res.state,'v','r','/reagir barreira',ligada);assert(aceita.valid!==false,aceita.reply);assert(aceita.state.chars.v.hp<50000,aceita.reply);assert(barra.state.chars.v.hp>aceita.state.chars.v.hp,'barreira reduz');assert(!/undefined|NaN|\[object/.test(aceita.reply));
  // Errar: sem dano nem efeito.
  const y=duelo(el,perfil,cmd,.01),erro=y.usa();assert.equal(erro.state.chars.v.hp,50000,el+' errou');assert(!erro.state.arena.encounter.pending);assert(!Object.values(erro.state.arena.encounter.battle_conditions||{}).flat().length);}
 // Resistência falha: o efeito extra entra.
 for(const [el,cmd,cond] of [['Neve','1','caido'],['Cabelos','1','agarrado'],['Papel','laco 1','contido']]){const x=duelo(el,'destruicao',cmd),r=x.usa();x.dado(.01);const f=x.R.handle(r.state,'v','r','/reagir aceitar',ligada);assert((f.state.arena.encounter.battle_conditions?.['p:v']||[]).some(c=>c.id===cond),el+f.reply);x.dado(.99);const g=x.R.handle(r.state,'v','r','/reagir aceitar',ligada);assert(!(g.state.arena.encounter.battle_conditions?.['p:v']||[]).some(c=>c.id===cond));}
 // Brasas: a ativa consome as que já estavam no oponente.
 {const x=duelo('Fogo','destruicao','1');x.st.arena.encounter.kit={pronto:{},suprema:{},brasas:{'p:v':{valor:100,turnos:2,fonte:'p:u'}},marcas:{},usado:{},avisos:[]};const f=x.R.handle(x.usa().state,'v','r','/reagir aceitar',ligada);assert(/As brasas explodem: mais 300/.test(f.reply),f.reply);assert(!f.state.arena.encounter.kit.brasas['p:v']);}
 const m=duelo('Raio','destruicao','1');assert(!/undefined/.test(m.manda('u','/menu').reply));assert(/esquivar ou barrar/.test(m.manda('u','/afinidade').reply));
}
{// Textos de /magia, /ajuda e /ficha acompanham a chave.
 const R=createRules(D),c=character(R,20,'destruicao'),s={chars:{u:c},lobby:[]};c.element='Gelo';c.squad='touros-negros';R.ensure(s);const cfg={RULESET_APPROVED:'true',ADMIN_JIDS:'x',SHEETS_GROUP_JID:'s',GRIMOIRE_GROUP_JID:'g',ADVENTURE_GROUP_JID:'a',DUNGEON_GROUP_JID:'d',ARENA_GROUP_JID:'r'};
 const fala=(g,x,v)=>R.handle(s,'u',g,x,{...cfg,AFFINITY_KIT_ENABLED:v}).reply;
 for(const m of D.MAGIC_CATALOG){const x=fala('g','/magia '+m.name,'true');assert(x.includes('*Passiva — ')&&x.includes('*Ativa — ')&&!/undefined|NaN|manifestações/.test(x),m.name);}
 assert(fala('g','/magia Vento','').includes('manifestações naturais'));assert(fala('s','/ficha','true').includes('Pele de Geada (passiva)'));assert(!fala('s','/ficha','').includes('Pele de Geada'));
 for(const g of ['s','g','a','d','r']){assert(!/uma vez por encontro novo|regra tática|ação limitada/.test(fala(g,'/ajuda','true')),g);assert(!fala(g,'/ajuda','').includes('passiva'),g);}
}
console.log('Afinidades: chave, 7 passivas, 7 ativas, supremas, recusas, menu e Arena conferidos.');
