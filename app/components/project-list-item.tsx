import Link from "next/link";
import Keywords from "./keywords";
import { ProjectTitle } from "./painted";
import { PortfolioIcon } from "./portfolio-icon";
import type { Project } from "@/content/projects";

/**
 * One compact row. Its title is painted where the list has room; in a narrow
 * list (.lettering-rows on the list, see globals.css) every row's title is type.
 */
export default function ProjectListItem({ project }: { project: Project }) {
  const className = "card group flex items-center gap-4 px-5 py-3.5";
  const content = (
    <>
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-lg font-bold text-[color:var(--color-fg)] transition-colors duration-150 group-hover:text-[color:var(--color-primary-700)]">
          <ProjectTitle project={project} size="card" lazy />
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-[color:var(--color-fg-muted)] sm:line-clamp-1">
          {project.tagline}
        </p>
        {/* Under the text where the row is narrow… */}
        <Keywords words={project.stack.slice(0, 3)} className="mt-1 lg:hidden" />
      </div>

      {/* …and in their own column, between the text and the date, where there is room */}
      <Keywords words={project.stack.slice(0, 3)} className="hidden flex-none lg:block" />

      <span className="flex-none text-right font-mono text-xs text-[color:var(--color-fg-subtle)]">
        {project.inProgress && <span className="block">In progress</span>}
        {project.period}
      </span>

      {!project.inProgress && (
        <PortfolioIcon
          name="arrow-up-right"
          className="h-4 w-4 flex-none text-[color:var(--color-fg-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  return project.inProgress ? (
    <div className={`${className} cursor-not-allowed`}>{content}</div>
  ) : (
    <Link href={`/projects/${project.slug}`} className={className}>
      {content}
    </Link>
  );
}
