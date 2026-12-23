'use client';

import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  Mail,
  PhoneCall,
  Search,
} from './Icons';
import { HEALTH_PACKAGES } from '@/lib/syntrexData';

interface BookingAndReportsSectionProps {
  selectedPackageId: string;
  customTestNote: string;
  onChangeSelectedPackage: (pkgId: string) => void;
}

interface BookingReceipt {
  bookingId: string;
  name: string;
  phone: string;
  center: string;
  packageName: string;
  preferredSlot: string;
  preferredDate: string;
  sampleType: string;
  status: string;
}

interface ReportRecord {
  sampleId: string;
  patientName: string;
  phoneMasked: string;
  panelName: string;
  collectedAt: string;
  center: string;
  status: string;
  verifiedBy: string;
  findings: { parameter: string; result: string; reference: string }[];
}

const TIME_SLOTS = [
  '8:00 AM – 10:00 AM (Fasting Recommended)',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 3:00 PM',
  '3:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM',
];

export function BookingAndReportsSection({
  selectedPackageId,
  customTestNote,
  onChangeSelectedPackage,
}: BookingAndReportsSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [center, setCenter] = useState('Chandigarh');
  const [address, setAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('2026-12-23');
  const [preferredSlot, setPreferredSlot] = useState(TIME_SLOTS[0]);
  const [sampleType, setSampleType] = useState('Home / Office Collection');
  const [notes, setNotes] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const [reportQuery, setReportQuery] = useState('');
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState('');
  const [reportResult, setReportResult] = useState<ReportRecord | null>(null);

  const selectedPkg =
    HEALTH_PACKAGES.find((p) => p.id === selectedPackageId) ?? HEALTH_PACKAGES[0];

  const handleBookingSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBookingError('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setBookingError('Please enter the patient full name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setBookingError('Please enter a valid 10-digit mobile number for pickup confirmation.');
      return;
    }
    if (sampleType === 'Home / Office Collection' && address.trim().length < 6) {
      setBookingError('Please provide your sector, house number, or office address for pickup.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          email: email.trim(),
          center,
          address: address.trim(),
          packageId: selectedPackageId,
          packageName:
            selectedPackageId === 'custom'
              ? customTestNote || 'Custom Diagnostic Panel'
              : selectedPkg.name,
          preferredDate,
          preferredSlot,
          sampleType,
          notes: notes.trim() || customTestNote,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setBookingError(data.error || 'Unable to schedule sample collection right now.');
      } else {
        setReceipt(data.booking);
      }
    } catch {
      setBookingError('Network error while contacting scheduling desk. Please call +91 9812227667.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const runReportLookup = async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) {
      setReportError('Enter a Sample ID (e.g. SYX-2026-4081) or registered phone number.');
      return;
    }

    setReportError('');
    setReportLoading(true);
    try {
      const res = await fetch(
        `/api/reports/lookup?query=${encodeURIComponent(trimmed)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setReportResult(null);
        setReportError(data.error || 'No report matched that Sample ID.');
      } else {
        setReportResult(data.report);
      }
    } catch {
      setReportError('Unable to reach digital report portal. Please call our 24×7 helpline.');
    } finally {
      setReportLoading(false);
    }
  };

  const handleReportSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runReportLookup(reportQuery);
  };

  return (
    <section id="booking" className="py-20 bg-white border-y border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Home / Office Collection Booking Form */}
          <div className="lg:col-span-7 border border-slate-200 rounded-xl p-6 sm:p-8 bg-slate-50/60">
            <div className="mb-6">
              <p className="text-xs font-mono uppercase tracking-wider text-blue-700 mb-2">
                Home &amp; Office Sample Collection · 8:00 AM – 8:00 PM
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Schedule a trained phlebotomist visit.
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Blood, urine, and stool samples collected safely at your doorstep or office
                across Chandigarh, Gwalior &amp; Delhi.
              </p>
            </div>

            {receipt ? (
              <div className="bg-white border border-teal-200 rounded-xl p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono uppercase text-teal-700">
                      Collection Request Confirmed
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-950 mt-0.5">
                      Reference {receipt.bookingId}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-100 text-sm">
                  <div>
                    <p className="text-xs text-slate-500">Patient</p>
                    <p className="font-medium text-slate-900">{receipt.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Contact Number</p>
                    <p className="font-mono tabular-nums text-slate-900">
                      {receipt.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Selected Profile</p>
                    <p className="font-medium text-slate-900">{receipt.packageName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Collection Window</p>
                    <p className="font-medium text-slate-900">
                      {receipt.preferredDate} · {receipt.preferredSlot}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-600">
                  Our phlebotomy coordinator at{' '}
                  <span className="font-medium">{receipt.center}</span> will call before
                  dispatch. You can track this reference ID or receive reports free via email.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setName('');
                    setPhone('');
                    setAddress('');
                    setNotes('');
                  }}
                  className="px-4 py-2 text-sm font-semibold text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  Schedule Another Visit
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Patient Full Name
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajeshwar Verma"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg font-mono tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-package"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Health Package / Test Profile
                    </label>
                    <select
                      id="booking-package"
                      value={selectedPackageId}
                      onChange={(e) => onChangeSelectedPackage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-blue-700"
                    >
                      {HEALTH_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} — ₹{pkg.price.toLocaleString('en-IN')}
                        </option>
                      ))}
                      <option value="custom">
                        {customTestNote
                          ? `Custom: ${customTestNote}`
                          : 'Individual / Custom Lab Test'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-center"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Service City / Center
                    </label>
                    <select
                      id="booking-center"
                      value={center}
                      onChange={(e) => setCenter(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-blue-700"
                    >
                      <option value="Chandigarh">Chandigarh</option>
                      <option value="Gwalior, Madhya Pradesh">
                        Gwalior, Madhya Pradesh
                      </option>
                      <option value="Rithala, Delhi">Rithala, Delhi</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="pickup-date"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="pickup-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg font-mono text-slate-900 focus:outline-none focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pickup-slot"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Pickup Window
                    </label>
                    <select
                      id="pickup-slot"
                      value={preferredSlot}
                      onChange={(e) => setPreferredSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-blue-700"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="visit-mode"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Collection Mode
                    </label>
                    <select
                      id="visit-mode"
                      value={sampleType}
                      onChange={(e) => setSampleType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-blue-700"
                    >
                      <option value="Home / Office Collection">
                        Home / Office Collection
                      </option>
                      <option value="Walk-In at Lab (24x7)">
                        24×7 Walk-In at Lab
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pickup-address"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Collection Address (or Email for Report Delivery)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      id="pickup-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Flat, Enclave, Sector"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700"
                    />
                    <input
                      id="report-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email for free digital PDF report"
                      aria-label="Email for free digital PDF report"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pickup-notes"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Specific Tests or Clinical Notes (Optional)
                  </label>
                  <input
                    id="pickup-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      customTestNote || 'e.g. Fasting blood sugar, Lipid profile, Vitamin D3'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700"
                  />
                </div>

                {bookingError ? (
                  <p role="alert" className="text-sm text-rose-700 font-medium">
                    {bookingError}
                  </p>
                ) : null}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Pay at sample collection or digitally upon verification.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isSubmitting ? 'Confirming Slot...' : 'Confirm Home Collection'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right 5 Cols: Digital Report Lookup + Direct 24x7 Helplines */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-slate-200 rounded-xl p-6 sm:p-7 bg-white">
              <div className="flex items-center gap-2.5 mb-3">
                <FileCheck2 className="w-5 h-5 text-blue-700" />
                <h3 className="font-display text-xl font-bold text-slate-950">
                  Digital Report Status
                </h3>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Check real-time specimen processing or verified digital results using your
                Sample ID or registered phone number.
              </p>

              <form onSubmit={handleReportSubmit} className="flex gap-2 mb-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={reportQuery}
                    onChange={(e) => setReportQuery(e.target.value)}
                    placeholder="Sample ID (e.g. SYX-2026-4081)"
                    aria-label="Enter sample ID or registered phone number"
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  disabled={reportLoading}
                  className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {reportLoading ? 'Checking...' : 'Check'}
                </button>
              </form>

              {/* Quick sample verification presets */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-4">
                <span>Try sample ID:</span>
                {['SYX-2026-4081', 'SYX-2026-4082'].map((sampleId) => (
                  <button
                    key={sampleId}
                    type="button"
                    onClick={() => {
                      setReportQuery(sampleId);
                      void runReportLookup(sampleId);
                    }}
                    className="font-mono text-blue-700 hover:underline cursor-pointer"
                  >
                    {sampleId}
                  </button>
                ))}
              </div>

              {reportError ? (
                <p role="alert" className="text-sm text-rose-700">
                  {reportError}
                </p>
              ) : null}

              {reportResult ? (
                <div className="mt-4 pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs text-slate-500">
                        {reportResult.sampleId} · {reportResult.center}
                      </p>
                      <p className="font-display font-semibold text-slate-950">
                        {reportResult.patientName} ({reportResult.phoneMasked})
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-teal-700 whitespace-nowrap">
                      {reportResult.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600">
                    Panel:{' '}
                    <span className="font-medium text-slate-900">
                      {reportResult.panelName}
                    </span>
                  </p>

                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                        <tr>
                          <th className="py-2 px-3 font-medium">Assay</th>
                          <th className="py-2 px-3 font-medium">Result</th>
                          <th className="py-2 px-3 font-medium">Ref Range</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                        {reportResult.findings.map((row) => (
                          <tr key={row.parameter}>
                            <td className="py-2 px-3 text-slate-800 font-sans">
                              {row.parameter}
                            </td>
                            <td className="py-2 px-3 font-semibold text-slate-950">
                              {row.result}
                            </td>
                            <td className="py-2 px-3 text-slate-500">{row.reference}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="text-xs text-slate-500">
                    Sign-off: {reportResult.verifiedBy} · Collected {reportResult.collectedAt}
                  </p>
                </div>
              ) : null}
            </div>

            {/* Direct 24x7 Lab Contact Card */}
            <div className="border border-slate-200 rounded-xl p-6 sm:p-7 bg-blue-50/60 text-slate-700">
              <p className="text-xs font-mono uppercase tracking-wider text-blue-700 mb-2">
                24×7 Direct Laboratory Desk
              </p>
              <h3 className="font-display text-xl font-bold text-slate-950 mb-4">
                Need urgent testing or home pickup?
              </h3>

              <div className="space-y-3 text-sm">
                <a
                  href="tel:+919812227667"
                  className="flex items-center justify-between py-2.5 border-b border-blue-100 hover:text-blue-700 transition-colors"
                >
                  <span className="flex items-center gap-2.5 text-slate-600">
                    <PhoneCall className="w-4 h-4 text-blue-700" />
                    Primary Helpline / WhatsApp
                  </span>
                  <span className="font-mono tabular-nums font-medium text-slate-950">
                    +91 9812227667
                  </span>
                </a>

                <a
                  href="tel:+919812227667"
                  className="flex items-center justify-between py-2.5 border-b border-blue-100 hover:text-blue-700 transition-colors"
                >
                  <span className="flex items-center gap-2.5 text-slate-600">
                    <PhoneCall className="w-4 h-4 text-blue-700" />
                    Diagnostic Desk
                  </span>
                  <span className="font-mono tabular-nums font-medium text-slate-950">
                    +91 9812227667
                  </span>
                </a>

                <a
                  href="mailto:syntrexdiagnostics@gmail.com"
                  className="flex items-center justify-between py-2.5 border-b border-blue-100 hover:text-blue-700 transition-colors"
                >
                  <span className="flex items-center gap-2.5 text-slate-600">
                    <Mail className="w-4 h-4 text-blue-700" />
                    Reports &amp; Corporate Desk
                  </span>
                  <span className="font-mono text-xs sm:text-sm text-slate-950">
                    syntrexdiagnostics@gmail.com
                  </span>
                </a>

                <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-500" />
                    Lab Processing
                  </span>
                  <span className="font-mono">24 Hours · 365 Days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
