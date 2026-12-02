#!/usr/bin/env python3
# Update the DESCRIPTION (theme) of every natural-affinity stage in catalog.json,
# without touching any behavioral field (features, cost, duration, reach, radius,
# upkeep, economy, target, control_cost, rule, level, name, element, id).
# This is additive/display-only: the engine reads theme for the info command only.
import json
import sys
from pathlib import Path

CATALOG = Path("/home/daniel/Documentos/Mestre whatsaap/rpg/nodered/src/catalog.json")
BACKUP = Path("/home/daniel/.hermes/cache/scratch/catalog.json.bak")

BEHAVIORAL_KEYS = (
    "features def cost duration reached radius upkeep economy target control_cost "
    "level name element id rule".split()
)

MAPPING = {
    "Fogo": {
        "Combustão": "ataques podem incendiar uma pequena área, causando queimadura temporária.",
        "Chamas Persistentes": "cria regiões incendiadas que dificultam a movimentação e causam dano enquanto ocupadas.",
        "Combustão Superior": "concentra chamas de alta temperatura, capazes de enfraquecer proteções e provocar explosões controladas.",
        "Domínio Solar": "transforma uma grande região em um campo de calor extremo, permitindo direcionar chamas e explosões contra inimigos dentro da área.",
    },
    "Água": {
        "Fluxo Manipulado": "cria correntes para empurrar, puxar ou deslocar água.",
        "Pressão Hidráulica": "utiliza jatos concentrados para romper proteções e deslocar adversários.",
        "Domínio das Marés": "controla grandes volumes de água simultaneamente, criando ondas, correntes e barreiras móveis.",
        "Oceano Soberano": "estabelece um território inundado sob controle mágico, alterando movimentação e pressão sobre os inimigos.",
    },
    "Vento": {
        "Corrente Aérea": "utiliza rajadas para deslocar-se ou empurrar alvos.",
        "Ventos Cortantes": "comprime correntes de ar em lâminas e altera trajetórias de ataques físicos.",
        "Domínio Atmosférico": "manipula correntes ascendentes, redemoinhos e pressões atmosféricas em uma região.",
        "Soberania dos Céus": "cria uma tempestade de correntes controladas, dominando trajetórias e movimentações aéreas no campo.",
    },
    "Terra": {
        "Moldagem Terrestre": "ergue pequenas estruturas e obstáculos de solo.",
        "Fortificação Terrestre": "cria muralhas, trincheiras e plataformas resistentes.",
        "Transformação Geológica": "modifica extensões do terreno, erguendo pilares e alterando rotas.",
        "Domínio Continental": "transforma uma grande região em um campo de batalha moldado pelo usuário, com estruturas e obstáculos móveis.",
    },
    "Gelo": {
        "Congelamento": "congela pequenas superfícies e reduz mobilidade.",
        "Cristalização Glacial": "cria estruturas congeladas capazes de aprisionar parcialmente adversários.",
        "Inverno Absoluto": "reduz progressivamente a temperatura de uma área, dificultando movimentos e enfraquecendo a mobilidade inimiga.",
        "Reino da Geada Eterna": "estabelece uma região glacial na qual o usuário pode criar e remodelar estruturas congeladas continuamente durante sua duração.",
    },
    "Raio": {
        "Condução Elétrica": "aplica descargas que interferem temporariamente nos movimentos.",
        "Circuito Elétrico": "conecta superfícies e alvos condutores, permitindo que descargas percorram caminhos preparados.",
        "Domínio Eletromagnético": "cria campos elétricos capazes de interferir em objetos metálicos e na concentração mágica.",
        "Rede do Deus do Trovão": "estabelece uma rede elétrica sobre o campo, permitindo descargas coordenadas e detecção de movimento por alterações na condução.",
    },
    "Plantas": {
        "Germinação": "faz brotar raízes e vegetação para criar obstáculos.",
        "Crescimento Acelerado": "produz cipós, espinhos e barreiras vegetais em sequência.",
        "Floresta Animada": "estabelece uma rede de plantas capazes de responder a comandos simultâneos.",
        "Grande Jardim Primordial": "converte uma região em um ecossistema mágico controlado, com raízes, estruturas e zonas de aprisionamento.",
    },
    "Névoa": {
        "Véu Nebuloso": "cria névoa que prejudica a visibilidade.",
        "Névoa Ilusória": "manipula densidade e silhuetas para confundir a percepção de posições.",
        "Labirinto Nebuloso": "estabelece corredores e regiões de visibilidade limitada, dificultando orientação e ataques à distância.",
        "Domínio da Névoa Infinita": "cria uma extensa área de névoa controlada, onde o usuário pode reorganizar corredores visuais e ocultar deslocamentos.",
    },
    "Areia": {
        "Areia Movediça": "torna pequenas regiões instáveis.",
        "Tempestade de Areia": "cria redemoinhos abrasivos e dificulta a visão.",
        "Mar de Dunas": "transforma o terreno em massas móveis de areia, controlando rotas e aprisionamentos.",
        "Deserto Soberano": "estabelece uma região desértica manipulável, com dunas móveis, tempestades e estruturas arenosas.",
    },
    "Cinzas": {
        "Resíduo Vulcânico": "espalha cinzas que dificultam a visão e a respiração narrativa.",
        "Cinzas Incandescentes": "converte resíduos em nuvens abrasivas e pontos de calor.",
        "Tempestade de Cinzas": "produz uma nuvem extensa que prejudica precisão e deslocamento.",
        "Cremação Cinzenta": "controla uma vasta tempestade de cinzas quentes, criando áreas perigosas e reconstruindo nuvens dispersas.",
    },
    "Fumaça": {
        "Cortina de Fumaça": "bloqueia linhas de visão.",
        "Corpo Fumegante": "dispersa parcialmente o corpo para reduzir um impacto ou escapar de um cerco.",
        "Domínio da Fumaça": "controla nuvens densas e movimenta-se entre regiões de fumaça conectadas.",
        "Mundo da Fumaça": "transforma uma extensa região em um ambiente de baixa visibilidade, com formas ilusórias e rotas de deslocamento ocultas.",
    },
    "Neve": {
        "Nevasca Leve": "cobre superfícies e reduz a mobilidade.",
        "Manto Invernal": "cria nevascas que prejudicam visão e movimentação.",
        "Avalanche Controlada": "concentra grandes massas de neve para deslocar e bloquear inimigos.",
        "Inverno Branco": "estabelece uma tempestade permanente durante a ativação, alterando o terreno e as condições de deslocamento.",
    },
    "Lama": {
        "Solo Viscoso": "dificulta movimentações em pequenas áreas.",
        "Aprisionamento Lodoso": "cria massas viscosas capazes de prender pernas e impedir deslocamentos.",
        "Pântano Vivo": "transforma uma região em terreno lodoso manipulável.",
        "Abismo de Lodo": "estabelece um grande pântano mágico com regiões de aprisionamento e deslocamento de massas viscosas.",
    },
    "Pedra": {
        "Fragmentação": "manipula fragmentos e projéteis rochosos.",
        "Formações Rochosas": "cria colunas, plataformas e barreiras de pedra.",
        "Arsenal Mineral": "controla simultaneamente diversas estruturas e projéteis rochosos.",
        "Fortaleza de Pedra Viva": "erge um complexo de estruturas rochosas móveis, controlando cobertura e trajetórias.",
    },
    "Rocha": {
        "Corpo Rochoso": "fortalece partes do corpo com uma camada mineral.",
        "Couraça Monolítica": "cria uma armadura rochosa resistente a impactos.",
        "Colosso Rochoso": "manifesta grandes membros ou uma estrutura rochosa que acompanha o usuário.",
        "Titã da Montanha": "manifesta uma gigantesca estrutura rochosa de combate, capaz de proteger uma região e executar ataques pesados.",
    },
    "Arenito": {
        "Erosão": "desgasta superfícies e proteções minerais.",
        "Desgaste Acelerado": "enfraquece progressivamente estruturas atingidas.",
        "Erosão Estrutural": "identifica e explora pontos frágeis em barreiras e construções.",
        "Desintegração Sedimentar": "provoca erosão controlada em grandes estruturas e proteções materiais, respeitando resistências mágicas.",
    },
    "Árvore": {
        "Raízes Protetoras": "cria raízes e pequenos troncos defensivos.",
        "Árvore Guardiã": "manifesta uma árvore que protege aliados próximos.",
        "Rede Arbórea": "conecta árvores mágicas para compartilhar proteção e movimentar raízes.",
        "Grande Árvore Ancestral": "manifesta uma árvore colossal que sustenta barreiras e protege uma ampla região.",
    },
    "Espinheiros": {
        "Espinhos Perfurantes": "cria espinhos para ataque e contenção.",
        "Cerca Espinhosa": "estabelece barreiras que ferem quem tentam atravessá-las.",
        "Labirinto de Espinhos": "forma corredores e estruturas espinhosas móveis.",
        "Catedral dos Espinhos": "manifesta uma grande formação espinhosa capaz de dividir o campo e aprisionar regiões.",
    },
    "Trepadeiras": {
        "Cipós de Captura": "utiliza cipós para puxar e alcançar alvos.",
        "Rede de Trepadeiras": "conecta estruturas e cria caminhos suspensos.",
        "Tecelagem Vegetal": "manipula diversas trepadeiras simultaneamente para movimentação e contenção.",
        "Domínio das Mil Trepadeiras": "estabelece uma rede vegetal extensa que permite deslocamento, captura e proteção coordenados.",
    },
    "Flores de Cerejeira": {
        "Pétalas Cortantes": "manipula pequenas pétalas mágicas.",
        "Dança das Pétalas": "cria enxames de pétalas para ataque e ocultação.",
        "Tempestade Floral": "controla grandes quantidades de pétalas em trajetórias coordenadas.",
        "Primavera Eterna": "estabelece uma região coberta por pétalas mágicas que podem ser reorganizadas em barreiras, correntes e ataques.",
    },
    "Fungos": {
        "Esporos": "produz nuvens de esporos que dificultam a percepção.",
        "Colônia Fúngica": "espalha fungos por superfícies e cria obstáculos orgânicos.",
        "Rede Micelial": "conecta colônias para detectar vibrações e transportar mana entre pontos preparados.",
        "Reino Micelial": "estabelece uma rede fúngica extensa, permitindo controle ambiental e interferência tática em regiões colonizadas.",
    },
    "Ar": {
        "Compressão Aérea": "concentra ar para gerar impulso e amortecimento.",
        "Manipulação de Pressão": "cria diferenças de pressão que deslocam objetos e adversários.",
        "Correntes de Alta Pressão": "utiliza compressão para criar barreiras e projéteis de ar.",
        "Domínio da Pressão Atmosférica": "altera a pressão em regiões determinadas, influenciando deslocamentos e ataques físicos.",
    },
    "Vórtice": {
        "Redemoinho": "cria um pequeno vórtice que puxa objetos e inimigos.",
        "Turbilhão Concentrado": "cria vórtices com maior capacidade de captura.",
        "Vórtices Múltiplos": "mantém vários redemoinhos conectados e redireciona objetos entre eles.",
        "Olho da Tempestade": "estabelece um gigantesco sistema de vórtices interligados para controlar posições e trajetórias.",
    },
}


