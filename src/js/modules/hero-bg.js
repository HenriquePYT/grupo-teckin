/**
 * Grupo TECkiN — Background animado interativo do Hero (Canvas 2D Dot-Field).
 * Inspirado nas skills motion-background (iart-ai/motion-design-skills) e
 * dot-field (nexu-io/motion-anything):
 * - Malha geométrica viva que reage suavemente ao cursor com conexões ciano
 * - Adapta contraste automaticamente ao tema Claro / Escuro
 * - Pausa fora da viewport (IntersectionObserver) e com aba oculta (visibilitychange)
 * - Renderiza frame estático limpo sob prefers-reduced-motion
 */

export function initHeroBackground() {
  const canvas = document.querySelector('[data-hero-canvas]');
  const hero = document.querySelector('.hero');
  if (!canvas || !hero) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let points = [];
  let rafId = null;
  let inView = true;
  let time = 0;

  const pointer = {
    x: -9999,
    y: -9999,
    tx: -9999,
    ty: -9999,
    active: false,
  };

  const buildGrid = () => {
    const rect = hero.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gap = width < 640 ? 42 : 48;
    const cols = Math.ceil(width / gap) + 1;
    const rows = Math.ceil(height / gap) + 1;
    const offsetX = (width - (cols - 1) * gap) * 0.5;
    const offsetY = (height - (rows - 1) * gap) * 0.5;

    points = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        points.push({
          ox: offsetX + c * gap,
          oy: offsetY + r * gap,
          phase: (c * 0.42 + r * 0.31) % (Math.PI * 2),
        });
      }
    }
  };

  const palette = () => {
    const isDark = document.documentElement.dataset.theme === 'dark';
    return isDark
      ? {
          baseDot: 'rgba(176, 186, 203, 0.22)',
          activeDot: 'rgba(111, 216, 243, 0.92)',
          line: 'rgba(0, 168, 214, ',
          glowA: 'rgba(0, 168, 214, 0.2)',
          glowB: 'rgba(111, 216, 243, 0.05)',
        }
      : {
          baseDot: 'rgba(11, 20, 36, 0.14)',
          activeDot: 'rgba(3, 106, 143, 0.85)',
          line: 'rgba(0, 168, 214, ',
          glowA: 'rgba(0, 168, 214, 0.14)',
          glowB: 'rgba(3, 106, 143, 0.02)',
        };
  };

  const drawFrame = () => {
    ctx.clearRect(0, 0, width, height);
    const colors = palette();
    const radius = width < 640 ? 120 : 175;

    // Suaviza movimento do cursor
    if (pointer.active) {
      pointer.x += (pointer.tx - pointer.x) * 0.16;
      pointer.y += (pointer.ty - pointer.y) * 0.16;

      const grad = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        radius * 1.35
      );
      grad.addColorStop(0, colors.glowA);
      grad.addColorStop(0.55, colors.glowB);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    const nearPoints = [];

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      // Respiração sutil e contínua (período longo, loop contínuo)
      const driftX = reduceMotion ? 0 : Math.cos(time * 0.75 + p.phase) * 2.2;
      const driftY = reduceMotion ? 0 : Math.sin(time * 0.65 + p.phase) * 2.2;

      let x = p.ox + driftX;
      let y = p.oy + driftY;
      let energy = 0;

      if (pointer.active && !reduceMotion) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < radius && dist > 0.001) {
          const factor = 1 - dist / radius;
          energy = factor * factor;
          const push = energy * 16;
          x += (dx / dist) * push;
          y += (dy / dist) * push;
          nearPoints.push({ x, y, energy });
        }
      }

      const dotRadius = 1.25 + energy * 1.85;
      ctx.beginPath();
      ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
      ctx.fillStyle = energy > 0.08 ? colors.activeDot : colors.baseDot;
      ctx.fill();
    }

    // Vetores suaves conectando nós ativos ao redor do cursor
    if (nearPoints.length > 1) {
      ctx.lineWidth = 1;
      for (let i = 0; i < nearPoints.length; i++) {
        const a = nearPoints[i];
        for (let j = i + 1; j < nearPoints.length; j++) {
          const b = nearPoints[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 78) {
            const alpha = (1 - d / 78) * Math.min(a.energy, b.energy) * 0.55;
            if (alpha > 0.02) {
              ctx.strokeStyle = `${colors.line}${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }
    }
  };

  const loop = () => {
    if (!inView || document.hidden) {
      rafId = null;
      return;
    }
    time += 0.016;
    drawFrame();
    rafId = window.requestAnimationFrame(loop);
  };

  const start = () => {
    if (reduceMotion) {
      drawFrame();
      return;
    }
    if (!rafId && inView && !document.hidden) {
      rafId = window.requestAnimationFrame(loop);
    }
  };

  const stop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  if (finePointer && !reduceMotion) {
    hero.addEventListener(
      'pointermove',
      (event) => {
        const rect = hero.getBoundingClientRect();
        pointer.tx = event.clientX - rect.left;
        pointer.ty = event.clientY - rect.top;
        if (!pointer.active) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
        }
        pointer.active = true;
      },
      { passive: true }
    );

    hero.addEventListener('pointerleave', () => {
      pointer.active = false;
    });
  }

  const ro = new ResizeObserver(() => {
    buildGrid();
    drawFrame();
  });
  ro.observe(hero);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) start();
        else stop();
      },
      { threshold: 0.01 }
    );
    io.observe(hero);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  // Redesenha imediatamente se o usuário trocar o tema com reduced-motion ativo
  const mo = new MutationObserver(() => {
    if (reduceMotion) drawFrame();
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  buildGrid();
  start();
}
