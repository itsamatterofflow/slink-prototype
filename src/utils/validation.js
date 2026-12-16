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
