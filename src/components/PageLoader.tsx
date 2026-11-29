import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface PageLoaderProps {
  onComplete: () => void;
}

export function PageLoader({ onComplete }: PageLoaderProps) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isHome = window.location.pathname === '/' || window.location.pathname === '';
    const seen = window.sessionStorage.getItem('ny_loader_seen') === '1';

    if (params.get('autostart') === '1' || reduced || !isHome || seen) {
      setDone(true);
      onComplete();
      return;
    }

    window.sessionStorage.setItem('ny_loader_seen', '1');

    let frame = 0;
    const totalFrames = 26;
    const interval = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(100, Math.round((frame / totalFrames) * 100));
      setCount(progress);
      if (frame >= totalFrames) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setDone(true);
          onComplete();
        }, 220);
      }
    }, 24);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  const letters = 'NEHA YADAV'.split('');

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="page-loader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0E0E10] px-6 py-8 text-[#F2F0EC] md:px-10 md:py-10"
          aria-label="Loading portfolio"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#9A9A9A]">
              Graphic Design Portfolio
            </span>
            <button
              type="button"
              onClick={() => {
                setDone(true);
                onComplete();
              }}
              className="font-mono-code text-xs uppercase tracking-widest text-[#9A9A9A] hover:text-[#FF5A36] transition-colors cursor-pointer"
            >
              Skip
            </button>
          </div>

          <div className="overflow-hidden">
            <div className="flex flex-wrap items-baseline gap-x-3">
              {letters.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.035,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display text-4xl font-semibold tracking-tight sm:text-6xl md:text-8xl"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="flex items-end justify-between border-t border-white/15 pt-6">
            <span className="font-mono-code text-xs uppercase tracking-widest text-[#9A9A9A]">
              Brand Identity · Editorial · Packaging
            </span>
            <span className="font-mono-code text-4xl font-medium tabular-nums text-[#FF5A36] md:text-6xl">
              {String(count).padStart(3, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
