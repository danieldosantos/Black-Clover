/* Mede as afinidades com passiva e ativa (src/affinity-kit.js). Mesmas lutas, sementes e robô em três versões:
 * controle = nos momentos em que a ativa sairia, faz só um ataque comum (separa o ganho da afinidade do ganho de atacar em vez de curar).
 * base = sem o modelo novo; passiva = só a passiva; completa = passiva e ativa. Sem banco, WhatsApp ou Node-RED.
 * Uso: node simular.js [amostras] [lutas|masmorra|arena] [saida.json] */
const fs=require('node:fs'),{fork}=require('node:child_process');// Cópia temporária do motor com a busca de itens indexada (mesmo resultado; SEM_INDICE=1 confere). O código do jogo não muda.
const {copiarAtual,raiz}=require('../combate-5e/montar');
if(process.env.SEM_INDICE)process.env.COMBATE_5E_DIR=raiz;else if(!process.env.AF_TAREFAS){const copia=process.env.COMBATE_5E_DIR=copiarAtual();process.on('exit',()=>fs.rmSync(copia,{recursive:true,force:true}));}
// O relógio da simulação é fixo; reaproveita os formatadores de data.
if(!process.env.SEM_INDICE){const F=Intl.DateTimeFormat,m=new Map();Intl.DateTimeFormat=function(...a){const k=JSON.stringify(a);if(!m.has(k))m.set(k,new F(...a));return m.get(k);};Intl.DateTimeFormat.prototype=F.prototype;}
const {politica,combate,masmorra,duelo}=require('../combate-5e/simular');
const PRIMEIROS=['Fogo','Sombras','Papel','Neve','Raio','Cabelos','Luz'],CATALOGO=require('../../src/affinity-kit-catalog').AFFINITY_KIT_CATALOG;
// ELEMENTOS: lista separada por vírgula, ou "catalogo" para os 97.
const ELEMENTOS=!process.env.ELEMENTOS?PRIMEIROS:process.env.ELEMENTOS==='catalogo'?Object.keys(CATALOGO):process.env.ELEMENTOS.split(','),LIGA={AFFINITY_KIT_ENABLED:'true'};
// Lutas solo já são aliviadas no jogo; aqui ficam mais duras para o resultado não ser sempre vitória.
const VERSOES=(process.env.VERSOES||'controle,passiva,completa').split(','),EL=v=>v==='controle'?['—']:ELEMENTOS;
let versao='base',usos=0,duro=0;
politica.preparar=R=>{R.combat5e.prepare({},{COMBAT_5E_ENABLED:'true'});R.restricted.limit=()=>90;R.affinityKit.prepare(['base','controle'].includes(versao)?{}:LIGA);};
politica.barreira=true;
function escolhe(R,e,p,u){const c=p[u];if(versao!=='completa'||e.turn_action)return null;const o=R.affinityKit.opcoes(e,p,u).filter(o=>c.mana>o.custo+100);if(!o.length)return null;
 const n=t=>e.enemies?.find(n=>String(n.id)===t),alvo=o=>o.comando.split(' ').at(-1),vida=o=>e.arena_version===1?1:n(alvo(o))?.hp||0,ataques=o.filter(o=>!/escudo|laco/.test(o.comando));
 if(c.element==='Papel'&&c.hp<c.max_hp*.45&&!e.wards?.[u]){const x=o.find(o=>/escudo eu/.test(o.comando)&&!/ 90 /.test(o.comando));if(x)return x;}
 if(R.affinityKit.kit(c).alvo==='ally'){const q=R.affinityKit.kit(c).a,quem=e.arena_version===1?[u]:e.members.filter(v=>R.active(e,p,v)),h=v=>p[v].hp/p[v].max_hp,pior=[...quem].sort((a,b)=>h(a)-h(b))[0];if(q.cura?h(pior)>.7:h(pior)>.95&&e.round<2)return null;if(e.wards?.[pior]&&!q.cura)return null;const arg=q.todos||pior===u?'eu':'a'+(e.members.indexOf(pior)+1);return o.filter(o=>o.comando.endsWith(' '+arg)).sort((a,b)=>b.custo-a.custo)[0]||null;}
 // Alvo mais ferido, como o robô faz com as técnicas; a suprema sai assim que houver mana.
 return ataques.sort((a,b)=>Number(/ 90 /.test(b.comando))-Number(/ 90 /.test(a.comando))||vida(a)-vida(b))[0]||null;}
