import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, MoveHorizontal } from 'lucide-react';
import type { AppRoute, ProjectItem } from '../types/portfolio';
import { PROJECTS } from '../data/portfolioData';
import { clampBeforeAfter, getNextProject } from '../utils/portfolio';
import { DesignArtwork, PortfolioVisual } from '../components/DesignArtwork';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
  projects?: ProjectItem[];
}

export function ProjectDetailPage({
  slug,
  onNavigate,
  projects = PROJECTS,
}: ProjectDetailPageProps) {
  const list = projects.length > 0 ? projects : PROJECTS;
  const project = list.find((p) => p.slug === slug) ?? list[0];
  const nextProject = getNextProject(list, project.slug) ?? list[0];

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [sliderPercent, setSliderPercent] = useState(52);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Clipboard fallback ignored cleanly in headless mode
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <article className="pt-28 pb-20 md:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'projects' })}
          className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[#FF5A36] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Selected Work
        </button>

        {/* Title & Summary */}
        <header className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[#D63E1C] dark:text-[#FF785A]">
              Case Study {project.number} · {project.category}
            </p>
            <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
              {project.title}
            </h1>
          </div>
          <p className="lg:col-span-4 text-base leading-relaxed text-[var(--muted)]">
            {project.summary}
          </p>
        </header>

        {/* Meta Row */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-[var(--border)] py-6 md:grid-cols-4">
          <div>
            <dt className="font-mono-code text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
              Client
            </dt>
            <dd className="mt-2 text-sm font-medium">{project.client}</dd>
          </div>
          <div>
            <dt className="font-mono-code text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
              Year
            </dt>
            <dd className="mt-2 font-mono-code text-sm tabular-nums">{project.year}</dd>
          </div>
          <div>
            <dt className="font-mono-code text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
              Role
            </dt>
            <dd className="mt-2 text-sm font-medium">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono-code text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
              Tools
            </dt>
            <dd className="mt-2 font-mono-code text-sm">{project.tools.join(' · ')}</dd>
          </div>
        </dl>
      </div>

      {/* Full-width Hero Visual with Parallax */}
      <div ref={heroRef} className="mt-12 mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-[var(--surface)]">
          <motion.div style={{ scale: heroScale }} className="h-full w-full">
            <PortfolioVisual
              image={project.image}
              variant={project.artworkVariant}
              alt={project.title}
              accentColor={project.accentColor}
              priority
              className="h-full w-full"
            />
          </motion.div>
        </div>
      </div>

      {/* Overview: Challenge / Idea / Outcome */}
      <section className="mx-auto mt-20 max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="border-t border-[var(--border)] pt-6">
            <h2 className="font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              01 · The Challenge
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text)]">
              {project.challenge}
            </p>
          </div>
          <div className="border-t border-[var(--border)] pt-6">
            <h2 className="font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              02 · The Creative Idea
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text)]">
              {project.idea}
            </p>
          </div>
          <div className="border-t border-[var(--border)] pt-6">
            <h2 className="font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              03 · Outcome
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text)]">
              {project.outcome}
            </p>
            <p className="mt-4 font-mono-code text-xs text-[#D63E1C] dark:text-[#FF785A]">
              Impact: {project.metrics}
            </p>
          </div>
        </div>
      </section>

      {/* 2-Column Visual Exploration */}
      <section className="mx-auto mt-20 max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[var(--surface)]">
            <DesignArtwork
              variant={project.artworkVariant}
              title={`${project.title} geometric grid study`}
              accentColor={project.accentColor}
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[var(--surface)]">
            <DesignArtwork
              variant="brand-manual"
              title={`${project.title} system guidelines`}
              accentColor={project.accentColor}
            />
          </div>
        </div>
      </section>

      {/* Color Palette & Typography Showcase */}
      <section className="mx-auto mt-20 max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 rounded-[24px] bg-[var(--surface)] p-8 md:grid-cols-12 md:p-12">
          <div className="md:col-span-6">
            <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Color System (Click swatch to copy)
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {project.palette.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  className="group text-left cursor-pointer"
                >
                  <div
                    className="h-20 w-full rounded-xl border border-black/10 transition-transform duration-200 group-hover:scale-[1.02]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="font-mono-code text-xs font-medium">{swatch.hex}</span>
                    {copiedHex === swatch.hex && (
                      <span className="inline-flex items-center gap-1 font-mono-code text-[11px] text-[#D63E1C]">
                        <Check className="h-3 w-3" /> Copied
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium mt-0.5">{swatch.name}</p>
                  <p className="text-[11px] text-[var(--muted)]">{swatch.role}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col justify-between border-t border-[var(--border)] pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                Typography Pairing
              </p>
              <p className="mt-5 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                Aa Bb Cc
              </p>
              <p className="mt-4 font-mono-code text-xs uppercase tracking-widest text-[var(--muted)]">
                {project.typography.displayFont} + {project.typography.bodyFont}
              </p>
            </div>
            <p className="mt-8 border-t border-[var(--border)] pt-4 font-editorial italic text-xl">
              {project.typography.specimenLine}
            </p>
          </div>
        </div>
      </section>

      {/* Before / After Slider */}
      {project.hasBeforeAfter && (
        <section className="mx-auto mt-20 max-w-[1440px] px-5 md:px-10">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                Brand Transformation
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">
                Before &amp; After Comparison
              </h2>
            </div>
            <span className="font-mono-code text-xs text-[var(--muted)] tabular-nums">
              Split: {sliderPercent}%
            </span>
          </div>

          <div
            data-cursor="drag"
            className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] select-none"
          >
            {/* After Layer (Right / Full) */}
            <div className="absolute inset-0">
              <PortfolioVisual
                image={project.image}
                variant={project.artworkVariant}
                alt={project.afterLabel ?? 'After redesign'}
                className="h-full w-full"
              />
              <span className="absolute right-5 bottom-5 rounded-full bg-[#111111]/85 px-3.5 py-1.5 font-mono-code text-xs text-[#F7F5F2]">
                {project.afterLabel ?? 'After'}
              </span>
            </div>

            {/* Before Layer (Left Clipped) */}
            <div
              className="absolute inset-0 overflow-hidden bg-[#DDD6CC]"
              style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
            >
              <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-[#3D3730]">
                <span className="font-mono-code text-xs uppercase tracking-[0.2em]">
                  Legacy Identity
                </span>
                <p className="mt-4 max-w-md font-display text-2xl font-medium opacity-75 md:text-4xl">
                  {project.beforeLabel}
                </p>
                <p className="mt-3 max-w-md text-sm opacity-70">
                  Generic kraft labels, inconsistent type hierarchy, and unstandardized SKUs.
                </p>
              </div>
              <span className="absolute left-5 bottom-5 rounded-full bg-white/90 px-3.5 py-1.5 font-mono-code text-xs text-[#111111]">
                {project.beforeLabel ?? 'Before'}
              </span>
            </div>

            {/* Divider Handle */}
            <div
              aria-hidden="true"
              style={{ left: `${sliderPercent}%` }}
              className="pointer-events-none absolute top-0 bottom-0 w-0.5 -translate-x-1/2 bg-[#FF5A36]"
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF5A36] text-[#111111] shadow-lg">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>

            <input
              type="range"
              min={5}
              max={95}
              value={sliderPercent}
              onChange={(e) => setSliderPercent(clampBeforeAfter(Number(e.target.value)))}
              aria-label="Before and after comparison slider"
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        </section>
      )}

      {/* Next Project Preview */}
      <section className="mx-auto mt-24 max-w-[1440px] border-t border-[var(--border)] px-5 pt-16 md:px-10">
        <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
          Next Project
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'project-detail', slug: nextProject.slug })}
          className="group mt-4 flex w-full items-center justify-between gap-6 text-left cursor-pointer"
        >
          <span className="font-display text-4xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-[#FF5A36] sm:text-5xl md:text-7xl">
            {nextProject.title}
          </span>
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#FF5A36] group-hover:bg-[#FF5A36] group-hover:text-[#111111]">
            <ArrowRight className="h-6 w-6" />
          </span>
        </button>
      </section>
    </article>
  );
}
