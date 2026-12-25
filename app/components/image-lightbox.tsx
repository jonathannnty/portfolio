"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { PortfolioIcon } from "./portfolio-icon";

interface Props {
  src: string;
  alt: string;
}

/**
 * Safari still lets a wheel or a swipe over the open photo scroll the page behind it:
 * it ignores overscroll-behavior where there is nothing to scroll (.lightbox::backdrop
 * in globals.css). So while a photo is open, those two are stopped by hand.
 */
function holdPage(event: WheelEvent | TouchEvent) {
  // Ctrl + wheel and two fingers zoom: left alone
  if (event.ctrlKey || ("touches" in event && event.touches.length > 1)) return;
  event.preventDefault();
}
function releasePage() {
  document.removeEventListener("wheel", holdPage);
  document.removeEventListener("touchmove", holdPage);
}

/**
 * A photo tile that opens the full-size photo over the page. The browser's own
 * <dialog> handles Escape, keeps the focus inside and hands it back on closing;
 * .lightbox in globals.css fades it in and out.
 */
export default function ImageLightbox({ src, alt }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  const open = () => {
    dialog.current?.showModal();
    document.addEventListener("wheel", holdPage, { passive: false });
    document.addEventListener("touchmove", holdPage, { passive: false });
  };
  // Also when the page is left with the photo open: no close event comes then
  useEffect(() => releasePage, []);

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`Expand photo: ${alt}`}
        className="group/photo relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-[color:var(--color-surface-muted)]"
      >
        <Image
          src={src}
          alt=""
          fill
          className="object-cover transition-transform duration-200 motion-safe:group-hover/photo:scale-105"
          sizes="(min-width: 72rem) 26rem, (min-width: 40rem) 45vw, 90vw"
        />
      </button>

      <dialog
        ref={dialog}
        aria-label={alt}
        className="lightbox"
        onClose={releasePage}
        // A click beside the photo closes it: only the dialog itself is there
        onClick={(event) => event.target === event.currentTarget && close()}
        // There is nothing to scroll in here, so these keys would move the page behind it
        onKeyDown={(event) => {
          const scrolls = ["PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown"];
          const space = event.key === " " && !(event.target instanceof HTMLButtonElement);
          if (scrolls.includes(event.key) || space) event.preventDefault();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="block max-h-[85vh] max-w-[90vw]" />
        <button
          type="button"
          onClick={close}
          aria-label="Close photo"
          className="absolute top-0 right-0 flex h-11 w-11 cursor-pointer items-center justify-center bg-[color:var(--color-bg)] text-[color:var(--color-fg)] transition-colors hover:text-[color:var(--color-primary-600)]"
        >
          <PortfolioIcon name="x" className="h-5 w-5" />
        </button>
      </dialog>
    </>
  );
}
