/* Acrescenta despertares e expedições a resultados.json e ao README. Uso: node relatorio-extra.js teste.json atual.json */
const fs=require('node:fs'),path=require('node:path'),aqui=x=>path.join(__dirname,x),ler=x=>JSON.parse(fs.readFileSync(x));
const [,,t,a]=process.argv,teste=ler(t),atual=ler(a),total=ler(aqui('resultados.json'));
for(const h of Object.keys(teste.hashes))if(teste.hashes[h]!==atual.hashes[h]||teste.hashes[h]!==total.hashes[h])throw Error('Motor diferente entre medições: '+h);
if(teste.amostras!==atual.amostras)throw Error('Amostras diferentes');
const velho=new Map(atual.linhas.map(l=>[l.nome,l.atual])),linhas=teste.linhas.map(l=>({...l,atual:velho.get(l.nome)}));if(linhas.some(l=>!l.atual))throw Error('Falta medição atual');
total.linhas=total.linhas.filter(l=>!['despertar','expedicao'].includes(l.grupo)).concat(linhas);total.amostras_extra=teste.amostras;total.perfis_extra=teste.perfis;fs.writeFileSync(aqui('resultados.json'),JSON.stringify(total,null,1)+'\n');
const par=(l,k)=>`${l.atual[k]} → ${l.teste[k]}`,de=g=>linhas.filter(l=>l.grupo===g),m=(ls,v)=>(ls.reduce((s,l)=>s+l[v].vitoria,0)/ls.length).toFixed(1).replace('.',',')+'%';
const D=de('despertar'),E=de('expedicao'),nv=l=>l.niveis[0],faixa=(ls,v)=>`${Math.min(...ls.map(l=>l[v].vitoria))}–${Math.max(...ls.map(l=>l[v].vitoria))}%`;
const grupos=[...[30,60,90].flatMap(e=>[...new Set(D.filter(l=>l.despertar===e).map(nv))].map(n=>[`Despertar ${e} no NV${n}`,D.filter(l=>l.despertar===e&&nv(l)===n)])),...['Q27','Q28','Q29','Q30','Q31'].map(q=>[q,E.filter(l=>l.expedicao===q)])];
const blocos={extra:'| Conteúdo | Vitórias atual | Vitórias teste | Faixa atual | Faixa teste |\n|---|---|---|---|---|\n'+grupos.map(([n,ls])=>`| ${n} | ${m(ls,'atual')} | ${m(ls,'teste')} | ${faixa(ls,'atual')} | ${faixa(ls,'teste')} |`).join('\n'),
 despertar:'| Cenário | Vitórias atual → teste | Rodadas | Acerto do jogador | Acerto do inimigo |\n|---|---|---|---|---|\n'+D.map(l=>`| ${l.nome} | ${par(l,'vitoria')} | ${par(l,'rodadas')} | ${par(l,'acerto_jogador')} | ${par(l,'acerto_inimigo')} |`).join('\n'),
 expedicao:'| Cenário | Vitórias atual → teste | Quedas atual → teste | Rodadas | Acerto do jogador | Acerto do inimigo |\n|---|---|---|---|---|---|\n'+E.map(l=>`| ${l.nome} | ${par(l,'vitoria')} | ${par(l,'quedas')} | ${par(l,'rodadas')} | ${par(l,'acerto_jogador')} | ${par(l,'acerto_inimigo')} |`).join('\n')};
let r=fs.readFileSync(aqui('README.md'),'utf8');for(const [k,v]of Object.entries(blocos)){const re=new RegExp(`(<!-- ${k} -->)[\\s\\S]*?(<!-- /${k} -->)`);if(!re.test(r))throw Error('Falta o bloco '+k);r=r.replace(re,(_,x,y)=>x+'\n'+v+'\n'+y);}
fs.writeFileSync(aqui('README.md'),r);console.log(Object.values(blocos).join('\n\n'));
console.log('\nFalhas/presos:',linhas.filter(l=>l.teste.falhas||l.teste.presos||l.atual.falhas||l.atual.presos).map(l=>l.nome+' '+[l.atual.falhas,l.atual.presos,l.teste.falhas,l.teste.presos]).join('; ')||'nenhum');
