'use client';

import { useState } from 'react';
import { ArrowUpRight } from './Icons';
import { DIAGNOSTIC_DEPARTMENTS, LAB_IMAGES } from '@/lib/syntrexData';
import { ClinicImage } from './ClinicImage';

interface DepartmentsSectionProps {
  onBookDepartment: (departmentName: string) => void;
}

export function DepartmentsSection({ onBookDepartment }: DepartmentsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(DIAGNOSTIC_DEPARTMENTS[0].id);
  const activeDept =
    DIAGNOSTIC_DEPARTMENTS.find((dept) => dept.id === selectedId) ?? DIAGNOSTIC_DEPARTMENTS[0];

  return (
    <section id="departments" className="py-20 bg-white border-y border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-700 mb-3">
              Clinical Capabilities · Automated Diagnostics
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Five specialized pathology divisions operating 24×7.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Qualitative and quantitative analysis of blood, serum, plasma, urine, stool, and CSF
            conducted on computerized analyzers under daily quality assurance.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 cols: Interactive numbered department selector list */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50">
            {DIAGNOSTIC_DEPARTMENTS.map((dept) => {
              const isSelected = dept.id === activeDept.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => setSelectedId(dept.id)}
                  aria-pressed={isSelected}
                  className={`brand-theme-indicator w-full text-left px-6 py-5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-700 ${
                    isSelected
                      ? 'bg-blue-50 text-slate-950 shadow-[inset_3px_0_0_#1d4ed8]'
                      : 'bg-slate-50/60 hover:bg-white text-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isSelected ? 'text-blue-700 font-semibold' : 'text-slate-400'
                          }`}
                        >
                          {dept.index}.
                        </span>
                        <h3 className="font-display text-base sm:text-lg font-semibold text-slate-950">
                          {dept.name}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-600 pl-7">{dept.shortDesc}</p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-500 whitespace-nowrap shrink-0 pt-1">
                      {dept.turnaround}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 5 cols: Active department detail card + automated analyzer photography */}
          <div className="lg:col-span-5 flex flex-col border border-slate-200 rounded-xl overflow-hidden bg-white">
            <div className="relative h-52 sm:h-60 w-full overflow-hidden border-b border-slate-200 bg-slate-100">
              <ClinicImage
                src={LAB_IMAGES.analyzer}
                alt="Automated clinical specimen carousel with barcoded blood collection tubes"
                className="w-full h-full"
              />
            </div>

            <div
              key={activeDept.id}
              className="animate-enter p-6 flex-1 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-mono mb-2">
                  <span>Division {activeDept.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>TAT {activeDept.turnaround}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-slate-950 mb-3">
                  {activeDept.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {activeDept.overview}
                </p>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1.5">
                      Specimens Processed
                    </p>
                    <p className="text-xs font-mono text-slate-800">
                      {activeDept.specimens.join(' · ')}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-2">Core Panels</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-slate-700">
                      {activeDept.keyPanels.map((panel) => (
                        <li key={panel} className="truncate" title={panel}>
                          — {panel}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500">Home pickup &amp; walk-in</span>
                <button
                  type="button"
                  onClick={() => onBookDepartment(`${activeDept.name} Test`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Schedule {activeDept.name.split(' ').pop()} Test
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