const CFG={...LIGA,RULESET_APPROVED:'true',ADVENTURE_GROUP_JID:'av',DUNGEON_GROUP_JID:'dg',ARENA_ENABLED:'true',ARENA_GROUP_JID:'arena'};
function ataqueComum(R,e,p){const u=R.current(e).slice(2),c=p[u];if(e.turn_action||(e.controle_pronto?.[u]||0)>e.round)return false;const f=R.items.damage(c,'physical',R.physical(c)),m=R.items.damage(c,'magic',R.magic(c));
 for(const n of e.enemies.filter(n=>n.hp>0).sort((a,b)=>a.hp-b.hp)){const d=Math.abs(e.positions['p:'+u]-e.positions['e:'+n.id]),acao=f>m&&d<=2?'atacar':c.mana>200&&d<=20?'magia':null;if(acao)try{R.act(e,p,u,acao,n.id);(e.controle_pronto ||= {})[u]=e.round+R.affinityKit.RECARGA;usos++;return true;}catch(x){if(!(x instanceof R.RuleError))throw x;}}return false;}
politica.antes=(R,e,p)=>{if(duro&&!e.exigente){e.exigente=true;for(const n of e.enemies){n.hp=n.max_hp=Math.ceil(n.max_hp*duro);n.damage=Math.ceil(n.damage*duro);}}
 if(versao==='controle')return ataqueComum(R,e,p);const u=R.current(e).slice(2),o=escolhe(R,e,p,u);if(!o)return false;const settle=R.nature.settle;try{const s=e.dungeon_run?{chars:p,dungeons:{encounter:e}}:{chars:p,encounter:e};
  // O fechamento da luta fica com o simulador.
  R.nature.settle=()=>{R.ended(e,p);return '';};const cmd=R.affinityKit.command(s,u,e.dungeon_run?'dg':'av',o.comando,CFG);usos++;return !!cmd&&e.turn_action;}catch(x){if(!(x instanceof R.RuleError))throw x;return false;}finally{R.nature.settle=settle;}};
politica.duelo=(R,s,u)=>{const e=s.arena.encounter,o=escolhe(R,e,s.chars,u);if(!o)return false;try{R.affinityKit.command(s,u,'arena',o.comando,CFG);usos++;return e.turn_action;}catch(x){if(!(x instanceof R.RuleError))throw x;return false;}};
function cenarios(tipo){const l=[];
 if(tipo==='lutas')for(const nv of (process.env.NIVEIS||'5,35,65,95').split(',').map(Number)){for(const perfil of ['destruicao','fisico'])l.push({nome:`NV${nv} solo ${perfil}`,niveis:[nv],perfil,dificuldade:'dificil',duro:1.35});l.push({nome:`NV${nv} x4`,niveis:Array(4).fill(nv),perfil:'misto',dificuldade:'dificil'});}
 if(tipo==='masmorra')for(const [t,nv]of [[1,35],[2,65],[3,95]])l.push({nome:`Portal ${t} NV${nv} x4`,masmorra:t,niveis:Array(4).fill(nv),perfil:'misto',dificuldade:t===1?'normal':'dificil'});
 if(tipo==='arena')for(const nv of (process.env.NIVEIS||"5,35,50,65,80,95").split(",").map(Number))for(const perfil of ["destruicao","fisico"])l.push({nome:`NV${nv} ${perfil}`,duelo:true,niveis:[nv,nv],perfis:[perfil,perfil],dificuldade:'duelo'});
 return l;}
