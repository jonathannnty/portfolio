"use client";

import { useState } from "react";
import { PaintedHeading } from "./painted";
import { PortfolioIcon } from "./portfolio-icon";

const SRC = "/resume.pdf";

const ACTION =
  "inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[color:var(--color-primary-700)] underline underline-offset-4 hover:decoration-2";

/**
 * The resume: open it in a new tab, download it, or unfold it right here.
 *
 * Drop your resume PDF into /public/resume.pdf. Phones only get the first two,
 * because their browsers can't scroll a PDF inside a page.
 */
export default function ResumeViewer() {
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false); // no PDF is loaded before that

  return (
    <section id="resume" aria-labelledby="resume-title">
      {/* By the middle, not the baseline: the painted title has none */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <h2
          id="resume-title"
          className="font-display text-2xl font-bold text-[color:var(--color-fg)]"
        >
          <PaintedHeading text="Resume" />
        </h2>
        {/* One group: on a narrow screen the actions go under the title together */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={SRC} target="_blank" rel="noopener noreferrer" className={ACTION}>
            Open
            <PortfolioIcon name="external-link" className="h-3.5 w-3.5" />
          </a>
          <a href={SRC} download className={ACTION}>
            Download
            <PortfolioIcon name="download" className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => {
              setEverOpened(true);
              setOpen((o) => !o);
            }}
            aria-expanded={open}
            aria-controls="resume-pdf"
            className={`${ACTION} max-md:hidden noscript:hidden`}
          >
            View here
            <PortfolioIcon
              name="chevron-down"
              className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      <div id="resume-pdf" className="fold" data-open={open}>
        <div>
          {everOpened && (
            <iframe
              src={`${SRC}#toolbar=0&navpanes=0`}
              title="Resume PDF"
              className="mt-5 h-[75vh] w-full border border-[color:var(--color-border)]"
            />
          )}
        </div>
      </div>
    </section>
  );
}
