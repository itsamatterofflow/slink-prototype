// Shared validators. Each returns an error string, or '' when valid.

// Accepts "example.com/page" or "https://example.com/page"; returns a normalized https URL or null.
export function normalizeUrl(input) {
  const raw = (input || '').trim();
  if (!raw) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const u = new URL(withScheme);
    if (!['http:', 'https:'].includes(u.protocol)) return null;
    if (!/^[^.\s]+(\.[^.\s]+)+$/.test(u.hostname)) return null; // needs a dot, e.g. site.com
    return u.href;
  } catch {
    return null;
  }
}

export function validateUrl(input) {
  if (!(input || '').trim()) return 'Paste the link you want to Slink.';
  if (!normalizeUrl(input))
    return 'That doesn’t look like a web address. Try something like yoursite.com/page.';
  return '';
}

export function validateEmail(input) {
  const v = (input || '').trim();
  if (!v) return 'Enter your email address.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter an email like name@example.com.';
  return '';
}

export function validateName(input, which) {
  return (input || '').trim() ? '' : `Enter your ${which} name.`;
}

// Figma 05a: at least 8 characters, one capital, one lowercase, and a special character.
export const PASSWORD_SPECIALS = '?!@#$%_()-';
export function validatePassword(pw = '') {
  if (pw.length < 8) return 'Use at least 8 characters.';
  if (!/[A-Z]/.test(pw)) return 'Add a capital letter.';
  if (!/[a-z]/.test(pw)) return 'Add a lowercase letter.';
  if (![...pw].some((c) => PASSWORD_SPECIALS.includes(c)))
    return 'Add a special character such as ? ! @ # $ % _ ( ) -';
  return '';
}
