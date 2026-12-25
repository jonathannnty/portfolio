"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef } from "react";
import { preload } from "react-dom";
import { site } from "@/content/site";
import Lettering from "./lettering";
type SceneStyle = CSSProperties & Record<`--${string}`, string>;

type MeadowLink = {
  id: "mailbox" | "envelope" | "github" | "linkedin" | "field-journal";
  href: string;
  /**
   * What assistive technology reads; nothing is written under the picture. The
   * same word as the nav bar's or the footer's link to the same place.
   */
  name: string;
  /** Leaves the site: opens in a new tab */
  external?: true;
  /** File stem under /images/meadow/clear and /grass */
  stem: string;
  /** Canvas size of its pictures */
  width: number;
  height: number;
  /**
   * The box the painted object fills on that canvas: left, top, right, bottom.
   * Measured with every layer showing, so the mailbox's raised flag is inside it.
   */
  paint: [number, number, number, number];
  /** How wide the canvas is drawn at its widest, on phones and from 640px up */
  sizes: string;
  /** Stem of the picture that fades in between the object and its grass */
  flag?: string;
};

/**
 * Painted things in the meadow that open a page, in reading order, which is also
 * the Tab order. To add one, list it here and give it a place under "Things in
 * the grass" in globals.css.
 *
 * Each is two pictures on one canvas: the object, and the blades of grass in
 * front of its foot, which part when it is hovered or focused.
 *
 * The canvases have wide transparent margins. `paint` is where the object sits
 * on its canvas (measured from the art), so that the link can be as large as the
 * object and no larger.
 */
const heroObjects: MeadowLink[] = [
  {
    id: "mailbox",
    href: "/contact",
    name: "Contact",
    stem: "mailbox",
    width: 1024,
    height: 1024,
    paint: [186, 70, 837, 963],
    sizes: "(max-width: 639px) 8.3rem, 13rem",
    flag: "mailbox-new",
  },
  {
    id: "envelope",
    href: site.socials.email.href,
    name: "Email",
    stem: "envelope",
    width: 1523,
    height: 1015,
    paint: [63, 63, 1460, 952],
    sizes: "(max-width: 639px) 4.8rem, 7.1rem",
  },
  {
    id: "github",
    href: site.socials.github.href,
    name: "GitHub",
    external: true,
    stem: "github",
    width: 1284,
    height: 1125,
    paint: [52, 53, 1231, 1072],
    sizes: "(max-width: 639px) 4.3rem, 6.1rem",
  },
  {
    id: "linkedin",
    href: site.socials.linkedin.href,
    name: "LinkedIn",
    external: true,
    stem: "linkedin",
    width: 1065,
    height: 1088,
    paint: [45, 45, 1020, 1043],
    // A little more than it is drawn: at its exact width a 1x screen got a soft copy
    sizes: "(max-width: 639px) 3.9rem, 6.1rem",
  },
  {
    id: "field-journal",
    href: "/blog",
    name: "Blog",
    stem: "field-journal",
    width: 1024,
    height: 1024,
    paint: [65, 203, 960, 821],
    sizes: "(max-width: 639px) 6.2rem, 9.2rem",
  },
];

