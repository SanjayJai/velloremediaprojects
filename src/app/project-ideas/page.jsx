import DomainIcon from '@/components/DomainIcon';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { CATEGORY_META_LIST, DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { DEPARTMENTS_LIST } from '@/data/taxonomies';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';
import { ArrowRight, CheckCircle2, Lightbulb, MapPin } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Final Year Project Ideas & Internship Project Ideas in Vellore, Tamil Nadu | VelloreMedia',
  description:
    'Explore trending Final Year Project Ideas and Internship Project Ideas in Vellore & Tamil Nadu across Robotics & IoT, AI & Machine Learning, Java, Web, Mobile Apps, Data Science, Cybersecurity, Cloud & PHP Laravel.',
  keywords: [
    'Final Year Project Ideas',
    'Internship Project Ideas',
    'College Projects in Vellore',
    'Robotics Project Ideas for Engineering Students',
    'AI Machine Learning Project Ideas',
    'BE BTech MCA BCA Final Year Project Ideas Tamil Nadu',
  ],
  alternates: {
    canonical: '/project-ideas',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ProjectIdeasPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="text-xs text-slate-500">
        <Link href="/" className="hover:text-blue-700">
          Home
        </Link>{' '}
        / <span className="text-slate-800">Final Year &amp; Internship Project Ideas</span>
      </div>

      {/* Hero */}
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800">
          <Lightbulb className="size-3.5" /> Final Year Project Ideas &amp; Internship Project Ideas · Tamil Nadu
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Trending College Final Year &amp; Internship Project Ideas (2026)
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Looking for unique <strong>college projects in Vellore</strong> or across Tamil Nadu? Browse curated{' '}
          <strong>final year project ideas</strong> and <strong>internship project ideas</strong> across{' '}
          <strong>Robotics &amp; IoT</strong>, <strong>AI &amp; Machine Learning</strong>,{' '}
          <strong>Java Spring Boot</strong>, <strong>Web Development</strong>, <strong>Mobile Apps</strong>,{' '}
          <strong>Data Science</strong>, <strong>Cybersecurity</strong>, <strong>Cloud DevOps</strong>, and{' '}
          <strong>PHP &amp; Laravel</strong> — starting at <strong>₹2,999</strong> (Individual) and{' '}
          <strong>₹5,999</strong> (Group) with Official Offer Letter &amp; Completion Certificate.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/projects-in/vellore"
            className="inline-flex items-center gap-2 rounded-full bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900">
            College Projects in Vellore <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/category/robotics-iot"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50">
            Robotics &amp; IoT Project Ideas
          </Link>
          <Link
            href="#request-idea"
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/70 px-5 py-2.5 text-sm font-semibold text-blue-800 transition hover:bg-blue-100">
            Request Custom Topic Abstract
          </Link>
        </div>
      </section>

      {/* Domain-wise Project Ideas */}
      <section className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Project Ideas by Domain (Including Robotics, AI, Java &amp; Full-Stack)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Every project idea below includes complete working source code, IEEE/base paper reference, project report,
            PPT, and verifiable internship documentation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_META_LIST.map((cat) => {
            const domainProjects = DEFAULT_PROJECTS_CATALOG.filter((p) => p.category === cat.name);
            return (
              <div
                key={cat.slug}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
                <div>
                  <div className="flex items-center gap-3">
                    <DomainIcon category={cat.name} />
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{cat.name}</h3>
                      <p className="text-xs text-slate-500">{domainProjects.length} Ready Project Ideas</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{cat.overview}</p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {domainProjects.map((proj) => (
                      <li key={proj.slug} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-blue-700" />
                        <Link
                          href={`/projects/${proj.slug}`}
                          className="font-medium text-slate-800 hover:text-blue-700 hover:underline">
                          {proj.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-3">
                  <Link
                    href={`/category/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:underline">
                    Explore {cat.name} Ideas <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Department-wise Links */}
      <section className="rounded-3xl border border-slate-200 bg-white p-8">
        <h2 className="text-xl font-bold text-slate-900">Browse Project Ideas by Degree &amp; Department</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {DEPARTMENTS_LIST.map((dept) => (
            <Link
              key={dept.slug}
              href={`/degree/${dept.slug}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-800">
              {dept.name} ({dept.shortCode})
            </Link>
          ))}
        </div>
      </section>

      {/* City-wise College Project Hubs */}
      <section className="rounded-3xl border border-slate-200 bg-white p-8">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <MapPin className="size-5 text-blue-800" /> College Projects Across Vellore &amp; Tamil Nadu
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Select your city to explore local final-year project support, live mentoring, and internship certification.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {TN_COLLEGE_HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/projects-in/${hub.slug}`}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-800">
              {hub.city} Projects
            </Link>
          ))}
        </div>
      </section>

      {/* Request Abstract CTA */}
      <section id="request-idea" className="scroll-mt-24">
        <StudentEnquiryForm defaultProjectTitle="Custom Final Year / Internship Project Idea" />
      </section>
    </main>
  );
}
