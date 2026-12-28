'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from './Icons';

export type SiteTheme = 'syntrex-yellow' | 'syntrex' | 'original' | 'unified' | 'soft-dark' | 'blue-logo';

interface HeaderProps {
  onBookClick: () => void;
  theme: SiteTheme;
  onThemeChange: (theme: SiteTheme) => void;
}

const NAV_LINKS = [
  { href: '#departments', label: 'Departments' },
  { href: '#packages', label: 'Packages' },
  { href: '#booking', label: 'Home Collection' },
  { href: '#quality', label: 'Quality' },
  { href: '#locations', label: 'Locations' },
];

export function Header({ onBookClick, theme, onThemeChange }: HeaderProps) {
  const [themeOpen, setThemeOpen] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!themeOpen) return;
    const outside = (event: PointerEvent) => {
      if (!themeRef.current?.contains(event.target as Node)) setThemeOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setThemeOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [themeOpen]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileAction = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-2 sm:gap-6">
        <div
          ref={themeRef}
          className="relative shrink-0"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setThemeOpen(false);
            }
          }}
        >
          <button
            ref={triggerRef}
            type="button"
            aria-label="SYNTREX DIAGNOSTICS — choose theme"
            aria-expanded={themeOpen}
            aria-controls="theme-options"
            // onClick={() => setThemeOpen((open) => !open)}
            className="brand-logo-color font-display text-sm sm:text-lg font-extrabold tracking-wide text-blue-900 whitespace-nowrap cursor-pointer"
          >
            SYNTREX <span className="brand-logo-sub">DIAGNOSTICS</span>
          </button>
          {themeOpen && (
            <div
              id="theme-options"
              role="group"
              aria-label="Website theme"
              className="absolute left-0 top-full mt-4 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
            >
              <p className="px-3 py-2 text-xs text-slate-500">Choose theme</p>
              {(
                [
                  { value: 'syntrex-yellow', label: 'Syntrex Yellow', detail: 'Yellow logo blobs' },
                  { value: 'syntrex', label: 'Syntrex Brand', detail: 'Default · Navy, red & solar accents' },
                  { value: 'unified', label: 'Unified Blue', detail: 'Cool diagnostic blue' },
                  { value: 'soft-dark', label: 'Soft Dark', detail: 'Deep navy & solar accents' },
                  { value: 'original', label: 'Original', detail: 'Classic website' },
                  { value: 'blue-logo', label: 'Blue Logo', detail: 'Logo purple accents' },
                ] as const
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={theme === option.value}
                  onClick={() => {
                    onThemeChange(option.value);
                    setThemeOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`block w-full rounded-lg px-3 py-2.5 text-left cursor-pointer ${
                    theme === option.value
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="block text-sm font-semibold">{option.label}</span>
                  <span className="block text-xs opacity-95 mt-0.5">{option.detail}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Zone 2: 5 clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-slate-950 hover:underline underline-offset-4 decoration-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action button (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="brand-logo-button px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 active:bg-blue-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Book Home Pickup
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible mobile drawer */}
      {mobileMenuOpen ? (
        <div className="animate-enter lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950 rounded-md"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleMobileAction}
            className="brand-logo-button w-full mt-2 py-2.5 px-4 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg text-center cursor-pointer"
          >
            Book Home Pickup
          </button>
        </div>
      ) : null}
    </header>
  );
}
