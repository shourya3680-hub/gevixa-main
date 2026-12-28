import { ArrowRight } from 'lucide-react';
import {
  CONNECTED_DIVISIONS,
  FLAGSHIP_DIVISIONS,
  HORIZON_DIVISIONS,
  type DivisionId,
} from '../data/divisions';
import { useReveal } from '../hooks/useReveal';
import { AiVisual, DivisionIcon, StudioVisual } from './DivisionVisuals';

interface EcosystemSectionProps {
  onSelectDivision: (id: DivisionId) => void;
}

const GEVIXA_AI_URL = 'https://my-gevixa.vercel.app';

export function EcosystemSection({ onSelectDivision }: EcosystemSectionProps) {
  const { ref, revealClass } = useReveal();

  return (
    <section id="explore" ref={ref} className={`relative py-24 md:py-28 ${revealClass}`}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        {/* Section Header */}
        <div className="max-w-2xl flex flex-col gap-4">
          <h2 className="font-display text-[32px] sm:text-[44px] md:text-[56px] font-bold leading-[1.1] tracking-[-0.02em] text-on-surface text-balance">
            One Vision. Multiple Possibilities.
          </h2>
          <p className="font-body text-[17px] md:text-[18px] leading-[1.55] text-on-surface-variant text-pretty">
            Different technologies. Different possibilities. One connected ecosystem.
          </p>
        </div>

        {/* Primary Prominent Row: LIVE Divisions (GEVIXA AI & GEVIXA STUDIO) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {FLAGSHIP_DIVISIONS.map((division) => {
            const isBlue = division.accent === 'blue';
            const isAi = division.id === 'ai';

            const handleCardClick = () => {
              if (isAi) {
                window.location.assign(GEVIXA_AI_URL);
              } else {
                onSelectDivision(division.id);
              }
            };

            return (
              <article
                key={division.id}
                onClick={handleCardClick}
                className={`h-full relative overflow-hidden rounded-3xl bg-surface-container-low/90 border border-outline-variant p-8 md:p-10 backdrop-blur-xl flex flex-col justify-between gap-8 transition-all duration-200 hover:-translate-y-1 cursor-pointer ${
                  isBlue ? 'hover:border-primary-blue' : 'hover:border-violet'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 ${
                    isBlue ? 'card-aurora-ai' : 'card-aurora-studio'
                  }`}
                />

                <div className="relative z-10 flex flex-col gap-6">
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${
                        isBlue
                          ? 'bg-primary/15 border-primary-blue/40 text-tertiary-soft'
                          : 'bg-secondary/20 border-violet/40 text-lavender-soft'
                      }`}
                    >
                      <DivisionIcon id={division.id} className="w-6 h-6" />
                    </span>

                    <span
                      className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
                        isBlue ? 'text-cyan' : 'text-lavender'
                      }`}
                    >
                      {division.status}
                    </span>
                  </div>

                  {isAi ? <AiVisual /> : <StudioVisual />}

                  <header className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-[28px] font-bold leading-[1.2] tracking-[-0.01em] text-on-surface">
                      {division.name}
                    </h3>
                    <p
                      className={`font-title text-[18px] font-semibold leading-[1.35] ${
                        isBlue ? 'text-tertiary-soft' : 'text-lavender-soft'
                      }`}
                    >
                      {division.subtitle}
                    </p>
                  </header>

                  <p className="font-body text-[15px] leading-[1.6] text-on-surface-variant text-pretty">
                    {division.cardDescription}
                  </p>
                </div>

                <footer className="relative z-10 pt-2">
                  {isAi ? (
                    <a
                      href={GEVIXA_AI_URL}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-2 rounded-full px-6 h-11 text-[14px] font-semibold transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap bg-primary hover:bg-primary-blue text-on-primary"
                    >
                      <span>{division.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectDivision(division.id);
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-full px-6 h-11 text-[14px] font-semibold transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap cursor-pointer bg-secondary hover:bg-violet text-on-secondary"
                    >
                      <span>{division.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </footer>
              </article>
            );
          })}
        </div>

        {/* Connected Upcoming Divisions Row: SYNC, SPACE, LEARN */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {CONNECTED_DIVISIONS.map((division) => {
            const isBlue = division.accent === 'blue';
            const accentText =
              division.id === 'learn'
                ? 'text-primary-soft'
                : isBlue
                  ? 'text-tertiary-soft'
                  : 'text-lavender-soft';
            const hoverBorder =
              division.id === 'space'
                ? 'hover:border-violet'
                : division.id === 'learn'
                  ? 'hover:border-primary-blue'
                  : 'hover:border-cyan';
            return (
              <article
                key={division.id}
                className={`h-full relative overflow-hidden rounded-3xl bg-surface-container-low/75 border border-outline-variant p-7 backdrop-blur-xl flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1 ${hoverBorder}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 ${
                    division.id === 'sync'
                      ? 'card-aurora-ai opacity-70'
                      : division.id === 'space'
                        ? 'card-aurora-studio opacity-70'
                        : 'card-aurora-upcoming'
                  }`}
                />

                <div className="relative z-10 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                        isBlue
                          ? `bg-primary/15 border-primary-blue/40 ${accentText}`
                          : 'bg-secondary/20 border-violet/40 text-lavender-soft'
                      }`}
                    >
                      <DivisionIcon id={division.id} className="w-5 h-5" />
                    </span>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-on-surface-variant">
                      {division.status}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-[22px] font-semibold leading-[1.25] text-on-surface">
                      {division.name}
                    </h3>
                    <p className={`text-[14px] font-semibold ${accentText}`}>{division.subtitle}</p>
                  </div>

                  <p className="font-body text-[15px] leading-[1.6] text-on-surface-variant text-pretty">
                    {division.cardDescription}
                  </p>

                  {division.highlights && division.highlights.length > 0 && (
                    <p className="text-[13px] text-on-surface-variant/90 pt-1">
                      {division.highlights.join(' · ')}
                    </p>
                  )}
                </div>

                <footer className="relative z-10 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectDivision(division.id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-full bg-surface-container text-on-surface border border-outline-variant px-5 h-10 text-[14px] font-semibold transition-colors duration-200 ${hoverBorder} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap cursor-pointer`}
                  >
                    <span>{division.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            );
          })}
        </div>

        {/* Secondary Subdued Row: RESEARCH & OS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {HORIZON_DIVISIONS.map((division) => {
            const isBlue = division.accent === 'blue';
            return (
              <article
                key={division.id}
                className="h-full relative overflow-hidden rounded-3xl bg-surface-container-low/55 border border-outline-variant/80 p-7 backdrop-blur-xl flex flex-col justify-between gap-5 transition-colors duration-200 hover:border-outline"
              >
                <div aria-hidden="true" className="card-aurora-upcoming pointer-events-none absolute inset-0" />

                <div className="relative z-10 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2.5">
                      <DivisionIcon
                        id={division.id}
                        className={`w-5 h-5 ${isBlue ? 'text-tertiary-soft' : 'text-lavender-soft'}`}
                      />
                      <h3 className="font-title text-[18px] font-semibold text-on-surface">
                        {division.name}
                      </h3>
                    </span>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-on-surface-variant">
                      {division.status}
                    </span>
                  </div>

                  <p
                    className={`font-title text-[17px] font-semibold ${
                      isBlue ? 'text-primary-soft' : 'text-lavender-soft'
                    }`}
                  >
                    {division.subtitle}
                  </p>
                  <p className="font-body text-[15px] leading-[1.6] text-on-surface-variant text-pretty">
                    {division.cardDescription}
                  </p>
                </div>

                <footer className="relative z-10 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectDivision(division.id)}
                    className={`inline-flex items-center gap-1.5 text-[14px] font-semibold transition-colors duration-200 hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded-sm cursor-pointer ${
                      isBlue ? 'text-primary-soft' : 'text-lavender-soft'
                    }`}
                  >
                    <span>{division.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
