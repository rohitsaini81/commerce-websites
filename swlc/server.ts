import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT) || 3000;

interface BookingRecord {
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

interface ReportRecord {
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

const bookingStore: BookingRecord[] = [];

const reportRegistry: ReportRecord[] = [
  {
    sampleId: 'EPL-2026-4081',
    patientName: 'Ananya Sharma',
    phoneDigits: '9811244019',
    phoneMasked: '+91 98***44019',
    panelName: 'Complete Health Package (84 Parameters)',
    collectedAt: 'Today · 08:25 AM',
    center: 'Gurugram Sector 18 Lab',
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
    sampleId: 'EPL-2026-4082',
    patientName: 'Vikramaditya Singh',
    phoneDigits: '9897120311',
    phoneMasked: '+91 98***20311',
    panelName: 'Complete Diabetes Package',
    collectedAt: 'Today · 09:40 AM',
    center: 'Saharanpur Diagnostic Wing',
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

async function createServer() {
  const app = express();
  app.use(express.json());

  // API: Schedule Home / Office Sample Collection
  app.post('/api/bookings', (req, res) => {
    const body = req.body ?? {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phoneRaw = typeof body.phone === 'string' ? body.phone.replace(/\D/g, '') : '';
    const center = typeof body.center === 'string' ? body.center.trim() : 'Gurugram · Delhi-NCR';
    const address = typeof body.address === 'string' ? body.address.trim() : '';
    const packageId = typeof body.packageId === 'string' ? body.packageId : 'complete-health-package';
    const packageName =
      typeof body.packageName === 'string' ? body.packageName : 'Complete Health Package';
    const preferredDate =
      typeof body.preferredDate === 'string' ? body.preferredDate : '2026-12-14';
    const preferredSlot =
      typeof body.preferredSlot === 'string' ? body.preferredSlot : '8:00 AM – 10:00 AM';
    const sampleType =
      typeof body.sampleType === 'string' ? body.sampleType : 'Home / Office Collection';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim() : '';

    if (name.length < 2 || phoneRaw.length < 10) {
      res.status(400).json({
        error: 'Valid patient name and 10-digit mobile number are required.',
      });
      return;
    }

    const seq = 5100 + bookingStore.length + 1;
    const bookingId = `EPL-2026-${seq}`;

    const booking: BookingRecord = {
      bookingId,
      name,
      phone: `+91 ${phoneRaw.slice(-10)}`,
      email,
      center,
      address: address || 'Walk-In Registration',
      packageId,
      packageName,
      preferredDate,
      preferredSlot,
      sampleType,
      notes,
      status: 'Phlebotomist Assigned',
      createdAt: new Date().toISOString(),
    };

    bookingStore.push(booking);

    // Also make newly booked IDs trackable in report lookup
    reportRegistry.push({
      sampleId: bookingId,
      patientName: name,
      phoneDigits: phoneRaw.slice(-10),
      phoneMasked: `+91 ${phoneRaw.slice(-10, -8)}***${phoneRaw.slice(-5)}`,
      panelName: packageName,
      collectedAt: `${preferredDate} · ${preferredSlot}`,
      center,
      status: 'Phlebotomist Scheduled',
      verifiedBy: 'Awaiting Specimen Receipt',
      findings: [
        { parameter: 'Specimen Status', result: 'Pickup Scheduled', reference: '8 AM – 8 PM Window' },
        { parameter: 'Barcoded Kit', result: 'Assigned', reference: 'Single-Use Sterile' },
      ],
    });

    res.status(201).json({ booking });
  });

  // API: Digital Report Status Lookup
  app.get('/api/reports/lookup', (req, res) => {
    const rawQuery = typeof req.query.query === 'string' ? req.query.query.trim() : '';
    if (!rawQuery) {
      res.status(400).json({ error: 'Please provide a Sample ID or mobile number.' });
      return;
    }

    const normalizedId = rawQuery.toUpperCase();
    const digitsOnly = rawQuery.replace(/\D/g, '').slice(-10);

    const matched = reportRegistry.find(
      (item) =>
        item.sampleId.toUpperCase() === normalizedId ||
        (digitsOnly.length >= 10 && item.phoneDigits === digitsOnly)
    );

    if (!matched) {
      res.status(404).json({
        error: `No specimen matched "${rawQuery}". Try EPL-2026-4081 or call +91 7017000831.`,
      });
      return;
    }

    res.json({ report: matched });
  });

  let vite: Awaited<ReturnType<typeof import('vite').createServer>> | undefined;

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      express.static(path.resolve(__dirname, 'dist'), {
        index: false,
      })
    );
  }

  // SSR Catch-all Route
  app.use('*', async (req, res, next) => {
    if (req.originalUrl.startsWith('/api/')) {
      res.status(404).json({ error: 'API route not found' });
      return;
    }

    try {
      const url = req.originalUrl;
      let template: string;
      let render: () => string;

      if (!isProduction && vite) {
        template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const mod = await vite.ssrLoadModule('/src/entry-server.tsx');
        render = mod.render;
      } else {
        template = fs.readFileSync(path.resolve(__dirname, 'dist/index.html'), 'utf-8');
        const ssrModulePath = path.resolve(__dirname, 'dist-ssr/entry-server.js');
        const mod = await import(ssrModulePath);
        render = mod.render;
      }

      const appHtml = render();
      const html = template.replace('<!--ssr-outlet-->', appHtml);

      res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
    } catch (error) {
      if (vite && error instanceof Error) {
        vite.ssrFixStacktrace(error);
      }
      next(error);
    }
  });

  app.listen(port, '0.0.0.0', () => {
    console.log(`Encore Path Lab SSR server listening on http://0.0.0.0:${port}`);
  });
}

void createServer();
