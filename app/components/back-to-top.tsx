"use client";

import { prefersReducedMotion } from "@/lib/anim";
import { PortfolioIcon } from "./portfolio-icon";

export default function BackToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="inline-flex flex-none items-center gap-1.5 text-sm text-[color:var(--color-fg-muted)] transition-colors hover:text-[color:var(--color-primary-700)]"
    >
      <PortfolioIcon name="arrow-up" className="h-3.5 w-3.5" />
      Back to top
    </button>
  );
}
