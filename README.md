# Grupo TECkiN — site institucional

Site e portfólio do **Grupo TECkiN** (automação de processos, sites de alta performance e soluções de IA),
construído com HTML semântico, CSS modular e JavaScript (ES Modules) — sem etapa de build e sem dependências.

---

## Como rodar localmente

O site usa módulos ES (`<script type="module">`), então precisa de um servidor local (abrir o `index.html`
direto pelo `file://` não carrega os scripts). Com Python instalado:

```bash
cd grupo-teckin
python -m http.server 5173
```

Depois abra **http://localhost:5173** no navegador. Qualquer outro servidor estático funciona
(VS Code Live Server, `npx serve`, etc.).

Para publicar, basta enviar a pasta inteira para qualquer hospedagem estática (Netlify, Vercel, GitHub Pages,
Cloudflare Pages, Hostinger…). Não há comando de build.

---

## Estrutura de arquivos

```
grupo-teckin/
├── index.html                  # Estrutura semântica de todas as seções (pt-BR)
├── assets/
│   ├── logo.svg                # Símbolo do Grupo TECkiN (usado no header, rodapé e favicon)
│   ├── logo.png                # Mesma marca em PNG 512×512 (fundo transparente)
│   ├── favicon.svg             # Ícone da aba do navegador
│   ├── og-image.png            # Imagem 1200×630 para compartilhamento (Open Graph)
│   └── equipe/                 # Coloque aqui as fotos dos colaboradores (veja LEIA-ME.txt)
├── src/
│   ├── styles/
│   │   ├── tokens.css          # Cores, tipografia, espaçamentos, movimento (edite aqui o tema)
│   │   ├── base.css            # Reset, estilos globais, utilitários e acessibilidade
│   │   ├── components.css      # Botões, status, chips, rótulos e animação de revelação
│   │   └── sections.css        # Header, hero, bento, equipe, projetos, redes e rodapé
│   └── js/
│       ├── main.js             # Ponto de entrada
│       ├── data/
│       │   ├── site.js         # E-mail de contato, navegação, índice do hero e redes sociais
│       │   ├── team.js         # Colaboradores (nome, cargo, bio, foto, links)
│       │   └── projects.js     # Projetos futuros (status, descrição, tecnologias, link)
│       └── modules/
│           ├── icons.js        # Ícones SVG inline (sem bibliotecas externas)
│           ├── render.js       # Renderiza equipe, projetos, redes e links de contato
│           ├── nav.js          # Header ao rolar, menu mobile acessível e link ativo
│           └── reveal.js       # Revelação progressiva no scroll (IntersectionObserver)
└── design-system/
    └── grupo-teckin/           # Design system gerado pela skill ui-ux-pro-max (ponto de partida)
```

---

## Como editar o conteúdo

### 1. Contato e redes sociais — `src/js/data/site.js`

```js
contactEmail: 'contato@grupoteckin.com.br',   // ⚠️ troque pelo e-mail oficial antes de publicar
```

Todos os botões **“Falar com a gente”** e o e-mail do rodapé são atualizados automaticamente a partir
desse campo. As redes sociais ficam no array `SOCIALS` (nome, texto auxiliar, URL, ícone e rótulo de
acessibilidade). Os links abrem em nova aba com `target="_blank" rel="noopener noreferrer"`.

### 2. Projetos futuros — `src/js/data/projects.js`

Cada projeto é um objeto no array `PROJECTS`. Para anunciar um projeto real, substitua um dos placeholders:

```js
{
  id: 'projeto-01',
  name: 'Nome do projeto',
  description: 'O que o projeto faz, em uma ou duas frases.',
  technologies: ['React', 'Node.js', 'OpenAI'],
  status: 'em-desenvolvimento', // 'em-desenvolvimento' | 'em-breve' | 'reservado'
  link: 'https://exemplo.com',  // ou '' enquanto não houver link público
  featured: true,               // destaca o cartão em escuro (7 colunas)
  year: '2026',                 // opcional
}
```

- `status`: define o rótulo e a cor do selo (**Em desenvolvimento**, **Em breve**, **Espaço reservado**).
- `link`: quando preenchido, o cartão mostra “Ver projeto ↗” com link externo seguro; vazio mostra “Link em breve”.
- `technologies`: aparecem como chips; enquanto a lista estiver vazia, chips tracejados de placeholder são exibidos.
- Layout: `featured: true` ocupa 7 colunas; o segundo item ocupa 5 (fechando a primeira linha); os demais
  ocupam 4 colunas cada; `status: 'reservado'` ocupa a linha inteira como um slot tracejado com marcas de corte.

### 3. Colaboradores — `src/js/data/team.js`

```js
{
  id: 'ryan-mendanha',
  name: 'Ryan Mendanha',
  role: 'Automação de processos',          // edite o cargo livremente
  bio: 'Transforma tarefas repetitivas em fluxos que rodam sozinhos…',
  initials: 'RM',
  photo: 'assets/equipe/ryan-mendanha.jpg', // vazio '' = retrato tipográfico com as iniciais
  photoAlt: 'Retrato de Ryan Mendanha',
  accent: 'cyan',                           // 'cyan' | 'soft' | 'outline'
  links: [
    { label: 'Instagram', url: 'https://instagram.com/...', icon: 'instagram' },
    { label: 'LinkedIn',  url: 'https://linkedin.com/in/...', icon: 'linkedin' },
  ],
}
```

