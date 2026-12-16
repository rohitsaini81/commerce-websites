import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
  theme: 'original' | 'unified';
  onThemeChange: (theme: 'original' | 'unified') => void;
}

const NAV_LINKS = [
  { href: '#departments', label: 'Departments' },
  { href: '#packages', label: 'Packages' },
  { href: '#booking', label: 'Home Collection' },
  { href: '#quality', label: 'Quality' },
  { href: '#locations', label: 'Locations' },
];

export function Header({ onBookClick, theme, onThemeChange }: HeaderProps) {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);
  const themeTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!themeMenuOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (!themeMenuRef.current?.contains(event.target as Node)) setThemeMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setThemeMenuOpen(false);
        themeTriggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [themeMenuOpen]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileAction = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-2 sm:gap-6">
        <div
          ref={themeMenuRef}
          className="relative shrink-0"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setThemeMenuOpen(false);
          }}
        >
          <button
            ref={themeTriggerRef}
            type="button"
            aria-label="SWLS DIAGNOSTIC — choose website theme"
            aria-expanded={themeMenuOpen}
            aria-controls="theme-options"
            onClick={() => setThemeMenuOpen((open) => !open)}
            className="inline-flex whitespace-nowrap leading-tight cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            <span className="font-display text-sm sm:text-lg font-extrabold tracking-wide text-blue-900">SWLS DIAGNOSTIC</span>
          </button>
          {themeMenuOpen && (
            <div id="theme-options" role="group" aria-label="Website theme" className="absolute left-0 top-full mt-4 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              <p className="px-3 py-2 text-xs font-medium text-slate-500">Choose theme</p>
              {([
                { value: 'original', label: 'Original' },
                { value: 'unified', label: 'Unified Blue' },
              ] as const).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={theme === option.value}
                  onClick={() => {
                    onThemeChange(option.value);
                    setThemeMenuOpen(false);
                    themeTriggerRef.current?.focus();
                  }}
                  className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium cursor-pointer ${theme === option.value ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}
                >
                  {option.label}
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
            className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 active:bg-blue-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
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
            className="w-full mt-2 py-2.5 px-4 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg text-center cursor-pointer"
          >
            Book Home Pickup
          </button>
        </div>
      ) : null}
    </header>
  );
}
