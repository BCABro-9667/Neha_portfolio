import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { AppRoute, BlogCategory, BlogPost } from '../types/portfolio';
import { BLOG_POSTS } from '../data/portfolioData';
import { filterBlogPosts } from '../utils/portfolio';
import { DesignArtwork, PortfolioVisual } from '../components/DesignArtwork';

interface BlogPageProps {
  onNavigate: (route: AppRoute) => void;
  blogPosts?: BlogPost[];
}

const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Design Tips',
  'Process',
  'Inspiration',
  'Tools',
  'Career',
];

export function BlogPage({ onNavigate, blogPosts = BLOG_POSTS }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All');
  const [hoveredPost, setHoveredPost] = useState<BlogPost | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const posts = blogPosts.length > 0 ? blogPosts : BLOG_POSTS;
  const featuredPost = posts.find((p) => p.featured) ?? posts[0];
  const filteredPosts = filterBlogPosts(posts, activeCategory);

  return (
    <div
      onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
      className="mx-auto max-w-[1440px] px-5 pt-32 pb-20 md:px-10 md:pt-40"
    >
      {/* Header */}
      <header className="flex flex-col gap-6 border-b border-[var(--border)] pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Journal
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
            Thoughts &amp; Notes
          </h1>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
          Essays on typography, color restraint, packaging production, and lessons learned building independent visual identities.
        </p>
      </header>

      {/* Featured Post */}
      <section className="mt-12">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'blog-post', slug: featuredPost.slug })}
          data-cursor="view"
          className="group grid w-full grid-cols-1 gap-8 rounded-[24px] bg-[var(--surface)] p-6 text-left lg:grid-cols-12 lg:items-center lg:p-10 cursor-pointer"
        >
          <div className="lg:col-span-6 aspect-[16/10] w-full overflow-hidden rounded-[16px]">
            <PortfolioVisual
              image={featuredPost.image}
              variant={featuredPost.artworkVariant}
              alt={featuredPost.title}
              className="h-full w-full"
              imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
          </div>
          <div className="lg:col-span-6 lg:pl-6">
            <p className="font-mono-code text-xs text-[#D63E1C] dark:text-[#FF785A]">
              Featured Essay · {featuredPost.category} · {featuredPost.readTime}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight group-hover:text-[#FF5A36] transition-colors md:text-5xl">
              {featuredPost.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
              {featuredPost.excerpt}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--text)]">
              Read article <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </button>
      </section>

      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter articles by category"
        className="mt-16 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[var(--border)] pb-4"
      >
        {BLOG_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`relative pb-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? 'text-[var(--text)]' : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {category}
              {isActive && (
                <motion.span
                  layoutId="blog-filter-underline"
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#FF5A36]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Article List */}
      <section className="mt-4">
        {filteredPosts.length === 0 ? (
          <div className="py-16 text-center text-sm text-[var(--muted)]">
            No essays filed under {activeCategory} yet — check back soon or select All.
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
            {filteredPosts.map((post) => (
              <button
                key={post.id}
                type="button"
                onMouseEnter={() => setHoveredPost(post)}
                onMouseLeave={() => setHoveredPost(null)}
                onClick={() => onNavigate({ page: 'blog-post', slug: post.slug })}
                className="group grid w-full grid-cols-1 items-center gap-3 py-7 text-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-2 md:grid-cols-12 cursor-pointer"
              >
                <span className="md:col-span-3 font-mono-code text-xs text-[var(--muted)]">
                  {post.date}
                </span>
                <span className="md:col-span-6 font-display text-2xl font-medium tracking-tight transition-colors group-hover:text-[#FF5A36]">
                  {post.title}
                </span>
                <span className="md:col-span-2 font-mono-code text-xs text-[var(--muted)]">
                  {post.category} · {post.readTime}
                </span>
                <span className="md:col-span-1 flex justify-end">
                  <ArrowUpRight className="h-5 w-5 text-[var(--muted)] transition-all group-hover:rotate-45 group-hover:text-[#FF5A36]" />
                </span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Cursor-following article thumbnail preview */}
      <AnimatePresence>
        {hoveredPost && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            style={{ left: cursorPos.x + 28, top: cursorPos.y - 80 }}
            className="pointer-events-none fixed z-30 hidden lg:block h-40 w-56 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl"
          >
            {hoveredPost.image ? (
              <img src={hoveredPost.image} alt="" className="h-full w-full object-cover" />
            ) : (
              <DesignArtwork variant={hoveredPost.artworkVariant} title={hoveredPost.title} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
