'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, PhoneCall, ShieldCheck } from './Icons';
import { Header, type SiteTheme } from './Header';
import { ClinicImage } from './ClinicImage';
import { DepartmentsSection } from './DepartmentsSection';
import { PackagesSection } from './PackagesSection';
import { BookingAndReportsSection } from './BookingAndReportsSection';
import { QualityAndLocationsSection } from './QualityAndLocationsSection';
import {
  BRAND_LOGO,
  HEALTH_PACKAGES,
  LAB_IMAGES,
  type HealthPackage,
} from '@/lib/syntrexData';

const PROOF_METRICS = [
  {
    value: '24×7',
    label: 'Automated Lab Operations',
    detail: 'Open all 365 days across Chandigarh, Gwalior & Delhi',
  },
  {
    value: '8 AM – 8 PM',
    label: 'Home & Office Pickup',
    detail: 'Blood, urine & stool collection at your doorstep',
  },
  {
    value: '5 Divisions',
    label: 'Specialized Pathology',
    detail: 'Biochemistry, Hematology, Microbiology, Serology, Histopathology',
  },
  {
    value: 'Same-Day',
    label: 'Free Digital Reports',
    detail: 'Verified by full-time resident MD Pathologist',
  },
];

export function SyntrexApp() {
  const [theme, setTheme] = useState<SiteTheme>('syntrex-yellow');

  useEffect(() => {
    try {
      const yellowDefaultApplied = localStorage.getItem(
        'syntrex-yellow-default-applied'
      );
      if (yellowDefaultApplied !== 'true') {
        localStorage.setItem('syntrex-theme', 'syntrex-yellow');
        localStorage.setItem('syntrex-yellow-default-applied', 'true');
        return;
      }

      const saved = localStorage.getItem('syntrex-theme');
      if (
        saved === 'syntrex-yellow' ||
        saved === 'syntrex' ||
        saved === 'original' ||
        saved === 'unified' ||
        saved === 'soft-dark' ||
        saved === 'blue-logo'
      ) {
        if (saved !== 'syntrex-yellow') {
          window.requestAnimationFrame(() => setTheme(saved));
        }
      }
    } catch {
      /* Storage may be unavailable. */
    }
  }, []);

  const changeTheme = (next: SiteTheme) => {
    setTheme(next);
    try {
      localStorage.setItem('syntrex-theme', next);
    } catch {
      /* Keep choice for this visit. */
    }
  };

  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    HEALTH_PACKAGES[0].id
  );
  const [customTestNote, setCustomTestNote] = useState<string>('');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'start',
      });
    }
  };

  const handleSelectPackage = (pkg: HealthPackage) => {
    setSelectedPackageId(pkg.id);
    setCustomTestNote('');
    scrollToSection('booking');
  };

  const handleBookDepartment = (departmentName: string) => {
    setSelectedPackageId('custom');
    setCustomTestNote(departmentName);
    scrollToSection('booking');
  };

  const isYellowBandTheme = theme === 'syntrex-yellow';

  return (
    <div
      data-theme={theme}
      id="top"
      className="min-h-screen flex flex-col bg-slate-50 text-slate-900"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:p-4"
      >
        Skip to content
      </a>
      <Header
        onBookClick={() => scrollToSection('booking')}
        theme={theme}
        onThemeChange={changeTheme}
      />

      <main id="main-content" className="flex-1">
        {/* Full-width yellow logo showcase strip for Syntrex Yellow theme */}
        {isYellowBandTheme ? (
          <div className="syntrex-logo-band">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <a
                href="#top"
                aria-label="SYNTREX DIAGNOSTICS home"
                className="inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#031d54]"
              >
                <img
                  src={BRAND_LOGO}
                  alt="SYNTREX DIAGNOSTICS"
                  className="w-56 sm:w-72 md:w-80 h-auto max-h-28 object-contain object-left"
                />
              </a>
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-[#031d54]">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#031d54]/20 px-3.5 py-2 shadow-xs">
                  <span
                    className="h-2 w-2 rounded-full bg-[#e60905] motion-safe:animate-pulse"
                    aria-hidden="true"
                  />
                  24×7 Automated Pathology Lab
                </span>
                <a
                  href="tel:+919812227667"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#031d54] text-white px-4 py-2 font-mono tabular-nums hover:bg-[#b90a01] transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  +91 9812227667
                </a>
              </div>
            </div>
          </div>
        ) : null}

        {/* Hero Section */}
        <section
          className={`brand-theme-hero relative overflow-hidden ${
            isYellowBandTheme
              ? 'pt-10 pb-14 sm:pt-14 sm:pb-20'
              : 'pt-12 pb-14 sm:pt-20 sm:pb-20'
          } bg-[radial-gradient(ellipse_at_top_right,_#ccfbf1_0%,_#eff6ff_35%,_#f8fafc_70%)]`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Hero Content */}
              <div className="animate-enter lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  {!isYellowBandTheme ? (
                    <a
                      href="#top"
                      aria-label="SYNTREX DIAGNOSTICS home"
                      className="inline-flex mb-5 sm:mb-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                    >
                      <img
                        src={BRAND_LOGO}
                        alt="SYNTREX DIAGNOSTICS"
                        className="w-64 sm:w-80 lg:w-[23rem] h-auto max-h-36 object-contain object-left"
                      />
                    </a>
                  ) : null}
                  <p className="hero-badge inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3 py-2 text-[10px] sm:text-xs font-semibold tracking-wide text-teal-800 mb-6">
                    <span
                      className="hero-badge-dot h-2 w-2 rounded-full bg-teal-500 motion-safe:animate-pulse"
                      aria-hidden="true"
                    />
                    24×7 Automated Pathology · Chandigarh, Gwalior &amp; Delhi
                  </p>

                  <h1 className="font-display text-[2.25rem] sm:text-[3rem] lg:text-[3.8rem] leading-[1.08] font-bold tracking-tight text-slate-950 text-balance mb-5">
                    Clarity for your health.
                    <br />
                    <span className="text-blue-700">Care around the clock.</span>
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                    SYNTREX DIAGNOSTICS combines fully computerized diagnostic analyzers with
                    a full-time resident pathologist to deliver accurate blood, urine, and
                    biopsy reports—available 24×7 with home sample collection from 8 AM to
                    8 PM.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => scrollToSection('booking')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 active:bg-blue-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Home Sample Pickup
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('packages')}
                      className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-800 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Browse Health Packages
                    </button>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
                    <a
                      href="tel:+919812227667"
                      className="inline-flex items-center gap-1.5 font-mono tabular-nums font-medium text-slate-900 hover:text-blue-700 transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-blue-700" />
                      +91 9812227667
                    </a>
                    <span aria-hidden="true" className="text-slate-300">
                      /
                    </span>
                    <span className="font-mono tabular-nums text-slate-700">
                      +91 9812227667
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span>Complete Health Package ₹1,800</span>
                  </div>
                </div>
              </div>

              {/* Hero image: show the facility and make service availability easy to scan. */}
              <div className="animate-enter-delayed lg:col-span-6 relative flex">
                <div className="w-full min-h-[280px] sm:min-h-[360px] lg:h-full border border-slate-200 rounded-[2rem] overflow-hidden bg-slate-100 shadow-2xl shadow-blue-950/10">
                  <ClinicImage
                    src={LAB_IMAGES.heroLab}
                    alt="SYNTREX DIAGNOSTICS automated biochemistry and hematology diagnostic facility"
                    className="w-full h-full"
                  />
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur-md">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <ShieldCheck className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Expert care. Every sample.
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Reports verified by our resident MD Pathologist
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column Clinical Proof Strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PROOF_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="metric-card bg-white/80 border border-white rounded-2xl p-6 shadow-sm backdrop-blur-sm"
                >
                  <p className="font-mono text-2xl font-bold tabular-nums text-slate-950 mb-1">
                    {item.value}
                  </p>
                  <p className="font-display text-sm font-semibold text-slate-900">
                    {item.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Patient journey: explain the home collection process before showing services. */}
        <section
          aria-labelledby="journey-heading"
          className="border-y border-slate-200/70 bg-white py-10"
        >
          <div className="mx-auto grid max-w-[1200px] gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:items-center">
            <div>
              <p className="journey-eyebrow mb-2 text-xs font-semibold uppercase tracking-widest text-teal-700">
                Care made simple
              </p>
              <h2 id="journey-heading" className="text-2xl font-bold tracking-tight">
                Your health, on your terms.
              </h2>
            </div>
            {[
              ['01', 'Choose your tests', 'Explore packages or request a specific test.'],
              ['02', 'We come to you', 'Schedule home collection, 8 AM to 8 PM.'],
              ['03', 'Access your reports', 'Receive your verified digital results.'],
            ].map(([number, title, description]) => (
              <div key={number} className="flex items-start gap-4">
                <span className="journey-step-badge rounded-xl bg-blue-50 px-3 py-2 font-mono text-sm font-semibold text-blue-700">
                  {number}
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services: let patients explore divisions and prefill a relevant booking. */}
        <DepartmentsSection onBookDepartment={handleBookDepartment} />

        {/* Health Packages & Pricing */}
        <PackagesSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />

        {/* Home Collection Scheduling & Digital Report Lookup */}
        <BookingAndReportsSection
          selectedPackageId={selectedPackageId}
          customTestNote={customTestNote}
          onChangeSelectedPackage={setSelectedPackageId}
        />

        {/* Quality Assurance, Locations & Patient FAQs */}
        <QualityAndLocationsSection />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-slate-100 text-slate-700 border-t border-slate-200">
        {isYellowBandTheme ? (
          <div className="syntrex-footer-logo-band">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <a
                href="#top"
                aria-label="SYNTREX DIAGNOSTICS home"
                className="inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#031d54]"
              >
                <img
                  src={BRAND_LOGO}
                  alt="SYNTREX DIAGNOSTICS"
                  className="w-56 sm:w-64 h-auto object-contain"
                />
              </a>
              <div className="flex flex-wrap items-center gap-4">
                <p className="text-sm font-semibold text-[#031d54]">
                  Home sample collection · 8:00 AM – 8:00 PM
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('booking')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#031d54] hover:bg-[#b90a01] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Book Home Pickup
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <div className="syntrex-footer-body max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
            <div className="md:col-span-5 space-y-3">
              {!isYellowBandTheme ? (
                <a
                  href="#top"
                  aria-label="SYNTREX DIAGNOSTICS home"
                  className="inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                >
                  <img
                    src={BRAND_LOGO}
                    alt="SYNTREX DIAGNOSTICS"
                    className="w-60 sm:w-64 h-auto object-contain"
                  />
                </a>
              ) : (
                <p className="font-display text-lg font-bold tracking-wide text-blue-950">
                  SYNTREX DIAGNOSTICS
                </p>
              )}
              <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
                Automated 24×7 diagnostic and clinical pathology laboratory serving patients
                and physicians across Chandigarh, Gwalior, and Delhi.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <p className="font-semibold text-blue-950 mb-3">Quick Links</p>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <a href="#departments" className="hover:text-blue-700 transition-colors">
                    Departments
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-blue-700 transition-colors">
                    Health Packages
                  </a>
                </li>
                <li>
                  <a href="#booking" className="hover:text-blue-700 transition-colors">
                    Home Sample Collection
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-blue-700 transition-colors">
                    Lab Centers &amp; FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm text-slate-600">
              <p className="font-semibold text-blue-950 mb-3">Service Locations</p>
              <p className="leading-relaxed">Chandigarh, Gwalior, and Delhi</p>
              <p className="font-mono tabular-nums text-slate-700 pt-1">
                +91 9812227667 · +91 9812227667
              </p>
              <a
                href="mailto:syntrexdiagnostics@gmail.com"
                className="inline-block font-mono text-xs text-slate-600 hover:text-blue-700 transition-colors"
              >
                syntrexdiagnostics@gmail.com
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
            <p>© 2015–2026 SYNTREX DIAGNOSTICS. All rights reserved.</p>
            <p>24×7 Automated Pathology · Home Collection 8:00 AM – 8:00 PM</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