const fallingLeaves: Array<{ id: string; style: SceneStyle }> = [
  {
    id: "near-canopy",
    style: {
      "--leaf-top": "8%",
      "--leaf-left": "45%",
      "--leaf-scale": "0.32",
      "--leaf-drift": "-12rem",
      "--leaf-drop": "30rem",
      "--leaf-spin": "320deg",
      "--leaf-duration": "9.5s",
      "--leaf-delay": "-1.5s",
    },
  },
  {
    id: "high-branch",
    style: {
      "--leaf-top": "13%",
      "--leaf-left": "60%",
      "--leaf-scale": "0.24",
      "--leaf-drift": "-17rem",
      "--leaf-drop": "34rem",
      "--leaf-spin": "-280deg",
      "--leaf-duration": "11s",
      "--leaf-delay": "-5s",
    },
  },
  {
    id: "outer-edge",
    style: {
      "--leaf-top": "24%",
      "--leaf-left": "72%",
      "--leaf-scale": "0.28",
      "--leaf-drift": "-21rem",
      "--leaf-drop": "29rem",
      "--leaf-spin": "360deg",
      "--leaf-duration": "10.5s",
      "--leaf-delay": "-7s",
    },
  },
  {
    id: "low-branch",
    style: {
      "--leaf-top": "29%",
      "--leaf-left": "50%",
      "--leaf-scale": "0.21",
      "--leaf-drift": "-15rem",
      "--leaf-drop": "27rem",
      "--leaf-spin": "-420deg",
      "--leaf-duration": "12s",
      "--leaf-delay": "-3.2s",
    },
  },
  {
    id: "small-gust",
    style: {
      "--leaf-top": "18%",
      "--leaf-left": "38%",
      "--leaf-scale": "0.18",
      "--leaf-drift": "-10rem",
      "--leaf-drop": "24rem",
      "--leaf-spin": "260deg",
      "--leaf-duration": "8.5s",
      "--leaf-delay": "-6.5s",
    },
  },
];

const leafSources = [
  { src: "/images/hero/leaf-1.webp", width: 256, height: 108 },
  { src: "/images/hero/leaf-2.webp", width: 256, height: 252 },
  { src: "/images/hero/leaf-3.webp", width: 231, height: 256 },
] as const;

const clouds: Array<{ id: string; src: string; width: number; height: number; style: SceneStyle }> = [
  {
    id: "puff",
    src: "/images/hero/cloud-1.webp",
    width: 800,
    height: 425,
    style: {
      "--cloud-top": "11%",
      "--cloud-width": "clamp(7rem, 13vw, 12rem)",
      "--cloud-duration": "95s",
      "--cloud-delay": "-20s",
      // Parked beside the greeting, wherever that ends
      "--cloud-rest": "calc(8vw + var(--hello-w) + 0.75rem)",
      "--cloud-lift-phone": "4rem",
      "--cloud-rest-phone": "4vw",
    },
  },
  {
    id: "wisp",
    src: "/images/hero/cloud-2.webp",
    width: 800,
    height: 151,
    style: {
      "--cloud-top": "53%",
      "--cloud-width": "clamp(9rem, 18vw, 16rem)",
      "--cloud-duration": "130s",
      "--cloud-delay": "-75s",
      "--cloud-rest": "27vw",
      // Parked under the greeting, which is half as tall as it is wide
      "--cloud-rest-top": "calc(var(--hello-y) + var(--hello-w) * 0.5 + 0.5rem)",
      "--cloud-lift-phone": "2.5rem",
      "--cloud-rest-phone": "24vw",
    },
  },
  {
    id: "billow",
    src: "/images/hero/cloud-3.webp",
    width: 800,
    height: 411,
    style: {
      "--cloud-top": "45%",
      "--cloud-width": "clamp(9rem, 16vw, 14rem)",
      "--cloud-duration": "160s",
      "--cloud-delay": "-120s",
      // Parked at the window's left edge, short of the greeting
      "--cloud-rest": "-9vw",
    },
  },
];

