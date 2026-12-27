/* Copia o motor para uma pasta temporária com a chave do combate 5e ligada. Não altera src/ nem publica nada. */
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const raiz=path.resolve(__dirname,'../..');
function trocar(texto,[de,para,vezes],arquivo){const n=typeof de==='string'?texto.split(de).length-1:(texto.match(de)||[]).length;if(n!==vezes)throw Error(`${arquivo}: esperava ${vezes} trecho(s), achei ${n}: ${String(de).slice(0,90)}`);return typeof de==='string'?texto.split(de).join(para):texto.replace(de,()=>para);}
// Índice de itens só nas cópias simuladas, nas duas versões: mesma resposta, sem percorrer a loja a cada consulta.
const INDICE=["byId=id=>D.ITEMS.find(i=>i.id===String(id).toUpperCase())","byId=(m=>id=>m.get(String(id).toUpperCase()))(D.ITEMS.reduce((m,i)=>m.has(i.id)?m:m.set(i.id,i),new Map()))",1];
function indexar(dir){const f=path.join(dir,'src/items.js');fs.writeFileSync(f,trocar(fs.readFileSync(f,'utf8'),INDICE,'items.js'));return dir;}
function copiarAtual(){const d=fs.mkdtempSync(path.join(os.tmpdir(),'combate-atual-'));fs.cpSync(path.join(raiz,'src'),path.join(d,'src'),{recursive:true});return indexar(d);}
const CHAVE=['const DEFAULT_ON=false;','const DEFAULT_ON=true;',1];
function montar(destino=fs.mkdtempSync(path.join(os.tmpdir(),'combate-5e-'))){
 fs.cpSync(path.join(raiz,'src'),path.join(destino,'src'),{recursive:true});
 const f=path.join(destino,'src/combat-5e.js');fs.writeFileSync(f,trocar(fs.readFileSync(f,'utf8'),CHAVE,'combat-5e.js'));return destino;
}
module.exports={montar,copiarAtual,indexar,raiz};
if(require.main===module)console.log(montar());
