// Click-through for the landing page (Figma "home v2a" 13:215).
// Usage: node scripts/qa/flow-landing.mjs [baseUrl] [mobileHeroShot]
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:5173';
const shot = process.argv[3];
const b = await chromium.launch();
const errs = [];
const ok = (c, msg) => (c ? console.log('ok  ', msg) : errs.push('FAIL ' + msg));
const watch = (p) => {
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
};

// Desktop
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
watch(p);
await p.goto(base + '/');
await p.evaluate(() => window.__app.reset());
await p.waitForSelector('#hero-title');
ok((await p.locator('nav[aria-label="Main"] a').count()) === 7, 'nav has 6 named links + login');
await p.click('text=Claim your Slink');
ok(await p.locator('#hero-url-error').isVisible(), 'empty submit shows error');
ok(await p.evaluate(() => document.activeElement.id === 'hero-url'), 'focus moves to URL field');
await p.fill('#hero-url', 'not a url');
await p.locator('#hero-url').blur();
ok((await p.getAttribute('#hero-url', 'aria-invalid')) === 'true', 'invalid URL flagged on blur');
await p.click('button:has-text("Start slinking")');
ok(
  await p.evaluate(() => document.activeElement.id === 'hero-url'),
  'Start slinking focuses field',
);
await p.fill('#hero-url', 'www.cocoaroastery.com/shop/single-origin-bars');
ok((await p.locator('#hero-url-error').count()) === 0, 'error clears when fixed');
await p.click('text=Claim your Slink');
await p.waitForURL(/\/create\?url=/);
ok(
  new URL(p.url()).searchParams.get('url') ===
    'https://www.cocoaroastery.com/shop/single-origin-bars',
  'navigates to /create with normalized URL',
);
await p.goBack();
await p.waitForSelector('#hero-title');
await p.click('nav[aria-label="Main"] >> text=Pricing');
await p.waitForTimeout(800);
ok(await p.locator('#pricing-title').isVisible(), 'Pricing nav link scrolls to section');
ok((await p.textContent('.price-card__price')).includes('$99'), 'price card shows $99');
await p.click('button:has-text("How long does a free Slink last?")');
ok(
  (await p.getAttribute('button:has-text("How long does a free Slink last?")', 'aria-expanded')) ===
    'true',
  'FAQ opens',
);
await p.click('button:has-text("Play the Slink video")');
ok(await p.locator('dialog[open]').isVisible(), 'video tile opens dialog');
await p.keyboard.press('Escape');
await p.click('text=Choose yearly');
await p.waitForTimeout(800);
ok(p.url().endsWith('#claim'), 'Choose yearly goes to the claim form');
await p.click('footer >> text=Privacy Policy');
await p.waitForURL(/\/privacy$/);
ok(
  await p
    .locator('h1', { hasText: 'Privacy Policy' })
    .waitFor()
    .then(
      () => true,
      () => false,
    ),
  'footer link → placeholder page',
);

// Mobile
const m = await b.newPage({ viewport: { width: 390, height: 844 } });
watch(m);
await m.goto(base + '/');
await m.waitForSelector('#hero-title');
ok(await m.locator('.nav__links').isHidden(), 'mobile: links collapsed');
await m.click('button:has-text("Menu")');
ok(await m.locator('.nav__links').isVisible(), 'mobile: menu opens');
await m.click('.nav__links >> text=FAQ');
ok(await m.locator('.nav__links').isHidden(), 'mobile: menu closes after choosing');
const overflow = await m.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
ok(!overflow, 'mobile: no horizontal scroll');
if (shot) {
  await m.evaluate(() => window.scrollTo(0, 0));
  await m.waitForTimeout(600);
  await m.screenshot({ path: shot });
}
console.log(errs.length ? errs : 'no errors');
await b.close();
process.exit(errs.length ? 1 : 0);
