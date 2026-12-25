import type { Metadata } from "next";
import Image from "next/image";
import Section from "../components/section";
import Timeline from "../components/timeline";
import CourseworkGrid from "../components/coursework-grid";
import AwardsGrid from "../components/awards-grid";
import ResumeViewer from "../components/resume-viewer";
import { PaintedHeading } from "../components/painted";
import { site } from "@/content/site";
import { experiences } from "@/content/experiences";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} — education, experience, coursework, and awards.`,
  openGraph: {
    title: "About",
    description: `About ${site.name} — education, experience, coursework, and awards.`,
    url: "/about",
  },
};

export default function AboutPage() {
  const { education } = site;

  return (
    <>
      <Section title="Who Am I?" titleAs="h1">
        {/* The photo stands beside the text on wide screens and follows the bio on phones */}
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_17.5rem] lg:grid-rows-[auto_auto_1fr]">
          <div className="max-w-2xl space-y-5">
            {site.bio.map((paragraph, i) => (
              <p
                key={i}
                className="text-lg leading-relaxed text-[color:var(--color-fg-muted)]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <figure className="relative mx-auto aspect-[4/5] w-full max-w-[17.5rem] overflow-hidden lg:col-start-2 lg:row-span-3 lg:row-start-1">
            <Image
              src="/images/assets/headshot.jpg"
              alt={`${site.name} headshot`}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="17.5rem"
              className="object-cover object-center"
            />
          </figure>

          <section aria-labelledby="education-title" className="max-w-2xl">
            <h2
              id="education-title"
              className="font-display text-2xl font-bold text-[color:var(--color-fg)]"
            >
              <PaintedHeading text="Education" />
            </h2>
            <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="text-lg font-semibold text-[color:var(--color-fg)]">
                {education.degree}, {education.school}
              </span>
              <span className="font-mono text-xs text-[color:var(--color-fg-subtle)]">
                {education.period}
              </span>
            </p>
            <ul className="mt-2 space-y-1 text-[color:var(--color-fg-muted)]">
              {education.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </section>

          <ResumeViewer />
        </div>
      </Section>

      <Section id="experience" title="Working Experience" tight>
        <Timeline items={experiences} />
      </Section>

      <Section id="coursework" title="Coursework" tight>
        <CourseworkGrid />
      </Section>

      <Section id="awards" title="Awards & Honors" tight>
        <AwardsGrid />
      </Section>
    </>
  );
}
