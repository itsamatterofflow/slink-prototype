// All persistence goes through here (localStorage, fake latency) so a real API can replace it.
const KEY = 'slink:v1';
const empty = () => ({ account: null, slinks: [] });

export const delay = (ms = 800) => new Promise((r) => setTimeout(r, ms));

export function load() {
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return empty();
  }
}

export function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
  window.dispatchEvent(new Event('slink:storage'));
}

export function reset() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event('slink:storage'));
}
