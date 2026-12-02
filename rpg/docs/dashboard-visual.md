# Identidade visual do painel Clover

O painel em `/dashboard/clover` usa preto, verde profundo e dourado, cabeçalhos de inspiração editorial, um selo de trevo e ornamentação de círculo mágico. Os nove esquadrões têm desenhos vetoriais próprios e cores de identificação; são interpretações visuais da campanha.

A navegação reúne as 21 áreas em cinco grupos: Conselho do Reino, Cavaleiros Mágicos, Jornadas e Desafios, Tesouro e Mensagens e Administração. No desktop, o menu lateral tem rolagem própria; no celular, o botão **Seções** abre e fecha a navegação.

Símbolos são SVG incorporados ao componente, sem imagens ou fontes externas. Estilos ficam limitados ao painel RPG. O tema não altera comandos, regras ou autorização das operações. A atualização foi conferida por compilação Vue, renderização de prévias e consulta autenticada ao painel publicado.

Prévia com dados fictícios: [desktop](imagens/painel-clover-desktop.png) e [celular](imagens/painel-clover-mobile.png).

Fonte: `rpg/nodered/dashboard/panel.vue`. Após editar, gere o flow com `python3 rpg/nodered/tools/build_flow.py` e aplique a atualização conservadora do fluxo.

## Recuperação de funcionamento

Em 12/11/2026, o runtime persistente e as dependências do Dashboard 2.0 foram recuperados, mantendo as melhorias atuais. [Diagnóstico, validação e cuidados de atualização](recuperacao-dashboard-2026-11-12.md).

## Elenco oficial e criaturas

A aba NPCs contém busca e filtro dos 87 personagens oficiais, com cargos, funções, treinos e preparação de missões. Esquadrões mostra o elenco associado separadamente dos cargos dos jogadores. Bestiário contém 39 criaturas e distingue habilidades ativas de conceitos pendentes. Veja [catálogos oficiais](catalogos-oficiais.md).
