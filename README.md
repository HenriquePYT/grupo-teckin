# Grupo TECkiN — site institucional

Site e portfólio do **Grupo TECkiN** (automação de processos, sites de alta performance e soluções de IA), construído com HTML semântico progressivo, CSS modular e JavaScript (ES Modules) — sem etapa de build e sem dependências externas.

---

## Como rodar localmente

O site usa módulos ES (`<script type="module">`), então precisa de um servidor local (abrir o `index.html` direto por `file://` bloqueia imports). Com Python instalado:

```bash
cd grupo-teckin
python -m http.server 5173
```

Depois abra **http://localhost:5173** no navegador.

Para publicar, basta enviar a pasta inteira para qualquer hospedagem estática (GitHub Pages, Cloudflare Pages, Netlify, Vercel…). Não há comando de build.

---

## Estrutura de arquivos

```text
grupo-teckin/
├── index.html                      # HTML progressivo completo (legível sem JS) + JSON-LD + CSP estrita
├── robots.txt                      # Política de rastreamento SEO & agentes de IA
├── sitemap.xml                     # Mapa de URL canônica
├── llms.txt                        # Resumo estruturado para LLMs e agentes
├── llms-full.txt                   # Visão completa em Markdown para agentes
├── site.webmanifest                # Manifesto PWA
├── _headers                        # Cabeçalhos HTTP de segurança (Cloudflare Pages / Netlify)
├── assets/
│   ├── logo.svg / logo.png         # Marca oficial do Grupo TECkiN
│   ├── favicon.svg / favicon.ico   # Favicons vetorial e multi-resolução
│   ├── favicon-*.png               # Ícones PNG (16, 32, 96)
│   ├── apple-touch-icon.png        # Ícone iOS (180×180)
│   ├── android-chrome-*.png        # Ícones PWA (192×192 e 512×512)
│   ├── og-image.png                # Open Graph 1200×630
│   ├── twitter-image.png           # Card Twitter/X 1200×675
│   └── equipe/                     # Fotos 4:5 dos colaboradores (veja LEIA-ME.txt)
└── src/
    ├── styles/
    │   ├── tokens.css              # Paleta claro/escuro, Obsidian Glass e curvas de movimento
    │   ├── base.css                # Reset, acessibilidade e reduced-motion seletivo
    │   ├── components.css          # Botões táteis, toggle de tema, FAQ, dialog de diagnóstico
    │   └── sections.css            # Header, Hero com simulador, Bento, Equipe, Projetos, FAQ e Rodapé
    └── js/
        ├── init.js                 # Inicialização síncrona pré-paint (sem script inline)
        ├── main.js                 # Ponto de entrada
        ├── data/
        │   ├── site.js             # E-mail, WhatsApp opcional, opções do diagnóstico e redes
        │   ├── team.js             # Colaboradores (nome, cargo, bio, foto, links)
        │   ├── projects.js         # Projetos em andamento e slots
        │   └── faq.js              # Perguntas frequentes
        └── modules/
            ├── safe-url.js         # Validador fail-closed de URLs, e-mail e WhatsApp
            ├── icons.js            # Ícones SVG inline
            ├── theme.js            # Alternância Claro / Escuro sem flash
            ├── hero-demo.js        # Simulador interativo do Hero (Automação / Sites / IA)
            ├── briefing.js         # Montador de diagnóstico rápido + copiar e-mail in-place
            ├── faq.js              # Acordeão acessível de dúvidas frequentes
            ├── render.js           # Renderização segura a partir de src/js/data/*.js
            ├── nav.js              # Header, barra de progresso GPU, menu mobile e link ativo
            └── reveal.js           # Revelação abaixo da dobra + pausa de loops fora da viewport
```

---

## Como editar o conteúdo

### 1. Contato, WhatsApp e redes — `src/js/data/site.js`

```js
contactEmail: 'contato@grupoteckin.com.br', // ⚠️ troque pelo e-mail oficial antes de publicar
whatsapp: '',                               // opcional: '5511999999999' ativa o botão de WhatsApp no Diagnóstico
```

Todos os links de contato, o botão **Copiar e-mail** no rodapé e o **Montador de Diagnóstico Rápido** leem esses dados automaticamente. Quando `whatsapp` estiver preenchido com DDI + DDD + número, o botão **Enviar no WhatsApp** aparece automaticamente no modal de diagnóstico.

### 2. Projetos — `src/js/data/projects.js`

Adicione ou substitua objetos no array `PROJECTS`. Todos os links passam pelo validador `safeUrl()` (apenas `https://` e `http://`).

### 3. Colaboradores — `src/js/data/team.js`

Salve retratos **4:5** (recomendado 800×1000 px) em `assets/equipe/` e aponte em `photo`. Enquanto `photo` estiver vazio, o cartão mostra o retrato tipográfico com as iniciais.

### 4. Perguntas frequentes — `src/js/data/faq.js`

Edite o array `FAQ_ITEMS` (e mantenha o resumo espelhado no HTML inicial de `index.html` e em `llms-full.txt` para máxima visibilidade em buscadores e agentes de IA).

---

## Segurança, Performance e Acessibilidade

- **CSP estrita sem `unsafe-inline` em scripts:** inicialização feita por `src/js/init.js` e validações de URL *fail-closed* em `src/js/modules/safe-url.js`.
- **Animações GPU-only:** transições restritas a `transform`, `opacity` e cores; `:hover` isolado em `@media (hover: hover) and (pointer: fine)`; loops contínuos pausam fora da viewport.
- **Conteúdo progressivo (`AR-READ-01`):** Equipe, Projetos, FAQ e Redes já existem no HTML inicial para leitura imediata por buscadores, agentes de IA e navegadores sem JS.
- **Tema Claro / Escuro:** contraste editorial claro+escuro como padrão, com botão de alternância instantânea no header (salvo em `localStorage`).

## Checklist antes de publicar em domínio próprio

- [ ] Trocar `contactEmail` (e opcionalmente preencher `whatsapp`) em `src/js/data/site.js`.
- [ ] Atualizar a URL do domínio em `site.js`, `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`, `JSON-LD`), `robots.txt`, `sitemap.xml`, `llms.txt` e `llms-full.txt`.
- [ ] Adicionar fotos e links dos colaboradores em `assets/equipe/` e `src/js/data/team.js`.
- [ ] Preencher os projetos reais em `src/js/data/projects.js`.
- [ ] Testar em celular real (menu, simulador, diagnóstico rápido e tema escuro).