const joga=(c,z)=>c.duelo?duelo('5e',c,z):c.masmorra?masmorra('5e',c,z):combate('5e',c,z);
function tarefa(tipo,el,v,i,n){const c=cenarios(tipo)[i],r=[];versao=v;usos=0;duro=c.duro||0;c.elementos=['base','controle'].includes(v)?['Gelo']:c.duelo?[el,'Gelo']:[el];let falhas=0,exemplo='';
 for(let k=0;k<n;k++)try{const x=joga(c,Number(process.env.SEMENTE||40270)+i*1000+k*37);r.push([Number(x.vitoria),x.hp,x.rodadas,x.preso?1:0]);}catch(x){falhas++;exemplo=x.stack.split('\n').slice(0,9).join(' ').replace(/\/tmp\/[^/]+\//g,'');}
 return {el,v,i,r,falhas,exemplo,usos:usos/n};}
if(process.env.AF_TAREFAS){for(const t of JSON.parse(process.env.AF_TAREFAS))process.send(tarefa(...t));process.disconnect();}
else(async()=>{const n=Number(process.argv[2]||30),tipo=process.argv[3]||'lutas',saida=process.argv[4],l=cenarios(tipo),ts=l.flatMap((c,i)=>[[tipo,'Gelo','base',i,n],...VERSOES.flatMap(v=>EL(v).map(el=>[tipo,el,v,i,n]))]).sort((a,b)=>l[b[3]].niveis.length-l[a[3]].niveis.length),P=Number(process.env.PROCESSOS||6),out=[];
 await Promise.all(Array.from({length:P},(_,k)=>new Promise((ok,no)=>{const f=fork(__filename,[],{env:{...process.env,AF_TAREFAS:JSON.stringify(ts.filter((_,i)=>i%P===k))}});f.on('message',m=>out.push(m));f.on('exit',c=>c?no(Error('processo falhou')):ok());})));
 const m=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0,q=(el,v,i)=>out.find(o=>o.v===v&&(v==='base'||o.el===el)&&o.i===i),pc=x=>(x*100).toFixed(0).padStart(4);
 const linhas=[];for(const v of VERSOES)for(const el of EL(v)){const por=l.map((c,i)=>{const a=q(el,v,i),b=q(el,'base',i);return {dv:m(a.r.map(x=>x[0]))-m(b.r.map(x=>x[0])),dh:m(a.r.map(x=>x[1]))-m(b.r.map(x=>x[1])),usos:a.usos};});const g=f=>m(por.filter((_,i)=>f(l[i])).map(x=>x.dv)),nvs=[...new Set(l.map(c=>c.niveis[0]))];
  linhas.push({versao:v,el,vit:m(por.map(x=>x.dv)),hp:m(por.map(x=>x.dh)),usos:m(por.map(x=>x.usos)),nivel:Object.fromEntries(nvs.map(n=>[n,g(c=>c.niveis[0]===n)])),solo:g(c=>c.niveis.length===1),grupo:g(c=>c.niveis.length>1),por:por.map(x=>x.dv)});}
 console.log('Base (vitória %): '+l.map((c,i)=>c.nome+' '+pc(m(q('','base',i).r.map(x=>x[0])))).join(' | '));
 for(const x of linhas)console.log(`${x.versao.padEnd(8)} ${x.el.padEnd(8)} vitória ${pc(x.vit)}  HP ${pc(x.hp)}  usos ${x.usos.toFixed(1)} | por nível ${Object.entries(x.nivel).map(([n,d])=>n+':'+pc(d)).join(' ')} | solo ${pc(x.solo)} grupo ${pc(x.grupo)}`);
 const bad=out.filter(o=>o.falhas||o.r.some(x=>x[3]));console.log('Falhas ou lutas presas: '+bad.length+(bad[0]?' '+JSON.stringify({...bad[0],r:undefined}):''));
 if(saida)fs.writeFileSync(saida,JSON.stringify({amostras:n,tipo,cenarios:l.map(c=>c.nome),base:l.map((c,i)=>m(q('','base',i).r.map(x=>x[0]))),linhas},null,1)+'\n');})();
