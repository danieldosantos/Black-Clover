# Avisos de atualização

O usuário determinou que toda atualização deste projeto deve ser anunciada no grupo configurado como `ANNOUNCEMENT_GROUP_JID` (Boletim do Reino). A autorização para esses avisos persiste; não peça novamente.

- Após concluir e validar uma atualização, publique um resumo em português do que mudou, quem é afetado e os comandos relevantes. Não anuncie trabalho incompleto como disponível.
- Use uma chave única por atualização e a fila existente; não envie anúncios aos demais canais, nem exponha segredos, infraestrutura ou históricos privados.
- Deploys via `rpg/nodered/tools/update_flow.js` exigem `announcement: {key,body}` no JSON. O script valida o destino antes do deploy e enfileira o aviso após a publicação.
- Para atualização de documento ou recurso que não exige deploy, use `rpg/nodered/tools/announce_update.js` no container Node-RED, com JSON `{key,body}`. Ele usa exclusivamente o Boletim configurado.
- Confirme `sent=1` na outbox antes de afirmar que o aviso foi enviado. Se houver falha, informe que ficou pendente; nunca repita com outra chave para forçar duplicatas.
- Para correções pequenas da mesma entrega ainda não anunciada, consolide um aviso. Se o aviso já foi enviado e há mudança relevante adicional, publique a correção com outra chave.

# Participantes autorizados

O usuário corrigiu o critério de participação: manter apenas contatos com ficha ativa no jogo, preservando a conta da Evolution necessária à operação. A lista atual de `state.chars`, com identidades telefone/LID associadas, é a referência; comunidade, avisos e OFF-TOPIC não comprovam participação ativa.

A inclusão anterior baseada na união dos membros da comunidade foi cancelada. Não retome `add_missing_members.cjs --resume` nem reinsira pessoas sem ficha com base nessa auditoria antiga. Remoção manual anterior e permanência na comunidade não autorizam reinclusão. Uma instrução futura explícita do usuário pode definir uma exceção para ingresso de novo jogador.
