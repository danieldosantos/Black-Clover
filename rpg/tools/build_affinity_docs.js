/* Gera docs/afinidades.md a partir das regras em nodered/src/affinity-kit.js; sem rede, banco ou credenciais. */
const fs=require('fs'),path=require('path'),{createRules}=require('../nodered/src/rules'),D=require('../nodered/src/catalog.json');
const K=createRules(D).affinityKit,n=x=>x.replace(/\*/g,'');
const linhas=[`# Afinidades: passiva e ativa

Cada um dos ${D.MAGIC_CATALOG.length} atributos mágicos tem duas habilidades próprias. Elas valem nas lutas iniciadas a partir de 27/12/2026; uma luta que já estava aberta termina na regra em que começou.

## Como funciona
- **Passiva:** está sempre ligada. Não pede comando, mana ou ação.
- **Ativa:** você escolhe quando usar. Gasta a ação principal, salvo quando o texto dela diz o contrário, e volta depois de ${K.RECARGA} rodadas. Não há mais o limite de uma vez por expedição.
- **Suprema:** no NV90, a ativa ganha uma versão mais forte, com ${K.CUSTO_SUPREMA} mana, força ×${String(K.SUPREMA).replace('.',',')} e mais alvos nas que atingem vários. Uma vez por expedição.

| Seu nível | Custo da ativa |
|---|---|
${[1,30,60,90].map((l,i)=>`| NV${l} | ${K.CUSTO[i]} mana |`).join('\n')}

É preciso sobrar pelo menos 1 de mana. As duas habilidades melhoram sozinhas nos níveis 30, 60 e 90, sem escolha nem treino.

## Comandos
| Comando | Uso |
|---|---|
| /afinidade | Mostra a sua passiva, a sua ativa, o custo e se ela já voltou. |
| /afinidade usar 1 | Usa a ativa no inimigo 1. |
| /afinidade usar eu | Usa em você uma ativa de apoio; a2 escolhe o aliado 2. |
| /afinidade usar 90 1 | Usa a suprema no inimigo 1. |
| /magia Nome | Mostra a passiva e a ativa de qualquer atributo. |

Papel escolhe a forma: \`/afinidade usar lanca 1\`, \`/afinidade usar escudo eu\` ou \`/afinidade usar laco 1\`. Em \`/menu\`, as opções aparecem com os alvos válidos da sua vez.

## Acerto, resistência e dano
- "Ataque comum" é o seu melhor dano básico, mágico ou físico. "85% do ataque comum" já parte dele.
- Uma ativa de ataque rola o d20 contra a defesa do alvo. As que atingem vários alvos ou puxam pedem resistência: quem resiste sofre metade.
- Condições como Caído, Contido e Congelado só entram quando o alvo falha na resistência indicada.
- Mover pela ativa não gasta o seu movimento e não provoca ataque de oportunidade.
- Passivas valem para personagens dos jogadores, não para as criaturas.

## Na Arena
A ativa de ataque vira um ataque normal: tem jogada de acerto, e o oponente pode esquivar ou usar barreira. O efeito extra só vale se o golpe entrar. Ativas de apoio usam somente \`eu\`.

## Atributos restritos
Os ${D.RESTRICTED_AFFINITIES.entries.length} atributos restritos seguem bloqueados na criação. Quem os recebe na campanha usa a passiva e a ativa até o nível autorizado pela administração. Subir de nível não aumenta essa autorização.

## Catálogo dos ${D.MAGIC_CATALOG.length} atributos

Valores separados por barra seguem a ordem NV1/NV30/NV60/NV90.
`];
for(const grupo of new Set(D.MAGIC_CATALOG.map(e=>e.group))){linhas.push(`## ${grupo}\n`);for(const e of D.MAGIC_CATALOG.filter(x=>x.group===grupo)){const k=K.kit({element:e.name});if(!k)throw Error('Sem afinidade: '+e.name);
 const acesso=e.availability!=='initial'?'Restrito: exige aquisição e autorização da campanha':D.CHOOSEABLE_ELEMENTS.includes(e.name)?'Escolha direta':'Sorteio';const texto=f=>{const x=n(K.porNivel(f));return x.startsWith('• ')?'\n\n'+x.replace(/^• /gm,'- '):' '+x;};
 linhas.push(`### ${e.name}\n\n**Acesso:** ${acesso}.\n\n**Passiva — ${k.passiva}:**${texto(t=>k.sobre(k,t))}\n\n**Ativa — ${k.ativa}:**${texto(t=>k.uso(k,t))}${k.a?.livre?' Não gasta a ação principal.':''} Alcance ${k.alcance} m.\n`);}}
if(/undefined|NaN|\[object/.test(linhas.join('\n')))throw Error('Texto incompleto nas afinidades.');
fs.writeFileSync(path.join(__dirname,'../docs/afinidades.md'),linhas.join('\n').replace(/([^\n])$/,'$1\n'));console.log('Afinidades geradas:',D.MAGIC_CATALOG.length);
