# Comandos por grupo

Tudo o que aparece em `/menu` → **📚 Todos os comandos**, na mesma ordem. O que está entre chaves é perguntado pelo menu, um campo por vez. Seções “Admin” só aparecem para administradores cadastrados.

Arquivo gerado por `node rpg/tools/build_command_catalog.js`; não edite à mão. O teste `nodered/tests/menu-coverage.test.js` falha se um comando aceito por um grupo ficar fora do menu.

## 🍀 Fichas e Esquadrões

**Minha ficha**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Registrar história: `/historia {historia}`
- Informar sexo do personagem: `/sexo {sexo}`
- Redistribuir atributos iniciais: `/redistribuir {atributo1} {atributo2} {atributo3}`
- Histórico de alterações: `/historico`
- Meu alinhamento: `/alinhamento`
- Descansar: `/descansar`
- Inventário: `/inventario`
- Equipamentos: `/equipamentos`
- Equipar item: `/equipar {equipavel}`
- Desequipar item: `/desequipar {espaco}`
- Ver traje e defesas: `/traje`
- Escolher traje: `/traje {traje}`
- Abrir baú de premiação: `/abrir-bau {bau}`
- Minhas caixas de Natal: `/caixas`
- Abrir caixa de Natal: `/abrir-caixa`

**Criação e regras da ficha**

- Criar personagem: `/criar`
- Atributos: `/atributos`
- Magias disponíveis: `/elementos`
- Modelos de ficha: `/modelos`
- Tipos de ataque: `/ataques`
- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`
- Bestiário: `/bestiario`
- Ficha de uma criatura: `/criatura {criatura}`

**Treinos e mentores**

- Treino em andamento: `/treino`
- Treinar atributo: `/treinar {atributo} {treino}`
- Treinar com mentor: `/treinar-com {npc} {curso} | {treino}`
- Aprender técnica com mentor: `/aprender-com {npc} {aprendivel}`
- Mentores oficiais: `/npcs-oficiais`
- Mentores por esquadrão: `/npcs-oficiais {esquadrao}`
- Cursos de um mentor: `/formacao {npc}`
- Missão de um mentor: `/missao-npc {npc}`
- Treinar Pele ou Zona de Mana: `/controle treinar {controle} | {treino}`
- Treinar Ki ou Zetten: `/ki treinar {ki} | {treino}`
- Aprender Ki ou Zetten: `/ki aprender {ki}`

**Magia e especialização**

- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Magias combinadas: `/combinacoes`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Escolas de especialização: `/especializacoes`
- Escolher especialização: `/especializar {especializacao}`
- Técnicas para aprender: `/aprender`
- Aprender técnica: `/aprender {aprendivel}`
- Rever técnica de marco antigo: `/rever-tecnica {marco} {revisao}`
- Aprimorar feitiço: `/aprimorar`
- Trilha de Antimagia: `/antimagia`

**Carreira e esquadrão**

- Minha carreira: `/carreira`
- Requisitos de promoção: `/promover`
- Salário: `/salario`
- Meu esquadrão: `/esquadrao`
- Lista de esquadrões: `/esquadroes`
- Pedir ingresso em esquadrão: `/esquadrao {esquadrao}`
- Ranking dos esquadrões: `/ranking`
- Ordens vigentes: `/ordens`
- Publicar uma ordem: `/ordem {ordem}`
- Tesouro do Reino: `/tesouro`
- Minha carteira: `/gastos`

**Despertar e Selo Arcano**

- Meus despertares: `/despertar`
- Próxima missão de despertar: `/despertar missao`
- Resumo do arco pessoal: `/arco-pessoal`
- Escolher bônus do despertar: `/despertar {bonus}`
- Treino arcano: `/treino-arcano {treino}`

**Espíritos**

- Meu espírito: `/espirito`
- Técnicas espirituais: `/tecnicas-espirituais`
- Mentoria de Dríade: `/mentoria`
- Treino espiritual: `/treino-espiritual {treino}`

**Pactos demoníacos**

- Entidades e escalões: `/demonios`
- Detalhes de uma entidade: `/demonio {demonio}`
- Minhas relíquias: `/reliquias`
- Meu pacto: `/pacto`
- Meus estudos proibidos: `/estudo-proibido`
- Preparar ritual: `/preparar-ritual {demonio}`
- Aceitar proposta de pacto: `/aceitar-pacto {termos}`
- Recusar proposta de pacto: `/recusar-pacto`
- Treino demoníaco: `/treino-demonio {treino}`
- Evoluir o pacto: `/evoluir-pacto`
- Romper o pacto: `/romper-pacto confirmar`

**Profissões e materiais**

- Minha profissão: `/profissao`
- Conhecer as profissões: `/profissoes`
- Escolher profissão: `/profissao {profissao}`
- Trocar de profissão: `/trocar-profissao {profissao} confirmar`
- Escolher ramo: `/ramo-profissao {ramo}`
- Coletar materiais: `/coletar {coleta}`
- Fabricar receita: `/fabricar {receita}`
- Iniciar um trabalho: `/trabalhar {trabalho}`
- Recolher trabalho pronto: `/recolher`
- Cancelar trabalho: `/cancelar-trabalho confirmar`
- Recolher materiais guardados: `/recolher-materiais`
- Receitas: `/receitas`
- Locais de coleta: `/locais-coleta`
- Lista de materiais: `/materiais`

**Eventos**

- Calendário de eventos: `/eventos`
- Detalhes de um evento: `/evento {evento}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

