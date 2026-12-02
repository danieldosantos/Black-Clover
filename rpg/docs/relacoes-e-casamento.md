# Relações e casamento

Crie o grupo **⛪ Clover — Igreja do Reino**, adicione o número da Evolution e configure `CHURCH_GROUP_JID` no painel administrativo. O grupo é opcional enquanto não estiver conectado; os outros grupos continuam funcionando.

## Sexo na ficha

Novos personagens devem informar `masculino` ou `feminino`:

```text
/criar Akira | masculino | Fogo | P I M
/criar Yuna | feminino | P I M
```

O segundo exemplo sorteia a magia. Grimório e chances de espírito continuam usando as regras existentes. O sexo não muda atributos, sorteios ou dano. Fichas antigas podem registrar `/sexo masculino` ou `/sexo feminino` uma única vez no grupo de fichas, fora de encontros e inscrições, sem recriar o personagem.

## Como ganhar relação

Cada vitória conjunta em aventura, quest ou masmorra concede **1 ponto para cada par de personagens de sexos opostos** que participou, não fugiu e está vivo ao final. Uma quest é uma única atividade: não soma também como aventura. Derrotas, cancelamentos, inscrições sem conclusão e mensagens não rendem pontos. Vitórias passadas não são contabilizadas retroativamente. Um participante internado pode receber o ponto da vitória, mas não concede bônus enquanto estiver na enfermaria.

Os pontos são persistidos no PostgreSQL, com identificação da atividade para impedir duplicação. `/relacao` lista as relações; `/relacao Yuna` consulta um par. A meta de **500 pontos representa 500 vitórias conjuntas**, sem aceleração por dificuldade ou esquadrão.

## Casar na igreja

Ambos devem estar vivos, fora da enfermaria, fora de encontros e inscrições, solteiros e com sexo oposto informado na ficha. O proponente envia:

```text
/casar Yuna | ouro
```

O pedido informa um código, por exemplo `C000001`. Somente o destinatário pode aceitar ou recusar, no mesmo grupo, em até dez minutos:

```text
/aceitar-casamento C000001
/recusar-casamento C000001
```

O remetente pode usar `/cancelar-casamento`. O casamento só acontece após o aceite; os requisitos são verificados novamente. A confirmação gera um único anúncio com os nomes do casal no Boletim do Reino. `/casamento` consulta o vínculo. Nomes duplicados exigem o ID exato do personagem.

## Bônus e encerramento

Cada cônjuge recebe **+2 na jogada de ataque físico e mágico** quando ambos estão presentes e ativos no mesmo encontro. Não aumenta o dano, defesa, XP ou ouro. Fuga, zero HP/mana, internação ou ausência do parceiro retiram o bônus imediatamente. O bônus também vale para técnicas e itens que fazem jogadas de ataque.

Morte encerra o vínculo. Exclusão administrativa apaga as relações, pedidos e registros de casamento envolvendo o personagem, além de remover o vínculo da ficha do parceiro. Não há comando de divórcio nesta versão.


## Alianças e custo da cerimônia

Além de 500 pontos de relação, o casamento exige pagamento único pelo personagem que faz o pedido:

| Escolha | Custo total | Celebração |
|---|---:|---|
| `/casar Nome \| ouro` | 1.000 moedas de ouro | Aliança de ouro e cerimônia tradicional |
| `/casar Nome \| diamante` | 2.500 moedas de ouro | Aliança de diamante e cerimônia de gala |

O pacote de diamante já inclui a gala. O valor é informado no pedido e descontado somente quando o destinatário aceita. O saldo é conferido novamente no aceite: se faltar ouro, não há casamento nem cobrança. Recusar, cancelar ou deixar expirar não cobra nada. A escolha fica registrada no casamento e em `/casamento`; alianças são símbolos do vínculo, sem item negociável nem bônus adicional. Ambos os pacotes mantêm o mesmo +2 nas jogadas de ataque quando o casal está junto e ativo. A gala gera um anúncio detalhado com decoração, entrada solene, alianças de diamante e banquete, sem conceder recompensas materiais. Casamentos anteriores permanecem válidos sem cobrança retroativa; pedidos antigos precisam ser refeitos com a escolha da aliança.

## Casais no painel

Abra a aba **Casamentos** no dashboard para consultar os casais, tempo de união em dias/horas/minutos, data da cerimônia, tipo de aliança, celebração, custo e pontos de relação. Pesquise pelo nome ou desmarque “Somente casamentos ativos” para ver uniões encerradas por falecimento; nesses casos, a duração termina na data do óbito. Atualiza junto do painel, aproximadamente a cada dez segundos.
