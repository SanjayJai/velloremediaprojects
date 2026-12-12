import FaqAccordion from '@/components/FaqAccordion';
import ProjectCatalogClient from '@/components/ProjectCatalogClient';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import {
  CATEGORY_META_LIST,
  DEFAULT_PROJECTS_CATALOG,
  getCategoryBySlug,
} from '@/data/projects-catalog';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '@/lib/seo-schema';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const paths = [];
  for (const hub of TN_COLLEGE_HUBS) {
    for (const cat of CATEGORY_META_LIST) {
      paths.push({ citySlug: hub.slug, categorySlug: cat.slug });
    }
  }
  return paths;
}

export async function generateMetadata({ params }) {
  const { citySlug, categorySlug } = await params;
  const hub = TN_COLLEGE_HUBS.find((h) => h.slug === citySlug);
  const cat = getCategoryBySlug(categorySlug);
  if (!hub || !cat) {
    return { title: 'Tamil Nadu College Projects | VelloreMedia' };
  }
  return {
    title: `${cat.name} Internship Project in ${hub.city} | Starting ₹2,999 — VelloreMedia`,
    description: `Looking for a ${cat.name.toLowerCase()} internship project in ${hub.city}, Tamil Nadu (${hub.popularCollegesFocus})? Starting ₹2,999 with source code, report, PPT, Offer Letter & Completion Certificate.`,
    alternates: {
      canonical: `/projects-in/${hub.slug}/${cat.slug}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function CityCategoryProjectsPage({ params }) {
  const { citySlug, categorySlug } = await params;
  const hub = TN_COLLEGE_HUBS.find((h) => h.slug === citySlug);
  const cat = getCategoryBySlug(categorySlug);

  if (!hub || !cat) {
    notFound();
  }

  const projects = DEFAULT_PROJECTS_CATALOG.filter((p) => p.category === cat.name);
  const combinedFaqs = [...cat.faqs, ...hub.faqs];
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Tamil Nadu Hub', url: '/projects-in' },
    { name: hub.city, url: `/projects-in/${hub.slug}` },
    { name: cat.name, url: `/projects-in/${hub.slug}/${cat.slug}` },
  ]);
  const serviceJsonLd = buildServiceSchema({
    name: `${cat.name} Internship Projects in ${hub.city}`,
    description: `${cat.name} final-year college projects in ${hub.city}, Tamil Nadu (${hub.popularCollegesFocus}).`,
    url: `/projects-in/${hub.slug}/${cat.slug}`,
    areaServed: `${hub.city}, Tamil Nadu`,
  });
  const faqJsonLd = buildFaqSchema(combinedFaqs);

  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
      <div className="text-xs text-slate-500">
        <Link href="/" className="hover:text-blue-700">Home</Link> /{' '}
        <Link href="/projects-in" className="hover:text-blue-700">Tamil Nadu Hub</Link> /{' '}
        <Link href={`/projects-in/${hub.slug}`} className="hover:text-blue-700">{hub.city}</Link> /{' '}
        <span className="text-slate-800">{cat.name}</span>
      </div>

      <section className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            {hub.city} ({hub.district}) · {cat.name}
          </span>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            {cat.name} &amp; IEEE Projects in {hub.city}
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {cat.overview} Independent student support across {hub.popularCollegesFocus}—starting at{' '}
            <strong>₹2,999 (Individual)</strong> and <strong>₹5,999 (Group)</strong> with Official Internship Offer
            Letter on letterhead &amp; Completion Certificate.
          </p>
          {Array.isArray(hub.nearbyColleges) && hub.nearbyColleges.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {hub.nearbyColleges.slice(0, 5).map((college) => (
                <span
                  key={college}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                  {college}
                </span>
              ))}
              <Link
                href="/ieee-projects"
                className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-800 hover:bg-blue-100">
                IEEE Base Papers →
              </Link>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {cat.skillsCovered.map((s) => (
              <span key={s} className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5">
          <h2 className="mb-3 text-lg font-bold text-slate-900">
            Get {cat.name} Abstract in {hub.city}
          </h2>
          <StudentEnquiryForm
            defaultCity={hub.city}
            defaultCategory={cat.name}
            defaultProjectTitle={`${cat.name} Internship Project (${hub.city})`}
          />
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Trending {cat.name} Topics for {hub.city} Students
        </h2>
        <ProjectCatalogClient initialProjects={projects} initialCategory={cat.name} />
      </section>

      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900">Other Project Domains in {hub.city}</h2>
        <div className="flex flex-wrap gap-2.5">
          {CATEGORY_META_LIST.filter((c) => c.slug !== cat.slug).map((other) => (
            <Link
              key={other.slug}
              href={`/projects-in/${hub.slug}/${other.slug}`}
              className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-700 hover:text-blue-800">
              {other.name} in {hub.city} →
            </Link>
          ))}
        </div>
      </section>

      <FaqAccordion
        title={`${cat.name} in ${hub.city} — FAQs`}
        subtitle="Everything you need to know before booking your college internship project."
        items={combinedFaqs}
      />
    </main>
  );
}
