"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PortfolioHome } from "./portfolio-home";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return links.map(({ name, path }) => {
    const here = pathname === path;
    // A project page keeps Projects marked
    const inside = path !== "/" && pathname.startsWith(`${path}/`);
    return (
      <li key={path}>
        <Link
          href={path}
          data-name={name}
          aria-current={here ? "page" : inside ? "true" : undefined}
          onClick={onNavigate}
          className="nav-link"
        >
          {name}
        </Link>
      </li>
    );
  });
}

/** The hand-drawn lines of the "menu" and "x" icons in public/portfolio-kit/icons.svg. */
function MenuIcon({ lines, className }: { lines: string[]; className: string }) {
  return (
    <svg
      width={26}
      height={26}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`flex-none [grid-area:1/1] transition-[opacity,rotate] duration-200 ${className}`}
    >
      {lines.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export default function MainMenuBar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // The page the phone menu was opened on, so that going anywhere else closes it
  const [openOn, setOpenOn] = useState<string | null>(null);
  // Forgotten once that page is left, or coming back to it would open the menu again
  if (openOn !== null && openOn !== pathname) setOpenOn(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  // Tells the CSS when the page has moved under the bar, and when that is soil
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const nav = navRef.current;
      if (!nav) return;
      const soil = document.querySelector(".jt-soil");
      const tree = document.querySelector(".hero-tree-stage");
      nav.toggleAttribute("data-scrolled", window.scrollY > 8);
      // While the tree is under the bar, the sky strip stops short of it (globals.css)…
      nav.toggleAttribute("data-by-tree", !!tree && tree.getBoundingClientRect().bottom > 48);
      // …and once the meadow is there too, it ends between the things that stand in
      // it. Whatever begins under the links is covered whole; the strip then fades
      // out before the next thing, so nothing passes under the bar half hidden.
      // A link that begins too soon after the last one for a soft end (46px) is
      // covered with it; beside the character a short, firm end will do.
      const meadow = document.querySelector(".hero-ground");
      const byMeadow = !!meadow && meadow.getBoundingClientRect().top < nav.offsetHeight + 24;
      nav.toggleAttribute("data-by-meadow", byMeadow);
      const links = nav.querySelector("ul")?.getBoundingClientRect();
      if (byMeadow && links?.width) {
        const things = [...document.querySelectorAll(".hero-object a, .hero-me")]
          .map((thing) => ({
            box: thing.getBoundingClientRect(),
            reach: thing.matches(".hero-me") ? 8 : 46,
          }))
          .sort((a, b) => a.box.left - b.box.left);
        let end = links.right;
        let next = window.innerWidth;
        for (const { box, reach } of things) {
          if (box.left < end + reach) end = Math.max(end, box.right);
          else {
            next = box.left;
            break;
          }
        }
        end += 6;
        nav.style.setProperty("--meadow-strip-end", `${end}px`);
        nav.style.setProperty(
          "--meadow-strip-fade",
          `${Math.min(80, Math.max(16, next - 6 - end))}px`,
        );
      }
      // The soil block starts with turf, grass for the first 40% of it: the earth
      // takes over as the last blades go into the strip's soft lower edge
      const turf = soil ? parseFloat(getComputedStyle(soil).paddingTop) || 0 : 0;
      nav.toggleAttribute(
        "data-on-soil",
        !!soil && soil.getBoundingClientRect().top < nav.offsetHeight + 16 - turf * 0.4,
      );
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenOn(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      toggleRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="site-nav"
      onBlur={(event) => {
        // Tabbing on past the last link would leave the open menu lying over what has focus
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="container-page flex h-(--nav-h) items-center justify-between md:justify-start md:gap-10 lg:gap-12">
        <PortfolioHome onNavigate={close} />

        <ul className="hidden items-center gap-6 text-lg md:flex lg:gap-9">
          <NavLinks pathname={pathname} />
        </ul>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2.5 grid h-11 w-11 cursor-pointer place-items-center md:hidden noscript:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {/* Drawn here, not taken from the icon sheet: the only way into the phone
              menu shouldn't wait for, or depend on, a second file */}
          <MenuIcon
            lines={["M3.11 5.49 Q12.28 5.1 20.9 5.4", "M3.33 12.1 Q10.91 12.31 20.58 11.85", "M3.13 18.72 Q12.4 18.36 20.94 18.58"]}
            className={open ? "rotate-45 opacity-0" : ""}
          />
          <MenuIcon
            lines={["M5.07 5.16 Q11.62 11.94 18.85 18.94", "M18.98 4.93 Q12.51 11.19 5.09 19.03"]}
            className={open ? "" : "-rotate-45 opacity-0"}
          />
        </button>
      </div>

      <div id="site-menu" className="site-menu fold md:hidden" data-open={open}>
        <div>
          <ul className="container-page flex flex-col items-start gap-3 text-2xl [&_a]:py-1">
            <NavLinks pathname={pathname} onNavigate={close} />
          </ul>
        </div>
      </div>
    </nav>
  );
}
