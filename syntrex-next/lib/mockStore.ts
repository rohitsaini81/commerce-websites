export interface BookingRecord {
  bookingId: string;
  name: string;
  phone: string;
  email: string;
  center: string;
  address: string;
  packageId: string;
  packageName: string;
  preferredDate: string;
  preferredSlot: string;
  sampleType: string;
  notes: string;
  status: string;
  createdAt: string;
}

export interface ReportRecord {
  sampleId: string;
  patientName: string;
  phoneDigits: string;
  phoneMasked: string;
  panelName: string;
  collectedAt: string;
  center: string;
  status: string;
  verifiedBy: string;
  findings: { parameter: string; result: string; reference: string }[];
}

export const bookingStore: BookingRecord[] = [];

export const reportRegistry: ReportRecord[] = [
  {
    sampleId: 'SYX-2026-4081',
    patientName: 'Ananya Sharma',
    phoneDigits: '9811244019',
    phoneMasked: '+91 98***44019',
    panelName: 'Complete Health Package (84 Parameters)',
    collectedAt: 'Today · 08:25 AM',
    center: 'Chandigarh',
    status: 'Verified & Ready',
    verifiedBy: 'Dr. R. Malhotra, MD (Pathology)',
    findings: [
      { parameter: 'Haemoglobin', result: '13.4 g/dL', reference: '12.0 – 15.5' },
      { parameter: 'Fasting Blood Glucose', result: '92 mg/dL', reference: '70 – 100' },
      { parameter: 'HbA1c', result: '5.4 %', reference: '4.0 – 5.6' },
      { parameter: 'TSH (Ultrasensitive)', result: '2.18 uIU/mL', reference: '0.35 – 4.94' },
      { parameter: '25-OH Vitamin D3', result: '34.2 ng/mL', reference: '30 – 100' },
    ],
  },
  {
    sampleId: 'SYX-2026-4082',
    patientName: 'Vikramaditya Singh',
    phoneDigits: '9897120311',
    phoneMasked: '+91 98***20311',
    panelName: 'Complete Diabetes Package',
    collectedAt: 'Today · 09:40 AM',
    center: 'Gwalior, Madhya Pradesh',
    status: 'Verified & Ready',
    verifiedBy: 'Dr. R. Malhotra, MD (Pathology)',
    findings: [
      { parameter: 'HbA1c (HPLC)', result: '6.3 %', reference: '< 5.7 Normal' },
      { parameter: 'Fasting Glucose', result: '112 mg/dL', reference: '70 – 100' },
      { parameter: 'Serum Creatinine', result: '0.94 mg/dL', reference: '0.70 – 1.30' },
      { parameter: 'LDL Cholesterol', result: '96 mg/dL', reference: '< 100' },
    ],
  },
];
