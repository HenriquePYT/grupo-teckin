/**
 * Grupo TECkiN — ponto de entrada do JavaScript.
 */
import { renderAll } from './modules/render.js';
import { initNav } from './modules/nav.js';
import { initReveal } from './modules/reveal.js';

function boot() {
  renderAll(); // preenche as seções dinâmicas (equipe, projetos, redes)
  initNav(); // header, menu mobile e link ativo
  initReveal(); // animações de entrada (após o render)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
