function bankTransaction(state, uid, text, cfg, now) {
  const day = 86400000, limit = 2147483647;
  const [command, value, ...extra] = text.trim().split(/\s+/);
  const verb = command.toLowerCase(), deposit = verb === '/depositar', withdraw = verb === '/sacar';
  const error = reply => ({reply,error:true});
  const help = 'Banco do Reino · /depositar VALOR, /sacar VALOR, /saldo-banco e /extrato-banco. Juros de 1% por 24 horas completas, em moedas inteiras, conforme a reserva do Tesouro. Mega da Virada: /mega, /comprar-bilhete 1 a 5 e /meus-bilhetes. /menu mostra todas as opções.';
  if (['/ajuda','/start'].includes(verb)) return {reply:help};
  if (!deposit && !withdraw && !['/saldo-banco','/extrato-banco'].includes(verb)) return error(help);
  const sheet = state.chars?.[uid], amount = Number(value);
  if (!sheet || sheet.medical?.status === 'dead') return error('É necessária uma ficha ativa para usar o Banco.');
  if (cfg.RULESET_APPROVED !== 'true') return error('Regras aguardam aprovação.');
  if (extra.length || (deposit || withdraw ? !/^[1-9]\d{0,9}$/.test(value||'') || amount>limit : value!==undefined)) return error('Informe um valor inteiro positivo. Exemplo: /depositar 100.');
  const prior = sheet.bank || {balance:0, base:0, since:now, sequence:0, earned:0, history:[]};
  const coins = sheet.coins || 0;
  let {balance,base,since} = prior;
  let reserve = Number.isSafeInteger(cfg.TREASURY_AVAILABLE) ? Math.max(0,cfg.TREASURY_AVAILABLE) : 0;
  let interest = 0, skipped = false;
  const periods = Math.floor((now-since)/day);
  for (let index=0; index<periods; index++) {
    const due = Math.floor(base/100), credit = Math.min(due,reserve,limit-balance);
    interest += credit;
    balance += credit;
    reserve -= credit;
    base = balance;
    if (credit<due) skipped = true;
    if (credit===0 && due===Math.floor(balance/100) || balance===limit) break;
  }
  if (periods>0) since += periods*day;
  if (deposit && (amount>coins || balance+amount>limit)) return error('Carteira insuficiente ou limite da conta excedido.');
  if (withdraw && (amount>balance || coins+amount>limit)) return error('Saldo bancário insuficiente ou limite da carteira excedido.');
  if (balance===0 && deposit) { since=now; base=amount; }
  const incoming=deposit?amount:0, outgoing=withdraw?amount:0;
  balance += incoming-outgoing;
  if (sheet.bank || deposit || withdraw) {
    const moved=Boolean(interest||deposit||withdraw), sequence=prior.sequence+Number(moved);
    const receipt={sequence,deposit:incoming,withdrawal:outgoing,interest,at:now};
    sheet.coins=coins-incoming+outgoing;
    sheet.bank={balance,base:Math.min(base,balance),since,sequence,earned:prior.earned+interest,history:moved?[...prior.history,receipt].slice(-10):prior.history};
  }
  const lines=['Saldo no Banco: '+balance+' moedas. Carteira: '+(sheet.coins||0)+'.'];
  if (deposit) lines.unshift('Depósito de '+amount+' moedas confirmado.');
  if (withdraw) lines.unshift('Saque de '+amount+' moedas confirmado.');
  if (interest) lines.push('Juros creditados: +'+interest+' moedas.');
  if (skipped) lines.push('Parte do rendimento não foi creditada por limite da conta ou da reserva do Tesouro.');
  if (verb==='/extrato-banco') {
    lines.push('Total de juros creditados: '+(sheet.bank?.earned||0)+' moedas.');
    const stamp=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'short',timeStyle:'short'});
    for (const row of [...(sheet.bank?.history||[])].reverse()) lines.push([stamp.format(row.at),row.deposit&&'depósito +'+row.deposit,row.withdrawal&&'saque -'+row.withdrawal,row.interest&&'juros +'+row.interest].filter(Boolean).join(' · '));
  }
  return {reply:lines.join('\n')};
}
if(typeof module!=='undefined')module.exports={bankTransaction};
