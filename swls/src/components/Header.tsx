import { useState } from 'react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileAction = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-2 sm:gap-6">
        {/* Compact text wordmark keeps navigation clear; the full logo lives in the hero. */}
        <a
          href="#top"
          aria-label="SWLS DIAGNOSTIC home"
          className="inline-flex flex-col whitespace-nowrap shrink-0 leading-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          <span className="font-display text-sm sm:text-lg font-extrabold tracking-wide text-blue-900">SWLS DIAGNOSTIC</span>
        </a>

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

      <div className="border-t border-slate-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2 flex items-center justify-end gap-3">
          <label htmlFor="site-theme" className="text-xs font-medium text-slate-500">Website theme</label>
          <select
            id="site-theme"
            value={theme}
            onChange={(event) => onThemeChange(event.target.value === 'unified' ? 'unified' : 'original')}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 cursor-pointer"
          >
            <option value="original">Original</option>
            <option value="unified">Unified Blue</option>
          </select>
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
