import { AnimatePresence, motion } from 'motion/react';

interface PageTransitionProps {
  isTransitioning: boolean;
}

export function PageTransition({ isTransitioning }: PageTransitionProps) {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[85]">
          <motion.div
            initial={{ scaleY: 0, originY: 1 }}
            animate={{ scaleY: 1, originY: 1 }}
            exit={{ scaleY: 0, originY: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 bg-[#FF5A36]"
          />
          <motion.div
            initial={{ scaleY: 0, originY: 1 }}
            animate={{ scaleY: 1, originY: 1 }}
            exit={{ scaleY: 0, originY: 0 }}
            transition={{ duration: 0.32, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 bg-[#0E0E10]"
          />
        </div>
      )}
    </AnimatePresence>
  );
}
