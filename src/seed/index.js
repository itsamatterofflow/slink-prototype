// Demo states. Each builds data relative to `now` so dates always look current.
const DAY = 86400000;

export const states = {
  fresh: {
    label: 'New visitor (no account)',
    build: () => ({ account: null, slinks: [] }),
  },
  'signed-up': {
    label: 'Signed up, one free Slink',
    build: (now = Date.now()) => ({
      account: { firstName: 'Maya', lastName: 'Ortiz', email: 'maya@cocoaroastery.com' },
      slinks: [
        {
          keyword: 'cocoa-roastery',
          target: 'https://www.cocoaroastery.com/shop/single-origin-bars',
          plan: 'free',
          createdAt: now - 3 * DAY,
          expiresAt: now + 27 * DAY,
        },
      ],
    }),
  },
  steady: {
    label: 'Busy account (4 Slinks, subslinks, expiring + expired)',
    build: (now = Date.now()) => ({
      account: { firstName: 'Maya', lastName: 'Ortiz', email: 'maya@cocoaroastery.com' },
      slinks: [
        {
          keyword: 'cocoa-roastery',
          target: 'https://www.cocoaroastery.com/',
          plan: 'standard',
          createdAt: now - 120 * DAY,
          expiresAt: now + 245 * DAY,
          subslinks: [
            {
              name: 'shop',
              target: 'https://www.cocoaroastery.com/shop',
              createdAt: now - 100 * DAY,
            },
            {
              name: 'classes',
              target: 'https://www.cocoaroastery.com/classes',
              createdAt: now - 60 * DAY,
            },
          ],
        },
        {
          keyword: 'cafe',
          target: 'https://www.cocoaroastery.com/visit-the-cafe',
          plan: 'premium',
          createdAt: now - 45 * DAY,
          expiresAt: now + 320 * DAY,
          subslinks: [
            {
              name: 'menu',
              target: 'https://www.cocoaroastery.com/cafe/menu.pdf',
              createdAt: now - 40 * DAY,
            },
          ],
        },
        {
          keyword: 'holiday-gifts',
          target: 'https://www.cocoaroastery.com/shop/gift-boxes?utm_source=slink',
          plan: 'free',
          createdAt: now - 27 * DAY,
          expiresAt: now + 3 * DAY,
        },
        {
          keyword: 'tasting-night',
          target: 'https://www.cocoaroastery.com/events/winter-tasting-night',
          plan: 'free',
          createdAt: now - 32 * DAY,
          expiresAt: now - 2 * DAY,
        },
      ],
    }),
  },
};
