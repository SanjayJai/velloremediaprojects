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
  return CATEGORY_META_LIST.map((cat) => ({ categorySlug: cat.slug }));
}

export async function generateMetadata({ params }) {
  const { categorySlug } = await params;
  const cat = getCategoryBySlug(categorySlug);
  if (!cat) {
    return { title: 'Project Category | VelloreMedia Projects' };
  }
  return {
    title: cat.seoTitle,
    description: cat.seoDescription,
    alternates: {
      canonical: `/category/${cat.slug}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function CategoryDetailPage({ params }) {
  const { categorySlug } = await params;
  const cat = getCategoryBySlug(categorySlug);
  if (!cat) {
    notFound();
  }

  const projects = DEFAULT_PROJECTS_CATALOG.filter((p) => p.category === cat.name);
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: cat.name, url: `/category/${cat.slug}` },
  ]);
  const serviceJsonLd = buildServiceSchema({
    name: `${cat.name} Final Year & Internship Projects`,
    description: cat.seoDescription,
    url: `/category/${cat.slug}`,
  });
  const faqJsonLd = buildFaqSchema(cat.faqs);

  return (
    <main className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
      <div className="text-xs text-slate-500">
        <Link href="/" className="hover:text-blue-700">Home</Link> /{' '}
        <Link href="/projects" className="hover:text-blue-700">Projects</Link> /{' '}
        <span className="text-slate-800">{cat.name}</span>
      </div>

      <section className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            College Internship Project Domain · Starting ₹2,999
          </span>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            {cat.name} Final-Year Internship Projects
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{cat.overview}</p>

          <div className="flex flex-wrap gap-2 pt-1">
            {cat.skillsCovered.map((skill) => (
              <span key={skill} className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {skill}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 sm:max-w-md">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[11px] text-slate-500">Individual Project</p>
              <p className="text-lg font-bold text-slate-900">Starting ₹2,999</p>
            </div>
            <div className="rounded-xl bg-blue-50 p-3">
              <p className="text-[11px] text-blue-800">Group Batch (2–4)</p>
              <p className="text-lg font-bold text-blue-900">Starting ₹5,999</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Request {cat.name} Abstract</h2>
          <StudentEnquiryForm defaultCategory={cat.name} defaultProjectTitle={`${cat.name} Internship Project`} />
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">{cat.name} Project Catalog</h2>
        <ProjectCatalogClient initialProjects={projects} initialCategory={cat.name} />
      </section>

      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">
          {cat.name} Internship Projects Across Tamil Nadu Cities
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TN_COLLEGE_HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/projects-in/${hub.slug}/${cat.slug}`}
              className="rounded-xl border border-slate-200 px-4 py-3 text-xs font-semibold text-slate-800 transition hover:border-blue-700 hover:text-blue-800">
              {cat.name} in {hub.city} →
            </Link>
          ))}
        </div>
      </section>

      <FaqAccordion
        title={`${cat.name} Project FAQs`}
        subtitle="Common questions from Tamil Nadu engineering, MCA & BCA students."
        items={cat.faqs}
      />
    </main>
  );
}
