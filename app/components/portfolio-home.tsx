import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

/** The capybara mark in the navbar. The link carries the name, so the image has no alt text. */
export function PortfolioHome({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      onClick={onNavigate}
      className="inline-flex h-12 w-12 flex-none"
    >
      <Image
        src="/portfolio-kit/brand/capybara-192.png"
        alt=""
        width={48}
        height={48}
        sizes="48px"
        loading="eager"
      />
    </Link>
  );
}
