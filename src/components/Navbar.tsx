import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import type { AppRoute } from '../types/portfolio';
import { DESIGNER_PROFILE } from '../data/portfolioData';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_LINKS: { label: string; route: AppRoute; key: string }[] = [
  { label: 'About', route: { page: 'about' }, key: 'about' },
  { label: 'Projects', route: { page: 'projects' }, key: 'projects' },
  { label: 'Gallery', route: { page: 'gallery' }, key: 'gallery' },
  { label: 'Blog', route: { page: 'blog' }, key: 'blog' },
  { label: 'Contact', route: { page: 'contact' }, key: 'contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (mobileOpen) {
        setHidden(false);
        return;
      }
      if (y > 120 && y > lastY + 8) {
        setHidden(true);
      } else if (y < lastY - 8 || y <= 80) {
        setHidden(false);
      }
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isRouteActive = (key: string) => {
    if (key === 'projects' && currentRoute.page === 'project-detail') return true;
    if (key === 'blog' && currentRoute.page === 'blog-post') return true;
    return currentRoute.page === key;
  };

  const handleLinkClick = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--border)]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between gap-8 px-5 md:px-10">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick({ page: 'home' });
            }}
            className="font-display text-lg md:text-xl font-semibold tracking-tight text-[var(--text)] whitespace-nowrap shrink-0 hover:text-[#FF5A36] transition-colors"
          >
            {DESIGNER_PROFILE.name}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.key);
              return (
                <a
                  key={item.key}
                  href={`/${item.key}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className="group relative overflow-hidden py-1 text-sm font-medium whitespace-nowrap shrink-0"
                >
                  <span
                    className={`block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full ${
                      active ? 'text-[#D63E1C] dark:text-[#FF785A]' : 'text-[var(--text)]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-1 block translate-y-full text-[#FF5A36] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                  >
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (Desktop) / Menu Toggle (Mobile) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'contact' })}
              className="hidden md:inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-[#F7F5F2] transition-colors duration-200 hover:bg-[#FF5A36] hover:text-[#111111] dark:bg-[#F2F0EC] dark:text-[#111111] dark:hover:bg-[#FF5A36] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Say Hello
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-6%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-6%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0E0E10] px-6 pt-24 pb-10 text-[#F2F0EC] md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <nav aria-label="Mobile Menu Links" className="flex flex-col gap-3">
              {[{ label: 'Home', route: { page: 'home' } as AppRoute, key: 'home' }, ...NAV_LINKS].map(
                (item, idx) => (
                  <motion.a
                    key={item.key}
                    href={item.key === 'home' ? '/' : `/${item.key}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.route);
                    }}
                    className={`font-display text-4xl font-semibold tracking-tight py-1.5 ${
                      currentRoute.page === item.key ? 'text-[#FF5A36]' : 'text-[#F2F0EC]'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                ),
              )}
            </nav>

            <div className="border-t border-white/15 pt-6 flex flex-col gap-2">
              <a
                href={`mailto:${DESIGNER_PROFILE.email}`}
                className="font-mono-code text-sm text-[#F2F0EC] hover:text-[#FF5A36]"
              >
                {DESIGNER_PROFILE.email}
              </a>
              <a
                href={DESIGNER_PROFILE.phoneHref}
                className="font-mono-code text-sm text-[#9A9A9A] hover:text-[#FF5A36]"
              >
                {DESIGNER_PROFILE.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
