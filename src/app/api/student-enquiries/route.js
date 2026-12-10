import { sendStudentConfirmationEmail } from '@/lib/email';
import { connectMongoose, isMongoConfigured } from '@/lib/mongoose';
import { StudentEnquiry } from '@/models/StudentEnquiry';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim().toLowerCase();
    const phone = String(body.phone ?? '').trim();
    const collegeName = String(body.collegeName ?? '').trim();
    const department = String(body.department ?? 'CSE / IT').trim();
    const city = String(body.city ?? 'Vellore').trim();
    const projectSlug = String(body.projectSlug ?? '').trim();
    const projectTitle = String(body.projectTitle ?? 'Final Year Project & Internship').trim();
    const category = String(body.category ?? 'AI & Machine Learning').trim();
    const teamType = body.teamType === 'group' ? 'group' : 'individual';
    const requestType = body.requestType ?? 'abstract';
    const message = String(body.message ?? '').trim();

    if (!name || !email || !phone || !collegeName) {
      return NextResponse.json(
        { ok: false, error: 'Name, email, phone, and college name are required.' },
        { status: 400 },
      );
    }

    if (!isMongoConfigured()) {
      return NextResponse.json({ ok: false, error: 'Database is not configured.' }, { status: 503 });
    }

    await connectMongoose();
    const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const bookingCode = `VMPROJ-${suffix}`;

    const created = await StudentEnquiry.create({
      name,
      email,
      phone,
      collegeName,
      department,
      city,
      projectSlug,
      projectTitle,
      category,
      teamType,
      requestType,
      message,
      bookingCode,
      sourceSite: 'projects.velloremedia.in',
      status: 'new',
      emailSent: false,
    });

    const emailRes = await sendStudentConfirmationEmail({
      name,
      email,
      phone,
      collegeName,
      department,
      city,
      projectTitle,
      category,
      teamType,
      requestType,
      bookingCode,
    });

    await StudentEnquiry.findByIdAndUpdate(created._id, {
      emailSent: emailRes.sent,
      emailNote: emailRes.reason ?? 'Delivered',
    });

    return NextResponse.json({
      ok: true,
      bookingCode,
      emailSent: emailRes.sent,
      message: 'Abstract & booking request saved! Our team will contact you within 30 minutes.',
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Unable to submit request.' },
      { status: 500 },
    );
  }
}