**Admin: jogadores**

- Aprovar esquadrão: `/aprovar-esquadrao {solicitante}`
- Nomear para um cargo: `/nomear {jogador} | {cargo} | {execucao}`
- Dar alta da Enfermaria: `/alta-admin {internado}`
- Dar alta a todos: `/restfull`
- Pedir exclusão de ficha: `/delete {jogador}`
- Confirmar exclusão de ficha: `/delete confirmar {codigo}`

**Admin: punições**

- Lista de punições: `/punicoes`
- Punições de um jogador: `/punicoes {jogador}`
- Suspender jogador: `/punir {jogador} | {dias} | {motivo}`
- Pedir banimento: `/banir {jogador} | {motivo}`
- Confirmar banimento: `/banir confirmar {codigo}`
- Revogar punição: `/revogar-punicao {punicao} | {motivo}`

**Admin: provas e vínculos**

- Validar prova de patente: `/validar-prova {jogador} | {execucao}`
- Avaliar estágio de magia: `/avaliar-magia {jogador} | {execucao}`
- Validar etapa de saga: `/validar-saga {jogador} | {saga} | {execucao}`
- Validar prova de Ki: `/validar-ki {jogador} | {ki} | {mentor} | {evidencia}`
- Conceder Antimagia: `/conceder-antimagia {jogador} | {referencia}`
- Autorizar afinidade restrita: `/autorizar-afinidade {jogador} | {restrita} | {tetoafinidade} | {regra} | {prova}`
- Revogar afinidade restrita: `/revogar-afinidade {jogador} | {restrita} | {regra}`
- Vincular espírito: `/vincular-espirito {jogador} | {espirito} | {execucao}`
- Validar evolução de espírito: `/validar-espirito {jogador} | {execucao}`
- Liberar espírito: `/liberar-espirito {jogador} | {motivo}`
- Validar mentoria de Dríade: `/validar-mentoria {jogador} | {execucao}`
- Autorizar ritual: `/autorizar-ritual {jogador} | {demonio} | {execucao}`
- Conceder relíquia: `/reliquia-demonio {jogador} | {demonio} | {execucao}`
- Validar prova de pacto: `/validar-pacto {jogador} | {execucao}`

## 📜 Páginas do Grimório

**Meu grimório**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Magias combinadas: `/combinacoes`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Nomear técnica: `/batizar {tecnica} | {nome}`

**Aprender técnicas**

- Escolas de especialização: `/especializacoes`
- Escolher especialização: `/especializar {especializacao}`
- Técnicas para aprender: `/aprender`
- Aprender técnica: `/aprender {aprendivel}`
- Rever técnica de marco antigo: `/rever-tecnica {marco} {revisao}`

