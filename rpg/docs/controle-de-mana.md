# Controle de mana: Pele e Zona

Implementação v1 local — 10/11/2026. Adaptação da campanha, com valores iniciais para acompanhamento de balanceamento. Não é uma transcrição das regras da obra. O pacote gerado precisa ser instalado para disponibilizar os comandos na campanha.

Todas as cinco especializações podem aprender. Controle não consome escolhas do grimório e não depende de patente, cargo, espírito ou folhas. Encontros anteriores sem `mana_control_version: 1` preservam suas regras.

## Aprender

Pele exige NV10. Zona exige NV60 e Pele aprendida. Fora de atividades, inscrições e formações, em Fichas ou Grimório:

```text
/controle
/controle treinar pele | Descrevo como mantenho a camada de mana durante o exercício supervisionado.
/controle aprender pele
```

Cada técnica exige três treinos narrativos em dias distintos de São Paulo, com descrição de 40–1000 caracteres, sem XP ou bônus automático. São registros de prática, não temporizadores de treino de atributos. Depois, o administrador valida mentor e evidência da prova em Fichas:

```text
/validar-controle Nome exato | pele | Nome do mentor | Evidência concreta da prova de controle realizada pelo personagem, com pelo menos quarenta caracteres.
```

A evidência é uma declaração administrativa persistida com autor e data, não uma prova certificada automaticamente pelo texto. O jogador então usa `/controle aprender pele`. Para Zona, substitua `pele` por `zona`. Não se permite validar ou aprender durante atividades, internação ou treino de atributos ativo. Validação e aprendizado não podem ser repetidos.

## Pele de Mana

`/controle usar pele` consome a ação principal e 100 mana, exigindo pelo menos 1 restante. Uma ativação por encontro. Reduz em 20% o dano físico e mágico restante após Vigor, escudos e outras proteções, arredondando a redução para baixo. A camada protege passivamente contra impactos. O dano periódico de condições segue sua regra própria. Em perigos ambientais suportáveis, mantém a redução de 50% do dano bruto.

Termina no início do quarto turno próprio seguinte à ativação. Exemplo: ativada no primeiro turno, permanece nos turnos 2, 3 e 4 e termina no início do turno 5. A redução de dano da Pele pode coexistir com o bônus de defesa do Ki. A Ferramenta de Mana Skin I10 continua concedendo apenas +1 defesa mágica; não ensina a técnica.

## Zona de Mana

`/controle usar zona` consome uma ação principal e 200 mana, exigindo pelo menos 1 restante. Uma ativação por encontro. O domínio acompanha o personagem, cobrindo até 10 m de cada lado no mapa de −30 a +30 m.

Nos dois turnos próprios seguintes, cobra 100 mana no início de cada turno. Termina no início do terceiro turno seguinte. Custo máximo: 400 mana. Se uma sustentação não puder deixar pelo menos 1 mana, a Zona termina automaticamente sem cobrar. Sustentação não recupera mana e não usa ação.

Em cada turno, escolha um único modo antes de agir ou mover. Pode escolher imediatamente após ativar a Zona, mas a ação de ativação permanece gasta. No início do turno seguinte, o modo anterior termina e deve ser escolhido novamente.

| Comando | Efeito |
|---|---|
| `/controle modo amplificacao` | +10% no dano bruto de uma técnica ofensiva do grimório contra alvos a até 10 m do usuário; arredonda para baixo |
| `/controle modo espacial 6` | Origem do feitiço na coordenada indicada; origem e alvos devem estar na Zona, e cada alvo dentro do alcance da técnica medido dessa origem |
| `/controle modo percepcao` | +1 nas duas defesas até o próximo turno próprio, compartilhando o teto combinado +2 |
| `/controle modo passo` | +4 m no movimento normal daquele turno; não concede segunda movimentação nem remove contenção |

Amplificação aplica-se aos alvos válidos de uma técnica de área; não aumenta ataques por `/acao`, afinidades, combinações, itens ou técnicas espirituais. Os bônus de dano existentes entram antes do multiplicador; Vigor e barreiras entram depois. Cada alvo continua exigindo acerto e admitindo as reações normais. O bônus não se aplica a cura, proteção ou efeitos de controle sem dano.

A origem espacial é uma coordenada fixa até o próximo turno. Se o usuário se mover, origem e alvos precisam continuar dentro da Zona no momento de conjurar. Ataques físicos e ações comuns não usam essa origem. Não existe vantagem automática por atacar “pelas costas”. O passo aéreo representa reposicionamento no mapa atual, sem voo persistente, altura ou imunidade a ataques.


## Ki e Zetten


Ki básico exige NV20. Zetten exige NV60 e Ki aprendido. Cada disciplina exige três treinos em dias distintos, validação administrativa e aprendizado em Fichas ou Grimório. Descrições de treino e prova precisam ter 40–1000 caracteres.

- `/ki treinar ki | descrição`; para Zetten substitua `ki` por `zetten`.
- `/validar-ki jogador | ki | mentor | evidência`: somente administrador em Fichas.
- `/ki aprender ki` ou `/ki aprender zetten`.
- `/ki usar basico`: consome a ação, custa zero mana e concede +1 nas defesas até o início do próximo turno próprio. Compartilha o teto de +2 com equipamentos, cobertura e controle de mana.
- `/ki usar zetten`: consome a ação e **100 mana imediatamente**, deixando pelo menos 1. Prepara +25% de dano bruto no próximo `/acao atacar` ou `/acao magia`, incluindo variantes básicas e Av. É consumido na tentativa, mesmo se errar. Não amplifica `/usar` nem combinações. Expira no início do terceiro próximo turno próprio: há dois turnos seguintes para atacar.

O ataque mantém seu alcance (2 m físico, 20 m mágico), custo habitual de mana, d20, Vigor, proteções e reações. Cada disciplina só pode ser ativada uma vez por encontro. Estado e uso persistem após reinício; encontros antigos não recebem a regra retroativamente. Ki não revela pensamentos nem garante acertos. A derrota encerra efeitos sem devolver a ativação.

Zetten é uma adaptação numérica desta campanha, separada do recorte anime até o episódio 170 usado no elenco. O funcionamento é verificável por testes; os números ainda exigem calibração em campanha.
