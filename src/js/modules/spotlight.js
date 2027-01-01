/**
 * Grupo TECkiN — Spotlight Card (brilho radial acompanhando o cursor).
 * Inspirado na skill spotlight-card (nexu-io/motion-anything):
 * - Ativo apenas em dispositivos com ponteiro fino e sem reduced-motion
 * - Atualiza --mx / --my via requestAnimationFrame sem causar layout shift
 */

export function initSpotlight() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduceMotion) return;

  const cards = Array.from(document.querySelectorAll('[data-spotlight]'));
  if (!cards.length) return;

  cards.forEach((card) => {
    let pending = false;
    let clientX = 0;
    let clientY = 0;

    const update = () => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(clientY - rect.top).toFixed(1)}px`);
      pending = false;
    };

    card.addEventListener(
      'pointermove',
      (event) => {
        clientX = event.clientX;
        clientY = event.clientY;
        if (!pending) {
          pending = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  });
}
