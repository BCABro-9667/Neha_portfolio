import { useState } from 'react';
import type { ArtworkVariant } from '../types/portfolio';

interface DesignArtworkProps {
  variant: ArtworkVariant;
  title?: string;
  accentColor?: string;
  className?: string;
}

export function DesignArtwork({
  variant,
  title = 'Design Specimen',
  accentColor = '#FF5A36',
  className = '',
}: DesignArtworkProps) {
  switch (variant) {
    case 'swiss-grid':
      return (
        <svg
          viewBox="0 0 800 600"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label={title}
        >
          <rect width="800" height="600" fill="#EFEBE6" />
          <g stroke="#111111" strokeOpacity="0.12" strokeWidth="1">
            <line x1="200" y1="0" x2="200" y2="600" />
            <line x1="400" y1="0" x2="400" y2="600" />
            <line x1="600" y1="0" x2="600" y2="600" />
            <line x1="0" y1="150" x2="800" y2="150" />
            <line x1="0" y1="300" x2="800" y2="300" />
            <line x1="0" y1="450" x2="800" y2="450" />
          </g>
          <circle cx="240" cy="240" r="140" fill="#111111" />
          <circle cx="240" cy="240" r="70" fill="#EFEBE6" />
          <rect x="400" y="90" width="290" height="290" fill={accentColor} />
          <path d="M400 380 A180 180 0 0 1 580 560 L400 560 Z" fill="#111111" />
          <rect x="110" y="420" width="240" height="90" fill="#B9A8FF" />
          <text
            x="110"
            y="68"
            fill="#111111"
            fontSize="22"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="3"
          >
            GRID SYSTEM 04 / CH
          </text>
        </svg>
      );

    case 'ceramic-label':
      return (
        <svg
          viewBox="0 0 800 600"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label={title}
        >
          <rect width="800" height="600" fill="#E6DED3" />
          <rect x="150" y="80" width="500" height="440" rx="22" fill="#F7F5F2" stroke="#111111" strokeWidth="1.5" />
          <path d="M290 380 L290 250 A110 110 0 0 1 510 250 L510 380" fill="none" stroke="#111111" strokeWidth="26" />
          <circle cx="400" cy="250" r="42" fill={accentColor} />
          <line x1="220" y1="440" x2="580" y2="440" stroke="#111111" strokeWidth="1" strokeOpacity="0.25" />
          <text
            x="400"
            y="482"
            textAnchor="middle"
            fill="#111111"
            fontSize="18"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="4"
          >
            KALA STONEWARE ATELIER
          </text>
        </svg>
      );

    case 'social-campaign':
      return (
        <svg
          viewBox="0 0 800 600"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label={title}
        >
          <rect width="800" height="600" fill="#111111" />
          <rect x="70" y="70" width="210" height="460" rx="18" fill="#F7F5F2" />
          <rect x="300" y="70" width="210" height="460" rx="18" fill={accentColor} />
          <rect x="530" y="70" width="200" height="460" rx="18" fill="#B9A8FF" />
          <circle cx="175" cy="210" r="65" fill="#111111" />
          <rect x="95" y="320" width="160" height="22" rx="4" fill="#111111" />
          <rect x="95" y="356" width="110" height="14" rx="4" fill="#6B6B6B" />
          <path d="M340 160 L470 160 L405 290 Z" fill="#111111" />
          <rect x="330" y="330" width="150" height="120" rx="12" fill="#F7F5F2" />
          <circle cx="630" cy="290" r="56" fill="#111111" />
          <circle cx="630" cy="290" r="22" fill="#F7F5F2" />
        </svg>
      );

    case 'monogram-system':
      return (
        <svg
          viewBox="0 0 800 600"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label={title}
        >
          <rect width="800" height="600" fill="#EFEBE6" />
          <circle cx="400" cy="300" r="210" fill="none" stroke="#111111" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="400" cy="300" r="155" fill="#F7F5F2" stroke="#111111" strokeWidth="2" />
          <circle cx="400" cy="300" r="95" fill="none" stroke="#B9A8FF" strokeWidth="24" />
          <line x1="150" y1="300" x2="650" y2="300" stroke="#111111" strokeOpacity="0.2" />
          <line x1="400" y1="50" x2="400" y2="550" stroke="#111111" strokeOpacity="0.2" />
          <circle cx="400" cy="300" r="20" fill={accentColor} />
          <text
            x="400"
            y="545"
            textAnchor="middle"
            fill="#111111"
            fontSize="16"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="3"
          >
            ELEVATION 2,100M · DARJEELING
          </text>
        </svg>
      );

    case 'arch-expo':
      return (
        <svg
          viewBox="0 0 800 600"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label={title}
        >
          <rect width="800" height="600" fill="#D5D0C8" />
          <rect x="90" y="90" width="180" height="420" fill="#111111" />
          <rect x="290" y="180" width="180" height="330" fill="#111111" />
          <rect x="490" y="270" width="220" height="240" fill={accentColor} />
          <text
            x="90"
            y="70"
            fill="#111111"
            fontSize="24"
            fontFamily="Bricolage Grotesque, sans-serif"
            fontWeight="700"
          >
            MONOLITH FORUM — PAVILION 03
          </text>
          <line x1="90" y1="540" x2="710" y2="540" stroke="#111111" strokeWidth="3" />
        </svg>
      );

    case 'brand-manual':
      return (
        <svg
          viewBox="0 0 800 600"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label={title}
        >
          <rect width="800" height="600" fill="#EFEBE6" />
          <rect x="80" y="70" width="310" height="460" rx="8" fill="#FAF8F5" stroke="#111111" strokeOpacity="0.18" />
          <rect x="410" y="70" width="310" height="460" rx="8" fill="#111111" />
          <rect x="120" y="120" width="230" height="140" fill="#B9A8FF" />
          <rect x="120" y="290" width="160" height="16" fill="#111111" />
          <rect x="120" y="320" width="220" height="10" fill="#6B6B6B" />
          <rect x="120" y="340" width="190" height="10" fill="#6B6B6B" />
          <circle cx="565" cy="240" r="85" fill={accentColor} />
          <rect x="455" y="380" width="220" height="14" fill="#F2F0EC" />
          <rect x="455" y="410" width="150" height="10" fill="#9A9A9A" />
        </svg>
      );

    case 'editorial-spread':
      return (
        <svg
          viewBox="0 0 800 600"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label={title}
        >
          <rect width="800" height="600" fill="#EFEBE6" />
          <line x1="400" y1="60" x2="400" y2="540" stroke="#111111" strokeOpacity="0.2" />
          <text x="90" y="150" fill="#111111" fontSize="58" fontFamily="Fraunces, serif" fontStyle="italic">
            Slow Cities
          </text>
          <rect x="90" y="190" width="250" height="220" fill={accentColor} />
          <circle cx="215" cy="300" r="65" fill="#F7F5F2" />
          <rect x="450" y="110" width="260" height="14" fill="#111111" />
          <rect x="450" y="144" width="240" height="10" fill="#6B6B6B" />
          <rect x="450" y="166" width="260" height="10" fill="#6B6B6B" />
          <rect x="450" y="188" width="200" height="10" fill="#6B6B6B" />
          <rect x="450" y="250" width="260" height="220" fill="#111111" />
          <path d="M480 430 Q580 280 680 430" fill="none" stroke="#B9A8FF" strokeWidth="18" />
        </svg>
      );

    case 'type-specimen':
      return (
        <svg
          viewBox="0 0 800 600"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label={title}
        >
          <rect width="800" height="600" fill="#EFEBE6" />
          <text
            x="70"
            y="340"
            fill="#111111"
            fontSize="260"
            fontFamily="Bricolage Grotesque, sans-serif"
            fontWeight="700"
            letterSpacing="-12"
          >
            Aa
          </text>
          <circle cx="620" cy="180" r="90" fill={accentColor} />
          <line x1="70" y1="430" x2="730" y2="430" stroke="#111111" strokeWidth="2" />
          <text
            x="70"
            y="480"
            fill="#111111"
            fontSize="20"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="3"
          >
            OPTICAL DISPLAY · 12–180PT · KERNING TABLE
          </text>
        </svg>
      );

    case 'packaging-dieline':
    case 'botanical-mark':
    case 'poster-kinetic':
    case 'bauhaus-rhythm':
    default:
      return (
        <svg
          viewBox="0 0 800 600"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label={title}
        >
          <rect width="800" height="600" fill="#EFEBE6" />
          <circle cx="300" cy="300" r="170" fill="#111111" />
          <rect x="330" y="130" width="280" height="340" rx="140" fill={accentColor} fillOpacity="0.9" />
          <circle cx="520" cy="180" r="62" fill="#B9A8FF" />
          <line x1="90" y1="520" x2="710" y2="520" stroke="#111111" strokeOpacity="0.2" />
        </svg>
      );
  }
}

interface PortfolioVisualProps {
  image?: string;
  variant: ArtworkVariant;
  alt: string;
  accentColor?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function PortfolioVisual({
  image,
  variant,
  alt,
  accentColor,
  className = '',
  imgClassName = '',
  priority = false,
}: PortfolioVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (image && !hasError) {
    return (
      <div className={`relative overflow-hidden bg-[var(--surface)] ${className}`}>
        <img
          src={image}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[var(--surface)] ${className}`}>
      <DesignArtwork variant={variant} title={alt} accentColor={accentColor} className={imgClassName} />
    </div>
  );
}
