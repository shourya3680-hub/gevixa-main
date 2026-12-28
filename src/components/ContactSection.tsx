import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  GEVIXA_CONTACT_EMAIL,
  GEVIXA_CONTACT_PHONE,
  getMailtoHref,
  getWhatsAppHref,
} from '../config/contact';
import { DIVISIONS, type DivisionId } from '../data/divisions';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  selectedDivision: DivisionId | null;
  onClearDivision: () => void;
}

export function ContactSection({ selectedDivision, onClearDivision }: ContactSectionProps) {
  const { ref, revealClass } = useReveal();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<'form' | 'choose'>('form');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const activeDivision = selectedDivision ? DIVISIONS[selectedDivision] : null;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setStep('choose');
  };

  const handleReset = () => {
    setStep('form');
    setError(null);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setCopiedEmail(false);
    onClearDivision();
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(GEVIXA_CONTACT_EMAIL);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = GEVIXA_CONTACT_EMAIL;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
        copyTimerRef.current = null;
      }, 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedPhone = phone.trim();
  const trimmedMessage = message.trim();

  const detailLines = [
    activeDivision ? `Division: ${activeDivision.name}` : null,
    `Name: ${trimmedName}`,
    `Email: ${trimmedEmail}`,
    trimmedPhone ? `Phone: ${trimmedPhone}` : null,
    '',
    'Message:',
    trimmedMessage,
  ].filter((line): line is string => line !== null);

  const emailSubject = activeDivision
    ? `GEVIXA ${activeDivision.shortLabel} Inquiry — ${trimmedName}`
    : `GEVIXA Inquiry — ${trimmedName}`;

  const emailBody = `Hello GEVIXA Team,\n\n${detailLines.join('\n')}`;
  const whatsappText = `Hello GEVIXA Team,\n\n${detailLines.join('\n')}`;

  const mailtoHref = getMailtoHref(GEVIXA_CONTACT_EMAIL, emailSubject, emailBody);
  const whatsappHref = getWhatsAppHref(GEVIXA_CONTACT_PHONE, whatsappText);

  return (
    <section id="contact" ref={ref} className={`relative py-24 md:py-28 overflow-hidden ${revealClass}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="aurora-orb-1 w-[520px] h-[520px] rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="rounded-3xl bg-surface-container-low/85 border border-outline-variant p-8 md:p-12 backdrop-blur-xl flex flex-col gap-8">
          <div className="text-center flex flex-col items-center gap-4">
            <h2 className="font-display text-[32px] sm:text-[44px] md:text-[56px] font-bold leading-[1.1] tracking-[-0.02em] text-on-surface text-balance">
              {step === 'choose'
                ? 'Choose how to connect with GEVIXA'
                : "Have an idea? Let's create beyond."}
            </h2>
            <p className="font-body text-[17px] md:text-[18px] leading-[1.6] text-on-surface-variant max-w-2xl text-pretty">
              {step === 'choose'
                ? 'Pick Email or WhatsApp below—your inquiry details are already filled in and ready to send.'
                : "Whether you're exploring possibilities, building something new or looking to collaborate, we'd love to hear from you."}
            </p>
          </div>

          {activeDivision && step === 'form' && (
            <div className="flex items-center justify-between gap-4 rounded-xl bg-surface/70 border border-outline-variant px-4 py-3 text-[14px]">
              <span className="text-on-surface-variant">
                Inquiry division:{' '}
                <strong className="font-semibold text-on-surface">{activeDivision.name}</strong>
              </span>
              <button
                type="button"
                onClick={onClearDivision}
                aria-label="Clear selected division"
                className="inline-flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {step === 'choose' ? (
            <div className="modal-enter flex flex-col gap-6">
              {/* Submitted Summary */}
              <div className="rounded-2xl bg-surface/65 border border-outline-variant/80 p-5 sm:p-6 flex flex-col gap-3">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-on-surface-variant">
                  Your Inquiry Summary
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-on-surface-variant">
                  <span className="font-semibold text-on-surface">{trimmedName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{trimmedEmail}</span>
                  {trimmedPhone && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{trimmedPhone}</span>
                    </>
                  )}
                  {activeDivision && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-tertiary-soft">{activeDivision.name}</span>
                    </>
                  )}
                </div>
                <p className="font-body text-[15px] leading-[1.6] text-on-surface-variant whitespace-pre-line pt-1">
                  {trimmedMessage}
                </p>
              </div>

              {/* Channel Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                {/* Email Card */}
                <div className="rounded-2xl bg-surface/70 border border-outline-variant p-6 flex flex-col justify-between gap-5 transition-colors duration-200 hover:border-cyan">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-primary/15 border border-primary-blue/40 flex items-center justify-center text-tertiary-soft shrink-0">
                        <Mail className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-title text-[18px] font-semibold text-on-surface">
                          Send via Email
                        </h3>
                        <p className="text-[13px] text-on-surface-variant break-all">
                          {GEVIXA_CONTACT_EMAIL}
                        </p>
                      </div>
                    </div>
                    <p className="font-body text-[14px] leading-[1.55] text-on-surface-variant">
                      Opens your email app with your subject and message ready to send.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <a
                      href={mailtoHref}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-blue text-on-primary px-5 h-11 text-[14px] font-semibold transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open Mail</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-container border border-outline-variant hover:border-cyan px-4 h-11 text-[14px] font-semibold text-on-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-4 h-4 text-cyan" aria-hidden="true" />
                          <span className="text-cyan">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* WhatsApp Card */}
                <div className="rounded-2xl bg-surface/70 border border-outline-variant p-6 flex flex-col justify-between gap-5 transition-colors duration-200 hover:border-violet">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-secondary/20 border border-violet/40 flex items-center justify-center text-lavender-soft shrink-0">
                        <MessageCircle className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-title text-[18px] font-semibold text-on-surface">
                          Send via WhatsApp
                        </h3>
                        <p className="text-[13px] text-on-surface-variant tabular-nums">
                          {GEVIXA_CONTACT_PHONE}
                        </p>
                      </div>
                    </div>
                    <p className="font-body text-[14px] leading-[1.55] text-on-surface-variant">
                      Opens WhatsApp directly with your formatted inquiry pre-filled.
                    </p>
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-secondary hover:bg-violet text-on-secondary px-5 h-11 text-[14px] font-semibold transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Utility Controls */}
              <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Edit details</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[14px] font-semibold text-primary-soft hover:text-on-surface transition-colors cursor-pointer"
                >
                  Send a new message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <label className="flex flex-col gap-2">
                <span className="text-[14px] font-semibold text-on-surface">Name</span>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-surface/70 border border-outline-variant px-4 py-3 text-[15px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-cyan focus:ring-1 focus:ring-cyan focus:outline-none transition-colors duration-200"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-[14px] font-semibold text-on-surface">Email</span>
                <div className="relative flex items-center">
                  <Mail
                    aria-hidden="true"
                    className="w-4 h-4 absolute left-4 text-on-surface-variant pointer-events-none"
                  />
                  <input
                    id="contact-email"
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl bg-surface/70 border border-outline-variant pl-11 pr-4 py-3 text-[15px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-cyan focus:ring-1 focus:ring-cyan focus:outline-none transition-colors duration-200"
                  />
                </div>
              </label>

              <label className="md:col-span-2 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-semibold text-on-surface">Phone Number</span>
                  <span className="text-[12px] text-on-surface-variant">Optional</span>
                </div>
                <div className="relative flex items-center">
                  <Phone
                    aria-hidden="true"
                    className="w-4 h-4 absolute left-4 text-on-surface-variant pointer-events-none"
                  />
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    className="w-full rounded-xl bg-surface/70 border border-outline-variant pl-11 pr-4 py-3 text-[15px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-cyan focus:ring-1 focus:ring-cyan focus:outline-none transition-colors duration-200 tabular-nums"
                  />
                </div>
              </label>

              <label className="md:col-span-2 flex flex-col gap-2">
                <span className="text-[14px] font-semibold text-on-surface">Message</span>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Tell us what you're imagining or exploring..."
                  className="w-full rounded-xl bg-surface/70 border border-outline-variant px-4 py-3 text-[15px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-cyan focus:ring-1 focus:ring-cyan focus:outline-none transition-colors duration-200 resize-none"
                />
              </label>

              <div className="md:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                {error ? (
                  <p role="alert" className="text-[14px] text-lavender-soft">
                    {error}
                  </p>
                ) : (
                  <span aria-hidden="true" className="hidden sm:block" />
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto sm:ml-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-blue text-on-primary px-7 h-12 text-[14px] font-semibold transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap cursor-pointer"
                >
                  <span>Connect with Gevixa</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
