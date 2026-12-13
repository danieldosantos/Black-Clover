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
