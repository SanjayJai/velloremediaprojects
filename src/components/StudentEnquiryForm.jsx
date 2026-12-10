'use client';

import { PROJECT_CATEGORIES } from '@/data/projects-catalog';
import { useState } from 'react';

const StudentEnquiryForm = ({
  defaultProjectTitle = 'Final Year Project & Internship',
  defaultProjectSlug = '',
  defaultCategory = 'AI & Machine Learning',
  defaultCity = 'Vellore',
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [department, setDepartment] = useState('BE CSE / IT');
  const [city, setCity] = useState(defaultCity);
  const [category, setCategory] = useState(defaultCategory);
  const [teamType, setTeamType] = useState('individual');
  const [requestType, setRequestType] = useState('abstract');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [bookingCode, setBookingCode] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/student-enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          collegeName,
          department,
          city,
          projectSlug: defaultProjectSlug,
          projectTitle: defaultProjectTitle,
          category,
          teamType,
          requestType,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not submit request. Please try again.');
        return;
      }
      setBookingCode(data.bookingCode || 'VMPROJ');
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (bookingCode) {
    return (
      <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <span className="inline-block rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white">
          Request Confirmed
        </span>
        <h3 className="text-xl font-bold text-slate-900">Thank you, {name}!</h3>
        <p className="text-sm text-slate-700">
          Your request for <strong>{defaultProjectTitle}</strong> has been registered.{' '}
          <strong>Our team will contact you within 30 minutes</strong> on <strong>{phone}</strong> and send your
          abstract &amp; Offer Letter details to <strong>{email}</strong>.
        </p>
        <div className="mx-auto max-w-xs rounded-xl border-2 border-dashed border-blue-700 bg-white p-3">
          <p className="text-[11px] font-semibold tracking-wider text-blue-800 uppercase">Reference Code</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900">{bookingCode}</p>
        </div>
        <button
          type="button"
          onClick={() => setBookingCode('')}
          className="rounded-full bg-blue-800 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-950">
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorMsg && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-700">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setTeamType('individual')}
          className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
            teamType === 'individual'
              ? 'border-blue-700 bg-blue-50 text-blue-900'
              : 'border-slate-200 text-slate-600'
          }`}>
          Individual Project
          <span className="block text-sm font-bold text-slate-900">Starting ₹2,999</span>
        </button>
        <button
          type="button"
          onClick={() => setTeamType('group')}
          className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
            teamType === 'group'
              ? 'border-blue-700 bg-blue-50 text-blue-900'
              : 'border-slate-200 text-slate-600'
          }`}>
          Group Batch (2–4 Students)
          <span className="block text-sm font-bold text-blue-800">Starting ₹5,999</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          type="text"
          required
          aria-label="Student Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Student Full Name *"
          className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-700"
        />
        <input
          type="tel"
          required
          aria-label="Phone or WhatsApp number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone / WhatsApp *"
          className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-700"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          type="email"
          required
          aria-label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address *"
          className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-700"
        />
        <input
          type="text"
          required
          aria-label="College Name"
          value={collegeName}
          onChange={(e) => setCollegeName(e.target.value)}
          placeholder="College Name *"
          className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-700"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <input
          type="text"
          aria-label="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Department (e.g. BE CSE)"
          className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-700"
        />
        <input
          type="text"
          aria-label="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City (e.g. Vellore)"
          className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-700"
        />
        <select
          aria-label="Project Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-700">
          {PROJECT_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { id: 'abstract', label: 'Get Free Abstract' },
          { id: 'book-project', label: 'Book Final-Year Project' },
          { id: 'internship', label: 'Book Internship Project + Offer Letter' },
        ].map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setRequestType(opt.id)}
            className={`rounded-full border px-3.5 py-1.5 font-medium transition ${
              requestType === opt.id
                ? 'border-blue-800 bg-blue-800 text-white'
                : 'border-slate-200 bg-white text-slate-600'
            }`}>
            {opt.label}
          </button>
        ))}
      </div>

      <textarea
        rows={2}
        aria-label="Additional notes"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Any custom topic, IEEE base paper, or deadline notes (optional)"
        className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm outline-none focus:border-blue-700"
      />

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-blue-800 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-950 disabled:opacity-60">
        {submitting ? 'Submitting Request...' : 'Get Abstract & Offer Letter Details →'}
      </button>
    </form>
  );
};

export default StudentEnquiryForm;
