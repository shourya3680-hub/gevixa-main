import { useState } from 'react';
import { EXPERIENCE_NODES, type ExperienceNodeId } from '../data/divisions';
import { useReveal } from '../hooks/useReveal';
import { DivisionIcon } from './DivisionVisuals';

const SVG_NODES: Record<
  ExperienceNodeId,
  { cx: number; cy: number; label: string; fontSize: number; baseLineStroke: string; dashed: boolean }
> = {
  ai: { cx: 76, cy: 52, label: 'AI', fontSize: 11, baseLineStroke: '#38BDF8', dashed: false },
  studio: { cx: 324, cy: 52, label: 'Studio', fontSize: 11, baseLineStroke: '#C084FC', dashed: false },
  research: { cx: 76, cy: 168, label: 'Research', fontSize: 10, baseLineStroke: '#3975F6', dashed: true },
  os: { cx: 324, cy: 168, label: 'OS', fontSize: 11, baseLineStroke: '#8055F7', dashed: true },
};

export function ExperienceSection() {
  const { ref, revealClass } = useReveal();
  const [activeId, setActiveId] = useState<ExperienceNodeId>('ai');
  const activeNode = EXPERIENCE_NODES.find((node) => node.id === activeId) ?? EXPERIENCE_NODES[0];

  return (
    <section id="about" ref={ref} className={`relative py-24 md:py-28 ${revealClass}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Editorial & Interactive Ecosystem Selector */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <p className="text-[12px] font-semibold text-tertiary-soft uppercase tracking-[0.18em]">
                The Gevixa Experience
              </p>
              <h2 className="font-headline text-[30px] sm:text-[36px] md:text-[40px] font-bold leading-[1.15] tracking-[-0.015em] text-on-surface text-balance">
                Connected by one ecosystem.
              </h2>
              <p className="font-body text-[15px] leading-[1.6] text-on-surface-variant max-w-prose">
                Every division under Gevixa plays a distinct role—from live intelligence and digital craft today to the research and platform foundations of tomorrow.
              </p>
            </div>

            <div className="flex flex-col gap-3" role="tablist" aria-label="Gevixa ecosystem connections">
              {EXPERIENCE_NODES.map((node) => {
                const isSelected = node.id === activeId;
                const iconColor =
                  node.id === 'ai'
                    ? 'text-tertiary-soft'
                    : node.id === 'studio'
                      ? 'text-lavender-soft'
                      : node.id === 'research'
                        ? 'text-primary-soft'
                        : 'text-secondary-soft';

                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(node.id)}
                    className={`text-left rounded-2xl px-5 py-4 flex items-center justify-between gap-4 border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan cursor-pointer ${
                      isSelected
                        ? 'bg-surface-container border-primary-blue/70'
                        : 'bg-surface-container-low/60 border-outline-variant hover:border-outline'
                    }`}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-title text-[18px] font-semibold text-on-surface">
                        {node.title}
                      </span>
                      <span className="font-body text-[15px] text-on-surface-variant">
                        {node.summary}
                      </span>
                    </div>
                    <DivisionIcon id={node.id} className={`w-5 h-5 shrink-0 ${iconColor}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Connected Ecosystem Constellation Map */}
          <div className="lg:col-span-6">
            <div className="relative h-full rounded-3xl bg-surface-container-low/80 border border-outline-variant p-8 md:p-10 backdrop-blur-xl overflow-hidden min-h-[380px] flex flex-col justify-between gap-6">
              <div
                aria-hidden="true"
                className="aurora-orb-1 absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-40"
              />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="text-[12px] font-semibold text-on-surface-variant uppercase tracking-[0.16em]">
                  Ecosystem Map
                </span>
                <span
                  className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
                    activeNode.status === 'LIVE DIVISION' ? 'text-cyan' : 'text-on-surface-variant'
                  }`}
                >
                  {activeNode.status}
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-center py-4">
                <svg viewBox="0 0 400 220" className="w-full max-w-md h-auto" fill="none" role="group" aria-label="Interactive ecosystem diagram">
                  {/* Connection Lines from Parent Hub */}
                  {EXPERIENCE_NODES.map((node) => {
                    const cfg = SVG_NODES[node.id];
                    const isSelected = node.id === activeId;
                    return (
                      <line
                        key={`line-${node.id}`}
                        x1="200"
                        y1="110"
                        x2={cfg.cx}
                        y2={cfg.cy}
                        stroke={isSelected ? '#38BDF8' : cfg.baseLineStroke}
                        strokeOpacity={isSelected ? 0.95 : cfg.dashed ? 0.3 : 0.45}
                        strokeWidth={isSelected ? 2.2 : 1.5}
                        strokeDasharray={cfg.dashed ? '4 4' : undefined}
                        className="transition-all duration-200"
                      />
                    );
                  })}

                  {/* Center Parent Hub: GEVIXA */}
                  <circle cx="200" cy="110" r="36" fill="#111827" stroke="#3975F6" strokeWidth="1.8" />
                  <text
                    x="200"
                    y="114"
                    textAnchor="middle"
                    fill="#EFF0FF"
                    fontFamily="Archivo, sans-serif"
                    fontSize="12"
                    fontWeight="700"
                    letterSpacing="2"
                  >
                    GEVIXA
                  </text>

                  {/* Interactive Division Nodes */}
                  {EXPERIENCE_NODES.map((node) => {
                    const cfg = SVG_NODES[node.id];
                    const isSelected = node.id === activeId;
                    const strokeColor = isSelected
                      ? '#38BDF8'
                      : node.id === 'ai' || node.id === 'studio'
                        ? '#8055F7'
                        : '#434653';
                    const isLive = node.status === 'LIVE DIVISION';
                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${node.title}`}
                        onClick={() => setActiveId(node.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveId(node.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        {isSelected && (
                          <circle
                            cx={cfg.cx}
                            cy={cfg.cy}
                            r="30"
                            fill="#38BDF8"
                            fillOpacity="0.1"
                          />
                        )}
                        <circle
                          cx={cfg.cx}
                          cy={cfg.cy}
                          r="24"
                          fill={isLive || isSelected ? '#181B27' : '#111827'}
                          stroke={strokeColor}
                          strokeWidth={isSelected ? 2.5 : 1.5}
                          className="transition-all duration-200"
                        />
                        <text
                          x={cfg.cx}
                          y={cfg.cy + 4}
                          textAnchor="middle"
                          fill={isLive || isSelected ? '#EFF0FF' : '#A8AABA'}
                          fontFamily="Archivo, sans-serif"
                          fontSize={cfg.fontSize}
                          fontWeight="600"
                        >
                          {cfg.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="relative z-10 border-t border-outline-variant/80 pt-5 flex flex-col gap-1.5">
                <h3 className="font-title text-[22px] font-semibold text-on-surface">
                  {activeNode.title}
                </h3>
                <p className="font-body text-[15px] leading-[1.6] text-on-surface-variant">
                  {activeNode.detailCopy}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
