import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#explore', label: 'Explore' },
  { href: '#vision', label: 'Our Vision' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-surface/80 backdrop-blur-xl border-b border-outline-variant/80'
          : 'bg-surface/40 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded-md shrink-0 whitespace-nowrap"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark size="md" />
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-200 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-cyan after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#explore"
            className="inline-flex items-center justify-center rounded-full bg-primary hover:bg-primary-blue text-on-primary px-5 h-10 text-[14px] font-semibold transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan whitespace-nowrap shrink-0"
          >
            Explore Gevixa
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low/80 text-on-surface border border-outline-variant backdrop-blur-md transition-colors duration-200 hover:border-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan shrink-0"
        >
          {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu-drawer"
          className="md:hidden bg-surface-container-low/95 backdrop-blur-2xl border-b border-outline-variant px-6 py-6"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-[18px] font-semibold text-on-surface-variant hover:text-on-surface py-2.5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#explore"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center rounded-full bg-primary hover:bg-primary-blue text-on-primary px-6 py-3 text-[14px] font-semibold transition-colors"
              >
                Explore Gevixa
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
