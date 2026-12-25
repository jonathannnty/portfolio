/** Every symbol in public/portfolio-kit/icons.svg. */
export type PortfolioIconName =
  | "arrow-down"
  | "arrow-left"
  | "arrow-right"
  | "arrow-up"
  | "arrow-up-right"
  | "award"
  | "book-open"
  | "briefcase"
  | "calendar"
  | "check"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "chevron-up"
  | "circle-check"
  | "clock"
  | "code"
  | "copy"
  | "download"
  | "external-link"
  | "file-text"
  | "github"
  | "graduation-cap"
  | "home"
  | "layout-grid"
  | "leaf"
  | "link"
  | "link-2"
  | "linkedin"
  | "list"
  | "mail"
  | "map-pin"
  | "menu"
  | "message-circle"
  | "monitor"
  | "moon"
  | "notebook-pen"
  | "rss"
  | "search"
  | "send"
  | "spotify"
  | "strava"
  | "sun"
  | "tag"
  | "triangle-alert"
  | "x";

type Props = {
  name: PortfolioIconName;
  /** Pixels. A Tailwind size in `className` (e.g. `h-4 w-4`) wins over it. */
  size?: number;
  className?: string;
};

/**
 * Hand-drawn interface icon that takes the color of the text around it.
 * Always decorative: when the icon is all a link or button shows, put an
 * `aria-label` on that link or button.
 *
 * The GitHub, LinkedIn, Spotify and Strava marks are credited in
 * public/portfolio-kit/credits/social-icons.txt, linked from the footer.
 */
export function PortfolioIcon({ name, size = 20, className = "" }: Props) {
  return (
    <svg
      width={size}
      height={size}
      className={`flex-none ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <use href={`/portfolio-kit/icons.svg#${name}`} />
    </svg>
  );
}
