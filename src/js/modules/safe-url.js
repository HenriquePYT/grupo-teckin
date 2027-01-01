/**
 * Grupo TECkiN — sanitização fail-closed de URLs e contatos.
 * Bloqueia protocolos perigosos (javascript:, data:, vbscript:) antes de
 * qualquer dado de src/js/data/*.js chegar ao DOM.
 */

const CONTROL_CHARS = /[\u0000-\u001F\u007F]/;
const SCHEME_PREFIX = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
const SAFE_HASH = /^#[a-zA-Z0-9_-]+$/;
const SAFE_EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

/**
 * Valida uma URL segundo lista de permissão estrita.
 * Retorna a string segura ou '' quando inválida.
 */
export function safeUrl(
  raw,
  { allowMailto = false, allowRelative = true, allowHash = true } = {}
) {
  if (typeof raw !== 'string') return '';
  const value = raw.trim();
  if (!value || CONTROL_CHARS.test(value)) return '';

  if (value.startsWith('#')) {
    return allowHash && SAFE_HASH.test(value) ? value : '';
  }

  // Rejeita URLs protocol-relative (//evil.example)
  if (value.startsWith('//')) return '';

  if (SCHEME_PREFIX.test(value)) {
    try {
      const parsed = new URL(value);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.href;
      }
      if (allowMailto && parsed.protocol === 'mailto:') {
        return parsed.href;
      }
      return '';
    } catch {
      return '';
    }
  }

  if (!allowRelative) return '';
  // Bloqueia traversal simples e caracteres de quebra de atributo
  if (value.includes('..') || /[<>"]/.test(value)) return '';
  return value;
}

export function isExternalHttp(url = '') {
  return /^https?:\/\//i.test(String(url).trim());
}

export function safeEmail(raw = '') {
  if (typeof raw !== 'string') return '';
  const value = raw.trim();
  return SAFE_EMAIL.test(value) ? value : '';
}

export function safeWhatsappUrl(phone = '', message = '') {
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return '';
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}
