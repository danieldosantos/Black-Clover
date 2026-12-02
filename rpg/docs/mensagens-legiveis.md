# Mensagens legíveis no WhatsApp

A apresentação de saída separa a narração em **Cena** e os dados confirmados em **Registro do RPG**. Parágrafos longos de prosa são separados entre frases completas. Não há resumo automático, truncamento de fatos ou mensagens adicionais.

Nos turnos compactos, rodada e vez vêm primeiro, seguidas por **Adversários**, **Equipe** e **Próximo**. Opções de reação e técnicas ficam em linhas separadas. `/status` continua oferecendo o quadro completo. O bloco original de ação/movimento é substituído junto do quadro para não repetir instruções.

Exemplo de apresentação (dados ilustrativos):

```text
*Cena*
A chama atinge o guardião. Ele permanece de pé.

*Registro do RPG*
Trevor causa 375 ao alvo 1.

*Rodada 2 · vez de Trevor*

*Adversários*
Alvo 1: Guardião | HP 345/720 | posição 6 m

*Equipe*
Trevor
HP 750/750 | Mana 825/950

Ação: usada | Movimento: livre.
*Próximo:* envie /fim sozinho para encerrar seu turno, ou use seu movimento se disponível.

/status: detalhes e iniciativa.
```

Comandos, exemplos com `|`, URLs, listas e blocos de código mantêm sua sintaxe. O formatador não altera o corpo persistido na fila nem os recursos do personagem. Reenvios com narrativa em cache usam a mesma apresentação. Menus interativos continuam sendo enviados como botões.

Validação: testes de apresentação, payload Evolution simulado, cache, menus interativos, compilação de todos os nós Function e regressão das regras. Nenhuma mensagem de teste enviada aos grupos.
