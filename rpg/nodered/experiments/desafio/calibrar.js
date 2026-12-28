/* Calibra a dificuldade de quests e masmorras por nível e tamanho do grupo. Robô e personagens sintéticos; sem banco, WhatsApp ou Node-RED.
 * node calibrar.js ajustar SAIDA.json [tipos] [lutas]   procura o multiplicador que dá a meta de vitória em cada caso
 * node calibrar.js medir [tipos] [lutas] [semente]      mede a tabela que está em src/combat-5e.js */
const fs=require('node:fs'),path=require('node:path'),{fork}=require('node:child_process');
const {copiarAtual}=require('../combate-5e/montar');
// O NV85 entra dos dois lados porque o traje melhora nele e a ficha ganha força de uma vez.
const NIVEIS=(process.env.NIVEIS||"1,10,20,35,50,75,84,85,90,100").split(",").map(Number),TAMANHOS=[1,2,4,8];
const META={quest_normal:.95,quest_dificil:.85,portal_1:.9,portal_2:.82,portal_3:.75,demoniaca_1:.8,demoniaca_2:.7,demoniaca_3:.6,demoniaca_4:.5,expedicao_B58:.8,expedicao_B59:.75,expedicao_B60:.7,expedicao_B61:.7,expedicao_B62:.65};
const EXPEDICAO={B58:['Q27',60,1],B59:['Q28',70,1],B60:['Q29',75,3],B61:['Q30',85,3],B62:['Q31',95,4]};
const PERFIS=['destruicao','fisico','controle','mobilidade','protecao','recuperacao'],LOJA={DUNGEON_GROUP_JID:'dg',ADVENTURE_GROUP_JID:'dg',RULESET_APPROVED:'true',MEDICAL_ENABLED:'true',BESTIARY_ENABLED:'true',CRITICAL_HITS_ENABLED:'true',DUNGEONS_ENABLED:'true'};
// Treino gradual, próximo das fichas reais: soma dos três atributos principais, Vigor e Destreza (ou Inteligência, para o físico).
const TREINO=[[1,3,0,0],[10,5,1,0],[20,6,1,1],[35,8,2,1],[50,10,2,1],[75,11,3,1],[100,12,4,1]];
function treinar(c,perfil){const i=Math.max(1,TREINO.findIndex(x=>x[0]>=c.level)),a=TREINO[i-1],b=TREINO[i],v=[1,2,3].map(j=>Math.round(a[j]+(b[j]-a[j])*(Math.max(a[0],c.level)-a[0])/(b[0]-a[0]))),m=c.stats.M,ordem=perfil==='fisico'?['F','V','D']:['P','M','I'];for(const x of Object.keys(c.stats))c.stats[x]=0;for(let n=0;n<v[0];n++)c.stats[ordem[n%3]]++;if(perfil==='fisico')c.stats.I=v[2];else{c.stats.V=v[1];c.stats.D=v[2];}c.max_mana+=(c.stats.M-m)*100;c.mana=c.max_mana;return c;}
let S=null;
function motor(){if(S)return S;process.env.COMBATE_5E_DIR=process.env.DESAFIO_DIR;S=require('../combate-5e/simular');return S;}
// Uma luta. k substitui a tabela; sem k, vale a tabela do código.
function luta(tipo,niveis,semente,k,perfil,categorias){
 const {lutar,motor:m,D,relogio,rng,character}=motor(),R=m('5e')(D,relogio,rng(semente)),p={},C=R.combat5e;C.prepare({},{COMBAT_5E_ENABLED:'true'});R.affinityKit.prepare({AFFINITY_KIT_ENABLED:'true'});
 const antes=JSON.stringify(C.DESAFIO),estilo={...C.ESTILO};if(k!=null)for(const x of Object.keys(C.ESTILO))C.ESTILO[x]=1;if(k!=null)Object.assign(C.DESAFIO,{tamanhos:[1],niveis:[1],...Object.fromEntries(Object.keys(META).filter(t=>C.DESAFIO[t]).map(t=>[t,[[k]]]))});
 const el=D.ELEMENTS;niveis.forEach((nv,i)=>{const estilo=perfil||PERFIS[(semente+i)%6],c=treinar(character(R,nv,estilo,'referencia',i),estilo);c.element=el[(semente*7+i*13)%el.length];p['p'+i]=c;});
 const us=Object.keys(p),cenario={niveis,masmorra:/^(quest|exp)/.test(tipo)?0:Number(tipo.at(-1))};let r;
 try{
  if(/^(quest|exp)/.test(tipo)){const q=EXPEDICAO[tipo.slice(10)],m=q&&[].concat(...Object.values(D.QUESTS)).find(x=>x.id===q[0]),e=R.encounter(Object.values(p),q?'dificil':tipo.slice(6),null,2,'defense-d20-v1',1,{enabled:true,source:'quest',open_party:true,critical_hits:true,...(categorias?{enemy_categories:categorias}:{}),...(m?{refinement_encounter:m.refinement_encounter,title:m.title+' '+m.objective}:{})});e.members=us;r=lutar(R,e,p,cenario,()=>false);}
  else{const demo=/^dem/.test(tipo),nivel=cenario.masmorra;globalThis.PERIGO=demo?nivel:0;for(const c of Object.values(p)){R.career(c).rank=16;c.squad='touros-negros';}
   const antiga=character(R,2,'controle');antiga.element='Neve';const s={chars:p,lobby:[],encounter:null,...(demo&&semente%2?{demonic_vessels:{V1:{id:'V1',devil_id:'DV03',sheet:antiga,created_at:0}}}:{}),dungeons:{runs:{},portal:{id:'DG-SIM',tier:demo?1:nivel,...(demo?{demonic:true}:{}),status:'open',members:us,close_at:0,created_at:0}}};
   R.dungeon.close(s,LOJA);const e=s.dungeons.encounter;let sala=1;
   r=lutar(R,e,p,cenario,fim=>{if(fim){if(e.outcome)R.dungeon.finish(s);return;}for(const [u,c]of Object.entries(p))if(R.active(e,p,u)&&(c.hp<c.max_hp*.7||c.mana<c.max_mana*.5))try{R.rest(c,'');}catch(x){if(!(x instanceof R.RuleError))throw x;}sala++;R.dungeon.command(s,R.partyLeader(e,p),'dg','/avancar',LOJA);});
   r.vitoria=/^vit/.test(e.outcome||'');r.sala=sala;}
 }finally{Object.assign(C.DESAFIO,JSON.parse(antes));Object.assign(C.ESTILO,estilo);}
 return r;}
