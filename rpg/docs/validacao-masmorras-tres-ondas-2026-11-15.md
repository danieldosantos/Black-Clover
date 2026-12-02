# Masmorras com três ondas — 15/11/2026

Implementação publicada nos quatro nós de regras do Node-RED (203 nós no flow). Novas expedições de todos os níveis usam sala 1, sala 2 e sala 3 com boss acompanhado de inimigos. Após limpar salas intermediárias, o primeiro participante consciente que permaneceu confirma `/avancar`. O comando não pula inimigos. Sem recuperação automática: ficha, recursos, condições, recargas, Av e limites da expedição permanecem. A iniciativa e posições são organizadas na nova sala. Confirmações narrativas antigas são descartadas no avanço.

As ondas e o saque são congelados na formação. IDs de novos inimigos são atribuídos sem colisão com invocações anteriores. Salas intermediárias não premiam; a última exige derrotar boss e demais inimigos para revelar e distribuir o tesouro uma única vez. Derrota e cancelamento não premiam. Sem ninguém consciente para prosseguir, a expedição encerra sem travar a inscrição seguinte. Encontros anteriores mantêm o comportamento antigo.

Validação: dungeon-waves (três níveis, persistência após serialização, HP/mana/Av/recarga, bloqueios, liderança, morte do boss sem limpar a onda, derrota, cancelamento, incapacidade total, recompensa única, ataque real pelo comando e compatibilidade antiga); dungeons (14 casos + agenda); story (8 casos); items; spirits; weapon-arsenal (8 cenários, 72 ataques); awakening-channel; turn-presentation; guidance; guidance-consistency. Livro do Jogador regenerado e separação dos dois PDFs validada: 116 páginas do jogador e 24 técnicas.

Backups operacionais:
- `/data/rpg-backups/flows-before-dungeon-three-waves-v-1794774911543.json`
- `/data/rpg-backups/flows-before-dungeon-waves-incapacity-guard-1794774996647.json`

Nenhuma masmorra real foi aberta ou modificada manualmente para testes, nem mensagem de teste enviada aos grupos. Os coeficientes de ondas estão documentados em `grupos/portoes-da-masmorra.md`; dimensionamento é estimativa e não garante vitória.
