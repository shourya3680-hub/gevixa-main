import { useState } from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md';
  showWordmark?: boolean;
}

const LOGO_SRC = '/assets/aistudio/image_d57d2c31.png';

export function BrandMark({ size = 'md', showWordmark = true }: BrandMarkProps) {
  const [imgError, setImgError] = useState(false);
  const dimensionClass = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const wordmarkClass =
    size === 'sm'
      ? 'font-display text-[17px] font-semibold tracking-[0.14em] text-on-surface uppercase leading-none whitespace-nowrap'
      : 'font-display text-[20px] font-semibold tracking-[0.14em] text-on-surface uppercase leading-none whitespace-nowrap';

  return (
    <span className="inline-flex items-center gap-3 shrink-0 group">
      {!imgError ? (
        <span
          className={`${dimensionClass} shrink-0 inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105`}
        >
          <img
            src={LOGO_SRC}
            alt="GEVIXA logo"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain mix-blend-screen"
          />
        </span>
      ) : (
        <span
          className={`${dimensionClass} rounded-lg bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 40 40" className="w-6 h-6" fill="none">
            <defs>
              <linearGradient id="gevixaFallbackGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38BDF8" />
                <stop offset="0.5" stopColor="#3975F6" />
                <stop offset="1" stopColor="#C084FC" />
              </linearGradient>
            </defs>
            <path
              d="M28 11.5A12 12 0 1 0 32 20H21"
              stroke="url(#gevixaFallbackGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M20 12L21.8 18.2L28 20L21.8 21.8L20 28L18.2 21.8L12 20L18.2 18.2L20 12Z"
              fill="url(#gevixaFallbackGrad)"
            />
          </svg>
        </span>
      )}
      {showWordmark && <span className={wordmarkClass}>GEVIXA</span>}
    </span>
  );
}
