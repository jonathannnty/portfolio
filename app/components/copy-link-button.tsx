"use client";

import { useEffect, useRef, useState } from "react";
import { PortfolioIcon } from "./portfolio-icon";
import SwapLabel from "./swap-label";

export default function CopyLinkButton() {
  const [showResult, setShowResult] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setFailed(false);
    } catch {
      setFailed(true);
    }
    setShowResult(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShowResult(false), 2000);
  };

  const result = failed ? "Copy failed" : "Copied!";

  return (
    <>
      <button type="button" onClick={copy} aria-label="Copy link" className="btn-ghost text-sm">
        <SwapLabel
          swapped={showResult}
          first={
            <>
              <PortfolioIcon name="link" className="h-4 w-4" />
              Copy link
            </>
          }
          second={
            <>
              <PortfolioIcon name={failed ? "x" : "check"} className="h-4 w-4" />
              {result}
            </>
          }
        />
      </button>
      <span role="status" className="sr-only">
        {showResult ? result : ""}
      </span>
    </>
  );
}
