"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Keeps a project header's tint behind the nav bar while the header scrolls under
 * it: a second copy of the tint (the children), seen through a strip stuck to the
 * top of the window.
 *
 * The real tint thins out towards the header's lower edge (the mask on
 * .project-hero-bg in globals.css: full to 35%, gone at 90%). This copy thins with
 * it, so no band shows where the two meet. Once it has gone, the nav bar's own
 * paper strip takes over (html[data-on-tint] in globals.css).
 */
export default function ProjectHeroTop({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const tint = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = box.current;
      const strip = header?.firstElementChild;
      if (!header || !strip || !tint.current) return;
      const { top, height } = header.getBoundingClientRect();
      // Where the strip's soft lower edge lies in the header, as a share of its height
      const at = (strip.getBoundingClientRect().height * 0.85 - top) / height;
      const strength = Math.min(1, Math.max(0, (0.9 - at) / (0.9 - 0.35)));
      tint.current.style.opacity = String(strength);
      // It moves with the page, so it lies exactly over the tint behind it. Never
      // down: a bounce past the top of the page would bare the paper above it.
      tint.current.style.translate = `0 ${Math.min(0, top)}px`;
      root.toggleAttribute("data-on-tint", strength > 0);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.removeAttribute("data-on-tint");
    };
  }, []);

  return (
    <div
      ref={box}
      aria-hidden="true"
      className="project-hero-top pointer-events-none absolute inset-x-0 -top-(--nav-h) z-10 h-[32rem]"
    >
      <div>
        <div ref={tint} className="absolute inset-x-0 top-0 h-[32rem]">
          {children}
        </div>
      </div>
    </div>
  );
}
