// Fake keyword availability service for the prototype. Rules (user decisions, see plan §5):
// - TAKEN: popular business keywords + any Slink already saved in this browser
// - premium: keywords of 4 characters or fewer ($999/year)
// - everything else: available (free for 30 days, then $99/year)
import { delay, load, save } from './storage.js';

export const TAKEN = [
  'chocolate',
  'coffee',
  'pizza',
  'deals',
  'coupons',
  'careers',
  'booking',
  'giveaway',
  'newsletter',
  'discount',
  'menu-specials',
];
export const PREMIUM_MAX = 4;
export const PRICES = { standard: 99, premium: 999 };
export const FREE_DAYS = 30;

export const normalizeKeyword = (k) => (k || '').trim().toLowerCase();

export function validateKeyword(input) {
  const k = normalizeKeyword(input);
  if (!k) return 'Enter a word for your Slink.';
  if (k.length > 40) return 'Keep it to 40 characters or fewer.';
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(k))
    return 'Use letters, numbers and single hyphens only — like chocolate-bar.';
  return '';
}

export async function checkKeyword(input) {
  const k = normalizeKeyword(input);
  await delay(900);
  const mine = load().slinks.map((s) => s.keyword);
  if (TAKEN.includes(k) || mine.includes(k)) return 'taken';
  if (k.length <= PREMIUM_MAX) return 'premium';
  return 'available';
}

// ---- Dashboard helpers (not in Figma; see plan §5) ----
export const DAY = 86400000;
export const SUBSLINKS_INCLUDED = 2; // landing price card: "1 Slink, +2 Subslinks"
export const SUBSLINK_PACK = { size: 3, price: 5.99 }; // "packs of 3 for $5.99/yr"

export const slinkUrl = (keyword, sub) => `slink.com/${keyword}${sub ? `:${sub}` : ''}`;
export const isExpired = (s, now = Date.now()) => s.plan === 'free' && s.expiresAt <= now;
export const daysLeft = (s, now = Date.now()) => Math.max(0, Math.ceil((s.expiresAt - now) / DAY));
export const subslinkLimit = (s) => SUBSLINKS_INCLUDED + (s.subPacks || 0) * SUBSLINK_PACK.size;

export function validateSubslink(input, slink) {
  const n = normalizeKeyword(input);
  if (!n) return 'Enter a word for your subslink.';
  if (n.length > 30) return 'Keep it to 30 characters or fewer.';
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n))
    return 'Use letters, numbers and single hyphens only — like sale or gift-cards.';
  if ((slink.subslinks || []).some((x) => x.name === n))
    return `${slinkUrl(slink.keyword, n)} already exists.`;
  return '';
}

// Applies fn(slink) → new slink to the saved Slink with this keyword (fn returning null deletes it).
export function updateSlink(keyword, fn) {
  const data = load();
  data.slinks = data.slinks.map((s) => (s.keyword === keyword ? fn(s) : s)).filter(Boolean);
  save(data);
}
