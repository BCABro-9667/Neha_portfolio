import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import type { AppRoute, ProjectItem } from '../types/portfolio';
import {
  DESIGNER_PROFILE,
  PROJECTS,
  SERVICES,
  STATS,
  TESTIMONIALS,
} from '../data/portfolioData';
import { MagneticButton } from '../components/MagneticButton';
import { PortfolioVisual } from '../components/DesignArtwork';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  projects?: ProjectItem[];
}

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const start = index / total;
  const end = Math.min(1, start + 1 / total + 0.08);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

function CountUpStat({
  value,
  suffix,
  display,
  label,
  context,
}: {
  value: number | null;
  suffix?: string;
  display?: string;
  label: string;
  context: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || value === null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(value);
      return;
    }

    let current = 0;
    const steps = 28;
    const stepMs = 28;
    const timer = window.setInterval(() => {
      current += 1;
      const next = Math.round((current / steps) * value);
      setCount(next);
      if (current >= steps) {
        setCount(value);
        window.clearInterval(timer);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="border-t border-[var(--border)] pt-6">
      <div className="font-display text-5xl font-semibold tracking-tight text-[var(--text)] tabular-nums md:text-6xl">
        {value !== null ? `${isInView ? count : value}${suffix ?? ''}` : display}
      </div>
      <div className="mt-3 text-base font-medium text-[var(--text)]">{label}</div>
      <div className="mt-1 font-mono-code text-xs text-[var(--muted)]">{context}</div>
    </div>
  );
}

export function HomePage({ onNavigate, projects = PROJECTS }: HomePageProps) {
  // Hero cursor blob
  const heroRef = useRef<HTMLElement>(null);
  const blobX = useSpring(0, { stiffness: 90, damping: 24 });
  const blobY = useSpring(0, { stiffness: 90, damping: 24 });

  // Hero scroll parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const shapeY1 = useTransform(heroScroll, [0, 1], [0, -90]);
  const shapeY2 = useTransform(heroScroll, [0, 1], [0, 75]);

  // Intro strip scroll-linked word fill
  const introRef = useRef<HTMLElement>(null);
  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  // Marquee scroll direction reversal
  const { scrollY } = useScroll();
  const [marqueeReverse, setMarqueeReverse] = useState(false);
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? latest;
    if (latest < prev - 2) {
      setMarqueeReverse(true);
    } else if (latest > prev + 2) {
      setMarqueeReverse(false);
    }
  });

  // Horizontal pinned featured projects
  const featuredProjects: ProjectItem[] = projects.filter((p) => p.featured);
  const horizontalContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: horizontalProgress } = useScroll({
    target: horizontalContainerRef,
    offset: ['start start', 'end end'],
  });
  const horizontalX = useTransform(horizontalProgress, [0, 1], ['0%', '-66%']);

  // Services expandable + floating cursor preview
  const [activeServiceIdx, setActiveServiceIdx] = useState<number | null>(0);
  const [hoveredServiceIdx, setHoveredServiceIdx] = useState<number | null>(null);
  const [servicePreviewPos, setServicePreviewPos] = useState({ x: 0, y: 0 });

  // Testimonials carousel
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    blobX.set(e.clientX - rect.left - 220);
    blobY.set(e.clientY - rect.top - 220);
  };

  const introWords = DESIGNER_PROFILE.introStatement.split(' ');
  const heroLines = ['Designing ideas', 'that people', 'remember.'];

  return (
    <div>
      {/* 1. Hero Section */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden px-5 pt-28 pb-12 md:px-10 md:pt-36 md:pb-16"
      >
        {/* Cursor-following gradient blob */}
        <motion.div
          aria-hidden="true"
          style={{ x: blobX, y: blobY }}
          className="pointer-events-none absolute top-12 left-1/4 h-[440px] w-[440px] rounded-full opacity-25 blur-3xl dark:opacity-20"
        >
          <div
            className="h-full w-full rounded-full"
            style={{ background: 'linear-gradient(135deg, #FF5A36 0%, #B9A8FF 100%)' }}
          />
        </motion.div>

        {/* Floating abstract geometric shapes */}
        <motion.div
          aria-hidden="true"
          style={{ y: shapeY1 }}
          className="pointer-events-none absolute right-[8%] top-[18%] hidden md:block"
        >
          <svg width="92" height="92" viewBox="0 0 92 92" className="animate-float-slow text-[#FF5A36]/75">
            <circle cx="46" cy="46" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="46" cy="46" r="6" fill="currentColor" />
          </svg>
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ y: shapeY2 }}
          className="pointer-events-none absolute right-[20%] bottom-[22%] hidden lg:block"
        >
          <svg width="74" height="74" viewBox="0 0 74 74" className="animate-float-slow text-[#B9A8FF]">
            <path
              d="M37 4 L43 31 L70 37 L43 43 L37 70 L31 43 L4 37 L31 31 Z"
              fill="currentColor"
              fillOpacity="0.55"
            />
          </svg>
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                {DESIGNER_PROFILE.tagline}
              </p>

              <h1 className="mt-6 max-w-4xl font-display text-[clamp(42px,6.6vw,108px)] font-semibold leading-[0.94] tracking-[-0.03em] text-[var(--text)] text-balance">
                {heroLines.map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.72,
                        delay: i * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="block"
                    >
                      {i === 2 ? (
                        <span className="font-editorial italic font-normal text-[#FF5A36]">remember.</span>
                      ) : (
                        line
                      )}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

            {/* Floating Editorial Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 1.5 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ y: shapeY2 }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="animate-float-slow w-72 sm:w-80 lg:w-[370px] xl:w-[410px] rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-2xl">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[18px]">
                  <img
                    src={DESIGNER_PROFILE.portraitImage}
                    alt="Neha Yadav at her creative desk"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1.5 pb-0.5 font-mono-code text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  <span>{DESIGNER_PROFILE.name}</span>
                  <span className="text-[#D63E1C] dark:text-[#FF785A]">New Delhi</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-14 flex w-full max-w-[1440px] flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              showArrow
              onClick={() => onNavigate({ page: 'projects' })}
            >
              View Projects
            </MagneticButton>
            <MagneticButton
              variant="outline"
              onClick={() => onNavigate({ page: 'contact' })}
            >
              Say Hello
            </MagneticButton>
          </div>

          <a
            href="#intro-statement"
            className="group inline-flex items-center gap-3 font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[#FF5A36] transition-colors w-fit"
          >
            <span>Scroll</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] group-hover:border-[#FF5A36]">
              <ChevronDown className="h-4 w-4 animate-bounce" />
            </span>
          </a>
        </div>
      </section>

      {/* 2. Intro Strip (Scroll-linked word opacity fill) */}
      <section
        id="intro-statement"
        ref={introRef}
        className="mx-auto max-w-[1440px] border-t border-[var(--border)] px-5 py-20 md:px-10 md:py-32"
      >
        <div className="max-w-5xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)] mb-6">
            Practice &amp; Perspective
          </p>
          <h2 className="font-display text-3xl font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text)] sm:text-4xl md:text-6xl">
            {introWords.map((word, idx) => (
              <ScrollWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={introWords.length}
                progress={introProgress}
              />
            ))}
          </h2>
        </div>
      </section>

      {/* 3. Marquee Band */}
      <section aria-label="Disciplines" className="overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] py-5">
        <div
          className={`flex w-max items-center whitespace-nowrap ${
            marqueeReverse ? 'animate-marquee-right' : 'animate-marquee-left'
          }`}
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="font-display text-lg font-medium tracking-[0.14em] text-[var(--text)] md:text-2xl pr-8"
            >
              BRANDING <span className="text-[#FF5A36] mx-3">—</span> POSTERS{' '}
              <span className="text-[#FF5A36] mx-3">—</span> SOCIAL MEDIA{' '}
              <span className="text-[#FF5A36] mx-3">—</span> PACKAGING{' '}
              <span className="text-[#FF5A36] mx-3">—</span> UI{' '}
              <span className="text-[#FF5A36] mx-3">—</span> ILLUSTRATION{' '}
              <span className="text-[#FF5A36] mx-3">—</span>
            </span>
          ))}
        </div>
      </section>

      {/* 4. Featured Projects (Pinned horizontal scroll on desktop, swipe rail on mobile) */}
      <section aria-label="Featured Projects" className="relative">
        {/* Desktop Pinned Horizontal Showcase */}
        <div ref={horizontalContainerRef} className="hidden md:block relative h-[230vh]">
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-10">
            <div className="mx-auto mb-8 flex w-full max-w-[1440px] items-end justify-between">
              <div>
                <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                  Selected Case Studies
                </p>
                <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight lg:text-5xl">
                  Featured Work
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'projects' })}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text)] hover:text-[#FF5A36] transition-colors cursor-pointer"
              >
                All {projects.length} projects <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <motion.div
              style={{ x: horizontalX }}
              className="flex items-center gap-8 pl-[max(0px,calc((100vw-1440px)/2))]"
            >
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  data-cursor="view"
                  className="group w-[540px] lg:w-[620px] shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'project-detail', slug: project.slug })}
                    className="block w-full text-left cursor-pointer focus-visible:outline-none"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[var(--surface)]">
                      <PortfolioVisual
                        image={project.image}
                        variant={project.artworkVariant}
                        alt={project.title}
                        accentColor={project.accentColor}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <div>
                        <span className="font-mono-code text-xs text-[var(--muted)] mr-3">
                          {project.number}
                        </span>
                        <h3 className="inline font-display text-2xl font-semibold tracking-tight group-hover:text-[#FF5A36] transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <span className="font-mono-code text-xs text-[var(--muted)] whitespace-nowrap">
                        {project.category} · {project.year}
                      </span>
                    </div>
                  </button>
                </article>
              ))}

              {/* Circular "View all projects" end card */}
              <div className="flex w-[320px] shrink-0 items-center justify-center pr-16">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'projects' })}
                  className="group flex h-56 w-56 flex-col items-center justify-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] text-center transition-all duration-300 hover:border-[#FF5A36] hover:bg-[#FF5A36] hover:text-[#111111] cursor-pointer"
                >
                  <ArrowUpRight className="h-7 w-7 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  <span className="font-display text-lg font-medium px-6">
                    View all projects
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile Swipe Showcase */}
        <div className="md:hidden px-5 py-16">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                Selected Case Studies
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight">
                Featured Work
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'projects' })}
              className="text-sm font-medium text-[#D63E1C] dark:text-[#FF785A]"
            >
              View all ({projects.length})
            </button>
          </div>
          <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onNavigate({ page: 'project-detail', slug: project.slug })}
                className="w-[82vw] shrink-0 snap-start text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[var(--surface)]">
                  <PortfolioVisual
                    image={project.image}
                    variant={project.artworkVariant}
                    alt={project.title}
                    accentColor={project.accentColor}
                    className="h-full w-full"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">
                    {project.number} · {project.title}
                  </h3>
                  <span className="font-mono-code text-xs text-[var(--muted)]">
                    {project.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Services */}
      <section
        aria-label="Services"
        onMouseMove={(e) => setServicePreviewPos({ x: e.clientX, y: e.clientY })}
        className="relative mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28"
      >
        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Capabilities
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight md:text-5xl">
              How I Help Brands
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--muted)] leading-relaxed">
            Focused creative direction built on strategy, typographic rigor, and tactile craft.
          </p>
        </div>

        <div className="border-t border-[var(--border)]">
          {SERVICES.map((service, idx) => {
            const isExpanded = activeServiceIdx === idx;
            return (
              <div
                key={service.number}
                onMouseEnter={() => setHoveredServiceIdx(idx)}
                onMouseLeave={() => setHoveredServiceIdx(null)}
                className="border-b border-[var(--border)]"
              >
                <button
                  type="button"
                  onClick={() => setActiveServiceIdx(isExpanded ? null : idx)}
                  aria-expanded={isExpanded}
                  className="group flex w-full items-center justify-between gap-4 py-7 text-left cursor-pointer md:py-9"
                >
                  <div className="flex items-baseline gap-5 md:gap-10">
                    <span className="font-mono-code text-xs text-[var(--muted)]">
                      {service.number}.
                    </span>
                    <span className="font-display text-2xl font-medium tracking-tight transition-colors duration-200 group-hover:text-[#FF5A36] sm:text-3xl md:text-4xl">
                      {service.title}
                    </span>
                  </div>
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-300 ${
                      isExpanded
                        ? 'rotate-45 border-[#FF5A36] bg-[#FF5A36] text-[#111111]'
                        : 'group-hover:rotate-45 group-hover:border-[#FF5A36]'
                    }`}
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 pb-8 pl-0 md:grid-cols-12 md:pl-14">
                        <p className="md:col-span-6 text-base leading-relaxed text-[var(--muted)]">
                          {service.summary}
                        </p>
                        <div className="md:col-span-6 flex flex-col gap-2 font-mono-code text-xs text-[var(--text)]">
                          {service.deliverables.map((item) => (
                            <span key={item} className="flex items-center gap-2">
                              <span className="text-[#FF5A36]">→</span> {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Floating cursor-following preview image (desktop hover) */}
        <AnimatePresence>
          {hoveredServiceIdx !== null && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.2 }}
              style={{
                left: servicePreviewPos.x + 28,
                top: servicePreviewPos.y - 90,
              }}
              className="pointer-events-none fixed z-30 hidden lg:block h-44 w-56 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl"
            >
              <img
                src={SERVICES[hoveredServiceIdx].previewImage}
                alt=""
                className="h-full w-full object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 6. Selected Numbers (Counters) */}
      <section aria-label="Selected Numbers" className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-10">
          {STATS.map((stat) => (
            <CountUpStat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              display={stat.display}
              label={stat.label}
              context={stat.context}
            />
          ))}
        </div>
      </section>

      {/* 7. Testimonials Carousel */}
      <section
        aria-label="Client Testimonials"
        className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24"
      >
        <div className="rounded-[24px] bg-[var(--surface)] p-8 md:p-16">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Client Voices · 0{testimonialIdx + 1} / 0{TESTIMONIALS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] hover:border-[#FF5A36] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] hover:border-[#FF5A36] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 min-h-[180px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={testimonialIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-4xl"
              >
                <p className="font-display text-2xl font-medium leading-[1.35] tracking-tight text-[var(--text)] md:text-4xl">
                  &ldquo;{TESTIMONIALS[testimonialIdx].quote}&rdquo;
                </p>
                <footer className="mt-8 font-mono-code text-xs tracking-wider text-[var(--muted)]">
                  <strong className="font-medium text-[var(--text)]">
                    {TESTIMONIALS[testimonialIdx].author}
                  </strong>{' '}
                  · {TESTIMONIALS[testimonialIdx].role}
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 8. CTA Section */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 text-center md:px-10 md:py-32">
        <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
          Start a Conversation
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-7xl">
          Have an idea?{' '}
          <span className="font-editorial italic font-normal text-[#FF5A36]">
            Let&apos;s make it real.
          </span>
        </h2>
        <div className="mt-10 flex justify-center">
          <MagneticButton
            variant="secondary"
            showArrow
            onClick={() => onNavigate({ page: 'contact' })}
          >
            Start a Project
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
