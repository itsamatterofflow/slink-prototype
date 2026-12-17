// Click-through for the dashboard (not in Figma). Seeds the "steady" demo state, then: stats,
// banner, copy, edit destination (invalid → valid), add subslink, pack limit, remove, upgrade,
// delete, empty state. Works against dev or the live site. Usage: node scripts/qa/flow-dashboard.mjs [baseUrl] [shotDir]
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:5173';
const dir = process.argv[3];
const b = await chromium.launch();
const errs = [];
const ok = (c, msg) => (c ? console.log('ok  ', msg) : errs.push('FAIL ' + msg));
const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 } });
await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(base).origin });
const p = await ctx.newPage();
p.on('pageerror', (e) => errs.push(e.message));
// GitHub Pages serves deep links (/dashboard) via 404.html with a 404 status: ignore that one.
p.on(
  'console',
  (m) => m.type() === 'error' && !/status of 404/.test(m.text()) && errs.push(m.text()),
);
p.on('response', (r) => {
  if (r.status() >= 400 && r.request().resourceType() !== 'document')
    errs.push(`${r.status()} ${r.url()}`);
});
const shot = async (name) =>
  dir && (await p.screenshot({ path: `${dir}/dash-${name}.png`, fullPage: true }));
const toast = () => p.locator('.toast').textContent();
// Seeds through the Demo panel (works on dev and production; window.__app is dev-only).
const seed = async (page, label) => {
  await page.getByRole('button', { name: 'Demo', exact: true }).click();
  await page.getByRole('button', { name: label }).click();
  await page.getByRole('button', { name: 'Demo', exact: true }).click();
};
const card = (k) => p.locator('article', { has: p.locator('h2', { hasText: `slink.com/${k}` }) });

await p.goto(base + '/');
await seed(p, /^Busy account/);
await p.goto(base + '/dashboard');
await p.locator('h1', { hasText: 'Hi Maya' }).waitFor();
ok(await p.evaluate(() => document.activeElement.id === 'dash-title'), 'focus on heading');
ok((await p.locator('article').count()) === 4, '4 Slink cards');
ok((await p.locator('.dash__stat dd').first().textContent()) === '3', '3 active (1 expired)');
ok((await p.locator('.dash__stat dd').nth(2).textContent()) === '3', '3 subslinks');
ok((await p.textContent('.dash__banner')).includes('tasting-night has expired'), 'banner: expired');
ok((await card('tasting-night').textContent()).includes('Expired'), 'expired badge');
ok((await card('holiday-gifts').textContent()).includes('3 days left'), 'free badge, days left');
await shot('steady');

await card('cafe')
  .getByRole('button', { name: /^Copy link/ })
  .click();
ok((await toast()) === 'Copied slink.com/cafe', 'copy toast');
ok(
  (await p.evaluate(() => navigator.clipboard.readText())) === 'https://slink.com/cafe',
  'clipboard has the full URL',
);

const c = card('holiday-gifts');
await c.getByRole('button', { name: /^Edit destination/ }).click();
const input = c.getByLabel(/New destination/);
ok(await input.evaluate((el) => el === document.activeElement), 'edit: input focused');
await input.fill('not a link');
await c.getByRole('button', { name: 'Save' }).click();
ok(await c.locator('.field__error, [id$="-error"]').first().isVisible(), 'edit: invalid URL error');
await input.fill('cocoaroastery.com/holiday');
await c.getByRole('button', { name: 'Save' }).click();
ok(
  (await c.locator('.card__target a').getAttribute('href')) === 'https://cocoaroastery.com/holiday',
  'edit: saved + normalized',
);
ok(
  await p
    .waitForFunction(
      () => document.activeElement.textContent.startsWith('Edit destination'),
      null,
      {
        timeout: 2000,
      },
    )
    .then(
      () => true,
      () => false,
    ),
  'edit: focus back on Edit',
);

