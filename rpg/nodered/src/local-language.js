/* Barreira conservadora para a saída pública. Não analisa chaves JSON ou notas privadas. */
function localPortugueseAllowed(value,context={}){
 if(typeof value!=='string'||!value.trim()||value.length>15000)return false;
 if((value.match(/\p{L}/gu)||[]).some(c=>!/\p{Script=Latin}/u.test(c)))return false;
 let text=value.normalize('NFC').toLowerCase();
 const names=[...(context.party||[]).map(p=>p.name),...(context.creatures||[]).map(n=>n.name),'Black Clover','DeepSeek','Ollama','Gemini','Groq','Mistral'];
 for(const n of names.filter(x=>typeof x==='string'&&x.length>1))text=text.split(n.toLowerCase()).join(' ');
 text=text.replace(/https?:\/\/\S+/g,' ').replace(/\/[a-z][a-z-]*/g,' ');
 const words=text.match(/[a-záàâãéêíóôõúüç]+(?:'[a-z]+)?/g)||[];
 const foreign=new Set(['the','and','with','your','my','are','this','that','will','not','have','you','from','but','his','her','was','were','they','their','our','its',"it's",'does','these','those','which','would','should','could','please','hello','thanks','thank','answers','answer','reply','replies','respond','ready','sure','however','therefore','because','there','then','while','when','where','what','who','why','how','must','only','always','never','into','through','without','about','against','enemy','enemies','damage','spell','spells','healing','restored','attack','attacks','player','players','yourself','himself','herself','something','anything','everything','nothing','english','chinese','bonjour','merci','gracias','usted','ustedes','pero']);
 if(words.some(w=>foreign.has(w)))return false;
 const portuguese=new Set(['a','o','as','os','um','uma','uns','umas','de','da','do','das','dos','em','no','na','nos','nas','ao','aos','à','às','e','é','são','foi','está','estão','ser','estar','se','seu','sua','seus','suas','você','vocês','ele','ela','eles','elas','que','com','sem','para','por','pelo','pela','não','sim','mas','ou','eu','meu','minha','meus','minhas','pode','podem','deve','apenas','somente','ainda','agora','quando','enquanto','então','também','até','sobre','entre','vamos','vou','há','já','isso','esta','este','essa','esse','aqui','ali','assim','tudo','nada','português','pronto','pronta','olá','teste','observa','aguarda','avança','recua','ataca','erra','acerta','permanece','resposta','confirmado','concluído','disponível','modelo','bloqueado','bloqueada','descarregado','descarregada','aquecido','operação','anterior','ocultada']);
 return words.some(w=>portuguese.has(w));
}
function localControlView(control){if(!control)return control;const view={...control};if(view.last_response&&!localPortugueseAllowed(view.last_response))view.last_response='Resposta anterior ocultada por não atender à verificação de português. Faça um novo teste privado.';return view;}
if(typeof module!=='undefined')module.exports={localPortugueseAllowed,localControlView};
