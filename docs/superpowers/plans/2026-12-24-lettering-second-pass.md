# Lettering Second Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Draw seven smaller headings, six project titles and the footer's name as the supplied painted lettering, read once from text, with type wherever a picture can't be read or would be too small.

**Architecture:** One lookup module (`lib/lettering.ts`) for all painted titles; the existing client component `Lettering` gains a fit mode and a lazy option; two helpers choose between picture and words. Call sites change only the content of their existing headings.

**Tech Stack:** Next.js 16.2.3 (App Router), React 19, Tailwind 4 (`app/globals.css`), `next/image`. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-24-lettering-second-pass-design.md`; the handoff itself is `lettering-handoff/README.md` with `manifest.json`.

## Global Constraints

- No commits, pushes or deploys. Work in place on `feature/hand-painted-hero`. `lettering-handoff/` is not edited and stays outside `public/`.
- The hero, the nav bar's capybara, metadata, page titles, the contents list and link destinations are not touched.
- Every title is read once: the picture has `alt=""`, the words follow in `.lettering-words`. Heading levels, ids, `tabIndex`, links and neighbouring controls stay.
- No rotation, shadow or filter on the art. Aspect ratios kept; no picture wider than its place.
- Checks are Playwright scripts outside the repo (`C:\Users\jonat\.claude\jobs\541bb68a\tmp`), one browser at a time, on a production build. Each is seen failing first. No real email, no request leaves the machine.

## Review Focus

- A picture that fails to load, in each new place (smaller heading, card, list row, `h1`, footer): the words must show, once.
- Default text of 20px and 24px on a 320 to 430px window: no sideways scroll, no clipped title.
- The list rows at the widths where they switch between pictures and type (around 430 to 520px): one mode for the whole list, nothing half shown.
- The home page's footer in forced colours and in print: a name that can be read.
- A project whose title is edited in `content/projects.ts`: its cards and page fall back to type.

---

### Task 1: Art, lookup and the component's fit mode

**Files:**
- Create: `public/images/meadow/lettering/{headings,projects,brand}/*.webp` (15 files, copied), `lib/lettering.ts`, `app/components/painted.tsx`
- Modify: `app/components/lettering.tsx`, `app/components/section.tsx`, `app/globals.css`, `AGENTS.md`
- Test: `tmp/lh.mjs install`, `tmp/rh2.mjs greeting,headings` (unchanged behaviour of the existing titles)

**Interfaces:**
- Produces: `lib/lettering.ts`: `type Art = { stem: string; width: number; height: number; inset: number }`; `SECTION_TITLES: Record<string, Art & { cream?: true }>`; `SMALL_HEADINGS: Record<string, Art & { display: number }>`; `PROJECT_TITLES: Record<string, Art & { title: string; card: number; page: number }>`; `FOOTER_NAME: { title: string; width: number; height: number; inset: number; display: number; paper: string; soil: string }`.
- Produces: `Lettering({ title, stem, width, height, sizes, inset?, high?, lazy?, fit?, words?, className? })`: `inset` in px of the canvas; `fit` in rem.
- Produces: `PaintedHeading({ text }: { text: string })` and `ProjectTitle({ project, size, lazy }: { project: Pick<Project, "slug" | "title">; size: "card" | "page"; lazy?: boolean })`, each returning the picture or the plain words.

- [ ] **Step 1: failing check.** `lh.mjs install`: the 15 files are served and equal the handoff's bytes; `/lettering-handoff/README.md` is a 404; `lib/lettering.ts` agrees with `manifest.json` on every stem, width, height, inset and display size; every project in `content/projects.ts` whose slug is in the lookup has the same title there.
- [ ] **Step 2:** run: fails.
- [ ] **Step 3:** copy the art; write the lookup from the manifest; move the nine section titles into it; extend `Lettering`; add `.lettering-fit` and the list-row container rules; write the two helpers.
- [ ] **Step 4:** build; `lh.mjs install` and `rh2.mjs greeting,headings` pass.

### Task 2: Smaller headings

**Files:**
- Modify: `app/about/page.tsx`, `app/components/resume-viewer.tsx`, `app/components/activity/github-heatmap.tsx`, `app/components/activity/spotify-widget.tsx`, `app/contact/page.tsx`, `app/projects/[slug]/page.tsx`
- Test: `tmp/lh.mjs small`

- [ ] **Step 1: failing check.** At 1440x900, 768x1024, 375x812 and 320x640: Education (`#education-title`), Resume (`#resume-title`, with Open and Download beside it and "View here" from 768px), GitHub Activity (with its count), Other ways to reach me, Overview on the five project pages that have it (`#overview`, `tabindex="-1"`), and Spotify Activity with `/api/spotify` answered by a made-up track: one `h2`, read once by its words, holding one loaded `img.lettering` of the right file with empty alt; drawn 40px or 36px tall (as the manifest says) or smaller in proportion, never wider than its place, aspect kept; letters start on the line of the text under them; no sideways scroll. A case-study heading other than Overview is still type. With no track, no Spotify heading.
- [ ] **Step 2:** run: fails.
- [ ] **Step 3:** put `<PaintedHeading text="…" />` inside each `h2`; align the two rows by centre.
- [ ] **Step 4:** build, run: passes.

### Task 3: Project titles

**Files:**
- Modify: `app/components/project-card.tsx`, `app/components/project-list-item.tsx`, `app/projects/[slug]/page.tsx`
- Test: `tmp/lh.mjs projects`

- [ ] **Step 1: failing check.** `/projects` card view (1440, 768, 375), home page's three row cards (1440, 375), `/projects` list view (1440, 768: pictures; 375: type, wrapping, pictures not requested), each of the six project pages (1440, 375): the heading (`h3` or `h1`) is read once as the project's title, holds the picture for its slug with empty alt, drawn no wider than the manifest's card or page width and no wider than its place, aspect kept; the card is one link, lifts on hover and shows a ring on keyboard focus; only the first two cards and the `h1` load eagerly, and only the `h1` asks for high priority; the browser tab on a project page still says the title.
- [ ] **Step 2:** run: fails.
- [ ] **Step 3:** use `<ProjectTitle>` in the three places; make the list (`.lettering-rows` on the `ul` in `projects-grid.tsx`) the container, switching at 28rem.
- [ ] **Step 4:** build, run: passes.

### Task 4: Footer name

**Files:**
- Modify: `app/components/site-footer.tsx`, `app/globals.css`
- Test: `tmp/lh.mjs footer`

- [ ] **Step 1: failing check.** On `/about` (light) and `/` (soil) at 1440, 768, 640, 600 and 375: the footer's first paragraph is read "Jonathan Ty." once; exactly one of its two pictures shows, `brand/jonathan-ty.webp` on the light footer and `brand/jonathan-ty-cream.webp` on the soil one, 208px wide (13rem) or as wide as its place; the other is not requested; location, six links, copyright and Back to top are still there; no sideways scroll at 640 and 600. Print on `/`: the black one shows.
- [ ] **Step 2:** run: fails.
- [ ] **Step 3:** two pictures and one line of words in the paragraph; `--mark-paper` and `--mark-soil` set with the soil footer's other properties.
- [ ] **Step 4:** build, run: passes.

### Task 5: States, older suites, documents

**Files:**
- Modify: `AGENTS.md`; older check scripts only where the page's structure changed
- Test: `tmp/lh.mjs states,toc,overflow`, then every earlier suite

- [ ] **Step 1: failing checks.** `states`: with every `/lettering/` request aborted, and separately in forced colours: Education, Resume, a card title, a list row, a project `h1` and the footer name show their words, once, in the heading's own type; default text of 20 and 24px at 320, 375 and 430px wide on `/`, `/about`, `/projects` and a project page: no sideways scroll and no title wider than its place. `toc`: on a project page the contents list still names each section by its words and its Overview entry moves focus to `#overview`. `overflow`: no sideways scroll on the 13 routes at 320, 375, 640, 768 and 1440.
- [ ] **Step 2:** `npx tsc --noEmit -p .`, `npx eslint .`, `npx next build --webpack`: exit 0.
- [ ] **Step 3:** run `lh.mjs` whole and every earlier suite on the production build; photograph the changed places at 375, 768 and 1440.
- [ ] **Step 4:** a fresh review of the whole change with an attempt to disprove each finding; one fix pass; rerun.
