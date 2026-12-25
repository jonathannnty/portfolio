"use client";

import { useState } from "react";
import Script from "next/script";
import { PortfolioIcon } from "./portfolio-icon";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

const BOOKING_URL = "https://calendly.com/j1ty-ucsd/1-1-meeting";

/** Opens Calendly's popup, or its page in a new tab while the popup isn't ready. */
export default function CalendlyLink() {
  const [ready, setReady] = useState(false);

  return (
    <li className="flex items-center gap-3 text-[color:var(--color-fg-muted)]">
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
        onReady={() => setReady(true)}
      />
      {/* With the script, not in the page itself: there it holds up everything below it */}
      {ready && (
        <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
      )}
      <PortfolioIcon name="calendar" className="h-4 w-4 text-[color:var(--color-primary-600)]" />
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
          if (!window.Calendly) return;
          event.preventDefault();
          window.Calendly.initPopupWidget({ url: BOOKING_URL });
        }}
        className="hover:text-[color:var(--color-primary-700)]"
      >
        Schedule time with me
      </a>
    </li>
  );
}
