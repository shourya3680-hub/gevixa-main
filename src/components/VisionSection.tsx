import { useReveal } from '../hooks/useReveal';

export function VisionSection() {
  const { ref, revealClass } = useReveal();

  return (
    <section id="vision" ref={ref} className={`relative py-24 md:py-28 overflow-hidden ${revealClass}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="aurora-orb-2 w-[480px] h-[480px] rounded-full blur-3xl opacity-35" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
        <p className="text-[12px] font-semibold text-lavender-soft uppercase tracking-[0.18em]">
          Our Philosophy
        </p>
        <h2 className="font-display text-[32px] sm:text-[44px] md:text-[56px] font-bold leading-[1.1] tracking-[-0.02em] text-on-surface text-balance">
          Think Beyond. Build Beyond.
        </h2>
        <p className="font-body text-[17px] md:text-[18px] leading-[1.6] text-on-surface-variant max-w-2xl text-pretty">
          We believe the future belongs to those who imagine differently, challenge limitations and turn ambitious ideas into meaningful experiences.
        </p>
      </div>
    </section>
  );
}