- **Fotos:** salve em `assets/equipe/` com proporção **4:5** (recomendado 800×1000 px, JPG/WebP até ~200 KB)
  e aponte o caminho em `photo`. Enquanto `photo` estiver vazio, o cartão exibe o retrato gráfico com as iniciais.
- **Links por pessoa:** ícones disponíveis: `instagram`, `linkedin`, `github`, `mail`, `link`.
  Com `links: []`, o cartão mostra “Perfil e redes em breve”.
- Os cargos atuais são sugestões iniciais — ajuste conforme a divisão real de responsabilidades.

### 4. Marca e imagens

- `assets/logo.svg` é o símbolo oficial usado no header, no rodapé e no favicon. Para trocar, substitua o
  arquivo mantendo as proporções (quadrado). Se preferir um PNG, use `assets/logo.png` e atualize os `src`
  em `index.html`.
- Ao publicar, atualize `og:image` no `<head>` do `index.html` para a URL absoluta da imagem
  (ex.: `https://seudominio.com.br/assets/og-image.png`).

### 5. Cores, fontes e movimento — `src/styles/tokens.css`

O tema inteiro está em variáveis CSS: azul-marinho profundo (`--navy-*`), papel editorial (`--paper-*`) e
ciano da marca (`--cyan-500: #00A8D6`, com `--cyan-600: #036A8F` para texto acessível sobre fundo claro).
As fontes são **Space Grotesk** (títulos), **Inter** (texto) e **JetBrains Mono** (rótulos técnicos),
carregadas via Google Fonts com fallbacks locais.

O arquivo `design-system/grupo-teckin/MASTER.md` registra o design system gerado pela skill
`ui-ux-pro-max` (paleta navy + acento, estilo Minimalismo/Suíço, padrão Hero + Features + CTA); a paleta
final foi refinada em `tokens.css` para refletir o logo e o tom editorial off-white do briefing.

---

## Acessibilidade e movimento

- HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`), um único `h1` e hierarquia de títulos coerente.
- Link “Pular para o conteúdo”, foco visível (`:focus-visible`) em todos os controles, rótulos `aria-label` em português.
- Menu mobile com `aria-expanded`, `inert`, fechamento por `Esc`, armadilha de foco e retorno do foco ao botão.
- Contraste verificado: texto principal e secundário acima de 4,5:1; botões e selos com contraste adequado.
- `prefers-reduced-motion`: desliga animações de entrada, pulso do status, fluxo animado e rolagem suave,
  exibindo todo o conteúdo no estado final. Sem JavaScript, o conteúdo estático continua visível e legível.
- Animações leves baseadas em `opacity` e `transform`, com revelação progressiva via `IntersectionObserver`.

## Checklist antes de publicar

- [ ] Trocar `contactEmail` em `src/js/data/site.js` pelo e-mail oficial.
- [ ] Revisar cargos/bios em `src/js/data/team.js` e adicionar fotos e links de cada colaborador.
- [ ] Preencher os projetos reais em `src/js/data/projects.js`.
- [ ] Atualizar `og:image` no `index.html` para a URL absoluta.
- [ ] Testar em celular real (menu, rolagem e links externos).

---

## Publicar no GitHub Pages (grátis)

O site é 100% estático, então funciona no GitHub Pages sem nenhuma configuração extra.

### Pelo site do GitHub (sem instalar nada)

1. Crie um repositório **público** em [github.com/new](https://github.com/new) chamado `grupo-teckin` (não marque "Add a README").
2. Na página do repositório vazio, clique em **uploading an existing file**.
3. Arraste **todo o conteúdo** da pasta `grupo-teckin` (o `index.html`, `assets/`, `src/`, `design-system/`, `README.md`…) para a área de upload e confirme com **Commit changes**.
4. Vá em **Settings → Pages**; em *Build and deployment*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e clique em **Save**.
5. Em 1–2 minutos o site estará em `https://<seu-usuario>.github.io/grupo-teckin/`.
6. Edite o `index.html` pelo próprio GitHub (ícone de lápis) e troque o `og:image` para a URL absoluta: `https://<seu-usuario>.github.io/grupo-teckin/assets/og-image.png`.

### Com Git instalado (`winget install --id Git.Git -e`)

```bash
cd grupo-teckin
git init -b main
git add .
git commit -m "Site institucional do Grupo TECkiN"
git remote add origin https://github.com/<seu-usuario>/grupo-teckin.git
git push -u origin main
```

Depois é só ativar o GitHub Pages em **Settings → Pages** (branch `main`, `/ (root)`). A cada `git push` o site é atualizado automaticamente.

> O repositório público e o site do GitHub Pages ficam visíveis para qualquer pessoa — troque o e-mail placeholder antes de publicar.

