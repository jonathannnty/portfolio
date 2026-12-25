# Meadow links and painted lettering: design

24 December 2026. Source: `hero-handoff/README.md` and `hero-handoff/manifest.json` (the user's handoff). This document records how that handoff is built into the current working tree. Where the two disagree, the handoff wins.

**Changed afterwards:** the Projects sign and the cookie jar left the hero, titles became a picture with an empty alt plus one hidden title, and the review's findings were fixed. See `2026-12-24-hero-trim-and-page-cleanup-design.md`, which wins where the two differ.

**Changed while building, by the user:** "i do not want text underneath each clickable asset in the hero text". No names are written in the meadow; every link is named by `aria-label` only. The sections below are updated to match.

## Intent

The home hero should feel like a painted scene you can poke at, and the section headings should look hand-lettered instead of typed. The user has now supplied the art for both. The hero already has the sky, hills, tree, character, pond and animations; this adds the lettering, four more links in the meadow, and real grass in front of each object.

## Goals

1. The hero greeting is the painted `lettering/hello.webp`, named "Hello, I'm Jonathan" exactly once for assistive technology.
2. Seven links stand in the meadow, one anchor each: Projects sign, mailbox, envelope, cookie jar, field journal, GitHub stone, LinkedIn block.
3. Six of them (all but the sign) are two stacked pictures, `clear/<stem>` under `grass/<stem>`. Hover with a fine pointer, or keyboard focus, fades the grass away over about 180 ms; leaving restores it. The mailbox raises its flag at the same time.
4. The sign never changes: one picture, no reveal, no nudge. Nothing is written under any of the seven.
5. Nine section titles are drawn with their `lettering/heading-*.webp` picture; every other title stays text.
6. It holds at phone, tablet and desktop widths, with keyboard, hover, touch and reduced motion.

## Non-goals

- No change to content, routes, metadata, the nav bar's links or the footer. The footer keeps its GitHub, LinkedIn and Email links: they serve every page, the hero only the home page.
- No new dependencies.
- No commit, push or deploy. The user does those.
- The `alternates/` stills are reference only and are not shipped.

## Anti-goals

- Grass drawn twice over an object (the old CSS grass strip plus the new grass picture).
- A hard swap: an object, the sign or the flag changing in one frame.
- An object that moves, wiggles or changes size on hover.
- Links that overlap each other, the nav bar, the greeting or the character, or that swallow clicks meant for the tree.
- Lettering that can't be read: black letters in a dark high-contrast theme, cream letters on white paper.
- Any existing animation changed or misaligned (blink overlay, butterfly, ripples, leaves, tree shake).

## Constraints

- Next.js 16.2.3: `priority` on `<Image>` is deprecated; use `preload`, or `loading="eager"` / `fetchPriority="high"`.
- AGENTS.md: one `<h1>` per page, `Section` keeps `titleAs`; Knoll Hand stays for the titles that remain text.
- Work in place on `feature/hand-painted-hero`. The working tree holds the whole uncommitted redesign and must be preserved.
- One headless Chrome at a time on this laptop; `npx next build --webpack` for builds.
- The new canvases carry padding (the mailbox fills 63% of its width, the journal ends 20% above its lower edge), so sizes and anchors come from the measured painted boxes, not from the canvas.

## Approaches

**Object layering**

| | Approach | Trade-off |
| --- | --- | --- |
| A (chosen) | Stack the pictures inside the anchor: clear, then the raised flag (mailbox only), then the grass. Fade with CSS `opacity`. | What the handoff asks. Three small pictures for one object; no script. |
| B | Show the `alternates/` still and swap to `clear/` on hover. | One picture at rest, but two full decodes and a visible swap. The handoff keeps alternates for reference. |
| C | Keep masking the meadow's own grass over the object (today's `.hero-object-art::after`). | No new files, but the blades don't match the object's foot, and the handoff says to suppress it. |

**Lettering**

| | Approach | Trade-off |
| --- | --- | --- |
| A (chosen) | Picture with the title as its `alt`. The heading repeats the title in `data-lettering`; in forced colours, and on paper for the cream pair, CSS draws those words (`content: attr(data-lettering) / ""`, so they add no second name) and shrinks the picture to a 1 px box that still carries the name. | Named once in every mode, readable in every mode, and a picture that fails to load still shows its alt. One attribute repeats the title. |
| B | Picture with an empty `alt`, plus the title as visually hidden text that is shown in those modes. | Also named once, but nothing at all shows if the picture fails to load. |
| B2 | Picture with the title as `alt`, nothing else. | Black letters vanish on a black high-contrast canvas and cream ones on paper. |
| C | Text kept, picture as a CSS background over it. | Harder to size by height with natural width; also gone when pictures are off. |

**Placement**

Keep the existing mechanism: each object sets `--x`, `--y` and `--w` in `globals.css`, with separate values below 40rem (phones), below 48rem, below 80rem and above. No positions in script.

## Decisions

