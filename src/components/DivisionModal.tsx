import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { DivisionInfo } from '../data/divisions';
import { DivisionIcon } from './DivisionVisuals';

interface DivisionModalProps {
  division: DivisionInfo | null;
  onClose: () => void;
  onConnect: (division: DivisionInfo) => void;
}

export function DivisionModal({ division, onClose, onConnect }: DivisionModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!division) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [division, onClose]);

  if (!division) return null;

  const isLive = division.status === 'LIVE';
  const isBlue = division.accent === 'blue';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="division-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-surface/80 backdrop-blur-md"
    >
      <div className="modal-enter relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-3xl bg-surface-container-low border border-outline-variant p-7 sm:p-8 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                isBlue
                  ? 'bg-primary/15 border-primary-blue/40 text-tertiary-soft'
                  : 'bg-secondary/20 border-violet/40 text-lavender-soft'
              }`}
            >
              <DivisionIcon id={division.id} className="w-5 h-5" />
            </span>
            <span
              className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
                isLive ? (isBlue ? 'text-cyan' : 'text-lavender') : 'text-on-surface-variant'
              }`}
            >
              {division.status}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close division preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container border border-outline-variant text-on-surface hover:border-cyan transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <h3 id="division-modal-title" className="font-headline text-[28px] font-bold text-on-surface">
            {division.name}
          </h3>
          <p
            className={`font-title text-[18px] font-semibold ${
              isBlue ? 'text-tertiary-soft' : 'text-lavender-soft'
            }`}
          >
            {division.tagline}
          </p>
        </div>

        <p className="font-body text-[15px] leading-[1.6] text-on-surface-variant text-pretty">
          {division.modalBody}
        </p>

        {division.features.length > 0 && (
          <div className="pt-4 border-t border-outline-variant/60 flex flex-col gap-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-on-surface-variant">
              {division.featuresLabel || 'Capabilities'}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {division.features.map((feat) => (
                <li
                  key={feat.name}
                  className="rounded-2xl bg-surface-container/80 border border-outline-variant/70 px-4 py-3 flex flex-col gap-0.5"
                >
                  <span className="text-[14px] font-semibold text-on-surface">{feat.name}</span>
                  <span className="text-[12px] leading-[1.45] text-on-surface-variant">{feat.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full bg-surface-container border border-outline-variant hover:border-outline px-5 h-10 text-[14px] font-semibold text-on-surface transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onConnect(division)}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-6 h-10 text-[14px] font-semibold transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap cursor-pointer ${
              isBlue
                ? 'bg-primary hover:bg-primary-blue text-on-primary'
                : 'bg-secondary hover:bg-violet text-on-secondary'
            }`}
          >
            <span>Connect with this division</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
