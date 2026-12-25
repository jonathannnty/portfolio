# Hero trim and page clean-up: design

24 December 2026. Source: the user's message after seeing the meadow links and painted headings. This follows `2026-12-24-meadow-links-and-lettering-design.md` and changes it where the two differ.

## What the user asked for

1. Remove the Projects sign and the cookie jar from the hero ("both looks too out of place"). "Everything else is good."
2. Working Experience: remove the line "Click any node to see what I worked on, the stack, and a few highlights." Remove the vertical line with its nodes. A closed item shows only title, organization, location and start and end dates. The short description shows when the item is open.
3. Browser tabs and link previews name the page only: "Projects", not "Projects — Jonathan Ty". No role after the name.
4. Remove the drawings beside the section titles (the medal and the rest). Keep the one for Notes & Writing.
5. Remove "Occasional posts here and there. No schedule, it's just whenever I feel like writing." and "Have a project, a question, or just want to say hi? Drop me a note and I'll get back to you." Added while the work was under way: also remove "I read everything that comes in. Expect a reply within a few days." from the Contact page.
6. On tablets the Notes & Writing drawing is left-aligned with the text and the GitHub activity.

## Goals, non-goals, anti-goals

- Goal: the five remaining links (mailbox, envelope, GitHub stone, LinkedIn block, field journal) still stand well at every window size, with whole focus rings.
- Goal: fix what the final review of the earlier work and the builder's own last pass found (listed below), since the same files are open.
- Non-goal: any new art, any change to the greeting, the nav bar's look, the footer, project pages or content.
- Anti-goal: text under the hero's links; pills, eyebrows, rounded boxes, see-through borders, skeletons, hard swaps.

## Decisions

### Hero
- `heroObjects` loses `projects` and `cookie-jar`. Their three pictures leave `public/images/meadow/` (the originals stay in `hero-handoff/`). Nothing in the hero leads to the Projects page now; the nav bar does.
- Places: the mailbox on the left with the envelope at its foot; the stone and the block in front of the pond on wide windows and in the front grass below the character's shoes on narrower ones; the journal by the roots. Phones get their own arrangement, built from each thing's neighbour as before.
- No link stands closer than 0.5rem to the hero's lower edge, so the ring (6px out) is never cut.
- Names for screen readers follow the navigation and the footer, which name the same places: "Contact" (was "Let's talk"), "Email" (was "Email me"), "Blog" (was "Notes & writing"). "GitHub" and "LinkedIn" stay.
- The focus ring is two-toned: the dark ring as now, and a pale one just inside it. One of the two shows on any background (the dark one is lost against the trunk and the roots).
- The mailbox's box is measured with its flag up, so the raised flag stays inside the ring.
- Each picture states its own width (`sizes`), so a small object no longer downloads a mailbox-sized file.

### Painted lettering
The handoff allows "its exact title as alt text, or … an empty alt plus one visually hidden title". The first is built; this changes to the second, because it also covers a picture that fails to load:
- A client component `Lettering` draws the picture (`alt=""`) and the title as text in a `span.lettering-words` beside it. The heading's name is that text, once.
- The words are out of sight while the picture can be read. They take its place in forced colours, in print for the two cream titles, and when the picture reports an error.
- `data-lettering` and the words drawn by CSS go away.
- Each picture is pulled left by its own empty margin, so the letters start on the same line as the text under them.
- The greeting asks for high fetch priority instead of a preload link.

### Working Experience
- `Timeline` becomes a plain list of cards: no rail, no dots.
- The closed card: role (the button), organization, location, dates, chevron. The summary moves to the top of the opened part, above the highlights.
- The first item stays open on arrival, which shows what the chevron does now that the hint line is gone. Without JavaScript every item is open, as before.

### Titles
- `app/layout.tsx`: the title is the name, as a plain string (a `default` without a `template` doesn't type-check); no template. Each page's `title` and `openGraph.title` are the page's own name: "About", "Projects", "Blog", "Contact", a project's or post's title, "Cookie Jar — Privacy Policy", "Page not found". Home is "Jonathan Ty".
- The user commented out `role` in `content/site.ts`; its two uses go, and the dead line with them.

### Drawings and subtitles
- Experience, Coursework, Awards, Projects and Contact lose their drawing; the five components and the SVG files only they used are deleted (they stay in git history).
- The Notes & Writing drawing stays. Between 640px and 1023px wide it stands left, its painted edge on the same line as the title and "GitHub Activity". Phones keep it centred (the user named tablets; there it is nearly as wide as the screen).
- The two subtitle sentences go, and the sentence under the Contact page's list of other ways to reach the user.

### From the review
- Nav strip over the meadow: a link that starts just after the strip's end is covered too, so the strip never ends on a link's edge.
- Larger default text on a phone-width window must not push links into each other: widths are capped by a share of the window.
- With reduced motion no parked cloud sits under the greeting.
- Unused colour `--color-grass-light` and stale comments go.

## Approaches considered

1. **Trim in place** (chosen): delete the two entries and their rules, re-place the rest, keep every mechanism. Smallest change; the placement rules were built from neighbours, so most of them survive.
2. Keep the sign and the jar in the code behind a switch. Rejected: dead art and dead rules in a public repo, and the user said they look out of place.
3. Rebuild the meadow as a grid of slots. Rejected: the user asked for less structure in the hero, not more.

## Left to the builder

Exact places and widths of the five things at each breakpoint, decided by looking at the rendered page from 320px to 2560px wide.
