"use client";

import { useState } from "react";
import { PortfolioIcon } from "./portfolio-icon";
import type { Experience } from "@/content/experiences";
import ImageLightbox from "./image-lightbox";
import Keywords from "./keywords";

/**
 * The list of roles on the About page, newest first.
 *
 * - A closed role shows its title, organization, dates and location, and no more.
 * - Clicking it opens its summary, highlights, tools, photos and link
 *   (.fold in globals.css). Without JavaScript every role is open.
 * - The first role is open on arrival, which shows what the chevron does, and
 *   opening another one leaves it open: nothing moves under the pointer.
 */
export default function Timeline({ items }: { items: Experience[] }) {
  const [openIds, setOpenIds] = useState(() => items.slice(0, 1).map((item) => item.id));

  const toggle = (id: string) =>
    setOpenIds((current) =>
      current.includes(id) ? current.filter((other) => other !== id) : [...current, id],
    );

  return (
    <ol className="space-y-3">
      {items.map((item) => (
        <Role
          key={item.id}
          item={item}
          isOpen={openIds.includes(item.id)}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </ol>
  );
}

function Role({
  item,
  isOpen,
  onToggle,
}: {
  item: Experience;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <li>
      <div className="card px-6 py-5">
        {/* The button is only the role's name, but its ::after covers this whole
            block, so all of it can be clicked */}
        <div className="relative">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 sm:flex-nowrap">
            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold text-[color:var(--color-fg)]">
                <button
                  type="button"
                  onClick={onToggle}
                  aria-expanded={isOpen}
                  aria-controls={`exp-${item.id}`}
                  className="cursor-pointer text-left after:absolute after:inset-0 after:outline-[color:var(--color-primary-500)] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-8"
                >
                  {item.role}
                </button>
              </h3>
              <p className="text-sm text-[color:var(--color-primary-700)]">{item.company}</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-[color:var(--color-fg-subtle)] sm:flex-none">
              <span className="font-mono">{item.period}</span>
              <PortfolioIcon
                name="chevron-down"
                // No clicks of its own: once turned it lies above the button's
                // overlay and would swallow the click that should close the role
                className={`pointer-events-none h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
              />
            </div>
          </div>

          {item.location && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-[color:var(--color-fg-subtle)]">
              <PortfolioIcon name="map-pin" className="h-3.5 w-3.5" />
              {item.location}
            </p>
          )}
        </div>

        <div id={`exp-${item.id}`} className="fold" data-open={isOpen}>
          <div>
            <Details item={item} />
          </div>
        </div>
      </div>
    </li>
  );
}

function Details({ item }: { item: Experience }) {
  // The link's last word and its icon stay on one line, so the icon never
  // wraps onto a line of its own
  const linkWords = item.link?.label.split(" ") ?? [];
  const lastWord = linkWords.pop();

  return (
    <div className="mt-5 border-t border-[color:var(--color-border)] pt-4">
      <p className="text-sm leading-relaxed text-[color:var(--color-fg-muted)]">{item.summary}</p>
      <ul className="mt-4 space-y-2 text-sm text-[color:var(--color-fg)]">
        {item.highlights.map((highlight, i) => (
          <li key={i} className="flex gap-2">
            <span
              aria-hidden
              className="mt-1.5 inline-block h-1.5 w-1.5 flex-none rounded-full bg-[color:var(--color-primary-500)]"
            />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      {item.stack && item.stack.length > 0 && <Keywords words={item.stack} className="mt-4" />}

      {item.images && item.images.length > 0 && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {item.images.map((src, i) => (
            <ImageLightbox
              key={src}
              src={src}
              alt={`${item.role} at ${item.company} — photo ${i + 1}`}
            />
          ))}
        </div>
      )}

      {item.link && (
        <a
          href={item.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-xs font-medium text-[color:var(--color-primary-700)] hover:underline"
        >
          {linkWords.length > 0 && `${linkWords.join(" ")} `}
          <span className="whitespace-nowrap">
            {lastWord}
            <PortfolioIcon name="external-link" className="ml-1 inline h-3 w-3" />
          </span>
        </a>
      )}
    </div>
  );
}
