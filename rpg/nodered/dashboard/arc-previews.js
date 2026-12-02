/* Rascunhos exclusivamente administrativos. Função pura: não cria missão, fila ou recompensa. */
function buildArcPreviews(rows,now=new Date()){
 const text=(v,max=900)=>String(v??'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max);
 const time=v=>{if(v==null||v==='')return null;const n=new Date(v).getTime();return Number.isFinite(n)?n:null;};
 const mechanical=e=>e.kind==='mechanical',scene=e=>e.kind==='player_intent';
 const action=e=>text(e.input,450).toLowerCase().split(/\s+/),category=e=>{
  if(!mechanical(e))return null;const a=action(e);
  if(['/resgatar','/escoltar','/evacuar','/socorrer'].includes(a[0]))return 'escort';
  if(a[0]==='/proteger'||a[0]==='/reagir'&&a[1]==='barreira'||a[0]==='/acao'&&a[1]==='defender')return 'protection';
  if(['/investigar','/explorar','/conversar','/escolher','/negociar'].includes(a[0]))return 'investigation';
  return null;
 };
 const dossierOf=typeof arcDossier==='function'?arcDossier:require('./arc-dossier').arcDossier;
 const basisOf=typeof arcBasis==='function'?arcBasis:require('./arc-dossier').arcBasis;
 const validate=typeof validateArcAnalysis==='function'?validateArcAnalysis:require('./arc-dossier').validateArcAnalysis;
 const result=[];
 for(const row of rows||[]){
  const uid=text(row.uid,120),name=text(row.name,80)||'Personagem',stages=row.awakenings?.stages||{};
  const level=[30,60,90].find(l=>stages[l]?.status!=='rewarded')||null;
  const eligible=new Map((row.eligible_evidence||[]).filter(e=>e.id&&e.session&&(!e.actor||e.actor===uid)&&[mechanical(e),scene(e)].some(Boolean)).map(e=>[String(e.id),e]));
  const combined=new Map();
  for(const e of [...(row.recent_evidence||[]),...eligible.values()]){
   if(!e.id||!e.session||!mechanical(e)&&!scene(e)||e.actor&&e.actor!==uid)continue;
   combined.set(String(e.id),{id:text(e.id,200),session:text(e.session,200),kind:e.kind,input:text(e.input,450),text:text(e.text,700),at:e.at||null,eligible:eligible.has(String(e.id))});
  }
  const evidence=[...combined.values()].sort((a,b)=>(time(b.at)||0)-(time(a.at)||0)||a.id.localeCompare(b.id)).slice(0,90);
  const official=[...eligible.values()],sessions=new Set(official.map(e=>e.session)).size,actions=official.filter(mechanical).length,scenes=official.filter(scene).length;
  const cutoff=level&&level>30?time(stages[level-30]?.rewarded_at):null;
  const needs=[];
  if(level&&Number(row.level)<level)needs.push('Alcançar o nível '+level+'.');
  if(level&&sessions<3)needs.push('Concluir '+(3-sessions)+' atividade(s) distinta(s) com participação elegível.');
  if(level&&actions<2)needs.push('Registrar '+(2-actions)+' ação(ões) mecânica(s) em atividades elegíveis.');
  if(level&&scenes<1)needs.push('Registrar uma encenação em atividade elegível.');
  if(level&&level>30&&(cutoff===null||!official.some(e=>time(e.at)!==null&&time(e.at)>cutoff)))needs.push('Ter uma nova experiência elegível após a recompensa da etapa anterior.');
  const dead=row.medical_status==='dead';if(dead)needs.push('Personagem falecido: não pode iniciar um despertar.');
  const counts={protection:0,investigation:0,escort:0};for(const e of evidence){const c=category(e);if(c)counts[c]++;}
  const dominant=Object.keys(counts).sort((a,b)=>counts[b]-counts[a]||a.localeCompare(b))[0],pattern=counts[dominant]>0?dominant:null;
  let preview=null,status=!level?'completed':dead?'archived':evidence.length?'draft':'awaiting_history';
  if(level&&!dead&&evidence.length){
   const kind=pattern||'investigation',selected=[];
   const add=e=>{if(e&&selected.length<6&&!selected.some(x=>x.id===e.id))selected.push(e);};
   const preferred=[...evidence].sort((a,b)=>Number(b.eligible)-Number(a.eligible));
   add(preferred.find(mechanical));add(preferred.find(scene));
   for(const e of preferred)if(!selected.some(x=>x.session===e.session))add(e);
   for(const e of preferred)if(category(e)===kind)add(e);
   for(const e of preferred)add(e);
   const ideas={
    protection:{title:'A linha que '+name+' escolhe sustentar',premise:'Proposta futura: uma missão de proteção coloca '+name+' diante de prioridades concorrentes. Sustentar um objetivo exige decidir quando avançar e quando preservar a segurança de quem depende do grupo.',hypothesis:'O histórico registra '+counts.protection+' ação(ões) de defesa, proteção ou barreira. Isso sugere explorar o tema da responsabilidade; não determina a personalidade nem comprova sucesso nessas ações.'},
    escort:{title:'Entre o resgate e o dever',premise:'Proposta futura: '+name+' precisa conduzir um resgate ou uma escolta enquanto o caminho e as prioridades mudam. A tensão é decidir quem auxiliar primeiro sem abandonar o objetivo da missão.',hypothesis:'O histórico registra '+counts.escort+' ação(ões) de resgate, escolta, evacuação ou socorro. A prévia propõe testar prioridades e compromisso; não atribui uma motivação definitiva ao personagem.'},
    investigation:{title:'As pistas que ainda faltam',premise:'Proposta futura: '+name+' recebe uma investigação em que uma conclusão precipitada pode comprometer o objetivo. O arco convida o jogador a confrontar suas decisões e sua origem com novas evidências.',hypothesis:pattern?'O histórico registra '+counts.investigation+' ação(ões) de investigação, exploração, conversa ou negociação. Isso oferece um ponto de partida para um desafio de escolhas e descoberta, sem fixar traços de personalidade.':'Ainda não há um padrão mecânico dominante. Esta é uma sugestão inicial de investigação, apoiada na existência dos registros, e deve ser revista conforme novas escolhas sejam registradas.'}
   };
   preview={...ideas[kind],title:text(ideas[kind].title,100),kind,evidence:selected,origin:text(row.history),basis:pattern?'Padrão de ações registradas':'Hipótese inicial, sem padrão dominante',partial:sessions<3||actions<2||scenes<1};
  }
  const dossier=dossierOf(row),saved=row.saved_analysis;
  if(preview){
   preview.analysis=null;preview.analysis_stale=false;
   if(saved?.analysis&&saved?.sources){const checked=validate(saved.analysis,saved.sources);if(checked){preview.analysis=checked;preview.analysis_stale=saved.basis!==basisOf(dossier);preview.analysis_at=saved.updated_at;preview.analysis_provider=saved.provider;preview.analysis_sources=saved.sources.sources.filter(s=>checked.evidence_ids.includes(s.id));preview.title=checked.title;preview.premise=checked.premise;preview.kind=checked.kind;preview.hypothesis='Interpretação cruzada com fontes citadas; veja identidade, observações e tensões abaixo.';preview.basis='Análise cruzada de origem, cenas e resultados';}}
   if(!preview.analysis){preview.basis='Leitura provisória; solicite a análise cruzada antes de definir o arco.';if(/proteg|defend|inocent|habitantes|fronteira/i.test(row.history||'')){preview.title='O dever de proteger e o preço das escolhas';preview.kind='protection';preview.premise='Proposta provisória: '+name+' enfrenta uma situação que coloca à prova o ideal de proteção declarado na origem. A investigação do histórico deve mostrar como suas cenas e resultados podem sustentar ou contrariar esse ideal.';preview.hypothesis='A origem declara um compromisso com proteção. Isso ainda precisa ser confrontado com ações, falas e consequências, sem presumir que o ideal já foi cumprido.';}}
  }
  result.push({uid,name,level:Number(row.level)||1,next_stage:level,status,private:true,source:preview?.analysis?'cross_source_analysis_v2':'provisional_reading_v2',dossier,current_stage_status:level?stages[level]?.status||null:null,requirements:needs,eligible_sessions:sessions,mechanical_events:actions,scenes,recorded_sessions:new Set(evidence.map(e=>e.session)).size,recorded_events:evidence.length,latest_event_at:evidence[0]?.at||null,ready_for_official_analysis:!!level&&!needs.length,preview});
 }
 return {private:true,scope:'admin_dashboard_only',generated_at:now.toISOString(),method:'Dossiê e análise cruzada privados; sem liberação de missão ou alteração da ficha.',players:result.sort((a,b)=>Number(!!b.preview)-Number(!!a.preview)||a.name.localeCompare(b.name,'pt-BR'))};
}
if(typeof module!=='undefined')module.exports={buildArcPreviews};
