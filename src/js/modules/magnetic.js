/**
 * Grupo TECkiN — Magnetic Button (atração magnética sutil ao ponteiro).
 * Inspirado em magnetic-button (nexu-io/motion-anything):
 * - Deslocamento máximo contido (4px) via CSS vars --mag-x / --mag-y
 * - Ativo apenas em dispositivos com ponteiro fino e sem reduced-motion
 */

export function initMagnetic() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduceMotion) return;

  const elements = Array.from(document.querySelectorAll('[data-magnetic]'));
  if (!elements.length) return;

  const MAX_PULL = 4;

  elements.forEach((el) => {
    let rafId = null;
    let dx = 0;
    let dy = 0;

    const flush = () => {
      el.style.setProperty('--mag-x', `${dx.toFixed(2)}px`);
      el.style.setProperty('--mag-y', `${dy.toFixed(2)}px`);
      rafId = null;
    };

    el.addEventListener(
      'pointermove',
      (event) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        dx = Math.max(-1, Math.min(1, relX)) * MAX_PULL;
        dy = Math.max(-1, Math.min(1, relY)) * MAX_PULL;
        if (!rafId) rafId = window.requestAnimationFrame(flush);
      },
      { passive: true }
    );

    el.addEventListener('pointerleave', () => {
      dx = 0;
      dy = 0;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    });
  });
}
