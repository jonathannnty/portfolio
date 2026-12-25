"use client";

import { useEffect, useState } from "react";
import { PortfolioIcon } from "./portfolio-icon";
import { prefersReducedMotion } from "@/lib/anim";
import type { Heading } from "@/lib/toc";

/** The section being read: the last heading above a line a little below the nav bar. */
function useActiveId(headings: Heading[]): string {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");
  const idsKey = headings.map((h) => h.id).join(",");

  useEffect(() => {
    const targets = idsKey
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el) => el !== null);
    let frame = 0;

    const update = () => {
      frame = 0;
      const { innerHeight, scrollY } = window;
      const atEnd =
        scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      // Where the page ends, its last headings are in view but can't get up to the line
      const line = atEnd ? innerHeight : 200;
      const passed = targets.filter((el) => el.getBoundingClientRect().top <= line);
      const linked = passed.find(
        (el) => `#${el.id}` === window.location.hash && el.getBoundingClientRect().top >= 0,
      );
      const active = (atEnd && linked) || passed.at(-1) || targets[0];
      if (active) setActiveId(active.id);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [idsKey]);

  return activeId;
}

/** Links to the headings. The jump glides, and globals.css stops it below the nav bar. */
function HeadingLinks({ headings }: { headings: Heading[] }) {
  const activeId = useActiveId(headings);

  return (
    <ul className="flex flex-col gap-0.5">
      {headings.map((h) => {
        const active = h.id === activeId;
        return (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={active ? "true" : undefined}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                // Through the router's own history: it ignores entries it didn't make,
                // and Back would then change the address but keep the wrong page.
                // Only when the address changes, as a plain link would: no pile of
                // entries for Back to wade through.
                if (window.location.hash !== `#${h.id}`) {
                  window.history.pushState(null, "", `#${h.id}`);
                }
                const heading = document.getElementById(h.id);
                heading?.focus({ preventScroll: true });
                heading?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
              }}
              className={`block border-l-2 py-0.5 pl-3 text-sm leading-relaxed text-balance transition-colors duration-150 ${
                active
                  ? "border-[color:var(--color-primary-500)] text-[color:var(--color-primary-600)]"
                  : "border-transparent text-[color:var(--color-fg-muted)] hover:border-[color:var(--color-border-strong)] hover:text-[color:var(--color-fg)]"
              }`}
            >
              {h.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectTOCDesktop({ headings }: { headings: Heading[] }) {
  return (
    <nav aria-label="On this page">
      <p className="mb-3 text-sm font-bold text-[color:var(--color-fg)]">On this page</p>
      <HeadingLinks headings={headings} />
    </nav>
  );
}

export function ProjectTOCMobile({ headings }: { headings: Heading[] }) {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="On this page" className="mb-10 xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="on-this-page"
        className="flex cursor-pointer items-center gap-2 py-2 font-bold text-[color:var(--color-primary-700)]"
      >
        On this page
        <PortfolioIcon
          name="chevron-down"
          className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {/* Stays open after a choice: closing it would move the page under the jump */}
      <div id="on-this-page" className="fold" data-open={open}>
        <div>
          <div className="pt-2">
            <HeadingLinks headings={headings} />
          </div>
        </div>
      </div>
    </nav>
  );
}
