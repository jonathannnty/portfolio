# Meadow Links and Painted Lettering Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put the handoff's painted greeting, seven grass-covered links and nine painted section headings into the existing hero and `Section` component.

**Architecture:** The hero stays one client component with a data list of links; each link is an anchor holding stacked pictures whose opacity CSS changes on hover and keyboard focus. Lettering is a picture inside the real heading, with the title as its `alt` and a CSS-generated text fallback where pictures can't be read. Positions stay in `globals.css` as per-object custom properties at three breakpoints.

**Tech Stack:** Next.js 16.2.3 (App Router, `next/image` with `preload`), React 19.2, Tailwind 4 with hand-written CSS in `app/globals.css`. No test runner in the repo: checks are Playwright scripts kept outside it.

**Spec:** `docs/superpowers/specs/2026-12-24-meadow-links-and-lettering-design.md` (built from `hero-handoff/README.md` and `hero-handoff/manifest.json`, which win where they differ).

## Global Constraints

- **Added by the user while this plan was being carried out:** "i do not want text underneath each clickable asset in the hero text". Wherever a task below mentions a label under a link, there is none: every link is named by `aria-label` only, and the checks require that nothing is written in the meadow.
- No commit, push or deploy: the user does those. Where a step would commit, it records the task in the ledger instead.
- Work in place on `feature/hand-painted-hero`; the uncommitted redesign in the working tree must be preserved. No worktree.
- No new dependencies.
- Next.js 16: `priority` is deprecated. Use `preload`, or `loading="eager"` with `fetchPriority="high"`.
- AGENTS.md: one `<h1>` per page; `Section` keeps `titleAs`; Knoll Hand only for headings and navigation.
- Checks live in `C:\Users\jonat\.claude\jobs\541bb68a\tmp\` (`T` below) and run one at a time: `cd T && LIMIT=80 timeout 85 node rd-handoff.mjs <base> <group>`. `<base>` is `http://localhost:3100` (dev server, `node node_modules/next/dist/bin/next dev --webpack -p 3100`) while building and `http://localhost:3000` (production build) for the final run.
- Builds: `npx next build --webpack`. Type check: `npx tsc --noEmit -p .` from the project folder. Lint: `npx eslint .`.
- Picture alt text is empty everywhere except lettering, whose `alt` is the exact title.
- Display values copied from the handoff: sign 150–190 CSS px wide on desktop and 120–145 on phones; grass fade about 180 ms; targets at least 44 x 44 CSS px; heading height `min(14.5vw, 4.25rem)`; widths to check 375, 768 and 1440.

## Review Focus

1. **Window sizes between the tuned ones** (600 x 700, 820 x 1180, 1024 x 600, 1180 x 400): no link may overlap another link, the character, the greeting or the nav bar. Pinned by the 294-size sweep in Task 3.
2. **A lettering picture that is missing or slow:** the heading must still say its title. Pinned in Task 1 (greeting) and Task 4 (headings) by blocking the picture request and reading the heading.
3. **Keyboard order and focus ring:** Tab goes through the seven links left to right, each ring is fully visible and not clipped by the hero's edge. Pinned in Task 3.
4. **High contrast and paper:** lettering is readable in a dark forced-colours theme, and the cream pair on white paper. Pinned in Tasks 1 and 4.
5. **Touch after hover-capable detection** (a laptop with a touch screen): a tap opens the destination on the first activation and never leaves an object half revealed on the page it lands on. Pinned in Task 2.

---

### Task 1: Painted greeting

**Files:**
- Create: `public/images/meadow/**` (copy of `hero-handoff/assets/**`, subfolders kept: `clear/`, `grass/`, `lettering/`, `signpost.webp`)
- Modify: `app/components/hero.tsx` (the `<h1 className="hero-hello">`), `app/globals.css` (`.hero-hello` rules, the entrance animation block, the forced-colours block)
- Test: `T/rd-handoff.mjs`, group `greeting`

