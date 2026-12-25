"use client";

import { useState, useMemo, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { PortfolioIcon } from "./portfolio-icon";
import type { Project } from "@/content/projects";
import ProjectCard from "./project-card";
import ProjectListItem from "./project-list-item";

type SortKey = "newest" | "oldest" | "complex";
type ViewMode = "card" | "list";
type StatusFilter = "all" | "completed" | "in-progress";

interface Props {
  projects: Project[];
  initialPersona?: string | null;
}

function initialSort(persona?: string | null): SortKey {
  if (persona === "engineer") return "complex";
  return "newest";
}

function initialStatus(persona?: string | null): StatusFilter {
  if (persona === "recruiter") return "completed";
  return "all";
}

const FADE = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };

export default function ProjectsGrid({ projects, initialPersona }: Props) {
  const [search, setSearch]               = useState("");
  const [selectedStacks, setSelectedStacks] = useState<string[]>([]);
  const [selectedYear, setSelectedYear]   = useState("all");
  const [status, setStatus]               = useState<StatusFilter>(() => initialStatus(initialPersona));
  const [sort, setSort]                   = useState<SortKey>(() => initialSort(initialPersona));
  const [view, setView]                   = useState<ViewMode>("card");

  /* Derived filter options */
  const allStacks = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.stack.forEach((s) => counts.set(s, (counts.get(s) ?? 0) + 1)));
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([s]) => s)
      .slice(0, 14);
  }, [projects]);

  const allYears = useMemo(() => {
    const years = new Set(projects.map((p) => p.sortKey.split("-")[0]));
    return [...years].sort((a, b) => b.localeCompare(a));
  }, [projects]);

  const anyInProgress = projects.some((p) => p.inProgress);

  /* Filtered + sorted result */
  const filtered = useMemo(() => {
    let result = [...projects];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.stack.some((s) => s.toLowerCase().includes(q)) ||
          p.body.some((b) => b.toLowerCase().includes(q)),
      );
    }

    if (selectedStacks.length > 0) {
      result = result.filter((p) => selectedStacks.some((s) => p.stack.includes(s)));
    }

    if (selectedYear !== "all") {
      result = result.filter((p) => p.sortKey.startsWith(selectedYear));
    }

    if (status === "completed")   result = result.filter((p) => !p.inProgress);
    if (status === "in-progress") result = result.filter((p) => !!p.inProgress);

    const pinOngoing = (a: Project, b: Project) => {
      const aO = a.period === "Ongoing", bO = b.period === "Ongoing";
      if (aO !== bO) return aO ? -1 : 1;
      return 0;
    };
    if (sort === "newest")  result.sort((a, b) => pinOngoing(a, b) || b.sortKey.localeCompare(a.sortKey));
    if (sort === "oldest")  result.sort((a, b) => pinOngoing(a, b) || a.sortKey.localeCompare(b.sortKey));
    if (sort === "complex") result.sort((a, b) => b.stack.length - a.stack.length);

    return result;
  }, [projects, search, selectedStacks, selectedYear, status, sort]);

  const toggleStack = (s: string) =>
    setSelectedStacks((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const clearAll = () => {
    setSearch("");
    setSelectedStacks([]);
    setSelectedYear("all");
    setStatus("all");
    setSort("newest");
  };

  const hasFilters =
    !!search || selectedStacks.length > 0 || selectedYear !== "all" || status !== "all";

  const personaLabel =
    initialPersona === "recruiter" ? "Recruiter view — completed projects first"
    : initialPersona === "engineer" ? "Engineer view — sorted by stack complexity"
    : initialPersona === "designer" ? "Designer view — includes in-progress design work"
    : null;

  return (
    <div>
      {personaLabel && (
        <p className="mb-5 text-sm text-[color:var(--color-fg-muted)]">{personaLabel}</p>
      )}

      <div className="mb-8 space-y-4">
        {/* Search */}
        <div className="search-wrapper">
          <PortfolioIcon name="search" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--color-fg-subtle)]" />
          <input
            type="text"
            aria-label="Search projects"
            placeholder="Search by title, stack, or keyword…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border-0 bg-transparent py-2 pr-4 pl-9 text-base text-[color:var(--color-fg)] placeholder:text-[color:var(--color-fg-subtle)] focus:outline-none"
          />
        </div>

        {/* Keywords */}
        <div role="group" aria-label="Filter by keyword" className="flex flex-wrap gap-x-5 gap-y-1">
          {allStacks.map((s) => (
            <FilterWord key={s} selected={selectedStacks.includes(s)} onClick={() => toggleStack(s)}>
              {s}
            </FilterWord>
          ))}
        </div>

        {/* Controls row */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {/* Status: only worth a choice while something is in progress */}
            {anyInProgress && (
              <div role="group" aria-label="Filter by status" className="flex gap-x-5">
                {(["all", "completed", "in-progress"] as StatusFilter[]).map((s) => (
                  <FilterWord key={s} selected={status === s} onClick={() => setStatus(s)}>
                    {s === "all" ? "All" : s === "completed" ? "Completed" : "In progress"}
                  </FilterWord>
                ))}
              </div>
            )}

            <PlainSelect
              label="Year"
              value={selectedYear}
              onChange={setSelectedYear}
              selected={selectedYear !== "all"}
            >
              <option value="all">All years</option>
              {allYears.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </PlainSelect>

            {/* Always in the row, so nothing moves when it shows up */}
            <button
              type="button"
              onClick={clearAll}
              className={`flex cursor-pointer items-center gap-1 py-1 text-sm text-[color:var(--color-fg-muted)] transition-[color,opacity,visibility] duration-150 hover:text-[color:var(--color-primary-700)] ${
                hasFilters ? "" : "invisible opacity-0"
              }`}
            >
              <PortfolioIcon name="x" className="h-3.5 w-3.5" />
              Clear
            </button>
          </div>

          {/* Wraps where the two don't fit on one line (a narrow phone with large text) */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <PlainSelect label="Sort" value={sort} onChange={(value) => setSort(value as SortKey)}>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="complex">Most complex</option>
            </PlainSelect>

            {/* View toggle */}
            <div role="group" aria-label="View" className="flex gap-1">
              <ViewButton label="Card view" icon="layout-grid" selected={view === "card"} onClick={() => setView("card")} />
              <ViewButton label="List view" icon="list" selected={view === "list"} onClick={() => setView("list")} />
            </div>
          </div>
        </div>
      </div>

      <h2 className="sr-only">All projects</h2>
      <p role="status" className="mb-4 text-sm text-[color:var(--color-fg-subtle)]">
        {filtered.length} project{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Results. Projects that leave or arrive fade and the others slide to their new
          place; the minimum height keeps the filters where they are on short lists. */}
      <MotionConfig reducedMotion="user" transition={{ duration: 0.25, ease: "easeOut" }}>
        <div className="relative min-h-[80svh]">
          <AnimatePresence initial={false} mode="popLayout">
            {filtered.length === 0 ? (
              <motion.p
                key="none"
                {...FADE}
                className="w-full py-16 text-center text-[color:var(--color-fg-muted)]"
              >
                No projects match your filters.{" "}
                <button
                  type="button"
                  onClick={clearAll}
                  className="cursor-pointer text-[color:var(--color-primary-700)] underline underline-offset-4"
                >
                  Clear all
                </button>
              </motion.p>
            ) : (
              <motion.ul
                key={view}
                {...FADE}
                className={
                  view === "card"
                    ? "relative grid gap-x-8 gap-y-10 md:grid-cols-2"
                    : "lettering-rows relative space-y-3"
                }
              >
                <AnimatePresence initial={false} mode="popLayout">
                  {filtered.map((p, i) => (
                    <motion.li key={p.slug} layout="position" {...FADE}>
                      {view === "card" ? <ProjectCard project={p} eager={i < 2} /> : <ProjectListItem project={p} />}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </div>
  );
}

/* ---------- Controls ---------- */

/** One word in a row of filters; the chosen ones are underlined. */
function FilterWord({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`cursor-pointer py-1 text-sm font-semibold underline decoration-2 underline-offset-4 transition-colors duration-150 ${
        selected
          ? "text-[color:var(--color-primary-600)] decoration-current"
          : "text-[color:var(--color-fg-muted)] decoration-transparent hover:text-[color:var(--color-fg)]"
      }`}
    >
      {children}
    </button>
  );
}

function PlainSelect({
  label,
  value,
  onChange,
  selected = false,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  selected?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`cursor-pointer appearance-none bg-transparent py-1 pr-5 text-base font-semibold underline decoration-2 underline-offset-4 transition-colors duration-150 ${
          selected
            ? "text-[color:var(--color-primary-600)] decoration-current"
            : "text-[color:var(--color-fg-muted)] decoration-transparent hover:text-[color:var(--color-fg)]"
        }`}
      >
        {children}
      </select>
      <PortfolioIcon name="chevron-down" className="pointer-events-none absolute top-1/2 right-0 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--color-fg-subtle)]" />
    </div>
  );
}

function ViewButton({
  label,
  icon,
  selected,
  onClick,
}: {
  label: string;
  icon: "layout-grid" | "list";
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={selected}
      className={`cursor-pointer border-b-2 p-1.5 transition-colors duration-150 ${
        selected
          ? "border-current text-[color:var(--color-primary-600)]"
          : "border-transparent text-[color:var(--color-fg-subtle)] hover:text-[color:var(--color-fg)]"
      }`}
    >
      <PortfolioIcon name={icon} className="h-5 w-5" />
    </button>
  );
}
