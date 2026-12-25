const test=require('node:test'),assert=require('node:assert/strict'),P=require('../src/character-photos');
const jpg=Buffer.concat([Buffer.from([255,216,255,224]),Buffer.alloc(800,1)]).toString('base64'),cfg={ADVENTURE_GROUP_JID:'a@g.us'},row={data:jpg,mime:'image/jpeg',mode:'special',name:'Ana',strongest:'G25',last_at:null,first:false},job=(body,x={})=>({jid:'a@g.us',body,event_id:'e',actor_jid:'1@lid',...x});
test('reconhece somente /foto e a legenda da imagem',()=>{
 assert.deepEqual(P.photoRequest({message:{imageMessage:{caption:'/foto',fileLength:{low:9}}}}),{action:'submit',size:9});
 assert.equal(P.photoRequest({message:{ephemeralMessage:{message:{imageMessage:{caption:' /FOTO '}}}}}).action,'submit');
 assert.equal(P.photoRequest({message:{conversation:'/foto remover'}}).action,'remove');assert.equal(P.photoRequest({message:{conversation:'/foto'}}).action,'help');
 for(const m of [{imageMessage:{caption:'olha a foto'}},{imageMessage:{}},{conversation:'/fotos'}])assert.equal(P.photoRequest({message:m}),null);
});
test('confere o conteúdo e o tamanho',()=>{assert.equal(P.photoImage(jpg).mime,'image/jpeg');assert.equal(P.photoImage(Buffer.from('<svg>'.repeat(200)).toString('base64')).error,'invalid');assert.equal(P.photoImage(Buffer.alloc(P.PHOTO_LIMIT+1,1).toString('base64')).error,'large');assert.equal(P.photoImage(undefined).error,'invalid');});
test('momentos especiais e modos',()=>{
 const k=(b,r={},j={})=>P.photoMoment(job(b,j),{...row,...r},cfg)?.kind,hit='Ana usa Brasa (G02): 9 mana.\nAna → Lobo 1: acertou.';
 assert.equal(k(hit),undefined);assert.equal(k(hit,{first:true}),'first');assert.equal(k(hit,{mode:'all'}),'action');assert.equal(k(hit,{mode:'off',first:true}),undefined);
 assert.equal(k('Ana usa Sol (G25): 9 mana.'),'strongest');assert.equal(k('Ana usa Sol (G25): 9 mana.',{last_at:Date.now()/1000-10}),undefined);
 assert.equal(k('⚡ *ACERTO CRÍTICO — Ana → Lobo 1*'),'critical');assert.equal(k('⚡ *ACERTO CRÍTICO — Lobo 1 → Ana*'),undefined);
 assert.equal(k(hit+'\nEncontro encerrado: vitória'),'final');assert.equal(k('*PERFIL ATUAL · Ana*',{},{jid:'x@g.us'}),'profile');assert.equal(k(hit,{first:true},{jid:'x@g.us'}),undefined);
 assert.equal(k('x',{},{event_id:'promotion:1@lid:16:z',actor_jid:null}),'promotion');assert.equal(P.photoMoment(job(hit),null,cfg),null);
});
test('texto longo nunca é cortado',()=>{const m={title:'T'};assert.equal(P.photoPayload({number:'n',text:'x'.repeat(1000)},row,m).complete,true);const l=P.photoPayload({number:'n',text:'x'.repeat(1001)},row,m);assert.equal(l.complete,false);assert.equal(l.payload.caption,'T');});
test('punição bloqueia e apelido encontra a ficha',()=>{const s={chars:{'1@lid':{name:'Ana'}},player_identity_aliases:{a:['1@lid','5@s.whatsapp.net']}};assert.equal(P.photoOwner(s,'5@s.whatsapp.net',[],1).name,'Ana');s.punishments={p:{status:'active',type:'ban',identities:['1@lid']}};assert(P.photoOwner(s,'5@s.whatsapp.net',[],1).blocked);});
