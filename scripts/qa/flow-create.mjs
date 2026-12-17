// Click-through for "Create a Slink" (Figma create slink 01a–06), following the demo script:
// chocolate (taken) → shop (premium dialog, go back) → chocolate-bar (available) → email →
// account → done → dashboard. Usage: node scripts/qa/flow-create.mjs [baseUrl] [shotDir]
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:5173';
const dir = process.argv[3];
const target = 'https://www.cocoaroastery.com/shop/single-origin-bars';
const b = await chromium.launch();
const errs = [];
const ok = (c, msg) => (c ? console.log('ok  ', msg) : errs.push('FAIL ' + msg));
const p = await b.newPage({ viewport: { width: 1440, height: 1080 } });
p.on('pageerror', (e) => errs.push(e.message));
// GitHub Pages serves deep links via 404.html with a 404 status: ignore that one.
p.on(
  'console',
  (m) => m.type() === 'error' && !/status of 404/.test(m.text()) && errs.push(m.text()),
);
const shot = async (name) => dir && (await p.screenshot({ path: `${dir}/create-${name}.png` }));
const btn = (name) => p.getByRole('button', { name, exact: true });

await p.goto(base + '/');
await p.evaluate(() => localStorage.removeItem('slink:v1')); // works on dev and production
await p.goto(base + '/create');
await p.waitForURL(/\/new-slink$/);
ok(true, 'no URL → standalone /new-slink page');

await p.goto(`${base}/create?url=${encodeURIComponent(target)}`);
await p.locator('h1', { hasText: 'What word would you like' }).waitFor();
ok((await p.textContent('.create__url')) === target, 'shows Your URL');
ok(await btn('Claim Slink').isDisabled(), '01a: Claim Slink disabled when empty');
ok(await p.evaluate(() => document.activeElement.tagName === 'H1'), 'focus on step heading');
await shot('01a');
await p.fill('#keyword', 'Choc late!');
await p.locator('#keyword').blur();
ok(await p.locator('#keyword-error').isVisible(), 'invalid characters flagged on blur');
await p.fill('#keyword', 'chocolate');
ok(await btn('Claim Slink').isEnabled(), '01b: enabled once typed');
await shot('01b');
await btn('Claim Slink').click();
ok(await btn('Checking…').isVisible(), '01c: Checking… while it looks');
await shot('01c');
await p.locator('h1', { hasText: 'is taken' }).waitFor();
ok((await p.textContent('h1')).includes('slink.com/chocolate is taken'), '02a: taken message');
ok(await btn('Try again').isVisible(), '02a: button says Try again');
ok(await p.locator('.field__adornment img').isVisible(), '02a: info icon in field');
await shot('02a');
await p.fill('#keyword', 'chocolate-bar');
ok((await p.locator('.field__adornment').count()) === 0, '02b: icon clears for a new word');
await shot('02b');

await p.fill('#keyword', 'shop');
await btn('Try again').click();
await p.locator('dialog[open]').waitFor();
ok(await p.locator('#premium-title').isVisible(), '03: premium dialog for a 4-letter word');
await shot('03');
await p.locator('dialog').getByRole('button', { name: 'Continue' }).click();
ok(await p.locator('dialog [role="alert"]').isVisible(), '03: must tick the box to continue');
await p.locator('dialog').getByRole('button', { name: 'Go back' }).click();
ok((await p.locator('dialog[open]').count()) === 0, '03: Go back closes the dialog');
ok(await p.evaluate(() => document.activeElement.id === 'keyword'), '03: focus back on keyword');

await p.fill('#keyword', 'chocolate-bar');
await btn('Try again').click();
await p.locator('h1', { hasText: 'Free Slinks are only active' }).waitFor();
ok(p.url().includes('step=email'), '04a: email step in the URL');
ok(
  (await p.textContent('.create__summary')).includes('slink.com/chocolate-bar'),
  '04a: Will point to',
);
ok(await btn('Continue').isDisabled(), '04a: Continue disabled when empty');
await shot('04a');
await p.goBack();
await p.locator('h1', { hasText: 'What word would you like' }).waitFor();
ok(true, 'browser back returns to the keyword step');
await p.goForward();
await p.locator('h1', { hasText: 'Free Slinks' }).waitFor();
await p.fill('#email', 'maya@cocoaroastery');
await btn('Continue').click();
ok(await p.locator('#email-error').isVisible(), 'bad email rejected');
await p.fill('#email', 'maya@cocoaroastery.com');
await shot('04b');
await btn('Continue').click();

await p.locator('h1', { hasText: 'Finish creating your free account' }).waitFor();
ok(await btn('Finish sign up').isDisabled(), '05a: Finish disabled until filled');
await shot('05a');
await p.fill('#firstName', 'Maya');
await p.fill('#lastName', 'Ortiz');
await p.fill('#password', 'cocoa2026');
await btn('Finish sign up').click();
ok((await p.textContent('#password-error')).includes('capital'), 'weak password rejected');
await p.fill('#password', 'Cocoa!2026');
await p.click('button[aria-label="Show password"]');
ok((await p.getAttribute('#password', 'type')) === 'text', 'eye shows the password');
await p.click('button[aria-label="Hide password"]');
await shot('05b');
await btn('Finish sign up').click();
ok(await btn('Creating account…').isVisible(), 'saving state');
await p.locator('h1', { hasText: 'Account created' }).waitFor();
await shot('06');
const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('slink:v1')));
ok(saved.account?.email === 'maya@cocoaroastery.com', 'account saved');
ok(saved.slinks[0]?.keyword === 'chocolate-bar' && saved.slinks[0]?.plan === 'free', 'slink saved');
await p.getByRole('link', { name: 'Open dashboard' }).click();
await p.locator('h1', { hasText: 'Hi Maya' }).waitFor();
ok((await p.textContent('.dash__list')).includes('chocolate-bar'), 'dashboard lists the new Slink');

// Signed in: second Slink skips email/account; own keyword now counts as taken.
await p.goto(`${base}/create?url=${encodeURIComponent('https://www.cocoaroastery.com/menu')}`);
await p.fill('#keyword', 'chocolate-bar');
await btn('Claim Slink').click();
await p.locator('h1', { hasText: 'is taken' }).waitFor();
ok(true, 'already-owned keyword is taken');
await p.fill('#keyword', 'hot-cocoa-menu');
await btn('Try again').click();
await p.locator('h1', { hasText: 'Slink added to your account' }).waitFor();
ok(
  (await p.evaluate(() => JSON.parse(localStorage.getItem('slink:v1')).slinks.length)) === 2,
  'signed-in: added directly',
);

// Mobile
const m = await b.newPage({ viewport: { width: 390, height: 844 } });
await m.goto(`${base}/create?url=${encodeURIComponent(target)}`);
await m.locator('#keyword').waitFor();
ok(
  !(await m.evaluate(() => document.documentElement.scrollWidth > innerWidth)),
  'mobile: no sideways scroll',
);
if (dir) await m.screenshot({ path: `${dir}/create-mobile.png`, fullPage: true });

console.log(errs.length ? errs : 'no errors');
await b.close();
process.exit(errs.length ? 1 : 0);