**Interfaces:**
- Produces: `h1.hero-hello[data-lettering="Hello, I’m Jonathan"] > img.lettering[alt="Hello, I’m Jonathan"]`; CSS classes `.lettering` (the picture) and the attribute `data-lettering` (any heading drawn as a picture). Task 4 reuses both and the fallback rules written here.

- [ ] **Step 1: Write the failing test** — group `greeting` in `rd-handoff.mjs` asserts, on `/` at 1440 x 900 and 375 x 812:
  - `document.querySelectorAll("h1").length === 1`, and that h1 contains exactly one `img` whose `currentSrc` includes `lettering%2Fhello.webp` (or `lettering/hello.webp`), `naturalWidth > 0`, and whose box ratio is 2:1 within 1%;
  - the h1's accessible name, read with `page.getByRole("heading", { level: 1 })` and its `ariaSnapshot`, is `Hello, I’m Jonathan` once (the string must not occur twice);
  - `getComputedStyle(h1).rotate === "none"` and no `span` inside the h1;
  - with motion allowed, `h1.getAnimations()` holds one animation named `heroArrive`; its `img` holds none;
  - with the picture request blocked (`page.route("**/*hello.webp*", r => r.abort())`), the h1's rendered text or alt still reads `Hello, I’m Jonathan`;
  - with `forcedColors: "active"`, `colorScheme: "dark"`: the picture's box is at most 1 x 1 px, the h1's `::after` content is the title, and a screenshot of the h1 has light pixels (max channel > 200) on a dark ground.
- [ ] **Step 2: Run it:** `node rd-handoff.mjs http://localhost:3100 greeting`. Expected: FAIL on the first assertion (the h1 still holds two spans).
- [ ] **Step 3: Copy the assets:** `cp -r hero-handoff/assets/. public/images/meadow/`. Expected: 24 files; `signpost.webp` is 1536 x 1024.
- [ ] **Step 4: Change the markup** in `hero.tsx`: the h1 gets `data-lettering` and holds one `next/image` with `className="lettering"`, `src="/images/meadow/lettering/hello.webp"`, `width={2000}`, `height={1000}`, the title as `alt`, `preload`, and `sizes` matching `--hello-w` (`(max-width: 639px) 82vw, 43vw`).
- [ ] **Step 5: Change the CSS:** `.hero-hello` loses `rotate`, `transform-origin` and `container-type`; `.hero-hello span` rules go; `.lettering { display: block; }` and in the hero `width: 100%; height: auto`. In the motion block the entrance animation targets `.hero-hello`. Add the shared fallback:

```css
/* Where a painted title can't be read, its words take over. The picture stays
   in the page for its name; the generated words carry none. */
@media (forced-colors: active) {
  [data-lettering] .lettering {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  [data-lettering]::after {
    content: attr(data-lettering);
    content: attr(data-lettering) / "";
  }
}
```

- [ ] **Step 6: Re-tune `--hello-x`, `--hello-y`, `--hello-w`** at the three breakpoints so the 2:1 box clears the canopy and the nav bar. The sweep's `canopy-greeting >= 10` and `far-*-greeting >= 6` rules decide.
- [ ] **Step 7: Run the test.** Expected: `greeting` passes at both sizes.
- [ ] **Step 8: Record** the task in the ledger (no commit).

### Task 2: Seven links, their layers and states

**Files:**
- Modify: `app/components/hero.tsx` (`heroObjects`, the list markup), `app/globals.css` ("Things in the grass": art, layers, states, label)
- Test: `T/rd-handoff.mjs`, groups `links` and `states`

**Interfaces:**
- Consumes: `site.socials.{email,github,linkedin}.href` from `content/site.ts`; pictures under `/images/meadow/`.
- Produces: `ul.hero-objects > li.hero-object.hero-object-<id>` in this order, which is also the Tab order: `projects`, `mailbox`, `envelope`, `github`, `linkedin`, `cookie-jar`, `field-journal`. Inside each: `a` → `span.hero-object-art` → `img.hero-object-clear`, then for the mailbox `img.hero-object-flag`, then `img.hero-object-grass` (none for the sign) → optional `span.hero-object-label`. The sign's `li` also has class `hero-object-sign`. Task 3 positions these with `--x`, `--y`, `--w`.