**Treinos e mentores**

- Treinar com mentor: `/treinar-com {npc} {curso} | {treino}`
- Aprender técnica com mentor: `/aprender-com {npc} {aprendivel}`
- Mentores oficiais: `/npcs-oficiais`
- Mentores por esquadrão: `/npcs-oficiais {esquadrao}`
- Cursos de um mentor: `/formacao {npc}`
- Missão de um mentor: `/missao-npc {npc}`
- Treinar Pele ou Zona de Mana: `/controle treinar {controle} | {treino}`
- Treinar Ki ou Zetten: `/ki treinar {ki} | {treino}`
- Aprender Ki ou Zetten: `/ki aprender {ki}`

**Espíritos**

- Meu espírito: `/espirito`
- Técnicas espirituais: `/tecnicas-espirituais`
- Mentoria de Dríade: `/mentoria`

**Pactos demoníacos**

- Entidades e escalões: `/demonios`
- Detalhes de uma entidade: `/demonio {demonio}`
- Minhas relíquias: `/reliquias`
- Meu pacto: `/pacto`
- Meus estudos proibidos: `/estudo-proibido`
- Preparar ritual: `/preparar-ritual {demonio}`
- Aceitar proposta de pacto: `/aceitar-pacto {termos}`
- Recusar proposta de pacto: `/recusar-pacto`
- Treino demoníaco: `/treino-demonio {treino}`
- Evoluir o pacto: `/evoluir-pacto`
- Romper o pacto: `/romper-pacto confirmar`

**Condições e criaturas**

- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`
- Ficha de uma criatura: `/criatura {criatura}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## ⚔️ Aventuras e Quests

**Quests e expedições**

- Quests para mim: `/quests`
- Mais quests: `/quests proxima`
- Quests diárias: `/quests diarias`
- Todas as quests: `/quests todas`
- Quests bloqueadas: `/quests bloqueadas`
- Histórico de quests: `/quests historico`
- Detalhes de uma quest: `/quest {quest}`
- Selecionar quest: `/selecionar {quest}`
- Fila de expedições: `/fila`
- Entrar numa expedição: `/entrar {expedicao}`
- Entrar na formação tradicional: `/entrar`
- Sair da formação: `/sair`
- Cancelar expedição: `/cancelar-expedicao {expedicao}`
- Risco da formação: `/risco`
- Ranking dos esquadrões: `/ranking`
- Lista de esquadrões: `/esquadroes`

**Eventos e caixas**

- Calendário de eventos: `/eventos`
- Detalhes de um evento: `/evento {evento}`
- Inscrever-me num evento: `/inscrever-evento {evento}`
- Entrar na fila de atividade: `/participar-evento {evento} {atividade}`
- Sair de um evento: `/sair-evento {evento}`
- Minhas caixas de Natal: `/caixas`
- Abrir caixa de Natal: `/abrir-caixa`

**Cena, mapa e sessão**

- Situação do encontro: `/status`
- Falar ou narrar na cena: `/cena {cena}`
- Ameaças especiais: `/ameacas`
- Zonas do mapa: `/zonas`
- Terreno da cena: `/mapa`
- Desativar núcleo do chefe: `/interagir nucleo {alvo}`
- Desfazer foco de controle: `/interagir foco {alvo}`
- Risco da formação: `/risco`
- Memória pública: `/memoria`
- Registrar rumor: `/rumor {registro}`
- Confirmar ação sugerida: `/confirmar`
- Cancelar ação sugerida: `/cancelar`
- Situação e política da sessão: `/sessao`
- Resumo da sessão: `/sessao resumo`
- Pausar a sessão: `/sessao pausar`
- Retomar a sessão: `/retomar`
- Aceitar política proposta: `/sessao aceitar {proposta}`
- Recusar política proposta: `/sessao recusar {proposta}`

**NPCs e mentores**

