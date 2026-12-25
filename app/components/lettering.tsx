"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useState } from "react";

type LetteringProps = {
  /** The words the picture shows. They become the heading's text. */
  title: string;
  /** File under /images/meadow/lettering, without ".webp". May be in a folder: "projects/cookie-jar". */
  stem: string;
  /**
   * The same words painted in cream, for where the surface is soil. Both
   * pictures are in the page and globals.css shows the one that fits
   * (.lettering-on-paper and .lettering-on-soil).
   */
  soilStem?: string;
  /** The picture's size in px */
  width: number;
  height: number;
  sizes: string;
  /**
   * Empty margin on the picture's left, in px of the picture. The picture is
   * pulled back by it, so the letters start where the text under them starts.
   */
  inset?: number;
  /**
   * Draw the picture this wide at most, in rem, and never wider than its place;
   * its height follows. Without it the heading's own rule sizes the picture
   * (the section titles and the greeting).
   */
  fit?: number;
  /**
   * With `fit`: also never wider than this share of the window, in vw. For
   * titles that must stay smaller than the section titles, which follow the
   * window on phones.
   */
  fitVw?: number;
  /** The first thing read on the page: fetched ahead of the other pictures */
  high?: boolean;
  /** Far down the page: fetched when it comes near */
  lazy?: boolean;
  /** The words as they should look when they stand in for the picture, if not just the title */
  words?: ReactNode;
  /** One more class for the picture */
  className?: string;
};

/**
 * A title drawn as painted lettering, for use inside a heading.
 *
 * The picture is for the eye and has no alt. The same words follow it as text:
 * that is what the heading is called, and what a search engine reads. The words
 * stay out of sight (.lettering-words in globals.css) while the picture can be
 * read. They take its place in high-contrast mode, for cream letters on paper,
 * and when the picture fails to load, which is what the error handler is for.
 *
 * Which titles have a picture is listed in lib/lettering.ts.
 */
export default function Lettering({
  title,
  stem,
  soilStem,
  width,
  height,
  sizes,
  inset = 0,
  fit,
  fitVw,
  high = false,
  lazy = false,
  words,
  className,
}: LetteringProps) {
  const [failed, setFailed] = useState(false);
  const [soilFailed, setSoilFailed] = useState(false);

  // The margin as a share of the height (titles sized by height) and of the
  // width (titles sized by width): globals.css multiplies it by the drawn size
  const style = {
    "--inset": inset / height,
    "--inset-w": inset / width,
    ...(fit ? { "--lettering-w": fitVw ? `min(${fit}rem, ${fitVw}vw)` : `${fit}rem` } : {}),
  } as CSSProperties;

  const classes = `lettering${fit ? " lettering-fit" : ""}${className ? ` ${className}` : ""}`;
  const picture = {
    width,
    height,
    sizes,
    // A title mustn't appear after the text under it, so only titles far down wait
    loading: lazy ? "lazy" : "eager",
    fetchPriority: high ? "high" : undefined,
    style,
  } as const;

  return (
    <>
      <Image
        {...picture}
        alt=""
        className={soilStem ? `${classes} lettering-on-paper` : classes}
        src={`/images/meadow/lettering/${stem}.webp`}
        // With two pictures, one failing sends both away: the words then stand
        // in on every page, where either picture would otherwise show beside them
        data-failed={failed || soilFailed ? "" : undefined}
        onError={() => setFailed(true)}
      />
      {soilStem && (
        <Image
          {...picture}
          alt=""
          className={`${classes} lettering-on-soil`}
          src={`/images/meadow/lettering/${soilStem}.webp`}
          data-failed={failed || soilFailed ? "" : undefined}
          onError={() => setSoilFailed(true)}
        />
      )}
      <span className="lettering-words">{words ?? title}</span>
    </>
  );
}
