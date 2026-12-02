from pathlib import Path
import json,csv
root=Path(__file__).resolve().parents[1]
out=root/'docs/avaliacao-tecnicas'
a=json.loads((out/'execucao-91-tecnicas-2026-11-17.json').read_text());rows=a['rows'];assert len(rows)==91
names={'shared':'Compartilhadas','destruicao':'Destruição','protecao':'Proteção','controle':'Controle','mobilidade':'Mobilidade','recuperacao':'Recuperação'}
roles={
'basic':('Ataque econômico','Metade do ataque mágico de referência; barato, permite conservar mana. Vigor pode zerar o dano.','Útil','Manter como opção econômica; informar dano efetivo provável.'),
'projectile':('Ataque comum','Dano mágico integral. /acao magia já oferece o mesmo ataque inclusive para outras especializações.','Útil, identidade fraca','Diferenciar a Rajada da ação comum ou explicitar que é um atalho.'),
'strike':('Dano concentrado','Aumenta dano em um alvo, supera melhor redução fixa de Vigor; recarga compartilhada entre golpes do tipo.','Útil, repetitivo','Manter o papel de explosão de dano e substituir parte das versões numéricas por escolhas de função.'),
'area':('Dano distribuído','Atinge 2 ou 3 inimigos próximos entre si (até 3 m). Vigor/reação por alvo reduzem muito o retorno. Arena tem um único oponente.','Situacional','Separar área ampla e explosão concentrada; testar contra alvos agrupados e protegidos. Evitar vender como boa escolha universal de Arena.'),
'ward':('Absorção de um golpe','Absorve uma quantidade fixa; expira no próximo turno do alvo, mesmo sem absorver. Escala com P.','Útil com risco de desperdício','Rever expiração para garantir uma janela defensiva real; diferenciar proteção de suporte e proteção especializada.'),
'guard':('Redução de dano do aliado','Reduz pela metade até a vez do alvo. Em si mesmo reproduz /acao defender, que não custa mana.','Situacional; autouso redundante','Criar interceptação/guarda vinculada à ameaça ou duração suficiente para proteger; eliminar clones de nível.'),
'root':('Impedir aproximação','Acerto + resistência; prende apenas movimento. Não retira ataque. Excelente contra corpo a corpo fora de alcance; fraco se já adjacente ou contra magia.','Situacional','Oferecer modalidades distintas de contenção e redução ofensiva com resistência; expor claramente que o alvo ainda ataca.'),
'push':('Reposicionamento forçado','Acerto + resistência; empurra 3–6 m. Inimigo com movimento mínimo 6 m pode recuperar a distância e atacar. Pode interromper preparação de boss.','Situacional','Priorizar interrupção e reposicionamento com consequência verificável; não tratar afastar como impedir ataque automaticamente.'),
'dash':('Deslocamento extra','Gasta ação e mana; preserva movimento normal. Ajuda a sair do alcance físico, mas impede atacar/interagir na mesma ação principal.','Situacional; progressão fraca','Criar papéis distintos: reposicionar aliado, avançar com ataque limitado, retirada defensiva e troca de posição, com custos e contrajogo.'),
'evasion':('Defesa própria','+1 ou +2 nas defesas até a próxima vez; teto compartilhado +2. Gasta ação e mana. Muitas versões iguais ou mais caras.','Revisão prioritária','Diferenciar evasão, retirada e resposta a ataque; remover versões piores que uma já aprendida e explicitar o teto.'),
'heal':('Restaurar aliado consciente','Cura HP; não revive nem remove internação. Limite por conjurador: 1/2/3 curas na expedição nos níveis 1/35/80; versões compartilham limite.','Útil, pouca variedade','Diferenciar cura imediata, tratamento/limpeza e suporte preventivo; comparar com poção bônus, sem conceder alta clínica.'),
}
def describe(t):
 k=t['kind'];scale=t.get('scale',1)
 if k in ('strike','area','root','push'):return f"{scale*100:g}% do dano mágico"+(f" × até {t['targets']} alvos" if k=='area' else f"; empurra {t['distance']} m" if k=='push' else '; prende movimento' if k=='root' else '')
 if k=='ward':return f"(100 + 100P) × {scale:g}; 1 golpe"
 if k=='heal':return f"(100 + 50P) × {scale:g} HP"
 if k=='dash':return f"até {t['reach']} m extras; ação principal"
 if k=='evasion':return f"+{t['bonus']} defesa; teto +2"
 if k=='guard':return '50% do dano após reduções; até a vez do alvo'
 return '50% do mágico comum, sem aprimoramento de projétil' if k=='basic' else '100% do mágico comum'
