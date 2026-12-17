export type PackageCategory =
  | 'all'
  | 'wellness'
  | 'diabetes-cardiac'
  | 'specialized';

export interface HealthPackage {
  id: string;
  name: string;
  category: Exclude<PackageCategory, 'all'>;
  price: number;
  mrp: number;
  parametersCount: number;
  turnaround: string;
  fastingRequired: string;
  summary: string;
  includedTests: string[];
  featured?: boolean;
}

export interface DiagnosticDepartment {
  id: string;
  index: string;
  name: string;
  shortDesc: string;
  overview: string;
  specimens: string[];
  keyPanels: string[];
  turnaround: string;
}

export interface LabCenter {
  id: string;
  region: string;
  title: string;
  address: string;
  hours: string;
  homePickupHours: string;
  phones: string[];
  email: string;
  highlights: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const LAB_IMAGES = {
  heroLab: '/src/assets/images/hero_pathology_lab_1797228835158.jpg',
  pathologist: '/src/assets/images/pathologist_microscopy_1797228834260.jpg',
  analyzer: '/src/assets/images/automated_analyzer_1797228834394.jpg',
  homeCollection: '/src/assets/images/home_sample_collection_1797228834808.jpg',
} as const;

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'complete-health-package',
    name: 'Complete Health Package',
    category: 'wellness',
    price: 1800,
    mrp: 6200,
    parametersCount: 84,
    turnaround: 'Same-Day Digital Report',
    fastingRequired: '10–12 hrs fasting',
    summary:
      'Comprehensive preventive full-body diagnostic panel covering vital organ systems, metabolic markers, vitamins, and autoimmune screening.',
    includedTests: [
      'Complete Haemogram (CBC & ESR)',
      'Blood Sugar Fasting',
      'Kidney Function Test (KFT)',
      'Liver Function Test (LFT)',
      'Lipid Profile',
      'Electrolytes (Na, K, Cl, Ca, P)',
      'Thyroid Function Test (T3, T4, TSH)',
      'Vitamin D3 & Vitamin B12',
      'HbA1c & Iron Profile',
      'RA Factor & Quantitative CRP',
    ],
    featured: true,
  },
  {
    id: 'complete-weakness-package',
    name: 'Complete Weakness Package',
    category: 'wellness',
    price: 1800,
    mrp: 3450,
    parametersCount: 52,
    turnaround: 'Same-Day Digital Report',
    fastingRequired: '8–10 hrs fasting',
    summary:
      'Targeted fatigue and nutritional deficiency assessment evaluating micronutrient stores, thyroid balance, and red cell indices.',
    includedTests: [
      'Complete Haemogram',
      'Vitamin B12 Assay',
      '25-OH Vitamin D3',
      'Serum Iron, TIBC & Ferritin',
      'Thyroid Profile (T3, T4, TSH)',
      'Blood Glucose Fasting',
      'Liver & Kidney Baseline',
    ],
  },
  {
    id: 'complete-diabetes-package',
    name: 'Complete Diabetes Package',
    category: 'diabetes-cardiac',
    price: 2200,
    mrp: 3400,
    parametersCount: 46,
    turnaround: 'Same-Day Digital Report',
    fastingRequired: '10–12 hrs fasting',
    summary:
      'Thorough glycemic and end-organ monitoring profile designed for ongoing diabetes management and vascular complication screening.',
    includedTests: [
      'HbA1c (Glycated Haemoglobin)',
      'Fasting & Postprandial Blood Sugar',
      'Kidney Function Test (KFT)',
      'Urine Microalbumin',
      'Complete Lipid Profile',
      'Liver Function Screening',
      'Routine Urine Examination',
    ],
  },
  {
    id: 'diabetes-package-basic',
    name: 'Diabetes Package Basic',
    category: 'diabetes-cardiac',
    price: 1100,
    mrp: 1700,
    parametersCount: 18,
    turnaround: '6–8 Hours',
    fastingRequired: '8–10 hrs fasting',
    summary:
      'Essential glycemic control profile pairing three-month average glucose trends with fasting and post-meal readings.',
    includedTests: [
      'HbA1c (HPLC Method)',
      'Fasting Blood Glucose',
      'Postprandial Blood Glucose',
      'Urine Routine & Microscopy',
    ],
  },
  {
    id: 'cardiac-risk-package-basic',
    name: 'Cardiac Risk Package Basic',
    category: 'diabetes-cardiac',
    price: 700,
    mrp: 1100,
    parametersCount: 22,
    turnaround: '6–8 Hours',
    fastingRequired: '10–12 hrs fasting',
    summary:
      'Focused cardiovascular risk evaluation measuring atherogenic lipid fractions alongside vascular inflammation markers.',
    includedTests: [
      'Total Cholesterol & Triglycerides',
      'HDL, LDL & VLDL Cholesterol',
      'High-Sensitivity CRP (hs-CRP)',
      'Fasting Blood Sugar',
      'Cholesterol / HDL Ratio',
    ],
  },
  {
    id: 'swls-1-profile',
    name: 'SWLS DIAGNOSTIC 1.0 Profile',
    category: 'wellness',
    price: 600,
    mrp: 1200,
    parametersCount: 38,
    turnaround: '6–8 Hours',
    fastingRequired: '8–10 hrs fasting',
    summary:
      'Accessible annual baseline checkup combining blood cell counts with liver, kidney, and fasting glucose screening.',
    includedTests: [
      'Complete Haemogram',
      'Blood Sugar Fasting',
      'SGOT, SGPT & Bilirubin',
      'Blood Urea & Serum Creatinine',
      'Urine Routine Examination',
    ],
  },
  {
    id: 'complete-joint-pain-package',
    name: 'Complete Joint Pain Package',
    category: 'specialized',
    price: 1650,
    mrp: 2800,
    parametersCount: 26,
    turnaround: 'Same-Day Digital Report',
    fastingRequired: 'No fasting required',
    summary:
      'Diagnostic arthritis and bone metabolism panel distinguishing autoimmune, inflammatory, and crystal-induced arthropathies.',
    includedTests: [
      'Rheumatoid Factor (RA Quantitative)',
      'Anti-CCP Antibodies',
      'Serum Uric Acid',
      'C-Reactive Protein (CRP)',
      'ESR & Complete Blood Count',
      'Serum Calcium & Vitamin D3',
    ],
  },
  {
    id: 'generalized-fever-panel',
    name: 'Generalized Fever Panel',
    category: 'specialized',
    price: 950,
    mrp: 1600,
    parametersCount: 24,
    turnaround: '4–6 Hours Rapid',
    fastingRequired: 'No fasting required',
    summary:
      'Rapid acute febrile illness workup identifying vector-borne, enteric, and urinary causes of persistent fever.',
    includedTests: [
      'Complete Blood Count (Platelet Focus)',
      'Dengue Fever Panel (NS1 Antigen & IgM/IgG)',
      'Malaria Antigen (Pf / Pv)',
      'Typhidot IgM',
      'Widal Test',
      'C-Reactive Protein (CRP), Quantitative',
      'Urine Routine & Microscopy',
    ],
  },
  {
    id: 'iron-deficiency-anemia-package',
    name: 'Iron Deficiency Anemia Package',
    category: 'specialized',
    price: 850,
    mrp: 1400,
    parametersCount: 19,
    turnaround: '6–8 Hours',
    fastingRequired: 'Morning sample preferred',
    summary:
      'Quantitative iron kinetics and peripheral red cell morphology workup for diagnosing microcytic and nutritional anemias.',
    includedTests: [
      'Serum Iron',
      'Total Iron Binding Capacity (TIBC)',
      'Serum Ferritin',
      'Transferrin Saturation %',
      'Complete Haemogram & Reticulocyte Count',
    ],
  },
];

