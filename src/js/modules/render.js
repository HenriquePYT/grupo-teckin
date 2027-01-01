/**
 * Grupo TECkiN — renderização e hidratação das seções dinâmicas.
 * Todo conteúdo vem de src/js/data/*.js e passa por validação de URL fail-closed.
 */

import { SITE, SOCIALS, BRIEFING_OPTIONS } from '../data/site.js';
import { TEAM } from '../data/team.js';
import { PROJECTS, PROJECT_STATUS } from '../data/projects.js';
import { FAQ_ITEMS } from '../data/faq.js';
import { ICONS, icon } from './icons.js';
import { safeUrl, isExternalHttp, safeEmail } from './safe-url.js';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

export function mailtoHref() {
  const email = safeEmail(SITE.contactEmail);
  if (!email) return '#contato';
  return `mailto:${email}?subject=${encodeURIComponent(SITE.contactSubject)}`;
}

function externalAttrs(url) {
  return isExternalHttp(url) ? ' target="_blank" rel="noopener noreferrer"' : '';
}

function arrowConveyor() {
  const svg =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
  return `<span class="arrow-conveyor" aria-hidden="true">${svg}${svg}</span>`;
}

/* ------------------------------------------------------------------ */
/* Colaboradores                                                       */
/* ------------------------------------------------------------------ */

function memberPortrait(person) {
  const accent = ['cyan', 'soft'].includes(person.accent)
    ? ` member__placeholder--${person.accent}`
    : '';
  const photoUrl = safeUrl(person.photo, { allowRelative: true, allowHash: false });
  const badge = person.frontBadge
    ? `<span class="member__badge">${esc(person.frontBadge)}</span>`
    : '';

  const media = photoUrl
    ? `<img src="${esc(photoUrl)}" alt="${esc(person.photoAlt || `Retrato de ${person.name}`)}" width="800" height="1000" loading="lazy" decoding="async">`
    : `<div class="member__placeholder${accent}" role="img" aria-label="Retrato tipográfico de ${esc(person.name)}">
         <span class="member__initials" aria-hidden="true">${esc(person.initials)}</span>
         <span class="member__hint" aria-hidden="true">Foto em breve</span>
       </div>`;

  return `
    <figure class="member__portrait" data-spotlight>
      ${media}
      ${badge}
    </figure>`;
}

function memberLinks(person) {
  const links = Array.isArray(person.links)
    ? person.links
        .map((l) => ({
          ...l,
          safeHref: safeUrl(l?.url, { allowMailto: true, allowRelative: false, allowHash: false }),
        }))
        .filter((l) => l.safeHref)
    : [];

  const directAction = person.front
    ? `<li>
        <button class="member__cta" type="button" data-open-briefing data-briefing-front="${esc(person.front)}">
          <span>${esc(person.ctaLabel || 'Diagnosticar frente')}</span>
          ${arrowConveyor()}
        </button>
      </li>`
    : '';

  const externalList = links
    .map((link) => {
      const label = esc(link.label || 'Link');
      const external = isExternalHttp(link.safeHref);
      const aria = external
        ? `${label} de ${esc(person.name)} (abre em nova aba)`
        : `${label} de ${esc(person.name)}`;
      return `<li>
        <a class="member__link" href="${esc(link.safeHref)}"${externalAttrs(link.safeHref)} aria-label="${aria}">
          ${icon(link.icon || 'link')}
          <span>${label}</span>
        </a>
      </li>`;
    })
    .join('');

  return directAction + externalList;
}

function renderTeam() {
  const grid = document.querySelector('[data-team-grid]');
  if (!grid) return;

  grid.innerHTML = TEAM.map(
    (person) => `
    <article class="member" data-reveal="panel">
      ${memberPortrait(person)}
      <div class="member__info">
        <div class="member__heading">
          <h3 class="member__name">${esc(person.name)}</h3>
          <p class="member__role">${esc(person.role)}</p>
        </div>
        <p class="member__bio">${esc(person.bio)}</p>
        <ul class="member__links" aria-label="Contato e links de ${esc(person.name)}">
          ${memberLinks(person)}
        </ul>
      </div>
    </article>`
  ).join('');
}

/* ------------------------------------------------------------------ */
/* Projetos                                                            */
/* ------------------------------------------------------------------ */

function projectSpanClass(project, index) {
  if (project.status === 'reservado') return 'project--wide';
  if (project.featured) return 'project--featured border-beam on-dark';
  if (index === 1) return 'project--half';
  return 'project--third';
}

function projectTech(project) {
  const list = Array.isArray(project.technologies) ? project.technologies.filter(Boolean) : [];
  if (!list.length) {
    const label = esc(project.emptyTechLabel || 'Stack no lançamento');
    return `<li class="chip chip--empty">${label}</li>`;
  }
  return list.map((tech) => `<li class="chip">${esc(tech)}</li>`).join('');
}

