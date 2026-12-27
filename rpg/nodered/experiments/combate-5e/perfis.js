/* Fichas fixas das criaturas para o teste 5e: dependem de nível, função e classe de ameaça.
 * Nunca consultam atributos, equipamento, defesa ou HP dos jogadores. */
const TABELA=[ // nível, CA, HP, dano por acerto, atributo principal
 [1,11,720,135,1],[5,12,1000,175,1],[15,13,1900,280,1],[20,13,2550,330,2],[25,14,3100,390,2],
 [45,15,4700,500,3],[50,16,5300,550,3],[75,17,7000,680,3],[100,19,8000,700,4]
];
// ca/magica somam à CA; hp/dano multiplicam; stats são atributos secundários máximos; saves = duas resistências treinadas.
const FUNCOES={
 bruiser:{ca:-1,magica:-1,hp:1.15,dano:1.10,stats:{F:3,D:1,V:3,I:0},saves:['F','V']},
 sentinel:{ca:2,magica:0,hp:1.10,dano:.85,stats:{F:3,D:0,V:3,I:1},saves:['V','F']},
 hunter:{ca:0,magica:0,hp:.95,dano:1.05,stats:{F:3,D:2,V:1,I:1},saves:['D','F']},
 skirmisher:{ca:1,magica:0,hp:.85,dano:1,stats:{F:2,D:3,V:1,I:1},saves:['D','I']},
 caster:{ca:-1,magica:1,hp:.85,dano:1.10,stats:{F:0,D:1,V:1,I:3},saves:['I','V']}
};
const EQUIVALENTES={brute:'bruiser',guard:'sentinel',scout:'skirmisher',skeptic:'caster',elite:'sentinel'};
const AMEACA={common:{hp:1,dano:1},elite:{hp:1.25,dano:1.2},boss:{hp:1.5,dano:1.3}};
const DIFICULDADE={normal:{hp:1,dano:1},dificil:{hp:1.3,dano:1.3}};
// Duas resistências por especialização; sem escola, D e V.
const RESISTENCIAS={destruicao:['V','I'],protecao:['F','V'],controle:['D','I'],mobilidade:['D','F'],recuperacao:['I','V']};
// Trajes: a classe é escolha do jogador; a melhoria acompanha o nível. Proteções da loja continuam somando até +2.
// Sem escolha, vale o traje com maior soma de CA para a ficha; empate fica com o mais leve.
const TRAJES={
 leve:{fisica:d=>10+d,magica:i=>10+i,forca:0},
 medio:{fisica:d=>12+Math.min(d,2),magica:i=>10+Math.min(i,4),forca:0},
 pesado:{fisica:()=>14,magica:i=>11+Math.min(i,2),forca:3}
};
const melhoria=nivel=>[25,45,65,85].filter(n=>(nivel||1)>=n).length;
function traje(c,stat){
 const a=x=>stat(c,x)||0,ca=k=>{const t=TRAJES[k];return {tipo:k,fisica:t.fisica(a('D'))+melhoria(c.level),magica:t.magica(a('I'))+melhoria(c.level)};};
 if(TRAJES[c.traje]&&a('F')>=TRAJES[c.traje].forca)return ca(c.traje);
 return Object.keys(TRAJES).filter(k=>a('F')>=TRAJES[k].forca).map(ca).reduce((m,x)=>x.fisica+x.magica>m.fisica+m.magica?x:m);
}
// Masmorra: três salas seguidas pedem criaturas mais leves que as de uma aventura avulsa. Valores por portal.
const MASMORRA={portal:{1:{hp:.85,dano:.7},2:{hp:.75,dano:.56},3:{hp:.8,dano:.64}},chefe_hp:1.5,chefe_dano:1.15};
// Duelo: golpes mais leves para durar mais. O físico perde menos porque enfrenta barreira e não tem técnica de dano própria.
const ARENA={fisico:.9,magico:.7};
const PREPARADO=1.5; // sobre os 150% já anunciados: compensa o turno gasto preparando
const HP_POR_VIGOR=.10; // cada ponto de Vigor soma 10% do HP de nível

function linha(nivel){const t=TABELA;if(nivel<=t[0][0])return t[0];for(let i=1;i<t.length;i++)if(nivel<=t[i][0]){const a=t[i-1],b=t[i],k=(nivel-a[0])/(b[0]-a[0]);return a.map((v,j)=>v+(b[j]-v)*k);}return t.at(-1);}
function ficha(perfil,nivel,ameaca='common',dificuldade='normal'){
 nivel=Math.max(perfil.min_level,Math.min(perfil.max_level,nivel));
 const funcao=FUNCOES[perfil.role]?perfil.role:EQUIVALENTES[perfil.role]||'hunter',f=FUNCOES[funcao],[,ca,hp,dano,principal]=linha(nivel),a=AMEACA[ameaca],d=DIFICULDADE[dificuldade],p=Math.round(principal);
 const stats=Object.fromEntries(Object.entries(f.stats).map(([k,max])=>[k,Math.round(max*p/3)]));
 stats.P=perfil.magical?p:0;stats.M=perfil.magical?p:0;
 if(perfil.attack==='physical')stats.F=p;
 return {version:1,nivel,funcao,ca:Math.round(ca)+f.ca,ca_magica:Math.round(ca)+f.magica,hp:Math.round(hp*f.hp*a.hp*d.hp),dano:Math.round(dano*f.dano*a.dano*d.dano),stats,saves:[...f.saves]};
}
if(typeof module!=='undefined')module.exports={ficha,FUNCOES,EQUIVALENTES,TABELA,RESISTENCIAS,HP_POR_VIGOR,TRAJES,melhoria,traje,MASMORRA,ARENA,PREPARADO};
