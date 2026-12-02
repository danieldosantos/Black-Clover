# Operação de contratos demoníacos

Versão inicial: 21/11/2026. Configuração: `DEVIL_CONTRACTS_ENABLED=true` nos novos combates. Estado transacional existente armazena `chars[uid].devil_pact`, relíquias e autorizações; `state.devil_rituals` guarda as execuções. Não requer processo paralelo ou provedor de IA. O catálogo fica em `catalog.json.DEVIL_CONTRACTS`.

Em Fichas, somente administradores cadastrados:

- `/autorizar-ritual Nome | DV05 | EXECUÇÃO`: exige participante livre, nível do escalão e prova real concluída/elegível de nível mínimo dez abaixo do escalão. Obrigatório para Superior e Supremo. Não concede relíquia nem contrato.
- `/validar-pacto Nome | EXECUÇÃO`: exige pacto ativo, prova inédita e execução elegível de nível mínimo de pelo menos metade do nível atual. Jogador confirma `/evoluir-pacto` após cumprir sincronização e nível.
- `/reliquia-demonio Nome | DV01 | EXECUÇÃO`: concessão narrativa de relíquia, apoiada em execução elegível e nível apropriado. Uma concessão administrativa por execução/personagem; não substitui estudos ou ritual.

Os nomes precisam ser exatos e únicos. Falta de prova, identidade inválida ou personagem ocupado rejeitam a operação. A fila normal de auditoria registra a alteração. A autorização administrativa não torna automática a vitória do ritual.

Q23–Q26 fornecem relíquias garantidas aos elegíveis após vitória; a renovação preserva escalão e categoria demoníaca. Novos encontros comuns/missões de festival com demônios têm 15%; masmorras demoníacas 10/20/30% por nível, somente na vitória final. Planos de relíquias são congelados e entregas são idempotentes, sem retomar saques de encontros anteriores.

O ritual usa `state.encounter` no canal Aventuras, com um participante e `devil_ritual`. Não cria `quest_run` e não concede recompensas. `/encerrar` mantém a permissão administrativa e encerra sem contrato. Recursos da invocação não são devolvidos. Interrupção de conexão preserva o combate no estado; ausência não produz vitória, derrota ou aceite.

Técnicas demoníacas usam a execução tática compartilhada mediante entrada interna validada, preservando defesa, resistências, reações, ação/movimento e recarga. A entrada pública `/usar` não aprende ou executa D01/D02 livremente: somente `/usar-demonio` com pacto congelado válido. Custos de HP não são dano inimigo e não disparam efeitos reativos.

Testes são locais, com personagens fictícios, RNG e relógio injetados. Nunca exercitar comandos de luta ou de concessão em fichas reais para validar uma publicação. O anúncio da atualização usa somente o Boletim configurado e precisa de confirmação `sent=1`.
