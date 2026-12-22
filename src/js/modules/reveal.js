/**
 * Grupo TECkiN — revelação progressiva no scroll.
 * Os elementos [data-reveal] só ficam ocultos via CSS quando html.js existe e
 * o usuário não pediu movimento reduzido (ver components.css).
 */

export function initReveal() {
  const items = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!items.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -7% 0px', threshold: 0.08 }
  );

  // Dois frames garantem que o estado inicial (oculto) seja pintado antes de observar.
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      items.forEach((item) => observer.observe(item));
    });
  });
}
