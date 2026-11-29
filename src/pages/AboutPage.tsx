import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { Check, Download } from 'lucide-react';
import type { AcademicMilestone, AppRoute } from '../types/portfolio';
import {
  ABOUT_PHILOSOPHY,
  ACADEMIC_JOURNEY,
  DESIGNER_PROFILE,
  EXPERIENCE_TIMELINE,
  FUN_FACTS,
  SKILLS_LIST,
  TOOLS_PROFICIENCY,
} from '../data/portfolioData';
import { sortAcademicJourney } from '../utils/portfolio';
import { MagneticButton } from '../components/MagneticButton';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
  academics?: AcademicMilestone[];
}

function SocialIcon({ label }: { label: string }) {
  switch (label.toLowerCase()) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'dribbble':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
          <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
          <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
        </svg>
      );
    default:
      // Behance glyph
      return (
        <span className="font-mono-code text-[11px] font-bold leading-none tracking-tight" aria-hidden="true">
          Bē
        </span>
      );
  }
}

function TiltCard({
  label,
  value,
  detail,
  image,
  imageAlt,
}: {
  label: string;
  value: string;
  detail: string;
  image?: string;
  imageAlt?: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 350ms cubic-bezier(0.16,1,0.3,1)' : 'transform 60ms linear',
      }}
      className="group rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      {image && (
        <div className="mb-5 aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--bg)]">
          <img
            src={image}
            alt={imageAlt ?? value}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        </div>
      )}
      <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
        {label}
      </p>
      <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[var(--text)]">
        {value}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{detail}</p>
    </div>
  );
}

