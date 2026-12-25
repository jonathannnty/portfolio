import Link from "next/link";
import Keywords from "./keywords";
import { PortfolioIcon } from "./portfolio-icon";
import type { BlogPost } from "@/content/blog";
import { formatBlogDate } from "@/lib/date";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col p-6">
      <h3 className="font-display text-xl font-bold text-[color:var(--color-fg)]">{post.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[color:var(--color-fg-muted)]">
        {post.excerpt}
      </p>
      {post.tag && <Keywords words={[post.tag]} className="mt-4" />}

      <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-6 text-sm">
        <span className="inline-flex items-center gap-1 font-medium text-[color:var(--color-primary-700)]">
          Read post
          <PortfolioIcon
            name="arrow-up-right"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
        <span className="font-mono text-xs text-[color:var(--color-fg-subtle)]">
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>, {post.readingTime}
        </span>
      </div>
    </Link>
  );
}
