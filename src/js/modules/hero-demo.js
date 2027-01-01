/**
 * Grupo TECkiN — Palco Visual Interativo do Hero (Automação · Sites · IA).
 * - Sliding Segmented Tab Thumb (GPU transform)
 * - Crossfade + Micro-Scale suave entre as 3 cenas 3D
 * - Pulso real viajando pelos conectores do pipeline de automação
 * - Prévia visual viva Desktop ↔ Mobile sobre a cena de Sites
 * - Revelação estruturada do JSON na cena de IA
 */

const AI_SAMPLES = [
  {
    source: 'WhatsApp · 14:32',
    output: `{
  "frente": "Automação de processos",
  "gargalo": "Digitação manual planilha → CRM",
  "urgencia": "alta",
  "proxima_acao": "Mapear campos e criar webhook diário"
}`,
  },
  {
    source: 'Formulário · 09:18',
    output: `{
  "frente": "Site de alta performance",
  "gargalo": "Lentidão mobile e fricção no contato",
  "urgencia": "media",
  "proxima_acao": "Auditar LCP e simplificar fluxo de CTA"
}`,
  },
];

export function initHeroDemo() {
  const root = document.querySelector('[data-hero-demo]');
  if (!root) return;

  const tabList = root.querySelector('.demo-tabs');
  const tabThumb = root.querySelector('[data-tab-thumb]');
  const tabs = Array.from(root.querySelectorAll('[data-demo-tab]'));
  const panels = Array.from(root.querySelectorAll('[data-demo-panel]'));
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sliding Segmented Tab Thumb (GPU transform) ---------- */
  const moveThumb = (activeTab, { instant = false } = {}) => {
    if (!tabThumb || !tabList || !activeTab) return;
    const left = activeTab.offsetLeft;
    const width = activeTab.offsetWidth;
    if (!width) return;

    if (instant) {
      tabThumb.style.transition = 'none';
    }
    const scaleX = width / 100;
    tabThumb.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0) scaleX(${scaleX.toFixed(4)})`;
    tabThumb.style.opacity = '1';

    if (instant) {
      void tabThumb.offsetHeight;
      tabThumb.style.transition = '';
    }
  };

  let simTimers = [];
  const clearSimTimers = () => {
    simTimers.forEach((id) => window.clearTimeout(id));
    simTimers = [];
  };

  const activateTab = (tab, { focus = false } = {}) => {
    const key = tab.dataset.demoTab;

    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    panels.forEach((panel) => {
      const match = panel.dataset.demoPanel === key;
      panel.hidden = !match;
      panel.classList.remove('is-active');
      if (match) {
        void panel.offsetHeight;
        panel.classList.add('is-active');
      }
    });

    moveThumb(tab);
    if (focus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));

    tab.addEventListener('keydown', (event) => {
      let targetIndex = null;
      if (event.key === 'ArrowRight') targetIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') targetIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') targetIndex = 0;
      else if (event.key === 'End') targetIndex = tabs.length - 1;

      if (targetIndex !== null) {
        event.preventDefault();
        activateTab(tabs[targetIndex], { focus: true });
      }
    });
  });

  const initialTab = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
  window.requestAnimationFrame(() => moveThumb(initialTab, { instant: true }));
  window.addEventListener(
    'resize',
    () => {
      const cur = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
      moveThumb(cur, { instant: true });
    },
    { passive: true }
  );

  /* ---------- Aba 1: Pipeline com pulso viajando nos conectores ---------- */
  const simRunBtn = root.querySelector('[data-sim-run]');
  const simNodes = Array.from(root.querySelectorAll('[data-sim-node]'));
  const simConnectors = Array.from(root.querySelectorAll('[data-sim-connector]'));
  const simStatus = root.querySelector('[data-sim-status]');

  const resetSim = () => {
    simNodes.forEach((node) => node.classList.remove('is-running', 'is-done'));
    simConnectors.forEach((conn) => conn.classList.remove('is-active', 'is-done'));
  };

  if (simRunBtn && simNodes.length) {
    simRunBtn.addEventListener('click', () => {
      clearSimTimers();
      resetSim();

      if (reduceMotion()) {
        simNodes.forEach((node) => node.classList.add('is-done'));
        simConnectors.forEach((conn) => conn.classList.add('is-done'));
        if (simStatus) simStatus.textContent = 'Concluído · 3 etapas executadas';
        return;
      }

      simRunBtn.disabled = true;
      if (simStatus) simStatus.textContent = 'Executando fluxo…';

      const stepStarts = [60, 440, 820];
      simNodes.forEach((node, idx) => {
        const startId = window.setTimeout(() => {
          node.classList.add('is-running');
        }, stepStarts[idx]);

        const doneId = window.setTimeout(() => {
          node.classList.remove('is-running');
          node.classList.add('is-done');

          const connector = simConnectors[idx];
          if (connector) {
            connector.classList.add('is-active');
            const connDone = window.setTimeout(() => {
              connector.classList.remove('is-active');
              connector.classList.add('is-done');
            }, 220);
            simTimers.push(connDone);
          }

          if (idx === simNodes.length - 1) {
            simRunBtn.disabled = false;
            if (simStatus) {
              simStatus.textContent = 'Concluído · fluxo pronto sem intervenção manual';
            }
          }
        }, stepStarts[idx] + 240);

        simTimers.push(startId, doneId);
      });
    });
  }

  /* ---------- Aba 2: Alternador visual vivo Desktop ↔ Mobile ---------- */
  const viewportBtns = Array.from(root.querySelectorAll('[data-viewport-btn]'));
  const viewportStages = Array.from(root.querySelectorAll('[data-viewport-stage]'));

  if (viewportBtns.length && viewportStages.length) {
    viewportBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.viewportBtn;
        viewportStages.forEach((stage) => {
          stage.dataset.viewport = mode;
        });
        viewportBtns.forEach((other) => {
          other.setAttribute('aria-pressed', String(other === btn));
        });
      });
    });
  }

  /* ---------- Aba 3: Triagem IA com revelação suave ---------- */
  const aiBtns = Array.from(root.querySelectorAll('[data-ai-sample]'));
  const aiSource = root.querySelector('[data-ai-source]');
  const aiOutput = root.querySelector('[data-ai-output]');

  const renderSample = (idx) => {
    const sample = AI_SAMPLES[idx] || AI_SAMPLES[0];
    if (aiSource) aiSource.textContent = sample.source;
    if (aiOutput) {
      aiOutput.textContent = sample.output;
      aiOutput.classList.remove('is-refreshing');
      void aiOutput.offsetHeight;
      aiOutput.classList.add('is-refreshing');
    }

    aiBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(Number(btn.dataset.aiSample) === idx));
    });
  };

  if (aiBtns.length) {
    aiBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderSample(Number(btn.dataset.aiSample) || 0);
      });
    });
  }
}