```ts
type MeadowLink = {
  id: "projects" | "mailbox" | "envelope" | "github" | "linkedin" | "cookie-jar" | "field-journal";
  href: string;
  /** What assistive technology reads; also the handwritten label when `label` is set */
  name: string;
  label?: true;
  /** Leaves the site: opens in a new tab */
  external?: true;
  /** File stem under /images/meadow/clear and /grass; the sign has one picture, /images/meadow/signpost.webp */
  stem: string;
  width: number;
  height: number;
  /** Stem of the picture that fades in between the object and its grass */
  flag?: string;
};
```

Names: Projects, Let’s talk (label), Email me (label), GitHub, LinkedIn, Cookie Jar (label), Notes & writing (label). Canvas sizes from `manifest.json`.

- [ ] **Step 1: Write the failing tests.** Group `links`, on `/` at 1440 x 900, 768 x 1024 and 375 x 812: seven anchors in the order above; each `href` equals its destination (`/projects`, `/contact`, the `mailto:` address, `/projects/cookie-jar`, `/blog`, the two profile addresses); each accessible name equals its name exactly once; the two external ones have `target="_blank"` and `rel` containing `noopener`; every `img` inside has `alt === ""` and `naturalWidth > 0`; each anchor's box is at least 44 x 44; clear and grass pictures of one object have identical boxes; the sign has exactly one `img`; no `::after` picture on any `.hero-object-art` (`getComputedStyle(art, "::after").content === "none"`). A real click or tap on each anchor's centre lands on its destination (for `mailto:` and the two profiles, assert the navigation request or `popup` target instead of leaving the site).
  Group `states`, desktop with a mouse: at rest every grass opacity is 1 and the flag 0; hovering an object brings its grass to 0 and, for the mailbox, the flag to 1, within 400 ms, and the transition duration is between 150 and 220 ms; moving away restores both; the clear picture's box and computed `transform`, `rotate` and `animationName` are unchanged throughout; keyboard focus does the same and shows an outline at least 2 px wide; for the sign, screenshots of its box at rest, hovered, focused and pressed are identical (0 differing pixels outside the focus ring). With `reducedMotion: "reduce"` the same end states are reached. On a touch context (`hasTouch`, `isMobile`): after `touchscreen.tap` on an object the URL is the destination, and a screenshot taken between touch and navigation shows the grass at opacity 1.
- [ ] **Step 2: Run both.** Expected: `links` FAIL "7 anchors, got 3".
- [ ] **Step 3: Replace `heroObjects`** with the seven `MeadowLink` entries and render them: `next/link` for the three routes, a plain `<a>` for `mailto:` and the external two; `aria-label={name}` only when there is no visible label; all pictures `alt=""`, `loading="eager"`, `draggable={false}`.
- [ ] **Step 4: Write the CSS:** remove `.hero-object-art::after`, `.hero-object-active` and the `heroNudge` rules; stack `.hero-object-flag` and `.hero-object-grass` with `position: absolute; inset: 0; pointer-events: none`; `transition: opacity 180ms`; the reveal selectors are `.hero-object a:focus-visible` everywhere and `.hero-object a:hover` inside `@media (hover: hover) and (pointer: fine)`; the sign is excluded from every state rule; the anchor keeps its focus outline (`outline-offset: 4px`) and gets `min-width: 2.75rem; min-height: 2.75rem`.
- [ ] **Step 5: Run both groups.** Expected: PASS (positions may still be rough; Task 3 fixes them).
- [ ] **Step 6: Record** the task in the ledger.

### Task 3: Composition on desktop, tablet and phone

