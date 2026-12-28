import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
        <p className="text-[12px] font-semibold text-tertiary-soft uppercase tracking-[0.2em]">
          Imagine · Innovate · Create
        </p>

        <div className="flex flex-col items-center gap-3">
          <h1 className="font-display text-[48px] sm:text-[64px] md:text-[72px] font-bold leading-[1.05] text-on-surface tracking-[0.14em] uppercase">
            GEVIXA
          </h1>
          <p className="font-headline text-[28px] sm:text-[34px] md:text-[40px] font-bold leading-[1.15] text-primary-soft tracking-[-0.015em] text-balance">
            Beyond Imagination.
          </p>
        </div>

        <p className="font-body text-[17px] md:text-[18px] leading-[1.6] text-on-surface-variant max-w-2xl text-pretty">
          The parent brand uniting technology, design and future-facing innovation under one connected ecosystem.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="#explore"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-blue text-on-primary px-7 h-12 text-[14px] font-semibold transition-all duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap shrink-0"
          >
            <span>Explore Gevixa</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#vision"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low/80 text-on-surface border border-outline-variant px-7 h-12 text-[14px] font-semibold backdrop-blur-md transition-colors duration-200 hover:border-primary-blue hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap shrink-0"
          >
            <span>Discover Our Vision</span>
          </a>
        </div>
      </div>
    </section>
  );
}