function spawnLeaf(container: HTMLElement): void {
  const rand = (min: number, max: number) =>
    Math.random() * (max - min) + min;
  const sign = () => (Math.random() < 0.5 ? -1 : 1);
  const leaf = leafSources[Math.floor(Math.random() * leafSources.length)];

  const img = document.createElement("img");
  img.src = leaf.src;
  img.className = "hero-leaf hero-leaf-spawned";
  img.setAttribute("aria-hidden", "true");
  img.setAttribute("alt", "");
  img.width = leaf.width;
  img.height = leaf.height;

  img.style.setProperty("--leaf-top", `${rand(15, 35).toFixed(1)}%`);
  img.style.setProperty("--leaf-left", `${rand(38, 62).toFixed(1)}%`);
  img.style.setProperty("--leaf-scale", `${rand(0.18, 0.30).toFixed(2)}`);
  img.style.setProperty("--leaf-drift", `${(sign() * rand(8, 18)).toFixed(1)}rem`);
  img.style.setProperty("--leaf-drop", `${rand(20, 32).toFixed(1)}rem`);
  img.style.setProperty("--leaf-spin", `${(sign() * rand(180, 360)).toFixed(0)}deg`);
  img.style.setProperty("--leaf-duration", `${rand(8, 12).toFixed(1)}s`);
  img.style.setProperty("--leaf-delay", "0s");

  container.appendChild(img);
  img.addEventListener("animationend", () => img.remove(), { once: true });
}

/**
 * Hero - the first thing visitors see on the home page.
 */
