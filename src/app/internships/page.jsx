import DomainIcon from '@/components/DomainIcon';
import FaqAccordion from '@/components/FaqAccordion';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { CATEGORY_META_LIST } from '@/data/projects-catalog';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '@/lib/seo-schema';
import { ArrowRight, Award, CheckCircle2, FileCheck2, GraduationCap, Presentation } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'College Internship Projects & Completion Certificate in Tamil Nadu | VelloreMedia',
  description:
    'College final-year internship project program across Tamil Nadu (15, 30, 45 & 60 days) with Official Offer Letter on Letterhead, Working Source Code, IEEE Report, PPT & Verifiable Completion Certificate.',
  keywords: [
    'College Internship Program Tamil Nadu',
    'Internship Offer Letter for College Students',
    'Final Year Internship Project with Certificate',
    'BE BTech MCA BCA Internship Vellore Chennai Coimbatore',
  ],
  alternates: {
    canonical: '/internships',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const INTERNSHIP_FAQS = [
  {
    question: 'When do we receive the Official Internship Offer Letter?',
    answer:
      'Once your project topic and student details are confirmed, we issue the Official Internship Offer Letter on VelloreMedia letterhead with your chosen duration (15, 30, 45, or 60 days) for college submission.',
  },
  {
    question: 'Can companies or college HODs verify our Completion Certificate online?',
    answer:
      'Yes. Every Completion Certificate carries a unique Certificate ID that can be verified anytime on our /verify portal.',
  },
  {
    question: 'What is included in Individual (₹2,999) vs Group Batch (₹5,999)?',
    answer:
      'Individual covers 1 student with full source code, abstract, report, PPT, Offer Letter, Completion Certificate, and viva prep. Group Batch (2–4 students) covers the entire team with individual Offer Letters and Completion Certificates for each team member.',
  },
];

export default function InternshipsPage() {
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'College Internships & Certificates', url: '/internships' },
  ]);
  const serviceJsonLd = buildServiceSchema({
    name: 'College Final Year Internship Project & Certification Program',
    description: metadata.description,
    url: '/internships',
    areaServed: 'Tamil Nadu, India',
  });
  const faqJsonLd = buildFaqSchema(INTERNSHIP_FAQS);

  return (
    <main className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <div className="text-xs text-slate-500">
        <Link href="/" className="hover:text-blue-700">
          Home
        </Link>{' '}
        / <span className="text-slate-800">College Internships &amp; Certificates</span>
      </div>

      {/* Hero */}
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800">
          <GraduationCap className="size-3.5" /> Official Offer Letter + Verifiable Completion Certificate
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          College Final-Year Internship Projects &amp; Certification Program
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Designed exclusively for <strong>BE, BTech, MCA, BCA, and BSc students across Tamil Nadu</strong> who need a
          real working project plus official internship documentation for university credit. Choose 15-day, 30-day,
          45-day, or 60-day internship schedules across 9 technical domains.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <FileCheck2 className="size-5 text-blue-800" />
            <h2 className="mt-2 text-sm font-bold text-slate-900">Offer Letter on Letterhead</h2>
            <p className="mt-1 text-xs text-slate-600">Issued with student name, college, register number &amp; dates.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <Presentation className="size-5 text-blue-800" />
            <h2 className="mt-2 text-sm font-bold text-slate-900">Review 1, 2 &amp; Viva Support</h2>
            <p className="mt-1 text-xs text-slate-600">Base paper, abstract, architecture PPT, and live code walkthrough.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <Award className="size-5 text-blue-800" />
            <h2 className="mt-2 text-sm font-bold text-slate-900">Verifiable Certificate</h2>
            <p className="mt-1 text-xs text-slate-600">
              Online verification at{' '}
              <Link href="/verify" className="font-semibold text-blue-800 underline">
                /verify
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">Individual Plan</span>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">₹2,999</span>
            <span className="text-xs text-slate-500">per student</span>
          </div>
          <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-blue-700" /> Complete working project + source code
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-blue-700" /> Abstract, IEEE base paper, report &amp; PPT
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-blue-700" /> Official Internship Offer Letter &amp; Completion Certificate
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-blue-700" /> 1-on-1 setup &amp; viva preparation
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border-2 border-blue-800 bg-blue-950 p-7 text-white shadow-md">
          <span className="rounded-full bg-blue-800 px-3 py-1 text-xs font-semibold text-blue-100">
            Group Batch (2–4 Students)
          </span>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold">₹5,999</span>
            <span className="text-xs text-blue-200">total team fee</span>
          </div>
          <ul className="mt-5 space-y-2.5 text-sm text-blue-100">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-400" /> Complete project + source code + setup for team
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-400" /> Individual Offer Letter &amp; Certificate for each member
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-400" /> Review 1, Review 2 &amp; Final Viva team coaching
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-400" /> Customizable modules for all 9 domains
            </li>
          </ul>
        </div>
      </section>

      {/* 9 Domains */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Choose Your Internship Project Domain</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_META_LIST.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-xs">
              <div className="flex items-center gap-3">
                <DomainIcon category={cat.name} />
                <span className="text-sm font-bold text-slate-900">{cat.name}</span>
              </div>
              <ArrowRight className="size-4 text-blue-800" />
            </Link>
          ))}
        </div>
      </section>

      {/* Cities */}
      <section className="rounded-3xl border border-slate-200 bg-white p-7">
        <h2 className="text-lg font-bold text-slate-900">Available Across All 21 Tamil Nadu Cities</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {TN_COLLEGE_HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/projects-in/${hub.slug}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-800">
              {hub.city}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Internship Program FAQs</h2>
        <FaqAccordion items={INTERNSHIP_FAQS} />
      </section>

      <section id="register-internship" className="scroll-mt-24">
        <StudentEnquiryForm defaultProjectTitle="College Internship Project Registration" />
      </section>
    </main>
  );
}
