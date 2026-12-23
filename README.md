# Motor de RPG persistente no WhatsApp

Motor de campanha de RPG de mesa conduzido pelo WhatsApp: fichas de
personagem, esquadrões, missões, masmorras, duelos e economia persistentes,
com regras calculadas no servidor e estado salvo em banco de dados.
Projeto pessoal inspirado em anime de fantasia, sem assets de terceiros.

## O que o motor faz

- Fichas vinculadas ao jogador, criação de personagem, atributos e progressão.
- Esquadrões com patentes, fama e cargos administrativos.
- Combate por turnos com iniciativa, defesas, ações e reações.
- Missões em equipe, masmorras, festivais e arena de duelos com ranking.
- Economia do reino: salários, mercado, inventário, trocas e impostos.
- Dashboard administrativo com auditoria, indicadores e envios manuais.
- Narração assistida por IA (provedores remotos ou modelo local), com os
  números e recompensas calculados pelas regras antes da narrativa.

## Stack

- Node-RED (flow principal e regras em JavaScript)
- PostgreSQL (estado, histórico e auditoria em transações)
- Evolution API (integração com o WhatsApp)
- Docker Compose para a instalação independente
- Python (implementação legada e ferramentas de manutenção)

## Estrutura

| Parte | Local |
|---|---|
| Regras do jogo | `rpg/nodered/src/` |
| Dashboard | `rpg/nodered/dashboard/` |
| Testes automatizados | `rpg/nodered/tests/` |
| Instalação independente | `rpg/deploy/` |
| Documentação das regras | `rpg/docs/` |

## Configuração

As credenciais e identificadores de grupos/administradores ficam fora do
repositório, em arquivo `.env` local. Use `rpg/deploy/.env.example` como
referência das variáveis necessárias e siga o roteiro de
`rpg/deploy/README.md` para a instalação independente.

## Nota

Os livros e materiais de referência da campanha não fazem parte deste
repositório. O código aqui é o motor genérico: regras, persistência e
integração com o WhatsApp.
