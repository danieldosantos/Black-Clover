# Validação do arsenal — 15/11/2026

Implementado e publicado: 24 armas W01–W24; +1 de acerto físico; dados adicionais 1d4, 1d6, 1d8, 1d10, 1d12 e 2d6. Catálogo total: 67 itens. Regras em `arsenal-armas-brancas.md`.

## Verificação do motor

- Oito cenários específicos aprovados, incluindo 72 ataques de catálogo (24 armas × básico, comum e acelerado).
- Compra, revenda, equipamento, requisitos, alcance inválido, bloqueio de troca em combate e equipamentos inválidos.
- Erros e ataques mágicos sem dano adicional; encontros anteriores preservados.
- Dados depois de Zetten, antes das reduções; Vigor pode absorver tudo.
- Dois dados individuais de 2d6 e reutilização da resolução sem nova rolagem.
- Arena com dado persistido no ataque pendente, esquiva e barreira.
- Regressões aprovadas: itens, básicos, Arena, ranking e anúncios da Arena, masmorras, despertares, defesa, condições mágicas, combinações, orientação por canal, trocas, relacionamentos e efeitos mágicos v2.

O teste antigo de anúncios da Arena esperava derrota por mana zero. A mesma falha foi reproduzida usando as funções do flow anterior à alteração. A expectativa foi corrigida para a regra já vigente: mana zero permite continuar lutando fisicamente e não anuncia derrota.

## Publicação

Atualização conservadora de cinco nós, com configurações preservadas. Backup do flow: `/data/rpg-backups/flows-before-weapon-arsenal-1794712170041.json`.

Simulação em memória nos quatro agentes publicados: espada longa W12, Força 1, resultado 8 no d8, acerto +4 e 258 de dano bruto; 24 armas e 104 propriedades mágicas presentes em todos. Nenhum jogador real foi alterado pela simulação.

Cadastro SQL confirmado com 67 itens e 24 armas. A inicialização do flow não havia atualizado a tabela, então os 24 registros foram inseridos em transação parametrizada, com backup prévio em `/data/rpg-backups/item-catalog-before-arsenal-1794712318801.json`. Itens anteriores e dados dos jogadores foram preservados.

Painel disponível, 11 canais configurados, moderação ativa e fila sem entregas pendentes ou falhas após a publicação. Não foi enviado anúncio aos grupos.

## PDFs

- Manual ampliado: 186 páginas.
- Livro do Jogador ilustrado: 190 páginas.
- Ambos: 30 divisões e 517 links; catálogo de 67 itens, texto pesquisável e nenhum bloco de texto fora da página.
- Tabela do arsenal na página 120 do Livro do Jogador conferida visualmente.
- Versões anteriores preservadas em `arquivo/antes-arsenal-2026-11-15/`.
