'use client';

import { useState } from 'react';
import { ChevronDown, MapPin, Phone, ShieldCheck } from './Icons';
import { FAQS, LAB_CENTERS, LAB_IMAGES } from '@/lib/syntrexData';
import { ClinicImage } from './ClinicImage';

export function QualityAndLocationsSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  return (
    <>
      {/* Quality & Pathologist Oversight */}
      <section id="quality" className="py-20 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-blue-700 mb-3">
                  Established 2015 · Pathologist-Led Accuracy
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance mb-4">
                  Full-time MD Pathologist oversight on every specimen.
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  SYNTREX DIAGNOSTICS is built as an end-to-end automated diagnostic facility—not
                  a third-party collection counter. Experienced medical laboratory
                  technologists and a full-time pathologist supervise calibration,
                  microscopy, and international quality assurance protocols around the clock.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <ShieldCheck className="w-5 h-5 text-blue-700 mb-2.5" />
                  <h3 className="font-display text-base font-semibold text-slate-950 mb-1">
                    Computerized Automation
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Barcoded specimen routing eliminates manual transcription errors from
                    phlebotomy to report sign-off.
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <ShieldCheck className="w-5 h-5 text-teal-700 mb-2.5" />
                  <h3 className="font-display text-base font-semibold text-slate-950 mb-1">
                    Free Email Reporting
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Verified digital PDF reports are dispatched directly to your registered
                    email and phone without extra charges.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              <div className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col">
                <div className="h-56 sm:h-64 lg:flex-1 overflow-hidden">
                  <ClinicImage
                    src={LAB_IMAGES.pathologist}
                    alt="Full-time pathologist examining histopathology and hematology slides under a clinical microscope"
                    className="w-full h-full"
                  />
                </div>
                <div className="p-4 border-t border-slate-200">
                  <p className="text-xs font-mono text-slate-500">Microscopy &amp; Sign-Off</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    Resident Pathologist Validation
                  </p>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col">
                <div className="h-56 sm:h-64 lg:flex-1 overflow-hidden">
                  <ClinicImage
                    src={LAB_IMAGES.homeCollection}
                    alt="Sterile single-use home sample collection tray with barcoded vacutainer tubes"
                    className="w-full h-full"
                  />
                </div>
                <div className="p-4 border-t border-slate-200">
                  <p className="text-xs font-mono text-slate-500">8:00 AM – 8:00 PM Daily</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    Sterile Doorstep Phlebotomy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations & FAQs */}
      <section id="locations" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-700 mb-3">
              Laboratory Network · Chandigarh, Gwalior &amp; Delhi
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Visit our 24×7 processing hubs or schedule a home collection.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {LAB_CENTERS.map((center) => (
              <article
                key={center.id}
                className="border border-slate-200 rounded-xl p-6 sm:p-8 bg-slate-50/50 flex flex-col justify-between gap-6"
              >
                <div>
                  <p className="text-xs font-mono text-blue-700 mb-1.5">
                    {center.region}
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-950 mb-3">
                    {center.title}
                  </h3>
                  <p className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed mb-4">
                    <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                    <span>{center.address}</span>
                  </p>

                  <div className="space-y-1 text-xs font-mono text-slate-600 mb-5">
                    <p>{center.hours}</p>
                    <p>{center.homePickupHours}</p>
                  </div>

                  <ul className="space-y-1.5 text-sm text-slate-700 border-t border-slate-200 pt-4">
                    {center.highlights.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-sm">
                  {center.phones[0] && (
                    <div className="flex items-center gap-2 font-mono tabular-nums text-slate-900">
                      <Phone className="w-4 h-4 text-blue-700" />
                      <span>{center.phones[0]}</span>
                    </div>
                  )}
                  <a
                    href={`mailto:${center.email}`}
                    className="text-xs font-mono text-blue-700 hover:underline"
                  >
                    {center.email}
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Patient FAQs */}
          <div className="border-t border-slate-200 pt-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4">
                <p className="text-xs font-mono uppercase tracking-wider text-blue-700 mb-2">
                  Patient Guidance
                </p>
                <h3 className="font-display text-2xl font-bold text-slate-950 mb-3">
                  Frequently asked diagnostic questions.
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Guidance on fasting windows, turnaround times, and home sample collection
                  protocols.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
                {FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <span className="font-display text-sm sm:text-base font-semibold text-slate-950">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen ? (
                        <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
