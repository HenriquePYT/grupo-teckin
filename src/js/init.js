/**
 * Grupo TECkiN — inicialização síncrona pré-paint (arquivo externo para CSP estrita).
 * Ativa o marcador .js e aplica a preferência de tema salva antes do primeiro frame.
 */
(function initPrePaint() {
  var root = document.documentElement;
  root.classList.add('js');

  try {
    var saved = window.localStorage.getItem('teckin-theme');
    if (saved === 'dark' || saved === 'light') {
      root.dataset.theme = saved;
    }
  } catch {
    // Armazenamento indisponível em navegação restrita — segue tema padrão.
  }
})();
