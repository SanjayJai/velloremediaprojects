import DomainIcon from '@/components/DomainIcon';
import FaqAccordion from '@/components/FaqAccordion';
import ProjectCatalogClient from '@/components/ProjectCatalogClient';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '@/lib/seo-schema';
import { ArrowRight, BookOpenCheck, Cpu, FileCheck2, MapPin, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'IEEE Final Year Projects 2026 (ECE, EEE, CSE, AI & Robotics) in Vellore & Tamil Nadu | VelloreMedia',
  description:
    'IEEE 2025–2026 final-year college projects for ECE, EEE, CSE, IT, AI&DS, MCA & BCA students in Vellore & Tamil Nadu. Includes IEEE base paper, working code/hardware, report, PPT, Offer Letter & Certificate from ₹2,999.',
  keywords: [
    'IEEE Projects in Vellore',
    'ECE Final Year IEEE Projects',
    'EEE Final Year IEEE Projects',
    'CSE IEEE Projects 2026 Tamil Nadu',
    'IEEE Robotics and Embedded Systems Projects',
    'IEEE Base Paper Implementation Tamil Nadu',
  ],
  alternates: {
    canonical: '/ieee-projects',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const IEEE_FAQS = [
  {
    question: 'Do you provide IEEE 2025–2026 base papers for ECE, EEE, and CSE?',
    answer:
      'Yes. We help BE/BTech ECE, EEE, CSE, IT, AI&DS, and ME students select recent IEEE Transactions & Conference base papers, implement the core algorithm or hardware prototype, and prepare custom enhancements for Review 1, Review 2, and Final Viva.',
  },
  {
    question: 'What ECE & EEE IEEE project domains are supported?',
    answer:
      'We support Embedded Systems & IoT (ESP32, STM32, Raspberry Pi), VLSI / Verilog HDL (Xilinx Vivado), Digital Signal & Image Processing (MATLAB / Python), Smart Grid & Power Electronics, and Autonomous Robotics.',
  },
  {
    question: 'Do IEEE projects also include an Internship Offer Letter and Completion Certificate?',
    answer:
      'Yes. Every IEEE individual (from ₹2,999) or group batch (from ₹5,999) registration includes complete code/simulation, IEEE format documentation, PPT, Official Internship Offer Letter on letterhead, and a verifiable Completion Certificate.',
  },
];

export default function IeeeProjectsPage() {
  const ieeeProjects = DEFAULT_PROJECTS_CATALOG.filter(
    (p) =>
      p.slug.startsWith('ieee-') ||
      p.category === 'Robotics & IoT' ||
      p.category === 'AI & Machine Learning' ||
      p.category === 'Cybersecurity & Blockchain',
  );

  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'IEEE Projects (ECE, EEE, CSE & Robotics)', url: '/ieee-projects' },
  ]);
  const serviceJsonLd = buildServiceSchema({
    name: 'IEEE Final Year College Projects in Vellore & Tamil Nadu',
    description: metadata.description,
    url: '/ieee-projects',
    areaServed: 'Tamil Nadu, India',
  });
  const faqJsonLd = buildFaqSchema(IEEE_FAQS);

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
        / <span className="text-slate-800">IEEE Final Year Projects (ECE, EEE, CSE &amp; Robotics)</span>
      </div>

      {/* Hero */}
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800">
          <BookOpenCheck className="size-3.5" /> IEEE Base Paper Projects · ECE, EEE, CSE, AI &amp; Robotics
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          IEEE Final Year Projects for ECE, EEE, CSE &amp; Robotics in Tamil Nadu
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Looking for verified <strong>IEEE projects in Vellore</strong>, Chennai, Coimbatore, or across Tamil Nadu?
          We implement IEEE base papers across <strong>ECE (Embedded, IoT, VLSI/Verilog, Signal Processing)</strong>,{' '}
          <strong>EEE (Smart Grid &amp; Fault Detection)</strong>, <strong>Robotics</strong>, and{' '}
          <strong>CSE / AI &amp; Deep Learning</strong>—starting at <strong>₹2,999</strong> with full code, report,
          PPT, Offer Letter, and Completion Certificate.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <Cpu className="size-5 text-blue-800" />
            <h2 className="mt-2 text-sm font-bold text-slate-900">ECE, EEE &amp; Robotics IEEE</h2>
            <p className="mt-1 text-xs text-slate-600">
              ESP32, Raspberry Pi, Verilog HDL (Vivado), MATLAB, Smart Grid &amp; Autonomous Rovers.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <ShieldCheck className="size-5 text-blue-800" />
            <h2 className="mt-2 text-sm font-bold text-slate-900">CSE, IT &amp; AI/ML IEEE</h2>
            <p className="mt-1 text-xs text-slate-600">
              PyTorch Deep Learning, RAG LLMs, Medical ECG/X-Ray AI, Blockchain &amp; Cloud Security.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <FileCheck2 className="size-5 text-blue-800" />
            <h2 className="mt-2 text-sm font-bold text-slate-900">IEEE Paper + Offer Letter</h2>
            <p className="mt-1 text-xs text-slate-600">
              Includes IEEE base paper walkthrough, Zeroth/1st/2nd review PPTs, and internship certificate.
            </p>
          </div>
        </div>
      </section>

      {/* Department Shortcuts */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'ECE Final Year Projects', href: '/degree/electronics-and-communication', tag: 'Embedded · VLSI · IoT' },
          { label: 'EEE Final Year Projects', href: '/degree/electrical-and-electronics', tag: 'Smart Grid · Power IoT' },
          { label: 'CSE & AI IEEE Projects', href: '/degree/computer-science-engineering', tag: 'PyTorch · RAG · Cloud' },
          { label: 'Robotics & IoT Projects', href: '/category/robotics-iot', tag: 'ESP32 · Raspberry Pi' },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-400">
            <div>
              <p className="text-xs font-semibold text-blue-800">{item.tag}</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{item.label}</p>
            </div>
            <ArrowRight className="size-4 text-blue-800" />
          </Link>
        ))}
      </section>

      {/* Catalog */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured IEEE &amp; Engineering Projects</h2>
            <p className="mt-1 text-sm text-slate-600">
              Click any project for abstract, problem statement, proposed system, and Tamil Nadu city booking.
            </p>
          </div>
          <DomainIcon category="Robotics & IoT" />
        </div>
        <ProjectCatalogClient initialProjects={ieeeProjects} />
      </section>

      {/* City Coverage */}
      <section className="rounded-3xl border border-slate-200 bg-white p-7">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <MapPin className="size-5 text-blue-800" /> IEEE Projects Available Across 21 Tamil Nadu Cities
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {TN_COLLEGE_HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/projects-in/${hub.slug}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-800">
              IEEE Projects in {hub.city}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">IEEE Projects FAQs</h2>
        <FaqAccordion items={IEEE_FAQS} />
      </section>

      <section id="request-ieee" className="scroll-mt-24">
        <StudentEnquiryForm defaultProjectTitle="IEEE Final Year Project (ECE / EEE / CSE)" />
      </section>
    </main>
  );
}
