import type { ReactNode } from "react";

/**
 * Two labels in one spot that fade into each other. The box keeps the width of
 * the wider one, so a button doesn't change size with its text.
 */
export default function SwapLabel({
  swapped,
  first,
  second,
}: {
  swapped: boolean;
  first: ReactNode;
  second: ReactNode;
}) {
  return (
    <span className="grid">
      <Label shown={!swapped}>{first}</Label>
      <Label shown={swapped}>{second}</Label>
    </span>
  );
}

function Label({ shown, children }: { shown: boolean; children: ReactNode }) {
  return (
    <span
      aria-hidden={!shown}
      className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-opacity duration-200 ${
        shown ? "" : "opacity-0"
      }`}
    >
      {children}
    </span>
  );
}