**Files:**
- Modify: `app/globals.css` (per-object `--x`, `--y`, `--w`, label offsets, shadows, poppies, phone and tablet blocks, the sky strip's meadow rule), `app/components/menubar.tsx` (`update()`)
- Test: `T/rd-sweep.mjs` (extended), `T/rd-handoff.mjs` groups `layout` and `strip`

**Interfaces:**
- Consumes: the list structure from Task 2.
- Produces: on `nav.site-nav`, the inline custom properties `--meadow-strip-end` and `--meadow-strip-fade` (px), replacing `--jar-left` and `--me-left`.

- [ ] **Step 1: Extend the sweep and write the failing tests.** `rd-sweep.mjs` measures painted pixels of all seven objects (alpha cells of each `clear` picture and of the sign) and adds, for every pair of links, `far(a, b) >= 8`; for every link against the character `>= 6`, against the greeting's ink `>= 12`, against the nav bar's lower edge `>= 8` at scroll 0; every anchor's centre is the topmost element or inside it; every label's lower edge is above the hero's lower edge. Group `layout` in `rd-handoff.mjs`: at 1440 x 900 the sign is 150–190 px wide and at 375 x 812 it is 120–145; the envelope's box is within 1.5 mailbox-widths of the mailbox; the stone and the block are within one stone-width of each other; the journal's box overlaps the tree stage's box; Tab from the logo visits the seven links in increasing `left` order at 1440; each focused link's outline box lies inside the hero's box. Group `strip`: at 1280 x 600 and 1440 x 900 with the meadow under the bar, the strip's end plus fade is left of the first link that starts right of the nav links, and its solid part reaches the last nav link; at 1100 x 800 any link that starts under the nav links is covered whole.
- [ ] **Step 2: Run them.** Expected: FAIL (overlaps, and `--meadow-strip-end` unset).
- [ ] **Step 3: Place the objects** following the spec's composition, looking at photos at 1440 x 900, 1280 x 600, 1024 x 768, 768 x 1024, 600 x 900, 430 x 932, 375 x 812 and 320 x 640 after each change. Sizes and label offsets come from the painted boxes in `T/handoff/boxes.json`.
- [ ] **Step 4: Rewrite the strip rule.** In `update()`: `linksRight` is the right edge of the nav's `ul`; among the rects of `.hero-object-art` and `.hero-me`, those whose left is below `linksRight + 8` must be covered, the leftmost other one is `next`; `end = max(linksRight, right edges of the covered ones) + 6`; `fade = clamp(next.left - 6 - end, 16, 80)`. CSS under 64rem and up: `.site-nav[data-by-tree][data-by-meadow]::before { --strip-end: var(--meadow-strip-end, 53vw); --strip-fade: var(--meadow-strip-fade, 5rem); }`; the 76rem block goes.
- [ ] **Step 5: Run the sweep (both halves) and the two groups.** Expected: `0 with a broken rule` apart from sizes listed in the ledger as seen and judged fine; `layout` and `strip` PASS.
- [ ] **Step 6: Record** the task in the ledger.

### Task 4: Painted section headings

**Files:**
- Modify: `app/components/section.tsx`, `app/globals.css` (heading lettering size, print fallback for the cream pair)
- Test: `T/rd-handoff.mjs`, group `headings`

**Interfaces:**
- Consumes: `.lettering`, `data-lettering` and the forced-colours fallback from Task 1.
- Produces: in `section.tsx`

```ts
/** Titles drawn as painted lettering: file stem under /images/meadow/lettering, canvas width (all are 360 tall). */
const LETTERING: Record<string, { stem: string; width: number; cream?: true }>
```

with the nine entries of the handoff's table (`"Who Am I?"` → `heading-about`, 1333; `"Working Experience"` → `heading-experience`, 2094; `"Coursework"` → `heading-coursework`, 1358; `"Awards & Honors"` → `heading-awards`, 1880; `"Projects"` → `heading-projects`, 1174; `"Notes & Writing"` → `heading-blog`, 1810; `"Let's Talk"` → `heading-contact`, 1241; `"Selected Work"` → `heading-selected-work`, 1497, cream; `"From the Blog"` → `heading-from-the-blog`, 1475, cream).

- [ ] **Step 1: Write the failing test.** Group `headings`: for each of the nine (page, title) pairs at 1440 x 900 and 375 x 812, the heading with that accessible name exists once, keeps its level (h1 for the first section of About, Projects, Blog and Contact; h2 otherwise) and its section `id`, and holds one `img.lettering` with `alt` equal to the title, the right file, `naturalWidth > 0`, height `min(14.5vw, 68px)` within 1 px, width at most the heading's width, and no horizontal page scroll; at 320 x 640 "Working Experience" is not wider than its container; subtitles and illustrations are still present where they were; `"Cookie Jar Privacy Policy"` and `"Page Not Found"` are still text; with the picture blocked the heading still reads its title; in forced colours (dark) every lettering heading shows light text; with `emulateMedia({ media: "print" })` on `/` the two cream headings show text and their pictures are 1 x 1.
- [ ] **Step 2: Run it.** Expected: FAIL "no img.lettering in the heading".
- [ ] **Step 3: Implement the map and the markup** in `section.tsx`: when the title is in `LETTERING`, the heading gets `data-lettering={title}`, the class `lettering-heading` (plus `lettering-cream` for the pair) instead of the text size classes, and holds `next/image` with `width`, `height={360}`, `alt={title}`, `sizes` derived from the display height, and `loading="eager"` with `fetchPriority="high"` when `titleAs === "h1"`. Other titles render exactly as before.
- [ ] **Step 4: Write the CSS:** `.lettering-heading .lettering { height: min(14.5vw, 4.25rem); width: auto; max-width: 100%; object-fit: contain; object-position: left center; }` and, for paper, the same swap as the forced-colours rule scoped to `.lettering-cream`.
- [ ] **Step 5: Run it.** Expected: PASS.
- [ ] **Step 6: Record** the task in the ledger.

### Task 5: Clean-up, credits and the existing suites

**Files:**
- Delete: `public/images/hero/mailbox.webp`, `mailbox-flag-up.webp`, `cookie-jar.webp`, `field-journal.webp` (untracked, added earlier in this redesign)
- Modify: `public/portfolio-kit/credits/social-icons.txt` (add the handoff's note on the stone and the block), create `public/portfolio-kit/credits/font-awesome-free.txt` (the handoff's copy); `app/projects/[slug]/page.tsx` (`priority` → `preload`); `AGENTS.md` (one line: which titles are lettering and where the map lives)
- Test: `T/rd-handoff.mjs` group `cleanup`; the existing suites

- [ ] **Step 1: Write the failing test.** Group `cleanup`: none of the four old picture paths answers 200; no file under `app/` mentions them, `--jar-left`, `--me-left`, `hero-object-active` or `heroNudge`; `/portfolio-kit/credits/social-icons.txt` mentions "stone" and "block" and `font-awesome-free.txt` answers 200; no `priority` prop remains under `app/`; `hero-handoff/` is not reachable over HTTP.
- [ ] **Step 2: Run it.** Expected: FAIL (old pictures still there).
- [ ] **Step 3: Make the changes** listed under Files.
- [ ] **Step 4: Update the existing checks** for the new structure, not their strictness: `rd-asks.mjs` (seven hero links, lettering headings count as headings by accessible name, jar, journal and mailbox still only in the hero), `rd-use.mjs` (hero links: all seven destinations), `rd-fixes.mjs` and `rd-second.mjs` (selectors for the mailbox link and the strip), `rd-motion.mjs` (greeting check), `rd-sweep.mjs` (done in Task 3).
- [ ] **Step 5: Final run on a production build.** `npx tsc --noEmit -p .` → exit 0; `npx eslint .` → exit 0; `npx next build --webpack` → exit 0, 19 pages; then on `http://localhost:3000`: `rd-handoff.mjs` (all groups), `rd-sweep.mjs a` and `b`, `rd-asks.mjs`, `rd-use.mjs`, `rd-fixes.mjs`, `rd-second.mjs`, `rd-motion.mjs`, `blink-check.mjs`, `buttons.mjs links`, `rd-contrast.mjs` at 1440 and 390, `rd-nojs.mjs`. Expected: every one reports 0 failed, apart from the known items named in the ledger (the code theme's comments; two buttons hidden on purpose without JavaScript).
- [ ] **Step 6: Record** the task in the ledger.
