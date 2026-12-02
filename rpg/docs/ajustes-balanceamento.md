# Correções iniciais de balanceamento — 10/11/2026

Estas correções aplicam três recomendações da avaliação de 08/11/2026. Não alteram dano base, HP, XP, salários, preços, chances de portal ou recompensas da campanha. As demais propostas de calibração continuam pendentes.

## Mapa simétrico para NPCs

Encontros novos recebem a versão de mapa 1. Tanto jogadores quanto inimigos permanecem entre **−30 e +30 metros**. O planejador limita a posição antes de comparar alcance e escolher a tática; a execução também aplica o limite. Recuo de conjuradores, aproximação física, imobilização e golpes preparados respeitam a mesma faixa. Empurrões já respeitavam essas bordas. A borda não concede deslocamento extra nem transforma um alvo fora de alcance em acerto.

Encontros já salvos sem essa versão mantêm sua mecânica. Não há reposicionamento retroativo de inimigos ou alteração de resultados em andamento.

## Recompensas com recibo no extrato

Cada novo pagamento comum de aventura ou masmorra gera um recibo com sequência, quantia, origem e identificador da atividade. A contabilidade valida o total dos recibos contra a mudança real de ouro antes de confirmar o lançamento. A recompensa normal e o bônus de masmorra aparecem na mesma categoria, com os dois recibos identificados, sem duplicar moedas.

O painel Economia mostra a atividade e a origem junto da transação. Vitórias de encontros livres passam a aparecer como **Recompensa de aventura**, inclusive no nível máximo. Pagamentos de masmorra usam **Recompensa de masmorra**. Salários, festivais, compras, presentes e impostos mantêm suas categorias próprias. Divergência entre recibo e saldo causa rollback da transação.

Movimentações antigas não são reclassificadas por suposição. Ajustes legítimos continuam sendo ajustes. Os recibos recentes ficam na ficha como apoio técnico; o ledger conserva o histórico das transações.

## Risco por personagem

Use `/risco` em **Aventuras e Quests** ou **Portões da Masmorra**:

- **Durante a formação/inscrição:** mostra a faixa de níveis. Há alerta de formação desigual se a diferença for pelo menos dez níveis e o maior nível for pelo menos o dobro do menor. Não gera inimigos nem consome sorteios.
- **Depois de preparar um encontro novo:** consulta a fotografia de risco por personagem, calculada antes da iniciativa e com os valores finais dos inimigos, inclusive multiplicadores de masmorra 3. O início do combate também apresenta esse aviso.
- **Encontro anterior ao recurso:** informa que não existe diagnóstico registrado; não inventa uma análise retrospectiva.

A fotografia inclui HP inicial, nível, maior dano efetivo de um golpe após Vigor, pressão estimada se todos os inimigos focarem aquele personagem e indicação de que um golpe pode derrubá-lo. O golpe preparado de 150%, quando previsto para a criatura, entra como pico separado; não conta como um ataque extra na pressão por rodada.

### Critérios do diagnóstico

| Risco | Critério |
| --- | --- |
| Alto | O pico de um golpe alcança o HP inicial **ou** a pressão concentrada por rodada alcança 75% desse HP. |
| Elevado | Sem atingir o critério alto, o pico alcança 50% do HP inicial **ou** a pressão por rodada alcança 40%. |
| Moderado | Demais casos; não significa segurança garantida. |

A pressão soma um ataque comum de cada inimigo, ponderado pela chance de acerto contra a defesa da ficha. A análise não incorpora benefícios posteriores da rota segura e não pressupõe cura, esquiva, barreiras ou proteções temporárias e não garante que todos os ataques ocorrerão ou terão o mesmo alvo. É uma triagem conservadora de exposição, **não uma probabilidade de vitória, morte ou internação**.

O diagnóstico não muda os monstros, não altera a IA para perseguir iniciantes e não impede automaticamente equipes com níveis diferentes. O grupo pode preferir uma faixa próxima, preparar equipamentos, recuperação e suporte ou rever sua formação antes do início. Na masmorra, as fichas finais e os inimigos continuam sendo definidos após a janela de inscrição; a inscrição conserva a confirmação já combinada.

Na aba **Central do Mestre**, o plano registrado mostra o diagnóstico individual. O aviso não é repetido em todas as narrações de turno; `/risco` permite consultá-lo quando necessário. Missões de objetivos sem inimigos usam `/objetivo`, sem simulação de ataques inexistentes.

## Validação e limites

Testes cobrem as duas bordas do mapa, preservação de versões antigas, reprodução da semente 21211108, grupos NV1/NV100, ausência de consumo de aleatoriedade na consulta, recibos simples e de masmorra, nível máximo, deduplicação, rollback e conservação econômica. Os testes de integração usam banco descartável e Evolution simulada.

Ainda faltam a recalibração do modo difícil e das masmorras de elite, políticas de faixas na Arena, metas de progressão e política de emissão econômica. As estatísticas do relatório original são históricas e não foram substituídas por uma nova calibração completa nesta entrega.
