/**
 * Grupo TECkiN — navegação fluida.
 * - Cápsula glass flutuante ao rolar + barra de progresso GPU (transform: scaleX)
 * - Sliding Active Pill GPU (transform: translateX + scaleX, zero layout animation)
 * - Menu mobile acessível (aria-expanded, inert, Esc, focus trap)
 * - Link ativo conforme a seção visível (IntersectionObserver)
 */

export function initNav() {
  const header = document.querySelector('[data-header]');
  const progressBar = document.querySelector('[data-scroll-progress]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const panel = document.getElementById('menu-mobile');
  const navList = document.querySelector('.nav__list');
  const navIndicator = document.querySelector('[data-nav-indicator]');
  const desktopLinks = navList ? Array.from(navList.querySelectorAll('[data-nav-link]')) : [];
  const links = Array.from(document.querySelectorAll('[data-nav-link]'));

  if (!header) return;

  /* ---------- Sliding Active Pill no header desktop (GPU-only) ---------- */
  let activeDesktopLink = null;
  let hoveredDesktopLink = null;

  const positionIndicator = (targetLink) => {
    if (!navIndicator || !navList) return;
    if (!targetLink) {
      navIndicator.style.opacity = '0';
      return;
    }

    const left = targetLink.offsetLeft;
    const width = targetLink.offsetWidth;
    if (!width) {
      navIndicator.style.opacity = '0';
      return;
    }

    // Base width de 100px no CSS -> escala exata via transform (zero width/left anim)
    const scaleX = width / 100;
    navIndicator.style.opacity = '1';
    navIndicator.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0) scaleX(${scaleX.toFixed(4)})`;
  };

  if (navList && navIndicator) {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (finePointer) {
      desktopLinks.forEach((link) => {
        link.addEventListener('pointerenter', () => {
          hoveredDesktopLink = link;
          positionIndicator(link);
        });
      });

      navList.addEventListener('pointerleave', () => {
        hoveredDesktopLink = null;
        positionIndicator(activeDesktopLink);
      });
    }

    window.addEventListener(
      'resize',
      () => positionIndicator(hoveredDesktopLink || activeDesktopLink),
      { passive: true }
    );
  }

  /* ---------- Header flutuante + progresso de leitura ---------- */
  let ticking = false;
  let applyActive = () => {};

  const updateHeader = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);

    if (progressBar) {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, y / maxScroll));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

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
      toggle.setAttribute(
        'aria-label',
        open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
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
      if (event.target.closest('a[href], [data-open-briefing]')) setOpen(false);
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
    activeDesktopLink = null;

    links.forEach((link) => {
      const active = Boolean(id) && link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
        if (desktopLinks.includes(link)) activeDesktopLink = link;
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (!hoveredDesktopLink) {
      positionIndicator(activeDesktopLink);
    }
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
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}
