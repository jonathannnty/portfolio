# Lettering, second pass: design

24 December 2026. Source: `lettering-handoff/README.md` and `lettering-handoff/manifest.json` (the user's handoff), with the user's instruction to preserve the hero work and follow the manifest and the accessibility guidance. Where this document and the handoff disagree, the handoff wins.

## What is asked

1. Copy the art into `public/images/meadow/lettering/`, keeping `headings/`, `projects/` and `brand/`. The preview, manifest and notes stay outside `public/`.
2. Seven smaller headings become painted: Education, Resume, GitHub Activity, Spotify Activity, Other ways to reach me, and on case-study pages Overview and Gallery. They stay smaller than the section titles (40px or 36px tall).
3. Six project titles become painted: in the `h3` of both card layouts, in the compact list row when there is room, and in the `h1` of the project page. One picture per slug, up to the width the manifest gives for a card and for a page.
4. The footer's name becomes the painted name with the capybara: black on the light footer, cream on the home page's soil footer, chosen by surface.
5. Every title is read once, from text; the picture is decoration. Headings keep their level, id, links, focus targets and live content. A title that changed, is not in the lookup or would be too small to read is set in type.
6. Check phones, 640 to 768px and desktop; large text, keyboard focus, the case-study contents list, forced colours, print and a missing picture.

## Goals, non-goals, anti-goals

- Goal: one way of drawing a painted title everywhere (`app/components/lettering.tsx`), one typed lookup for all the art.
- Non-goal: the hero, the nav bar's capybara, metadata, page titles, the contents list's labels, search and link destinations. All of these keep reading the original content.
- Anti-goal: a second spoken copy of any title; rotation, shadows or filters on the art; high fetch priority for titles far down a page.

## Approaches considered

1. **Extend the existing component and move the lookup into one module** (chosen). `Lettering` already draws a picture with an empty alt and the words after it, and already handles a failed picture, forced colours and print. It gains a "fit" mode (as wide as a given width, never wider than its place, height following) and a lazy option. Two small helpers pick the art: by a heading's exact words, and by a project's slug and title.
2. A CSS background on each heading. Rejected: no error handling, no `srcset`, and backgrounds vanish in forced colours and print.
3. A separate component per use (card title, page title, footer). Rejected: three copies of the fallback rules.

## Decisions

### Lookup
`lib/lettering.ts` holds every painted title: the nine section titles (moved from `section.tsx`), the seven smaller headings by their exact words, the six project titles by slug with the words each shows, and the footer's name. Values are the manifest's: stem, width, height, left inset in px, and the display size.

### Drawing
- `Lettering` takes the canvas inset in px and a `fit` width in rem. With `fit` the picture is `min(100%, fit)` wide, its height follows, and it is pulled left by its own empty margin. Sizes are in rem, so they grow with the visitor's text size and still never exceed their place.
- `lazy` is for titles below the first screen: cards beyond the first two, list rows, the footer. A project page's `h1` asks for high fetch priority; nothing else new does.
- `PaintedHeading` (by words) and `ProjectTitle` (by project) return the picture when the lookup has it and the words otherwise. `ProjectTitle` also returns the words when `project.title` no longer equals the words the picture shows.

### Smaller headings
The seven `h2`s keep their element, id, classes and neighbours; only their content changes. They keep the same share of a section title's height everywhere: 40 or 36px against 68px, and on phones, where a section title follows the window (14.5vw), they follow it too. Rows that aligned the heading with text beside it by baseline (Resume and its three actions, GitHub Activity and its count) align by centre instead: a picture has no text baseline. Neither row may squeeze its heading: the count goes under GitHub Activity where the two don't fit, and Resume's actions wrap as one group.

### Project titles
- Cards: the `h3` holds the picture at up to the manifest's card width. The link is still the whole card, whose lift, shadow and edge on hover, and ring on focus, are the cue the handoff asks for.
- List rows: the list is a container. Narrower than 28rem (a window of about 490px) the widest title would be drawn well below its size beside shorter ones at full size, so there the whole list is type and the pictures are not loaded. That is the phone layout; tablets and desktops show the pictures.
- Project page: the `h1` holds the picture at up to the manifest's page width, loaded first.

### Footer
One `p` with two pictures and one line of words. If either picture fails, both step aside and the words stand in on every page. Black shows by default; the home page's soil footer sets two custom properties (beside its other colours, inside the existing `@media screen` block) that swap to cream. Print therefore gets the black one. The words are "Jonathan Ty." with the amber full stop they had, for when no picture can be read.

### Unchanged on purpose
- The Gallery picture has no place to appear today (no project lists gallery images); the heading uses it as soon as one does.
- Case-study headings other than Overview, blog post titles, course names and hidden headings stay type.

## Left to the builder

Row alignment and spacing around the smaller headings, decided by looking at the rendered pages at 375, 768 and 1440px.