export function AboutPage({ onNavigate, academics = ACADEMIC_JOURNEY }: AboutPageProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const academicTimelineRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const toolsInView = useInView(toolsRef, { once: true, amount: 0.1 });
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.8', 'end 0.7'],
  });
  const lineScaleY = useTransform(timelineProgress, [0, 1], [0, 1]);

  const { scrollYProgress: academicProgress } = useScroll({
    target: academicTimelineRef,
    offset: ['start 0.8', 'end 0.7'],
  });
  const academicLineScaleY = useTransform(academicProgress, [0, 1], [0, 1]);

  const sortedAcademics = sortAcademicJourney(academics);

  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadResume = () => {
    const resumeText = [
      'NEHA YADAV — GRAPHIC DESIGNER',
      'Email: sendthemtoneha@gmail.com | Phone: +91 90532 79706 | New Delhi, India',
      '',
      'PROFILE',
      DESIGNER_PROFILE.aboutBio,
      '',
      'CORE CAPABILITIES',
      SKILLS_LIST.join(' · '),
      '',
      'EXPERIENCE',
      ...EXPERIENCE_TIMELINE.map((e) => `${e.year} — ${e.role}, ${e.company}\n${e.description}`),
      '',
      'ACADEMIC JOURNEY',
      ...sortedAcademics.map(
        (a) => `${a.stage} (${a.period}) — ${a.degree}, ${a.institution}\n${a.description}`,
      ),
      '',
      'TOOLS',
      TOOLS_PROFICIENCY.map((t) => `${t.name} (${t.focus})`).join('\n'),
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Neha-Yadav-Resume-2026.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-32 pb-16 md:px-10 md:pt-40">
      {/* Intro Split */}
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-16">
        <div className="lg:col-span-5">
          <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-[var(--surface)] lg:h-full lg:aspect-auto lg:min-h-[520px]">
            <img
              src={DESIGNER_PROFILE.portraitImage}
              alt="Portrait of Neha Yadav at her creative workspace"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between py-2">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              About the Designer · {DESIGNER_PROFILE.location}
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
              Hi, I&apos;m <span className="font-editorial italic font-normal text-[#FF5A36]">Neha.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-[var(--text)] md:text-2xl">
              {DESIGNER_PROFILE.aboutBio}
            </p>

            {/* Social Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3" aria-label="Social media profiles">
              {DESIGNER_PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[#FF5A36] hover:bg-[#FF5A36] hover:text-[#111111]"
                >
                  <SocialIcon label={social.label} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-8">
            <MagneticButton variant="primary" onClick={handleDownloadResume}>
              {downloaded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Resume Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </>
              )}
            </MagneticButton>
            <MagneticButton variant="outline" onClick={() => onNavigate({ page: 'contact' })}>
              Book a Discovery Call
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mt-24 border-t border-[var(--border)] pt-20 md:mt-32">
        <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
          Design Philosophy
        </p>
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
          {ABOUT_PHILOSOPHY.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[var(--border)] pt-6"
            >
              <span className="font-mono-code text-xs text-[#D63E1C] dark:text-[#FF785A]">
                {item.number}
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                {item.title}
              </h2>
              <p className="mt-2 font-editorial italic text-xl text-[var(--text)]">
                {item.tagline}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills & Tools */}
      <section className="mt-24 grid grid-cols-1 gap-16 border-t border-[var(--border)] pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Disciplines
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Skills &amp; Craft
          </h2>
          <ul className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {SKILLS_LIST.map((skill, idx) => (
              <motion.li
                key={skill}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="flex items-center justify-between py-3.5 text-base font-medium"
              >
                <span>{skill}</span>
                <span className="font-mono-code text-xs text-[var(--muted)]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div ref={toolsRef} className="lg:col-span-7">
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Studio Stack
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Tools I Work In Daily
          </h2>
          <div className="mt-8 space-y-6">
            {TOOLS_PROFICIENCY.map((tool, idx) => (
              <div key={tool.name}>
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <span className="font-display text-lg font-medium">{tool.name}</span>
                    <span className="ml-3 font-mono-code text-xs text-[var(--muted)]">
                      · {tool.focus}
                    </span>
                  </div>
                  <span className="font-mono-code text-xs tabular-nums text-[var(--text)]">
                    {tool.level}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={tool.name}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={tool.level}
                  className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E3DDD4] dark:bg-[#2A2A2F]"
                >
                  <div
                    style={{
                      width: `${tool.level}%`,
                      transform: toolsInView ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'left center',
                      transitionDelay: `${idx * 60}ms`,
                    }}
                    className="h-full rounded-full bg-[#FF5A36] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="mt-24 border-t border-[var(--border)] pt-20">
        <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
          Background
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Experience Timeline
        </h2>

        <div ref={timelineRef} className="relative mt-12 pl-8 md:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-[var(--border)]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-[#FF5A36]"
          />

          <div className="space-y-12">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-2 h-3 w-3 rounded-full border-2 border-[#FF5A36] bg-[var(--bg)] md:-left-[45px]"
                />
                <p className="font-mono-code text-xs text-[#D63E1C] dark:text-[#FF785A]">
                  {item.year}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-[var(--muted)]">{item.company}</p>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Journey Timeline (10th, 12th, BCA, MCA) */}
      <section className="mt-24 border-t border-[var(--border)] pt-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Education
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Academic Journey
            </h2>
          </div>
          <span className="font-mono-code text-xs text-[var(--muted)] tabular-nums">
            {sortedAcademics.map((a) => a.stage).join(' → ')}
          </span>
        </div>

        <div ref={academicTimelineRef} className="relative mt-12 pl-8 md:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-[var(--border)]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: academicLineScaleY, originY: 0 }}
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-[#FF5A36]"
          />

          <div className="space-y-12">
            {sortedAcademics.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-2 h-3 w-3 rounded-full border-2 border-[#FF5A36] bg-[var(--bg)] md:-left-[45px]"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center rounded-[50px] bg-[#FF5A36] px-3 py-0.5 font-mono-code text-xs font-medium text-[#111111]">
                    {item.stage}
                  </span>
                  <span className="font-mono-code text-xs tabular-nums text-[var(--muted)]">
                    {item.period}
                  </span>
                  <span className="font-mono-code text-xs text-[#D63E1C] dark:text-[#FF785A]">
                    · {item.scoreOrFocus}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight">
                  {item.degree}
                </h3>
                <p className="text-sm font-medium text-[var(--muted)]">{item.institution}</p>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Facts (3D Tilt Cards) */}
      <section className="mt-24 border-t border-[var(--border)] pt-20">
        <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
          Personal Notes
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Outside the Canvas
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FUN_FACTS.map((fact) => (
            <TiltCard key={fact.label} {...fact} />
          ))}
        </div>
      </section>
    </div>
  );
}
