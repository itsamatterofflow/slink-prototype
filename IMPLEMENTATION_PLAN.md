# Slink prototype: implementation plan

## 0. Status

- Design source: Figma link mode (file "Slink"; URL + file key kept locally in `.figma-cache/source.txt`, not committed). No .fig. Cached MCP output in `.figma-cache/`, reference PNGs in `design-reference/` (both local only).
- Figma calls used: 28 (1 session, 3 metadata, 5 screenshots, 1 variables, 9 design context incl. 1 failed on a page node, 9 download_assets). No rate limit hit.
- Last updated: 2026-12-16. Repo: https://github.com/itsamatterofflow/slink-prototype (public) · Site: https://itsamatterofflow.github.io/slink-prototype/
- Current step: plan §2 steps 1–6 done + **dashboard built** (2026-12-16, from existing patterns; still no Figma design) → next: **7 README + tests** (and the brand-contrast decision below).
- Figma calls used: +3 on 2026-12-16 for the dashboard (session, page list, flow page metadata) — confirmed no dashboard frame exists.

**Brief (from the user, 2026-12-16):** the site lives on GitHub (Pages). It opens on the landing page; the hero URL input + CLAIM YOUR SLINK button opens the link-creation app, which should feel like a working link shortener. No dashboard design yet — build it later; until then OPEN DASHBOARD goes to a labelled placeholder.

## 1. Inventory

| Page | What's on it | Key frames (node ids) |
| ---- | ------------ | --------------------- |
| cover (0:1) | Cover illustration only | — |
| inspiration (0:2) | Mood board (not read; not needed for build) | — |
| flow (0:10) | "Create a Slink" flow, 11 desktop states (1440×1080) + one screenshot of the old site's sign-up (`01`, 67:1880, labelled "Original Design") | 01a 0:691 → 06 7:2072 |
| website (13:200) | `home v2a` (13:215) — new 1440×5126 landing page. `original home` (13:213) is a screenshot of the old site (reference only). Loose `main artwork` (157:298), `Group 169` (160:317) | 13:215 |
| global components (0:1894) | button (primary/secondary/tertiary), input (placeholder/focused), badge large/small, box, accordion (open/closed), icons (info, eye, chevron, play, circle check/blank), "slinky" squiggle divider, color scheme, fonts | 3:488, 3:486, 3:485, 0:1933, 3:487, 3:435, 3:484, 3:434 |

**Landing page (13:215) sections:** nav (logo, 6× "Section" links, LOGIN) → hero "Use Smarter Links Everyone Will Remember" + URL input + CLAIM YOUR SLINK → yellow "How to Slink" (Assign / Reserve / Share) → "Own your words and turn them into Slinks" (cards + video tile) → purple "Get the most out of your Slink" (subslink pills) → navy "Slinks and subslinks can redirect to anything that has a URL" + $19.99/year pricing card → FAQ accordion (4) → footer (Contact Us, Terms, Privacy).

**Create-a-Slink flow (all share a left "How to Slink" panel + GO BACK starburst):**

| Frame | State |
| ----- | ----- |
| 01a 0:691 | Your URL shown; keyword input empty; CLAIM SLINK disabled |
| 01b 0:599 | Keyword "chocolate" typed; CLAIM SLINK enabled |
| 01c 0:507 | CHECKING… (loading) |
| 02a 5:766 | "slink.com/chocolate is taken. Try another keyword." + info icon; TRY AGAIN |
| 02b 0:76 | New keyword "chocolate-bar" typed |
| 03 0:494 | Modal "Hey, that's a Premium Slink!" $999/yr, must tick checkbox; GO BACK / CONTINUE |
| 04a 0:387 | "Will point to slink.com/chocolate-bar"; free = 30 days, email input empty; CONTINUE disabled |
| 04b 0:280 | Email filled; CONTINUE enabled |
| 05a 0:185 | "Finish creating your free account": first/last name, password (eye toggle), rules hint; FINISH SIGN UP disabled |
| 05b 6:887 | Filled; enabled |
| 06 7:2072 | "Account created. Continue to the dashboard…" OPEN DASHBOARD |

**Tokens (Figma variables):** 01 `#221952` (navy/text), 02 `#421E8D` (deep purple), 03 `#F7F7F7` (bg), 04 `#AE62FF` (purple accent), 05 `#FFFFFF`, 06 `#82D6FF` (sky / primary button), 07 `#FF73DE` (pink), tertiary `#FFC900` (yellow). One mode (no dark). Type: rounded geometric display + humanist sans — family names to be read in Step 2 (one `get_design_context` on the fonts frame 54:176). Radii: pill buttons/badges, 8px inputs, ~40px section corners.
**Assets:** "~Slink." wordmark + sparkle, illustrated characters, squiggle divider, starbursts, decorative shapes → export via `download_assets` (never redraw).
**Not designed:** dashboard (target of OPEN DASHBOARD), login, mobile layouts (everything is 1440 desktop), Contact/Terms/Privacy, the "Section" nav targets, video modal, FAQ copy beyond 1 answer, how the flow is entered with the hero URL (implied), premium-keyword rule.