export default function Hero() {
  // CSS backgrounds, so the browser would only find them after the stylesheet
  preload("/portfolio-kit/terrain/sky.webp", { as: "image", fetchPriority: "high" });
  preload("/images/hero/ground.webp", { as: "image", fetchPriority: "high" });

  const treeStageRef = useRef<HTMLDivElement>(null);
  const leafFieldRef = useRef<HTMLDivElement>(null);
  const shakingRef = useRef(false);

  useEffect(() => {
    const stage = treeStageRef.current;
    const leafField = leafFieldRef.current;
    if (!stage || !leafField) return;

    function handleShake() {
      if (shakingRef.current || !stage || !leafField) return;
      // With reduced motion the CSS animations are off, so `animationend`
      // would never fire to clear the flag or remove the spawned leaves.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      shakingRef.current = true;

      // Animate the tree image
      const treeImg = stage.querySelector<HTMLElement>(".hero-tree");
      if (treeImg) {
        treeImg.classList.add("hero-tree-shaking");
        treeImg.addEventListener(
          "animationend",
          () => {
            treeImg.classList.remove("hero-tree-shaking");
            shakingRef.current = false;
          },
          { once: true }
        );
      } else {
        shakingRef.current = false;
      }

      // Spawn 3 leaves with a small stagger
      [0, 80, 160].forEach((delay) => {
        setTimeout(() => spawnLeaf(leafField), delay);
      });
    }

    stage.addEventListener("click", handleShake);
    stage.addEventListener("touchstart", handleShake, { passive: true });
    return () => {
      stage.removeEventListener("click", handleShake);
      stage.removeEventListener("touchstart", handleShake);
    };
  }, []);

  return (
    <div className="hero-gradient jt-sky relative overflow-hidden">
      <div
        aria-hidden
        className="hero-scene pointer-events-none absolute inset-0"
      >
        {clouds.map((cloud) => (
          <Image
            key={cloud.id}
            className="hero-cloud"
            src={cloud.src}
            alt=""
            width={cloud.width}
            height={cloud.height}
            sizes="16rem"
            style={cloud.style}
          />
        ))}

        <div className="hero-hills" />
        <Image
          className="hero-far-tree hero-far-tree-wide"
          src="/images/hero/far-tree-wide.webp"
          alt=""
          width={374}
          height={320}
          sizes="(max-width: 639px) 7rem, 9rem"
          loading="eager"
        />
        <Image
          className="hero-far-tree hero-far-tree-round"
          src="/images/hero/far-tree-round.webp"
          alt=""
          width={478}
          height={520}
          sizes="(max-width: 639px) 8rem, (max-width: 1279px) 9.5rem, 14rem"
          loading="eager"
        />
        <div className="hero-ground" />

        <div className="hero-pond">
          <Image
            src="/images/hero/pond.webp"
            alt=""
            width={1200}
            height={514}
            sizes="20rem"
          />
          {[1, 2, 3].map((n) => (
            <Image
              key={n}
              className="hero-ripple"
              src={`/images/hero/ripples-${n}.webp`}
              alt=""
              width={1200}
              height={514}
              sizes="20rem"
            />
          ))}
          <div className="hero-butterfly">
            {[1, 2, 3].map((n) => (
              <Image
                key={n}
                src={`/images/hero/butterfly-${n}.webp`}
                alt=""
                width={256}
                height={195}
                sizes="3rem"
              />
            ))}
          </div>
        </div>

        <div className="hero-tree-stage" ref={treeStageRef}>
          <div className="hero-tree">
            <Image
              className="hero-trunk"
              src="/images/hero/trunk-a.webp"
              alt=""
              width={830}
              height={1200}
              sizes="(max-width: 639px) 11rem, (max-width: 1279px) 30vw, 22rem"
              preload
            />
            <Image
              className="hero-canopy"
              src="/images/hero/canopy-a.webp"
              alt=""
              width={1124}
              height={998}
              sizes="(max-width: 639px) 16rem, (max-width: 1279px) 55vw, 38rem"
              preload
            />
          </div>

          <div className="hero-me">
            <Image
              src="/images/hero/me.webp"
              alt=""
              width={800}
              height={624}
              sizes="(max-width: 639px) 11rem, (max-width: 1279px) 30vw, 21rem"
              loading="eager"
            />
            <Image
              className="hero-me-blink"
              src="/images/hero/me-eyelids.webp"
              alt=""
              width={800}
              height={624}
              sizes="(max-width: 639px) 11rem, (max-width: 1279px) 30vw, 21rem"
            />
          </div>

          <div className="hero-leaf-field" ref={leafFieldRef}>
            {fallingLeaves.map((leaf, i) => {
              const source = leafSources[i % leafSources.length];
              return (
                <Image
                  key={leaf.id}
                  className="hero-leaf"
                  src={source.src}
                  alt=""
                  width={source.width}
                  height={source.height}
                  style={leaf.style}
                />
              );
            })}
          </div>
        </div>

        <div className="hero-ground-front" />
        <Image
          className="hero-poppies"
          src="/images/hero/poppies.webp"
          alt=""
          width={326}
          height={400}
          sizes="5rem"
        />
      </div>

      <h1 className="hero-hello">
        <Lettering
          title="Hello, I’m Jonathan"
          stem="hello"
          width={2000}
          height={1000}
          // The same switch points as the CSS, in rem, so they hold at any text size
          sizes="(max-width: 39.99rem) 82vw, (max-width: 47.99rem) 52vw, (max-width: 102.3rem) 43vw, 44rem"
          high
        />
      </h1>

      <ul className="hero-objects">
        {heroObjects.map((object) => {
          const [left, top, right, bottom] = object.paint;
          // The frame is the painted object; the canvas hangs out of it on every side
          const frame: SceneStyle = {
            aspectRatio: `${right - left} / ${bottom - top}`,
            "--cw": String(object.width / (right - left)),
            "--cx": String(left / (right - left)),
            "--cy": String(top / (bottom - top)),
          };
          const picture = (className: string, src: string) => (
            <Image
              className={className}
              src={src}
              alt=""
              width={object.width}
              height={object.height}
              sizes={object.sizes}
              loading="eager"
              draggable={false}
            />
          );
          const content = (
              <span className="hero-object-art" style={frame}>
                {picture("hero-object-clear", `/images/meadow/clear/${object.stem}.webp`)}
                {object.flag && picture("hero-object-flag", `/images/meadow/clear/${object.flag}.webp`)}
                {picture("hero-object-grass", `/images/meadow/grass/${object.stem}.webp`)}
              </span>
          );

          return (
            <li
              key={object.id}
              className={`hero-object hero-object-${object.id}`}
            >
              {object.href.startsWith("/") ? (
                <Link href={object.href} aria-label={object.name}>
                  {content}
                </Link>
              ) : (
                <a
                  href={object.href}
                  aria-label={object.name}
                  {...(object.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
