import Link from "next/link";
import { site } from "@/content/site";
import { getCurrentUTCYear } from "@/lib/date";
import { FOOTER_NAME } from "@/lib/lettering";
import BackToTopButton from "./back-to-top";
import Lettering from "./lettering";
import { PortfolioIcon } from "./portfolio-icon";

export default function SiteFooter() {
  // The name in type, with its amber full stop: what the painted name falls back to
  const name = (
    <>
      {site.name}
      <span className="text-[color:var(--color-primary-600)]">.</span>
    </>
  );
  const width = FOOTER_NAME.display / 16;

  return (
    <footer className="mt-24 bg-[color:var(--color-surface-muted)]">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="shrink-0">
          <p className="font-display text-2xl font-bold text-[color:var(--color-fg)]">
            {/* Painted, with the capybara, as long as the picture still says the name */}
            {`${site.name}.` === FOOTER_NAME.title ? (
              <Lettering
                title={FOOTER_NAME.title}
                stem={FOOTER_NAME.paper}
                soilStem={FOOTER_NAME.soil}
                width={FOOTER_NAME.width}
                height={FOOTER_NAME.height}
                inset={FOOTER_NAME.inset}
                fit={width}
                sizes={`${width}rem`}
                lazy
                words={name}
              />
            ) : (
              name
            )}
          </p>
          <p className="mt-1 text-sm text-[color:var(--color-fg-muted)]">
            {site.location}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-sm text-[color:var(--color-fg-muted)]">
          <Link
            href="/about"
            className="transition-colors duration-150 hover:text-[color:var(--color-primary-700)]"
          >
            About
          </Link>
          <Link
            href="/projects"
            className="transition-colors duration-150 hover:text-[color:var(--color-primary-700)]"
          >
            Projects
          </Link>
          <Link
            href="/blog"
            className="transition-colors duration-150 hover:text-[color:var(--color-primary-700)]"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="transition-colors duration-150 hover:text-[color:var(--color-primary-700)]"
          >
            Contact
          </Link>
          {/* One group, so a narrow window never leaves GitHub with the page links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={site.socials.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[color:var(--color-primary-700)]"
          >
            <PortfolioIcon name="github" size={16} />
            GitHub
          </a>
          <a
            href={site.socials.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[color:var(--color-primary-700)]"
          >
            <PortfolioIcon name="linkedin" size={16} />
            LinkedIn
          </a>
          <a
            href={site.socials.email.href}
            className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[color:var(--color-primary-700)]"
          >
            <PortfolioIcon name="mail" size={16} />
            Email
          </a>
          </div>
        </div>
      </div>
      <div className="container-page flex flex-col items-start gap-3 pb-8 text-xs text-[color:var(--color-fg-subtle)] sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p>
          © {getCurrentUTCYear()} {site.name}. Built with Next.js, Tailwind, and anime.js. Brand icons from{" "}
          <a
            href="/portfolio-kit/credits/social-icons.txt"
            className="text-[color:var(--color-fg-muted)] underline underline-offset-2 transition-colors duration-150 hover:text-[color:var(--color-primary-700)]"
          >
            Font Awesome Free
          </a>
          .
        </p>
        <BackToTopButton />
      </div>
    </footer>
  );
}
