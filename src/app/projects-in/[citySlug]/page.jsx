import FaqAccordion from '@/components/FaqAccordion';
import ProjectCatalogClient from '@/components/ProjectCatalogClient';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { CATEGORY_META_LIST, DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { TN_COLLEGE_HUBS } from '@/data/tn-college-hubs';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '@/lib/seo-schema';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return TN_COLLEGE_HUBS.map((hub) => ({ citySlug: hub.slug }));
}

export async function generateMetadata({ params }) {
  const { citySlug } = await params;
  const hub = TN_COLLEGE_HUBS.find((h) => h.slug === citySlug);
  if (!hub) {
    return { title: 'Projects in Tamil Nadu | VelloreMedia' };
  }
  return {
    title: `${hub.title} | Starting ₹2,999 — VelloreMedia`,
    description: hub.description,
    alternates: {
      canonical: `/projects-in/${hub.slug}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function CityProjectsPage({ params }) {
  const { citySlug } = await params;
  const hub = TN_COLLEGE_HUBS.find((h) => h.slug === citySlug);
  if (!hub) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Tamil Nadu Hub', url: '/projects-in' },
    { name: hub.city, url: `/projects-in/${hub.slug}` },
  ]);
  const serviceJsonLd = buildServiceSchema({
    name: `College Final-Year & Internship Projects in ${hub.city}`,
    description: hub.description,
    url: `/projects-in/${hub.slug}`,
    areaServed: `${hub.city}, Tamil Nadu`,
  });
  const faqJsonLd = buildFaqSchema(hub.faqs);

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
        <span className="text-slate-800">{hub.city}</span>
      </div>

      <section className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            {hub.city}, Tamil Nadu · College Internship Projects
          </span>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{hub.title}</h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{hub.description}</p>
          <p className="text-xs font-medium text-slate-500">
            Covering: <span className="text-slate-800">{hub.popularCollegesFocus}</span>
          </p>
          <ul className="space-y-1.5 pt-1">
            {hub.highlights.map((hl) => (
              <li key={hl} className="flex items-center gap-2 text-sm text-slate-700">
                <span className="font-bold text-blue-700">✓</span>
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Get Abstract for {hub.city} Students</h2>
          <StudentEnquiryForm defaultCity={hub.city} />
        </div>
      </section>

      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Colleges &amp; Campus Corridors Around {hub.city} ({hub.district})
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Independent project guidance for students studying across {hub.city} &amp; {hub.district} (not an
              official institutional tie-up).
            </p>
          </div>
          <Link
            href="/ieee-projects"
            className="rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100">
            Explore IEEE Projects in {hub.city} →
          </Link>
        </div>

        {Array.isArray(hub.nearbyColleges) && hub.nearbyColleges.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {hub.nearbyColleges.map((college) => (
              <span
                key={college}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700">
                {college}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-xs">
          <Link href="/degree/computer-science-engineering" className="font-semibold text-blue-800 hover:underline">
            CSE Projects in {hub.city}
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/degree/electronics-and-communication" className="font-semibold text-blue-800 hover:underline">
            ECE IEEE Projects in {hub.city}
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/degree/electrical-and-electronics" className="font-semibold text-blue-800 hover:underline">
            EEE Projects in {hub.city}
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/degree/mca" className="font-semibold text-blue-800 hover:underline">
            MCA / BCA / BSc Projects in {hub.city}
          </Link>
        </div>
      </section>

      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">
          Explore {hub.city} Internship Projects by Domain
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORY_META_LIST.map((cat) => (
            <Link
              key={cat.slug}
              href={`/projects-in/${hub.slug}/${cat.slug}`}
              className="rounded-xl border border-slate-200 p-4 text-xs font-semibold text-slate-800 transition hover:border-blue-700 hover:text-blue-800">
              <p>{cat.name} in {hub.city}</p>
              <span className="mt-1 block font-normal text-slate-500">From ₹2,999 →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Recommended Final-Year Projects for {hub.city} Colleges
        </h2>
        <ProjectCatalogClient initialProjects={DEFAULT_PROJECTS_CATALOG} />
      </section>

      <FaqAccordion
        title={`${hub.city} College Project FAQs`}
        subtitle={`Answers for ${hub.city} engineering, MCA, BCA & BSc students.`}
        items={hub.faqs}
      />
    </main>
  );
}
