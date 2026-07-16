# Ambar-nu-Falmar — site

Site do mundo de RPG dark fantasy **Ambar-nu-Falmar**: uma landing imersiva pra atrair jogadores + um guia de regras completo. Estático (HTML/CSS/JS puro, sem build), hospedado no GitHub Pages.

## Estrutura

```
.
├── index.html      # landing (mundo, temas, sistema, povos, classes, eras)
├── regras.html     # guia de regras completo
├── styles.css      # tema dark fantasy (ink + brasa/ouro + frio)
├── script.js       # nav, reveal, vitrine de temas
└── .nojekyll
```

## Design

- Fontes: **Cinzel** (display) + **Spectral** (corpo) + JetBrains Mono (dados)
- Paleta: negro quente, brasa/ouro (Fênix), acento frio (Psônen) e sangue (Abismo)
- Cada seção tem um layout próprio: vitrine interativa (temas), manifesto numerado (sistema), codex (povos), lista compacta (classes), timeline (eras)
- Progressive enhancement: o conteúdo aparece mesmo sem JavaScript

## Rodar localmente

```bash
python3 -m http.server 8100
# http://localhost:8100
```

## Publicar

Push no branch `main`; o GitHub Pages reconstrói sozinho.

> Nota: a landing é voltada a jogadores e evita spoilers do mundo. O lore completo (com os mistérios) vive no repositório separado de worldbuilding.
