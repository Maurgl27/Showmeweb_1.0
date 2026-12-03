import { useState } from 'react';
import { Menu, X, Globe, ArrowUpRight } from 'lucide-react';
import type { Language, SiteContent } from '../data/content';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  t: SiteContent['nav'];
}

export function SatelliteLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g
        transform="translate(32 32) rotate(-45)"
        stroke="#9EFF34"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="-6" y="-6" width="12" height="12" rx="2" fill="#062122" />
        <rect x="-23" y="-5" width="13" height="10" rx="1.5" />
        <line x1="-16.5" y1="-5" x2="-16.5" y2="5" />
        <line x1="-23" y1="0" x2="-10" y2="0" />
        <rect x="10" y="-5" width="13" height="10" rx="1.5" />
        <line x1="16.5" y1="-5" x2="16.5" y2="5" />
        <line x1="10" y1="0" x2="23" y2="0" />
        <line x1="-10" y1="0" x2="-6" y2="0" />
        <line x1="6" y1="0" x2="10" y2="0" />
        <path d="M-4.5 11 A6.5 6.5 0 0 0 4.5 11" stroke="#B6FF67" />
        <path d="M-9 16 A12 12 0 0 0 9 16" stroke="#B6FF67" opacity="0.7" />
      </g>
    </svg>
  );
}

export function Navbar({ lang, onToggleLang, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: t.services },
    { href: '#portfolio', label: t.portfolio },
    { href: '#team', label: t.about },
    { href: '#blog', label: t.blog },
    { href: '#resources', label: t.resources },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-[#1a5354]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="ShowMeWhere Home"
        >
          <SatelliteLogo className="h-8 w-8 transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-[var(--font-display)] text-xl font-bold tracking-[-0.04em] text-[#F4E0D9] uppercase sm:text-2xl">
            SHOWMEWHERE
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#F4E0D9]/90 transition-colors hover:text-[#9EFF34]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 lg:flex">
          <div
            className="inline-flex items-center rounded-full border border-hairline bg-[#062122]/60 p-0.5 text-xs"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-[#9EFF34]" />
            <button
              type="button"
              onClick={() => onToggleLang('es')}
              className={`cursor-pointer rounded-full px-2.5 py-1 font-semibold transition-colors ${
                lang === 'es'
                  ? 'bg-[#9EFF34] text-[#062122]'
                  : 'text-[#F4E0D9]/80 hover:text-[#F4E0D9]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`cursor-pointer rounded-full px-2.5 py-1 font-semibold transition-colors ${
                lang === 'en'
                  ? 'bg-[#9EFF34] text-[#062122]'
                  : 'text-[#F4E0D9]/80 hover:text-[#F4E0D9]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#9EFF34] px-4 py-2 text-sm font-semibold text-[#062122] transition-all hover:bg-[#F4E0D9] hover:text-[#062122]"
          >
            {t.cta}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => onToggleLang(lang === 'es' ? 'en' : 'es')}
            className="inline-flex items-center gap-1 rounded-full border border-hairline bg-[#062122]/70 px-3 py-1.5 text-xs font-semibold text-[#9EFF34]"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5" />
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-[#F4E0D9] hover:border-[#9EFF34] hover:text-[#9EFF34]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-hairline bg-[#062122] px-4 py-5 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-transparent px-3 py-2 text-base text-[#F4E0D9] transition-colors hover:border-hairline hover:bg-[#1a5354]/40 hover:text-[#9EFF34]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#9EFF34] px-5 py-2.5 text-sm font-semibold text-[#062122]"
            >
              {t.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
