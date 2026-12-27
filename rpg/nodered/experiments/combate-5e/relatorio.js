/* Junta as medições em resultados.json e atualiza as tabelas do README. Uso: node relatorio.js gerais.json novos.json atual-gerais.json atual-novos.json */
const fs=require('node:fs'),path=require('node:path'),aqui=x=>path.join(__dirname,x),ler=x=>JSON.parse(fs.readFileSync(x));
const [,,g,n,ag,an]=process.argv,antigo=ler(ag),antigoNovos=ler(an),gerais=ler(g),novos=ler(n);
for(const h of Object.keys(gerais.hashes))if(new Set([antigo,antigoNovos,gerais,novos].map(x=>x.hashes[h])).size>1)throw Error('O motor atual mudou desde a medição anterior: '+h);
if(gerais.perfis!==novos.perfis)throw Error('As medições usaram perfis diferentes');
// O motor atual não mudou: a coluna "atual" vem das medições já feitas dele, com a mesma quantidade de amostras.
const chave=l=>l.nome+'|'+l.dificuldade,velho=new Map([...antigo.linhas,...antigoNovos.linhas].map(l=>[chave(l),l.atual]));
const linhas=[...gerais.linhas,...novos.linhas].map(l=>({...l,atual:velho.get(chave(l))}));if(linhas.some(l=>!l.atual))throw Error('Cenário sem medição atual');
fs.writeFileSync(aqui('resultados.json'),JSON.stringify({amostras_gerais:gerais.amostras,amostras_novos:novos.amostras,hashes:gerais.hashes,perfis:gerais.perfis,linhas},null,1)+'\n');
const par=(l,k)=>`${l.atual[k]} → ${l.teste[k]}`,media=(ls,v,k)=>(ls.reduce((s,l)=>s+l[v][k],0)/ls.length).toFixed(1).replace('.',',')+'%';
const K=Object.keys(linhas[0].teste),acharK=re=>K.find(k=>re.test(k)),AJ=acharK(/acerto.*jog|^aj/i)||'acerto_jogador',AI=acharK(/acerto.*ini|^an/i)||'acerto_inimigo',Q=acharK(/queda/i),R=acharK(/rodada/i);
const de=gr=>linhas.filter(l=>gr.includes(l.grupo));
const tabela=ls=>'| Cenário | Modo | Vitórias atual → teste | Quedas atual → teste | Rodadas | Acerto do jogador | Acerto do inimigo |\n|---|---|---|---|---|---|---|\n'+ls.map(l=>`| ${l.nome} | ${l.dificuldade} | ${par(l,'vitoria')} | ${par(l,Q)} | ${par(l,R)} | ${par(l,AJ)} | ${par(l,AI)} |`).join('\n');
const arena='| Duelo (A × B) | A vence, atual → teste | Rodadas | Acerto de A | Acerto de B | Quem começa vence |\n|---|---|---|---|---|---|\n'+de(['arena']).map(l=>`| ${l.nome} | ${par(l,'vitoria')} | ${par(l,R)} | ${par(l,AJ)} | ${par(l,AI)} | ${par(l,'primeiro')} |`).join('\n');
const linhaMedia=(nome,ls)=>`| ${nome} | ${media(ls,'atual','vitoria')} | ${media(ls,'teste','vitoria')} | ${media(ls,'atual',Q)} | ${media(ls,'teste',Q)} |`;
const G=de(['geral']),M=de(['masmorra']),blocos={
 resumo:'| Conteúdo | Vitórias atual | Vitórias teste | Quedas atual | Quedas teste |\n|---|---|---|---|---|\n'+[['Aventura normal',G.filter(l=>l.dificuldade==='normal')],['Aventura difícil',G.filter(l=>l.dificuldade==='dificil')],...[1,2,3].map(t=>['Portal '+t,M.filter(l=>l.masmorra===t||l.nome.startsWith('Portal '+t))]),['Demoníaca',de(['demoniaca'])]].map(x=>linhaMedia(...x)).join('\n'),
 geral:tabela(G),masmorra:tabela(de(['masmorra','demoniaca'])),arena,atributo:tabela(de(['atributo'])),outros:tabela(de(['equipamento','desigual']))};
let t=fs.readFileSync(aqui('README.md'),'utf8');for(const [k,v]of Object.entries(blocos)){const re=new RegExp(`(<!-- ${k} -->)[\\s\\S]*?(<!-- /${k} -->)`);if(!re.test(t))throw Error('Falta o bloco '+k);t=t.replace(re,(_,a,b)=>a+'\n'+v+'\n'+b);}
fs.writeFileSync(aqui('README.md'),t);console.log(blocos.resumo+'\n\n'+blocos.masmorra+'\n\n'+blocos.arena);
const pior=linhas.filter(l=>l.teste.falhas||l.teste.presos||l.atual.falhas||l.atual.presos).map(l=>`${l.nome}: falhas ${l.atual.falhas||0}/${l.teste.falhas||0} presos ${l.atual.presos||0}/${l.teste.presos||0}`);console.log('\nFalhas e presos (atual/teste): '+(pior.join('; ')||'nenhum'));
