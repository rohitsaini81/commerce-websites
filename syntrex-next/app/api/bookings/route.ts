import { NextResponse } from 'next/server';
import {
  bookingStore,
  reportRegistry,
  type BookingRecord,
} from '@/lib/mockStore';

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) ?? {};
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phoneRaw =
    typeof body.phone === 'string' ? body.phone.replace(/\D/g, '') : '';
  const center =
    typeof body.center === 'string' ? body.center.trim() : 'Chandigarh';
  const address = typeof body.address === 'string' ? body.address.trim() : '';
  const packageId =
    typeof body.packageId === 'string'
      ? body.packageId
      : 'complete-health-package';
  const packageName =
    typeof body.packageName === 'string'
      ? body.packageName
      : 'Complete Health Package';
  const preferredDate =
    typeof body.preferredDate === 'string' ? body.preferredDate : '2026-12-23';
  const preferredSlot =
    typeof body.preferredSlot === 'string'
      ? body.preferredSlot
      : '8:00 AM – 10:00 AM';
  const sampleType =
    typeof body.sampleType === 'string'
      ? body.sampleType
      : 'Home / Office Collection';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const notes = typeof body.notes === 'string' ? body.notes.trim() : '';

  if (name.length < 2 || phoneRaw.length < 10) {
    return NextResponse.json(
      { error: 'Valid patient name and 10-digit mobile number are required.' },
      { status: 400 }
    );
  }

  const seq = 5100 + bookingStore.length + 1;
  const bookingId = `SYX-2026-${seq}`;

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
      {
        parameter: 'Specimen Status',
        result: 'Pickup Scheduled',
        reference: '8 AM – 8 PM Window',
      },
      {
        parameter: 'Barcoded Kit',
        result: 'Assigned',
        reference: 'Single-Use Sterile',
      },
    ],
  });

  return NextResponse.json({ booking }, { status: 201 });
}
