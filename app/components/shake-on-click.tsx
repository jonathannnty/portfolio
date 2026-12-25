"use client";

import { useRef, type ReactNode } from "react";
import { animate } from "animejs";
import { prefersReducedMotion } from "@/lib/anim";

/** Shakes its content when clicked: "there's nothing to open here yet". */
export default function ShakeOnClick({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shaking = useRef(false);

  const shake = () => {
    if (shaking.current || !ref.current || prefersReducedMotion()) return;
    shaking.current = true;
    animate(ref.current, {
      translateX: [0, -7, 7, -5, 5, -3, 3, 0],
      duration: 460,
      ease: "linear",
      onComplete: () => {
        shaking.current = false;
      },
    });
  };

  return (
    <div ref={ref} onClick={shake} className={`cursor-not-allowed select-none ${className}`}>
      {children}
    </div>
  );
}