export const DIAGNOSTIC_DEPARTMENTS: DiagnosticDepartment[] = [
  {
    id: 'biochemistry',
    index: '01',
    name: 'Clinical Biochemistry',
    shortDesc: 'Automated photometric and ion-selective metabolic assays.',
    overview:
      'High-throughput automated chemistry analyzers process serum and plasma specimens continuously for liver, renal, lipid, cardiac, electrolyte, and endocrine biomarkers with strict daily internal QC.',
    specimens: ['Serum', 'Plasma', 'Urine', 'CSF'],
    keyPanels: [
      'Liver & Kidney Function Panels',
      'HbA1c (HPLC) & Glucose Kinetics',
      'Thyroid & Endocrine Assays',
      'Vitamins D3, B12 & Iron Studies',
    ],
    turnaround: '4–6 Hours',
  },
  {
    id: 'hematology',
    index: '02',
    name: 'Hematology & Coagulation',
    shortDesc: 'Multi-part cell counters with pathologist peripheral smear review.',
    overview:
      'Automated 5-part differential cell counting paired with manual peripheral blood film microscopy by our full-time pathologist for anemias, platelet disorders, and coagulation profiles.',
    specimens: ['Whole Blood (EDTA)', 'Citrated Plasma'],
    keyPanels: [
      'Complete Haemogram (CBC + ESR)',
      'Peripheral Blood Smear Evaluation',
      'PT / INR & APTT Coagulation',
      'Reticulocyte & Hemoglobin Electrophoresis',
    ],
    turnaround: '2–4 Hours',
  },
  {
    id: 'microbiology',
    index: '03',
    name: 'Clinical Microbiology',
    shortDesc: 'Culture, sensitivity, and rapid infectious pathogen screening.',
    overview:
      'Dedicated bacteriology and mycology workflows covering aerobic cultures, antimicrobial susceptibility testing, and rapid antigen detection to guide targeted clinical therapy.',
    specimens: ['Blood Culture', 'Urine', 'Stool', 'Swabs & Sputum'],
    keyPanels: [
      'Automated Blood & Urine Culture',
      'Antibiotic Sensitivity (MIC)',
      'AFB Smear & Stool Microscopy',
      'Fungal KOH & Culture Examination',
    ],
    turnaround: '24–72 Hours',
  },
  {
    id: 'serology',
    index: '04',
    name: 'Serology & Immunology',
    shortDesc: 'Chemiluminescence and ELISA infectious and autoimmune assays.',
    overview:
      'High-sensitivity immunoassay platforms for viral hepatitis markers, acute febrile serology, SARS-CoV-2 screening, and autoimmune rheumatoid and inflammatory markers.',
    specimens: ['Serum', 'Plasma'],
    keyPanels: [
      'Hepatitis B & C Screening',
      'Dengue, Malaria & Typhidot Panels',
      'RA Factor, Anti-CCP & CRP',
      'SARS-CoV-2 Antibody & Care Panels',
    ],
    turnaround: '4–8 Hours',
  },
  {
    id: 'histopathology',
    index: '05',
    name: 'Histopathology & Cytology',
    shortDesc: 'Tissue biopsy processing and cytopathology under MD oversight.',
    overview:
      'Precision tissue processing, microtomy, H&E staining, and FNAC / Pap smear evaluation directly reviewed and signed out by our resident MD Pathologist.',
    specimens: ['Formalin Tissue Biopsy', 'FNAC Aspirates', 'Body Fluids'],
    keyPanels: [
      'Small & Large Surgical Biopsies',
      'FNAC Cytopathology',
      'Conventional & Liquid Cytology',
      'Fluid Cytological Examination',
    ],
    turnaround: '48–72 Hours',
  },
];

