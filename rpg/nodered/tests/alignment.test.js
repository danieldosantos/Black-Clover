const test=require('node:test');
const assert=require('node:assert/strict');
const {explainAlignment}=require('../src/alignment');
const scene=(session,input)=>({session,kind:'player_intent',input,title:'Missão'});
const protect=(session,input='/socorrer')=>({session,kind:'mechanical',input,body:`Trevor: ${input} — d20 2 + 5 = 7; CD 11: falha.`});
test('interpretação, ações confirmadas e tendência por episódios',()=>{
 const repeated=Array.from({length:20},()=>protect('1'));
 assert.match(explainAlignment(repeated),/Moral — Em formação · 1 episódio/);
 const result=explainAlignment([...repeated,protect('2'),scene('1','/cena honro minha promessa'),scene('2','/cena cumpro a ordem')]);
 assert.match(result,/Tendência atual — Leal e Bom/);
 assert.match(explainAlignment([scene('1','/cena alvo 1 "morra, verme"'),scene('2','/cena alvo 2 "morra"')]),/Moral — Em formação · 0 episódio/);
 assert.match(explainAlignment([protect('1'),protect('2')]),/Moral — Bom/);
});
test('testemunhas diferentes e encontros diferentes recebem apenas seu próprio histórico',()=>{
 const {knownAlignment}=require('../src/alignment');
 const history=[
  {...protect('a:quest'),npcs:['N01'],enemies:['1']},
  {...scene('a:outra','/cena honro minha promessa'),npcs:['N02'],enemies:['1']},
  {...scene('a:quest','/cena alvo 2 "desobedeço a ordem"'),enemies:['2']}
 ];
 assert.equal(knownAlignment(history,'N01').observedProtection,true);
 assert.equal(knownAlignment(history,'N02').observedProtection,false);
 assert.equal(knownAlignment(history,1,'a:quest').order,null);
 assert.equal(knownAlignment(history,2,'a:quest').order,'Caótico');
});

// A reviewed initial tendency fills axes with insufficient evidence and can evolve.
{
 const {resolveAlignment}=require('../src/alignment');
 const reference={order:'Leal',moral:'Bom',confidence:'moderada',reason:'Avaliação inicial sustentada pelos feitos.'};
 const initial=resolveAlignment([],reference);
 assert.equal(initial.label,'Leal e Bom');
 assert.match(explainAlignment([],reference),/Avaliação de referência/);
 const future=resolveAlignment(['a','b'].map(session=>({session,kind:'player_intent',input:'/cena desobedeço a ordem'})),reference);
 assert.equal(future.label,'Caótico e Bom');
 assert(!future.order.provisional);
}
