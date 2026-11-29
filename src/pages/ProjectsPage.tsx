import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { AppRoute, ProjectCategory, ProjectItem } from '../types/portfolio';
import { PROJECTS } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolio';
import { PortfolioVisual } from '../components/DesignArtwork';

interface ProjectsPageProps {
  onNavigate: (route: AppRoute) => void;
  projects?: ProjectItem[];
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Branding',
  'Social Media',
  'Packaging',
  'Poster',
  'UI',
];

export function ProjectsPage({ onNavigate, projects = PROJECTS }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const filtered = filterProjects(projects, activeCategory);

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-32 pb-20 md:px-10 md:pt-40">
      {/* Header */}
      <header className="flex flex-col gap-6 border-b border-[var(--border)] pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Portfolio Archive
          </p>
          <div className="mt-3 flex items-baseline gap-4">
            <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
              Selected Work
            </h1>
            <span
              data-testid="projects-count"
              className="font-mono-code text-xl text-[#D63E1C] dark:text-[#FF785A] tabular-nums md:text-2xl"
            >
              ({String(filtered.length).padStart(2, '0')})
            </span>
          </div>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
          Twelve curated case studies across brand identity, tactile packaging, exhibition posters, and digital interfaces.
        </p>
      </header>

      {/* Filter Bar with sliding coral underline */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[var(--border)] pb-4"
      >
        {CATEGORIES.map((category) => {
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
                  layoutId="project-filter-underline"
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#FF5A36]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Asymmetric Project Grid with FLIP layout animation */}
      <motion.div
        layout
        className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const pairIndex = Math.floor(idx / 2);
            const isFirstInPair = idx % 2 === 0;
            const isOddRemainder = filtered.length % 2 === 1 && idx === filtered.length - 1;
            const colSpan = isOddRemainder
              ? 'md:col-span-12'
              : pairIndex % 2 === 0
                ? isFirstInPair
                  ? 'md:col-span-7'
                  : 'md:col-span-5'
                : isFirstInPair
                  ? 'md:col-span-5'
                  : 'md:col-span-7';
            const aspect = isOddRemainder ? 'aspect-[16/9]' : 'aspect-[4/3]';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                data-cursor="view"
                className={`group ${colSpan}`}
              >
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'project-detail', slug: project.slug })}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none"
                >
                  <div className={`relative w-full overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface)] ${aspect}`}>
                    <PortfolioVisual
                      image={project.image}
                      variant={project.artworkVariant}
                      alt={`${project.title} — ${project.category}`}
                      accentColor={project.accentColor}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />

                    {/* Subtle slide-up scrim on hover */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 opacity-0 translate-y-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-0">
                      <span className="max-w-sm text-xs leading-relaxed text-[#F2F0EC]">
                        {project.summary}
                      </span>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF5A36] text-[#111111]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-mono-code text-xs text-[var(--muted)] mr-3">
                        {project.number}
                      </span>
                      <h2 className="inline font-display text-2xl font-semibold tracking-tight group-hover:text-[#FF5A36] transition-colors">
                        {project.title}
                      </h2>
                    </div>
                    <span className="font-mono-code text-xs text-[var(--muted)] whitespace-nowrap">
                      {project.category} · {project.year}
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
