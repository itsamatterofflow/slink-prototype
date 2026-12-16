// Keyboard-only + reduced-motion pass. Usage: node scripts/qa/keyboard.mjs [baseUrl]
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:5173';
const b = await chromium.launch();
const errs = [];
const ok = (c, msg) => (c ? console.log('ok  ', msg) : errs.push('FAIL ' + msg));
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await ctx.newPage();
p.on('pageerror', (e) => errs.push(e.message));
const active = () =>
  p.evaluate(() => {
    const a = document.activeElement;
    return {
      id: a.id,
      tag: a.tagName,
      text: (a.textContent || '').trim().slice(0, 40),
      ring: getComputedStyle(a).boxShadow !== 'none' || getComputedStyle(a).outlineStyle !== 'none',
    };
  });
const tabTo = async (pred, max = 40) => {
  for (let i = 0; i < max; i++) {
    await p.keyboard.press('Tab');
    const a = await active();
    if (pred(a)) return a;
  }
  return null;
};

// Landing
await p.goto(base + '/');
await p.evaluate(() => localStorage.removeItem('slink:v1'));
await p.reload();
await p.locator('#hero-title').waitFor();
await p.keyboard.press('Tab');
let a = await active();
ok(
  a.text === 'Skip to content' && (await p.locator('.skip-link').isVisible()),
  'first Tab = visible skip link',
);
await p.keyboard.press('Enter');
a = await tabTo((x) => x.id === 'hero-url', 5);
ok(a, 'skip link lands in main: next Tab reaches the URL field');
ok(a?.ring, 'URL field shows a focus style');
a = await tabTo((x) => x.text === 'Start slinking' || x.text.includes('Start slinking'), 4);
await p.goto(base + '/');
await p.locator('#hero-title').waitFor();
a = await tabTo((x) => x.text === 'How it works');
ok(a?.ring, 'nav link has a visible focus ring');
a = await tabTo((x) => x.text.startsWith('How long does a free'));
ok(a?.ring, 'FAQ question reachable with a focus ring');
await p.keyboard.press('Enter');
ok((await p.getAttribute('#faq-free-q', 'aria-expanded')) === 'true', 'Enter opens an FAQ answer');
await p.keyboard.press('Space');
ok((await p.getAttribute('#faq-free-q', 'aria-expanded')) === 'false', 'Space closes it');
a = await tabTo((x) => x.text === 'Privacy Policy');
ok(a, 'footer links reachable');

// Hero submit with Enter
await p.goto(base + '/');
await p.locator('#hero-url').focus();
await p.keyboard.type('cocoaroastery.com/shop/single-origin-bars');
await p.keyboard.press('Enter');
await p.waitForURL(/\/create\?url=/);
ok(true, 'Enter in the URL field opens the link creator');

// Create flow, keyboard only
await p.locator('#keyword').waitFor();
a = await active();
ok(a.tag === 'H1', 'focus starts on the step heading');
await p.keyboard.press('Tab');
ok((await active()).id === 'keyword', 'Tab → keyword field');
await p.keyboard.type('chocolate');
await p.keyboard.press('Enter');
await p.locator('h1', { hasText: 'is taken' }).waitFor();
ok((await active()).id === 'keyword', 'taken: focus stays in the field (text selected)');
await p.keyboard.type('shop');
await p.keyboard.press('Enter');
await p.locator('dialog[open]').waitFor();
a = await active();
ok(
  await p.evaluate(() => document.querySelector('dialog[open]').contains(document.activeElement)),
  'premium dialog traps focus inside',
);
a = await tabTo((x) => x.id === 'premium-agree', 6);
ok(a, 'checkbox reachable by Tab');
ok(
  await p.evaluate(
    () =>
      getComputedStyle(document.querySelector('#premium-agree + .checkbox__icon')).boxShadow !==
      'none',
  ),
  'checkbox shows a focus ring',
);
await p.keyboard.press('Space');
ok(await p.isChecked('#premium-agree'), 'Space ticks the checkbox');
await p.keyboard.press('Escape');
ok(
  (await p.locator('dialog[open]').count()) === 0 && (await active()).id === 'keyword',
  'Esc closes dialog, focus back on keyword',
);
await p.keyboard.press('ControlOrMeta+a');
await p.keyboard.type('chocolate-bar');
await p.keyboard.press('Enter');
await p.locator('#email').waitFor();
ok((await active()).tag === 'H1', 'new step: focus on its heading');
await p.keyboard.press('Tab');
await p.keyboard.type('maya@cocoaroastery.com');
await p.keyboard.press('Enter');
await p.locator('#firstName').waitFor();
await p.keyboard.press('Tab');
await p.keyboard.type('Maya');
await p.keyboard.press('Tab');
await p.keyboard.type('Ortiz');
await p.keyboard.press('Tab');
await p.keyboard.type('Cocoa!2026');
await p.keyboard.press('Tab');
a = await active();
ok(a.tag === 'BUTTON' && a.ring !== undefined, 'Tab → show/hide password button');
await p.keyboard.press('Enter');
ok((await p.getAttribute('#password', 'type')) === 'text', 'Enter toggles password visibility');
await p.keyboard.press('Tab');
ok((await active()).text === 'Finish sign up', 'Tab → Finish sign up');
await p.keyboard.press('Enter');
await p.locator('h1', { hasText: 'Account created' }).waitFor();
await p.keyboard.press('Tab');
ok((await active()).text === 'Open dashboard', 'Tab → Open dashboard');
await p.keyboard.press('Enter');
await p.locator('.dash__list').waitFor();
ok(true, 'Enter opens the dashboard');

// Reduced motion
const r = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
const q = await r.newPage();
await q.goto(base + '/');
await q.locator('#hero-title').waitFor();
ok(
  (await q.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)) === 'auto',
  'reduce: no smooth scrolling',
);
ok(
  (await q.evaluate(() => getComputedStyle(document.querySelector('.btn')).transitionProperty)) ===
    'all'
    ? false
    : true,
  'reduce: button transitions off',
);
await q.click('#faq-free-q');
await q.waitForTimeout(60); // one or two frames; the normal animation takes 250ms
const full = await q.evaluate(() => {
  const el = document.getElementById('faq-free-a');
  return (
    el && Math.abs(el.getBoundingClientRect().height - el.scrollHeight) < 1 && el.scrollHeight > 0
  );
});
ok(full, 'reduce: FAQ answer opens without sliding');
await q.goto(`${base}/create?url=${encodeURIComponent('https://example.com/a')}`);
await q.fill('#keyword', 'shop');
await q.click('text=Claim Slink');
await q.locator('dialog[open]').waitFor();
ok(
  (await q.evaluate(
    () => getComputedStyle(document.querySelector('dialog[open]')).animationName,
  )) === 'none',
  'reduce: dialog has no entrance animation',
);

console.log(errs.length ? errs : 'no errors');
await b.close();
process.exit(errs.length ? 1 : 0);
