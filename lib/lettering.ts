/**
 * Every title that exists as painted lettering, in one place, except the home
 * greeting: app/components/hero.tsx sets that picture itself.
 *
 * The pictures live in public/images/meadow/lettering/. `stem` is the file's
 * path there without ".webp"; `width`, `height` and `inset` (the empty margin
 * on the picture's left) are the picture's own, in px.
 *
 * A title is only drawn as its picture when it is found here under the exact
 * words it shows. Anything else is set in type, so a title that is edited in
 * the content never keeps an old picture.
 */
export type Art = {
  stem: string;
  width: number;
  height: number;
  inset: number;
};

/** How tall a section title is drawn: min(14.5vw, 4.25rem), as globals.css has it */
export const SECTION_TITLE_HEIGHT = { vw: 14.5, rem: 4.25 } as const;

/**
 * The large titles that `Section` draws, all at one height. The two cream ones
 * stand on the home page's soil.
 */
export const SECTION_TITLES: Record<string, Art & { cream?: true }> = {
  "Who Am I?": { stem: "heading-about", width: 1333, height: 360, inset: 23 },
  "Working Experience": { stem: "heading-experience", width: 2094, height: 360, inset: 26 },
  Coursework: { stem: "heading-coursework", width: 1358, height: 360, inset: 23 },
  "Awards & Honors": { stem: "heading-awards", width: 1880, height: 360, inset: 24 },
  Projects: { stem: "heading-projects", width: 1174, height: 360, inset: 23 },
  "Notes & Writing": { stem: "heading-blog", width: 1810, height: 360, inset: 24 },
  "Let's Talk": { stem: "heading-contact", width: 1241, height: 360, inset: 22 },
  "Selected Work": { stem: "heading-selected-work", width: 1497, height: 360, inset: 23, cream: true },
  "From the Blog": { stem: "heading-from-the-blog", width: 1475, height: 360, inset: 23, cream: true },
};

/** Smaller headings inside a page. `display` is how tall each is drawn at most, in px. */
export const SMALL_HEADINGS: Record<string, Art & { display: number }> = {
  Education: { stem: "headings/heading-education", width: 1407, height: 360, inset: 22, display: 40 },
  Resume: { stem: "headings/heading-resume", width: 1263, height: 360, inset: 22, display: 40 },
  "GitHub Activity": {
    stem: "headings/heading-github-activity",
    width: 1885,
    height: 360,
    inset: 22,
    display: 36,
  },
  "Spotify Activity": {
    stem: "headings/heading-spotify-activity",
    width: 1783,
    height: 360,
    inset: 23,
    display: 36,
  },
  "Other ways to reach me": {
    stem: "headings/heading-contact-options",
    width: 2267,
    height: 360,
    inset: 23,
    display: 36,
  },
  Overview: { stem: "headings/heading-overview", width: 1488, height: 360, inset: 22, display: 40 },
  Gallery: { stem: "headings/heading-gallery", width: 1087, height: 360, inset: 22, display: 40 },
};

/**
 * Project titles by slug. `title` is what the picture says: a project whose
 * title no longer matches is set in type. `card` and `page` are how wide the
 * picture is drawn at most, in px, in a card's h3 and as the project page's h1.
 */
export const PROJECT_TITLES: Record<string, Art & { title: string; card: number; page: number }> = {
  "idle-sidebar-source-control": {
    stem: "projects/idle-sidebar-source-control",
    title: "IDLE Sidebar with Source Control Integration",
    width: 2036,
    height: 477,
    inset: 21,
    card: 312,
    page: 668,
  },
  "cogs127-case-study": {
    stem: "projects/cogs127-case-study",
    title: "Get It Done, For The Rest Of Us",
    width: 2036,
    height: 613,
    inset: 21,
    card: 238,
    page: 492,
  },
  "cookie-jar": {
    stem: "projects/cookie-jar",
    title: "Cookie Jar",
    width: 2036,
    height: 469,
    inset: 21,
    card: 155,
    page: 314,
  },
  "audio-har-data-collection": {
    stem: "projects/audio-har-data-collection",
    title: "Audio-Based Human Activity Recognition",
    width: 2036,
    height: 576,
    inset: 21,
    card: 272,
    page: 560,
  },
  "fast-food-voting-patterns": {
    stem: "projects/fast-food-voting-patterns",
    title: "Can Fast Food Predict How a State Votes?",
    width: 2036,
    height: 532,
    inset: 20,
    card: 292,
    page: 610,
  },
  "more-contact-workflow": {
    stem: "projects/more-contact-workflow",
    title: "MORE Contact Workflow",
    width: 2036,
    height: 269,
    inset: 21,
    card: 268,
    page: 556,
  },
};

/**
 * The footer's name with the capybara and the amber full stop painted in:
 * black letters for the light footer, cream ones for the home page's soil.
 * `display` is how wide it is drawn at most, in px.
 */
export const FOOTER_NAME = {
  title: "Jonathan Ty.",
  width: 1536,
  height: 320,
  inset: 5,
  display: 208,
  paper: "brand/jonathan-ty",
  soil: "brand/jonathan-ty-cream",
} as const;