- NPCs conhecidos aqui: `/npcs`
- Detalhes de um NPC: `/npc {npccena}`
- Conversar com um NPC: `/dialogar {npccena}`
- Fazer uma promessa: `/prometer {npccena} | {compromisso}`
- Mentores oficiais: `/npcs-oficiais`
- Mentores por esquadrão: `/npcs-oficiais {esquadrao}`
- Cursos de um mentor: `/formacao {npc}`
- Missão de um mentor: `/missao-npc {npc}`

**Meu personagem**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Inventário: `/inventario`
- Equipamentos: `/equipamentos`
- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Magias combinadas: `/combinacoes`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Tipos de ataque: `/ataques`
- Trilha de Antimagia: `/antimagia`
- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`
- Bestiário: `/bestiario`
- Ficha de uma criatura: `/criatura {criatura}`

**Pactos demoníacos**

- Entidades e escalões: `/demonios`
- Detalhes de uma entidade: `/demonio {demonio}`
- Minhas relíquias: `/reliquias`
- Meu pacto: `/pacto`
- Meus estudos proibidos: `/estudo-proibido`
- Preparar ritual: `/preparar-ritual {demonio}`
- Aceitar proposta de pacto: `/aceitar-pacto {termos}`
- Recusar proposta de pacto: `/recusar-pacto`
- Treino demoníaco: `/treino-demonio {treino}`
- Evoluir o pacto: `/evoluir-pacto`
- Romper o pacto: `/romper-pacto confirmar`
- Invocar entidade no ritual: `/ritual-amarracao {demonio}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

**Admin: aventuras**

- Iniciar próxima expedição: `/iniciar`
- Iniciar uma expedição: `/iniciar {expedicao}`
- Iniciar quest tradicional: `/iniciar-quest {quest}`
- Iniciar missão de mentor: `/iniciar-missao-npc {npc}`
- Encerrar o encontro: `/encerrar`
- Perigo ambiental: `/ambiente-mana {perigo} {intensidade} {danoambiente} {letalidade}`
- Remover perigo ambiental: `/ambiente-mana remover`
- Classificar inimigo: `/classificar-inimigo {alvo} | {classe}`
- Registrar fato público: `/fato {registro}`
- Propor política de sessão: `/sessao propor {modo} {ausencia} {minutos} {entrega}`

**Admin: eventos**

- Abrir edição extra: `/abrir-evento {festival}`
- Iniciar atividade de evento: `/iniciar-evento {evento} {atividade} {faixa}`
- Definir orçamento: `/orcamento-evento {evento} {orcamento}`
- Encerrar inscrições: `/encerrar-evento {evento}`

## 🗝️ Portões da Masmorra

**Portal e expedição**

- Situação do portal: `/masmorra`
- Entrar no portal aberto: `/start`
- Risco da formação: `/risco`
- Descansar entre salas: `/descansar`

**Cena, mapa e sessão**

- Situação do encontro: `/status`
- Falar ou narrar na cena: `/cena {cena}`
- Ameaças especiais: `/ameacas`
- Zonas do mapa: `/zonas`
- Terreno da cena: `/mapa`
- Desativar núcleo do chefe: `/interagir nucleo {alvo}`
- Desfazer foco de controle: `/interagir foco {alvo}`
- Risco da formação: `/risco`
- Memória pública: `/memoria`
- Registrar rumor: `/rumor {registro}`
- Confirmar ação sugerida: `/confirmar`
- Cancelar ação sugerida: `/cancelar`
- Situação e política da sessão: `/sessao`
- Resumo da sessão: `/sessao resumo`
- Pausar a sessão: `/sessao pausar`
- Retomar a sessão: `/retomar`
- Aceitar política proposta: `/sessao aceitar {proposta}`
- Recusar política proposta: `/sessao recusar {proposta}`

**NPCs e mentores**

- NPCs conhecidos aqui: `/npcs`
- Detalhes de um NPC: `/npc {npccena}`
- Conversar com um NPC: `/dialogar {npccena}`
- Fazer uma promessa: `/prometer {npccena} | {compromisso}`
- Mentores oficiais: `/npcs-oficiais`
- Mentores por esquadrão: `/npcs-oficiais {esquadrao}`
- Cursos de um mentor: `/formacao {npc}`
- Missão de um mentor: `/missao-npc {npc}`

