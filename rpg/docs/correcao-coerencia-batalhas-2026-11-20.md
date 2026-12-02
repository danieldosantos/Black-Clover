# Correção de coerência das batalhas — 20/11/2026

A descrição pública de combates versão 2 passa a usar resultados confirmados e o estado atual do motor. A camada de envio reaplica essa proteção inclusive ao conteúdo em cache. Falas opcionais de inimigos não podem declarar efeitos, recursos ou ações novos. Cenas livres continuam sem efeitos mecânicos.

O auxílio reconhece dúvidas de comando e intenções de movimento/ataque. Coordenadas explícitas podem gerar propostas com confirmação; frases vagas não executam ações silenciosamente. O painel apresenta ações básicas e reações realmente disponíveis, conforme atributos, Av e mana. Quando nenhuma reação é legal, explica antes de resolver o ataque.

Novas quests restringem inimigos por categoria do objetivo, além de nível e habitat. Foram acrescentados três perfis adaptativos com poderes básicos para cobrir as faixas necessárias: B41 construto de patrulha, B42 saqueador veterano e B43 fera de mana errante. A formação continua congelada; não há recálculo das batalhas anteriores ou alteração retroativa de recompensas.

Validação: regressões de combate, diálogos, narração, apresentação, quests, bestiário, masmorras, técnicas, itens, profissões, recompensas e eventos. O teste battle-coherence reproduz as falhas encontradas e verifica 32 formações temáticas entre NV1 e NV100, sem rede, provedores de IA ou execução de comandos reais de jogadores.
