// Accessibility pass: axe (WCAG 2.1 A/AA) on every route and create-flow step, plus horizontal
// overflow at 375/768/1280. Usage: node scripts/qa/a11y.mjs [baseUrl]
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
const base = process.argv[2] || 'http://localhost:5173';
const url = encodeURIComponent('https://www.cocoaroastery.com/shop/single-origin-bars');
const b = await chromium.launch();
const results = [];
// Brand colour pairs straight from Figma, pending a design decision (see plan §5). Reported, not failed.
const KNOWN = ['#howto-title > em', '.howto__url > span', '#subs-title > em'];
const known = [];

async function scan(p, name) {
  await p.waitForTimeout(450); // let step/dialog transitions settle
  const r = await new AxeBuilder({ page: p })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  for (const v of r.violations) {
    const nodes = v.nodes.filter((n) => !KNOWN.includes(n.target.join(' ')));
    v.nodes
      .filter((n) => KNOWN.includes(n.target.join(' ')))
      .forEach((n) => known.push(`${name}: ${n.target.join(' ')}`));
    if (!nodes.length) continue;
    v.nodes = nodes;
    results.push(
      `${name}: [${v.impact}] ${v.id} — ${v.help} (${v.nodes.length}×: ${v.nodes
        .slice(0, 2)
        .map((n) => n.target.join(' '))
        .join(' | ')})`,
    );
  }
  console.log(`axe ${name}: done`);
}

const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await ctx.newPage();
await p.goto(base + '/');
await p.evaluate(() => localStorage.removeItem('slink:v1'));
for (const [route, name] of [
  ['/', 'landing'],
  ['/dashboard', 'dashboard (empty)'],
  ['/new-slink', 'new slink: url step'],
  ['/login', 'login placeholder'],
  ['/nope', '404'],
]) {
  await p.goto(base + route);
  await p.locator('h1').first().waitFor();
  await p.waitForTimeout(400);
  await scan(p, name);
}
// FAQ open + video dialog
await p.goto(base + '/');
await p.click('button:has-text("Play the Slink video")');
await p.waitForTimeout(600); // let the dialog fade in before measuring contrast
await scan(p, 'landing + video dialog');

// Create flow, every step
const btn = (n) => p.getByRole('button', { name: n, exact: true });
await p.goto(`${base}/create?url=${url}`);
await p.locator('#keyword').waitFor();
await scan(p, 'create 01a');
await p.fill('#keyword', 'chocolate');
await btn('Claim Slink').click();
await p.locator('h1', { hasText: 'is taken' }).waitFor();
await scan(p, 'create 02a taken');
await p.fill('#keyword', 'shop');
await btn('Try again').click();
await p.locator('dialog[open]').waitFor();
await p.waitForTimeout(600);
await scan(p, 'create 03 premium dialog');
await p.locator('dialog').getByRole('button', { name: 'Go back' }).click();
await p.fill('#keyword', 'chocolate-bar');
await btn('Try again').click();
await p.locator('#email').waitFor();
await scan(p, 'create 04 email');
await p.fill('#email', 'maya@cocoaroastery');
await p.locator('#email').blur();
await scan(p, 'create 04 email error');
await p.fill('#email', 'maya@cocoaroastery.com');
await btn('Continue').click();
await p.locator('#firstName').waitFor();
await p.fill('#password', 'weak');
await p.locator('#password').blur();
await scan(p, 'create 05 account + error');
await p.fill('#firstName', 'Maya');
await p.fill('#lastName', 'Ortiz');
await p.fill('#password', 'Cocoa!2026');
await btn('Finish sign up').click();
await p.locator('h1', { hasText: 'Account created' }).waitFor();
await scan(p, 'create 06 done');
await p.goto(base + '/dashboard');
await p.locator('.dash__list').waitFor();
await scan(p, 'dashboard (with Slink)');
await p.evaluate(() => window.__app.seed('steady'));
await p.reload();
await p.locator('article').nth(3).waitFor();
await scan(p, 'dashboard (busy: expired, premium, subslinks)');

// Overflow at three widths
for (const w of [375, 768, 1280]) {
  const m = await b.newPage({ viewport: { width: w, height: 900 } });
  for (const route of ['/', `/create?url=${url}`, '/dashboard', '/nope']) {
    await m.goto(base + route);
    await m.locator('h1').first().waitFor();
    await m.waitForTimeout(300);
    const over = await m.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) results.push(`overflow ${w}px ${route}: ${over}px too wide`);
  }
  console.log(`overflow check ${w}px done`);
  await m.close();
}
if (known.length)
  console.log(
    '\nknown (Figma brand colours, pending decision):\n' + [...new Set(known)].join('\n'),
  );
console.log(results.length ? '\n' + results.join('\n') : '\nno issues');
await b.close();
process.exit(results.length ? 1 : 0);