**Meu personagem**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Inventário: `/inventario`
- Equipamentos: `/equipamentos`
- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Magias combinadas: `/combinacoes`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Tipos de ataque: `/ataques`
- Entidades e escalões: `/demonios`
- Detalhes de uma entidade: `/demonio {demonio}`
- Minhas relíquias: `/reliquias`
- Meu pacto: `/pacto`
- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`
- Bestiário: `/bestiario`
- Ficha de uma criatura: `/criatura {criatura}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

**Admin: masmorra**

- Abrir portal: `/criar-masmorra {portal}`
- Incluir jogador na masmorra: `/adicionar-masmorra {jogador}`
- Encerrar o encontro: `/encerrar`
- Perigo ambiental: `/ambiente-mana {perigo} {intensidade} {danoambiente} {letalidade}`
- Remover perigo ambiental: `/ambiente-mana remover`
- Classificar inimigo: `/classificar-inimigo {alvo} | {classe}`
- Registrar fato público: `/fato {registro}`
- Propor política de sessão: `/sessao propor {modo} {ausencia} {minutos} {entrega}`

## 🛒 Mercado do Reino

**Loja e catálogo**

- Loja do Reino: `/loja`
- Arsenal de armas: `/arsenal`
- Catálogo de itens: `/catalogo-itens`
- Detalhes de um item: `/item {item}`
- Comprar item: `/comprar {comprar} {quantidade}`
- Vender item à loja: `/vender {vender} {quantidade}`

**Trocas e presentes**

- Propostas de troca: `/trocas`
- Trocar item por ouro: `/trocar {outro} | {negociavel} {quantidade} | ouro {ouro}`
- Trocar item por item: `/trocar {outro} | {negociavel} {quantidade} | {pedido} {quantidade2}`
- Presentear com item: `/presentear {outro} | {negociavel} {quantidade}`
- Enviar ouro: `/enviar-ouro {outro} | {ouro}`
- Aceitar proposta: `/aceitar-troca {trocarecebida}`
- Recusar proposta: `/recusar-troca {trocarecebida}`
- Cancelar minha proposta: `/cancelar-troca {trocaenviada}`

**Profissões e materiais**

- Minha profissão: `/profissao`
- Conhecer as profissões: `/profissoes`
- Escolher profissão: `/profissao {profissao}`
- Trocar de profissão: `/trocar-profissao {profissao} confirmar`
- Escolher ramo: `/ramo-profissao {ramo}`
- Coletar materiais: `/coletar {coleta}`
- Fabricar receita: `/fabricar {receita}`
- Iniciar um trabalho: `/trabalhar {trabalho}`
- Recolher trabalho pronto: `/recolher`
- Cancelar trabalho: `/cancelar-trabalho confirmar`
- Recolher materiais guardados: `/recolher-materiais`
- Receitas: `/receitas`
- Locais de coleta: `/locais-coleta`
- Lista de materiais: `/materiais`

**Minha mochila**

- Inventário: `/inventario`
- Equipamentos: `/equipamentos`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Abrir baú de premiação: `/abrir-bau {bau}`
- Tesouro do Reino: `/tesouro`
- Minha carteira: `/gastos`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## ⛪ Igreja

**Relações e casamento**

- Minhas relações: `/relacao`
- Relação com alguém: `/relacao {outro}`
- Meu casamento: `/casamento`
- Pedir em casamento: `/casar {outro} | {alianca}`
- Aceitar pedido: `/aceitar-casamento {pedidorecebido}`
- Recusar pedido: `/recusar-casamento {pedidorecebido}`
- Cancelar meu pedido: `/cancelar-casamento`

**Meu personagem**

- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

## ⚔️ Arena de Duelos

**Duelos e ranking**

