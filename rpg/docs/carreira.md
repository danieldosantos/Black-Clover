# Carreira, níveis e despertar arcano

Regras locais da campanha. Referências de ambientação: [Cavaleiros Mágicos](https://blackclover.fandom.com/wiki/Magic_Knights) e [mana e estágios](https://blackclover.fandom.com/wiki/Mana). Os requisitos numéricos, pagamentos, provas e técnica abaixo são adaptações autorizadas, não tabelas oficiais do mangá.

## Três trilhas independentes

- Nível 1–100: adquirido com XP de vitórias.
- Patente: mérito pessoal, nível mínimo e prova de missão validada. Não sobe automaticamente com o nível.
- Estágio mágico 9–0: avaliação por domínio demonstrado. Arcano é uma classificação independente, não estágio acima de zero.

## Níveis e benefícios

O personagem evolui do nível 1 ao 100, e cada nível exige mais XP que o anterior: 40 XP no nível 1, 270 no 20, 830 no 50, 3.525 no 80 e 6.600 no 99. O custo é descontado e o excedente permanece. Cada missão paga um XP fixo, conforme o nível mínimo dela: a difícil vale 50 + 5 × nível mínimo, a normal 70% disso e a repetível 60%. Missões muito abaixo do seu nível rendem menos: 60% de 11 a 20 níveis de diferença, 30% de 21 a 30 e 10% acima disso. Em grupo, cada companheiro que terminar a missão soma 5%, até 20%. Encontros livres, eventos e masmorras acompanham o nível do personagem. Vitória parcial paga metade. Não há XP retroativo sem registro. O comando `/quest ID` mostra o valor antes da partida. No nível 100, não há aumento adicional de nível.

Cada nível ganho concede 25 HP máximo. Um personagem que evolui do 1 ao 100 passa de 750 a 3225 HP máximo. HP/mana atuais só recebem o acréscimo se já estavam acima de zero; subir de nível não ressuscita um incapacitado. Personagens antigos sem o novo marcador recebem o ajuste de HP pelos níveis já alcançados fora de combate; quem estiver em encontro ativo aguarda o encerramento. Bônus de dano/mana antigos não são duplicados.

| Nível | Dano ganho neste marco | Mana máxima ganha neste marco |
|---|---:|---:|
| 5 | +100 | +150 |
| 15 | +200 | +250 |
| 25 | +300 | +350 |
| 45 | +400 | +450 |
| 75 | +500 | +550 |
| 85 | +650 | +750 |
| 100 | +0 | +100 |

Os ganhos da tabela são somados ao que já foi recebido; não substituem o bônus anterior.

Os marcos NV10,20,30,60,99 concedem um crédito de aprimoramento cada. `/aprimorar` consome um crédito para acrescentar 25 ao dano do feitiço inicial. Não permite inventar uma magia arbitrária. Os seis atributos ainda chegam no máximo a 5; poderes especiais e especializações continuam fora deste incremento.

## Patentes

| Patente | Nível mínimo | Méritos pessoais acumulados |
|---|---:|---:|
| Aprendiz | 1 | 0 |
| Cavaleiro Júnior — 5ª classe | 2 | 2 |
| Cavaleiro Júnior — 4ª classe | 6 | 10 |
| Cavaleiro Júnior — 3ª classe | 10 | 20 |
| Cavaleiro Júnior — 2ª classe | 14 | 35 |
| Cavaleiro Júnior — 1ª classe | 18 | 50 |
| Cavaleiro Intermediário — 5ª classe | 21 | 75 |
| Cavaleiro Intermediário — 4ª classe | 25 | 100 |
| Cavaleiro Intermediário — 3ª classe | 29 | 130 |
| Cavaleiro Intermediário — 2ª classe | 33 | 160 |
| Cavaleiro Intermediário — 1ª classe | 37 | 200 |
| Cavaleiro Sênior — 5ª classe | 41 | 250 |
| Cavaleiro Sênior — 4ª classe | 47 | 310 |
| Cavaleiro Sênior — 3ª classe | 53 | 380 |
| Cavaleiro Sênior — 2ª classe | 59 | 460 |
| Cavaleiro Sênior — 1ª classe | 65 | 550 |
| Grande Cavaleiro Mágico | 71 | 700 |

Méritos são um requisito acumulado, não são gastos na promoção. O jogador precisa estar em esquadrão aprovado. A promoção avança uma classe por vez. O administrador valida uma missão concluída sem fuga por aquele personagem, com nível mínimo do contrato pelo menos igual à metade inteira do nível exigido para a patente (mínimo 1). A missão não pode ter sido usada em outra promoção. Depois da validação, o próprio jogador usa `/promover`.

Os IDs de até cinco vitórias recentes aparecem em `/carreira`. Apenas missões concluídas após esta atualização registram explicitamente os participantes elegíveis para as novas provas; não inferimos esse dado de missões antigas.

Pagamento de vitórias: aprendiz recebe o valor base; Júnior recebe +10%; Intermediário +25%; Sênior +50%; Grande Cavaleiro +100%. Arredonda para baixo. O bônus não acumula entre categorias. Patentes também abrem acesso às operações: nível mínimo 10 exige ao menos Júnior 5ª; 30 exige Intermediário 5ª; 50 exige Sênior 5ª; 75 exige Grande Cavaleiro. Cada jogador deve cumprir tanto nível quanto patente. Classes dentro da mesma categoria não acrescentam um bônus de dano por si só.

```text
/carreira
/validar-prova Nome do personagem | ID_DA_VITORIA
/promover
```

## Operações para sustentar a progressão

`/quests` lista 22 contratos especiais de conclusão única por esquadrão. Eles podem dar estrelas. `/quests diarias` lista 21 operações de nível 1 a 100. Diárias não dão estrelas, mas concedem XP, méritos, moedas, tesouro e fama. Cada jogador pode receber recompensa de até duas diárias por dia, e cada esquadrão só pode receber a mesma diária uma vez no dia, no horário de São Paulo. Derrotas não consomem essa cota. Não há limite diário novo para os contratos únicos ou para encontros livres.

Equipes mistas continuam permitidas. Nas diárias, a divisão coletiva e as regras de fuga são as mesmas das quests conjuntas. A cota individual é consumida para quem não fugiu. Um esquadrão que fugir integralmente não consome sua conclusão premiada. A volta de uma missão única já premiada continua bloqueada. A campanha segue com um encontro ativo por vez no grupo.

## Cargos de comando e Rei Mago

| Cargo | Requisitos mínimos | Benefício implementado |
|---|---|---|
| Vice-capitão | NV65, Sênior 1ª, 550 méritos, prova de missão NV40+, nomeação e vaga | Publicar ordens para seu esquadrão |
| Capitão | NV71, Grande Cavaleiro, 700 méritos, prova de missão NV40+, nomeação e vaga | Comando registrado do esquadrão e publicar ordens |
| Candidato à sucessão | NV91, Grande Cavaleiro, 1000 méritos e saga de sucessão validada com missão NV90+ | Elegibilidade para a sucessão |
| Rei Mago | NV100, Grande Cavaleiro, 1500 méritos, ser capitão, saga de sucessão, três vitórias em missões NV41+, prova NV90+, nomeação e vaga | Cargo único e ordens para todo o reino |

Existe no máximo um vice-capitão e um capitão jogador por esquadrão, e um Rei Mago jogador na campanha. Uma nomeação superior libera o cargo anterior. Não há rebaixamento, substituição ou demissão automática; cargos ocupados são recusados. O administrador deve validar a sucessão narrativa e a disponibilidade dos postos no mundo. A nomeação não concede dano, controle de outros personagens, itens arbitrários ou autoridade administrativa sobre o software.

```text
/validar-saga Nome | sucessao | ID_DA_VITORIA
/nomear Nome | vice-capitao | ID_DA_VITORIA
/nomear Nome | capitao | ID_DA_VITORIA
/nomear Nome | rei-mago | ID_DA_VITORIA
/ordem Proteger os moradores e patrulhar a estrada ao sul.
/ordens
```

Ordens são registros narrativos consultáveis, não obrigam ações de jogadores. `/ordens` mostra as ordens do reino e do próprio esquadrão. Esses comandos são usados no grupo de fichas. O texto de uma ordem não altera as regras do motor.

## Avaliação mágica

| Estágio a alcançar | Nível mínimo | Soma mínima dos atributos |
|---|---:|---:|
| 8 | 10 | 3 |
| 7 | 20 | 5 |
| 6 | 30 | 7 |
| 5 | 40 | 10 |
| 4 | 50 | 13 |
| 3 | 60 | 16 |
| 2 | 70 | 20 |
| 1 | 85 | 25 |
| 0 | 100 | 30 |

O estágio inicial é 9. Cada avanço exige avaliação administrativa e uma vitória cujo contrato tenha nível mínimo igual ou superior ao exigido na tabela. Cada vitória só pode ser usada uma vez nesta trilha; não é necessário gastar ou apagar méritos. Use `/avaliar-magia Nome | ID`. O estágio concede os benefícios cumulativos abaixo e é independente da promoção militar. O mesmo personagem pode ter estágio numérico modesto e ser reconhecido como arcano.

Os benefícios do estágio são permanentes e cumulativos. O estágio 9 é inicial e a progressão preserva a escala de domínio reconhecido.

| Estágio | Benefício novo |
|---:|---|
| 8 | +50 mana máxima |
| 7 | 5% de redução no custo dos feitiços |
| 6 | +50 dano mágico |
| 5 | +1 defesa mágica |
| 4 | +100 mana máxima |
| 3 | +5% de redução adicional no custo dos feitiços |
| 2 | +100 dano mágico |
| 1 | +1 precisão mágica |
| 0 | +150 dano mágico e +200 mana máxima |

No estágio 0, o total é +350 mana máxima, +300 dano mágico, 10% de redução de custo, +1 defesa mágica e +1 precisão mágica. A economia vale para ataques mágicos comuns e técnicas do grimório, arredondando o custo para cima e acumulando com a redução de quatro folhas. O ataque mágico básico usa sua fração habitual do dano. Custos próprios de disciplinas, itens e vínculos permanecem conforme suas regras. Os bônus de mana são creditados uma única vez por marco. Consulte /perfil para os valores acumulados.

## Caminho arcano

A capacidade implementada é o **Selo Arcano do elemento do personagem**, com efeito mecânico fechado. O administrador aprova a coerência narrativa da descoberta com o personagem; escolher um elemento, ser nível 100 ou ter determinada patente não concede o título.

1. **Descoberta:** `/validar-saga Nome | descoberta | ID` exige vitória real do personagem, sem fuga.
2. **Treinamento:** após descoberta, o jogador usa `/treino-arcano descrição` com pelo menos 40 caracteres em três dias distintos de São Paulo, uma vez por dia. Não concede XP extra e é separado dos treinos de atributo. Precisa atingir I≥2 e P≥2.
3. **Validação do treino:** administrador usa `/validar-saga Nome | treinamento | OUTRO_ID`, após os requisitos anteriores.
4. **Prova prática:** `/validar-saga Nome | prova-arcana | TERCEIRO_ID` exige outra vitória em contrato de nível mínimo 20 ou superior. Desbloqueia o selo. O nível 20 é uma exigência local da prova, não uma definição canônica de arcano.

Cada etapa usa uma vitória diferente e é validada apenas uma vez. A avaliação de coerência da história é do administrador; a IA narradora não concede poder por texto livre. Não é necessário ter estágio zero, cargo militar ou pacto com demônio.

| Técnica | Regra |
|---|---|
| Comando | `/acao arcana 1 descrição` no próprio turno do combate v2 |
| Alcance | 10 metros e alvo vivo |
| Custo | Ação principal e 250 mana |
| Efeito | O alvo perde seu próximo turno, sem sofrer dano pelo selo |
| Recarga pessoal | Próximo uso a partir da rodada de uso +4 |
| Proteção do alvo | Não pode receber outro selo até essa mesma rodada, mesmo de outro personagem |
| Restrições | Não funciona fora do turno, sem despertar, sem mana, fora do alcance ou com recarga ativa |

O selo não é uma autorização genérica para matar demônios, ignorar qualquer imunidade, vencer chefes ou alterar o mundo sem limites. Não foi implementado um catálogo completo de poderes arcanos personalizados, nem os demais caminhos como contratos demoníacos ou espíritos. A técnica concreta é o benefício jogável desta primeira trilha.

## Persistência e operação

O snapshot transacional `state` conserva carreira, provas, sagas, dias de treinamento, cargos e ordens. As tabelas `character_careers` e `command_offices` permitem consultar patentes, estágios, arcano e ocupantes. A projeção é atualizada junto de HP, mana, XP e histórico na mesma transação; não deve ser editada manualmente. Eventos repetidos não reaplicam avanço ou concessão. Não há preenchimento retroativo de méritos, provas ou cargos não conquistados.


Atualização de acerto: em novos encontros, o Selo Arcano também exige d20+P+treinamento contra defesa mágica. O alvo pode esquivar; mesmo se falhar, o uso consome 250 de mana, ação e recarga. Veja [Defesa de Combate](defesas-e-ficha.md).
