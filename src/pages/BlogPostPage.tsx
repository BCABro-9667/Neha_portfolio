import { useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Check, Link2 } from 'lucide-react';
import type { AppRoute, BlogPost } from '../types/portfolio';
import { BLOG_POSTS, DESIGNER_PROFILE } from '../data/portfolioData';
import { getRelatedPosts } from '../utils/portfolio';
import { PortfolioVisual } from '../components/DesignArtwork';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
  blogPosts?: BlogPost[];
}

export function BlogPostPage({ slug, onNavigate, blogPosts = BLOG_POSTS }: BlogPostPageProps) {
  const list = blogPosts.length > 0 ? blogPosts : BLOG_POSTS;
  const post = list.find((p) => p.slug === slug) ?? list[0];
  const related = getRelatedPosts(list, post.slug, 3);

  const { scrollYProgress } = useScroll();
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Ignore clipboard failures in headless context
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <article className="pt-28 pb-20 md:pt-36">
      {/* Top Coral Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress, originX: 0 }}
        className="fixed top-0 right-0 left-0 z-[60] h-[3px] bg-[#FF5A36]"
      />

      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'blog' })}
          className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[#FF5A36] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Thoughts &amp; Notes
        </button>

        <header className="mx-auto mt-10 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 font-mono-code text-xs text-[var(--muted)]">
            <span className="text-[#D63E1C] dark:text-[#FF785A]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.date}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>By {DESIGNER_PROFILE.name}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-[var(--muted)]">
            {post.excerpt}
          </p>
        </header>

        <div className="mx-auto mt-12 max-w-5xl aspect-[16/9] overflow-hidden rounded-[24px] bg-[var(--surface)]">
          <PortfolioVisual
            image={post.image}
            variant={post.artworkVariant}
            alt={post.title}
            priority
            className="h-full w-full"
          />
        </div>

        {/* 680px Reading Column + Sticky Share Controls */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-2">
            <div className="lg:sticky lg:top-28 flex lg:flex-col gap-3">
              <span className="font-mono-code text-[11px] uppercase tracking-widest text-[var(--muted)] hidden lg:block">
                Share
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3.5 py-2 text-xs font-medium hover:border-[#FF5A36] transition-colors w-fit cursor-pointer"
              >
                {copiedLink ? <Check className="h-3.5 w-3.5 text-[#FF5A36]" /> : <Link2 className="h-3.5 w-3.5" />}
                <span>{copiedLink ? 'Copied' : 'Copy link'}</span>
              </button>
            </div>
          </aside>

          <div className="lg:col-span-8 max-w-[680px] space-y-10">
            <blockquote className="rounded-[20px] bg-[var(--surface)] p-7 font-editorial italic text-2xl leading-snug text-[var(--text)] md:text-3xl">
              &ldquo;{post.pullQuote}&rdquo;
            </blockquote>

            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i} className="text-[17px] leading-[1.7] text-[var(--text)]/90">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>

        {/* Related Posts */}
        <section className="mx-auto mt-24 max-w-5xl border-t border-[var(--border)] pt-14">
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Related Posts
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate({ page: 'blog-post', slug: item.slug })}
                className="group rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-6 text-left transition-colors hover:border-[#FF5A36] cursor-pointer"
              >
                <span className="font-mono-code text-xs text-[var(--muted)]">
                  {item.category} · {item.readTime}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight group-hover:text-[#FF5A36] transition-colors">
                  {item.title}
                </h3>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono-code text-xs text-[var(--text)]">
                  Read <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
