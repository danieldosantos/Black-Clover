/* Metadados operacionais: sem corpo de mensagem, nome, remetente ou credenciais. */
function pipelineMark(msg,flow,stage,status,detail=''){
 const r=msg.rpg,d=msg.rpgDelivery,j=d?.job;if(r?.system||!r&&!j)return null;
 const id=r?.id||j?.event_id||'outbox:'+j.id;if(!id)return null;
 const at=Date.now(),record={id,group:r?.jid||j?.jid||'',job_id:j?.id||null,stage,status,at,detail:['http_error','transport_error','rules_error','database_error','conflict','no_reply','factual','cached','retry','accepted_by_evolution'].includes(detail)?detail:''};
 const rows=flow.get('rpgPipelineRecent')||[],row=rows.find(x=>x.id===id)||{id,group:record.group,job_id:record.job_id,stages:{}};
 const previous=row.stages[stage];if(previous&&['concluido','dispensado'].includes(previous.status))return null;
 row.job_id=record.job_id||row.job_id;row.stages[stage]={status,first_at:previous?.first_at||at,at,detail:record.detail};row.updated_at=at;
 const next=[row,...rows.filter(x=>x.id!==id)].sort((a,b)=>b.updated_at-a.updated_at).slice(0,100);flow.set('rpgPipelineRecent',next);flow.set('rpgPipelineLastObservation',at);
 return {query:'SELECT rpg_pipeline_mark($1::jsonb)',params:[JSON.stringify(record)],pipelineMetric:true};
}
function pipelineRestore(flow,rows){const merged=new Map((flow.get('rpgPipelineRecent')||[]).map(r=>[r.id,r]));for(const stored of rows){const old=merged.get(stored.id);if(!old){merged.set(stored.id,stored);continue;}for(const [k,v]of Object.entries(stored.stages||{}))if(!old.stages[k]||old.stages[k].at<v.at)old.stages[k]=v;old.updated_at=Math.max(old.updated_at,stored.updated_at);old.job_id ||= stored.job_id;}flow.set('rpgPipelineRecent',[...merged.values()].sort((a,b)=>b.updated_at-a.updated_at).slice(0,100));flow.set('rpgPipelinePersistence',{status:'available',at:Date.now()});}
if(typeof module!=='undefined')module.exports={pipelineMark,pipelineRestore};