- Como funciona a Arena: `/arena`
- Ranking: `/rank-arena`
- Outra página do ranking: `/rank-arena {pagina}`
- Meu desempenho: `/arena-perfil`
- Histórico de duelos: `/duelos`
- Detalhes de um duelo: `/duelo {duelo}`
- Desafiar jogador: `/desafiar {outro}`
- Aceitar desafio: `/aceitar-duelo {desafiorecebido}`
- Recusar desafio: `/recusar-duelo {desafiorecebido}`
- Cancelar meu desafio: `/cancelar-duelo {desafioenviado}`

**Duelo em andamento**

- Situação do duelo: `/status`
- Falar ou narrar na cena: `/cena {cena}`
- Desistir do duelo: `/desistir-duelo`
- Situação e política da sessão: `/sessao`
- Resumo da sessão: `/sessao resumo`
- Pausar a sessão: `/sessao pausar`
- Retomar a sessão: `/retomar`
- Aceitar política proposta: `/sessao aceitar {proposta}`
- Recusar política proposta: `/sessao recusar {proposta}`

**Meu personagem**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Inventário: `/inventario`
- Equipamentos: `/equipamentos`
- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Magias combinadas: `/combinacoes`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Entidades e escalões: `/demonios`
- Detalhes de uma entidade: `/demonio {demonio}`
- Minhas relíquias: `/reliquias`
- Meu pacto: `/pacto`
- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

**Admin: Arena**

- Encerrar duelo: `/encerrar-duelo`
- Propor política de sessão: `/sessao propor {modo} {ausencia} {minutos} {entrega}`

## ✨ Clover - Despertar

**Meu despertar**

- Etapas e requisitos: `/despertar`
- Próxima missão: `/despertar missao`
- Resumo do arco pessoal: `/arco-pessoal`
- Iniciar despertar: `/iniciar-despertar`
- Escolher bônus da etapa: `/despertar {bonus}`

**Batalha em andamento**

- Situação da batalha: `/status`
- Avançar à próxima fase: `/avancar`
- Falar ou narrar na cena: `/cena {cena}`
- Encerrar a vez: `/fim`
- Poupar o rival: `/despertar poupar`
- Finalizar o rival: `/despertar finalizar`
- Ameaças especiais: `/ameacas`
- Zonas do mapa: `/zonas`
- Terreno da cena: `/mapa`
- Desativar núcleo do chefe: `/interagir nucleo {alvo}`
- Desfazer foco de controle: `/interagir foco {alvo}`
- Risco da batalha: `/risco`
- Memória pública: `/memoria`
- Situação e política da sessão: `/sessao`
- Resumo da sessão: `/sessao resumo`
- Pausar a sessão: `/sessao pausar`
- Retomar a sessão: `/retomar`
- Aceitar política proposta: `/sessao aceitar {proposta}`
- Recusar política proposta: `/sessao recusar {proposta}`

**Meu personagem**

- Ficha completa: `/ficha`
- Meu perfil e progresso: `/perfil`
- Nível e requisitos: `/nivel`
- Meu grimório: `/grimorio`
- Detalhes de uma técnica: `/tecnica {tecnica}`
- Meu atributo mágico: `/magia`
- Afinidade do atributo: `/afinidade`
- Controle de mana: `/controle`
- Ki e Zetten: `/ki`
- Tipos de ataque: `/ataques`
- Meu pacto: `/pacto`
- Lista de condições: `/condicoes`
- Detalhes de uma condição: `/condicao {condicao}`

**Ajuda e guias**

- Minha próxima etapa: `/passos`
- Ajuda deste grupo: `/ajuda`
- Grupos do reino: `/canais`
- Regras da campanha: `/regras`

**Admin: despertar**

- Encerrar a missão: `/encerrar`
- Propor política de sessão: `/sessao propor {modo} {ausencia} {minutos} {entrega}`

## 🏦 Clover - Banco

**Conta**

- Saldo: `/saldo-banco`
- Extrato: `/extrato-banco`
- Depositar ouro: `/depositar {ouro}`
- Sacar ouro: `/sacar {ouro}`
- Ajuda do Banco: `/ajuda`

**Mega da Virada**

- Edição e prêmio: `/mega`
- Comprar bilhetes: `/comprar-bilhete {bilhetes}`
- Meus bilhetes: `/meus-bilhetes`
