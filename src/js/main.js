/**
 * Grupo TECkiN — ponto de entrada do JavaScript.
 */
import { renderAll } from './modules/render.js';
import { initTheme } from './modules/theme.js';
import { initNav } from './modules/nav.js';
import { initHeroBackground } from './modules/hero-bg.js';
import { initHeroDemo } from './modules/hero-demo.js';
import { initMagnetic } from './modules/magnetic.js';
import { initSpotlight } from './modules/spotlight.js';
import { initTilt } from './modules/tilt.js';
import { initProcess } from './modules/process.js';
import { initBriefing } from './modules/briefing.js';
import { initFaq } from './modules/faq.js';
import { initReveal } from './modules/reveal.js';

function boot() {
  renderAll();
  initTheme();
  initNav();
  initHeroBackground();
  initHeroDemo();
  initMagnetic();
  initSpotlight();
  initTilt();
  initProcess();
  initBriefing();
  initFaq();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
