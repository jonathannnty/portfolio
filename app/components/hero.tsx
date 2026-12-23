"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { revealStagger } from "@/lib/anim";

type SceneStyle = CSSProperties & Record<`--${string}`, string>;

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
      "--cloud-top": "1rem",
      "--cloud-width": "clamp(7rem, 13vw, 12rem)",
      "--cloud-duration": "95s",
      "--cloud-delay": "-20s",
      "--cloud-rest": "47vw",
      "--cloud-lift-phone": "5.5rem",
      "--cloud-rest-phone": "4vw",
    },
  },
  {
    id: "wisp",
    src: "/images/hero/cloud-2.webp",
    width: 800,
    height: 151,
    style: {
      "--cloud-top": "4.5rem",
      "--cloud-width": "clamp(9rem, 18vw, 16rem)",
      "--cloud-duration": "130s",
      "--cloud-delay": "-75s",
      "--cloud-rest": "27vw",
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
      "--cloud-top": "0.25rem",
      "--cloud-width": "clamp(9rem, 16vw, 14rem)",
      "--cloud-duration": "160s",
      "--cloud-delay": "-120s",
      "--cloud-rest": "7vw",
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
  const rootRef = useRef<HTMLDivElement>(null);
  const treeStageRef = useRef<HTMLDivElement>(null);
  const leafFieldRef = useRef<HTMLDivElement>(null);
  const shakingRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // Guard against React StrictMode double-invoke: the data attribute persists
    // on the DOM node between the two simulated mount cycles, so the second
    // run sees it and bails out before resetting opacity to 0 again.
    if (root.hasAttribute("data-hero-animated")) return;
    root.setAttribute("data-hero-animated", "");

    revealStagger(root.querySelectorAll(".hero-stagger"), {
      delay: 80,
      duration: 750,
      stagger: 70,
    });
  }, []);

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
    <div ref={rootRef} className="hero-gradient relative overflow-hidden">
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
            />
            <Image
              className="hero-me-blink"
              src="/images/hero/me-blink.webp"
              alt=""
              width={800}
              height={624}
              sizes="(max-width: 639px) 11rem, (max-width: 1279px) 30vw, 21rem"
            />
          </div>

          <Image
            className="hero-poppies"
            src="/images/hero/poppies.webp"
            alt=""
            width={326}
            height={400}
            sizes="6rem"
          />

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
      </div>

      <div className="container-page relative z-10 flex min-h-[72vh] flex-col justify-center pt-16 pb-(--hero-copy-clear) sm:pt-32 sm:pr-[14rem] md:pr-[22rem] lg:pr-[28rem] pointer-events-none">
        <span className="hero-stagger eyebrow opacity-100 motion-safe:opacity-0 [letter-spacing:0]">
          Hello - I&apos;m {site.name.split(" ")[0]}
        </span>

        <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-normal text-[color:var(--color-fg)] sm:text-4xl md:text-5xl lg:text-[4rem]">
          <span className="hero-stagger block opacity-100 motion-safe:opacity-0">
            {site.role}
          </span>
        </h1>

        <p className="hero-stagger mt-7 max-w-2xl text-lg leading-relaxed text-[color:var(--color-fg-muted)] opacity-100 motion-safe:opacity-0">
          {site.tagline}
        </p>

        <div className="hero-stagger pointer-events-auto mt-10 flex flex-wrap items-center gap-4 opacity-100 motion-safe:opacity-0">
          <Link href="/projects" className="btn-primary">
            See my work
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="btn-ghost">
            <Mail className="h-4 w-4" />
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}
