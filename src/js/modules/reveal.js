/**
 * Grupo TECkiN — revelação contida abaixo da dobra + pausa de loops fora da tela.
 * Nunca oculta conteúdo acima da dobra (Hero renderiza imediatamente para melhor LCP).
 */

export function initReveal() {
  const items = Array.from(document.querySelectorAll('[data-reveal]')).filter(
    (el) => !el.closest('.hero')
  );
  const ambient = Array.from(document.querySelectorAll('[data-ambient]'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    ambient.forEach((item) => item.classList.add('is-in-view'));
    return;
  }

  if (items.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );

    window.requestAnimationFrame(() => {
      items.forEach((item) => revealObserver.observe(item));
    });
  }

  if (ambient.length) {
    const ambientObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-in-view', entry.isIntersecting);
        });
      },
      { rootMargin: '40px 0px 40px 0px', threshold: 0.01 }
    );

    ambient.forEach((item) => ambientObserver.observe(item));
  }
}
