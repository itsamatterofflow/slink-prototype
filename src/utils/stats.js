// Fake click counts for the prototype dashboard (not real analytics). Deterministic per keyword
// and day, so numbers stay the same between visits. Nothing before the day after the Slink was
// created, nothing while a free Slink is expired.
import { DAY, isExpired } from './slinks.js';

const hash = (str) => [...str].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

export function dailyClicks(slink, days = 14, now = Date.now()) {
  const today = Math.floor(now / DAY);
  const born = Math.floor(slink.createdAt / DAY);
  const base = 6 + (hash(slink.keyword) % 40) + (slink.subslinks?.length || 0) * 4;
  return Array.from({ length: days }, (_, i) => {
    const day = today - (days - 1 - i);
    if (day <= born || isExpired(slink, day * DAY)) return 0;
    const wiggle = (hash(`${slink.keyword}:${day}`) % 100) / 100; // 0–0.99
    const weekend = [0, 6].includes(new Date(day * DAY).getDay()) ? 0.7 : 1;
    return Math.round(base * (0.5 + wiggle) * weekend);
  });
}

export const totalClicks = (slink, days = 30, now) =>
  dailyClicks(slink, days, now).reduce((a, b) => a + b, 0);
