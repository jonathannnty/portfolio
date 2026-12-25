import Link from "next/link";
import Image from "next/image";
import Keywords from "./keywords";
import { ProjectTitle } from "./painted";
import { PortfolioIcon } from "./portfolio-icon";
import ShakeOnClick from "./shake-on-click";
import type { Project } from "@/content/projects";

type Props = {
  project: Project;
  /** "row" puts the picture beside the text once there is room for both. */
  layout?: "stacked" | "row";
  /** For cards on the first screen of a page. */
  eager?: boolean;
};

/** A handwritten stand-in for the picture. The project page has the same words, so it is hidden from screen readers. */
function Cover({ words }: { words: string[] }) {
  return (
    <div aria-hidden="true" className="@container w-full self-start">
      {/* Sized by the card's width, so the lines break in the same places at every size */}
      <p className="flex aspect-[8/5] flex-wrap content-center items-center gap-x-[0.4em] gap-y-[0.35em] bg-[color:var(--color-primary-800)] pl-[1.3em] font-display text-[6.6cqi] leading-tight font-bold text-[color:var(--color-primary-100)]">
        {words.map((word, i) => (
          <span key={word} className="inline-flex items-center gap-[0.4em]">
            {word}
            {i < words.length - 1 && (
              <PortfolioIcon
                name="arrow-right"
                className="h-[0.7em] w-[0.7em] text-[color:var(--color-primary-300)]"
              />
            )}
          </span>
        ))}
      </p>
    </div>
  );
}

export default function ProjectCard({ project, layout = "stacked", eager = false }: Props) {
  const row = layout === "row";
  const className = `card group h-full p-5 sm:p-6 ${
    row
      ? "grid gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8"
      : "flex flex-col gap-5"
  }`;

  const content = (
    <>
      {project.thumbnail ? (
        <div className="relative aspect-[8/5] w-full self-start overflow-hidden bg-[color:var(--color-primary-50)]">
          <Image
            src={project.thumbnail}
            alt={`${project.title} preview`}
            fill
            loading={eager ? "eager" : "lazy"}
            className={`object-cover ${
              project.inProgress
                ? ""
                : "transition-transform duration-300 motion-safe:group-hover:scale-105"
            }`}
            sizes={
              row
                ? "(min-width: 72rem) 25rem, (min-width: 48rem) 35vw, calc(100vw - 5rem)"
                : "(min-width: 72rem) 30rem, (min-width: 48rem) 42vw, calc(100vw - 5rem)"
            }
          />
        </div>
      ) : (
        project.cover && <Cover words={project.cover} />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <h3
          className={`font-display font-bold text-balance text-[color:var(--color-fg)] ${
            row ? "text-xl md:text-2xl" : "text-xl"
          }`}
        >
          <ProjectTitle project={project} size="card" lazy={!eager} />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-pretty text-[color:var(--color-fg-muted)]">
          {project.tagline}
        </p>
        <Keywords words={project.stack.slice(0, 4)} className="mt-4" />

        <div className="mt-auto flex items-baseline justify-between gap-4 pt-6 text-sm">
          {project.inProgress ? (
            <span className="text-[color:var(--color-fg-muted)]">In progress</span>
          ) : (
            <span className="inline-flex items-center gap-1 font-medium text-[color:var(--color-primary-700)]">
              Read more
              <PortfolioIcon
                name="arrow-up-right"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          )}
          <span className="font-mono text-xs text-[color:var(--color-fg-subtle)]">
            {project.period}
          </span>
        </div>
      </div>
    </>
  );

  return project.inProgress ? (
    <ShakeOnClick className={className}>{content}</ShakeOnClick>
  ) : (
    <Link href={`/projects/${project.slug}`} className={className}>
      {content}
    </Link>
  );
}
