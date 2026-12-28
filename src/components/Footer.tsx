import { ALL_DIVISIONS, type DivisionId } from '../data/divisions';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onSelectDivision: (id: DivisionId) => void;
}

export function Footer({ onSelectDivision }: FooterProps) {
  return (
    <footer className="border-t border-outline-variant/80 bg-surface-container-low/40 py-14">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="flex flex-col gap-3 max-w-xs">
            <a
              href="#home"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded-md w-fit"
            >
              <BrandMark size="sm" />
            </a>
            <p className="font-body text-[15px] text-on-surface-variant">Beyond Imagination.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
            <div className="flex flex-col gap-2.5">
              <span className="text-[12px] font-semibold text-on-surface uppercase tracking-[0.14em] mb-1">
                Explore
              </span>
              {ALL_DIVISIONS.map((division) => {
                const displayName = division.name
                  .split(' ')
                  .map((w) => (w === 'OS' || w === 'AI' ? w : w.charAt(0) + w.slice(1).toLowerCase()))
                  .join(' ');
                if (division.id === 'ai') {
                  return (
                    <a
                      key={division.id}
                      href="https://my-gevixa.vercel.app"
                      className="text-left text-[15px] text-on-surface-variant hover:text-on-surface transition-colors w-fit"
                    >
                      {displayName}
                    </a>
                  );
                }
                return (
                  <button
                    key={division.id}
                    type="button"
                    onClick={() => onSelectDivision(division.id)}
                    className="text-left text-[15px] text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer w-fit"
                  >
                    {displayName}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[12px] font-semibold text-on-surface uppercase tracking-[0.14em] mb-1">
                Company
              </span>
              <a href="#vision" className="text-[15px] text-on-surface-variant hover:text-on-surface transition-colors w-fit">
                Our Vision
              </a>
              <a href="#about" className="text-[15px] text-on-surface-variant hover:text-on-surface transition-colors w-fit">
                About
              </a>
              <a href="#contact" className="text-[15px] text-on-surface-variant hover:text-on-surface transition-colors w-fit">
                Contact
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[12px] font-semibold text-on-surface uppercase tracking-[0.14em] mb-1">
                Connect
              </span>
              <a href="#contact" className="text-[15px] text-on-surface-variant hover:text-on-surface transition-colors w-fit">
                X / Twitter
              </a>
              <a href="#contact" className="text-[15px] text-on-surface-variant hover:text-on-surface transition-colors w-fit">
                LinkedIn
              </a>
              <a href="#contact" className="text-[15px] text-on-surface-variant hover:text-on-surface transition-colors w-fit">
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-outline-variant/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[14px] text-on-surface-variant">© 2026 GEVIXA. All rights reserved.</p>
          <span className="text-[12px] font-semibold text-on-surface-variant uppercase tracking-[0.18em]">
            Imagine · Innovate · Create
          </span>
        </div>
      </div>
    </footer>
  );
}
