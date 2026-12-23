'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Search } from './Icons';
import {
  HEALTH_PACKAGES,
  type HealthPackage,
  type PackageCategory,
} from '@/lib/syntrexData';

interface PackagesSectionProps {
  selectedPackageId: string;
  onSelectPackage: (pkg: HealthPackage) => void;
}

const FILTER_TABS: { id: PackageCategory; label: string }[] = [
  { id: 'all', label: 'All Packages' },
  { id: 'wellness', label: 'Full Body & Wellness' },
  { id: 'diabetes-cardiac', label: 'Diabetes & Cardiac' },
  { id: 'specialized', label: 'Fever & Specialized' },
];

export function PackagesSection({
  selectedPackageId,
  onSelectPackage,
}: PackagesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PackageCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [hintCycle, setHintCycle] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const testListRefs = useRef<Map<string, HTMLUListElement>>(new Map());

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHintCycle((cycle) => cycle + 1);
      },
      { threshold: 0.01 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!expandedCardId) return;

    const testList = testListRefs.current.get(expandedCardId);
    if (!testList || window.matchMedia('(max-width: 1023px)').matches) return;

    testList.scrollTo({ top: testList.scrollHeight, behavior: 'smooth' });
  }, [expandedCardId]);

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HEALTH_PACKAGES.filter((pkg) => {
      const matchesCategory =
        activeCategory === 'all' || pkg.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        pkg.name.toLowerCase().includes(q) ||
        pkg.summary.toLowerCase().includes(q) ||
        pkg.includedTests.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const toggleExpand = (id: string) => {
    if (expandedCardId === id) {
      const testList = testListRefs.current.get(id);
      testList?.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => {
        setExpandedCardId((current) => (current === id ? null : current));
      }, 250);
      return;
    }

    setExpandedCardId(id);
  };

  return (
    <section ref={sectionRef} id="packages" className="py-20 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-700 mb-3">
              Preventive &amp; Targeted Panels · Transparent Pricing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Curated health checkup packages at automated lab rates.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Every profile includes sterile single-use sample collection and free digital
            report delivery verified by our resident MD Pathologist.
          </p>
        </div>

        {/* Interactive Filter Controls + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
          <div
            role="tablist"
            aria-label="Filter health packages by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tests (e.g. HbA1c, Vitamin D3)"
              aria-label="Search health packages and included tests"
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700"
            />
          </div>
        </div>

        {/* Comparison cards: keep price, included tests, and the booking action together. */}
        {filteredPackages.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-slate-900 mb-1">
              No matching packages found
            </p>
            <p className="text-sm text-slate-600 mb-4">
              Try clearing your search or selecting All Packages to browse custom profiles.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-sm font-medium text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredPackages.map((pkg, cardIndex) => {
              const isSelected = selectedPackageId === pkg.id;
              const isExpanded = expandedCardId === pkg.id;
              const hintIndex = filteredPackages
                .slice(0, cardIndex)
                .filter(
                  (candidate) =>
                    candidate.includedTests.length > 4 &&
                    candidate.id !== expandedCardId
                ).length;
              const savingsPct = Math.round(((pkg.mrp - pkg.price) / pkg.mrp) * 100);
              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5 ${
                    isSelected
                      ? 'bg-white border-blue-700 shadow-lg shadow-blue-950/5 ring-1 ring-blue-700'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-mono mb-3">
                      <span className="tabular-nums">
                        {pkg.parametersCount} Parameters
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{pkg.fastingRequired}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-950 mb-2">
                      {pkg.name}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {pkg.summary}
                    </p>

                    {/* Pricing block with tabular alignment */}
                    <div className="flex items-baseline justify-between gap-3 py-3.5 border-y border-slate-100 mb-5">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-2xl font-bold tabular-nums text-slate-950">
                          ₹{pkg.price.toLocaleString('en-IN')}
                        </span>
                        <span className="font-mono text-sm tabular-nums text-slate-400 line-through">
                          ₹{pkg.mrp.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-medium tabular-nums text-teal-700">
                        Save {savingsPct}%
                      </span>
                    </div>

                    {/* Included tests list */}
                    <div className="mb-5">
                      <p className="text-xs font-medium text-slate-500 mb-2.5">
                        Key Included Tests
                      </p>
                      <ul
                        ref={(element) => {
                          if (element) testListRefs.current.set(pkg.id, element);
                          else testListRefs.current.delete(pkg.id);
                        }}
                        className={`space-y-1.5 text-sm text-slate-700 overflow-hidden transition-[max-height] duration-300 ease-in-out lg:h-28 lg:max-h-none lg:overflow-y-auto lg:pr-2 ${
                          isExpanded ? 'max-h-[40rem]' : 'max-h-32'
                        }`}
                      >
                        {pkg.includedTests.map((test, index) => (
                          <li
                            key={test}
                            className={`flex items-start gap-2 ${
                              !isExpanded && index >= 4 ? 'lg:hidden' : ''
                            }`}
                          >
                            <Check
                              className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"
                              strokeWidth={2}
                            />
                            <span>{test}</span>
                          </li>
                        ))}
                      </ul>

                      {pkg.includedTests.length > 4 ? (
                        <button
                          key={`${pkg.id}-${hintCycle}`}
                          type="button"
                          onClick={() => toggleExpand(pkg.id)}
                          style={{ animationDelay: `${1200 + hintIndex * 200}ms` }}
                          className={`mt-3 inline-flex items-center gap-1 rounded px-1 py-0.5 text-xs font-medium text-slate-600 hover:text-slate-950 cursor-pointer ${
                            isExpanded ? '' : 'animate-panel-hint'
                          }`}
                        >
                          {isExpanded ? (
                            <>
                              Show fewer tests
                              <ChevronUp className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              View all {pkg.includedTests.length} panels
                              <ChevronDown className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      ) : null}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 truncate">
                      {pkg.turnaround}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg)}
                      className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-teal-700 text-white hover:bg-teal-800'
                          : 'bg-slate-900 text-white hover:bg-blue-700'
                      }`}
                    >
                      {isSelected ? 'Selected for Pickup' : 'Book Package'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
