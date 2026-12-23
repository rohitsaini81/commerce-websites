import { NextResponse } from 'next/server';
import { reportRegistry } from '@/lib/mockStore';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawQuery = (searchParams.get('query') ?? '').trim();

  if (!rawQuery) {
    return NextResponse.json(
      { error: 'Please provide a Sample ID or mobile number.' },
      { status: 400 }
    );
  }

  const normalizedId = rawQuery.toUpperCase();
  const digitsOnly = rawQuery.replace(/\D/g, '').slice(-10);

  const matched = reportRegistry.find(
    (item) =>
      item.sampleId.toUpperCase() === normalizedId ||
      (digitsOnly.length >= 10 && item.phoneDigits === digitsOnly)
  );

  if (!matched) {
    return NextResponse.json(
      {
        error: `No specimen matched "${rawQuery}". Try SYX-2026-4081 or call +91 9812227667.`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json({ report: matched });
}
