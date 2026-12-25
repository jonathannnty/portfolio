import { PortfolioIcon } from "./portfolio-icon";
import { awards } from "@/content/awards";

export default function AwardsGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {awards.map((a) => (
        <li key={a.id} className="card p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="min-w-0 font-display text-xl font-bold [overflow-wrap:anywhere] text-[color:var(--color-fg)]">
              {a.title}
            </h3>
            <span className="flex-none font-mono text-xs text-[color:var(--color-fg-subtle)]">
              {a.date}
            </span>
          </div>
          <p className="mt-1 text-sm text-[color:var(--color-primary-700)]">{a.organization}</p>
          {a.description && (
            <p className="mt-2 text-sm leading-relaxed text-[color:var(--color-fg-muted)]">
              {a.description}
            </p>
          )}
          {a.link && (
            <a
              href={a.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-xs font-medium text-[color:var(--color-primary-700)] hover:underline"
            >
              {a.link.label}
              <PortfolioIcon name="external-link" className="ml-1 inline h-3 w-3" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
