# Instalação independente de Clover

Roteiro separado da instalação existente do ERP. Não execute os comandos de inicialização como substituição de uma campanha ativa.

1. Na raiz, gere o pacote público: `python3 rpg/nodered/tools/build_flow.py`.
2. Crie segredos privados: `python3 rpg/deploy/configure.py`.
3. Revise `rpg/deploy/.env`: instância, grupos, administradores e provedores. O script não exibe segredos nem substitui arquivo existente.
4. Confira e suba o projeto:

```sh
docker compose --env-file rpg/deploy/.env -f rpg/deploy/compose.yaml config -q
docker compose --env-file rpg/deploy/.env -f rpg/deploy/compose.yaml up -d --build
```

Editor: `http://localhost:1881/admin/`. Dashboard: `http://localhost:1881/dashboard/clover`. Evolution: `http://localhost:8081`. Portas somente no loopback. São diferentes das portas usuais da instalação existente.

O PostgreSQL cria bancos e usuários separados para RPG e Evolution. O envio e os serviços de agenda começam desligados. O webhook dedicado usa `http://node_red:1880/rpg/evolution` na rede interna e o cabeçalho `x-webhook-secret`. Configure a instância e confira o recebimento antes de ativar envio.

A primeira inicialização copia variáveis para a aba. Depois, flows existentes são preservados: editar `.env` não substitui automaticamente a configuração salva no editor. Os scripts de inicialização do PostgreSQL também não alteram senhas em volumes já existentes.

As imagens e dependências correspondem à base da instalação observada; a tag Evolution pode exigir procedimentos de conexão/ativação próprios da versão. Uma extensão de ingresso aplicada manualmente dentro da Evolution não é conservada ao recriar a imagem original: consulte o manual antes de depender dessa extensão.

Leia [Manual Técnico](../docs/manual-tecnico.md) para instalação no Node-RED existente, backups, atualização, permissões e diagnóstico. A documentação também informa o alcance da validação. Não foram iniciados novos contêineres, conectados números ou enviados testes ao WhatsApp na preparação deste roteiro.
