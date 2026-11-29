import { ArrowUp, Moon, Sun } from 'lucide-react';
import type { AppRoute } from '../types/portfolio';
import { DESIGNER_PROFILE, SKILLS_LIST } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Footer({ onNavigate, isDark, onToggleTheme }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-24 border-t border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
      {/* Skills Ticker */}
      <div className="overflow-hidden border-b border-[var(--border)] py-4">
        <div className="flex w-max animate-marquee-left items-center gap-10 whitespace-nowrap">
          {[...SKILLS_LIST, ...SKILLS_LIST].map((skill, idx) => (
            <span
              key={`${skill}-${idx}`}
              className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]"
            >
              {skill} <span aria-hidden="true" className="ml-6 text-[#FF5A36]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Giant Marquee Banner */}
      <div className="overflow-hidden border-b border-[var(--border)] py-10 md:py-16">
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'contact' });
          }}
          className="group block focus-visible:outline-none"
          aria-label="Let's work together — go to contact page"
        >
          <div className="flex w-max animate-marquee-left items-center whitespace-nowrap group-hover:[animation-play-state:paused]">
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className="font-display text-5xl font-semibold tracking-tight sm:text-7xl md:text-8xl lg:text-[116px] pr-12 transition-colors duration-300 group-hover:text-[#FF5A36]"
              >
                Let&apos;s work together. <span className="font-editorial italic font-normal text-[#FF5A36]">—</span>
              </span>
            ))}
          </div>
        </a>
      </div>

      {/* Details & Utility Row */}
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5 space-y-4">
            <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              Direct Contact
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${DESIGNER_PROFILE.email}`}
                className="font-display text-xl md:text-2xl font-medium hover:text-[#FF5A36] transition-colors w-fit"
              >
                {DESIGNER_PROFILE.email}
              </a>
              <a
                href={DESIGNER_PROFILE.phoneHref}
                className="font-mono-code text-sm text-[var(--muted)] hover:text-[#FF5A36] transition-colors w-fit"
              >
                {DESIGNER_PROFILE.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              Explore & Social
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              {DESIGNER_PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FF5A36] transition-colors whitespace-nowrap"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 text-xs font-medium text-[var(--text)] hover:border-[#FF5A36] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#111111] text-[#F7F5F2] transition-colors duration-200 hover:bg-[#FF5A36] hover:text-[#111111] dark:bg-[#F2F0EC] dark:text-[#111111] dark:hover:bg-[#FF5A36] cursor-pointer shrink-0"
            >
              <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {DESIGNER_PROFILE.name}. Crafted with clarity and rhythm.</span>
          <div className="flex items-center gap-6">
            <span className="font-mono-code">{DESIGNER_PROFILE.location}</span>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'admin' });
              }}
              className="font-mono-code uppercase tracking-[0.14em] hover:text-[#FF5A36] transition-colors"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
