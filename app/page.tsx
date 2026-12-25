import type { Metadata } from "next";
import Link from "next/link";
import Hero from "./components/hero";
import Section from "./components/section";
import ProjectCard from "./components/project-card";
import BlogCard from "./components/blog-card";
import { PortfolioIcon } from "./components/portfolio-icon";
import { projects } from "@/content/projects";
import { posts } from "@/content/blog";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.name,
  description: site.tagline,
  openGraph: {
    title: site.name,
    description: site.tagline,
    url: "/",
  },
};

export default function Home() {
  const newest = [...projects]
    .sort((a, b) => b.sortKey.localeCompare(a.sortKey))
    .slice(0, 3);

  const recentPosts = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 2);

  return (
    <>
      <Hero />
      <div className="jt-soil jt-turf">
        <Section title="Selected Work">
          <ul className="space-y-6">
            {newest.map((p) => (
              <li key={p.slug} className="reveal">
                <ProjectCard project={p} layout="row" />
              </li>
            ))}
          </ul>
          <Link
            href="/projects"
            className="jt-on-earth mt-10 inline-flex items-center gap-1 text-sm font-semibold"
          >
            See all projects
            <PortfolioIcon name="arrow-right" className="h-4 w-4" />
          </Link>
        </Section>

        <Section title="From the Blog">
          {recentPosts.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2">
              {recentPosts.map((p) => (
                <li key={p.slug} className="reveal">
                  <BlogCard post={p} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="jt-on-earth text-lg">No posts yet.</p>
          )}
          <Link
            href="/blog"
            className="jt-on-earth mt-10 inline-flex items-center gap-1 text-sm font-semibold"
          >
            {recentPosts.length > 0 ? "Read the blog" : "Visit the blog"}
            <PortfolioIcon name="arrow-right" className="h-4 w-4" />
          </Link>
        </Section>
      </div>
    </>
  );
}
