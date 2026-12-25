import { coursework, type Course } from "@/content/coursework";

const CATEGORY_ORDER: Course["category"][] = [
  "Systems",
  "Theory",
  "AI/ML",
  "Math",
  "Cognitive Science",
  "Business",
  "Other",
];

export default function CourseworkGrid() {
  // Group courses by category, keeping a stable display order
  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    entries: coursework.filter((c) => c.category === category),
  })).filter((g) => g.entries.length > 0);

  return (
    // Columns, not a grid: the categories differ a lot in length and pack without holes
    <div className="gap-8 md:columns-2">
      {grouped.map(({ category, entries }) => (
        <div key={category} className="mb-10 break-inside-avoid">
          <h3 className="mb-4 font-display text-xl font-bold text-[color:var(--color-fg)]">
            {category}
          </h3>
          <ul className="space-y-3">
            {entries.map((c) => (
              <li key={c.code} className="card p-4">
                <p className="font-semibold text-[color:var(--color-fg)]">{c.title}</p>
                <p className="mt-0.5 flex justify-between gap-4 font-mono text-xs text-[color:var(--color-fg-subtle)]">
                  <span className="text-[color:var(--color-primary-700)]">{c.code}</span>
                  <span>{c.term}</span>
                </p>
                {c.note && (
                  <p className="mt-2 text-sm text-[color:var(--color-fg-muted)]">{c.note}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