## 2. Steps (one commit each, stop and check in after each)

1. Scaffold: Vite + React + router, ESLint 9 + jsx-a11y + Prettier, `tokens.css` from the variables above, fonts, base.css, 404, error boundary, Demo panel.
2. Core components + assets: Button (primary/secondary/tertiary/disabled/loading), TextField (placeholder/focused/error/password eye), Badge/Pill, Accordion, Dialog, Starburst "Go back", Squiggle divider, Logo, icon map; export illustrations.
3. Landing page (`/`, the entry point): all sections; hero URL input validates the URL and CLAIM YOUR SLINK opens `/create` with it as "Your URL"; FAQ accordion, anchor nav, responsive down to 375.
4. Create-a-Slink flow (`/create`): states 01a→06 as one stepper with real behavior — keyword validation (slug chars), fake availability check (loading → taken / premium / available from a seeded list), premium dialog with required checkbox, email validation, account form with password rules + show/hide, success. GO BACK steps back. Playwright click-through script.
5. Dashboard: ~~placeholder~~ → built from existing patterns on request (2026-12-16), not in Figma. `scripts/qa/flow-dashboard.mjs`. Login: still a placeholder.
6. QA pass: axe, keyboard, reduced motion, 375/768/1280, mismatch list.
7. README, Vitest tests (slug + password + email validation, storage), deploy to GitHub Pages (ask before creating the repo / making it public; base-path + 404.html setup from lessons.md).

Best practices per step: validation on blur, disabled→enabled buttons as in Figma, loading states, focus moved to the new step heading, `aria-live` for "taken" messages, dialog focus trap, reduced motion for decorative animation.

## 3. Choices

| Decision | Choice | Why |
| -------- | ------ | --- |
| Stack | React + Vite, react-router, plain CSS + tokens.css, Motion | Skill default; small marketing site + one flow |
| Data | localStorage behind `src/utils/storage.js`, fake delays | No backend in the design |
| Flow structure | One route with internal steps (URL `?step=`) | Left panel is shared; back button works |
| Taken/premium logic | Seeded taken list of popular business keywords; keywords ≤ 4 chars = premium | User answer 2; makes all Figma states reachable |

## 4. Folder structure

```
src/
  main.jsx  App.jsx  routes.jsx
  styles/ tokens.css base.css
  components/ Button TextField Accordion Dialog Pill Starburst Squiggle Logo Icon DemoPanel
  pages/ Home/ (sections) CreateSlink/ (steps) NotFound
  utils/ storage.js validation.js iconMap.js
  seed/ demo states
  assets/ (exported from Figma)
scripts/qa/ flow-create.mjs shoot.mjs
design-reference/  (Figma screenshots)
```

## 5. Open questions and deviations from Figma

Answers (2026-12-16):
1. Pricing follows the sign-up flow: free Slink active 30 days, standard $99/year, premium $999/year. **Deviation:** landing price card $19.99 → $99.
2. Premium = keyword of 4 characters or fewer. Taken list = popular business keywords (e.g. chocolate, coffee, pizza, deals, coupons, careers, booking, giveaway, newsletter, discount, menu-specials…).
3. Mobile: adapt the desktop design down to 375 (not in Figma; logged per screen).
4. Nav: replace the six "Section" placeholders with real names → How it works · Why Slink · Subslinks · Pricing · FAQ · Contact (anchors). **Deviation** from Figma placeholder copy. LOGIN → placeholder page.
5. Fonts: closest free (Google Fonts) match to the Figma fonts.
6. (No answer → default) Video tile, Contact/Terms/Privacy: simple labelled placeholders.

