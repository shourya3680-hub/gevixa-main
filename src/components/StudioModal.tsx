import { useEffect, useRef } from 'react';
import { Code2, Globe, MessageCircle, Monitor, Palette, PenTool, Phone, X } from 'lucide-react';

import { GEVIXA_CONTACT_PHONE, getTelHref, getWhatsAppHref } from '../config/contact';

const STUDIO_CONTACT_NUMBER = GEVIXA_CONTACT_PHONE;

const STUDIO_SERVICES = [
  {
    id: 'design',
    title: 'Website Design',
    description: 'Modern, visually appealing and professional website designs.',
    Icon: Monitor,
  },
  {
    id: 'development',
    title: 'Website Development',
    description: 'Responsive, functional and high-quality websites.',
    Icon: Code2,
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description: 'Clean interfaces and smooth user experiences.',
    Icon: PenTool,
  },
  {
    id: 'experiences',
    title: 'Digital Experiences',
    description:
      'Custom digital solutions designed to help brands establish and grow their online presence.',
    Icon: Globe,
  },
];

interface StudioModalProps {
  open: boolean;
  onClose: () => void;
}

export function StudioModal({ open, onClose }: StudioModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  if (!open) return null;

  const trimmedPhone = STUDIO_CONTACT_NUMBER.trim();
  const hasPhone = trimmedPhone.length > 0;
  const telHref = hasPhone ? getTelHref(trimmedPhone) : undefined;
  const whatsappHref = hasPhone
    ? getWhatsAppHref(
        trimmedPhone,
        "Hello GEVIXA Studio, I have a project in mind and I'd love to connect."
      )
    : undefined;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface/80 backdrop-blur-md"
    >
      <div className="modal-enter relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface-container-low/95 border border-outline-variant backdrop-blur-2xl shadow-2xl">
        <div aria-hidden="true" className="studio-modal-aura pointer-events-none absolute inset-0" />

        <div className="relative z-10 p-6 sm:p-8 md:p-10 flex flex-col gap-7">
          {/* Top Bar */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-2xl bg-secondary/20 border border-violet/40 flex items-center justify-center text-lavender-soft shrink-0">
                <Palette className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-lavender">
                  Live Division
                </span>
                <h2
                  id="studio-modal-heading"
                  className="font-headline text-[24px] sm:text-[28px] font-bold leading-tight text-on-surface tracking-wide"
                >
                  GEVIXA STUDIO
                </h2>
              </div>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close Gevixa Studio popup"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container/90 border border-outline-variant text-on-surface hover:border-cyan transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Headline & Description */}
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-[24px] sm:text-[30px] font-bold leading-[1.2] tracking-[-0.015em] text-primary-soft text-balance">
              Digital experiences that make brands stand out.
            </h3>
            <p className="font-body text-[15px] sm:text-[16px] leading-[1.65] text-on-surface-variant text-pretty">
              Gevixa Studio is a creative digital division of GEVIXA focused on building modern websites, thoughtful designs and engaging digital experiences for businesses and brands.
            </p>
          </div>

          {/* What We Offer */}
          <div className="pt-6 border-t border-outline-variant/70 flex flex-col gap-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-tertiary-soft">
              What We Offer
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {STUDIO_SERVICES.map(({ id, title, description, Icon }) => (
                <li
                  key={id}
                  className="rounded-2xl bg-surface/65 border border-outline-variant/80 p-4 sm:p-5 flex flex-col gap-2.5 transition-colors duration-200 hover:border-violet/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-surface-container border border-outline-variant/80 flex items-center justify-center text-tertiary-soft shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-title text-[16px] font-semibold text-on-surface">
                      {title}
                    </span>
                  </div>
                  <p className="font-body text-[14px] leading-[1.55] text-on-surface-variant">
                    {description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="pt-6 border-t border-outline-variant/70 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <h4 className="font-title text-[20px] sm:text-[22px] font-semibold leading-[1.3] text-on-surface text-balance">
                Have a project in mind? Let&apos;s build something great.
              </h4>
              {hasPhone ? (
                <p className="font-body text-[16px] font-semibold text-cyan tracking-wide tabular-nums">
                  {trimmedPhone}
                </p>
              ) : (
                <p className="font-body text-[14px] text-on-surface-variant">
                  Share your international phone number to display it here and enable direct calling and WhatsApp links.
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {hasPhone ? (
                <>
                  <a
                    href={telHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-blue text-on-primary px-6 h-12 text-[14px] font-semibold transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-secondary hover:bg-violet text-on-secondary px-6 h-12 text-[14px] font-semibold transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary/50 text-on-primary/70 px-6 h-12 text-[14px] font-semibold whitespace-nowrap cursor-not-allowed"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </button>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-secondary/50 text-on-secondary/70 px-6 h-12 text-[14px] font-semibold whitespace-nowrap cursor-not-allowed"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
