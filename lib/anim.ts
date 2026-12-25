/** Whether the visitor asked their system for less motion. Check it before any scripted movement. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
