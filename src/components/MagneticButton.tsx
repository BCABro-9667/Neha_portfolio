import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
  showArrow?: boolean;
}

export function MagneticButton({
  children,
  onClick,
  href,
  type = 'button',
  variant = 'primary',
  className = '',
  ariaLabel,
  disabled = false,
  showArrow = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (disabled) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.22, y: dy * 0.28 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FF5A36] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-[#111111] text-[#F7F5F2] dark:bg-[#F2F0EC] dark:text-[#111111]',
    secondary:
      'bg-[#FF5A36] text-[#111111]',
    outline:
      'border border-[var(--border)] bg-transparent text-[var(--text)] hover:border-[#FF5A36]',
  }[variant];

  const sweepBg =
    variant === 'primary'
      ? 'bg-[#FF5A36]'
      : variant === 'secondary'
        ? 'bg-[#111111] dark:bg-[#F2F0EC]'
        : 'bg-[#FF5A36]';

  const contentHoverText =
    variant === 'secondary'
      ? 'group-hover:text-[#F7F5F2] dark:group-hover:text-[#111111]'
      : 'group-hover:text-[#111111]';

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-full rounded-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 ${sweepBg}`}
      />
      <span
        className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-200 ${contentHoverText}`}
      >
        {children}
        {showArrow && (
          <span className="relative inline-flex h-4 w-4 overflow-hidden">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:-translate-y-4" />
            <ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
          </span>
        )}
      </span>
    </>
  );

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: offset.x === 0 && offset.y === 0 ? 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 60ms linear',
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        aria-label={ariaLabel}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      aria-label={ariaLabel}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {innerContent}
    </button>
  );
}
