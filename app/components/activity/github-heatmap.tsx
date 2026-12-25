import type { GitHubData } from "@/lib/activity/github";
import { PaintedHeading } from "../painted";

type Props = { data: NonNullable<GitHubData> };

function tier(count: number): string {
  if (count === 0)
    return "bg-[color:var(--color-surface-muted)]";
  if (count <= 3)
    return "bg-[color:var(--color-primary-200)]";
  if (count <= 9)
    return "bg-[color:var(--color-primary-400)]";
  return "bg-[color:var(--color-primary-700)]";
}

const LEGEND_TIERS = [0, 1, 4, 10] as const;

export default function GitHubHeatmap({ data }: Props) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      {/* By the middle, not the baseline: the painted title has none. Where the
          two don't fit side by side the count goes under the title; it never
          squeezes it. */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 className="min-w-0 font-display text-xl font-bold text-[color:var(--color-fg)]">
          <PaintedHeading text="GitHub Activity" />
        </h2>
        {data.totalThisWeek > 0 && (
          <p className="flex-none text-sm text-[color:var(--color-fg-muted)]">
            {data.totalThisWeek} this week
          </p>
        )}
      </div>

      {/* Heatmap grid: the latest weeks, as many as fit */}
      <div
        className="flex justify-end gap-[3px] overflow-hidden"
        role="img"
        aria-label="GitHub contributions per day"
      >
        {data.weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.days.map((count, di) => (
              <div
                key={di}
                title={`${count} contribution${count !== 1 ? "s" : ""}`}
                className={`h-[10px] w-[10px] ${tier(count)}`}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div
        aria-hidden="true"
        className="flex items-center justify-end gap-1.5 text-xs text-[color:var(--color-fg-muted)]"
      >
        Less
        {LEGEND_TIERS.map((n) => (
          <span key={n} className={`h-[10px] w-[10px] ${tier(n)}`} />
        ))}
        More
      </div>
    </div>
  );
}