Deviations:
- Components: pills, accordion and boxes drawn in CSS (plain rounded rects + 2px border) so they stretch with text; sparkle, stars, starburst, slant box, wave and icons are the Figma SVGs. Wave = Figma "slinky" segment rotated to horizontal and tiled.
- Field errors: bold deep purple + info icon (Figma has no red); no error color added.
- Dev-only `/components` gallery (not in production build) + `scripts/qa/flow-components.mjs`.
- Landing: FAQ questions 2–4 + answers written (Figma has "Frequently asked question?" placeholders); Q1 answer is Figma's copy (typo "slink owners" → "slink owner’s", "setup" → "set up").
- Landing: video tile opens a "Video coming soon" dialog; CHOOSE YEARLY jumps to the hero claim form; START SLINKING badge focuses the URL field; footer links → placeholder pages; © line added to footer.
- Landing: illustrations are Figma SVG exports with the page/frame background rects removed. Hero art is clipped at the page edge as in Figma.
- Landing: mobile/tablet layouts (≤1100, ≤900, ≤480) adapted — nav collapses to a menu, sections stack, pills wrap, price card no longer overlaps the FAQ.
- Create flow: `/create?url=…&step=keyword|email|account|done` (from the landing hero); browser Back moves between steps; GO BACK starburst = previous step (home from the first/last step). No `url` → `/new-slink`.
- `/new-slink` (**not in Figma**, user request 2026-12-16): standalone create page that never goes through the landing page. Same layout as the create flow with an extra first step, "What link would you like to turn into a Slink?" (URL field, hero validation), then keyword → (email → account for new visitors) → done, all on `/new-slink?url=…&step=…`. GO BACK from the url step → dashboard if signed in, else home. Dashboard "Claim a new Slink" / empty-state buttons link here. QA: `scripts/qa/flow-new-slink.mjs`.
- Create flow demo script: chocolate (taken) → shop (premium dialog) → chocolate-bar (available, free). Tip lives in the Demo panel, not on the page.
- Create flow: Figma shows the premium dialog after "chocolate-bar"; here it appears for ≤4-character keywords (answer 2), e.g. "shop".
- Create flow: premium dialog CONTINUE stays enabled as in Figma but asks you to tick the box first; email step has premium wording (not in Figma); signed-in visitors skip email/account and see "Slink added to your account" (not in Figma).
- Create flow: field validation (keyword characters, email format, names, password rules) with messages under the field; info icon in the field for a taken keyword, as in 02a.
- Create flow mobile (≤1100): panel becomes a header with rounded bottom; decorations/arrow hidden on small screens; GO BACK sits below the form.
- Dashboard (`/dashboard`, **not in Figma**, user asked for it 2026-12-16): designed from site patterns — landing nav, "How to Slink" squiggle heading, white cards, sky/yellow/pink accents, yellow pricing-card banner, premium-dialog layout for confirmations, pill style for subslinks. Features: stat tiles (active Slinks, clicks last 30 days, subslinks); banner for the free Slink closest to expiry (or expired); per Slink: plan badge, destination link, fake click count + 14-day bars, created/renews dates, Copy link (toast), Edit destination (inline, URL validated + normalized), Keep it/Renew ($99/yr, confirm dialog), Delete (confirm dialog, focus → heading); subslinks `slink.com/word:sub` (2 included, +3 for $5.99/yr per landing price card), add (validated, duplicate check, live preview) / copy / remove. Empty state → claim. Click numbers are fake and deterministic (`utils/stats.js`); payments are demo only. New demo state "Busy account". Not built: sign out / account settings (login not designed).
- Copy fix: "completley" (04a) → "completely" (04b already has it right).
- Landing price card $19.99 → $99/year (answer 1).
- Nav "Section" ×6 → named anchors (answer 4).
- Font: Google Fonts only (user, 2026-12-16). Figma's Lota Grotesque → **Mulish** (user's pick). Poppins kept for button labels.

## 6. QA pass (2026-12-16)

Scripts (run against `npm run dev`, or the live site for flow-create): `scripts/qa/a11y.mjs` (axe WCAG 2.1 AA on every route/step + overflow at 375/768/1280), `keyboard.mjs` (keyboard-only journey + reduced motion), `flow-components.mjs`, `flow-landing.mjs`, `flow-create.mjs`.

Fixed in this pass:
- Contrast: muted label colour #7d7896 → #6e6889 (local token, 4.9:1 on #F7F7F7).
- Contrast: purple-section paragraph 22 → 24px so white on #AE62FF (3.5:1) counts as large text.
- Focus: each create-flow step heading now focuses itself after the step transition (before, focus stayed on the old step).
- Reduced motion: FAQ accordion no longer animates height (Motion's reducedMotion only covers transforms).
- Tablet: first "Own your words" card no longer keeps a tall empty area.

Open — Figma brand colours that fail WCAG AA contrast (decision needed):
| Where | Colours | Ratio | Needs |
| ----- | ------- | ----- | ----- |
| "How to **Slink**" heading word | #AE62FF on #FFC900 | 2.27 | 3:1 (large) |
| "Get the most out of your **Slink**" word | #FFC900 on #AE62FF | 2.27 | 3:1 (large) |
| "https://slink.com/**your-slink**" example | #82D6FF on white | 1.61 | 4.5:1 |

Not applicable: dark mode (Figma has one light mode only). Disabled buttons (white on grey) are exempt from contrast rules.

Remaining mismatches vs Figma (deliberate, all listed above in §5): font (Mulish for Lota Grotesque), $99 price, named nav, written FAQ copy, premium trigger word, undesigned states (premium email copy, signed-in path, dashboard placeholder, mobile/tablet layouts).
