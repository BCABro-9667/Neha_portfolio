import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'view' | 'drag' | 'pointer'>('default');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 280, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const mode = cursorEl.getAttribute('data-cursor');
        if (mode === 'view' || mode === 'drag') {
          setCursorMode(mode);
          return;
        }
      }
      if (target?.closest('a, button, input, textarea, select, [role="button"]')) {
        setCursorMode('pointer');
        return;
      }
      setCursorMode('default');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const isExpanded = cursorMode === 'view' || cursorMode === 'drag';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-[#FF5A36]"
        animate={{
          scale: isExpanded ? 0 : cursorMode === 'pointer' ? 0.6 : 1,
          opacity: isExpanded ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border border-[#FF5A36]"
        animate={{
          width: isExpanded ? 76 : cursorMode === 'pointer' ? 48 : 40,
          height: isExpanded ? 76 : cursorMode === 'pointer' ? 48 : 40,
          backgroundColor: isExpanded ? '#FF5A36' : 'rgba(255, 90, 54, 0)',
        }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        {isExpanded && (
          <span className="font-mono-code text-[11px] font-medium uppercase tracking-widest text-[#111111]">
            {cursorMode === 'view' ? 'View' : 'Drag'}
          </span>
        )}
      </motion.div>
    </div>
  );
}
