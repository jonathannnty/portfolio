import Image from "next/image";
import type { CSSProperties } from "react";

/** How a drawing sways: CSS translate, rotate and scale values with their pace. */
type Sway = CSSProperties & {
  "--move"?: string;
  "--move-time"?: string;
  "--tilt"?: string;
  "--tilt-time"?: string;
  "--grow"?: string;
  "--grow-time"?: string;
};

/**
 * A hand-drawn picture from public/images/assets (the Notes & Writing page has the only ones).
 * CSS alone moves it (.sway in globals.css), so it is there from the first paint
 * and stands still for visitors who ask for less motion.
 */
export default function Drawing({
  name,
  alt,
  width,
  height,
  sway,
  className = "",
  eager = false,
}: {
  name: string;
  alt: string;
  width: number;
  height: number;
  sway: Sway;
  className?: string;
  /** For drawings on the first screen of a page. */
  eager?: boolean;
}) {
  return (
    <Image
      src={`/images/assets/${name}.svg`}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      className={`sway select-none ${className}`}
      style={sway}
    />
  );
}