# O básico retira aprimoramentos próprios de projétil antes de aplicar metade.
def assessment(t):
 role,why,verdict,fix=roles[t['kind']]
 if t['id']=='G69':verdict='Duplicata do inicial G17';why+=' Para Mobilidade principal, G17 já faz o mesmo por 75 mana.'
 if t['id'] in ['G71','G73']:verdict='Pior que o inicial G17';why+=' Mesmo bônus, alcance e recarga de G17, pagando mais mana.'
 if t['id'] in ['G77','G79','G81','G83']:verdict='Pior que G75 se já aprendido';why+=' O bônus continua +2, com o mesmo prazo/recarga e custo maior.'
 if t['id']=='G82':verdict='Pior que G80 se já aprendido';why+=' Ambos movem 20 m; G80 custa 80 e G82 custa 85 mana.'
 return role,why,verdict,fix
cols=['id','nome','especializacao','nivel','tipo','mana','alcance_m','recarga_rodadas','efeito','funcao','avaliacao','limitacao','proposta','pve_executou','arena_executou','comparacoes_mesmo_tipo']
with (out/'matriz-91-tecnicas-2026-11-17.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(cols)
 for t in rows:
  role,why,verdict,fix=assessment(t)
  w.writerow([t['id'],t['name'],names[t['specialization']],t['level'],t['kind'],t['mana'],t['reach'],t['cooldown'],describe(t),role,verdict,why,fix,t['pve']['ok'],t['pvp']['ok'],','.join(t['dominated_by'])])
text='''> Auditoria da versão anterior. A reformulação implementada está no [catálogo tático v2](../tecnicas-taticas-v2.md).

# Auditoria de todas as técnicas de especialização — 17/11/2026

**Conclusão:** as 91 técnicas atuais são executáveis em condições favoráveis, mas não representam 91 decisões táticas distintas. São 11 tipos mecânicos. As 80 escolhas de marcos repetem duas linhas por escola; quase todas mudam números, e não função. Mobilidade tem aplicações reais, porém a economia de ação e a falta de diversidade prejudicam a escola. Há escolhas avançadas que são iguais ou piores que versões anteriores já aprendidas.

## Escopo e evidência

- Catálogo completo `SPECIALIZED_TECHNIQUES`: 91 entradas, incluindo três compartilhadas. Os IDs G04–G11 não pertencem ao catálogo atual de especializações e não foram incluídos como novas escolhas; fichas legadas têm tabela própria.
- 91 execuções pelo motor PvE e 91 pelo motor da Arena: nenhuma técnica foi rejeitada por falta de implementação nos cenários legais preparados.
- Cenários adicionais: duração de proteção segundo iniciativa, retirada com e sem Passo, contenção a 2/10 m, empurrão seguido de aproximação inimiga, interrupção de preparação do boss, cura de aliado sem mana, ataque comum de Recuperação e guarda própria versus defesa gratuita.
- São ensaios controlados em memória: P=3, D=3, V=0 no conjurador, reserva elevada de HP/mana para isolar a execução; inimigos com V=0 e estresse V=3. Acertos são forçados e a resistência ao controle é forçada a falhar. Atributos/crescimento não reproduzem uma ficha inicial legal nem uma progressão completa. Os resultados numéricos servem para comparar fórmulas, não estimar chance de vitória. Reações especiais de NPC foram neutralizadas; os custos de oportunidade e a dependência da iniciativa foram examinados separadamente.
- Nenhuma ficha, regra de combate, catálogo de produção ou serviço foi alterado. A auditoria não concede habilidades aos jogadores.

## Onde Mobilidade realmente funciona hoje

1. **Retirada de um inimigo físico:** personagem com D=0 a 2 m do inimigo, inimigo com movimento de 6 m. Movimento normal leva o personagem a 8 m; o inimigo alcança 6 m e ataca a 2 m. Passo de 6 m seguido de movimento normal leva a 14 m; o inimigo chega a 6 m e não consegue atacar fisicamente. Reproduzido pelo motor.
2. **Sair de um golpe preparado:** se a ameaça depende de alcance/proximidade, afastamento suficiente pode fazê-la falhar. Não desfaz um acerto já resolvido nem substitui uma reação pendente.
3. **Reorganizar a distância:** aproxima ou afasta além do movimento normal; não há ataque de oportunidade genérico implementado. A técnica usa uma posição absoluta e mantém o movimento normal disponível.

**Limites:** o mapa padrão é uma linha de -30 a 30 m; ataques comuns mágicos alcançam 20 m. A maioria das cenas não tem objetivo territorial. Não há benefício automático de altura, flanco ou cobertura visual. Terreno conectado é um piloto, não uma promessa aplicável a toda masmorra. Nas missões de objetivos, as ações são próprias daquela modalidade; as magias de movimento não se convertem em progresso de escolta ou evacuação. `/acao fugir` já permite fuga da atividade sem exigir correr até uma saída. O Passo consome a ação: chegar perto do núcleo não permite interagir com ele naquele mesmo turno se a interação também exige ação.

**Casos de progressão ruim:** G69 repete G17 (75 mana, +1 defesa, recarga 3). G71/G73 mantêm +1 e ficam mais caros. G75 oferece +2 por 90 mana; G77/G79/G81/G83 mantêm +2 por 95/100/105/110. Para quem já conhece G75, não melhoram defesa nem duração. G80/G82 movem 20 m com recarga 2, mas custam 80/85. Para quem não aprendeu a versão anterior, uma posterior pode abrir acesso, porém continua sem novo papel tático.

## Destruição

Golpes concentrados têm função clara: mais dano numa ação e melhor retorno contra redução fixa de Vigor. A versão inicial G12 causa 125% por 125 mana; G34 chega a 205% por 325. O dano por mana piora, mas dano por ação pode melhorar — portanto não é correto declarar todo golpe caro inútil.

Áreas exigem alvos separados por no máximo 3 m e aplicam defesa, reação e Vigor individualmente. A propriedade exclusiva do atributo não é aplicada livremente a todos: existe sua regra própria de recarga e primeiro alvo elegível. Em Arena 1×1, não existe retorno de atingir vários. Na referência padronizada de dano comum 500: G20 faz 675 em um alvo por 150 mana; G21 faz 300 em cada um de dois, total 600, pelo mesmo custo. Com V=3 em cada alvo, G21 fez zero e G20 fez 375. Isso não significa que área nunca compensa: três alvos nos níveis altos e alvos com pouca redução mudam o resultado.

G02 é um atalho para o ataque mágico comum, que outras escolas também podem realizar com `/acao magia`. Recuperação sem G02 executou esse ataque no ensaio: 500 por 100 mana. Assim, a Rajada não diferencia muito a identidade ofensiva inicial.

**Rever:** parte dos oito marcos deve oferecer função nova (explosão contra alvo único, área com formato diferente, pressão sobre proteção ou preparação anunciada), com resistência e custos definidos. Apenas aumentar o multiplicador mantém o grimório repetitivo.

## Proteção

Absorção e guarda funcionam, mas dependem da ordem dos turnos. G03 aplicado no aliado que age logo depois do protetor foi apagado no começo da vez desse aliado, antes dos ataques inimigos. O mesmo ocorreu com G13. Para proteger através da fase inimiga, o aliado precisa ter sua próxima vez depois da ameaça. A duração atual é implementada conforme sua regra, mas torna muitas ações de suporte pouco intuitivas e às vezes desperdiçadas.

Usar G13 em si mesmo e usar `/acao defender` resultou na mesma perda de 500 HP diante de 1.000 de dano efetivo antes da defesa. G13 gastou 100 mana; defender gastou zero. Guarda tem valor ao proteger outro personagem, não oferece uma vantagem própria no autouso. Muralhas escalam a absorção e só protegem um golpe; Baluartes continuam metade do dano, variando principalmente custo e alcance. Na Arena, o autouso torna essa redundância mais evidente.

**Rever:** janela de duração que inclua uma ameaça real, interceptação limitada para proteger aliado, proteção coletiva menor ou proteção de área. Essas funções ainda não estão disponíveis por causa do nome da técnica.

## Controle

Contenção impede movimento, não impede ataque. A 2 m, o inimigo contido atacou; a 10 m, o inimigo estritamente físico não atacou. Contra magos dentro de 20 m, prender os pés não resolve o ataque à distância. Acerto e resistência são etapas distintas; imunidade de controle por três rodadas é aplicada mesmo quando o alvo resiste, impedindo repetição imediata por aliados.

Repulsão de 3 m levou o inimigo de 2 a 5 m. Na vez dele, voltou a 2 m e atacou. Os empurrões atuais chegam a 6 m, iguais ao movimento mínimo de muitos inimigos: afastamento sozinho frequentemente não tira a próxima ação ofensiva. **Uso real confirmado:** empurrar um boss interrompeu sua preparação tática ligada à posição. Controle continua podendo aplicar contenção/empurrão após acerto mesmo quando Vigor zera a pequena parcela de dano; não se deve confundir dano zero com ausência de controle.

**Rever:** uma seleção de funções distintas — interromper preparação, dificultar aproximação, limitar alcance, reduzir precisão ou criar zona temporária — em vez de nove versões de prender e nove de empurrar. Evitar perda repetida e irrestrita de turnos.

## Mobilidade: evasão e custo de ação

Evasão +1/+2 funciona, mas divide o teto +2 com outros bônus de defesa. Pode não acrescentar nada com bônus existentes. No exemplo de ataque +5 contra defesa 14, sem outros efeitos e dano efetivo 1.000: dano esperado normal 600; evasão +1, 550; evasão +2, 500; defender, 300. Isso mede apenas HP esperado: evitar um acerto também pode evitar consequências que a simples redução de dano não impede, então não é prova de inutilidade universal da evasão.

**Rever:** retirada defensiva, reposicionamento de aliado, avanço com ataque limitado, resposta a preparação e troca de posição seriam papéis distintos. Precisam ser programados e balanceados; atualmente o Passo apenas move o próprio conjurador e a Miragem apenas altera defesa. Não conceder ações extras indiscriminadas.

## Recuperação

A cura restaura de fato HP, mas somente de personagens conscientes e sem bloqueio clínico. Limite por conjurador: uma cura por expedição até NV34; duas do NV35 ao 79; três do NV80 em diante. Todas as versões compartilham esse limite, inclusive nas três salas da masmorra. Não revive, não dá alta e não recupera mana.

A descrição atual de `/tecnica` exige mana positiva no alvo, mas o motor permite curar aliado consciente com mana zero: reproduzido. É uma divergência de orientação. No teste de P=3, G18 recuperou 250 HP por 125 mana; G98, 537 por 290. Uma poção P01 restaura até 150 HP como ação bônus se houver estoque: as magias de cura competem com ela pelo resultado, mas gastam ação principal e recursos diferentes. A cura pode ser aplicada a aliados e não exige que estes tenham comprado a poção.

Resguardos são absorção igual à de Proteção em uma escala diferente; não representam tratamento, recuperação contínua ou limpeza de condições. Não há essas funções por interpretação narrativa.

**Rever:** cura imediata, tratamento de efeitos negativos e prevenção limitada, mantendo limites e regras clínicas. A escola precisa de decisões além de escolher cura maior ou escudo maior.

## Problemas transversais e prioridade de revisão

1. Remover escolhas sem ganho real: duplicatas de evasão e G82 diante de G80 já aprendido.
2. Rever duração de suporte e sua relação com iniciativa antes de aumentar os números.
3. Dar consequência objetiva ao movimento/controle: alcance, preparação, aliado resgatado ou zona. Sem situação no mapa, metros adicionais têm pouco valor.
4. Dar aos marcos funções diferentes; aprimoramentos puramente numéricos não deveriam consumir a maioria dos oito espaços permanentes de aprendizagem.
5. Definir orçamento de ação, mana, duração, alcance, resistência, recarga, teto e contrajogo para cada nova função. Custos e recargas compartilhadas não podem ser ignorados.
6. Validar separadamente PvE, Arena, grupo e masmorra de três ondas. Um efeito de área excelente em grupo pode ser uma escolha fraca em duelo.
7. A propriedade exclusiva do atributo tem gatilhos ofensivos: escudo, guarda e cura não acionam automaticamente esses mesmos efeitos. A identidade temática não concede efeitos novos de suporte. Considerar interações próprias e limitadas na revisão.
8. Preservar fichas e encontros iniciados em qualquer implementação futura; avaliar reescolha dos espaços afetados. Esta auditoria não alterou nada no servidor.

## Matriz completa — 91 técnicas

Todos os valores abaixo são os do catálogo atual. Recarga em rodadas, alcance em metros. “Pior” é relativo ao efeito de outra versão **já aprendida** e disponível na mesma situação; não presume que o personagem aprendeu todas as opções. Sucesso de execução não equivale a equilíbrio.

'''
for spec,label in names.items():
 subset=[t for t in rows if t['specialization']==spec]
 text+=f'### {label} — {len(subset)} entradas\n\n| ID | Técnica | NV | Mana | Alcance | Recarga | Efeito | Avaliação |\n|---|---|---:|---:|---:|---:|---|---|\n'
 for t in subset:
  text+=f"| {t['id']} | {t['name']} | {t['level']} | {t['mana']} | {t['reach']} | {t['cooldown']} | {describe(t)} | {assessment(t)[2]} |\n"
 text+='\n'
text+='''## Arquivos e reprodução

- Matriz CSV: `matriz-91-tecnicas-2026-11-17.csv`, uma linha por técnica com função, custo, limitação e proposta.
- Evidência JSON: `execucao-91-tecnicas-2026-11-17.json`, resultados por técnica em PvE/Arena e experimentos.
- Reproduzir as execuções: `node rpg/tools/audit_specialized_techniques.js`.
- Regenerar este relatório e o CSV: `python3 rpg/tools/build_technique_audit.py`.
- Fontes principais: `nodered/src/catalog.json`, `rules.js`, `specializations.js`, `arena.js`, `bestiary.js`, `creature-tactics.js`, `objectives.js` e `items.js`.
'''
(out/'analise-completa-2026-11-17.md').write_text(text)
print('Relatório completo e CSV: 91 técnicas; 182 execuções controladas + cenários táticos.')
