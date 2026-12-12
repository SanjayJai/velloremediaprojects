import ProjectCatalogClient from '@/components/ProjectCatalogClient';
import StudentEnquiryForm from '@/components/StudentEnquiryForm';
import { DEFAULT_PROJECTS_CATALOG } from '@/data/projects-catalog';
import { DEPARTMENTS_LIST } from '@/data/taxonomies';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo-schema';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return DEPARTMENTS_LIST.map((dept) => ({ degreeSlug: dept.slug }));
}

export async function generateMetadata({ params }) {
  const { degreeSlug } = await params;
  const dept = DEPARTMENTS_LIST.find((d) => d.slug === degreeSlug);
  if (!dept) {
    return { title: 'Department Projects | VelloreMedia' };
  }
  return {
    title: `${dept.name} (${dept.shortCode}) Final Year Internship Projects | VelloreMedia`,
    description: `${dept.overview} Starting ₹2,999 (Individual) & ₹5,999 (Group) with Offer Letter & Completion Certificate.`,
    alternates: {
      canonical: `/degree/${dept.slug}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function DegreeProjectsPage({ params }) {
  const { degreeSlug } = await params;
  const dept = DEPARTMENTS_LIST.find((d) => d.slug === degreeSlug);
  if (!dept) {
    notFound();
  }

  const projects = DEFAULT_PROJECTS_CATALOG.filter((p) => dept.recommendedCategories.includes(p.category));
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: dept.name, url: `/degree/${dept.slug}` },
  ]);
  const serviceJsonLd = buildServiceSchema({
    name: `${dept.name} (${dept.shortCode}) Final Year & IEEE Internship Projects`,
    description: dept.overview,
    url: `/degree/${dept.slug}`,
  });

  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <div className="text-xs text-slate-500">
        <Link href="/" className="hover:text-blue-700">Home</Link> /{' '}
        <Link href="/projects" className="hover:text-blue-700">Projects</Link> /{' '}
        <span className="text-slate-800">{dept.name}</span>
      </div>

      <section className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            {dept.shortCode} · Final Year Internship Projects
          </span>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            {dept.name} Final-Year Projects &amp; Internships
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{dept.overview}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Get Abstract for {dept.name}</h2>
          <StudentEnquiryForm defaultProjectTitle={`${dept.name} Final-Year Internship Project`} />
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">Recommended Projects for {dept.name}</h2>
        <ProjectCatalogClient initialProjects={projects.length ? projects : DEFAULT_PROJECTS_CATALOG} />
      </section>
    </main>
  );
}
