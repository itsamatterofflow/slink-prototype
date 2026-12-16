// Fake keyword availability service for the prototype. Rules (user decisions, see plan §5):
// - TAKEN: popular business keywords + any Slink already saved in this browser
// - premium: keywords of 4 characters or fewer ($999/year)
// - everything else: available (free for 30 days, then $99/year)
import { delay, load } from './storage.js';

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
