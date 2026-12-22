/**
 * Grupo TECkiN — renderização das seções dinâmicas.
 * Todo o conteúdo vem de src/js/data/*.js; aqui só cuidamos de montar o HTML.
 */

import { SITE, HERO_INDEX, SOCIALS } from '../data/site.js';
import { TEAM } from '../data/team.js';
import { PROJECTS, PROJECT_STATUS } from '../data/projects.js';
import { ICONS, icon } from './icons.js';

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

/** Monta o link mailto a partir das configurações de site.js */
export function mailtoHref() {
  return `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(SITE.contactSubject)}`;
}

function isExternal(url = '') {
  return /^https?:\/\//i.test(url);
}

function externalAttrs(url) {
  return isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : '';
}

/* ------------------------------------------------------------------ */
/* Hero — índice de frentes                                            */
/* ------------------------------------------------------------------ */

function renderHeroIndex() {
  const list = document.querySelector('[data-hero-index]');
  if (!list) return;

  list.innerHTML = HERO_INDEX.map(
    (item) => `
    <li>
      <a class="hero__index-row" href="#a-ideia" aria-label="${esc(item.label)}: ${esc(item.note)}">
        <span class="hero__index-num" aria-hidden="true">${esc(item.num)}</span>
        <span class="hero__index-name">${esc(item.label)}</span>
        <span class="hero__index-note">${esc(item.note)}</span>
        ${icon('arrowUpRight', 'hero__index-arrow')}
      </a>
    </li>`
  ).join('');
}

/* ------------------------------------------------------------------ */
/* Colaboradores                                                       */
/* ------------------------------------------------------------------ */

function memberPortrait(person) {
  const accent = ['cyan', 'soft'].includes(person.accent) ? ` member__placeholder--${person.accent}` : '';
  const index = TEAM.indexOf(person) + 1;

  const media = person.photo
    ? `<img src="${esc(person.photo)}" alt="${esc(person.photoAlt || `Retrato de ${person.name}`)}" width="800" height="1000" loading="lazy" decoding="async">`
    : `<div class="member__placeholder${accent}" role="img" aria-label="Espaço reservado para a foto de ${esc(person.name)} — retrato em breve">
         <span class="member__initials" aria-hidden="true">${esc(person.initials)}</span>
         <span class="member__hint" aria-hidden="true">Retrato em breve</span>
       </div>`;

  return `
    <figure class="member__portrait">
      ${media}
      <span class="member__index" aria-hidden="true">${String(index).padStart(2, '0')} / ${String(TEAM.length).padStart(2, '0')}</span>
    </figure>`;
}

function memberLinks(person) {
  const links = Array.isArray(person.links) ? person.links.filter((l) => l && l.url) : [];

  if (!links.length) {
    return '<li class="member__soon">Perfil e redes em breve</li>';
  }

  return links
    .map((link) => {
      const label = esc(link.label || 'Link');
      const aria = isExternal(link.url) ? `${label} de ${esc(person.name)} (abre em nova aba)` : `${label} de ${esc(person.name)}`;
      return `<li>
        <a class="member__link" href="${esc(link.url)}"${externalAttrs(link.url)} aria-label="${aria}">
          ${icon(link.icon || 'link')}
          <span>${label}</span>
        </a>
      </li>`;
    })
    .join('');
}

function renderTeam() {
  const grid = document.querySelector('[data-team-grid]');
  if (!grid) return;

  grid.innerHTML = TEAM.map(
    (person, i) => `
    <article class="member" data-reveal="panel" style="--i: ${i}">
      ${memberPortrait(person)}
      <div class="member__info">
        <div class="member__heading">
          <h3 class="member__name">${esc(person.name)}</h3>
          <p class="member__role">${esc(person.role)}</p>
        </div>
        <p class="member__bio">${esc(person.bio)}</p>
        <ul class="member__links" aria-label="Links de ${esc(person.name)}">
          ${memberLinks(person)}
        </ul>
      </div>
    </article>`
  ).join('');
}

/* ------------------------------------------------------------------ */
/* Projetos futuros                                                    */
/* ------------------------------------------------------------------ */

