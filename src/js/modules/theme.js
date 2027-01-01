/**
 * Grupo TECkiN — alternância de tema Claro / Escuro sem flash nem transição simultânea.
 * Baseado na regra ui-animation ([data-theme-switching] + reflow forçado).
 */

const STORAGE_KEY = 'teckin-theme';
const THEME_COLORS = {
  light: '#0b1424',
  dark: '#070d19',
};

export function initTheme() {
  const root = document.documentElement;
  const toggles = Array.from(document.querySelectorAll('[data-theme-toggle]'));
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const currentTheme = () => (root.dataset.theme === 'dark' ? 'dark' : 'light');

  const syncUi = (theme) => {
    const isDark = theme === 'dark';

    if (themeMeta) {
      themeMeta.setAttribute('content', THEME_COLORS[theme]);
    }

    toggles.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute(
        'aria-label',
        isDark ? 'Ativar tema claro editorial' : 'Ativar tema escuro técnico'
      );
      btn.setAttribute(
        'title',
        isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'
      );
    });
  };

  const applyTheme = (nextTheme) => {
    root.dataset.themeSwitching = '';
    root.dataset.theme = nextTheme;
    // Força reflow para que todas as cores mudem no mesmo frame sem "derreter".
    void root.offsetHeight;

    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Ignora erro se localStorage estiver bloqueado.
    }

    syncUi(nextTheme);

    window.requestAnimationFrame(() => {
      delete root.dataset.themeSwitching;
    });
  };

  syncUi(currentTheme());

  toggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  });
}
