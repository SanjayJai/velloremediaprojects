'use client';

import { useState } from 'react';

export default function VerifyCertificatePage() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [cert, setCert] = useState(null);

  const handleVerify = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setCert(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/certificates/verify?code=${encodeURIComponent(code.trim())}`);
      const data = await res.json();
      if (!res.ok || !data.ok || !data.certificate) {
        setErrorMsg(data.error || 'Certificate ID not found.');
        return;
      }
      setCert(data.certificate);
    } catch {
      setErrorMsg('Unable to verify right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="space-y-2 text-center">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            VelloreMedia Verification Portal
          </span>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Verify Offer Letter &amp; Completion Certificate
          </h1>
          <p className="text-sm text-slate-600">
            Enter your VelloreMedia Certificate or Offer Letter ID (e.g., <code>VMCERT-2026-001</code>) to verify
            authenticity.
          </p>
        </div>

        <form onSubmit={handleVerify} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            required
            aria-label="Certificate ID"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Enter Certificate ID..."
            className="h-11 flex-1 rounded-full border border-slate-200 px-4 font-mono text-sm uppercase outline-none focus:border-blue-700"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-blue-800 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-950 disabled:opacity-60">
            {loading ? 'Checking...' : 'Verify ID'}
          </button>
        </form>

        {errorMsg && (
          <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {errorMsg}
          </div>
        )}

        {cert && (
          <div className="space-y-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm">
            <p className="font-bold text-emerald-800">✓ Verified Authentic VelloreMedia Document</p>
            <p><strong>ID:</strong> {cert.certificateCode}</p>
            <p><strong>Student Name:</strong> {cert.studentName}</p>
            <p><strong>College:</strong> {cert.collegeName}</p>
            <p><strong>Project:</strong> {cert.projectTitle}</p>
            <p><strong>Document Type:</strong> {cert.type}</p>
            <p><strong>Issued Date:</strong> {cert.issuedDate}</p>
          </div>
        )}
      </div>
    </main>
  );
}
