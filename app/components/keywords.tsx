import { Fragment } from "react";

/**
 * What a project, role or post is about, as one plain line of words. The typewriter
 * font and lighter brown set it apart from the description above it.
 */
export default function Keywords({
  words,
  className = "",
}: {
  words: readonly string[];
  className?: string;
}) {
  return (
    <p
      className={`font-mono text-xs leading-relaxed text-[color:var(--color-primary-600)] ${className}`}
    >
      <span className="sr-only">Keywords: </span>
      {/* Lines break between keywords, and inside one only when it is wider
          than the whole line (large text on a narrow phone) */}
      {words.map((word, i) => (
        <Fragment key={word}>
          {i > 0 && ", "}
          <span className="inline-block max-w-full">{word}</span>
        </Fragment>
      ))}
    </p>
  );
}
