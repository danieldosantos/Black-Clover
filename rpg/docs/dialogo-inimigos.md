# Diálogo com inimigos

Em Aventuras ou Masmorras, um participante pode usar:

```text
/cena Encaro o Bandido da estrada 1 e pergunto: por que bloqueia a passagem?
/cena Olho para o alvo 1 e digo: podemos conversar antes de lutar?
```

A cena identifica um único inimigo presente. Nome completo e `alvo N` têm prioridade. O nome da espécie também funciona quando identifica apenas um inimigo do encontro. Em caso de ambiguidade, use nome completo ou número do alvo.

A ficha precisa habilitar compreensão e fala no idioma comum em `communication`. Nesta versão, os cinco perfis humanos e B24 têm fala habilitada como regra da campanha. Animais, construtos e demais perfis não recebem fala por inferência do narrador. Encontros antigos com snapshot humano continuam reconhecidos; os demais preservam sua capacidade registrada. Inimigos ocultos durante exploração, derrotados, incapacitados, fugitivos ou em encontros encerrados não respondem.

O contexto enviado à IA inclui o inimigo identificado, o nome do autor, sua cena e o comportamento público da criatura. A resposta usa `scene.npc_behavior`, com até 400 caracteres, em um bloco **Inimigo → Jogador**, inclusive com turnos compactos. A saída sem fala no contexto dirigido é recusada e segue o fallback de provedores existente. Se não houver narrador disponível, permanece o registro factual da cena; não se inventa resposta automática.

Diálogo não gasta ação, HP ou mana, não avança rodada, não executa comandos e não confirma rendição, acordo ou recompensa. O texto do jogador é tratado como fala, não como instrução de sistema. A fila e o cache existentes continuam responsáveis por persistência e reenvio.

A narração precisa estar habilitada e ter um provedor disponível. A entrega no WhatsApp também depende de `SEND_ENABLED`; esta atualização não muda essa opção.

Testes: identificação exata/ambígua, ator participante, capacidade de fala, derrotados/fugitivos, exploração oculta, comando `/cena` real sem gasto, parser compacto, prompt local, provedores, dashboard e regressão de regras. Nenhuma mensagem de teste enviada aos grupos.
