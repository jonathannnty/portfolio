import type { Metadata } from "next";
import Section from "../components/section";
import BlogCard from "../components/blog-card";
import BlogIllustration from "../components/illustrations/blog-illustration";
import ActivityStrip from "../components/activity/activity-strip";
import { posts } from "@/content/blog";
import { getGitHubData } from "@/lib/activity/github";

export const metadata: Metadata = {
  title: "Blog",
  description: "Occasional writing on things I'm building, reading, or thinking about.",
  openGraph: {
    title: "Blog",
    description: "Occasional writing on things I'm building, reading, or thinking about.",
    url: "/blog",
  },
};

/** Built ahead and renewed every hour, for the GitHub activity. */
export const revalidate = 3600;

export default async function BlogIndexPage() {
  const github = await getGitHubData();
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Section title="Notes & Writing" illustration={<BlogIllustration />} titleAs="h1">
      {/* Below the title until there is room beside it. On tablets it stands left,
          pulled back by the bubble's own margin so its edge meets the text's. */}
      <div className="mb-10 flex justify-center sm:-ml-1.5 sm:justify-start lg:hidden">
        <BlogIllustration />
      </div>

      <ActivityStrip github={github} />

      {sorted.length > 0 ? (
        <>
          <h2 className="sr-only">Posts</h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {sorted.map((p) => (
              <li key={p.slug} className="reveal">
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="text-lg text-[color:var(--color-fg-muted)]">No posts yet.</p>
      )}
    </Section>
  );
}