// Aproximação estocástica: sobe a dificuldade quando vence mais que a meta, desce quando perde.
function ajustar({tipo,nivel,tam,lutas,k0=1,perfil}){const meta=META[tipo];let l=Math.log(k0),soma=0,n=0;for(let i=0;i<lutas;i++){const r=luta(tipo,Array(tam).fill(nivel),50000+i+nivel*1009+tam*7700,Math.exp(l),perfil);l+=1.3/Math.pow(i+4,.65)*((r.vitoria?1:0)-meta);l=Math.max(-2.3,Math.min(2,l));if(i>=lutas*.5){soma+=l;n++;}}return {tipo,nivel,tam,...(perfil?{perfil}:{}),k:Math.round(Math.exp(soma/n)*1000)/1000};}
function medir({tipo,niveis,nivel,tam,lutas,semente=900000,k,perfil,categorias}){const ns=niveis||Array(tam).fill(nivel),x=[];for(let i=0;i<lutas;i++)x.push(luta(tipo,ns,semente+i,k,perfil,categorias));const m=f=>x.reduce((a,r)=>a+f(r),0)/x.length;return {tipo,nivel:nivel??ns.join('/'),tam:ns.length,...(perfil?{perfil}:{}),meta:META[tipo]*100,vitoria:Math.round(m(r=>+r.vitoria)*100),hp:Math.round(m(r=>r.hp)*100),quedas:Math.round(m(r=>r.quedas)*100),rodadas:Math.round(m(r=>r.rodadas)*10)/10,presos:x.filter(r=>r.preso).length};}
async function espalhar(tarefas,processos=Number(process.env.PROCESSOS||6)){const fila=tarefas.map((t,i)=>({i,t})).sort((a,b)=>b.t.tam*(b.t.tipo[0]==='q'?1:4)-a.t.tam*(a.t.tipo[0]==='q'?1:4)),out=[];
 await Promise.all(Array.from({length:Math.min(processos,fila.length)},()=>new Promise((ok,ruim)=>{const f=fork(__filename,['filho']),manda=()=>{const x=fila.shift();if(x)f.send(x);else{f.disconnect();}};f.on('message',m=>{if(m.pronto)return manda();out[m.i]=m.r;manda();});f.on('exit',c=>c?ruim(Error('filho '+c)):ok());})));return out;}
function preparar(){const d=copiarAtual(),f=d+'/src/dungeons.js',a='p.demonic?1+Math.floor(random()*4):0',t=fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('perigo');fs.writeFileSync(f,t.replace(a,'p.demonic?globalThis.PERIGO:0'));process.env.DESAFIO_DIR=d;return d;}
const casos=tipos=>tipos.flatMap(tipo=>EXPEDICAO[tipo.slice(10)]?[...new Set([1,2,4,8].map(g=>Math.max(g,EXPEDICAO[tipo.slice(10)][2])))].map(tam=>({tipo,nivel:EXPEDICAO[tipo.slice(10)][1],tam})):NIVEIS.filter(n=>tipo!=='portal_3'||n>=75).flatMap(nivel=>TAMANHOS.map(tam=>({tipo,nivel,tam}))));
module.exports={luta,ajustar,medir,espalhar,preparar,casos,META,NIVEIS,TAMANHOS};
if(require.main===module){
 if(process.argv[2]==='filho'){process.on('message',({i,t})=>{const r=t.modo==='ajustar'?ajustar(t):medir(t);process.send({i,r});});process.send({pronto:1});}
 else (async()=>{const modo=process.argv[2],arq=modo==='ajustar'?process.argv[3]:null,[tipos,lutas,semente]=process.argv.slice(arq?4:3),lista=(tipos||Object.keys(META).join()).split(','),anterior=process.env.PARTIDA?JSON.parse(fs.readFileSync(process.env.PARTIDA)):[],d=preparar(),t0=Date.now();
  try{const r=await espalhar((process.env.APOIO?lista.flatMap(tipo=>[20,50,100].flatMap(nivel=>['destruicao','fisico','controle','mobilidade','protecao','recuperacao'].map(perfil=>({tipo,nivel,tam:1,perfil})))):casos(lista)).map(c=>({...c,...(modo==='ajustar'&&c.tam===1&&!c.perfil?{perfil:'destruicao'}:{}),modo,k0:anterior.find(x=>x.tipo===c.tipo&&x.nivel===c.nivel&&x.tam===c.tam)?.k,lutas:Math.ceil(Number(lutas||60)*(c.tam===8&&modo==='ajustar'?.6:1)),...(semente?{semente:Number(semente)}:{})})));if(arq)fs.writeFileSync(arq,JSON.stringify(r));else for(const x of r)console.log(JSON.stringify(x));console.log('segundos',Math.round((Date.now()-t0)/1000));}finally{fs.rmSync(d,{recursive:true,force:true});}})();
}
