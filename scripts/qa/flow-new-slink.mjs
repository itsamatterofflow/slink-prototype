// Click-through for the standalone /new-slink page (not in Figma): signed in from the dashboard
// (url → keyword → done → dashboard) and as a new visitor (url → keyword → email → account).
// Never lands on the landing page. Works against dev or the live site.
// Usage: node scripts/qa/flow-new-slink.mjs [baseUrl] [shotDir]
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:5173';
const dir = process.argv[3];
const b = await chromium.launch();
const errs = [];
const ok = (c, msg) => (c ? console.log('ok  ', msg) : errs.push('FAIL ' + msg));
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
p.on('pageerror', (e) => errs.push(e.message));
// GitHub Pages serves deep links via 404.html with a 404 status: ignore that one.
p.on(
  'console',
  (m) => m.type() === 'error' && !/status of 404/.test(m.text()) && errs.push(m.text()),
);
const shot = async (name) => dir && (await p.screenshot({ path: `${dir}/new-${name}.png` }));
const btn = (name) => p.getByRole('button', { name, exact: true });
const path = () => new URL(p.url()).pathname.replace(/^\/slink-prototype/, '');
const seed = async (label) => {
  await btn('Demo').click();
  await p.getByRole('button', { name: label }).click();
  await btn('Demo').click();
};

// Signed in: dashboard → new Slink
await p.goto(base + '/');
await seed(/^Busy account/);
await p.goto(base + '/dashboard');
await p.getByRole('link', { name: 'Claim a new Slink' }).click();
await p.locator('h1', { hasText: 'What link would you like' }).waitFor();
ok(path() === '/new-slink', 'dashboard button → /new-slink');
ok(await p.evaluate(() => document.activeElement.tagName === 'H1'), 'focus on step heading');
ok((await p.locator('.create__summary').count()) === 0, 'no summary before a URL');
ok(await btn('Continue').isDisabled(), 'Continue disabled when empty');
await shot('url');
await p.fill('#url', 'not a link');
await p.locator('#url').blur();
ok(await p.locator('#url-error').isVisible(), 'bad URL flagged on blur');
await p.fill('#url', 'cocoaroastery.com/winter-menu');
await btn('Continue').click();
await p.locator('h1', { hasText: 'What word would you like' }).waitFor();
ok(path() === '/new-slink', 'still on /new-slink');
ok(
  (await p.textContent('.create__url')) === 'https://cocoaroastery.com/winter-menu',
  'Your URL shown, normalized',
);
await btn('Go back').click();
await p.locator('h1', { hasText: 'What link would you like' }).waitFor();
ok(
  (await p.inputValue('#url')) === 'https://cocoaroastery.com/winter-menu',
  'Go back → url step, prefilled',
);
await btn('Continue').click();
await p.fill('#keyword', 'winter-menu');
await btn('Claim Slink').click();
await p.locator('h1', { hasText: 'Slink added to your account' }).waitFor();
ok(true, 'signed in: skips email/account');
await p.getByRole('link', { name: 'Open dashboard' }).click();
await p.locator('h2', { hasText: 'slink.com/winter-menu' }).waitFor();
ok(path() === '/dashboard', 'new Slink on the dashboard');
await p.getByRole('link', { name: 'Claim a new Slink' }).click();
await p.locator('#url').waitFor();
await btn('Go back').click();
await p.waitForURL(/\/dashboard$/);
ok(true, 'signed in: Go back from url step → dashboard');

// New visitor: direct link, full sign-up
await seed('Reset demo');
await p.goto(base + '/new-slink');
await p.fill('#url', 'https://www.cocoaroastery.com/shop');
await btn('Continue').click();
await p.fill('#keyword', 'single-origin');
await btn('Claim Slink').click();
await p.locator('#email').waitFor();
ok(path() === '/new-slink', 'visitor: email step on /new-slink');
await p.fill('#email', 'maya@cocoaroastery.com');
await btn('Continue').click();
await p.fill('#firstName', 'Maya');
await p.fill('#lastName', 'Ortiz');
await p.fill('#password', 'Cocoa!2026');
await btn('Finish sign up').click();
await p.locator('h1', { hasText: 'Account created' }).waitFor();
ok(true, 'visitor: account created');
await seed('Reset demo');
await p.goto(base + '/new-slink');
await btn('Go back').click();
await p.waitForURL((u) => /^\/(slink-prototype\/?)?$/.test(new URL(u).pathname));
ok(true, 'visitor: Go back from url step → home');

const m = await b.newPage({ viewport: { width: 375, height: 812 } });
await m.goto(base + '/new-slink');
await m.locator('#url').waitFor();
ok(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '375: no overflow');
if (dir) await m.screenshot({ path: `${dir}/new-375.png`, fullPage: true });

await b.close();
if (errs.length) {
  console.log(errs.join('\n'));
  process.exit(1);
}
console.log('new-slink flow passed');
