# Hero Trim and Page Clean-up Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Take the Projects sign and the cookie jar out of the hero, make the experience list plain, name each page alone in tabs and previews, drop the section drawings but one, and fix what the review of the earlier work found.

**Architecture:** The hero keeps its data-driven list of links (`heroObjects` in `hero.tsx`, places in `globals.css`); two entries and their rules go and the rest are placed again. Painted titles move into one client component that also shows the words when the picture can't be read. Everything else is markup and metadata.

**Tech Stack:** Next.js 16.2.3 (App Router), React 19, Tailwind 4 (`app/globals.css`), `next/image`. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-24-hero-trim-and-page-cleanup-design.md`

## Global Constraints

- No commits, pushes or deploys. Work in place on `feature/hand-painted-hero`.
- Nothing is written under or beside the hero's links. Each is named by `aria-label` only.
- No new art, no new dependencies. `hero-handoff/` is not touched.
- Checks are Playwright scripts outside the repo (`C:\Users\jonat\.claude\jobs\541bb68a\tmp`), one browser at a time, each run from a production build (`npx next build --webpack`, then `next start`). Every check is seen failing before the code changes.
- Tests never activate the `mailto:` link and never let a request to github.com or linkedin.com leave the machine.
- One `h1` per page; `Section` keeps `titleAs`, ids and heading levels. Every page keeps `metadata` with an `openGraph` block (title, description, url).

## Review Focus

- A lettering picture that fails to load, before and after React has started: the title must still be read.
- Default text size 20px and 24px on a 320 to 430px window: no hero link may cover another or leave the window.
- Keyboard focus on each hero link at 320, 375, 768, 1024 and 1440px: a whole ring that shows on grass and on bark.
- The nav bar's strip over the meadow between 1024 and 2200px: it never ends on a link.
- A closed experience item must not expose its summary to keyboard or screen reader; without JavaScript every item is open.

---

### Task 1: Drawings, subtitles and the blog drawing's place

**Files:**
- Modify: `app/about/page.tsx`, `app/projects/page.tsx`, `app/contact/page.tsx`, `app/blog/page.tsx`
- Delete: `app/components/illustrations/{experience,coursework,awards,projects,contact}-illustration.tsx` and every `public/images/assets/*.svg` that only they used
- Test: `tmp/r2.mjs pages`

- [ ] **Step 1: failing check.** `r2.mjs pages` asserts: no `img[src*="/images/assets/"]` whose file is one of the removed drawings on `/about`, `/projects`, `/contact`; `/blog` still shows `Thoughts.svg` and `PencilNotes.svg`; the two subtitle sentences, "Click any node" and "I read everything that comes in" appear on no page; at 768x1024, 820x1180 and 640x900 the drawing's painted left edge is within 2px of the left edge of "GitHub Activity"; at 390x844 it is centred as before; at 1440x900 it stands right of the title as before.
- [ ] **Step 2:** run it: fails on each point.
- [ ] **Step 3:** remove the `illustration` props and imports, the two `subtitle` props, Contact's `lg:hidden` copy and its "I read everything that comes in…" paragraph; on `/blog` the copy below the title becomes `sm:justify-start` with the drawing pulled left by its own empty margin (measured from `Thoughts.svg`).
- [ ] **Step 4:** look at each of the five component files and their SVGs, confirm nothing else imports them (`grep`), delete them.
- [ ] **Step 5:** build, run `r2.mjs pages`: passes.

### Task 2: Working Experience as a plain list

**Files:**
- Modify: `app/components/timeline.tsx`
- Test: `tmp/r2.mjs experience`

**Interfaces:** `Timeline({ items }: { items: Experience[] })` unchanged.

- [ ] **Step 1: failing check.** On `/about` at 1440x900 and 390x844: the list has no left border and no dot (`ol` border-left-width 0; no `span.rounded-full` child of an item); each card's left edge equals the section's content edge; a closed item's visible text is exactly role, organization, location and dates; its summary is inside the `.fold` and not visible; clicking the role opens it and the summary is the first thing in the opened part; the first item is open on arrival; with JavaScript off every summary is visible.
- [ ] **Step 2:** run: fails.
- [ ] **Step 3:** rewrite `Role` and `Details` accordingly; update the file's doc comment.
- [ ] **Step 4:** build, run: passes.

### Task 3: Titles

**Files:**
- Modify: `app/layout.tsx`, `app/page.tsx`, `app/about/page.tsx`, `app/projects/page.tsx`, `app/blog/page.tsx`, `app/contact/page.tsx`, `content/site.ts`, `AGENTS.md`
- Test: `tmp/r2.mjs titles`

- [ ] **Step 1: failing check.** For each of the 13 routes: `<title>` and `og:title` equal the page's own name (table in the check: `/` "Jonathan Ty", `/about` "About", `/projects` "Projects", `/blog` "Blog", `/contact` "Contact", `/cookie-jar/privacy` "Cookie Jar — Privacy Policy", each project its title, an unknown address "Page not found"); neither contains " — Jonathan Ty", "CS student" or "undefined".
- [ ] **Step 2:** run: fails.
- [ ] **Step 3:** `title: { default: site.name }` in the layout, page titles as in the table, drop both uses of `site.role` and the commented line in `content/site.ts`; add the rule to AGENTS.md's SEO conventions.
- [ ] **Step 4:** `npx tsc --noEmit -p .` exits 0; build; run: passes.

### Task 4: Lettering component

**Files:**
- Create: `app/components/lettering.tsx`
- Modify: `app/components/section.tsx`, `app/components/hero.tsx`, `app/globals.css`, `AGENTS.md`
- Test: `tmp/rd-handoff.mjs greeting,headings` (rewritten for the new markup), `tmp/r2.mjs lettering`

**Interfaces:**
- Produces: `Lettering({ title, stem, width, height, inset, sizes, high }: { title: string; stem: string; width: number; height: number; inset: number; sizes: string; high?: boolean })`: a fragment of `img.lettering` (`alt=""`) and `span.lettering-words` holding `title`. `inset` is the empty margin on the picture's left as a share of its height.

- [ ] **Step 1: failing checks.** (a) every painted heading and the greeting: one `img.lettering` with empty alt and one `span.lettering-words` with the title; the heading's text is the title once; no `data-lettering`; the span is not visible, the picture is. (b) forced colours: the span is visible in the heading font, the picture is not; print: the same for the two cream titles. (c) with every request for a lettering file aborted, before and after hydration: within 3s each heading shows its words and no broken-picture box. (d) at 1440x900 and 375x812 each picture's painted left edge is within 1px of the left edge of the section's content. (e) the greeting's `img` has `fetchpriority="high"` and the page has no preload link for it.
- [ ] **Step 2:** run: fail.
- [ ] **Step 3:** write `Lettering`, use it in `Section` and `Hero`, replace the `[data-lettering]` rules with `.lettering-words` rules, measure each picture's inset with sharp and store it in the `LETTERING` map.
- [ ] **Step 4:** build, run: pass.

### Task 5: Five links in the meadow

**Files:**
- Modify: `app/components/hero.tsx`, `app/globals.css`, `app/components/menubar.tsx`
- Delete: `public/images/meadow/signpost.webp`, `public/images/meadow/clear/cookie-jar.webp`, `public/images/meadow/grass/cookie-jar.webp`
- Test: `tmp/rd-handoff.mjs links,states,layout,strip,cleanup`, `tmp/rd-sweep7.mjs a|b`, `tmp/ring.mjs`, `tmp/names.mjs`, `tmp/r2.mjs paint,textsize,sizes,clouds`

- [ ] **Step 1: failing checks.** Five links in this Tab order: mailbox "Contact", envelope "Email", GitHub, LinkedIn, journal "Blog"; no `hero-object-projects`, `hero-object-cookie-jar` or `signpost` anywhere in the page or the three files; the three pictures are gone from `public/`. `ring.mjs`: every ring whole (6px of room on all four sides inside the hero and the window) and readable against what is behind it, at five sizes. `r2.mjs paint`: each link's `paint` box contains the painted bounds of its clear picture and of its flag picture. `textsize`: default text 16, 20 and 24px at 320, 375 and 430px wide: no two link boxes overlap, every box inside the window. `sizes`: at 1440x900@2 and 375x812@3 no hero or lettering picture is fetched more than twice as wide as drawn. `clouds`: reduced motion at 1440x900, 1366x657, 1920x1080 and 375x667: no cloud's box meets the greeting's painted box. `strip`: from 1024 to 2200px wide the strip's end never lies inside a link's box.
- [ ] **Step 2:** run: fail.
- [ ] **Step 3:** remove the two entries, their markup branch and rules, and the three files; rename the three links; mailbox `paint` with the flag up; a `sizes` string per object; the pale ring; a floor of 0.5rem under every link; widths capped by a share of the window.
- [ ] **Step 4:** place the five things on the dev server, looking at the meadow at 320x640, 360x780, 375x667, 375x812, 430x932, 600x900, 667x375, 768x1024, 820x1180, 844x390, 1024x768, 1280x600, 1366x768, 1440x900, 1920x1080 and 2560x1300 until nothing crowds, floats or is cut.
- [ ] **Step 5:** `menubar.tsx`: take the next link into the covered run when the gap before it is too short for a soft end.
- [ ] **Step 6:** build, run every check of this task: pass.

### Task 6: Leftovers, older suites, documents

**Files:**
- Modify: `app/globals.css` (unused `--color-grass-light`, comments), `docs/superpowers/specs/2026-12-24-meadow-links-and-lettering-design.md` (note at the top that points here), `AGENTS.md`
- Test: every script in the earlier list, updated only where the page's structure changed

- [ ] **Step 1:** update `rd-asks`, `rd-use`, `rd-fixes`, `rd-second`, `rd-motion`, `blink-check`, `buttons.mjs links`, `rd-nojs`, `rd-contrast` for five links, the plain list and the new titles; nothing else.
- [ ] **Step 2:** `npx tsc --noEmit -p .`, `npx eslint .`, `npx next build --webpack`: all exit 0.
- [ ] **Step 3:** run every suite on the production build; photograph home, About, Blog, Contact and Projects at 375, 768 and 1440.
- [ ] **Step 4:** a fresh review of the whole change with an attempt to disprove each finding; one fix pass; rerun.
