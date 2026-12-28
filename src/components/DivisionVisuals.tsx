import { BrainCircuit, FlaskConical, GraduationCap, Layers, LayoutGrid, Palette, Smartphone } from 'lucide-react';
import type { DivisionId } from '../data/divisions';

export function DivisionIcon({ id, className = 'w-6 h-6' }: { id: DivisionId; className?: string }) {
  switch (id) {
    case 'ai':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'studio':
      return <Palette className={className} aria-hidden="true" />;
    case 'sync':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'space':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'learn':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'research':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'os':
      return <Layers className={className} aria-hidden="true" />;
  }
}

export function AiVisual() {
  return (
    <div className="relative h-40 rounded-2xl bg-surface/60 border border-outline-variant/80 overflow-hidden flex items-center justify-center p-6">
      <svg viewBox="0 0 360 120" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="90" cy="60" r="38" stroke="#3975F6" strokeOpacity="0.35" strokeWidth="1.2" />
        <circle cx="180" cy="60" r="48" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
        <circle cx="270" cy="60" r="38" stroke="#3975F6" strokeOpacity="0.35" strokeWidth="1.2" />
        <path d="M90 60 C130 22, 230 98, 270 60" stroke="#38BDF8" strokeWidth="1.6" strokeOpacity="0.75" />
        <path d="M90 60 C130 98, 230 22, 270 60" stroke="#3975F6" strokeWidth="1.6" strokeOpacity="0.75" />
        <circle cx="180" cy="60" r="8" fill="#38BDF8" />
        <circle cx="90" cy="60" r="4.5" fill="#3975F6" />
        <circle cx="270" cy="60" r="4.5" fill="#3975F6" />
      </svg>
    </div>
  );
}

export function StudioVisual() {
  return (
    <div className="relative h-40 rounded-2xl bg-surface/60 border border-outline-variant/80 overflow-hidden flex items-center justify-center p-6">
      <svg viewBox="0 0 360 120" className="w-full h-full" fill="none" aria-hidden="true">
        <rect x="64" y="22" width="110" height="76" rx="14" stroke="#8055F7" strokeOpacity="0.55" strokeWidth="1.5" />
        <rect
          x="130"
          y="14"
          width="110"
          height="92"
          rx="16"
          fill="#8055F7"
          fillOpacity="0.08"
          stroke="#C084FC"
          strokeOpacity="0.75"
          strokeWidth="1.5"
        />
        <rect x="196" y="30" width="100" height="60" rx="12" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.4" />
        <circle cx="185" cy="60" r="7" fill="#C084FC" />
      </svg>
    </div>
  );
}
