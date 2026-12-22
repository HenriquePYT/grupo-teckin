/**
 * Grupo TECkiN — navegação.
 * - Estado do header ao rolar (micro-interação discreta)
 * - Menu mobile acessível (aria-expanded, inert, Esc, focus trap)
 * - Link ativo conforme a seção visível (IntersectionObserver)
 */

export function initNav() {
  const header = document.querySelector('[data-header]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const panel = document.getElementById('menu-mobile');
  const links = Array.from(document.querySelectorAll('[data-nav-link]'));

  if (!header) return;

  /* ---------- Header ao rolar ---------- */
  let ticking = false;
  let applyActive = () => {};

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
    applyActive();
    ticking = false;
  };

  updateHeader();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHeader);
      }
    },
    { passive: true }
  );

  /* ---------- Menu mobile ---------- */
  if (toggle && panel) {
    const desktop = window.matchMedia('(min-width: 1024px)');

    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    const focusables = () =>
      [toggle, ...panel.querySelectorAll('a[href], button:not([disabled])')].filter(
        (el) => el === toggle || el.getClientRects().length > 0
      );

    const setOpen = (open, { restoreFocus = false } = {}) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
      panel.classList.toggle('is-open', open);
      panel.inert = !open;
      header.classList.toggle('is-menu-open', open);
      document.body.classList.toggle('menu-open', open);

      if (open) {
        const first = panel.querySelector('a[href]');
        if (first) first.focus({ preventScroll: true });
      } else if (restoreFocus) {
        toggle.focus({ preventScroll: true });
      }
    };

    panel.inert = true;

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    panel.addEventListener('click', (event) => {
      if (event.target.closest('a[href]')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (!isOpen()) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false, { restoreFocus: true });
        return;
      }

      if (event.key === 'Tab') {
        const items = focusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    desktop.addEventListener('change', (event) => {
      if (event.matches && isOpen()) setOpen(false);
    });
  }

  /* ---------- Link ativo conforme a seção visível ---------- */
  const sectionIds = [
    'inicio',
    ...new Set(
      links
        .map((link) => (link.getAttribute('href') || '').replace('#', ''))
        .filter(Boolean)
    ),
  ];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if (!sections.length) return;

  let activeId = null;

  const setActive = (id) => {
    if (id === activeId) return;
    activeId = id;

    links.forEach((link) => {
      const active = Boolean(id) && link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  if (!('IntersectionObserver' in window)) return;

  const visibility = new Map();
  const lastSectionId = [...sectionIds].reverse().find((id) => id !== 'inicio');
  const atBottom = () =>
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

  applyActive = () => {
    if (atBottom() && lastSectionId) {
      setActive(lastSectionId);
      return;
    }
    const current = sectionIds.find((id) => visibility.get(id));
    setActive(current && current !== 'inicio' ? current : '');
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => visibility.set(entry.target.id, entry.isIntersecting));
      applyActive();
    },
    { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}
