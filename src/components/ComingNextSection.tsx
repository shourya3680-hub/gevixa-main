import { ArrowRight } from 'lucide-react';
import type { DivisionId } from '../data/divisions';
import { useReveal } from '../hooks/useReveal';

interface ComingNextSectionProps {
  onSelectDivision: (id: DivisionId) => void;
}

const HORIZON_ITEMS: { id: DivisionId; title: string; summary: string }[] = [
  {
    id: 'research',
    title: 'Gevixa Research',
    summary: 'Exploring emerging technologies, experiments, and forward-looking concepts.',
  },
  {
    id: 'os',
    title: 'Gevixa OS',
    summary: 'A future operating-system initiative shaping a new way forward.',
  },
];

export function ComingNextSection({ onSelectDivision }: ComingNextSectionProps) {
  const { ref, revealClass } = useReveal();

  return (
    <section ref={ref} className={`relative py-16 md:py-20 ${revealClass}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-surface-container-low/60 border border-outline-variant p-8 md:p-12 backdrop-blur-xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30 bg-violet/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-25 bg-primary-blue/30"
          />

          <div className="relative z-10 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <p className="text-[12px] font-semibold text-lavender-soft uppercase tracking-[0.18em]">
                  On the Horizon
                </p>
                <h2 className="font-headline text-[30px] sm:text-[36px] md:text-[40px] font-bold leading-[1.15] text-on-surface">
                  Coming Next
                </h2>
              </div>
              <p className="font-body text-[15px] leading-[1.6] text-on-surface-variant max-w-md">
                Early initiatives quietly taking shape inside the Gevixa ecosystem.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HORIZON_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectDivision(item.id)}
                  className="text-left rounded-2xl bg-surface/50 border border-outline-variant/70 p-6 backdrop-blur-md flex flex-col justify-between gap-4 transition-colors duration-200 hover:border-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan cursor-pointer group"
                >
                  <div className="flex flex-col gap-2.5 w-full">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-title text-[22px] font-semibold text-on-surface">
                        {item.title}
                      </h3>
                      <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-on-surface-variant shrink-0">
                        Coming Soon
                      </span>
                    </div>
                    <p className="font-body text-[15px] leading-[1.6] text-on-surface-variant">
                      {item.summary}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary-soft group-hover:text-on-surface transition-colors">
                    <span>Preview division</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
