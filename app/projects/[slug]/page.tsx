import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortfolioIcon } from "@/app/components/portfolio-icon";
import CopyLinkButton from "@/app/components/copy-link-button";
import Keywords from "@/app/components/keywords";
import { PaintedHeading, ProjectTitle } from "@/app/components/painted";
import { PhoneCarousel } from "@/app/components/phone-carousel";
import { CodeBlock } from "@/app/components/code-block";
import ProjectHeroTop from "@/app/components/project-hero-top";
import { projects, type Project } from "@/content/projects";
import { toSlugId, type Heading } from "@/lib/toc";
import { ProjectTOCDesktop, ProjectTOCMobile } from "@/app/components/project-toc";

type Params = { slug: string };

/**
 * What tints a project's header: its picture, blurred and faint, under a moving
 * grain. Drawn twice: once behind the header, and once more in the strip that
 * stays behind the nav bar (`again`).
 */
function HeroTint({ project, again = false }: { project: Project; again?: boolean }) {
  return (
    <>
      {/* A little larger than its box, so the blur doesn't fade out at the edges.
          A picture with words in it is blurred until they can't be read. */}
      <div
        className={`absolute opacity-25 ${
          project.heroLettering ? "-inset-20 blur-2xl" : "-inset-4 blur-sm"
        }`}
      >
        {project.heroImage ? (
          <Image
            src={project.heroImage}
            alt=""
            fill
            className="object-cover object-top"
            sizes="100vw"
            preload={!again}
            loading={again ? "eager" : undefined}
          />
        ) : (
          <div className="project-hero-placeholder absolute inset-0" />
        )}
      </div>
      {/* Larger than its box too: the grain shifts about, and would show its edge */}
      <svg
        className="project-hero-grain absolute -top-[6%] -left-[6%] h-[112%] w-[112%]"
        aria-hidden="true"
      >
        {!again && (
          <filter id="hero-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="4"
              stitchTiles="stitch"
            />
          </filter>
        )}
        <rect width="100%" height="100%" filter="url(#hero-noise)" opacity="0.12" />
      </svg>
    </>
  );
}

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      url: `/projects/${slug}`,
      ...(project.heroImage
        ? {
            images: [
              {
                url: project.heroImage,
                alt: project.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const headings: Heading[] = [
    ...(project.sections ?? []).map((sec) => ({
      label: sec.heading,
      id: toSlugId(sec.heading),
    })),
    ...(project.images?.length ? [{ label: "Gallery", id: "gallery" }] : []),
  ];
  const hasTOC = headings.length >= 2;

  return (
    <div className="relative">
      {/* Hero background — from the top of the window, behind the nav, through the header */}
      <div
        aria-hidden="true"
        className="project-hero-bg pointer-events-none absolute inset-x-0 -top-(--nav-h) h-[32rem] overflow-hidden"
      >
        <HeroTint project={project} />
      </div>
      <ProjectHeroTop>
        <HeroTint project={project} again />
      </ProjectHeroTop>

      <article className="container-page relative pt-20 pb-24 md:pt-28">
      <div className="flex items-center justify-between">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--color-fg-muted)] hover:text-[color:var(--color-primary-700)]"
        >
          <PortfolioIcon name="arrow-left" className="h-4 w-4" />
          All projects
        </Link>
        <CopyLinkButton />
      </div>

      <header className="mt-8 max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-balance text-[color:var(--color-fg)] sm:text-5xl">
          <ProjectTitle project={project} size="page" />
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[color:var(--color-fg-muted)]">
          {project.tagline}
        </p>
        <p className="mt-4 text-sm text-[color:var(--color-fg-muted)]">{project.period}</p>
        <Keywords words={project.stack} className="mt-2" />

        {project.links && project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                {l.href.startsWith("https://github.com/") && (
                  <PortfolioIcon name="github" className="h-4 w-4" />
                )}
                {l.label}
                <PortfolioIcon name="external-link" className="h-4 w-4" />
              </a>
            ))}
          </div>
        )}
      </header>

      <div className={`mt-12${hasTOC ? " xl:grid xl:grid-cols-[minmax(0,1fr)_192px] xl:gap-x-12" : ""}`}>
        <div>
          {hasTOC && <ProjectTOCMobile headings={headings} />}
          {project.sections && project.sections.length > 0 ? (
            <div className="max-w-3xl">
              {project.sections.map((sec, si) => (
                <section key={si} className={si > 0 ? "mt-16" : ""}>
                  <div className="flex items-center gap-3 mb-8">
                    <span
                      className="h-7 w-[3px] flex-shrink-0 bg-[color:var(--color-accent)]"
                      aria-hidden="true"
                    />
                    <h2
                      id={toSlugId(sec.heading)}
                      tabIndex={-1}
                      className="font-display text-2xl font-bold text-balance text-[color:var(--color-fg)]"
                    >
                      {/* Only this one is painted; every other section heading stays type */}
                      {sec.heading === "Overview" ? <PaintedHeading text="Overview" /> : sec.heading}
                    </h2>
                  </div>

                  {sec.subsections.map((subsec, ssi) => (
                    <div key={ssi} className={ssi > 0 ? "mt-10" : ""}>
                      {subsec.heading && (
                        <h3 className="mb-3 font-display text-xl font-bold text-[color:var(--color-fg)]">
                          {subsec.heading}
                        </h3>
                      )}
                      <div className="space-y-4">
                        {subsec.content.map((block, bIdx) => {
                          if (block.type === "paragraph") {
                            return (
                              <p
                                key={bIdx}
                                className="text-base leading-7 text-[color:var(--color-fg)]"
                              >
                                {block.text}
                              </p>
                            );
                          }
                          if (block.type === "pullQuote") {
                            return (
                              <blockquote
                                key={bIdx}
                                className="my-6 brushed-l pl-6 py-1"
                              >
                                <p className="font-display text-xl leading-relaxed text-[color:var(--color-fg)]">
                                  {block.text}
                                </p>
                              </blockquote>
                            );
                          }
                          if (block.type === "list") {
                            return (
                              <ul key={bIdx} className="ml-1 space-y-3">
                                {block.items.map((item, iIdx) => (
                                  <li
                                    key={iIdx}
                                    className="flex gap-3 text-base leading-7 text-[color:var(--color-fg)]"
                                  >
                                    <span
                                      className="mt-[0.6rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[color:var(--color-accent)]"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            );
                          }
                          if (block.type === "image") {
                            return (
                              <div key={bIdx} className="brushed my-6 bg-[color:var(--color-primary-50)]">
                                <Image
                                  src={block.src}
                                  alt={block.alt}
                                  width={block.width}
                                  height={block.height}
                                  sizes="(min-width: 768px) 48rem, 100vw"
                                  className="h-auto w-full"
                                />
                              </div>
                            );
                          }
                          if (block.type === "imageCarousel") {
                            return <PhoneCarousel key={bIdx} images={block.images} variant={block.variant} />;
                          }
                          if (block.type === "codeBlock") {
                            return (
                              <div key={bIdx} className="my-6 bg-neutral-800">
                                <p className="px-5 py-2.5 font-mono text-xs text-neutral-400">{block.language}</p>
                                <CodeBlock code={block.code} language={block.language} />
                              </div>
                            );
                          }
                          return null;
                        })}
                      </div>
                    </div>
                  ))}
                </section>
              ))}
            </div>
          ) : (
            <div className="max-w-3xl space-y-5">
              {project.body.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base leading-7 text-[color:var(--color-fg)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {project.images && project.images.length > 0 && (
            <div className="mt-14 max-w-4xl">
              <h2
                id="gallery"
                tabIndex={-1}
                className="mb-5 font-display text-2xl font-bold text-[color:var(--color-fg)]"
              >
                <PaintedHeading text="Gallery" />
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.images.map((src, i) => (
                  <div key={i} className="brushed aspect-video bg-[color:var(--color-primary-50)]">
                    <Image
                      src={src}
                      alt={`${project.title} screenshot ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {hasTOC && (
          <aside className="hidden xl:block sticky top-24 self-start min-h-screen">
            <ProjectTOCDesktop headings={headings} />
          </aside>
        )}
      </div>
      </article>
    </div>
  );
}