function projectLink(project) {
  const href = safeUrl(project.link, { allowRelative: false, allowHash: false });
  if (href) {
    return `<a class="project__link" href="${esc(href)}"${externalAttrs(href)} aria-label="Ver o projeto ${esc(project.name)}${isExternalHttp(href) ? ' (abre em nova aba)' : ''}">
      <span>Ver projeto</span>${icon('arrowUpRight', 'icon--arrow')}
    </a>`;
  }

  if (project.ctaAction === 'briefing') {
    return `<button class="btn btn--sm" type="button" data-open-briefing data-magnetic>
      <span>${esc(project.ctaLabel || 'Montar diagnóstico')}</span>
      ${arrowConveyor()}
    </button>`;
  }

  return `<span class="project__link project__link--soon">${icon('link')}<span>Link no lançamento</span></span>`;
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
    const isActive = status.tone === 'active';
    const metaLabel = [project.category, project.year].filter(Boolean).join(' · ') || 'Projeto';
    const stagesMarkup = project.featured
      ? `<ul class="project__stages" aria-label="Etapas do projeto">
          <li class="project__stage project__stage--done">✓ Arquitetura</li>
          <li class="project__stage project__stage--now">● Construção</li>
          <li class="project__stage">Lançamento</li>
        </ul>`
      : '';

    return `
    <article class="project ${spanClass}${isReserved ? ' project--reserved' : ''}" data-reveal="panel"${isActive ? ' data-ambient' : ''}${project.featured ? ' data-spotlight' : ''}>
      <header class="project__head">
        <span class="project__index">${esc(metaLabel)}</span>
        <span class="status status--${status.tone}">
          <span class="status__dot" aria-hidden="true"></span>${esc(status.label)}
        </span>
      </header>

      <div class="project__body">
        <h3 class="project__title">${esc(project.name)}</h3>
        <p class="project__desc">${esc(project.description)}</p>
        ${stagesMarkup}
      </div>

      <footer class="project__foot">
        <ul class="project__tech" aria-label="${isReserved ? 'Frentes disponíveis' : 'Tecnologias'}">
          ${projectTech(project)}
        </ul>
        ${projectLink(project)}
      </footer>
    </article>`;
  }).join('');
}

/* ------------------------------------------------------------------ */
/* Perguntas frequentes (FAQ)                                          */
/* ------------------------------------------------------------------ */

function renderFaq() {
  const list = document.querySelector('[data-faq-list]');
  if (!list || !FAQ_ITEMS.length) return;

  list.innerHTML = FAQ_ITEMS.map(
    (item, index) => `
    <article class="faq__item" data-faq-item>
      <h3 class="faq__heading">
        <button
          class="faq__trigger"
          type="button"
          data-faq-trigger
          id="faq-btn-${esc(item.id)}"
          aria-expanded="${index === 0 ? 'true' : 'false'}"
          aria-controls="faq-panel-${esc(item.id)}"
        >
          <span class="faq__question">${esc(item.question)}</span>
          <span class="faq__icon" aria-hidden="true">${icon('plus')}</span>
        </button>
      </h3>
      <div
        class="faq__panel"
        id="faq-panel-${esc(item.id)}"
        role="region"
        aria-labelledby="faq-btn-${esc(item.id)}"
        data-faq-panel
      >
        <div class="faq__panel-inner">
          <p class="faq__answer">${esc(item.answer)}</p>
        </div>
      </div>
    </article>`
  ).join('');
}

/* ------------------------------------------------------------------ */
/* Opções do Montador de Diagnóstico                                   */
/* ------------------------------------------------------------------ */

function renderBriefingOptions() {
  const frontsEl = document.querySelector('[data-briefing-fronts]');
  const goalsEl = document.querySelector('[data-briefing-goals]');

  if (frontsEl) {
    frontsEl.innerHTML = BRIEFING_OPTIONS.fronts.map(
      (front, idx) => `
      <button
        class="pill-option${idx === 0 ? ' is-selected' : ''}"
        type="button"
        data-pill-value="${esc(front)}"
        aria-pressed="${idx === 0 ? 'true' : 'false'}"
      >${esc(front)}</button>`
    ).join('');
  }

  if (goalsEl) {
    goalsEl.innerHTML = BRIEFING_OPTIONS.goals.map(
      (goal, idx) => `
      <button
        class="pill-option pill-option--wide${idx === 0 ? ' is-selected' : ''}"
        type="button"
        data-pill-value="${esc(goal)}"
        aria-pressed="${idx === 0 ? 'true' : 'false'}"
      >${esc(goal)}</button>`
    ).join('');
  }
}

/* ------------------------------------------------------------------ */
/* Redes sociais                                                       */
/* ------------------------------------------------------------------ */

function renderSocials() {
  const list = document.querySelector('[data-social-list]');
  if (!list) return;

  list.innerHTML = SOCIALS.map((social) => {
    const href = safeUrl(social.url, { allowRelative: false, allowHash: false });
    if (!href) return '';

    return `
    <li class="social__item" data-reveal>
      <a class="social__row" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(social.actionLabel || `Abrir ${social.name} do Grupo TECkiN em nova aba`)}">
        <span class="social__icon">${icon(social.icon)}</span>
        <span class="social__body">
          <span class="social__name">${esc(social.name)}</span>
          <span class="social__meta">${esc(social.meta)}</span>
        </span>
        <span class="social__go">${icon('arrowUpRight')}</span>
      </a>
    </li>`;
  }).join('');
}

/* ------------------------------------------------------------------ */
/* Contato & ano                                                       */
/* ------------------------------------------------------------------ */

function hydrateContacts() {
  const href = mailtoHref();
  const email = safeEmail(SITE.contactEmail);

  document.querySelectorAll('[data-contact-link]').forEach((el) => {
    el.setAttribute('href', href);
  });

  document.querySelectorAll('[data-contact-email]').forEach((el) => {
    el.setAttribute('href', href);
    if (email) el.textContent = email;
  });
}

function setYear() {
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

export function renderAll() {
  hydrateContacts();
  renderTeam();
  renderProjects();
  renderFaq();
  renderBriefingOptions();
  renderSocials();
  setYear();
}

export { ICONS };
