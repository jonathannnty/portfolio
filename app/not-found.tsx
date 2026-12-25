import type { Metadata } from "next";
import Link from "next/link";
import Section from "./components/section";

const DESCRIPTION = "There's nothing at this address.";

export const metadata: Metadata = {
  title: "Page not found",
  description: DESCRIPTION,
  openGraph: {
    title: "Page not found",
    description: DESCRIPTION,
    url: "/",
  },
};

/** Also shown for a project or blog post that doesn't exist. */
export default function NotFound() {
  return (
    <Section title="Page Not Found" titleAs="h1">
      <p className="text-lg text-[color:var(--color-fg-muted)]">
        {DESCRIPTION} You could go back to the{" "}
        <Link href="/" className="text-[color:var(--color-primary-700)] underline underline-offset-4">
          home page
        </Link>{" "}
        or have a look at{" "}
        <Link
          href="/projects"
          className="text-[color:var(--color-primary-700)] underline underline-offset-4"
        >
          my projects
        </Link>
        .
      </p>
    </Section>
  );
}
