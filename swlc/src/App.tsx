import { useState } from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { Header } from './components/Header';
import { ClinicImage } from './components/ClinicImage';
import { DepartmentsSection } from './components/DepartmentsSection';
import { PackagesSection } from './components/PackagesSection';
import { BookingAndReportsSection } from './components/BookingAndReportsSection';
import { QualityAndLocationsSection } from './components/QualityAndLocationsSection';
import {
  HEALTH_PACKAGES,
  LAB_IMAGES,
  type HealthPackage,
} from './data/encoreData';

const PROOF_METRICS = [
  {
    value: '24×7',
    label: 'Automated Lab Operations',
    detail: 'Open all 365 days across Delhi-NCR & Saharanpur',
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

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    HEALTH_PACKAGES[0].id
  );
  const [customTestNote, setCustomTestNote] = useState<string>('');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header onBookClick={() => scrollToSection('booking')} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-10 pb-14 sm:pt-14 sm:pb-16 bg-slate-50">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Hero Content */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-blue-700 mb-4">
                    Est. 2015 · 24×7 Automated Pathology · Delhi-NCR &amp; Saharanpur
                  </p>

                  <h1 className="font-display text-[2.25rem] sm:text-[3rem] lg:text-[3.35rem] leading-[1.08] font-bold tracking-tight text-slate-950 text-balance mb-5">
                    Precision diagnostics and rapid pathology, around the clock.
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                    Encore Path Lab combines fully computerized diagnostic analyzers with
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
                      href="tel:+917017000831"
                      className="inline-flex items-center gap-1.5 font-mono tabular-nums font-medium text-slate-900 hover:text-blue-700 transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-blue-700" />
                      +91 7017000831
                    </a>
                    <span aria-hidden="true" className="text-slate-300">
                      /
                    </span>
                    <span className="font-mono tabular-nums text-slate-700">
                      +91 84103 43411
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span>Complete Health Package ₹1,800</span>
                  </div>
                </div>
              </div>

              {/* Right Hero Laboratory Photography */}
              <div className="lg:col-span-6 flex">
                <div className="w-full min-h-[280px] sm:min-h-[360px] lg:h-full border border-slate-200 rounded-xl overflow-hidden bg-slate-100">
                  <ClinicImage
                    src={LAB_IMAGES.heroLab}
                    alt="Encore Path Lab automated biochemistry and hematology diagnostic facility"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column Clinical Proof Strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PROOF_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="bg-white border border-slate-200 rounded-xl p-5"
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

        {/* Specialized Departments Bento */}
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
      <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-lg font-bold text-white">
                Encore Path Lab
              </p>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Automated 24×7 diagnostic and clinical pathology laboratory established in
                2015, serving patients and physicians across Delhi-NCR and Saharanpur.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <p className="font-semibold text-white mb-3">Quick Links</p>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="#departments" className="hover:text-white transition-colors">
                    Departments
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white transition-colors">
                    Health Packages
                  </a>
                </li>
                <li>
                  <a href="#booking" className="hover:text-white transition-colors">
                    Home Sample Collection
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-white transition-colors">
                    Lab Centers &amp; FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm text-slate-400">
              <p className="font-semibold text-white mb-3">Central Lab Address</p>
              <p className="leading-relaxed">
                Plot No. 67, Noble Enclave, Sector 18, Palam Vihar Extension, Gurugram,
                Delhi-NCR
              </p>
              <p className="font-mono tabular-nums text-slate-300 pt-1">
                +91 7017000831 · +91 84103 43411
              </p>
              <p className="font-mono text-xs text-slate-400">
                contact@encorepathlabs.com
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
            <p>© 2015–2026 Encore Path Lab. All rights reserved.</p>
            <p>24×7 Automated Pathology · Home Collection 8:00 AM – 8:00 PM</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
