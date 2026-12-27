/* Avaliação offline das batalhas de despertar. Não acessa banco nem WhatsApp. */
const {createRules}=require('../src/rules'),D=require('../src/catalog.json'),{character,rng,profiles,play,reactive}=require('./evaluate_balance'),fs=require('node:fs');
const cfg={RULESET_APPROVED:'true',MEDICAL_ENABLED:'true',BESTIARY_ENABLED:'true',CRITICAL_HITS_ENABLED:'true',COMBAT_VERSION:'2',ADMIN_JIDS:'adm',AWAKENING_GROUP_JID:'w@g.us',SHEETS_GROUP_JID:'s@g.us',ADVENTURE_GROUP_JID:'a@g.us'};
function fight(level,lv,make,seed){
 const random=rng(seed),R=createRules(D,()=>new Date('2026-12-28T15:00:00Z'),random),c=make(R,lv);c.squad='touros-negros';c.hp=c.max_hp;c.mana=c.max_mana;const stages={};for(const l of [30,60,90])if(l<level)stages[l]={status:'rewarded'};
 stages[level]={status:'available',mission:{id:'DP0-L'+level,title:'Prova da estrada',premise:'Saqueadores atacam a vila jurada.',personality:'x',kind:'battle',evidence_ids:[]}};c.awakenings={version:2,stages};
 // Chama as regras diretamente; os comandos completos são cobertos por tests/awakening-battle.test.js.
 const s={chars:{u:c},lobby:[]};R.ensure(s);const send=()=>R.awakenings.command(s,'u','w@g.us','/iniciar-despertar',cfg);send();const usage={};let n=0;
 while(!s.encounter.outcome&&n++<1500&&s.encounter.round<=90){const e=s.encounter,p={u:c};
  if(e.phase==='between_waves'){send();continue;}
  if(e.pending)R.react(e,p,'u',reactive(R,e,p));else if(!e.turn_action){try{play(R,e,p,usage);}catch(x){if(!(x instanceof R.RuleError))throw x;if(!e.outcome&&!e.pending&&R.current(e)==='p:u')R.endTurn(e,p,'u');}}else R.endTurn(e,p,'u');
  R.awakenings.finishBattle(s);
 }
 const e=s.encounter;return {win:e.outcome==='vitória',phase:e.awakening_battle.phase,rounds:e.round,open:!e.outcome,foe:e.enemies.at(-1).bestiary_id,medical:!!s.chars.u.medical,xp:s.chars.u.missions,hp:s.chars.u.hp/s.chars.u.max_hp};
}
module.exports={fight};
if(require.main===module){const N=Number(process.env.N||60),only=process.env.LEVEL?.split(',').map(Number).filter(Boolean)||[30,60,90],sheets=process.env.STATE?Object.values(JSON.parse(fs.readFileSync(process.env.STATE)).chars).filter(c=>c.level>=30):[];
 const show=(label,level,lv,make)=>{const r=Array.from({length:N},(_,i)=>fight(level,lv,make,9000+i*37+lv)),avg=f=>r.reduce((a,x)=>a+Number(f(x)),0)/N;console.log(`NV${level} ficha NV${lv} ${label}: vitória ${(avg(x=>x.win)*100).toFixed(0)}% | rodadas ${avg(x=>x.rounds).toFixed(1)} | derrotas por fase ${[1,2,3].map(f=>r.filter(x=>!x.win&&x.phase===f).length).join('/')} | sem fim ${r.filter(x=>x.open).length} | internações ${r.filter(x=>x.medical).length} | missões ${Math.max(...r.map(x=>x.xp))}`);return avg(x=>x.win);};
 for(const level of only){const all=[];for(const lv of process.env.LV?[Number(process.env.LV)]:level===90?[90,97]:[level,level+12])for(const [p]of profiles)all.push(show(p,level,lv,(R,l)=>{const c=character(R,l,p,process.env.MODE||'referencia');c.missions=0;return c;}));console.log(`== NV${level} média ${(all.reduce((a,b)=>a+b)/all.length*100).toFixed(0)}%`);}
 for(const c of sheets)for(const level of [30,60,90].filter(l=>l<=c.level&&c.level<l+40))show(c.name,level,c.level,()=>JSON.parse(JSON.stringify({...c,missions:0,medical:undefined,attribute_training:undefined})));
}
