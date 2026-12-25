"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";

export default function ReadingProgress() {
  const { scrollY, scrollYProgress } = useScroll();
  // A page too short to scroll counts as fully read, which would leave the bar full
  const progress = useTransform(() => (scrollY.get() > 0 ? scrollYProgress.get() : 0));
  const scaleX = useSpring(progress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, originX: 0 }}
      className="fixed top-0 left-0 right-0 z-[200] h-[3px] bg-[color:var(--color-primary-500)] pointer-events-none"
      aria-hidden
    />
  );
}
