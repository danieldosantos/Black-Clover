# Elenco oficial e bestiário — entrega de 12/11/2026

O sistema contém 87 NPCs oficiais e 39 criaturas, incluindo as 14 novas (B26–B36 e B38–B40). O intervalo sem B37 é preservado. Os catálogos são sincronizados com PostgreSQL sem apagar registros externos.

O elenco usa o anime até o episódio 170. A disponibilidade dos mentores segue uma continuidade alternativa da campanha. NPCs memoriais ou restritos não oferecem serviços públicos. Cargos canônicos não ocupam os cargos conquistados pelos jogadores.

## Dashboard

Em **NPCs**, busque nome, cargo ou treinamento e filtre por esquadrão. Cada personagem apresenta cargo, função, localização, disponibilidade, atributos, escolas e serviços avançados. “Preparar missão” leva à revisão do comando administrativo; os requisitos de formação e as recompensas do contrato existente continuam valendo.

Em **Esquadrões**, abra “Personagens oficiais deste esquadrão”. Em **Bestiário**, busque nome ou ID. Cada criatura apresenta faixa de nível, habitat e habilidade executada. “Conceito adicional pendente” conserva o texto criativo anterior e o distingue das regras ativas.

## Serviços do elenco

- `/npcs-oficiais [esquadrão ou nome]`: elenco e funções.
- `/formacao BC_ID`: serviços do personagem.
- `/treinar-com BC_ID CURSO | descrição`: atributos (uma hora, dois por dia), Pele/Zona/Ki (três dias), espírito ou arcano, conforme o mentor e os requisitos existentes.
- `/aprender-com BC_ID GXX`: técnica da escola ensinada, respeitando nível, escolhas permanentes e limite de escola secundária.
- `/missao-npc BC_ID`: contrato atual; `/iniciar-missao-npc BC_ID`: início por administrador em Aventuras.
- `/prova-mentor Jogador | BC_ID | pele ou zona | ID_EXECUCAO`: exige três dias com o mentor e missão dele concluída com participação elegível. Depois, `/controle aprender pele|zona`.

Resultados de missões atualizam confiança uma única vez. O narrador recebe somente informações públicas dos NPCs vinculados à cena. Treinos não concedem poderes canônicos exclusivos, contratos espirituais ou recompensas fora das regras.

## Regras e limites

[Ki/Zetten](ki.md) tem regra única: Zetten custa 100 mana na preparação, consome a ação e oferece +25% bruto no próximo ataque comum, com uso único e prazo de dois turnos seguintes. A disciplina exige aprendizado próprio. Essa é uma adaptação da campanha separada do recorte do elenco.

As 14 criaturas são selecionáveis pelo motor e possuem estatísticas congeladas, ataques, reações e habilidades do sistema existente (ataque normal, guarda, investida ou descarga preparada). Ressurreição, cura especial, veneno, voo com altitude e ações extras descritos em alguns conceitos **não estão implementados**. Os conceitos originais foram preservados em `proposed_ability`; não se deve aplicá-los como automação pronta. O relatório de balanceamento continua distinguindo correções entregues e calibração pendente.

## Verificação e publicação

Testes de regressão do motor e compilação Vue passaram. Testes novos exercitam os 87 registros, vínculos de esquadrão, restrições de mentores, treinos, prova administrativa, confiança idempotente, início de missão e geração de encontros com cada uma das 14 criaturas. Ki/Zetten foi testado com aprendizado, custos, dano, expiração e exclusão de técnicas de grimório.

A integração completa passou em Node-RED, PostgreSQL e Redis descartáveis, com Evolution simulada. Nenhuma mensagem de teste foi enviada ao WhatsApp real. A implantação conservadora alterou 14 nós, preservou variáveis e manteve `SEND_ENABLED=false`. A consulta ao banco ativo confirmou 39 criaturas e 87 NPCs. Backup de flow: `/data/rpg-backups/flows-before-official-catalog-1794525945094.json`.

O PDF foi regenerado a partir das mesmas fontes. A associação de complementos editoriais passou a usar títulos, evitando que a inclusão de capítulos deslocasse regras para capítulos errados.

A checagem no navegador do serviço ativo confirmou 87 cartões, busca por Yami, filtro dos 15 membros do Touro Negro, busca por B33, expansão do conceito pendente e renderização em larguras de 1440 e 390 pixels, sem erros JavaScript. O texto extraído do PDF contém os 87 identificadores e as 14 novas criaturas, sem a afirmação contraditória de Zetten sem mana.
