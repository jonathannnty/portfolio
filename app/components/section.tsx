import type { ReactNode } from "react";
import Lettering from "./lettering";
import { SECTION_TITLE_HEIGHT, SECTION_TITLES } from "@/lib/lettering";

type SectionProps = {
  title: string;
  /** One sentence under the title, only when it says something the title doesn't. */
  subtitle?: string;
  id?: string;
  children: ReactNode;
  /** Remove top padding — useful when stacking two sections visually. */
  tight?: boolean;
  /**
   * Optional drawing (e.g. BlogIllustration) to the right of the title on
   * large screens. Hidden below `lg` so it never crowds the title.
   */
  illustration?: ReactNode;
  /**
   * The HTML heading level for the section title. Use "h1" on the
   * first/primary section of a page to maintain H1 → H2 → H3 hierarchy.
   * Defaults to "h2".
   */
  titleAs?: "h1" | "h2";
};

export default function Section({
  title,
  subtitle,
  id,
  children,
  tight,
  illustration,
  titleAs: TitleTag = "h2",
}: SectionProps) {
  // Painted when lib/lettering.ts has a picture of exactly this title; type otherwise
  const lettering = SECTION_TITLES[title];

  return (
    <section
      id={id}
      className={`container-page ${tight ? "pt-8" : "pt-16 md:pt-24"} pb-20 md:pb-28`}
    >
      {/* items-start: a title beside a drawing starts as high as a title without one */}
      <header className={`mb-10 flex items-start gap-10 ${illustration ? "" : "max-w-2xl"}`}>
        {/* Text block — always constrained to 2xl for readability */}
        <div className="max-w-2xl min-w-0 flex-1">
          {lettering ? (
            <TitleTag className={`lettering-heading${lettering.cream ? " lettering-cream" : ""}`}>
              <Lettering
                title={title}
                stem={lettering.stem}
                width={lettering.width}
                height={lettering.height}
                inset={lettering.inset}
                // Its width at full height. A length, not vw: with a vw term
                // next/image would leave out its smaller files.
                sizes={`${
                  Math.ceil((lettering.width / lettering.height) * SECTION_TITLE_HEIGHT.rem * 10) / 10
                }rem`}
                high={TitleTag === "h1"}
              />
            </TitleTag>
          ) : (
            <TitleTag
              className={`font-display font-bold text-[color:var(--color-fg)] ${
                TitleTag === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
              }`}
            >
              {title}
            </TitleTag>
          )}
          {subtitle && (
            <p className="mt-4 text-base leading-relaxed text-[color:var(--color-fg-muted)] sm:text-lg">
              {subtitle}
            </p>
          )}
        </div>

        {/* Illustration — only visible on large screens */}
        {illustration && (
          <div className="hidden flex-none items-center select-none lg:flex">
            {illustration}
          </div>
        )}
      </header>
      {children}
    </section>
  );
}
