import Lettering from "./lettering";
import { PROJECT_TITLES, SECTION_TITLE_HEIGHT, SMALL_HEADINGS } from "@/lib/lettering";
import type { Project } from "@/content/projects";

/** px at the usual 16px text size to rem, so a title grows with the visitor's text size */
const rem = (px: number) => Math.round((px / 16) * 1000) / 1000;

/**
 * The words of a smaller heading: painted when lib/lettering.ts has a picture
 * of exactly these words, set in type otherwise. Goes inside the heading, which
 * keeps its element, id and classes (the type is what shows when a picture
 * can't be read). Not lazy: most of these stand on or near the first screen,
 * and a title mustn't appear after the text under it.
 *
 * A section title follows the window on phones (it is 14.5vw tall there), so
 * these follow it too and keep the same share of its height everywhere:
 * otherwise a smaller heading would catch up with the title above it on a
 * narrow screen, and pass it once the visitor's text is larger.
 */
export function PaintedHeading({ text }: { text: string }) {
  const art = SMALL_HEADINGS[text];
  if (!art) return text;

  const width = rem((art.display * art.width) / art.height);
  const share = art.display / (SECTION_TITLE_HEIGHT.rem * 16);
  const vw = Math.round(((SECTION_TITLE_HEIGHT.vw * share * art.width) / art.height) * 100) / 100;
  return (
    <Lettering
      title={text}
      stem={art.stem}
      width={art.width}
      height={art.height}
      inset={art.inset}
      fit={width}
      fitVw={vw}
      sizes={`${width}rem`}
    />
  );
}

/**
 * A project's title: its painted picture when there is one for this slug and it
 * still says what the project is called, the title in type otherwise. `size`
 * picks how wide the picture may be drawn: in a card's h3, or as the project
 * page's h1.
 */
export function ProjectTitle({
  project,
  size,
  lazy = false,
}: {
  project: Pick<Project, "slug" | "title">;
  size: "card" | "page";
  /** For titles below the first screen */
  lazy?: boolean;
}) {
  const art = PROJECT_TITLES[project.slug];
  // A picture can't follow an edit: once the title changes, the words are set in type
  if (!art || art.title !== project.title) return project.title;

  const width = rem(size === "page" ? art.page : art.card);
  return (
    <Lettering
      title={project.title}
      stem={art.stem}
      width={art.width}
      height={art.height}
      inset={art.inset}
      fit={width}
      // On a phone no title is wider than the window less the page's padding.
      // Lengths only: with a vw term next/image would leave out its small files.
      sizes={`(max-width: 30rem) ${Math.min(width, 27.5)}rem, ${width}rem`}
      high={size === "page"}
      lazy={lazy}
    />
  );
}
