// Click-through for core components on the dev-only /components page.
// Usage: node scripts/qa/flow-components.mjs [baseUrl] [screenshotPath]
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:5173';
const shot = process.argv[3];
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
const ok = (c, msg) => {
  if (!c) {
    errs.push('FAIL ' + msg);
  } else console.log('ok  ', msg);
};
await p.goto(base + '/components');
await p.waitForSelector('h1');
await p.evaluate(() => document.fonts.ready);
ok(await p.evaluate(() => document.fonts.check('700 16px Mulish')), 'Mulish loaded');
ok(await p.locator('button', { hasText: 'Checking…' }).isDisabled(), 'loading button disabled');
ok(await p.locator('button', { hasText: 'Claim Slink' }).isDisabled(), 'disabled button');
const pw = p.locator('#g-pw');
ok((await pw.getAttribute('type')) === 'password', 'password hidden');
await p.click('button[aria-label="Show password"]');
ok((await pw.getAttribute('type')) === 'text', 'eye toggles to visible');
ok((await p.getAttribute('#g-kw2', 'aria-invalid')) === 'true', 'error field aria-invalid');
await p.click('label[for="g-cb"]');
ok(await p.isChecked('#g-cb'), 'checkbox toggles');
await p.keyboard.press('Space');
const q2 = p.locator('button', { hasText: 'How long does a free Slink last?' });
await q2.click();
ok((await q2.getAttribute('aria-expanded')) === 'true', 'accordion opens');
ok(
  (await p.locator('button', { hasText: 'What is a Slink?' }).getAttribute('aria-expanded')) ===
    'false',
  'accordion single-open',
);
await p.click('text=Open dialog');
ok(await p.locator('dialog[open]').isVisible(), 'dialog opens');
await p.keyboard.press('Escape');
ok((await p.locator('dialog[open]').count()) === 0, 'Esc closes dialog');
if (shot) await p.screenshot({ path: shot, fullPage: true });
console.log(errs.length ? errs : 'no errors');
await b.close();
process.exit(errs.length ? 1 : 0);
