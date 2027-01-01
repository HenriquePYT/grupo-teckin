/**
 * Grupo TECkiN — acordeão acessível de perguntas frequentes (FAQ).
 * - Sem JS: todas as respostas permanecem legíveis no HTML inicial (AR-READ-01)
 * - Com JS: primeiro item aberto, barra lateral ciano e navegação por teclado
 *   (ArrowDown, ArrowUp, Home, End)
 */

export function initFaq() {
  const list = document.querySelector('[data-faq-list]');
  if (!list) return;

  const items = Array.from(list.querySelectorAll('[data-faq-item]'));
  const triggers = items
    .map((item) => item.querySelector('[data-faq-trigger]'))
    .filter(Boolean);
  if (!items.length) return;

  const setExpanded = (item, expanded) => {
    const trigger = item.querySelector('[data-faq-trigger]');
    const panel = item.querySelector('[data-faq-panel]');
    if (!trigger || !panel) return;

    trigger.setAttribute('aria-expanded', String(expanded));
    item.classList.toggle('is-open', expanded);
    panel.inert = !expanded;
  };

  items.forEach((item, index) => {
    setExpanded(item, index === 0);

    const trigger = item.querySelector('[data-faq-trigger]');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      setExpanded(item, !isOpen);
    });

    trigger.addEventListener('keydown', (event) => {
      let target = null;
      if (event.key === 'ArrowDown') target = (index + 1) % triggers.length;
      else if (event.key === 'ArrowUp') target = (index - 1 + triggers.length) % triggers.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = triggers.length - 1;

      if (target !== null && triggers[target]) {
        event.preventDefault();
        triggers[target].focus();
      }
    });
  });
}
