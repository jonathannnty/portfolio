"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { PortfolioIcon } from "./portfolio-icon";
import { prefersReducedMotion } from "@/lib/anim";

interface PhoneCarouselProps {
  images: { src: string; alt: string }[];
  variant?: "phone" | "wide";
}

/** The pictures' real sizes, so the page keeps their place while they load. */
const PICTURE = {
  phone: { width: 472, height: 938, sizes: "208px" },
  wide: { width: 1280, height: 800, sizes: "(min-width: 48rem) 48rem, 100vw" },
};

/**
 * Screenshots in a strip that scrolls sideways and stops at each picture. Swiping,
 * the arrow keys and a visit without JavaScript all work without any code here;
 * the arrows and dots only scroll the strip, and a mouse can drag it like a finger.
 */
export function PhoneCarousel({ images, variant = "phone" }: PhoneCarouselProps) {
  const [current, setCurrent] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const travelling = useRef(false); // on the way to a picture that was clicked
  const settle = useRef<number | undefined>(undefined);
  const drag = useRef<{ x: number; left: number; from: number } | null>(null);
  const wide = variant === "wide";

  useEffect(() => () => window.clearTimeout(settle.current), []);

  const goTo = (i: number) => {
    const el = strip.current;
    if (!el) return;
    const next = (i + images.length) % images.length;
    travelling.current = true;
    setCurrent(next); // the dots answer the click, not the end of the scroll
    el.scrollTo({
      left: next * el.clientWidth,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const readPosition = () => {
    const el = strip.current;
    if (el) setCurrent(Math.round(el.scrollLeft / el.clientWidth));
  };

  // The strip has come to rest
  const rest = () => {
    travelling.current = false;
    // Stopping at each picture is switched off during a drag: back on, now that it rests on one
    if (!drag.current && strip.current) strip.current.style.scrollSnapType = "";
    readPosition();
  };

  const onScroll = () => {
    if (!travelling.current) readPosition();
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(rest, 150);
  };

  // A finger scrolls the strip by itself. A mouse doesn't, so the strip follows it
  // by hand, and on release goes on to the next picture after 50px, else back.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    // Ctrl + click opens the menu on a Mac, and the release never reaches the page
    if (event.pointerType !== "mouse" || event.button !== 0 || event.ctrlKey) return;
    const el = event.currentTarget;
    drag.current = { x: event.clientX, left: el.scrollLeft, from: current };
    el.setPointerCapture(event.pointerId);
    el.style.scrollSnapType = "none"; // or it would pull against the hand
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>, moved: number) => {
    const started = drag.current;
    if (!started) return;
    drag.current = null;
    const el = event.currentTarget;
    const at = el.scrollLeft / el.clientWidth;
    const next =
      Math.abs(moved) > 50 ? (moved < 0 ? Math.ceil(at - 0.02) : Math.floor(at + 0.02)) : started.from;
    goTo(Math.min(images.length - 1, Math.max(0, next)));
    // No scroll event follows when it is already there, so the rest is arranged here as well
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(rest, 150);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    // No button held any more: the release went elsewhere (a menu, another window)
    if (!(event.buttons & 1)) {
      endDrag(event, 0);
      return;
    }
    event.currentTarget.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
  };

  const arrow = (step: 1 | -1) => (
    <button
      type="button"
      onClick={() => goTo(current + step)}
      aria-label={step < 0 ? "Previous screen" : "Next screen"}
      className="flex h-10 w-10 flex-none cursor-pointer items-center justify-center text-[color:var(--color-fg-muted)] transition-colors hover:text-[color:var(--color-fg)] noscript:hidden"
    >
      <PortfolioIcon name={step < 0 ? "chevron-left" : "chevron-right"} className="h-5 w-5" />
    </button>
  );

  return (
    <section aria-roledescription="carousel" aria-label="Screenshots" className="my-6">
      {/* A phone is narrow enough for the arrows to stand beside it. A wide
          screenshot fills the column, so its arrows go under it with the dots:
          on the picture they would cover its words. */}
      <div className={wide ? "" : "flex items-center justify-center gap-3"}>
        {!wide && arrow(-1)}
        <div
          ref={strip}
          onScroll={onScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => endDrag(event, drag.current ? event.clientX - drag.current.x : 0)}
          onPointerCancel={(event) => endDrag(event, 0)}
          tabIndex={0}
          role="group"
          aria-label="Screens"
          className={`flex cursor-grab snap-x snap-mandatory overflow-x-auto overscroll-x-contain select-none [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden ${
            wide ? "w-full" : "w-52"
          }`}
        >
          {images.map((image, i) => (
            <div
              key={image.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${images.length}`}
              className="w-full flex-none snap-center"
            >
              <Image
                src={image.src}
                alt={image.alt}
                {...PICTURE[variant]}
                draggable={false}
                className="h-auto w-full"
              />
            </div>
          ))}
        </div>
        {!wide && arrow(1)}
      </div>

      <div className="mt-3 flex items-center justify-center gap-3 noscript:hidden">
        {wide && arrow(-1)}
        <div className="flex">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to screen ${i + 1}`}
              aria-current={i === current ? "true" : undefined}
              className="group/dot flex h-6 w-6 cursor-pointer items-center justify-center"
            >
              {/* Filled for the picture on show, an outline for the others */}
              <span className="h-2.5 w-2.5 rounded-full border-2 border-[color:var(--color-primary-500)] transition-colors duration-200 group-aria-[current]/dot:bg-[color:var(--color-primary-500)]" />
            </button>
          ))}
        </div>
        <span role="status" className="font-mono text-xs text-[color:var(--color-fg-muted)]">
          {current + 1} / {images.length}
        </span>
        {wide && arrow(1)}
      </div>
    </section>
  );
}