function projectSpanClass(project, index) {
  if (project.status === 'reservado') return 'project--wide';
  if (project.featured) return 'project--featured';
  if (index === 1) return 'project--half';
  return 'project--third';
}

function projectTech(technologies = []) {
  const list = Array.isArray(technologies) ? technologies.filter(Boolean) : [];
  const empty = Math.max(0, 3 - list.length);

  return [
    ...list.map((tech) => `<li class="chip">${esc(tech)}</li>`),
    ...Array.from({ length: empty }, () => '<li class="chip chip--empty" aria-hidden="true">Tecnologia</li>'),
  ].join('');
}

function projectLink(project) {
  if (project.link) {
    return `<a class="project__link" href="${esc(project.link)}"${externalAttrs(project.link)} aria-label="Ver o projeto ${esc(project.name)}${isExternal(project.link) ? ' (abre em nova aba)' : ''}">
      <span>Ver projeto</span>${icon('arrowUpRight', 'icon--arrow')}
    </a>`;
  }

  return `<span class="project__link project__link--soon">${icon('link')}<span>Link em breve</span></span>`;
}

function renderProjects() {
  const grid = document.querySelector('[data-projects-grid]');
  if (!grid) return;

  if (!PROJECTS.length) {
    grid.innerHTML = '<p class="projects__empty">Novos projetos em breve.</p>';
    return;
  }

  grid.innerHTML = PROJECTS.map((project, i) => {
    const status = PROJECT_STATUS[project.status] || PROJECT_STATUS['em-breve'];
    const spanClass = projectSpanClass(project, i);
    const isReserved = project.status === 'reservado';

    return `
    <article class="project ${spanClass}${isReserved ? ' project--reserved' : ''}" data-reveal="panel" style="--i: ${i}">
      <header class="project__head">
        <span class="project__index">Projeto ${String(i + 1).padStart(2, '0')}${project.year ? ` · ${esc(project.year)}` : ''}</span>
        <span class="status status--${status.tone}">
          <span class="status__dot" aria-hidden="true"></span>${esc(status.label)}
        </span>
      </header>

      <div class="project__body">
        <h3 class="project__title">${esc(project.name)}</h3>
        <p class="project__desc">${esc(project.description)}</p>
      </div>

      <footer class="project__foot">
        <ul class="project__tech" aria-label="${isReserved ? 'Tecnologias (a definir)' : 'Tecnologias'}">
          ${projectTech(project.technologies)}
        </ul>
        ${projectLink(project)}
      </footer>
    </article>`;
  }).join('');
}

/* ------------------------------------------------------------------ */
/* Redes sociais                                                       */
/* ------------------------------------------------------------------ */

function renderSocials() {
  const list = document.querySelector('[data-social-list]');
  if (!list) return;

  list.innerHTML = SOCIALS.map(
    (social, i) => `
    <li class="social__item" data-reveal style="--i: ${i}">
      <a class="social__row" href="${esc(social.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(social.actionLabel || `Abrir ${social.name} do Grupo TECkiN em nova aba`)}">
        <span class="social__icon">${icon(social.icon)}</span>
        <span class="social__body">
          <span class="social__name">${esc(social.name)}</span>
          <span class="social__meta">${esc(social.meta)}</span>
        </span>
        <span class="social__go">${icon('arrowUpRight')}</span>
      </a>
    </li>`
  ).join('');
}

/* ------------------------------------------------------------------ */
/* Contato & ano                                                       */
/* ------------------------------------------------------------------ */

function hydrateContacts() {
  const href = mailtoHref();

  document.querySelectorAll('[data-contact-link]').forEach((el) => {
    el.setAttribute('href', href);
  });

  document.querySelectorAll('[data-contact-email]').forEach((el) => {
    el.setAttribute('href', href);
    el.textContent = SITE.contactEmail;
  });
}

function setYear() {
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

/* ------------------------------------------------------------------ */
/* Entrada                                                             */
/* ------------------------------------------------------------------ */

export function renderAll() {
  hydrateContacts();
  renderHeroIndex();
  renderTeam();
  renderProjects();
  renderSocials();
  setYear();
}

export { ICONS };
