# Especializações de magia

O atributo mágico define o tema; a especialização define o repertório. Fogo pode ser ofensivo, protetor ou de recuperação sem que todos recebam as mesmas técnicas. As especializações são adaptações da campanha, não categorias oficiais do anime.

## Escolha inicial

Crie a ficha com o formato habitual. Depois, em Fichas ou Páginas do Grimório, consulte e escolha:

```text
/especializacoes
/especializar destruicao
/grimorio
```

| Especialização | Três movimentos iniciais | Identidade |
|---|---|---|
| Destruição | G01 Pulso, G02 Rajada, G12 Impacto | Ataque leve, comum e concentrado |
| Proteção | G01 Pulso, G03 Escudo, G13 Guarda Aliada | Ataque leve, barreira e mitigação para aliado |
| Controle | G01 Pulso, G14 Contenção, G15 Repulsão | Ataque leve, restrição de movimento e empurrão |
| Mobilidade | G01 Pulso, G16 Passo Ágil, G17 Véu Evasivo | Ataque leve, deslocamento extra e evasão |
| Recuperação | G01 Pulso, G18 Recomposição, G19 Amparo | Ataque leve, cura e barreira leve |

A escolha principal é permanente por comando de jogador. Ela não sorteia novamente magia, folhas, espírito ou atributos. Personagens sem escolha não entram em novas aventuras ou inscrições de masmorra. Ataques comuns por `/acao` e poções continuam disponíveis conforme as regras; especialização restringe as técnicas do grimório, não remove ações básicas ou benefícios espirituais já conquistados.

## Evolução por escolhas

Nos níveis **5, 10, 20, 35, 50, 65, 80 e 100**, surge uma escolha. Use:

```text
/aprender
/tecnica G20
/aprender G20
```

G20 é uma opção de Destruição no marco 5; não é uma técnica universal. Cada marco tem duas opções por especialização. A lista mostra as opções elegíveis para sua ficha. Aprender gasta a escolha daquele marco, não ouro, XP ou créditos de aprimoramento. Não se pode trocar a escolha depois, gastar o mesmo marco duas vezes ou usar marcos antigos para comprar técnicas de níveis futuros. Ao final são três iniciais mais oito escolhas, no máximo onze técnicas.

A partir do marco 35, pode usar até **duas escolhas em uma única especialização secundária**. Cada uma substitui uma escolha principal. Cura permanece exclusiva da especialização principal Recuperação; não é possível obtê-la como secundária. Não há técnica secundária inicial gratuita.

## Regras dos efeitos

- **Cura:** somente Recuperação. Compartilha limite entre todas as versões: uma por encontro até NV34, duas do NV35 ao 79, três a partir do NV80. Exige alvo consciente e ativo; não restaura mana, revive ou antecipa alta.
- **Contenção:** acerto mágico, dano reduzido e resistência de Vigor + treino contra 10 + Poder + treino. Falha impede apenas o movimento do próximo turno. O alvo mantém sua ação e recebe imunidade a nova contenção por três rodadas após a tentativa.
- **Repulsão:** acerto mágico e resistência de Destreza + treino; falha empurra para longe, limitada aos limites do mapa. Não causa ataque extra ou perda de turno. Imunidade por três rodadas após a tentativa.
- **Guarda Aliada:** metade do dano até o início do próximo turno do aliado. Não acumula com `/acao defender`.
- **Evasão:** defesa temporária própria, compartilhando teto +2 com equipamento e fumaça. Não dá reação extra; termina no próximo turno próprio.
- **Passo:** usa ação principal para deslocamento extra; preserva o estado do movimento normal.

Cada técnica tem mana, alcance e recarga próprios. Versões do mesmo tipo compartilham a recarga; não alterne nomes/IDs para contorná-la. Técnicas ofensivas pagam custos mesmo se errarem. `/tecnica ID` mostra valores e se a técnica está aprendida.

## Nomear

```text
/batizar G12 | Lança Flamejante
```

Somente técnicas aprendidas podem ser batizadas ou usadas. O nome é cosmético, de 2 a 60 caracteres. Mesmo que o nível seja suficiente, tentar usar técnica não aprendida é recusado.

## Fichas anteriores

A migração acontece quando o personagem usa um comando fora de encontro/inscrição, com a melhoria habilitada. Preserva nível, HP, mana, XP, ouro, inventário, magia, folhas e espírito. A ficha passa a pedir uma especialização; marcos já alcançados ficam disponíveis para escolha, sem receber todas as técnicas antigas automaticamente.

Nomes antigos ficam arquivados. IDs compatíveis conservam o nome e, ao escolher a especialização, o primeiro movimento compatível pode herdar um nome antigo do mesmo tipo: por exemplo, cura antiga G04 para G18 de Recuperação ou Passo G05 para G16 de Mobilidade. A nova técnica usa suas regras atuais, não os efeitos antigos. Um encontro ou inscrição já ativo preserva o repertório legado até terminar; escolhas e migração não alteram a ficha no meio do combate.

No PostgreSQL, `character_spellbook` projeta as técnicas aprendidas e seus nomes. Exclusão administrativa remove essas linhas junto da ficha. A IA recebe a especialização e só pode sugerir técnicas autorizadas; comandos inválidos continuam sem efeito.
