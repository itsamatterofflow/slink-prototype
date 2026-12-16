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
};