def main():
    if not CATALOG.exists():
        print(f"ERRO: {CATALOG} não encontrado", file=sys.stderr)
        sys.exit(1)

    # Backup original
    BACKUP.parent.mkdir(parents=True, exist_ok=True)
    BACKUP.write_bytes(CATALOG.read_bytes())
    print(f"Backup em: {BACKUP}")

    data = json.loads(CATALOG.read_text(encoding="utf-8"))
    entries = data["NATURAL_AFFINITIES"]["entries"]
    print(f"Entradas naturais no catálogo: {len(entries)}")

    # Snapshot behavioral keys before editing, for later verification
    snapshot = {}
    for elem, stages in MAPPING.items():
        entry = next((e for e in entries if e.get("element") == elem), None)
        if entry is None:
            continue
        for name in stages.keys():
            stage = next((s for s in entry["stages"] if s.get("name") == name), None)
            if stage is not None:
                snapshot[(elem, name)] = {k: stage.get(k) for k in BEHAVIORAL_KEYS}

    total = 0
    for elem, stages in MAPPING.items():
        entry = next((e for e in entries if e.get("element") == elem), None)
        if entry is None:
            print(f"  AVISO: elemento '{elem}' não encontrado no catálogo", file=sys.stderr)
            continue
        for name, desc in stages.items():
            stage = next((s for s in entry["stages"] if s.get("name") == name), None)
            if stage is None:
                print(f"  AVISO: estágio '{name}' ({elem}) não encontrado", file=sys.stderr)
                continue
            if stage.get("theme") == desc:
                print(f"  [{elem:12s}] {name:26s} já atualizado (igualmente)")
                continue
            stage["theme"] = desc
            total += 1
            print(f"  [{elem:12s}] {name:26s} -> atualizado")

    print(f"Total de temas atualizados: {total}")

    CATALOG.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")

    # Re-load and verify nothing behavioral changed
    reloaded = json.loads(CATALOG.read_text(encoding="utf-8"))
    changed = 0
    for elem, stages in MAPPING.items():
        entry = next((e for e in reloaded["NATURAL_AFFINITIES"]["entries"] if e.get("element") == elem), None)
        if entry is None:
            continue
        for name, desc in stages.items():
            stage = next((s for s in entry["stages"] if s.get("name") == name), None)
            if stage is None:
                continue
            for key in BEHAVIORAL_KEYS:
                if stage.get(key) != snapshot.get((elem, name), {}).get(key):
                    changed += 1
                    print(f"  ERRO: campo comportamental '{key}' de {elem}/{name} mudou!", file=sys.stderr)
    print(f"Campos comportamentais alterados (esperado 0): {changed}")

    # Verify theme content matches exactly
    mismatch = 0
    for elem, stages in MAPPING.items():
        entry = next((e for e in reloaded["NATURAL_AFFINITIES"]["entries"] if e.get("element") == elem), None)
        if entry is None:
            continue
        for name, desc in stages.items():
            stage = next((s for s in entry["stages"] if s.get("name") == name), None)
            if stage is None:
                continue
            if stage.get("theme") != desc:
                mismatch += 1
                print(f"  ERRO: tema de {elem}/{name} não bate com o esperado", file=sys.stderr)
    print(f"Temas sem correspondência (esperado 0): {mismatch}")


if __name__ == "__main__":
    main()
