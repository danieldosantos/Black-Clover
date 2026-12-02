# Contexto de portais novos — 17/11/2026

Diagnóstico: portais novos sem inscritos recebiam contexto narrativo do último encontro concluído, DG-2026111520. A referência ao encontro anterior já era removida nas fases de inscrição aberta/aguardando anúncio, mas não quando o portal passava a vazio. Os avisos factuais estavam corretos; a narração repetia a derrota e a internação antigas de Trevor.

Correção: eventos do relógio de masmorras só produzem contexto de encontro quando o ID do portal atual corresponde ao dungeon_run do encontro. Avisos de portais independentes não herdam sessão, participantes, oponentes ou histórico de combate anterior. Abertura de combate novo e registro da derrota corrente continuam válidos. O encontro antigo é preservado para histórico.

Testes: dungeon-context (portal vazio, fases de inscrição, falha de entrega, sessão nova e derrota corrente), story (8 casos) e dungeon-waves passaram. Validação repetida em memória nos quatro nós publicados. Sem mensagens de teste, alterações de ficha ou mudanças no resultado da masmorra. Backup: /data/rpg-backups/flows-before-dungeon-portal-context-isolation-1794957375034.json.