await c.getByRole('button', { name: /^\+ Add subslink/ }).click();
await c.getByLabel('Subslink word').fill('Stocking Stuffers!');
await c.getByLabel('Where should it go?').fill('cocoaroastery.com/stuffers');
await c.getByRole('button', { name: 'Add subslink', exact: true }).click();
ok(await c.getByText(/single hyphens/).isVisible(), 'sub: bad word flagged');
await c.getByLabel('Subslink word').fill('stocking-stuffers');
ok(
  (await c.locator('form').textContent()).includes('slink.com/holiday-gifts:stocking-stuffers'),
  'sub: live preview',
);
await c.getByRole('button', { name: 'Add subslink', exact: true }).click();
ok((await toast()).includes('Added slink.com/holiday-gifts:stocking-stuffers'), 'sub: added');
await c.getByRole('button', { name: /^\+ Add subslink/ }).click();
await c.getByLabel('Subslink word').fill('stocking-stuffers');
await c.getByLabel('Where should it go?').fill('cocoaroastery.com/x');
await c.getByRole('button', { name: 'Add subslink', exact: true }).click();
ok(await c.getByText(/already exists/).isVisible(), 'sub: duplicate refused');
await c.getByLabel('Subslink word').fill('advent');
await c.getByRole('button', { name: 'Add subslink', exact: true }).click();
ok((await c.locator('.subs-list__count').textContent()) === '2 of 2 used', 'sub: 2 of 2');
await c.getByRole('button', { name: /Add 3 more/ }).click();
ok((await c.locator('.subs-list__count').textContent()) === '2 of 5 used', 'sub: pack adds 3');
await c.getByRole('button', { name: 'Remove slink.com/holiday-gifts:advent' }).click();
ok((await c.locator('.subs-list__count').textContent()) === '1 of 5 used', 'sub: removed');

await card('tasting-night')
  .getByRole('button', { name: /^Renew/ })
  .click();
await p.locator('dialog[open]').waitFor();
ok((await p.textContent('#confirm-title')).includes('slink.com/tasting-night'), 'upgrade dialog');
await shot('upgrade-dialog');
await p.getByRole('button', { name: 'Pay $99/year' }).click();
await p
  .locator('dialog[open]')
  .waitFor({ state: 'detached' })
  .catch(() => {});
await p.waitForFunction(() => !document.querySelector('dialog[open]'));
ok((await card('tasting-night').textContent()).includes('$99/yr'), 'upgraded to $99/yr');
ok(
  (await p.textContent('.dash__banner')).includes('holiday-gifts expires in 3 days'),
  'banner moves on',
);

await card('holiday-gifts')
  .getByRole('button', { name: /^Delete/ })
  .click();
await p.getByRole('button', { name: 'Delete Slink', exact: true }).click();
await p.waitForFunction(() => !document.querySelector('dialog[open]'));
ok((await p.locator('article').count()) === 3, 'deleted');
ok((await p.locator('.dash__banner').count()) === 0, 'no free Slinks → no banner');
ok(await p.evaluate(() => document.activeElement.id === 'dash-title'), 'delete: focus → heading');
await p.keyboard.press('Escape');

await seed(p, 'Reset demo');
await p.getByText('You don’t have any Slinks yet.').waitFor();
ok(await p.getByRole('link', { name: 'Claim your Slink' }).isVisible(), 'empty state');
await shot('empty');

const m = await b.newPage({ viewport: { width: 375, height: 812 } });
await m.goto(base + '/');
await seed(m, /^Busy account/);
await m.goto(base + '/dashboard');
await m.locator('article').first().waitFor();
ok(
  await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  '375: no sideways scroll',
);
if (dir) await m.screenshot({ path: `${dir}/dash-375.png`, fullPage: true });

await b.close();
if (errs.length) {
  console.log(errs.join('\n'));
  process.exit(1);
}
console.log('dashboard flow passed');
