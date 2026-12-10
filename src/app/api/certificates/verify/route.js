import { connectMongoose, isMongoConfigured } from '@/lib/mongoose';
import { Certificate } from '@/models/Certificate';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = String(searchParams.get('code') ?? '').trim().toUpperCase();

  if (!code) {
    return NextResponse.json({ ok: false, error: 'Certificate ID is required.' }, { status: 400 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({ ok: false, error: 'Database not configured.' }, { status: 503 });
  }

  await connectMongoose();
  const cert = await Certificate.findOne({ certificateCode: code }).lean();
  if (!cert) {
    return NextResponse.json({ ok: false, error: 'No matching Offer Letter or Certificate found.' }, { status: 404 });
  }

  return NextResponse.json({
    ok: true,
    certificate: {
      certificateCode: String(cert.certificateCode ?? ''),
      studentName: String(cert.studentName ?? ''),
      collegeName: String(cert.collegeName ?? ''),
      projectTitle: String(cert.projectTitle ?? ''),
      type: String(cert.type ?? 'Internship Completion Certificate'),
      issuedDate: String(cert.issuedDate ?? ''),
      status: String(cert.status ?? 'verified'),
    },
  });
}