export const LAB_CENTERS: LabCenter[] = [
  {
    id: 'chandigarh',
    region: 'Chandigarh Diagnostic Center',
    title: 'Chandigarh',
    address: '1st Floor, SCO-142, Sector 24-D, Chandigarh',
    hours: 'Open 24×7 (All 365 Days)',
    homePickupHours: 'Home & Office Pickup: 8:00 AM – 8:00 PM',
    phones: ['+91 9034447667'],
    email: 'swlsdiagnostics@gmail.com',
    highlights: [
      '24×7 Automated Biochemistry & Hematology',
      'Full-Time On-Site Pathologist Verification',
      'Free Digital Email & WhatsApp Reports',
    ],
  },
  {
    id: 'gwalior',
    region: 'Gwalior Diagnostic Center',
    title: 'Gwalior, Madhya Pradesh',
    address: 'Old Bus Stand, Amkho, Lashkar, Gwalior (M.P.)',
    hours: 'Open 24×7 (Emergency & Routine)',
    homePickupHours: 'Home & Office Pickup: 8:00 AM – 8:00 PM',
    phones: [],
    email: 'swlsdiagnostics@gmail.com',
    highlights: [
      'Direct Cold-Chain Sample Logistics',
      'Same-Day Routine & Fever Panel Reporting',
      'Walk-In Phlebotomy & Corporate Checkups',
    ],
  },
  {
    id: 'rithala',
    region: 'Rithala Diagnostic Center',
    title: 'Rithala, Delhi',
    address: '461 Rithala, near SBI Bank, Delhi 110085',
    hours: 'Open 24×7 (Emergency & Routine)',
    homePickupHours: 'Home & Office Pickup: 8:00 AM – 8:00 PM',
    phones: [],
    email: 'swlsdiagnostics@gmail.com',
    highlights: [
      'Direct Cold-Chain Sample Logistics',
      'Same-Day Routine & Fever Panel Reporting',
      'Walk-In Phlebotomy & Corporate Checkups',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What are the hours for laboratory walk-ins and home sample collection?',
    answer:
      'Our diagnostic centers in Chandigarh, Gwalior, and Delhi operate 24 hours a day, 7 days a week for sample processing and walk-in urgent testing. Scheduled home and office sample collection runs daily between 8:00 AM and 8:00 PM.',
  },
  {
    id: 'faq-2',
    question: 'How quickly are digital test reports delivered?',
    answer:
      'Most routine biochemistry, hematology, and health package reports are verified by our full-time pathologist and emailed free of cost on the same day—typically within 4 to 8 hours of sample receipt.',
  },
  {
    id: 'faq-3',
    question: 'Do I need to fast before a Complete Health Package or Diabetes Package?',
    answer:
      'Yes. Packages containing Fasting Blood Sugar, Lipid Profile, or Iron Studies require 10 to 12 hours of overnight fasting. Plain water is permitted and encouraged before your phlebotomist arrives.',
  },
  {
    id: 'faq-4',
    question: 'Who reviews and signs off on my pathology report?',
    answer:
      'Unlike collection-only franchises, SWLS DIAGNOSTIC employs a full-time resident pathologist on staff alongside trained medical laboratory technologists, ensuring every abnormal flag and microscopic slide is medically validated.',
  },
];
