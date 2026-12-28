/* Combate no estilo D&D 5e, ligado por COMBAT_5E_ENABLED='true' na aba do fluxo; sem a variável, valem as regras anteriores.
 * Reúne números e fórmulas; os demais módulos perguntam aqui qual regra vale. As fichas das criaturas
 * dependem de nível, função e ameaça, nunca dos atributos, equipamento, defesa ou HP dos jogadores. */
function createCombat5e(){
 // Valor usado quando a configuração nem menciona a chave.
 const DEFAULT_ON=false;let on=DEFAULT_ON;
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
 // Dificuldade de quests e masmorras por nível (linhas) e tamanho do grupo (colunas): multiplica HP e dano das fichas.
 // Medido em experiments/desafio para que a chance de vitória fique na meta em qualquer nível, sozinho ou em grupo.
 const DESAFIO={tamanhos:[1,2,4,8],niveis:[1,10,20,35,50,75,84,85,90,100],
  quest_normal:[[0.85,1.17,1.29,1.38],[0.69,0.98,1.05,1.12],[0.57,0.78,0.86,0.99],[0.65,0.72,0.83,1.01],[0.86,0.85,0.97,1.08],[1.06,0.97,1.03,1.11],[1.04,0.92,0.94,1.01],[1.3,1.1,1.14,1.28],[1.29,1.05,1.15,1.12],[1.24,1.14,1.14,1.2]],
  quest_dificil:[[0.93,1.0,1.1,1.18],[0.76,0.87,0.93,0.99],[0.64,0.76,0.79,0.82],[0.7,0.7,0.75,0.8],[0.84,0.81,0.84,0.93],[1.01,0.86,0.87,0.94],[0.94,0.78,0.85,0.93],[1.06,0.95,0.98,1.06],[1.18,0.95,0.95,1.04],[1.17,0.95,0.97,0.98]],
  portal_1:[[0.57,0.56,0.87,1.07],[0.43,0.44,0.72,0.83],[0.36,0.37,0.59,0.73],[0.39,0.39,0.61,0.73],[0.56,0.49,0.68,0.79],[0.65,0.5,0.72,0.81],[0.61,0.55,0.66,0.83],[0.88,0.61,0.8,0.93],[0.83,0.63,0.82,0.9],[0.69,0.56,0.75,0.92]],
  portal_2:[[0.49,0.47,0.67,0.79],[0.41,0.4,0.6,0.72],[0.31,0.32,0.52,0.61],[0.36,0.33,0.52,0.58],[0.52,0.39,0.56,0.62],[0.58,0.44,0.6,0.66],[0.56,0.41,0.58,0.68],[0.69,0.51,0.69,0.76],[0.69,0.53,0.65,0.78],[0.64,0.45,0.64,0.73]],
  portal_3:[[0.58,0.47,0.62,0.71],[0.58,0.47,0.62,0.71],[0.58,0.47,0.62,0.71],[0.58,0.47,0.62,0.71],[0.58,0.47,0.62,0.71],[0.6,0.47,0.63,0.72],[0.6,0.44,0.58,0.7],[0.72,0.55,0.71,0.76],[0.72,0.56,0.67,0.77],[0.69,0.49,0.68,0.76]],
  demoniaca_1:[[0.4,0.72,0.9,1.16],[0.34,0.64,0.75,0.94],[0.36,0.57,0.69,0.81],[0.36,0.58,0.72,0.79],[0.51,0.69,0.8,0.88],[0.6,0.72,0.87,0.91],[0.56,0.7,0.87,0.92],[0.78,0.84,0.99,1.09],[0.79,0.85,0.93,1.21],[0.69,0.84,0.99,1.04]],
  demoniaca_4:[[0.27,0.41,0.58,0.73],[0.23,0.35,0.49,0.59],[0.21,0.31,0.43,0.52],[0.23,0.32,0.48,0.54],[0.29,0.38,0.54,0.64],[0.35,0.42,0.57,0.64],[0.34,0.41,0.55,0.66],[0.42,0.48,0.6,0.69],[0.47,0.53,0.69,0.83],[0.42,0.48,0.66,0.76]],
  expedicao_B58:[[1.0,1.02,1.03,1.07]],
  expedicao_B59:[[0.79,0.9,0.99,1.1]],
  expedicao_B60:[[0.77,0.77,0.84,0.92]],
  expedicao_B61:[[0.8,0.8,0.99,0.99]],
  expedicao_B62:[[1.0,1.0,1.0,1.02]]
 };
 // Sozinho, o desafio acompanha o estilo da ficha: quem defende ou cura derruba inimigos mais devagar. Entra aos poucos do NV20 ao NV50.
 const ESTILO={destruicao:1,controle:.93,mobilidade:.93,recuperacao:.83,protecao:.72};
 // Quests e masmorras: a barreira segura no máximo esta parte do golpe de uma criatura. Sem o teto, qualquer golpe menor que ela sumia.
 const BARREIRA=.6;
 // Força de cada sala da masmorra: entrada, meio e chefe. O reforço das duas primeiras vale até dois jogadores e some a partir de seis,
 // porque em grupo grande elas já reúnem muitos atacantes.
 const SALAS={poucos:{hp:[1,1.2,1.19],dano:[1.3,1.5,.95]},muitos:{hp:[.75,1,1.25],dano:[.8,.9,1]}};
 function salas(chars){const j=Math.max(0,Math.min(1,(chars.length-2)/4)),m=k=>SALAS.poucos[k].map((v,i)=>v+(SALAS.muitos[k][i]-v)*j);return {hp:m('hp'),dano:m('dano')};}
 const entre=(xs,x)=>{if(x<=xs[0])return [0,0,0];for(let i=1;i<xs.length;i++)if(x<=xs[i])return [i-1,i,(x-xs[i-1])/(xs[i]-xs[i-1])];return [xs.length-1,xs.length-1,0];};
 function desafio(tipo,chars){
  if(tipo==='demoniaca_2'||tipo==='demoniaca_3'){const a=desafio('demoniaca_1',chars),b=desafio('demoniaca_4',chars),k=tipo==='demoniaca_2'?.3:.45;return a+(b-a)*k;}
  const t=DESAFIO[tipo],ns=chars.map(c=>c.level||1).sort((a,b)=>a-b),nivel=(ns[ns.length-1>>1]+ns[ns.length>>1])/2;
  const [a,b,k]=entre(DESAFIO.niveis,nivel),[c,d,j]=entre(DESAFIO.tamanhos,chars.length),linha=i=>{const l=t[Math.min(i,t.length-1)];return l[c]+(l[d]-l[c])*j;},estilo=chars.length===1?1+((ESTILO[chars[0].specialization]??1)-1)*Math.max(0,Math.min(1,(nivel-20)/30)):1;return estilo*(linha(a)+(linha(b)-linha(a))*k);
 }
 // Duelo: golpes mais leves para durar mais. O físico perde menos porque enfrenta barreira e não tem técnica de dano própria.
 const ARENA={fisico:.9,magico:.7};
 // Despertar: luta individual em fases seguidas, sempre no nível da etapa (30, 60 ou 90), mesmo para quem chega depois.
 // Multiplicadores por fase; apoio reduz o HP para estilos de pouco dano. Cada derrota ainda alivia 10% do HP, até 40%.
 const DESPERTAR={30:[{hp:.55,dano:.5},{hp:1,dano:.85}],60:[{hp:.55,dano:.5},{hp:.85,dano:.9},{hp:1,dano:1}],90:[{hp:.6,dano:.55},{hp:.9,dano:.95},{hp:1.05,dano:1.15}],apoio:{protecao:.62,recuperacao:.8}};
 // Expedições com líder fixo: Q27 a Q31. Valem para o líder e seus aliados.
 const EXPEDICAO={B58:{hp:1,dano:1},B59:{hp:.85,dano:.82},B60:{hp:1,dano:.95},B61:{hp:.95,dano:.92},B62:{hp:.95,dano:.87}};
 // Lutas individuais não têm aliado para dividir golpes; rituais ainda custam relíquia, por isso pesam menos nos escalões difíceis e nos estilos de apoio.
 const RITUAL={normal:{hp:.9,dano:.8},dificil:{hp:.8,dano:.85},apoio:{protecao:.65,recuperacao:.75}},SOLO={normal:{hp:.85,dano:.75},dificil:{hp:.75,dano:.7}};
 // ameaca: quando a missão só tem criaturas de elite ou chefes, desconta a força extra da ficha delas para manter a meta.
 function ajuste(ctx,chars,dificuldade,ameaca='common'){
  const x=EXPEDICAO[ctx.refinement_encounter?.leader];if(x){const k=desafio('expedicao_'+ctx.refinement_encounter.leader,chars);return {hp:x.hp*k,dano:x.dano*k};}
  if(ctx.dungeon||ctx.source==='dungeon')return {hp:1,dano:1};
  if(['quest','festival','adventure'].includes(ctx.source)&&!ctx.awakening&&!ctx.training&&!ctx.refinement_encounter){const a=AMEACA[ameaca],k=desafio('quest_'+dificuldade,chars)/Math.sqrt(a.hp*a.dano);return {hp:k,dano:k};}
  if(chars.length!==1)return {hp:1,dano:1};
  if(ctx.source==='devil_ritual'){const r=RITUAL[dificuldade];return {hp:r.hp*(dificuldade==='dificil'?RITUAL.apoio[chars[0].specialization]||1:1),dano:r.dano};}
  return ctx.refinement_encounter?{hp:1,dano:1}:SOLO[dificuldade];
 }
 const PREPARADO=1.5; // sobre os 150% da regra anterior: total de 225%, que compensa o turno gasto preparando
 const HP_POR_VIGOR=.10; // cada ponto de Vigor soma 10% do HP de nível

 // Ficha do despertar: função da criatura sorteada, nível da etapa e ameaça comum; a dificuldade vem dos multiplicadores.
 function fichaDespertar(perfil,etapa){return ficha({...perfil,min_level:etapa,max_level:etapa},etapa);}
 function linha(nivel){const t=TABELA;if(nivel<=t[0][0])return t[0];for(let i=1;i<t.length;i++)if(nivel<=t[i][0]){const a=t[i-1],b=t[i],k=(nivel-a[0])/(b[0]-a[0]);return a.map((v,j)=>v+(b[j]-v)*k);}return t.at(-1);}
 function ficha(perfil,nivel,ameaca='common',dificuldade='normal'){
  nivel=Math.max(perfil.min_level,Math.min(perfil.max_level,nivel));
  const funcao=FUNCOES[perfil.role]?perfil.role:EQUIVALENTES[perfil.role]||'hunter',f=FUNCOES[funcao],[,ca,hp,dano,principal]=linha(nivel),a=AMEACA[ameaca],d=DIFICULDADE[dificuldade],p=Math.round(principal);
  const stats=Object.fromEntries(Object.entries(f.stats).map(([k,max])=>[k,Math.round(max*p/3)]));
  stats.P=perfil.magical?p:0;stats.M=perfil.magical?p:0;
  if(perfil.attack==='physical')stats.F=p;
  return {version:1,nivel,funcao,ca:Math.round(ca)+f.ca,ca_magica:Math.round(ca)+f.magica,hp:Math.round(hp*f.hp*a.hp*d.hp),dano:Math.round(dano*f.dano*a.dano*d.dano),stats,saves:[...f.saves]};
 }
 // Treino em resistências: antes em todas; agora só nas duas da especialização ou da criatura.
 const trained=(c,a)=>!on||(c.ficha_5e?.saves||RESISTENCIAS[c.specialization]||['D','V']).includes(a);
 // Lutas abertas, em qualquer canal. A regra só troca quando não há nenhuma: quem começou numa regra termina nela.
 const lutas=s=>[s?.encounter,s?.awakening_encounter,s?._awakening_other_encounter,s?.dungeons?.encounter,s?.arena?.encounter].filter(e=>e&&!e.outcome);
 const vigorExtra=(c,vigor)=>on?Math.floor((c.max_hp-(c.vigor_hp||0))*HP_POR_VIGOR*(vigor||0)):0;
 // HP de Vigor guardado à parte: mantém a proporção de HP, não soma duas vezes e sai por inteiro se a chave for desligada.
 function ajustarHp(c,vigor){
  const before=c.vigor_hp||0,extra=vigorExtra(c,vigor);if(extra===before)return c;
  const ratio=c.hp/c.max_hp;c.max_hp+=extra-before;c.hp=c.hp>0?Math.min(c.max_hp,Math.max(1,Math.round(c.max_hp*ratio))):0;
  if(extra)c.vigor_hp=extra;else delete c.vigor_hp;return c;
 }
 // Define a regra do comando e devolve o estado com as fichas fora de luta já convertidas. Sem nada a mudar, devolve o mesmo objeto.
 function prepare(state,cfg,vigor){
  const want=cfg?.COMBAT_5E_ENABLED===undefined?DEFAULT_ON:cfg.COMBAT_5E_ENABLED==='true',abertas=lutas(state),have=state?.combat_5e===1||abertas.some(e=>e.combate_5e===1);
  on=abertas.length?have:want;
  if(!state?.chars)return state;
  const ocupado=u=>abertas.some(e=>e.members?.includes(u)),muda=Object.entries(state.chars).filter(([u,c])=>!ocupado(u)&&Number.isFinite(c?.max_hp)&&vigorExtra(c,vigor(c))!==(c.vigor_hp||0)).map(([u])=>u);
  if(on===(state.combat_5e===1)&&!muda.length)return state;
  const next=JSON.parse(JSON.stringify(state));if(on)next.combat_5e=1;else delete next.combat_5e;
  for(const u of muda)ajustarHp(next.chars[u],vigor(next.chars[u]));return next;
 }
 // Frases das regras anteriores que aparecem em respostas; só mudam com a chave ligada.
 const FRASES=[
  ['Defesas: 10 + D + treinamento (física), 10 + I + treinamento (mágica), com bônus e efeitos previstos.','Defesas: vêm do traje (/traje): leve 10 + D física e 10 + I mágica; médio 12 + D (até 2) e 10 + I (até 4); pesado 14 e 11 + I (até 2), exige F 3. Todo traje ganha +1 nos níveis 25, 45, 65 e 85; proteções equipadas somam. Resistências: d20 + atributo contra 8 + P + treinamento de quem ataca; você soma seu treinamento só nas duas resistências da sua especialização, e 20 ou 1 natural não decide sozinho.'],
  ['HP inicial 750;','HP inicial 750, +10% por ponto de Vigor;'],
  ['Defender reduz à metade o dano após Vigor (100V), barreira e proteção.','Defender reduz à metade o dano após barreira e proteção. Vigor não desconta golpes: cada ponto soma 10% ao HP de nível.'],
  [' + treinamento contra 10 + Poder + treinamento; natural 20 resiste e 1 falha.',' + treinamento (se for resistência da especialização) contra 8 + Poder + treinamento.'],
  [' + treino contra 10 + P + treino',' + treino (se for resistência da especialização) contra 8 + P + treino'],
  ['antes de Vigor/proteções','antes das proteções'],['antes de Vigor e proteções','antes das proteções'],['após Vigor e proteções','após proteções'],
  ['Vigor e proteções aplicados','proteções aplicadas'],['Vigor e proteções continuam valendo','proteções continuam valendo'],['Vigor e defesa da ficha aplicados','defesa da ficha aplicada'],
  ['pico após Vigor','pico após proteções'],['Redução de dano e resistência física','HP máximo (+10% por ponto) e resistência física'],
  ['parte da redução de Vigor','parte das defesas, com dano perfurante'],['Vencer Vigor','Dano perfurante'],
  // Golpe preparado: 150% × PREPARADO.
  ['golpe físico de 150% com alcance','golpe físico de 225% com alcance'],['projétil mágico de 150%, alcance 20 m e custo 100 mana. Se falt','projétil mágico de 225%, alcance 20 m e custo 100 mana. Se falt'],['prepara a descarga de 150%','prepara a descarga de 225%'],['ataque físico de 150% a até 2 m','ataque físico de 225% a até 2 m'],['ataque mágico de 150% a até 20 m e 100 mana','ataque mágico de 225% a até 20 m e 100 mana'],['Prepara golpe de 150% com alvo','Prepara golpe de 225% com alvo']
 ];
 const texto=t=>!on||typeof t!=='string'?t:FRASES.reduce((x,[a,b])=>x.split(a).join(b),t);
 return {
  get on(){return on;},prepare,ajustarHp,texto,lutas,
  // Perfuração: antes ignorava parte do Vigor; agora soma um quarto do valor ao dano.
  pierced:(raw,p)=>on&&p?raw*(1+p/4):raw,
  restore(value){on=value;},
  // HP descontado do golpe por ponto de Vigor. Na regra nova o Vigor vira HP.
  get armor(){return on?0:100;},
  get dcBase(){return on?8:10;},
  // Resistência com d20: na regra nova, 20 e 1 naturais não decidem sozinhos.
  saved:(die,bonus,dc)=>on?die+bonus>=dc:die===20||(die!==1&&die+bonus>=dc),
  trained,ficha,fichaDespertar,traje,melhoria,
  FUNCOES,EQUIVALENTES,TABELA,RESISTENCIAS,HP_POR_VIGOR,TRAJES,DESAFIO,ESTILO,BARREIRA,SALAS,salas,desafio,ARENA,PREPARADO,DESPERTAR,EXPEDICAO,RITUAL,SOLO,ajuste
 };
}
if(typeof module!=='undefined')module.exports={createCombat5e};
