/**
 * Grupo TECkiN — Micro-Tilt 3D ultracontido para os cartões visuais.
 * Inspirado em tilt-3d (nexu-io/motion-anything):
 * - Limite rigoroso de ±2.4deg (peso tátil de vidro sem exagero)
 * - Ativo apenas em dispositivos com ponteiro fino e sem reduced-motion
 */

export function initTilt() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduceMotion) return;

  const cards = Array.from(document.querySelectorAll('[data-tilt]'));
  if (!cards.length) return;

  const MAX_DEG = 2.4;

  cards.forEach((card) => {
    let rafId = null;
    let rx = 0;
    let ry = 0;

    const flush = () => {
      card.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
      card.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
      rafId = null;
    };

    card.addEventListener(
      'pointermove',
      (event) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        rx = -py * MAX_DEG * 2;
        ry = px * MAX_DEG * 2;
        if (!rafId) rafId = window.requestAnimationFrame(flush);
      },
      { passive: true }
    );

    card.addEventListener('pointerleave', () => {
      rx = 0;
      ry = 0;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      card.style.setProperty('--tilt-rx', '0deg');
      card.style.setProperty('--tilt-ry', '0deg');
    });
  });
}
