/* Afinidades com passiva e ativa, ligadas por AFFINITY_KIT_ENABLED='true'. Sem a variável, valem as manifestações anteriores.
 * A luta guarda affinity_kit=1 ao começar e termina na regra em que começou. Atributos fora de KIT não mudam. */
function createAffinityKit(R,random=Math.random){
 const fail=m=>{throw new R.RuleError(m);};let on=false;
 const NIVEIS=[1,30,60,90],CUSTO=[60,110,160,220],CUSTO_SUPREMA=300,SUPREMA=1.5,RECARGA=4;
 // Duelo: a ativa é um ataque normal, com jogada de acerto e reação do oponente; o efeito extra só vem se o golpe entrar.
 const DUELO={Fogo:1,Sombras:1.1,Papel:1,laco:.95,Neve:.95,Raio:1.05,Cabelos:.95,Luz:1.1};
 // Valores por estágio NV1/30/60/90. poder multiplica o melhor ataque comum (mágico ou físico).
 const KIT={
  Fogo:{passiva:'Brasas',ativa:'Explosão de Brasas',alvo:'enemy',brasa:[.05,.06,.07,.08],turnos:2,poder:[.5,.55,.6,.65],consumo:1.5,raio:3,alvos:[2,2,3,3],alcance:20,
   sobre:(k,t)=>`Seus ataques que acertam deixam brasas: ${pct(k.brasa[t])} do dano por turno, por ${k.turnos} turnos do alvo. Vale a maior brasa, sem somar.`,
   uso:(k,t)=>`Explosão em até ${k.alvos[t]} inimigos a ${k.raio} m do alvo: ${pct(k.poder[t])} do ataque comum, metade se resistir com D. Consome as brasas do alvo e causa o que faltava ×${String(k.consumo).replace('.',',')}.`},
  Sombras:{passiva:'Emboscada',ativa:'Passo Sombrio',alvo:'enemy',acerto:1,bruto:[0,.03,.05,.07],poder:[1,1.05,1.1,1.15],passo:[6,8,10,12],alcance:20,
   sobre:(k,t)=>`Contra inimigo isolado (nenhum aliado dele a 4 m) ou com até metade do HP: +${k.acerto} no acerto${k.bruto[t]?` e +${pct(k.bruto[t])} de dano`:''}.`,
   uso:(k,t)=>`Atravessa até ${k.passo[t]} m pela sombra, sem gastar movimento nem provocar oportunidade, e ataca com ${pct(k.poder[t])} do ataque comum.`},
  Papel:{passiva:'Folhas Guardiãs',ativa:'Origami',alvo:'origami',folhas:[.3,.35,.4,.45],poder:[1,1.05,1.1,1.15],laco:[.5,.55,.6,.65],escudo:[.18,.2,.22,.24],alcance:20,
   sobre:(k,t)=>`O primeiro golpe que você sofre em cada luta ou sala perde ${pct(k.folhas[t])} do dano.`,
   uso:(k,t)=>`Escolha: lanca N (${pct(k.poder[t])} do ataque comum); escudo eu ou aN (protege ${pct(k.escudo[t])} do HP máximo contra o próximo golpe, até o turno do protegido); laco N (${pct(k.laco[t])} do ataque comum, metade se resistir com D; se falhar, fica Contido).`},
  Neve:{passiva:'Toque Gelado',ativa:'Avalanche',alvo:'enemy',lento:2,acerto:-1,poder:[.35,.4,.45,.5],raio:3,alvos:[2,2,3,3],empurrao:3,alcance:20,
   sobre:k=>`Quem você acerta perde ${k.lento} m de movimento e sofre ${k.acerto} no próximo ataque, até o fim da rodada seguinte.`,
   uso:(k,t)=>`Atinge até ${k.alvos[t]} inimigos a ${k.raio} m do alvo: ${pct(k.poder[t])} do ataque comum, metade se resistir com F. Quem falhar é empurrado ${k.empurrao} m e fica Caído.`},
  Raio:{passiva:'Reflexo Elétrico',ativa:'Descarga em Cadeia',alvo:'enemy',iniciativa:[2,2,3,3],abertura:[.1,.12,.14,.16],poder:[.85,.9,.95,1],salto:[.5,.5,.55,.6],retorno:.15,distancia:6,alcance:20,
   sobre:(k,t)=>`+${k.iniciativa[t]} na iniciativa. Seu primeiro acerto em cada luta ou sala causa +${pct(k.abertura[t])} de dano.`,
   uso:(k,t)=>`Ataque com ${pct(k.poder[t])} do ataque comum. Se acertar, salta para outro inimigo a até ${k.distancia} m com ${pct(k.salto[t])} dessa força, metade se resistir com D. Sem segundo alvo, o golpe ganha +${pct(k.retorno)}.`},
  Cabelos:{passiva:'Fios Protetores',ativa:'Laço de Fios',alvo:'enemy',fios:[.08,.1,.12,.14],poder:[.55,.6,.65,.7],puxao:[4,6,8,10],alcance:12,
   sobre:(k,t)=>`Seus fios amortecem ${pct(k.fios[t])} do dano físico. Vantagem em /escapar.`,
   uso:(k,t)=>`Puxa um inimigo até ${k.puxao[t]} m e causa ${pct(k.poder[t])} do ataque comum, metade se resistir com F. Se falhar, chega ao seu lado e fica Agarrado.`},
  Luz:{passiva:'Olhar Luminoso',ativa:'Feixe Revelador',alvo:'enemy',acerto:1,poder:[.45,.5,.55,.6],alvos:[2,2,3,3],alcance:20,
   sobre:k=>`Ignora 1 ponto de cobertura. Quem você acerta fica iluminado: +${k.acerto} no acerto de você e dos aliados contra ele, até o fim da rodada seguinte.`,
   uso:(k,t)=>`Feixe em linha em até ${k.alvos[t]} inimigos na direção do alvo: ${pct(k.poder[t])} do ataque comum, metade se resistir com D. Tira invisibilidade e deixa todos iluminados.`}
 };

 // ---- Os outros 97 atributos: dados em affinity-kit-catalog.js ----
 const CATALOGO=typeof AFFINITY_KIT_CATALOG!=='undefined'?AFFINITY_KIT_CATALOG:require('./affinity-kit-catalog').AFFINITY_KIT_CATALOG;
 const cresce=(v,t)=>v*(1+.2*t),forte=(a,t)=>a.poder+.05*t,quantos=t=>[2,2,3,3][t],SALTO=.5,ATRIBUTO={F:'Força',D:'Destreza',V:'Vigor',P:'Poder',I:'Inteligência',M:'Mana'};
 const QUANDO={longe:'a 8 m ou mais',perto:'a até 4 m',machucado:'quando você está com até metade do HP',primeiro:'no primeiro ataque de cada rodada',cheio:'contra alvo com HP cheio',ferido:'contra alvo com até metade do HP',abertura:'no primeiro acerto de cada luta ou sala',preso:'contra alvo sob alguma condição',isolado:'contra inimigo isolado',desvantagem:'quando você tem menos HP, em proporção, que o alvo',sempre:'em todo ataque'};
 const NOMES={caido:'Caído',contido:'Contido',agarrado:'Agarrado',congelado:'Congelado',cego:'Cego',surdo:'Surdo',envenenado:'Envenenado',amedrontado:'Amedrontado',silenciado:'Silenciado',enfeiticado:'Enfeitiçado'};
 function textoPassiva(q,t){const l=[],n=(v,k=1)=>decimal(cresce(v,t)*k);
  if(q.acerto)l.push(`+1 no acerto ${QUANDO[q.acerto]}`);if(q.bruto)l.push(`+${n(q.bruto[1],100)}% de dano ${QUANDO[q.bruto[0]]}`);if(q.cobre)l.push('ignora 1 ponto de cobertura');if(q.esquiva)l.push(`ataques contra você sofrem -1 no acerto ${QUANDO[q.esquiva]}`);
  if(q.corta)l.push(`reduz ${n(q.corta[1],100)}% do dano ${{fisico:'físico',magico:'mágico',tudo:'recebido'}[q.corta[0]]}`);if(q.primeiro)l.push(`o primeiro golpe sofrido em cada luta ou sala perde ${n(q.primeiro,100)}% do dano`);if(q.espinhos)l.push(`devolve ${n(q.espinhos,100)}% do dano físico sofrido de perto, sem derrubar o atacante`);
  if(q.resiste)l.push('vantagem em resistências de '+[...q.resiste].map(x=>ATRIBUTO[x]).join(' e '));if(q.ini)l.push(`+${q.ini+(t>1?1:0)} na iniciativa`);if(q.passo)l.push(`+${q.passo} m de movimento`);
  if(q.regen)l.push(`recupera ${n(q.regen,100)}% do HP máximo no começo do seu turno`);if(q.mana)l.push(`recupera ${n(q.mana,100)}% da mana máxima no começo do seu turno`);if(q.equipe)l.push(`no começo do seu turno, o aliado mais ferido (ou você) recupera ${n(q.equipe,100)}% do HP máximo`);
  if(q.dot)l.push(`acertos deixam ${n(q.dot,100)}% do dano por turno, por 2 turnos do alvo`);if(q.lento)l.push(`quem você acerta perde ${q.lento} m de movimento`);if(q.marca==='luz')l.push('quem você acerta fica marcado: +1 no acerto de você e dos aliados contra ele, até o fim da rodada seguinte');if(q.marca==='neve')l.push('quem você acerta sofre -1 no próximo ataque');
  if(q.roubo)l.push(`recupera em HP ${n(q.roubo,100)}% do dano causado`);if(q.dreno)l.push(`cada acerto drena até ${Math.floor(q.dreno*(1+t))} de mana`);return frase(l);}
 function textoAtiva(a,t){const l=[],n=v=>decimal(cresce(v,t)*100)+'%',dano=a.poder?pct(forte(a,t))+' do ataque comum':'';
  if(a.tipo==='apoio')l.push(a.todos?'Alcança você e todos os aliados em combate':'Alcança você ou um aliado');if(a.passo)l.push(`${l.length?'':'Avança'} até ${a.passo+2*t} m, sem gastar movimento`.trim());
  if(a.tipo==='golpe')l.push(a.sorte?`ataque com ${dano}, multiplicado pela sorte (de ×0,6 a ×1,5)`:`ataque com ${dano}`);if(a.tipo==='area')l.push(`atinge até ${quantos(t)} inimigos a 3 m do alvo com ${dano}, metade se resistir com ${ATRIBUTO[a.res]}`);if(a.tipo==='linha')l.push(`atinge até ${quantos(t)} inimigos em linha com ${dano}, metade se resistir com ${ATRIBUTO[a.res]}`);if(a.tipo==='cadeia')l.push(`ataque com ${dano}; se acertar, salta para até ${quantos(t)-1} inimigo(s) a 6 m com ${pct(SALTO)} dessa força, metade se resistir com ${ATRIBUTO[a.res]}`);
  if(a.cond||a.move)l.push(`se falhar na resistência de ${ATRIBUTO[a.res]}, o alvo ${a.tipo==='area'&&a.cond==='caido'?'principal ':''}`+[a.move?`é ${a.move>0?'empurrado':'puxado'} ${Math.abs(a.move)} m`:'',a.cond?`fica ${NOMES[a.cond]}`:''].filter(Boolean).join(' e '));
  if(a.dot)l.push(`deixa ${n(a.dot)} do dano por turno, por 2 turnos`);if(a.lento)l.push(`tira ${a.lento} m de movimento`);if(a.marca==='luz')l.push('marca o alvo: +1 no acerto contra ele');if(a.marca==='neve')l.push('o alvo sofre -1 no próximo ataque');if(a.quebra)l.push('desfaz guarda, escudo e golpe preparado do alvo');if(a.roubo)l.push(`recupera em HP ${n(a.roubo)} do dano`);if(a.dreno)l.push(`drena até ${a.dreno*(1+t)} de mana`);
  const quem=a.tipo==='apoio'?'':'você ';if(a.cura)l.push(`${quem}recupera ${n(a.cura)} do HP máximo`);if(a.escudo)l.push(`${quem}ganha escudo de ${n(a.escudo)} do HP máximo contra o próximo golpe`);if(a.mana)l.push(`${quem}recupera ${n(a.mana)} da mana máxima`);if(a.limpa)l.push(`${quem?'remove as suas':'remove as'} condições negativas`);if(a.acelera)l.push('adianta em 1 rodada a recarga de uma técnica sua');if(a.sangra)l.push(`custa ${pct(a.sangra)} do seu HP máximo`);return frase(l);}
 const decimal=x=>String(Math.round(x*10)/10).replace('.',','),frase=l=>{const x=l.join('; ')+'.';return x[0].toUpperCase()+x.slice(1);};
 const GERAL=Object.fromEntries(Object.entries(CATALOGO).map(([el,v])=>[el,{geral:true,passiva:v.p[0],ativa:v.a[0],p:v.p[1],a:v.a[1],alvo:v.a[1].tipo==='apoio'?'ally':'enemy',alcance:20,sobre:(k,t)=>textoPassiva(k.p,t),uso:(k,t)=>textoAtiva(k.a,t)}]));
 let estado0=null;const restrito=c=>!!R.restricted?.find?.(c?.element),limite=(c,t)=>restrito(c)?R.restricted.limit(estado0||{},t?.slice(2),c.element):Infinity;
 function pct(x){return Math.round(x*100)+'%';}
 // Atributo restrito só chega ao estágio autorizado pela campanha; sem autorização, -1.
 const estagio=(c,t)=>NIVEIS.filter(n=>c.level>=n&&(GERAL[c.element]?limite(c,t)>=n:true)).length-1,kit=c=>KIT[c?.element]||GERAL[c?.element]||null,ativo=e=>e?.affinity_kit===1;
 const dado=e=>e.kit ||= {pronto:{},suprema:{},brasas:{},marcas:{},usado:{},avisos:[]};
 const entity=(e,p,t)=>t.startsWith('p:')?p[t.slice(2)]:e.enemies.find(n=>'e:'+n.id===t),vivo=(e,p,t)=>t.startsWith('p:')?!!p[t.slice(2)]&&R.active(e,p,t.slice(2)):entity(e,p,t)?.hp>0;
 const lado=(e,a,b)=>e.arena_version===1?a===b:a[0]===b[0];
 const inimigos=(e,p,a)=>[...(e.members||Object.keys(p)).map(u=>'p:'+u),...e.enemies.map(n=>'e:'+n.id)].filter(t=>!lado(e,a,t)&&vivo(e,p,t));
 // Passivas só valem para personagens dos jogadores.
 const dono=(e,t,c)=>ativo(e)&&t?.startsWith('p:')&&estagio(c||{level:0},t)>=0?kit(c):null;
 const forca=c=>{const f=R.items.damage(c,'physical',R.physical(c)),m=R.items.damage(c,'magic',R.magic(c));return f>m?{kind:'physical',valor:f,atributo:'F'}:{kind:'magic',valor:m,atributo:'P'};};
 const marca=(e,t,tipo,fonte)=>{(dado(e).marcas[t] ||= {})[tipo]={ate:e.round+1,fonte};};
 const valida=(e,t,tipo)=>{const m=e.kit?.marcas[t]?.[tipo];return m&&m.ate>=e.round?m:null;};
 function comeca(e,p={}){if(!on)return;e.affinity_kit=1;for(const u of Object.keys(p)){const n=dono(e,'p:'+u,p[u])?.p?.passo;if(n)(e.kit_passo ||= {})['p:'+u]=n;}}
 function iniciativa(e,t,c){const k=dono(e,t,c);return k?.geral?(k.p.ini?k.p.ini+(estagio(c,t)>1?1:0):0):k?.iniciativa?k.iniciativa[estagio(c)]:0;}
 function vale(q,e,ator,alvo,a,b){const d=Math.abs(e.positions[ator]-e.positions[alvo]),h=c=>c.hp/R.battleConditions.maxHp(c);
  if(q==='longe')return d>=8;if(q==='perto')return d<=4;if(q==='machucado')return h(a)<=.5;if(q==='cheio')return h(b)>=1;if(q==='ferido')return h(b)<=.5;if(q==='abertura')return !dado(e).usado[ator];if(q==='preso')return R.battleConditions.list(e,alvo).length>0;if(q==='desvantagem')return h(a)<h(b);
  if(q==='isolado')return e.arena_version===1||!e.enemies.some(n=>n.hp>0&&'e:'+n.id!==alvo&&Math.abs(e.positions['e:'+n.id]-e.positions[alvo])<=4);return q==='sempre';}
 function modificadores(e,ator,alvo,kind,meta,a,b){
  const out={accuracy:0,raw:0,ignore_cover:0};if(!ativo(e)||!meta?.damaging)return out;
  if(valida(e,ator,'neve')){out.accuracy+=KIT.Neve.acerto;delete e.kit.marcas[ator].neve;}
  const luz=valida(e,alvo,'luz');if(luz&&lado(e,luz.fonte,ator))out.accuracy+=KIT.Luz.acerto;
  const defesa=dono(e,alvo,b);if(defesa?.p?.esquiva){const q=defesa.p.esquiva,x=dado(e).esquiva ||= {};if(q==='primeiro'?x[alvo]!==e.round:vale(q,e,alvo,ator,b,a))out.accuracy-=1;x[alvo]=e.round;}
  const k=dono(e,ator,a);if(!k)return out;const t=estagio(a,ator),base=()=>R.items.damage(a,kind,kind==='physical'?R.physical(a):R.magic(a));
  if(k.geral){if(k.p.cobre)out.ignore_cover=1;if(k.p.acerto&&vale(k.p.acerto,e,ator,alvo,a,b))out.accuracy+=1;if(k.p.bruto&&vale(k.p.bruto[0],e,ator,alvo,a,b))out.raw+=Math.floor(base()*cresce(k.p.bruto[1],t));return out;}
  if(a.element==='Luz')out.ignore_cover=1;
  if(a.element==='Raio'&&!dado(e).usado[ator])out.raw+=Math.floor(base()*k.abertura[t]);
  if(a.element==='Sombras'){const perto=e.arena_version!==1&&e.enemies.some(n=>n.hp>0&&'e:'+n.id!==alvo&&Math.abs(e.positions['e:'+n.id]-e.positions[alvo])<=4);
   if((!perto&&e.arena_version!==1)||b.hp<=R.battleConditions.maxHp(b)/2){out.accuracy+=k.acerto;out.raw+=Math.floor(base()*k.bruto[t]);}}
  return out;
 }
 const soma=(a,b)=>b.accuracy||b.raw||b.ignore_cover?{...a,accuracy:a.accuracy+b.accuracy,raw:a.raw+b.raw,ignore_cover:b.ignore_cover}:a;
 function tocou(e,ator,c,alvo,dano,queima=true){const k=dono(e,ator,c);if(!k||dano<=0)return '';const t=estagio(c,ator);
  if(k.geral)return toqueGeral(e,ator,c,alvo,dano,k.p,t,k.passiva);
  if(c.element==='Raio')dado(e).usado[ator]=true;
  if(c.element==='Luz'){marca(e,alvo,'luz',ator);return ' Alvo iluminado.';}
  if(c.element==='Neve'){marca(e,alvo,'neve',ator);R.conditions.unique.record(e,alvo,{op:'slow',amount:k.lento,source:ator,element:c.element,name:k.passiva,duration:1});return ' Toque gelado: alvo mais lento e impreciso.';}
  if(c.element==='Fogo'&&queima){const valor=Math.floor(dano*k.brasa[t]),b=dado(e).brasas[alvo];if(valor>0&&(!b||valor*k.turnos>=b.valor*b.turnos)){e.kit.brasas[alvo]={valor,turnos:k.turnos,fonte:ator};return ` Brasas: ${valor} por turno.`;}}
  return '';
 }
 const cura=(e,c,n)=>{const de=c.hp,max=R.battleConditions.maxHp(c);if(c.hp<=0)return 0;c.hp=Math.max(de,Math.min(max,de+Math.floor(n)));return c.hp-de;},ganhaMana=(c,n)=>{const de=c.mana;c.mana=Math.max(de,Math.min(c.max_mana,de+Math.floor(n)));return c.mana-de;};
 function queima(e,ator,alvo,valor,nome){valor=Math.floor(valor);const b=dado(e).brasas[alvo];if(valor<=0||b&&valor*2<b.valor*b.turnos)return 0;e.kit.brasas[alvo]={valor,turnos:2,fonte:ator,nome};return valor;}
 let grupo0=null;
 function drena(e,c,alvo,n){const p=grupo0||{},b=entity(e,p,alvo);if(!b||!(b.mana>0)||b.nonmagical)return 0;const v=Math.min(Math.floor(n),b.mana);b.mana-=v;ganhaMana(c,v);return v;}
 const lento=(e,ator,c,alvo,n,nome)=>R.conditions.unique.record(e,alvo,{op:'slow',amount:n,source:ator,element:c.element,name:nome,duration:1});
 // Passivas e ativas usam os mesmos efeitos de acerto; ff = números já ajustados ao estágio.
 function toqueGeral(e,ator,c,alvo,dano,q,t,nome){const l=[];dado(e).usado[ator]=true;
  if(q.dot){const v=queima(e,ator,alvo,dano*cresce(q.dot,t),nome);if(v)l.push(`${v} de dano por turno`);}if(q.lento){lento(e,ator,c,alvo,q.lento,nome);l.push('alvo mais lento');}if(q.marca){marca(e,alvo,q.marca,ator);l.push(q.marca==='luz'?'alvo marcado':'alvo impreciso');}
  if(q.roubo){const v=cura(e,c,dano*cresce(q.roubo,t));if(v)l.push(`recupera ${v} HP`);}if(q.dreno){const v=drena(e,c,alvo,q.dreno*(1+t));if(v)l.push(`drena ${v} de mana`);}return l.length?` ${nome}: ${l.join(', ')}.`:'';}
 function depois(e,roll,ator,alvo,p={}){if(!ativo(e)||!roll||roll.kit_resolved||!roll.success||!(roll.damage>0)||alvo.hp<=0&&ator.element!=='Raio'&&!GERAL[ator.element])return '';grupo0=p;roll.kit_resolved=true;const g=roll.affinity_payload,efeitos=g&&alvo.hp>0?efeitoDuelo(e,p,roll,ator):[],x=tocou(e,roll.actor_token,ator,roll.target_token,roll.damage,!g);return [...efeitos,x.trim()].filter(Boolean).map(l=>'\n'+l).join('');}
 function recebe(e,p,hit,n){const t='p:'+hit.target,c=p[hit.target],k=dono(e,t,c);if(!k||n<=0||hit.kit_interno)return n;const s=estagio(c,t);
  if(k.geral){const q=k.p,fisico=hit.kind==='físico',de=n;if(q.primeiro&&!dado(e).protegido?.[t]){(e.kit.protegido ||= {})[t]=true;n-=Math.floor(n*cresce(q.primeiro,s));}if(q.corta&&(q.corta[0]==='tudo'||q.corta[0]===(fisico?'fisico':'magico')))n-=Math.floor(n*cresce(q.corta[1],s));if(n<de)dado(e).avisos.push(`${k.passiva}: ${de-n} de dano a menos.`);
   if(q.espinhos&&fisico){const a=hit.actor?'p:'+hit.actor:hit.enemy?'e:'+hit.enemy:null,b=a&&entity(e,p,a);if(b?.hp>1&&Math.abs(e.positions[a]-e.positions[t])<=4){const v=Math.min(b.hp-1,Math.floor(n*cresce(q.espinhos,s)));if(v>0){b.hp-=v;dado(e).avisos.push(`${k.passiva}: ${b.name} sofre ${v} de dano.`);}}}
   return n;}
  if(c.element==='Papel'&&!dado(e).usado[t]){e.kit.usado[t]=true;const corte=Math.floor(n*k.folhas[s]);e.kit.avisos.push(`Folhas Guardiãs seguram ${corte} de dano.`);return n-corte;}
  if(c.element==='Cabelos'&&hit.kind==='físico'){const corte=Math.floor(n*k.fios[s]);if(corte)dado(e).avisos.push(`Fios Protetores amortecem ${corte} de dano.`);return n-corte;}
  return n;
 }
 function avisos(e){if(!e.kit?.avisos.length)return '';const x=e.kit.avisos.join(' ');e.kit.avisos=[];return ' '+x;}
 function fere(e,p,fonte,t,bruto,kind,extra={}){bruto=Math.max(0,Math.floor(bruto));const c=entity(e,p,t);if(!bruto||!vivo(e,p,t))return 0;const antes=c.hp;
  if(t.startsWith('p:'))R.applyDamage(e,p,{actor:fonte.slice(2),target:t.slice(2),raw:bruto,kind:kind==='magic'?'mágico':'físico',intent:'nao-letal',kit_silencio:true,...extra});
  else{let d=Math.max(0,bruto-(R.items.stat(c,'V')||0)*R.combat5e.armor);d=R.tactics.mitigate(e,p,t,d,kind);d=R.conditions.absorb(e,t,R.bestiary.mitigate(c,d),kind);c.hp=Math.max(0,c.hp-Math.floor(d));R.battleConditions.damaged(e,t,fonte,antes-c.hp);if(!c.hp){c.condition='incapacitado';c.defeat_intent='nao-letal';}}
  return antes-c.hp;
 }
 // Brasas queimam no começo do turno do alvo.
 function comecoGeral(e,p,t){const c=t.startsWith('p:')?p[t.slice(2)]:null,k=c&&dono(e,t,c),q=k?.p,vez=e.round+':'+e.cursor;if(!q||!(q.regen||q.mana||q.equipe)||!vivo(e,p,t)||dado(e).vez?.[t]===vez)return '';(e.kit.vez ||= {})[t]=vez;const s=estagio(c,t),l=[];
  if(q.regen){const v=cura(e,c,R.battleConditions.maxHp(c)*cresce(q.regen,s));if(v)l.push(`${c.name} recupera ${v} HP`);}if(q.mana){const v=ganhaMana(c,c.max_mana*cresce(q.mana,s));if(v)l.push(`${c.name} recupera ${v} de mana`);}
  if(q.equipe){const h=u=>p[u].hp/R.battleConditions.maxHp(p[u]),u=e.arena_version===1?t.slice(2):e.members.filter(u=>vivo(e,p,'p:'+u)).sort((a,b)=>h(a)-h(b))[0],v=u===undefined?0:cura(e,p[u],R.battleConditions.maxHp(p[u])*cresce(q.equipe,s));if(v)l.push(`${p[u].name} recupera ${v} HP`);}
  return l.length?`${k.passiva}: ${l.join('; ')}.`:'';}
 function turno(e,p,t){if(!ativo(e)||e.pending||e.outcome)return '';return [comecoGeral(e,p,t),ardor(e,p,t)].filter(Boolean).join('\n');}
 function ardor(e,p,t){const b=e.kit?.brasas[t],vez=e.round+':'+e.cursor;if(!b||b.vez===vez)return '';b.vez=vez;const nome=entity(e,p,t)?.name,x=fere(e,p,b.fonte,t,b.valor,'magic',{kit_interno:true});if(--b.turnos<=0||!vivo(e,p,t))delete e.kit.brasas[t];return x?`${nome}: ${b.nome?b.nome+' causa':'brasas causam'} ${x} de dano.`:'';}
 function sala(e){if(!e.kit)return;Object.assign(e.kit,{pronto:{},brasas:{},marcas:{},usado:{},protegido:{},avisos:[]});}
 const vantagem=(e,t,c)=>dono(e,t,c)===KIT.Cabelos,resiste=(e,t,c,atributo)=>!!dono(e,t,c)?.p?.resiste?.includes(atributo),passo=(e,t)=>ativo(e)&&e.kit_passo?.[t]||0;

 function golpe(e,p,ctx,t,bruto){ // jogada de ataque; na Arena, resistência com D
  const {fonte,c,f}=ctx,n=entity(e,p,t);if(e.arena_version===1)return {texto:duelar(e,ctx,t)};
  const roll=R.attackRoll(e,c,n,f.kind,fonte,t,p,{damaging:true,mana_cost:ctx.custo});Object.assign(roll,{attack_mode:'afinidade',affinity_kit:c.element,mana_cost:ctx.custo,intent:'nao-letal'});const linhas=[];let bloco=0,dano=0;
  if(roll.success){const r=R.npcReact(e,n,roll,R.items.stat(c,f.kind==='magic'?'I':'D'),false);bloco=r.block;if(r.text)linhas.push(r.text);}
  if(roll.success){dano=fere(e,p,fonte,t,Math.max(0,R.criticalRaw(roll,(bruto+R.families.extra(roll))*(roll.specialization_scale||1))-bloco),f.kind);roll.damage=dano;}
  linhas.push(R.rollText(roll),`${n.name}: ${dano} de dano.`+(roll.success?R.conditions.after(e,roll,c,n,p):''));R.saveRoll(e,roll);return {acertou:roll.success,falhou:roll.success,dano,texto:linhas.join('\n')};
 }
 function duelar(e,x,t){const a=x.k.a,forca=(x.k.geral?(a.duelo??(a.tipo==='golpe'?Math.min(1.15,Math.max(.95,forte(a,x.t))):1))*(x.sorte||1):DUELO[x.modo==='laco'?'laco':x.c.element])*x.m,base=x.f.kind==='physical'?R.physical(x.c):R.magic(x.c);return R.arena.attack(x.s,e,x.fonte.slice(2),t.slice(2),x.f.kind,Math.floor(base*forca),0,false,{technique:'afinidade',affinity_payload:{element:x.c.element,modo:x.modo}});}
 function efeitoDuelo(e,p,roll,c){const {element,modo}=roll.affinity_payload,t=roll.target_token,fonte=roll.actor_token,k=kit({element}),x={fonte,c,k,t:estagio(c),f:forca(c)},alvo=entity(e,p,t),out=[];
  if(k.geral){x.t=estagio(c,fonte);return acertoGeral(e,p,x,t,roll.damage,null);}
  if(element==='Fogo'){const b=e.kit?.brasas[t];if(b){delete e.kit.brasas[t];const d=fere(e,p,fonte,t,b.valor*b.turnos*k.consumo,'magic',{kit_interno:true});if(d)out.push(`As brasas explodem: mais ${d} de dano.`);}return out;}
  if(element==='Luz'&&R.battleConditions.remove(e,t,'invisivel'))out.push(alvo.name+' é revelado.');
  const atributo=element==='Papel'&&modo==='laco'?'D':['Neve','Cabelos'].includes(element)?'F':null;if(!atributo||!vivo(e,p,t))return out;
  const r=R.battleConditions.check(e,p,t,atributo,R.combat5e.dcBase+R.items.stat(c,x.f.atributo)+R.training(c),{resistance:true});out.push(`${alvo.name}: resistência ${atributo} ${r.automatic?'falha automática':r.total+' contra '+r.dc}, ${r.success?'resistiu ao efeito':'sofre o efeito'}.`);if(r.success)return out;
  if(element==='Papel')out.push(prende(e,p,x,t,'contido','D'));
  if(element==='Neve'){R.conditions.unique.shift(e,t,fonte,k.empurrao,1);out.push(prende(e,p,x,t,'caido','D'));}
  if(element==='Cabelos'){const d=Math.abs(e.positions[t]-e.positions[fonte]);if(d>1)R.conditions.unique.shift(e,t,fonte,Math.min(k.puxao[x.t],d-1),-1);if(Math.abs(e.positions[t]-e.positions[fonte])<=4)out.push(prende(e,p,x,t,'agarrado','F'));}
  return out;}
 function area(e,p,ctx,t,bruto,atributo,queima=false){ // resistência reduz à metade; o turno nunca é perdido por inteiro
  const n=entity(e,p,t),r=R.battleConditions.check(e,p,t,atributo,R.combat5e.dcBase+R.items.stat(ctx.c,ctx.f.atributo)+R.training(ctx.c),{resistance:true}),extra=ctx.c.element==='Raio'||ctx.k.geral?modificadores(e,ctx.fonte,t,ctx.f.kind,{damaging:true},ctx.c,n).raw:0;
  const dano=fere(e,p,ctx.fonte,t,(bruto+extra)*(r.success?.5:1),ctx.f.kind);return {acertou:true,falhou:!r.success,dano,texto:`${n.name}: resistência ${atributo} ${r.automatic?'falha automática':r.total+' contra '+r.dc}, ${r.success?'metade':'dano inteiro'}: ${dano} de dano.`+(avisos(e))+tocou(e,ctx.fonte,ctx.c,t,dano,queima)};
 }
 const perto=(e,p,ctx,t,raio,limite)=>[t,...inimigos(e,p,ctx.fonte).filter(x=>x!==t&&Math.abs(e.positions[x]-e.positions[t])<=raio).sort((a,b)=>Math.abs(e.positions[a]-e.positions[t])-Math.abs(e.positions[b]-e.positions[t]))].slice(0,limite);
 const prende=(e,p,ctx,t,id,atributo)=>vivo(e,p,t)?R.battleConditions.applyText(e,p,t,id,{source:ctx.fonte,origin:ctx.k.ativa,hostile:true,saved:true,save:atributo,dc:R.combat5e.dcBase+R.items.stat(ctx.c,ctx.f.atributo)+R.training(ctx.c),duration:1,repeat_save:['agarrado','contido'].includes(id)?'end':null,until_countered:id==='caido',tether_range:id==='agarrado'?4:60}):'';
 const NEGATIVAS=['queimando','sangrando','envenenado','caido','cego','surdo','amedrontado','contido','agarrado','congelado','silenciado','enfeiticado'];
 function atravessa(e,p,x,t,max){const de=e.positions[x.fonte],alvo=e.positions[t],lado=alvo===de?1:Math.sign(alvo-de),dest=[alvo+lado,alvo-lado,alvo+2*lado,alvo-2*lado].filter(d=>Math.abs(d)<=30&&Math.abs(d-de)<=max).sort((a,b)=>Math.abs(a-de)-Math.abs(b-de))[0];if(dest===undefined||dest===de||Math.abs(alvo-de)<=2)return '';
  R.battleConditions.movement(e,p,x.fonte,dest);R.tactics.movementGate(e,x.fonte);e.positions[x.fonte]=dest;R.conditions.onMove(e,x.fonte);R.battleConditions.moved(e,p,x.fonte);return `${x.c.name} avança até ${dest} m.`;}
 function quebra(e,t,c){let n=0;for(const k of ['bestiary_guard','prepared'])if(c[k]){delete c[k];n++;}const u=t.slice(2);if(t.startsWith('p:')){if(e.wards?.[u]){delete e.wards[u];n++;}if(e.defended?.includes(u)){e.defended=e.defended.filter(v=>v!==u);n++;}}while(R.conditions.unique.remove(e,t,q=>q.op==='shield'))n++;return n;}
 // Efeitos de um acerto da ativa. falhou: true/false quando a resistência já foi testada; null testa aqui.
 function acertoGeral(e,p,x,t,dano,falhou){const a=x.k.a,n=entity(e,p,t),out=[];grupo0=p;if(dano>0){const {dot,lento,marca,roubo,dreno}=a,m=toqueGeral(e,x.fonte,x.c,t,dano,{dot,lento,marca,roubo,dreno},x.t,x.k.ativa).trim();if(m)out.push(m);if(a.quebra&&quebra(e,t,n))out.push(`${n.name} perde guarda, escudo ou preparo.`);}
  if(!(a.cond||a.move)||!vivo(e,p,t))return out;if(falhou===null){const r=R.battleConditions.check(e,p,t,a.res,R.combat5e.dcBase+R.items.stat(x.c,x.f.atributo)+R.training(x.c),{resistance:true});falhou=!r.success;out.push(`${n.name}: resistência ${a.res} ${r.automatic?'falha automática':r.total+' contra '+r.dc}, ${falhou?'sofre o efeito':'resistiu ao efeito'}.`);}
  if(!falhou)return out;if(a.move){const d=Math.abs(e.positions[t]-e.positions[x.fonte]),m=a.move>0?a.move:Math.min(-a.move,Math.max(0,d-1));if(m&&R.conditions.unique.shift(e,t,x.fonte,m,Math.sign(a.move)))out.push(`${n.name} vai para ${e.positions[t]} m.`);}
  if(a.cond&&!(a.cond==='agarrado'&&Math.abs(e.positions[t]-e.positions[x.fonte])>4))out.push(prende(e,p,x,t,a.cond,a.cond==='caido'?'D':a.res));return out;}
 // O que a ativa dá ao próprio autor, ou aos aliados no caso de apoio.
 function beneficio(e,p,x,u){const a=x.k.a,c=p[u],l=[],max=R.battleConditions.maxHp(c);if(a.limpa&&R.battleConditions.clear(e,'p:'+u,NEGATIVAS))l.push('livre de condições negativas');if(a.cura){const v=cura(e,c,max*cresce(a.cura,x.t)*x.m);if(v)l.push(`recupera ${v} HP`);}if(a.mana){const v=ganhaMana(c,c.max_mana*cresce(a.mana,x.t)*x.m);if(v)l.push(`recupera ${v} de mana`);}
  if(a.escudo){const v=Math.floor(max*cresce(a.escudo,x.t)*x.m);if((e.wards?.[u]?.amount||0)<v){(e.wards ||= {})[u]={amount:v,source:x.fonte.slice(2),family:true};l.push(`escudo de ${v}`);}}
  if(a.acelera){const r=e.specialization_ready?.[u],k=Object.keys(r||{}).filter(k=>r[k]>e.round+1).sort((a,b)=>r[b]-r[a])[0];if(k){r[k]--;l.push('uma técnica volta 1 rodada antes');}}return l.length?`${c.name}: ${l.join(', ')}.`:'';}
 function efeitoGeral(e,p,x,t){const a=x.k.a,out=[],u=x.fonte.slice(2),arena=e.arena_version===1;grupo0=p;
  if(a.tipo==='apoio'){if(arena)x.m*=a.livre?.8:2.2;const quem=arena?[u]:a.todos?e.members.filter(v=>R.active(e,p,v)):[t.slice(2)];for(const v of quem)out.push(beneficio(e,p,x,v));return out.some(Boolean)?out:['Ninguém precisava do efeito.'];}
  if(a.passo)out.push(atravessa(e,p,x,t,a.passo+2*x.t+(x.sup?6:0)));if(a.sangra)x.c.hp=Math.max(1,x.c.hp-Math.floor(R.battleConditions.maxHp(x.c)*a.sangra));x.sorte=a.sorte?.6+random()*.9:1;const eu=()=>vivo(e,p,x.fonte)?beneficio(e,p,x,u):'';
  if(arena){out.push(eu(),duelar(e,x,t));return out;}const bruto=x.f.valor*forte(a,x.t)*x.m*x.sorte,varios=x.sup?8:quantos(x.t);
  if(a.tipo==='golpe'){const r=golpe(e,p,x,t,bruto);out.push(r.texto,...(r.acertou?acertoGeral(e,p,x,t,r.dano,null):[]));}
  else if(a.tipo==='cadeia'){const ordem=perto(e,p,x,t,6,varios),r=golpe(e,p,x,t,bruto);out.push(r.texto);if(r.acertou){out.push(...acertoGeral(e,p,x,t,r.dano,null));for(const q of ordem.slice(1))if(vivo(e,p,q)){const s=area(e,p,x,q,bruto*SALTO,a.res);out.push(s.texto,...acertoGeral(e,p,x,q,s.dano,s.falhou));}}}
  else{const de=e.positions[x.fonte],s=Math.sign(e.positions[t]-de)||1,lista=a.tipo==='area'?perto(e,p,x,t,3,varios):[t,...inimigos(e,p,x.fonte).filter(q=>q!==t&&(Math.sign(e.positions[q]-de)||1)===s&&Math.abs(e.positions[q]-de)<=x.k.alcance)].slice(0,varios);for(const q of lista){const r=area(e,p,x,q,bruto,a.res);/* em área, só o alvo principal cai */out.push(r.texto,...acertoGeral(e,p,x,q,r.dano,r.falhou&&(q===t||a.cond!=='caido')));}}
  out.push(eu());return out;}
 const EFEITO={
  Fogo(e,p,x,t){const out=[],b=e.kit.brasas[t];for(const q of perto(e,p,x,t,x.k.raio,x.sup?8:x.k.alvos[x.t]))out.push(area(e,p,x,q,x.f.valor*x.k.poder[x.t]*x.m,'D').texto);if(b){delete e.kit.brasas[t];const d=fere(e,p,x.fonte,t,b.valor*b.turnos*x.k.consumo,'magic');if(d)out.push(`As brasas explodem: mais ${d} de dano.`);}return out;},
  Sombras(e,p,x,t){const de=e.positions[x.fonte],alvo=e.positions[t],lado=alvo===de?1:Math.sign(alvo-de),max=x.k.passo[x.t]+(x.sup?6:0),dest=[alvo+lado,alvo-lado,alvo+2*lado,alvo-2*lado].filter(d=>Math.abs(d)<=30&&Math.abs(d-de)<=max).sort((a,b)=>Math.abs(b-de)-Math.abs(a-de))[0],out=[];
   if(dest!==undefined&&dest!==de){R.battleConditions.movement(e,p,x.fonte,dest);R.tactics.movementGate(e,x.fonte);e.positions[x.fonte]=dest;R.conditions.onMove(e,x.fonte);R.battleConditions.moved(e,p,x.fonte);out.push(`${x.c.name} atravessa a sombra até ${dest} m.`);}
   else if(x.f.kind==='physical'&&Math.abs(alvo-de)>2)fail('Alvo longe demais para o passo sombrio.');out.push(golpe(e,p,x,t,x.f.valor*x.k.poder[x.t]*x.m).texto);return out;},
  Papel(e,p,x,t){const v=x.k;if(x.modo==='escudo'){const u=t.slice(2);if(e.wards?.[u])fail('O alvo já possui proteção; não acumula.');const n=Math.floor(R.battleConditions.maxHp(p[u])*v.escudo[x.t]*x.m);(e.wards ||= {})[u]={amount:n,source:x.fonte.slice(2),family:true};return [`${p[u].name} recebe escudo de origami: ${n} contra o próximo golpe, até o próprio turno.`];}
   if(x.modo==='lanca')return [golpe(e,p,x,t,x.f.valor*v.poder[x.t]*x.m).texto];const r=area(e,p,x,t,x.f.valor*v.laco[x.t]*x.m,'D');return [r.texto,r.falhou?prende(e,p,x,t,'contido','D'):''];},
  Neve(e,p,x,t){const out=[];for(const q of perto(e,p,x,t,x.k.raio,x.sup?8:x.k.alvos[x.t])){const r=area(e,p,x,q,x.f.valor*x.k.poder[x.t]*x.m,'F');out.push(r.texto);if(r.falhou&&vivo(e,p,q)){const d=R.conditions.unique.shift(e,q,x.fonte,x.k.empurrao,1);if(d)out.push(entity(e,p,q).name+' é empurrado até '+e.positions[q]+' m.');out.push(prende(e,p,x,q,'caido','D'));}}return out;},
  Raio(e,p,x,t){const ordem=perto(e,p,x,t,x.k.distancia,x.sup?8:2),forca=x.f.valor*x.k.poder[x.t]*x.m,r=golpe(e,p,x,t,forca*(ordem.length<2?1+x.k.retorno:1)),out=[r.texto];if(r.acertou)for(const q of ordem.slice(1))if(vivo(e,p,q))out.push('A descarga salta. '+area(e,p,x,q,forca*x.k.salto[x.t],'D').texto);return out;},
  Cabelos(e,p,x,t){const out=[];for(const q of x.sup?perto(e,p,x,t,6,3):[t]){const r=area(e,p,x,q,x.f.valor*x.k.poder[x.t]*x.m,'F');out.push(r.texto);if(r.falhou&&vivo(e,p,q)){const d=Math.abs(e.positions[q]-e.positions[x.fonte]);if(d>1)R.conditions.unique.shift(e,q,x.fonte,Math.min(x.k.puxao[x.t],d-1),-1);out.push(entity(e,p,q).name+' é puxado até '+e.positions[q]+' m.');if(Math.abs(e.positions[q]-e.positions[x.fonte])<=4)out.push(prende(e,p,x,q,'agarrado','F'));}}return out;},
  Luz(e,p,x,t){const de=e.positions[x.fonte],s=Math.sign(e.positions[t]-de)||1,linha=[t,...inimigos(e,p,x.fonte).filter(q=>q!==t&&(Math.sign(e.positions[q]-de)||1)===s&&Math.abs(e.positions[q]-de)<=x.k.alcance)].slice(0,x.sup?8:x.k.alvos[x.t]);return linha.map(q=>{R.battleConditions.remove(e,q,'invisivel');return area(e,p,x,q,x.f.valor*x.k.poder[x.t]*x.m,'D').texto;});}
 };
 // Opções prontas para o menu.
 function opcoes(e,p,u){const c=p[u],k=dono(e,'p:'+u,c);if(!k)return [];const f='p:'+u,arg=t=>t.startsWith('p:')?'1':t.slice(2),alvos=inimigos(e,p,f).filter(t=>Math.abs(e.positions[t]-e.positions[f])<=k.alcance).map(t=>({arg:arg(t),nome:entity(e,p,t).name})),fam=(e.arena_version===1?[u]:e.members.filter(v=>R.active(e,p,v))).map(v=>({arg:v===u?'eu':'a'+(e.members.indexOf(v)+1),nome:p[v].name})),
  montar=pre=>k===KIT.Papel?[...alvos.map(a=>({comando:`/afinidade usar ${pre}lanca ${a.arg}`,nome:'Lança → '+a.nome})),...fam.map(a=>({comando:`/afinidade usar ${pre}escudo ${a.arg}`,nome:'Escudo → '+a.nome})),...alvos.map(a=>({comando:`/afinidade usar ${pre}laco ${a.arg}`,nome:'Laço → '+a.nome}))]:k.alvo==='ally'?(k.a.todos?[{arg:'eu',nome:'todos os aliados'}]:fam).map(a=>({comando:`/afinidade usar ${pre}${a.arg}`,nome:k.ativa+' → '+a.nome})):alvos.map(a=>({comando:`/afinidade usar ${pre}${a.arg}`,nome:k.ativa+' → '+a.nome}));
  return [...(pronta(e,u)?montar('').map(o=>({...o,custo:CUSTO[estagio(c,f)]})):[]),...(estagio(c,f)>2&&!e.kit?.suprema[u]?montar('90 ').map(o=>({...o,nome:'Suprema: '+o.nome,custo:CUSTO_SUPREMA})):[])].filter(()=>k.a?.livre||!e.turn_action).map(o=>k.a?.livre?{...o,livre:true}:o);}
 const pronta=(e,u)=>(e.kit?.pronto[u]||0)<=e.round;
 function info(c,e,u){const k=kit(c),t=estagio(c,'p:'+u),exemplo=k.alvo==='origami'?'lanca 1':k.alvo==='ally'?'eu':'1',prox=NIVEIS[t+1];return `*${c.element} — afinidade (estágio ${t+1} de 4)*\n*Passiva — ${k.passiva}:* sempre ligada, sem comando nem mana.\n${k.sobre(k,t)}\n*Ativa — ${k.ativa}:* ${CUSTO[t]} mana, ${k.a?.livre?'sem gastar a ação principal':'ação principal'}, alcance ${k.alcance} m, recarga de ${RECARGA} rodadas.\n${k.uso(k,t)}\nUse /afinidade usar ${k.alvo==='origami'?'lanca 1, escudo eu ou laco 1':exemplo}.`+(t>2?`\n*Suprema:* /afinidade usar 90 ${exemplo} — ${CUSTO_SUPREMA} mana, força ×${SUPREMA} e mais alvos, uma vez por expedição.`:'')+(ativo(e)&&e.arena_version===1&&k.alvo!=='ally'?'\nNo duelo, a ativa é um ataque de '+pct(k.geral?k.a.duelo??(k.a.tipo==='golpe'?Math.min(1.15,Math.max(.95,forte(k.a,t))):1):DUELO[c.element])+' que o oponente pode esquivar ou barrar.':'')+(prox?`\nMelhora no NV${prox}.`:'')+(ativo(e)&&e.members?.includes(u)&&!e.outcome?`\n${estado(e,u)}`:'');}
 // Os quatro estágios de um atributo, para /magia Nome e para o Livro.
 function catalogo(nome){const k=kit({element:nome});if(!k)return '';return `*${nome} — afinidade*\n*Passiva — ${k.passiva}:* sempre ligada, sem comando nem mana.\n${porNivel(t=>k.sobre(k,t))}\n*Ativa — ${k.ativa}:* ${k.a?.livre?'não gasta a ação principal':'ação principal'}, alcance ${k.alcance} m, recarga de ${RECARGA} rodadas, ${CUSTO.join('/')} mana.\n${porNivel(t=>k.uso(k,t))}\nValores com barra: NV1/30/60/90. Consulte a sua em /afinidade.`;}
 // Junta os estágios em uma frase (45/50/55/60%); se a frase muda de forma, lista por nível.
 function porNivel(f){const x=NIVEIS.map((_,t)=>f(t)),p=x.map(l=>l.split(/(\d+(?:,\d+)?)/));if(p.every(l=>l.length===p[0].length&&l.every((y,i)=>i%2||y===p[0][i])))return p[0].map((y,i)=>p.every(l=>l[i]===y)?y:p.map(l=>l[i]).join('/')).join('');
  const linhas=[];x.forEach((y,t)=>{if(linhas.at(-1)?.y!==y)linhas.push({n:NIVEIS[t],y});});return linhas.map(l=>`• NV${l.n}: ${l.y}`).join('\n');}
 const estado=(e,u)=>pronta(e,u)?'Afinidade: pronta.':`Afinidade: volta na rodada ${e.kit.pronto[u]}.`;
 // null = segue para as manifestações anteriores.
 function command(s,u,g,text,cfg){const palavras=text.trim().split(/\s+/),c=s.chars[u],k=kit(c);if(!k)return null;const e=R.families.individual.selected(s,g,cfg),luta=e&&!e.outcome&&e.members?.includes(u);if(luta?!ativo(e):!on)return null;estado0=s;if(estagio(c,'p:'+u)<0)return null;
  if(!['SHEETS','GRIMOIRE','ADVENTURE','DUNGEON','ARENA'].some(x=>cfg[x+'_GROUP_JID']&&cfg[x+'_GROUP_JID']===g))fail('Use os canais do projeto.');if(palavras.length===1)return info(c,e,u);const verbo=palavras[1].toLowerCase();if(['areas','romper'].includes(verbo))return null;if(verbo!=='usar')fail('Sua afinidade tem efeito imediato. Use /afinidade para ver os comandos.');
  if(cfg.RULESET_APPROVED!=='true')fail('Regras aguardam aprovação.');if(!luta||e.phase!=='combat')fail('Use durante um combate ativo do qual participa.');if(e.arena_version===1&&cfg.ARENA_ENABLED!=='true')fail('Arena desativada.');
  const p=Object.fromEntries(e.members.map(id=>[id,s.chars[id]])),fonte='p:'+u,resto=palavras.slice(2).map(x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase());R.own(e,p,u);
  // Com um só número, ele é o alvo; "90" só é a suprema quando vem algo depois.
  const sup=resto.length>1&&resto[0]==='90';if(sup)resto.shift();const modo=k===KIT.Papel?resto.shift():null;if(k===KIT.Papel&&!['lanca','escudo','laco'].includes(modo))fail('Use /afinidade usar lanca 1, escudo eu ou laco 1.');if(resto.length!==1)fail('Informe um alvo, como em /afinidade usar '+(modo?modo+' ':'')+(modo==='escudo'||k.alvo==='ally'?'eu':'1')+'.');
  const livre=!!k.a?.livre;if(e.turn_action&&!livre)fail('Ação principal já utilizada.');if(sup&&estagio(c,fonte)<3)fail('A forma suprema exige NV90.');if(sup&&dado(e).suprema[u])fail('Forma suprema já usada nesta expedição.');if(!sup&&!pronta(e,u))fail(`Afinidade em recarga; volta na rodada ${e.kit.pronto[u]}.`);
  const apoio=modo==='escudo'||k.alvo==='ally',t=estagio(c,fonte),custo=sup?CUSTO_SUPREMA:CUSTO[t],arg=resto[0];if(c.mana<=custo)fail(`Exige ${custo} mana e pelo menos 1 restante.`);let alvo;
  if(apoio){const v=arg==='eu'?u:/^a[1-9]\d?$/.test(arg)?e.members[Number(arg.slice(1))-1]:null;if(!v||!R.active(e,p,v)||e.arena_version===1&&v!==u)fail('Escolha eu ou um aliado aN em combate.');alvo='p:'+v;}
  else{if(!/^\d+$/.test(arg))fail('Informe o número do inimigo.');alvo=e.arena_version===1?(arg==='1'?'p:'+e.members.find(v=>v!==u):''):'e:'+Number(arg);if(!inimigos(e,p,fonte).includes(alvo))fail('Inimigo inválido.');}
  if(Math.abs(e.positions[alvo]-e.positions[fonte])>k.alcance)fail(`Alvo fora do alcance de ${k.alcance} m.`);R.nature.bind(e,p);if(!apoio&&R.nature.obstacle(e,fonte,alvo))fail('Uma estrutura bloqueia o caminho; rompa-a antes.');R.battleConditions.attackGate(e,p,fonte,apoio?null:alvo,{voice:R.battleConditions.vocal(e,c)});
  dado(e);const x={fonte,c,k,t,sup,modo,custo,m:sup?SUPREMA:1,s,f:forca(c)};c.mana-=custo;let linhas;const lacre=R.conditions.unique.remove(e,fonte,q=>q.op==='seal');
  try{linhas=lacre?['O lacre consumiu esta ativação.']:k.geral?efeitoGeral(e,p,x,alvo):e.arena_version===1&&modo!=='escudo'&&c.element!=='Sombras'?[duelar(e,x,alvo)]:EFEITO[c.element](e,p,x,alvo);}catch(erro){c.mana+=custo;throw erro;}
  if(sup)e.kit.suprema[u]=true;else e.kit.pronto[u]=e.round+RECARGA;if(!livre)e.turn_action=true;e.actions[u]={action:'afinidade',element:c.element,target:arg};(e.magic_family_log ||= []).push({actor:u,round:e.round,element:c.element,kit:1,suprema:sup,target:arg,cost:custo,sealed:!!lacre});
  const fim=R.nature.settle(s,u,g,cfg);return `${c.name} — ${sup?'Suprema: ':''}${k.ativa}: ${custo} mana, ${livre?'sem gastar a ação principal':'ação principal'}.\n${linhas.filter(Boolean).join('\n')}${fim}`+(e.outcome?'':e.pending?'\n'+p[e.pending.target].name+': responda com /reagir ou /menu.':'\nUse /fim ou /menu.');
 }
 return {get on(){return on;},prepare(cfg,estado){on=cfg?.AFFINITY_KIT_ENABLED==='true';estado0=estado||null;},restore(v){on=v;estado0=null;},KIT,CUSTO,CUSTO_SUPREMA,RECARGA,SUPREMA,DUELO,ativo,kit,estagio,comeca,iniciativa,modificadores,soma,depois,recebe,avisos,turno,sala,vantagem,resiste,passo,GERAL,dono,opcoes,info,catalogo,porNivel,estado,command};
}
if(typeof module!=='undefined')module.exports={createAffinityKit};
