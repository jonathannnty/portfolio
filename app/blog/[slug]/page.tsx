import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Keywords from "@/app/components/keywords";
import { PortfolioIcon } from "@/app/components/portfolio-icon";
import { posts, getPostBySlug } from "@/content/blog";
import { formatLongDate } from "@/lib/date";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `/blog/${slug}`,
      publishedTime: post.date,
    },
  };
}

function formatDate(iso: string) {
  return formatLongDate(iso);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="container-page pt-20 pb-24 md:pt-28">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--color-fg-muted)] hover:text-[color:var(--color-primary-700)]"
      >
        <PortfolioIcon name="arrow-left" className="h-4 w-4" />
        All posts
      </Link>

      <header className="mt-8 max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-[color:var(--color-fg)] sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[color:var(--color-fg-muted)]">
          {post.excerpt}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[color:var(--color-fg-muted)]">
          <time dateTime={post.date} className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono">
            <PortfolioIcon name="calendar" size={16} />
            {formatDate(post.date)}
          </time>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <PortfolioIcon name="clock" size={16} />
            {post.readingTime}
          </span>
        </div>
        {post.tag && <Keywords words={[post.tag]} className="mt-2" />}
      </header>

      <div className="mt-12 max-w-3xl">{post.body}</div>
    </article>
  );
}
