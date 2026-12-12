import ProjectCatalogClient from '@/components/ProjectCatalogClient';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { CATEGORY_META_LIST, DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo-schema';
import { ArrowRight, Flame, MapPin } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Trending Final Year Projects 2026 (AI, GenAI, Robotics, IEEE & Full-Stack) | VelloreMedia',
  description:
    'Most popular trending final-year college projects & internship topics in Tamil Nadu for 2026: GenAI RAG, Medical AI, Deepfake Detection, Autonomous Robotics, Smart Grid IEEE, Java Microservices & Next.js SaaS starting ₹2,999.',
  keywords: [
    'Trending Final Year Projects 2026',
    'Trending CSE Projects in Vellore',
    'Trending AI ML Internship Projects',
    'Trending ECE Robotics IEEE Projects',
    'Latest Final Year College Projects Tamil Nadu',
  ],
  alternates: {
    canonical: '/trending-projects',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TrendingProjectsPage() {
  const trendingProjects = DEFAULT_PROJECTS_CATALOG.filter((p) => p.featured);

  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: 'Trending Projects 2026', url: '/trending-projects' },
  ]);
  const serviceJsonLd = buildServiceSchema({
    name: 'Trending 2026 Final Year & IEEE College Projects in Tamil Nadu',
    description: metadata.description,
    url: '/trending-projects',
    areaServed: 'Tamil Nadu, India',
  });

  return (
    <main className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      <div className="text-xs text-slate-500">
        <Link href="/" className="hover:text-blue-700">
          Home
        </Link>{' '}
        /{' '}
        <Link href="/projects" className="hover:text-blue-700">
          Projects
        </Link>{' '}
        / <span className="text-slate-800">Trending Projects 2026</span>
      </div>

      {/* Hero */}
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800">
          <Flame className="size-3.5" /> Most Requested Topics · 2026 Batch
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Trending Final-Year &amp; IEEE College Projects (2026)
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Explore the highest-demand final-year project titles chosen by BE, BTech, MCA, BCA, and BSc students across{' '}
          <strong>Vellore, Chennai, Coimbatore, Madurai, and Trichy</strong>. Featuring GenAI &amp; RAG, Medical
          Vision AI, IEEE Smart Grid &amp; ECE Robotics, Java Spring Boot Microservices, and Next.js SaaS platforms.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/ieee-projects"
            className="inline-flex items-center gap-2 rounded-full bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900">
            Explore IEEE Projects <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/project-ideas"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50">
            All Final Year Project Ideas
          </Link>
          <Link
            href="/projects-in"
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/70 px-5 py-2.5 text-sm font-semibold text-blue-800 transition hover:bg-blue-100">
            Browse 21 Tamil Nadu Cities
          </Link>
        </div>
      </section>

      {/* Trending Projects Grid */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Top Trending Projects Right Now</h2>
          <p className="mt-1 text-sm text-slate-600">
            Individual projects start at ₹2,999 and Group Batches at ₹5,999 with Official Offer Letter &amp; Completion
            Certificate.
          </p>
        </div>
        <ProjectCatalogClient initialProjects={trendingProjects} />
      </section>

      {/* Explore All 9 Domains */}
      <section className="rounded-3xl border border-slate-200 bg-white p-7">
        <h2 className="text-lg font-bold text-slate-900">Browse All 9 Project Domains</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORY_META_LIST.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-800">
              {cat.name} →
            </Link>
          ))}
        </div>
      </section>

      {/* Cities */}
      <section className="rounded-3xl border border-slate-200 bg-white p-7">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <MapPin className="size-5 text-blue-800" /> Available Across All 21 Tamil Nadu Cities
        </h2>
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

      <section id="request-trending" className="scroll-mt-24">
        <StudentEnquiryForm defaultProjectTitle="Trending 2026 Final Year Project Enquiry" />
      </section>
    </main>
  );
}
