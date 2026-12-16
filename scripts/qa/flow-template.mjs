// Click-through check for one flow. Copy to scripts/qa/flow-<name>.mjs and fill in steps.
// Prints one ✓ line per step and "no console errors" at the end; exits non-zero on failure.
// Usage: node scripts/qa/flow-<name>.mjs <baseUrl> <outDir>
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const [, , base = 'http://localhost:5173', out = '.qa'] = process.argv;
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
const step = (s) => console.log('✓', s);
const shot = (n) => page.screenshot({ path: path.join(out, n), fullPage: true });

// Seed a known state (dev-only hook exposed by the app):
await page.goto(base + '/');
await page.evaluate(async () => window.__app?.seed?.('default'));

// --- steps: prefer role/label locators; add { exact: true } when names overlap ---
await page.goto(base + '/');
// await page.getByRole('button', { name: 'Save' }).click();
// await page.getByText('Saved.').waitFor({ timeout: 6000 });
step('page loads');
await shot('example.png');

console.log(errors.length ? `console errors:\n  ${errors.join('\n  ')}` : 'no console errors');
await browser.close();
