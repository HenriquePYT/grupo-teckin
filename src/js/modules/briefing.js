/**
 * Grupo TECkiN — Montador de Diagnóstico Rápido + Copiar E-mail in-place.
 * - Indicador de progresso em 3 segmentos (Goal-Gradient Effect)
 * - Pulso visual ao atualizar o preview em tempo real
 * - Checkmark desenhado via stroke-dashoffset em [data-copied="true"]
 * - Bottom Sheet ergonômico no mobile (< 640px)
 */

import { SITE, BRIEFING_OPTIONS } from '../data/site.js';
import { safeEmail, safeWhatsappUrl } from './safe-url.js';

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback abaixo
    }
  }

  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

function flashCopied(button, liveRegion, message) {
  if (!button) return;
  window.clearTimeout(button._copyTimer);
  button.dataset.copied = 'true';
  if (liveRegion && message) liveRegion.textContent = message;

  button._copyTimer = window.setTimeout(() => {
    delete button.dataset.copied;
  }, 2400);
}

export function initBriefing() {
  const dialog = document.querySelector('[data-briefing-dialog]');
  const liveRegion = document.querySelector('[data-live-status]');

  /* ---------- Copiar e-mail direto no rodapé ---------- */
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = safeEmail(SITE.contactEmail);
      if (!email) return;
      const ok = await copyText(email);
      if (ok) {
        flashCopied(btn, liveRegion, `E-mail ${email} copiado para a área de transferência.`);
      }
    });
  });

  if (!dialog) return;

  const frontContainer = dialog.querySelector('[data-briefing-fronts]');
  const goalContainer = dialog.querySelector('[data-briefing-goals]');
  const notesInput = dialog.querySelector('[data-briefing-notes]');
  const previewEl = dialog.querySelector('[data-briefing-preview]');
  const progressSegments = Array.from(dialog.querySelectorAll('[data-progress-step]'));
  const copyBtn = dialog.querySelector('[data-briefing-copy]');
  const mailLink = dialog.querySelector('[data-briefing-mail]');
  const whatsappLink = dialog.querySelector('[data-briefing-whatsapp]');
  const closeBtns = Array.from(dialog.querySelectorAll('[data-briefing-close]'));

  let selectedFront = BRIEFING_OPTIONS.fronts[0];
  let selectedGoal = BRIEFING_OPTIONS.goals[0];
  let lastTrigger = null;

  const buildBriefingText = () => {
    const notes = notesInput ? notesInput.value.trim() : '';
    const lines = [
      'Olá, Grupo TECkiN! Quero montar um diagnóstico rápido:',
      `• Frente: ${selectedFront}`,
      `• Objetivo principal: ${selectedGoal}`,
    ];
    if (notes) {
      lines.push(`• Contexto: ${notes}`);
    }
    return lines.join('\n');
  };

  const syncProgress = ({ completed = false } = {}) => {
    const hasNotes = Boolean(notesInput && notesInput.value.trim().length > 0);
    progressSegments.forEach((seg, idx) => {
      const active = idx < 2 || hasNotes || completed;
      seg.classList.toggle('is-filled', active);
      seg.classList.toggle('is-complete', completed);
    });
  };

  const pulsePreview = () => {
    if (!previewEl) return;
    previewEl.classList.remove('is-updated');
    void previewEl.offsetHeight;
    previewEl.classList.add('is-updated');
  };

  const syncOutputs = ({ flash = false } = {}) => {
    const text = buildBriefingText();
    if (previewEl) {
      previewEl.textContent = text;
      if (flash) pulsePreview();
    }

    syncProgress();

    const email = safeEmail(SITE.contactEmail);
    if (mailLink && email) {
      const subject = `${SITE.contactSubject} (${selectedFront})`;
      mailLink.setAttribute(
        'href',
        `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
      );
    }

    if (whatsappLink) {
      const waHref = safeWhatsappUrl(SITE.whatsapp, text);
      if (waHref) {
        whatsappLink.hidden = false;
        whatsappLink.setAttribute('href', waHref);
      } else {
        whatsappLink.hidden = true;
      }
    }
  };

  const syncPillGroup = (container, activeValue) => {
    if (!container) return;
    container.querySelectorAll('[data-pill-value]').forEach((btn) => {
      const active = btn.dataset.pillValue === activeValue;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-selected', active);
    });
  };

  if (frontContainer) {
    frontContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-pill-value]');
      if (!btn) return;
      selectedFront = btn.dataset.pillValue;
      syncPillGroup(frontContainer, selectedFront);
      syncOutputs({ flash: true });
    });
  }

  if (goalContainer) {
    goalContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-pill-value]');
      if (!btn) return;
      selectedGoal = btn.dataset.pillValue;
      syncPillGroup(goalContainer, selectedGoal);
      syncOutputs({ flash: true });
    });
  }

  if (notesInput) {
    notesInput.addEventListener('input', () => syncOutputs({ flash: true }));
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = safeEmail(SITE.contactEmail);
      const payload = email
        ? `${buildBriefingText()}\n\nPara: ${email}`
        : buildBriefingText();
      const ok = await copyText(payload);
      if (ok) {
        syncProgress({ completed: true });
        flashCopied(copyBtn, liveRegion, 'Resumo do diagnóstico copiado.');
        window.setTimeout(() => syncProgress({ completed: false }), 2400);
      }
    });
  }

  const openDialog = (trigger) => {
    lastTrigger = trigger || document.activeElement;

    const presetFront = trigger?.dataset?.briefingFront;
    if (presetFront && BRIEFING_OPTIONS.fronts.includes(presetFront)) {
      selectedFront = presetFront;
      syncPillGroup(frontContainer, selectedFront);
    }

    syncOutputs();

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('dialog-open');
  };

  const closeDialog = () => {
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    document.body.classList.remove('dialog-open');

    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-briefing]');
    if (!trigger) return;
    event.preventDefault();
    openDialog(trigger);
  });

  closeBtns.forEach((btn) => btn.addEventListener('click', closeDialog));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  });

  syncPillGroup(frontContainer, selectedFront);
  syncPillGroup(goalContainer, selectedGoal);
  syncOutputs();
}
