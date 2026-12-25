import type { Metadata } from "next";
import { PortfolioIcon } from "../components/portfolio-icon";
import Section from "../components/section";
import ContactForm from "../components/contact-form";
import CalendlyLink from "../components/calendly-link";
import { PaintedHeading } from "../components/painted";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}.`,
  openGraph: {
    title: "Contact",
    description: `Get in touch with ${site.name}.`,
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <Section title="Let's Talk" titleAs="h1">
      {/* min-w-0: a text field's own width must not widen the column past a
          narrow screen when the visitor's text is large */}
      <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,1.2fr)]">
        <aside className="min-w-0">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold text-[color:var(--color-fg)]">
              <PaintedHeading text="Other ways to reach me" />
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3 text-[color:var(--color-fg-muted)]">
                <PortfolioIcon name="mail" className="h-4 w-4 text-[color:var(--color-primary-600)]" />
                <a
                  href={site.socials.email.href}
                  className="min-w-0 [overflow-wrap:anywhere] hover:text-[color:var(--color-primary-700)]"
                >
                  {site.socials.email.handle}
                </a>
              </li>
              <li className="flex items-center gap-3 text-[color:var(--color-fg-muted)]">
                <PortfolioIcon name="github" className="h-4 w-4 text-[color:var(--color-primary-600)]" />
                <a
                  href={site.socials.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 [overflow-wrap:anywhere] hover:text-[color:var(--color-primary-700)]"
                >
                  {site.socials.github.handle}
                </a>
              </li>
              <li className="flex items-center gap-3 text-[color:var(--color-fg-muted)]">
                <PortfolioIcon name="linkedin" className="h-4 w-4 text-[color:var(--color-primary-600)]" />
                <a
                  href={site.socials.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 [overflow-wrap:anywhere] hover:text-[color:var(--color-primary-700)]"
                >
                  {site.socials.linkedin.handle}
                </a>
              </li>
              <li className="flex items-center gap-3 text-[color:var(--color-fg-muted)]">
                <PortfolioIcon name="strava" className="h-4 w-4 text-[color:var(--color-primary-600)]" />
                <a
                  href={site.socials.strava.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 [overflow-wrap:anywhere] hover:text-[color:var(--color-primary-700)]"
                >
                  {site.socials.strava.handle}
                </a>
              </li>
              <li className="flex items-center gap-3 text-[color:var(--color-fg-muted)]">
                <PortfolioIcon name="spotify" className="h-4 w-4 text-[color:var(--color-primary-600)]" />
                <a
                  href={site.socials.spotify.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 [overflow-wrap:anywhere] hover:text-[color:var(--color-primary-700)]"
                >
                  {site.socials.spotify.handle}
                </a>
              </li>
              <li className="flex items-center gap-3 text-[color:var(--color-fg-muted)]">
                <PortfolioIcon name="map-pin" className="h-4 w-4 text-[color:var(--color-primary-600)]" />
                <span>{site.location}</span>
              </li>
              <CalendlyLink />
            </ul>
          </div>
        </aside>

        <div className="card min-w-0 p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