**Files.** `hero-handoff/assets/**` is copied to `public/images/meadow/` with its subfolders (`clear/`, `grass/`, `lettering/`, `signpost.webp`). The four object pictures added earlier in `public/images/hero/` (`mailbox.webp`, `mailbox-flag-up.webp`, `cookie-jar.webp`, `field-journal.webp`) are no longer used and are removed. The handoff's two credit files extend the existing `public/portfolio-kit/credits/`, which the footer already links to.

**Greeting.** `<h1 class="hero-hello" data-lettering="…">` holds only the 2000 x 1000 picture (class `lettering`, the title as `alt`) at its natural 2:1 ratio, preloaded. The CSS rotation and the per-line rules go; the entrance animation moves to the wrapper. `--hello-x`, `--hello-y` and `--hello-w` stay and are re-tuned, because a 2:1 box is taller than the two text lines were.

**Objects.** Each entry of `heroObjects` has the handoff's file stem, its canvas size, the box its painted object fills on that canvas, and for links that leave the site `external: true`. The sign is the entry with one picture (`id: "projects"`). Destinations: `/projects`, `/contact`, `site.socials.email.href`, `/projects/cookie-jar`, `/blog`, `site.socials.github.href`, `site.socials.linkedin.href`. GitHub and LinkedIn open in a new tab, as in the footer.

**Names.** Nothing is written under or beside the links (the user's instruction). Each anchor is named by `aria-label`: "Projects", "Let's talk", "Email me", "GitHub", "LinkedIn", "Cookie Jar", "Notes & writing". All pictures have an empty `alt`.

**States.** The grass and the raised flag are `pointer-events: none`. The reveal is wrapped in `@media (hover: hover) and (pointer: fine)` for hover and applies to `:focus-visible` everywhere, so a touch opens the link with the grass at rest. The old grass strip (`::after`) and the nudge animation are removed for all seven. The contact shadow (`::before`) is kept only where it sits right under the painted foot. The reveal is an opacity fade, which the site's reduced-motion rule already allows.

**Hit areas.** A link's box is its painted object, not its canvas: the pictures are positioned to overflow the anchor, and take no pointer events themselves. So the transparent padding around an object never takes a click, two links can stand close without their boxes overlapping, and `--w` is the width of the painted object. Each anchor is at least 44 x 44 CSS px. The list stays `pointer-events: none` with only the anchors opting in, so clicks between objects still reach the tree.

**Composition.** Sign in the open grass at the front left; mailbox behind it with the envelope lying at its foot; stone and block side by side in the front grass (below the pond on wide windows, below the character's shoes on narrower ones); jar between the pond and the character's shoes; journal by the roots. Phones and tablets get their own arrangement, tuned in the browser.

**Phones.** All seven links stay in the hero at the low end of the handoff's sizes: sign, stone, block and jar across the front; the envelope and, behind it, the mailbox in a column on the left; the journal by the roots. Stacked things take their height from the pictures below them (`--floor`), so they can't collide on short screens. The meadow keeps its height, with a floor of 12.75rem so the sign fits under the character's shoes on the narrowest screens.

**Section headings.** `section.tsx` maps the nine exact titles to a picture and its width (all are 360 px tall). The heading keeps its tag and id; it gets `data-lettering` and holds only the picture, whose `alt` is the title. The cream pair also swaps to words on paper. Display height `min(14.5vw, 4.25rem)`, width auto, `max-width: 100%`, `object-fit: contain`, aligned left. All nine load eagerly, so that no title appears after the text under it.

**Nav bar strip.** The sky strip's meadow rule now measures the scene instead of naming the jar: solid up to the last link and any object that starts under the links, then a soft end before the next object.

**Deprecated prop.** `priority` in the project page's header tint becomes `preload`.

## Left to the builder

Exact `--x`, `--y`, `--w` values per breakpoint, which shadows stay, and the picture `sizes` strings: found by looking, then locked by the checks.

## Verification

The repo has no test runner, and none is added. The checks are Playwright scripts kept outside it, in the session's working folder (`C:\Users\jonat\.claude\jobs\541bb68a\tmp\`: `rd-handoff.mjs`, `rd-sweep7.mjs`, and the suites `rd-asks.mjs`, `rd-use.mjs`, `rd-fixes.mjs`, `rd-second.mjs`, `rd-motion.mjs`, `blink-check.mjs`, `buttons.mjs`, `rd-contrast.mjs`, `rd-nojs.mjs`); they drive the installed Chrome, one at a time. They are written before the change and must fail first: `rd-handoff.mjs` (greeting picture and name, seven anchors with destination, name and 44 px target, layers and their states with mouse, keyboard and touch, sign unchanged in every state, flag, nine heading pictures with one name each, long headings fit at 320 and 375, forced colours and print fallbacks) and the layout sweep extended to seven objects. Then the existing suites, lint, a production build, and pictures at 375, 768 and 1440. A fresh review of the whole change closes it.
