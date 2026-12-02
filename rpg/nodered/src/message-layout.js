/* Apresentação de saída: não resume fatos, não corta comandos e não modifica a fila. */
function formatRpgMessage(job){
 const paragraphs=value=>{
  let fenced=false;
  return String(value||'').replace(/\r\n/g,'\n').split('\n').map(line=>{
   if(/^\s*```/.test(line)){fenced=!fenced;return line;}
   // Exemplos de comandos, URLs, tabelas e listas mantêm a sintaxe original.
   if(fenced||line.length<220||/\/|\||^\s*(?:[-•*]|\d+[.)])/.test(line))return line;
   const sentences=Array.from(new Intl.Segmenter('pt-BR',{granularity:'sentence'}).segment(line),x=>x.segment);
   const blocks=[];let block='';
   for(const sentence of sentences){if(block.length>=160){blocks.push(block.trimEnd());block='';}block+=sentence;}
   if(block)blocks.push(block.trimEnd());return blocks.join('\n\n');
  }).join('\n');
 };
 const body=paragraphs(job.body),narration=paragraphs(job.narration);
 return narration?'*Cena*\n'+narration+'\n\n*Registro do RPG*\n'+body:body;
}
if(typeof module!=='undefined')module.exports={formatRpgMessage};
