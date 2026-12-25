<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# SEO Conventions

- **Font system:** `--font-display` → Knoll Hand (two local woff2 files in `app/fonts/`: 700 for titles and the current page in the navigation, 400 for the other links; headings/display only). `--font-sans` → Nunito Sans (body, UI text). `--font-mono` → JetBrains Mono (code, keyword lists, timestamps). All three are injected as CSS variables from `app/layout.tsx` and consumed via Tailwind utility classes (`font-display`, `font-sans`, `font-mono`). Do not use Knoll Hand for body or small text — it is hard to read at small sizes.
- Root layout (`app/layout.tsx`) sets `metadataBase: new URL("https://www.jonathan-ty.com")` so all relative `openGraph.images` paths resolve correctly.
- Every page file **must** export `metadata` (static pages) or `generateMetadata` (dynamic `[slug]` routes). Both must include an `openGraph` block with at minimum `title`, `description`, and `url`.
- **Titles:** `title` and `openGraph.title` are the page's own name and nothing else ("Projects", a project's title; the home page is "Jonathan Ty"). No site-name suffix and no role after the name. The root layout has no `title.template`; do not add one.
- The `<Section>` component renders its `title` prop as `<h2>` by default. Pass `titleAs="h1"` on the **first** (primary) Section of a page to give it the page's `<h1>` and maintain correct `H1 → H2 → H3` heading hierarchy. Titles are a few plain words ("Coursework"), with no eyebrow above them; use `subtitle` only for something the title doesn't say.
- **Painted lettering:** many titles are pictures, not type: the home greeting, nine section titles, seven smaller headings, the six project titles (cards, list rows and the project page's `h1`) and the footer's name. All but the greeting are listed in `lib/lettering.ts` under the exact words they show (files in `public/images/meadow/lettering/`); a title that is not listed, or whose words changed, stays type. The greeting's picture is set in `app/components/hero.tsx` itself and does not follow its words: change the words and the picture together. `app/components/lettering.tsx` draws the picture with an empty `alt` and puts the words after it as text: that text is the heading's name, stays out of sight, and takes the picture's place in high-contrast mode, when the picture fails to load, and in a list row too narrow for it. Use `Section` for a section title, `PaintedHeading` or `ProjectTitle` (`app/components/painted.tsx`) inside any other heading. Keep the heading's own element, id and type classes. To add one, add the file and its entry in `lib/lettering.ts`.
- The lightbox raw `<img>` in `app/components/image-lightbox.tsx` is intentional (full-resolution overlay). The ESLint disable comment is correct — do not replace it with `<Image />`.
- `app/sitemap.ts` auto-generates `/sitemap.xml` from `content/projects.ts` and `content/blog.tsx`. Add new routes to the `staticRoutes` array there.
- `public/robots.txt` allows all crawlers and points to the sitemap.

# Project Content Conventions

- **`period` field must use a specific month and year** (e.g. `"May 2026"`, `"June 2025"`) — never a season, quarter, or vague range like "Spring 2026" or "Q1 2025". For ongoing projects use `"Ongoing"`. The `sortKey` field uses ISO `yyyy-mm` format and must match the month in `period`.
