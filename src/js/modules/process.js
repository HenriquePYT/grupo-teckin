/**
 * Grupo TECkiN — Trilha interativa "Como trabalhamos" (4 etapas).
 * Ao clicar, focar ou passar o mouse (desktop), ilumina a barra de progresso
 * via transform GPU e destaca o entregável concreto daquela etapa.
 */

const DELIVERABLES = [
  'Mapa claro dos gargalos, prioridades e ganho esperado.',
  'Escopo fechado, etapas e prazo definidos sem letra miúda.',
  'Prévias funcionais curtas para você testar e validar no caminho.',
  'Monitoramento em produção e ajustes conforme a operação cresce.',
];

export function initProcess() {
  const root = document.querySelector('[data-process]');
  if (!root) return;

  const steps = Array.from(root.querySelectorAll('[data-process-step]'));
  const fill = root.querySelector('[data-process-fill]');
  const output = root.querySelector('[data-process-deliverable]');
  if (!steps.length) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let current = 0;

  const setStep = (index, { animate = true } = {}) => {
    current = Math.max(0, Math.min(steps.length - 1, index));

    steps.forEach((step, idx) => {
      const isCurrent = idx === current;
      const isPassed = idx < current;
      step.classList.toggle('is-active', isCurrent);
      step.classList.toggle('is-passed', isPassed);
      step.setAttribute('aria-pressed', String(isCurrent));
    });

    if (fill) {
      const ratio = (current + 1) / steps.length;
      fill.style.setProperty('--process-ratio', ratio.toFixed(4));
    }

    if (output) {
      const text = DELIVERABLES[current] || DELIVERABLES[0];
      if (output.textContent !== text) {
        output.textContent = text;
        if (animate) {
          output.classList.remove('is-refreshing');
          void output.offsetHeight;
          output.classList.add('is-refreshing');
        }
      }
    }
  };

  steps.forEach((step, idx) => {
    step.addEventListener('click', () => setStep(idx));
    step.addEventListener('focus', () => setStep(idx));
    if (finePointer) {
      step.addEventListener('pointerenter', () => setStep(idx));
    }
  });

  setStep(0, { animate: false });
}
